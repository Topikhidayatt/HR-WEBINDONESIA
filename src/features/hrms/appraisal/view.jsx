import React, { useEffect, useRef, useState } from "react";

import _ from 'lodash';
import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { useLocation } from "react-router-dom";
import { useReactToPrint } from 'react-to-print';
import { Badge, Spinner, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { useAppraisalApprovalMutation, useAppraisalViewQuery } from "./appraisalApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const AppraisalView = () => {
	const title = "Appraisal View";
	const location = useLocation();
	const { id } = location.state;
	const componentRef = useRef();
	const { canAccess } = useAccess();
	const user = useSelector(memoizedUserSelector);

	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [selectedCells, setSelectedCells] = useState({});
	const [isLoadingData, setIsLoadingData] = useState({ approval: false });

	const [appraisalApprovalApi] = useAppraisalApprovalMutation();
	const { data: appraisal, isLoading, refetch } = useAppraisalViewQuery(id);

	useEffect(() => {
		if (_.isEmpty(selectedCells)) {
			setSelectedCells(appraisal?.results);
		}
	}, [appraisal?.results]);

	const handlePrint = useReactToPrint({
		content: () => componentRef.current,
	});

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
			title: `Publish Appraisal?`,
			text: "Are you sure want to publish this Appraisal?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approval: true });
					await appraisalApprovalApi({ id, type: 'publish' }).unwrap();

					setAlert({
						open: true,
						message: `Appraisal has been published`,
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
					setIsLoadingData({ ...isLoadingData, approval: false });
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Appraisal?`,
			text: "Are you sure want to Approve this Appraisal?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approval: true });
					await appraisalApprovalApi({ id, type: 'approved' }).unwrap();

					setAlert({
						open: true,
						message: `Appraisal has been Approved`,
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
					setIsLoadingData({ ...isLoadingData, approval: false });
				}
			}
		});
	}

	return canAccess('appraisal_detail') ? (
		<React.Fragment>
			<Head title={title} />
			<Content>
				<>
					<iframe id="ifmcontentstoprint" style={{ height: '0px', width: '0px', position: 'absolute' }}></iframe>
					<BlockHead size="sm">
						<BlockBetween>
							<BlockHeadContent>
								<BlockTitle tag="h3" page>
									{title}
								</BlockTitle>
								<div>
									<span>
										<Badge color={(appraisal?.headers?.appraisal_employee_status > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
										<Badge color={(appraisal?.headers?.appraisal_employee_status > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge>
									</span>
								</div>
							</BlockHeadContent>
							<BlockHeadContent>
								<ul className="nk-block-tools g-3">
									<li>
										<Button color="info" onClick={handlePrint}>
											Print Appraisal
										</Button>
									</li>
									{user.user_role == 'supervisor' && appraisal?.headers?.appraisal_employee_status == 0 && canAccess('appraisal_publish') && (
										<li>
											<Button color="primary" onClick={() => handlePublish()}>
												{isLoadingData.approval ? <Spinner color="light" size={"sm"} /> : "Publish"}
											</Button>
										</li>
									)}
									{user.user_role == 'manager' && appraisal?.headers?.appraisal_employee_status == 1 && canAccess('appraisal_approve') && (
										<li>
											<Button color="primary" onClick={() => handleApprove()}>
												{isLoadingData.approval ? <Spinner color="light" size={"sm"} /> : "Approved"}
											</Button>
										</li>
									)}
								</ul>
							</BlockHeadContent>
						</BlockBetween>
						{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>}
					</BlockHead>
					<Block>
						{isLoading ? (
							<Skeleton height={'80vh'} />
						) : (
							<div className="invoice" id="appraisals" ref={componentRef}>
								<div className="invoice-wrap" style={{ padding: '2rem' }}>
									<h4 className="title text-center">FORMULIR PENILAIAN KONDITE KARYAWAN</h4>
									<div className="divider" />
									<div className="row mt-5 mb-5">
										<div className="col-4">
											<div className="form-group">
												<small className="tb-head">NAMA KARYAWAN</small>
												<h6>{`${appraisal?.headers?.employee_name} (${appraisal?.headers?.employee_nip})`}</h6>
											</div>
											<div className="form-group">
												<small className="tb-head">APPRAISAL PERIODE</small>
												<h6>{moment(appraisal?.headers?.appraisal_employee_date_start, 'Y-MM-DD').format('DD MMMM Y')} / {moment(appraisal?.headers?.appraisal_employee_date_start, 'Y-MM-DD').format('DD MMMM Y')}</h6>
											</div>
										</div>
										<div className="col-4">
											<div className="form-group">
												<small className="tb-head">JABATAN</small>
												<h6>{appraisal?.headers?.position_name}</h6>
											</div>
											<div className="form-group">
												<small className="tb-head">Employee Contract</small>
												<h6>{moment(appraisal?.headers?.appraisal_employee_start_join, 'Y-MM-DD').format('DD MMMM Y')} / {moment(appraisal?.headers?.appraisal_employee_end_join, 'Y-MM-DD').format('DD MMMM Y')}</h6>
											</div>

										</div>
										<div className="col-4">
											<div className="form-group">
												<small className="tb-head">STATUS KARYAWAN</small>
												<h6>{appraisal?.headers?.appraisal_employee_current_status_text}</h6>
											</div>
											<div className="form-group">
												<small className="tb-head">ASSESSMENT PURPOSE</small>
												<h6>{appraisal?.headers?.appraisal_employee_purpose}</h6>
											</div>
										</div>
									</div>

									<div className="invoice-bill">
										<div className="table-responsive">
											<table className="table table-bordered table-resposive">
												<thead>
													<tr>
														<th scope="col" style={{ width: '10px' }}>No</th>
														<th scope="col">Criteria</th>
														<th scope="col" className="text-center" colSpan={appraisal?.headers?.appraisal_total_assessment}>Assesment</th>
													</tr>
												</thead>
												<tbody>
													{appraisal?.criterias.map((item, index) => {
														return (
															<tr key={item.appraisal_criteria_id}>
																<td width="20">{index + 1}</td>
																<th className="assessment-wrapper">
																	<div>{item.appraisal_criteria_description}</div>
																</th>
																{new Array(appraisal?.headers?.appraisal_total_assessment).fill(0).map((_, key) => {
																	const assessment = item.assessments.find((a) => a.appraisal_assessment_number === (key + 1));
																	let isSelected = false;
																	if (assessment && selectedCells) {
																		isSelected = selectedCells[item.appraisal_criteria_id]?.appraisal_assessment_number === key + 1;
																	}

																	return (
																		<td
																			className={`assessment-wrapper  ${isSelected ? 'assessment-highlight' : ''}`}
																			width="20%"
																			key={key + 1}
																		>
																			<p>{assessment?.appraisal_assessment_description}</p>
																			<a className="assessment-value">{assessment?.appraisal_assessment_value}</a>
																		</td>
																	);
																})}
															</tr>
														);
													})}
												</tbody>
											</table>
										</div>

										<div className="row mt-4">
											<div className="col-6">
												<div className="form-group">
													<small className="tb-head">TOTAL VALUE</small>
													<h6>{appraisal?.headers?.appraisal_employee_value} / {appraisal?.criterias.length} = {appraisal?.headers?.appraisal_employee_total}</h6>
												</div>
												<div className="form-group">
													<small className="tb-head">RECOMMENDATION</small>
													<h6>{appraisal?.headers?.appraisal_employee_recommendation}</h6>
												</div>
												<div className="form-group">
													<small className="tb-head">NOTE</small>
													<h6>{appraisal?.headers?.appraisal_employee_note}</h6>
												</div>
											</div>
											<div className="col-6">
												<table className="table table-striped table-bordered">
													<thead>
														<tr>
															<th className="text-center" colSpan="2">KRITERIA NILAI</th>
															<th className="text-center">PERDIKAT</th>
														</tr>
													</thead>
													<tfoot>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 90 ? 'bg-success' : ''}`}>90 - 100</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 90 ? 'bg-success' : ''}`}>A</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 90 ? 'bg-success' : ''}`}>Sangat Baik</td>
														</tr>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 79 && appraisal?.headers?.appraisal_employee_total < 90 ? 'bg-success' : ''}`}>79 - 89</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 79 && appraisal?.headers?.appraisal_employee_total < 90 ? 'bg-success' : ''}`}>B</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 79 && appraisal?.headers?.appraisal_employee_total < 90 ? 'bg-success' : ''}`}>Baik</td>
														</tr>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 68 && appraisal?.headers?.appraisal_employee_total < 79 ? 'bg-success' : ''}`}>68 - 78</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 68 && appraisal?.headers?.appraisal_employee_total < 79 ? 'bg-success' : ''}`}>C</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 68 && appraisal?.headers?.appraisal_employee_total < 79 ? 'bg-success' : ''}`}>Cukup</td>
														</tr>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 57 && appraisal?.headers?.appraisal_employee_total < 68 ? 'bg-success' : ''}`}>57 - 67</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 57 && appraisal?.headers?.appraisal_employee_total < 68 ? 'bg-success' : ''}`}>D</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 57 && appraisal?.headers?.appraisal_employee_total < 68 ? 'bg-success' : ''}`}>Kurang</td>
														</tr>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 46 && appraisal?.headers?.appraisal_employee_total < 57 ? 'bg-success' : ''}`}>46 - 56</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 46 && appraisal?.headers?.appraisal_employee_total < 57 ? 'bg-success' : ''}`}>E</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total >= 46 && appraisal?.headers?.appraisal_employee_total < 57 ? 'bg-success' : ''}`}>Kurang Sekali</td>
														</tr>
														<tr>
															<td className={`${appraisal?.headers?.appraisal_employee_total < 46 ? 'bg-success' : ''}`}>&lt; 46</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total < 46 ? 'bg-success' : ''}`}>F</td>
															<td className={`${appraisal?.headers?.appraisal_employee_total < 46 ? 'bg-success' : ''}`}>Sangat Kurang</td>
														</tr>
													</tfoot>
												</table>
											</div>
										</div>

										<Row className="mt-5">
											<Col size="3" className="text-center">
												<div>Supervisor</div>
												<div style={{ marginTop: '100px' }}>
													<div>(...........................................)</div>
												</div>
											</Col>
											<Col size="3" className="text-center">
												<div>Manager</div>
												<div style={{ marginTop: '100px' }}>
													<div>(...........................................)</div>
												</div>
											</Col>
											<Col size="3" className="text-center">
												<div>Direktur</div>
												<div style={{ marginTop: '100px' }}>
													<div>(...........................................)</div>
												</div>
											</Col>
											<Col size="3" className="text-center">
												<div>Direktur Umum</div>
												<div style={{ marginTop: '100px' }}>
													<div>(...........................................)</div>
												</div>
											</Col>
										</Row>
									</div>
								</div>
							</div>
						)}
					</Block>
				</>
			</Content>
		</React.Fragment>
	) : (
		<AccessDenied />
	);
};
export default AppraisalView;
