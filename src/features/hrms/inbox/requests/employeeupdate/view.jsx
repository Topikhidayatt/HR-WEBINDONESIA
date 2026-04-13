import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, Progress, Spinner, UncontrolledAlert } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockHeadContent, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row } from "@components/Component";

import { formatNumber } from "@utils/utils";
import { memoizedUserSelector, selectCurrentToken } from "../../../../../store/reducers/authSlice";
import { useRequestApprovedMutation, useRequestDetailQuery, useRequestProcessMutation, useRequestPublishMutation } from "../requestApi";

import 'react-loading-skeleton/dist/skeleton.css'

const DetailView = ({ pop, id }) => {
	const user = useSelector(memoizedUserSelector);
	const token = useSelector(selectCurrentToken);

	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [isLoadingData, setIsLoadingData] = useState({
		publish: false,
		approve: false,
		uploadFile: false,
		process: false,
	});

	const [publishRequestApi] = useRequestPublishMutation();
	const [approvedRequestApi] = useRequestApprovedMutation()
	const [processRequestApi] = useRequestProcessMutation();
	const { data: request, isLoading, refetch } = useRequestDetailQuery(id);

	useEffect(() => {
		if (alert.open) {
			setTimeout(() => {
				setAlert({
					type: '',
					message: '',
					open: false,
				})
			}, 5000);
		}
	}, [alert]);

	useEffect(() => {
		const retryTimeoutRef = { current: null };
		const sseRef = { current: null };

		function connectSSE(retryCount = 0) {

			const sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/request/${id}/process`, {
				withCredentials: true,
				authorizationHeader: `Bearer ${token}`
			});

			sseRef.current = sse;


			async function getRealtimeData(data) {
				if (data.totalDone == 0 && data.totalProcess == 0) {
					setProgress(0);
					setIsOnProgressWorker(false);
				} else {
					setIsOnProgressWorker(true);
					if (data.totalDone == 1) {
						setProgressText('Finalizing');
					} else if (data.totalDone != data.totalProcess) {
						setOtherJobs(0);
						setProgressText('Processing');
					} else {
						if (data.otherJobs > 0) {
							setOtherJobs(data.otherJobs);
						}
						setProgressText('Waiting');
					}

					const totalDone = data.totalDone || 0;
					const totalProcess = data.totalProcess || 0;

					// Handle division by zero
					const percentage = totalProcess === 0 ? 0 : (totalDone / totalProcess) * 100;
					setProgress(percentage.toFixed(1));
				}
			}

			sse.onmessage = async (event) => {
				await getRealtimeData(JSON.parse(event.data));
			};

			sse.onerror = () => {
				console.error("SSE disconnected, retrying...");

				sse.close();

				// Exponential backoff retry
				const delay = Math.min(1000 * 2 ** retryCount, 30000); // max 30s
				retryTimeoutRef.current = setTimeout(() => {
					connectSSE(retryCount + 1);
				}, delay);
			};
		}

		connectSSE();

		return () => {
			if (sseRef.current) {
				sseRef.current.close();
			}
			if (retryTimeoutRef.current) {
				clearTimeout(retryTimeoutRef.current);
			}
		};
	}, []);

	const handlePublish = () => {
		Swal.fire({
			title: `Publish Request?`,
			text: "Are you sure want to publish this request reactivate?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, publish: true });
					await publishRequestApi(id).unwrap();
					await refetch();
					setAlert({
						open: true,
						message: `Request has been published`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingData({ ...isLoadingData, publish: false });
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Request?`,
			text: "Are you sure want to Approve this request activate?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approve: true });
					await approvedRequestApi(id).unwrap();
					await refetch();
					setAlert({
						open: true,
						message: `Request has been Approved`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingData({ ...isLoadingData, approve: false });
				}
			}
		});
	}

	const handleProcessRequest = () => {
		Swal.fire({
			title: `Process Request?`,
			text: "Are you sure want to Process this request activate?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Process`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, process: true });
					await processRequestApi(id).unwrap();
					await refetch();
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setIsOnProgressWorker(true);
					setIsLoadingData({ ...isLoadingData, process: false });
				}
			}
		});
	}

	const memoizedResult = useMemo(() => {
		return (
			<>
				{request?.sheets?.details?.map((row) => (
					<>
						<DataTableItem>
							{row.map((column) => (
								<DataTableRow className="nowrap" size="sm">
									{column}
								</DataTableRow>
							))}
						</DataTableItem>
					</>
				))}
			</>
		)
	}, [request]);

	return (
		<React.Fragment>
			<React.Fragment>
				<div className="nk-ibx-head">
					<div className="nk-ibx-head-actions">
						<ul className="nk-ibx-head-tools g-1">
							<li className="ms-n2" onClick={() => pop()}>
								<a href="#item" onClick={(ev) => ev.preventDefault()} className="btn btn-icon btn-trigger nk-ibx-hide">
									<Icon name="arrow-left"></Icon>
								</a>
							</li>
							<li>
								{isLoading ? (
									<Skeleton width={100} height={20} color="grey" />
								) : (
									<h6>{request?.request_title}</h6>
								)}
							</li>
						</ul>
					</div>
				</div>
				<div className="nk-ibx-reply-item nk-reply-item">
					<BlockHead size="sm" className="p-0 m-0">
						<BlockBetween>
							<BlockHeadContent>
								<div className="mb-2">
									{isLoading ? (
										<>
											<span className="d-flex">
												<Skeleton width={100} height={20} className="me-2" />
												<Skeleton width={100} height={20} className="me-2" />
												<Skeleton width={100} height={20} className="me-2" />
											</span>
										</>
									) : (
										<span>
											<Badge color={(request && request?.request_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Staffly</Badge>
											<Badge color={(request && request?.request_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Staffly</Badge>
											<Badge color={(request && request?.request_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Staffly</Badge>
										</span>
									)}
								</div>
							</BlockHeadContent>
							<BlockHeadContent>
								<div className="toggle-wrap nk-block-tools-toggle">
									{document && (
										<>
											<div className="toggle-expand-content" >
												<ul className="nk-block-tools g-3">
													{isOnProgressWorker ? (
														<li>
															<div className="w-250px d-flex flex-column">
																<span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
																<Progress striped animated value={progress} className="progress-lg bg-light" />
															</div>
														</li>
													) : (
														<>
															{request && request?.request_status <= 1 && user.user_role == 'supervisor' && (
																<li>
																	<Button color="primary" onClick={() => handlePublish()} disabled={isLoadingData.publish}>
																		{isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Publish"}
																	</Button>
																</li>
															)}
															{request && request.request_status == 2 && user.user_role == 'manager' && (
																<li>
																	<Button color="primary" onClick={() => handleApprove()} disabled={isLoadingData.approve}>
																		{isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
																	</Button>
																</li>
															)}
															{request && request.request_status == 3 && request.request_processed == 0 && user.user_role == 'supervisor' && (
																<li>
																	<Button color="primary" onClick={() => handleProcessRequest()} disabled={isLoadingData.process}>
																		{isLoadingData.process ? <Spinner color="light" size={"sm"} /> : "Process"}
																	</Button>
																</li>
															)}
														</>
													)}
												</ul>
											</div>
										</>
									)}
								</div>
							</BlockHeadContent>
						</BlockBetween>
						{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>}
					</BlockHead>

					<Block className="p-0 mx-0">
						<Row>
							<Col md="4">
								{isLoading ? (
									<Skeleton height={445.6} />
								) : (
									<Card className='border shadow'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between'>
											<h6>Request Information</h6>
										</CardHeader>
										<CardBody className="pb-4">
											<div className="form-group">
												<div className='text-gray'>Request By</div>
												<div className="text-black">
													<strong>{request.user_name}</strong>
												</div>
											</div>
											<div className="form-group">
												<div className='text-gray'>Request Date</div>
												<div className="text-black">
													<strong>{moment(request.request_created_at).utcOffset(7, true).format('ddd, DD MMMM Y hh:mm A')}</strong>
												</div>
											</div>
											<div className="form-group">
												<div className='text-gray'>Document</div>
												<div className="text-black">
													<a target='_blank' href={`https://is3.cloudhost.id/hrmsfiles/request/${request.request_file}`}>
														{request.request_file}
													</a>
													{/* <div>
														<input
															type="file"
															ref={filterMasterRef}
															className="d-none"
															accept=".xlsx,.xls"
															onChange={(e) => handleUploadFileMaster(e)}
															id="upload-file-master"
														/>
														<Button color="primary" type="button" className="btn-block mt-1" disabled={isLoadingData.uploadFile} onClick={() => handleFileMasterClick()}>
															{isLoadingData.uploadFile ? <Spinner color="light" size={"sm"} /> : "Change File"}
														</Button>
													</div> */}
												</div>
											</div>
											{request.processor_id != null && (
												<>
													<div className="form-group">
														<div className='text-gray'>Processed By</div>
														<div className="text-black">
															<strong>{request.processor_name != null ? request.processor_name : '-'}</strong>
														</div>
													</div>
													<div className="form-group">
														<div className='text-gray'>Processed Date</div>
														<div className="text-black">
															<strong>
																{request.request_processed_at != null ? moment(request.request_processed_at).utcOffset(7, false).format('ddd, DD MMMM Y hh:mm A') : '-'}
															</strong>
														</div>
													</div>
												</>
											)}
											<div className="form-group">
												<div className='text-gray'>Status</div>
												<div className="text-black">
													{request.request_processed == 1 ? (
														<Badge color="primary">
															Processed
														</Badge>
													) : (
														<Badge color="danger">
															Unprocessed
														</Badge>
													)}
												</div>
											</div>
										</CardBody>
									</Card>
								)}
							</Col>
							<Col md="8">
								{isLoading ? (
									<Skeleton height={446.5} />
								) : (
									<Card className='border shadow'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Employee</h6>
											<div>
												<span>Total:</span> <strong>{formatNumber(request.sheets.details.length)}</strong>
											</div>
										</CardHeader>
										<CardBody className='p-0'>
											<DataTable className="border-0 table-request" style={{ height: '1vh !important' }}>
												<DataTableBody compact>
													<DataTableHead className="nk-tb-item nk-tb-head">
														{request.sheets.headers.map((item) => (
															<DataTableRow size="sm">
																<span className="tb-lead fw-bold no-wrap">{item}</span>
															</DataTableRow>
														))}
													</DataTableHead>
													{memoizedResult}
												</DataTableBody>
											</DataTable>
										</CardBody>
									</Card>
								)}
							</Col>
						</Row>
					</Block>
				</div>
			</React.Fragment>
		</React.Fragment>
	);
};

export default DetailView;
