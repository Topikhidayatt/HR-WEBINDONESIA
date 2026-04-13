import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, Spinner, UncontrolledAlert } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockHeadContent, Button, Col, Icon, Row } from "@components/Component";

import { memoizedUserSelector } from "../../../../../store/reducers/authSlice";

import 'react-loading-skeleton/dist/skeleton.css'
import { useEmployeeChangeApproveMutation, useEmployeeChangePublishMutation, useEmployeeChangeViewQuery } from "./employeeChangeApi";
import _ from 'lodash';

const DetailView = ({ pop, id }) => {
	const user = useSelector(memoizedUserSelector);

	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [isLoadingData, setIsLoadingData] = useState({
		publish: false,
		approve: false,
		uploadFile: false,
		process: false,
	});

	const [publishRequestApi] = useEmployeeChangePublishMutation();
	const [approvedRequestApi] = useEmployeeChangeApproveMutation()
	const { data: employee, isLoading, refetch } = useEmployeeChangeViewQuery(id);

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


	const handlePublish = () => {
		Swal.fire({
			title: `Publish Request?`,
			text: "Are you sure want to publish this request change employee information?",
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
			text: "Are you sure want to Approve this request change employee information?",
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

					setTimeout(() => {
						pop();
					}, 1000);
				}
			}
		});
	}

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
								{isLoading && (
									<Skeleton width={100} height={20} color="grey" />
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
											<Badge color={(employee && employee?.employee_temp_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Staffly</Badge>
											<Badge color={(employee && employee?.employee_temp_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Staffly</Badge>
											<Badge color={(employee && employee?.employee_temp_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Staffly</Badge>
										</span>
									)}
								</div>
							</BlockHeadContent>
							<BlockHeadContent>
								<div className="toggle-wrap nk-block-tools-toggle">
									{employee && (
										<>
											<div className="toggle-expand-content" >
												<ul className="nk-block-tools g-3">
													{employee && employee?.employee_temp_status <= 1 && user.user_role == 'supervisor' && (
														<li>
															<Button color="primary" onClick={() => handlePublish()} disabled={isLoadingData.publish}>
																{isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Publish"}
															</Button>
														</li>
													)}
													{employee && employee.employee_temp_status == 2 && user.user_role == 'manager' && (
														<li>
															<Button color="primary" onClick={() => handleApprove()} disabled={isLoadingData.approve}>
																{isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
															</Button>
														</li>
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
											<Row className="mb-4">
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Employee Name</div>
														<div className="text-black">
															<strong>{employee.employee_name} ({employee.employee_nip})</strong>
														</div>
													</div>
												</Col>
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Change Type</div>
														<div className="text-black">
															<strong>{_.capitalize(employee.employee_temp_type)}</strong>
														</div>
													</div>
												</Col>
											</Row>
											<Row className="mb-4">
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Company</div>
														<div className="text-black">
															<strong>{employee.company_name}</strong>
														</div>
													</div>
												</Col>
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Group</div>
														<div className="text-black">
															<strong>{employee.company_group_name}</strong>
														</div>
													</div>
												</Col>
											</Row>
											<Row className="mb-4">
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Branch</div>
														<div className="text-black">
															<strong>{employee.branch_name}</strong>
														</div>
													</div>
												</Col>
												<Col md="6">
													<div className="form-group">
														<div className='text-gray'>Position</div>
														<div className="text-black">
															<strong>{employee.branch_name}</strong>
														</div>
													</div>
												</Col>
											</Row>
											<div className="form-group">
												<div className='text-gray'>Request Date</div>
												<div className="text-black">
													<strong>{moment(employee.employee_created).format('dddd, DD MMMM Y hh:mm A')}</strong>
												</div>
											</div>
										</CardBody>
									</Card>
								)}
							</Col>
							<Col md="4">
								{isLoading ? (
									<Skeleton height={445.6} />
								) : (
									<Card className='border shadow'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between'>
											<h6>Current Information</h6>
										</CardHeader>
										<CardBody className="pb-4">
											{employee?.currentData?.map((item) => (
												<div className="form-group" key={item.label}>
													<label className="form-label">{item.label} </label>
													<div className="form-control-wrap">
														<input type="text" className="form-control" disabled value={item.value} />
													</div>
												</div>
											))}
										</CardBody>
									</Card>
								)}
							</Col>
							<Col md="4">
								{isLoading ? (
									<Skeleton height={445.6} />
								) : (
									<Card className='border shadow'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between'>
											<h6>Request Changed Information</h6>
										</CardHeader>
										<CardBody className="pb-4">
											{employee?.changedData?.map((item) => (
												<div className="form-group" key={item.label}>
													<label className="form-label">{item.label} </label>
													<div className="form-control-wrap">
														<input type="text" className="form-control" disabled value={item.value} />
													</div>
												</div>
											))}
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
