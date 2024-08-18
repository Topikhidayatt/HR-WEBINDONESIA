import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { Spinner, UncontrolledAlert } from "reactstrap";
import { useLocation, useNavigate } from "react-router-dom";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, Icon, Row } from "@components/Component";

import { useAppraisalSaveMutation, useAppraisalViewQuery } from "./appraisalApi";

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from "../../../utils/access";

const AppraisalAdd = () => {
	const title = "Appraisal Add";
	const { canAccess } = useAccess();
	const location = useLocation();
	const navigate = useNavigate();
	const { id } = location.state;

	const [selectedCells, setSelectedCells] = useState({});
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({ recomendation: null, note: null });

	const { data: appraisal, isLoading, refetch } = useAppraisalViewQuery(id);
	const [appraisalSaveApi] = useAppraisalSaveMutation();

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

	const handleSelect = (criteriaId, assessment) => {
		setSelectedCells((prev) => ({
			...prev,
			[criteriaId]: assessment,
		}));
	};

	const handleSubmit = () => {
		Swal.fire({
			title: `Save this Appraisal?`,
			text: "You won't be able to revert or edit this appraisal",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Save`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData(true);
					const outputData = Object.keys(selectedCells).map(key => {
						return {
							appraisal_criteria_id: parseInt(key, 10),
							...selectedCells[key]
						};
					});

					await appraisalSaveApi({
						id: appraisal?.headers?.appraisal_employee_id,
						body: {
							assessments: outputData,
							recomendation: formData.recomendation,
							note: formData.note,
						}
					}).unwrap();

					setAlert({
						open: true,
						message: `Appraisal Has Been Saved`,
						type: 'success',
					})

					setTimeout(() => {
						navigate('/hr/appraisal');
					}, 1000);
				} catch (err) {
					setAlert({
						open: true,
						message: err.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingData(false);
					await refetch();
				}
			}
		});
	}

	return (
		<>
			<Head title={title} />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							{canAccess('appraisal_edit') && (
								<div className="toggle-wrap nk-block-tools-toggle">
									<Button color="primary" onClick={handleSubmit} disabled={(appraisal?.criterias.length != Object.keys(selectedCells).length || isLoadingData)}>
										{isLoadingData ? <Spinner size="sm" /> : "Save Appraisal"}
									</Button>
								</div>
							)}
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
						<>
							<div className="invoice">
								<div className="invoice-wrap" style={{ padding: '2rem' }}>
									<div className="" style={{ paddingBottom: '0px' }}>
										<h4 className="title text-center">{appraisal?.headers?.appraisal_name}</h4>
										<div className="divider" />
										<div className="row mt-5 mb-2">
											<div className="col-md-4">
												<div className="form-group">
													<small className="tb-head">NAMA KARYAWAN</small>
													<h6>{`${appraisal?.headers?.employee_name} (${appraisal?.headers?.employee_nip})`}</h6>
												</div>
												<div className="form-group">
													<small className="tb-head">APPRAISAL PERIODE</small>
													<h6>{moment(appraisal?.headers?.appraisal_employee_date_start, 'Y-MM-DD').format('DD MMMM Y')} / {moment(appraisal?.headers?.appraisal_employee_date_start, 'Y-MM-DD').format('DD MMMM Y')}</h6>
												</div>
											</div>
											<div className="col-md-4">
												<div className="form-group">
													<small className="tb-head">JABATAN</small>
													<h6>{appraisal?.headers?.position_name}</h6>
												</div>
												<div className="form-group">
													<small className="tb-head">Employee Contract</small>
													<h6>{moment(appraisal?.headers?.appraisal_employee_start_join, 'Y-MM-DD').format('DD MMMM Y')} / {moment(appraisal?.headers?.appraisal_employee_end_join, 'Y-MM-DD').format('DD MMMM Y')}</h6>
												</div>

											</div>
											<div className="col-md-4">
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
									</div>
								</div>
							</div>
							<Block>
								<DataTable className="card-stretch">
									<>
										<div className="card-inner " style={{ padding: '15px' }}>
											<div className="card-title-group mx-1 py-1">
												<div className="card-tools">
													<ul className="nk-block-tools g-3">
														<li>
															<h6 className="text-primary">Criteria & Assessment</h6>
														</li>
													</ul>
												</div>
											</div>
										</div>
										<div className="card-inner p-0">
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
																	const isSelected = selectedCells[item.appraisal_criteria_id]?.appraisal_assessment_number === key + 1;

																	return (
																		<td
																			className={`assessment-wrapper clickable ${isSelected ? 'assessment-highlight' : ''}`}
																			width="20%"
																			key={key + 1}
																			onClick={() => canAccess('appraisal_edit') && handleSelect(item.appraisal_criteria_id, assessment)}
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
										<div className="card-inner">
											<Row>
												<Col md="6">
													<div className="form-group">
														<label className="form-label" for="recommendation">Recommendation</label>
														<textarea
															id="recommendation"
															placeholder="Appraisal Recomendation"
															className="form-control-xl form-control no-resize"
															style={{ minHeight: '90px' }}
															value={formData.recomendation}
															onChange={(e) => setFormData({ ...formData, recomendation: e.target.value })}
														/>
													</div>
												</Col>
												<Col md="6">
													<div className="form-group">
														<label className="form-label">Note</label>
														<textarea
															placeholder="Appraisal Note"
															className="form-control-xl form-control no-resize"
															style={{ minHeight: '90px' }}
															value={formData.note}
															onChange={(e) => setFormData({ ...formData, note: e.target.value })}
														/>
													</div>
												</Col>
											</Row>
										</div>
									</>
								</DataTable>
							</Block>
						</>
					)}
				</Block>
			</Content>
		</>
	);
};
export default AppraisalAdd;
