import React, { useEffect, useState } from "react";

import moment from "moment";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddBranch from "./AddBranch";
import Head from "../../../layout/head/Head";
import PrainvoiceModal from "./PrainvoiceModal";
import { formatNumber } from "../../../utils/utils";
import Content from "../../../layout/content/Content";
import BranchCorrectionModal from "./BranchCorrectionModal";
import { usePrainvoiceCreateMutation } from "../prainvoice/prainvoiceApi";
import { useRecapitulationAddBranchMutation, useRecapitulationBranchCorrectionMutation, useRecapitulationViewQuery } from "./recapitulationApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row } from "../../../components/Component";
import { useSelector } from "react-redux";
import { memoizedUserSelector, selectCurrentToken } from "../../../store/reducers/authSlice";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const RecapView = () => {
	const token = useSelector(selectCurrentToken)
	const user = useSelector(memoizedUserSelector);
	const { canAccess } = useAccess();
	const title = 'Recapitulation';
	const location = useLocation();
	const navigate = useNavigate();

	const id = location.state;

	const [isLoadingData, setIsLoadingData] = useState({ branchCorrection: false, createPrainvoice: false, createBranch: false });
	const [recapDetail, setRecapDetail] = useState([]);
	const [recapHeader, setRecapHeader] = useState(null);
	const [modal, setModal] = useState({ branchCorrection: false, createPrainvoice: false, createBranch: false });
	const [formCreateBranch, setFormCreateBranch] = useState({ branches: null, generate: false });
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);

	const [addBranchApi] = useRecapitulationAddBranchMutation();
	const [createPrainvoiceApi] = usePrainvoiceCreateMutation();
	const [correctionBranchRecapApi] = useRecapitulationBranchCorrectionMutation();
	const { data: recapitulation, isLoading, isFetching, refetch } = useRecapitulationViewQuery({
		id,
		filters: {
			page: currentPage,
			limit: itemPerPage
		}
	});

	useEffect(() => {
		if (recapitulation) {
			setRecapHeader(recapitulation.header);
			setRecapDetail(recapitulation.detail);
		}
	}, [recapitulation]);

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
			const sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/recapitulation/${id}/process`, {
				withCredentials: true,
				authorizationHeader: `Bearer ${token}`
			});

			sseRef.current = sse;

			async function getRealtimeData(data) {
				if (data.totalDone == 0 && data.totalProcess == 0) {
					if (isOnProgressWorker) {
						await refetch();
					}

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

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const viewDetail = (event, id) => {
		event.preventDefault();
		navigate('/payroll/recapitulation/detail', { state: { id } });
	}

	const handleEditTotalBranch = async (total) => {
		try {
			setIsLoadingData({ ...isLoadingData, branchCorrection: true });
			await correctionBranchRecapApi({ id, body: { total } }).unwrap();

			setAlert({
				open: true,
				message: `Recapitulation has been Updated`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message,
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal({ ...modal, branchCorrection: false });
			setIsLoadingData({ ...isLoadingData, branchCorrection: false });
		}
	}

	const handleCreatePrainvoice = async (group) => {
		try {
			setIsLoadingData({ ...isLoadingData, createPrainvoice: true });
			let data = await createPrainvoiceApi({
				id,
				body: {
					group: group.value != 0 ? group.value : null,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Prainvoice has been created',
				type: 'success',
			});

			setTimeout(() => {
				navigate('/payroll/pra-invoice/view', { state: { id: data } });
			}, 1000);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setModal({ ...modal, createPrainvoice: false });
			setIsLoadingData({ ...isLoadingData, createPrainvoice: false });
			await refetch();
		}
	}

	const closeModalAddBranch = () => {
		setFormCreateBranch({
			branches: null,
			generate: false,
		});
		setModal({ ...modal, createBranch: false });
		setIsLoadingData({ ...isLoadingData, createBranch: false });
	}

	const handleAddBranch = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, createBranch: true });

			const { branches, generate, approve } = sData;

			await addBranchApi({
				id,
				body: {
					branches: branches.map((item) => item.value),
					generate,
					approve
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Branches has been created',
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			closeModalAddBranch();
			await refetch();
		}
	}

	return canAccess('recapitulation_detail') ? (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<div className="toggle-expand-content block">
									<ul className="nk-block-tools g-3">

										{recapHeader && recapHeader.recap_company_prainvoice == 0 && (
											<>
												{isOnProgressWorker && (
													<li>
														<div className="w-250px d-flex flex-column">
															<span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
															<Progress striped animated value={progress} className="progress-lg bg-light" />
														</div>
													</li>
												)}
												{['supervisor', 'operator'].includes(user.user_role) && (
													<>
														{!isOnProgressWorker && (
															<>
																{(recapHeader?.recap_company_prainvoice == 0 && recapHeader?.recap_company_done == 1) && canAccess('pra_invoice_add') && (
																	<li>
																		<div className="toggle-wrap nk-block-tools-toggle">
																			<Button color="primary" onClick={() => setModal({ ...modal, createPrainvoice: true })}>Create Pra-Invoice</Button>
																		</div>
																	</li>
																)}
																{recapHeader?.branches.length > 0 && recapHeader?.recap_company_done == 0 && canAccess('recapitulation_add') && (
																	<li>
																		<Button color="primary" onClick={() => setModal({ ...modal, createBranch: true })}>Add Branch</Button>
																	</li>
																)}
															</>
														)}
													</>
												)}
											</>
										)}
									</ul>
								</div>
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>

				<Block>
					<DataTable className="card-stretch">
						<div className="card-inner">
							<Row>
								<Col md="3">
									<small className="tb-head">COMPANY</small>
									<h5>{recapHeader && recapHeader.company_name}</h5>
								</Col>
								<Col md="3">
									<small className="tb-head">PERIODE</small>
									<h5>{recapHeader && moment(`${recapHeader.recap_company_year}-${recapHeader.recap_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
								</Col>
								<Col md="3">
									<small className="tb-head">ATTENDANCE</small>
									<h5>
										<span>{recapHeader && moment(recapHeader.recap_company_att_start).format('DD MMM YYYY')}</span>
										{' '} - {' '}
										<span>{recapHeader && moment(recapHeader.recap_company_att_end).format('DD MMM YYYY')}</span>
									</h5>
								</Col>
								<Col md="3">
									<small className="tb-head">TOTAL BRANCH {recapHeader?.recap_company_prainvoice == 0 && canAccess('recapitulation_edit') && <Button className="ms-0 ps-0" onClick={() => setModal({ ...modal, branchCorrection: true })}><Icon name="edit" /></Button>}</small>
									<h5>
										{recapHeader && `${recapHeader?.recap_company_total_branch} / ${recapHeader?.recap_done}`}
									</h5>
								</Col>
							</Row>
						</div>
						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow size="md">
									<span className="sub-text">Branch Name</span>
								</DataTableRow>
								<DataTableRow size="sm">
									<span className="sub-text">Total Employee</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Status</span>
								</DataTableRow>
								<DataTableRow className="text-end">
									<span className="sub-text">Action</span>
								</DataTableRow>
							</DataTableHead>

							{/*Head*/}
							{!isFetching && recapDetail?.docs?.map((item) => {
								return (
									<DataTableItem key={item.recap_branch_id}>
										<DataTableRow>
											<Link onClick={(e) => viewDetail(e, item.recap_branch_id)}>
												<span className="tb-lead">{item.branch_name}</span>
											</Link>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{formatNumber(item.recap_branch_employee)}</span>
										</DataTableRow>
										<DataTableRow size="lg">
											<span>
												{item.recap_branch_approved == 1 ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
											</span>
										</DataTableRow>
										<DataTableRow className="nk-tb-col-tools">
											<ul className="nk-tb-actions gx-1">
												<li>
													<UncontrolledDropdown>
														<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
															<Icon name="more-h"></Icon>
														</DropdownToggle>
														<DropdownMenu end>
															<ul className="link-list-opt no-bdr">
																<DropdownItem
																	tag="a"
																	href="#view"
																	onClick={(event) => viewDetail(event, item.recap_branch_id)}
																>
																	<Icon name="eye"></Icon>
																	<span>View</span>
																</DropdownItem>
															</ul>
														</DropdownMenu>
													</UncontrolledDropdown>
												</li>
											</ul>
										</DataTableRow>
									</DataTableItem>
								);
							})}

							{(recapHeader && recapDetail?.docs?.length > 0) && (
								<DataTableItem className="p-4">
									<DataTableRow size="lg" className="p-3">
										<span className="tb-lead fw-bold">Total Employee</span>
									</DataTableRow>
									<DataTableRow size="lg">
										<span className="tb-lead fw-bold">{formatNumber(recapHeader.recap_company_total_employee)}</span>
									</DataTableRow>
								</DataTableItem>
							)}
						</DataTableBody>

						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{recapDetail?.docs?.length == 0 && <span className="text-silent">No Recapitualtion Branch found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && recapDetail?.totalPage > 1 && (
									<>
										<PaginationComponent
											itemPerPage={recapDetail?.limit}
											totalItems={recapDetail?.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (recapDetail?.totalData) ? (recapDetail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(recapDetail?.totalData ?? 0) : 0}</span>
											<UncontrolledDropdown>
												<DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
													<Icon name="chevron-down"></Icon>
												</DropdownToggle>
												<DropdownMenu end className="dropdown-menu-xs">
													<ul className="link-check">
														<li>
															<span>Show</span>
														</li>
														<li className={itemPerPage === 20 ? "active" : ""}>
															<DropdownItem
																tag="a"
																href="#dropdownitem"
																onClick={(ev) => {
																	ev.preventDefault();
																	onLimitChange(20);
																}}
															>
																20
															</DropdownItem>
														</li>
														<li className={itemPerPage === 100 ? "active" : ""}>
															<DropdownItem
																tag="a"
																href="#dropdownitem"
																onClick={(ev) => {
																	ev.preventDefault();
																	onLimitChange(100);
																}}
															>
																100
															</DropdownItem>
														</li>
													</ul>
												</DropdownMenu>
											</UncontrolledDropdown>
										</div>
									</>
								)}

							</div>
						</div>
					</DataTable>
				</Block>

				<BranchCorrectionModal
					modal={modal.branchCorrection}
					totalBranch={recapHeader?.recap_company_total_branch}
					onSubmit={handleEditTotalBranch}
					closeModal={() => setModal({ ...modal, branchCorrection: false })}
					isLoading={isLoadingData.branchCorrection}
				/>

				{(recapHeader && recapHeader.branches.length > 0) && (
					<AddBranch
						modal={modal.createBranch}
						formData={formCreateBranch}
						setFormData={setFormCreateBranch}
						branches={recapHeader.branches}
						onSubmit={handleAddBranch}
						closeModal={() => closeModalAddBranch()}
						isLoading={isLoadingData.createBranch}
					/>
				)}

				{(recapHeader && recapHeader.recap_company_prainvoice == 0) && (
					<PrainvoiceModal
						groups={recapHeader?.generated == 0 ? [{ company_group_name: 'ALL GROUP', company_group_id: 0 }, ...recapHeader?.groups] : recapHeader?.groups}
						modal={modal.createPrainvoice}
						formData={recapHeader}
						onSubmit={handleCreatePrainvoice}
						closeModal={() => setModal({ ...modal, createPrainvoice: false })}
						isLoading={isLoadingData.createPrainvoice}
					/>
				)}

			</Content>
		</React.Fragment >
	) : (
		<AccessDenied />
	);
};
export default RecapView;
