import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { useLocation } from "react-router-dom";
import { Spinner, UncontrolledAlert } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, Icon, Row } from "@components/Component";

import CriteriaModal from "./CriteriaModal";
import useAccess from "../../../utils/access";
import AssessmentModal from "./AssessmentModal";
import EditTotalAssessment from "./EditTotalAssessment";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { BlockContent } from "../../../components/Component";
import { useAppraisalTemplateCreateAssessmentMutation, useAppraisalTemplateCreateCriteriaMutation, useAppraisalTemplateDeleteAssessmentMutation, useAppraisalTemplateDeleteCriteriaMutation, useAppraisalTemplateEditAssessmentMutation, useAppraisalTemplateEditCriteriaMutation, useAppraisalTemplateEditTotalMutation, useAppraisalTemplateViewQuery } from "./appraisalTemplateApi";

import 'react-loading-skeleton/dist/skeleton.css'

const AppraisalView = () => {
	const { canAccess } = useAccess();
	const title = "Detail Appraisal Template"
	const location = useLocation();
	const { id } = location.state;

	const [criteriaSelected, setCriteriaSelected] = useState(null);
	const [assessmentSelected, setAssessmentSelected] = useState(null);
	const [isLoadingData, setIsLoadingData] = useState({
		totalAssessment: false,
		assessment: false,
		criteria: false,
		deleteCriteria: false,
	});
	const [modal, setModal] = useState({
		totalAssessment: false,
		assessment: false,
		criteria: false,
		deleteCriteria: false,
	})
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [editTotalAssessmentApi] = useAppraisalTemplateEditTotalMutation();
	const [createCriteriaApi] = useAppraisalTemplateCreateCriteriaMutation();
	const [editCriteriaApi] = useAppraisalTemplateEditCriteriaMutation();
	const [deleteCriteriaApi] = useAppraisalTemplateDeleteCriteriaMutation();
	const [createAssessmentApi] = useAppraisalTemplateCreateAssessmentMutation();
	const [editAssessmentApi] = useAppraisalTemplateEditAssessmentMutation();
	const [deleteAssessmentApi] = useAppraisalTemplateDeleteAssessmentMutation();
	const { data: appraisal, isLoading, refetch } = useAppraisalTemplateViewQuery(id);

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

	const handleEditTotalAssessment = async (total) => {
		try {
			setIsLoadingData({ ...isLoadingData, totalAssessment: true });
			await editTotalAssessmentApi({ id, body: { total } }).unwrap();

			setAlert({
				open: true,
				message: `Total Assessment has been Updated`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal({ ...modal, totalAssessment: false });
			setIsLoadingData({ ...isLoadingData, totalAssessment: false });
		}
	}

	const handleCriteriaSubmit = async (formData) => {
		try {
			setIsLoadingData({ ...isLoadingData, criteria: true });
			if (formData.criteriaId != null) {
				await editCriteriaApi({
					id: formData.criteriaId,
					body: { criteria: formData.criteria }
				}).unwrap();
			} else {
				await createCriteriaApi({
					id,
					body: { criteria: formData.criteria }
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Criteria has been ${formData.criteriaId != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal({ ...modal, criteria: false });
			setCriteriaSelected(null);
			setIsLoadingData({ ...isLoadingData, criteria: false });
		}
	}

	const handleDeleteCriteria = async (criteriaId) => {
		Swal.fire({
			title: `Delete Criteria?`,
			text: "Are you sure want to delete this Criteria?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approve: true });
					await deleteCriteriaApi(criteriaId).unwrap();

					setAlert({
						open: true,
						message: `Criteria has been Deleted`,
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
					setIsLoadingData({ ...isLoadingData, approve: false });
				}
			}
		});
	}

	const handleAssessmentSubmit = async (formData) => {
		try {
			setIsLoadingData({ ...isLoadingData, assessment: true });
			if (formData.assessmentId != null) {
				await editAssessmentApi({
					id: formData.assessmentId,
					body: {
						assessment: formData.assessment,
						value: formData.value,
					}
				}).unwrap();
			} else {
				await createAssessmentApi({
					id: formData.criteriaId,
					body: {
						assessment: formData.assessment,
						value: formData.value,
						number: formData.number,
					}
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Assessment has been ${formData.assessmentId != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal({ ...modal, assessment: false });
			setCriteriaSelected(null);
			setIsLoadingData({ ...isLoadingData, assessment: false });
		}
	}

	const handleDeleteAssessment = async (assessmentId) => {
		Swal.fire({
			title: `Delete Assessment?`,
			text: "Are you sure want to delete this Assessment?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approve: true });
					await deleteAssessmentApi(assessmentId).unwrap();

					setAlert({
						open: true,
						message: `Assessment has been Deleted`,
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
					setIsLoadingData({ ...isLoadingData, approve: false });
				}
			}
		});
	}

	return (
		<React.Fragment>
			<Head title="Detail Appraisal"></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>
				{isLoading ? (
					<Skeleton height={600} />
				) : (
					<Block>
						<DataTable className="card-stretch">
							<div className="card-inner">
								<Row>
									<Col md="3">
										<small className="tb-head">Name</small>
										<h6 className="mt-1">{appraisal?.headers?.appraisal_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Company</small>
										<h6 className="mt-1">{appraisal?.headers?.company_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Group</small>
										<h6 className="mt-1">{appraisal?.headers?.company_group_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Position</small>
										<h6 className="mt-1">{appraisal?.headers?.position_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Total Assesment</small>
										<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'start' }}>
											<h6 className={`mb-1 me-2 ${!appraisal?.headers?.appraisal_editable && 'mt-1'}`}>{appraisal?.headers?.appraisal_total_assessment}</h6>
											{appraisal?.headers?.appraisal_editable && canAccess('appraisal_template_edit') && (
												<Button className="ms-0 mb-1 ps-0 btn-sm" onClick={() => setModal({ ...modal, totalAssessment: true })}>
													<Icon name="edit" />
												</Button>
											)}
										</div>
									</Col>
								</Row>
							</div>
							{
								appraisal?.criterias.length > 0 ? (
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
												{appraisal?.headers?.appraisal_editable && canAccess('appraisal_template_edit') && (
													<div className="card-tools">
														<ul className="nk-block-tools g-3">
															<li>
																<Button color="primary" disabled={isLoadingData.createCriteria} onClick={() => setModal({ ...modal, criteria: true })}>
																	{isLoadingData.createCriteria ? <Spinner color="light" size={"sm"} /> : "Add Criteria"}
																</Button>
															</li>
														</ul>
													</div>
												)}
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
													{appraisal?.criterias.map((item, index) => (
														<tr key={item.appraisal_criteria_id}>
															<td width="20">{index + 1}</td>
															<th className="assessment-wrapper">
																<div>{item.appraisal_criteria_description}</div>
																{appraisal?.headers?.appraisal_editable && canAccess('appraisal_template_edit') && (
																	<>
																		<a
																			href="#"
																			onClick={(e) => {
																				e.preventDefault();
																				setCriteriaSelected({ criteriaId: item.appraisal_criteria_id, criteria: item.appraisal_criteria_description });
																				setModal({ ...modal, criteria: true });
																			}}
																			className="criteria-edit"
																		>
																			<Icon name="edit" />
																		</a>
																		<a
																			href="#"
																			onClick={(e) => {
																				e.preventDefault();
																				if (isLoading.deleteCriteria) {
																					return;
																				}
																				handleDeleteCriteria(item.appraisal_criteria_id);
																			}}
																			className="criteria-delete"
																		>
																			{isLoadingData.deleteCriteria ? <Spinner color="light" size={"sm"} /> : <Icon name="trash" />}
																		</a>
																	</>
																)}
															</th>
															{new Array(appraisal?.headers?.appraisal_total_assessment).fill(0).map((_, key) => {
																const assessment = item.assessments.find((item) => item.appraisal_assessment_number == (key + 1));
																return (
																	<td className={`assessment-wrapper ${assessment.appraisal_assessment_id == null && 'text-center'}`} width="20%" key={key + 1} >
																		{assessment.appraisal_assessment_id != null ? (
																			<>
																				<p>{assessment.appraisal_assessment_description}</p>
																				<a class="assessment-value">{assessment.appraisal_assessment_value}</a>
																				{appraisal?.headers?.appraisal_editable && canAccess('appraisal_template_edit') && (
																					<>
																						<a
																							href="#"
																							onClick={(e) => {
																								e.preventDefault();
																								setAssessmentSelected({
																									criteriaId: item.appraisal_criteria_id,
																									assessmentId: assessment.appraisal_assessment_id,
																									number: assessment.appraisal_assessment_number,
																									assessmentValue: assessment.appraisal_assessment_value,
																									assessment: assessment.appraisal_assessment_description,
																								});
																								setModal({ ...modal, assessment: true });
																							}}
																							class="assessment-edit"
																						>
																							<Icon name="edit" />
																						</a>
																						<a
																							href="#"
																							onClick={(e) => {
																								e.preventDefault();
																								handleDeleteAssessment(assessment.appraisal_assessment_id);
																							}}
																							class="assessment-delete"
																						>
																							<Icon name="trash" />
																						</a>
																					</>
																				)}
																			</>
																		) : (
																			<>
																				<Button
																					color="secondary"
																					className="btn-sm"
																					onClick={() => {
																						setAssessmentSelected({ number: key + 1, criteriaId: item.appraisal_criteria_id });
																						setModal({ ...modal, assessment: true });
																					}}>
																					+ Add New
																				</Button>
																			</>
																		)}
																	</td>
																)
															})}

														</tr>
													))}
												</tbody>
											</table>
										</div>
									</>
								) : (
									<div className="card-inner mb-5 mt-5">
										<div className="justify-center flex-column align-center">
											<div className="nk-block-image w-200px mb-3">
												<EmptyIcon />
											</div>
											<BlockContent>
												<div className="nk-block-content-head pb-4 px-lg-4 text-center mb-4">
													<h5 clasName="mt-5">Add Criteria!</h5>
													<p className="text-soft">
														Appraisal criteria is not available.
													</p>
												</div>
											</BlockContent>
											{canAccess('appraisal_template_edit') && (
												<BlockContent className="flex-shrink-0">
													<Button color="white" onClick={() => setModal({ ...modal, criteria: true })} outline className="btn-outline-primary btn-dim">
														Add Criteria
													</Button>
												</BlockContent>
											)}
										</div>
									</div>
								)
							}
						</DataTable>
					</Block>
				)}
			</Content>

			<EditTotalAssessment
				modal={modal.totalAssessment}
				closeModal={() => setModal({ ...modal, totalAssessment: false })}
				onSubmit={handleEditTotalAssessment}
				totalAssessment={appraisal?.headers?.appraisal_total_assessment}
				isLoading={isLoadingData.totalAssessment}
			/>
			<CriteriaModal
				modal={modal.criteria}
				closeModal={() => setModal({ ...modal, criteria: false })}
				isLoading={isLoadingData.criteria}
				onSubmit={handleCriteriaSubmit}
				defaultValue={criteriaSelected}
			/>
			<AssessmentModal
				modal={modal.assessment}
				closeModal={() => setModal({ ...modal, assessment: false })}
				isLoading={isLoadingData.assessment}
				onSubmit={handleAssessmentSubmit}
				defaultValue={assessmentSelected}
			/>
		</React.Fragment>
	);
};
export default AppraisalView;
