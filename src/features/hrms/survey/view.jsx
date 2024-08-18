import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from "react-router-dom";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledCollapse, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { capitalizeFirstChar } from "@utils/helpers";
import { findUpper, formatNumber } from "@utils/Utils";
import { BlockContent, Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import QuestionModal from "./QuestionModal";
import EmployeeModal from "./EmployeeModal";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { useSurveyApproveMutation, useSurveyDeleteMutation, useSurveyPublishMutation, useSurveyQuestionCreateMutation, useSurveyQuestionDeleteMutation, useSurveyQuestionEditMutation, useSurveyQuestionReorderMutation, useSurveyReceiverCreateMutation, useSurveyReceiverDeleteMultipleMutation, useSurveyReceiverDeleteSingleMutation, useSurveyViewQuery } from "./surveyApi";

import 'react-loading-skeleton/dist/skeleton.css';
import { useSelector } from "react-redux";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import useAccess from "../../../utils/access";

const SurveyView = () => {
	const title = "Survey Detail"
	const location = useLocation();
	const navigate = useNavigate();
	const { id } = location.state;
	const user = useSelector(memoizedUserSelector)
	const { canAccess } = useAccess();

	const [openId, setOpenId] = useState("1");

	const [questionSelected, setQuestionSelected] = useState(null);
	const [questions, setQuestions] = useState([]);
	const [modal, setModal] = useState({ question: false, receiver: false });
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
	const [currentItems, setCurrentItems] = useState([]);
	const [detail, setDetails] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [filterSearch, setFilterSearch] = useState('');
	const [itemPerPage] = useState(10);
	const [isLoadingData, setIsLoadingData] = useState({
		question: false,
		receiver: false,
		deleteMultipleReceiver: false,
		deleteSingleReceiver: { id: null, loading: false },
		publish: false,
		approve: false,
	});

	const [generateReceiverApi] = useSurveyReceiverCreateMutation();
	const [deleteReceiverMultipleApi] = useSurveyReceiverDeleteMultipleMutation();
	const [deleteReceiverSingleApi] = useSurveyReceiverDeleteSingleMutation();
	const [reOrderQuestionApi] = useSurveyQuestionReorderMutation();
	const [createQuestionApi] = useSurveyQuestionCreateMutation();
	const [editQuestionApi] = useSurveyQuestionEditMutation();
	const [deleteQuestionApi] = useSurveyQuestionDeleteMutation();
	const [deleteSurveyApi] = useSurveyDeleteMutation();
	const [publishSurveyApi] = useSurveyPublishMutation();
	const [approveSurveyApi] = useSurveyApproveMutation();
	const { data: appraisal, isLoading, refetch } = useSurveyViewQuery(id);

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
		if (appraisal?.questions) {
			setQuestions(appraisal.questions);
		}
	}, [appraisal?.questions])

	useEffect(() => {
		if (appraisal && appraisal?.receivers) {
			// Filter search
			let filteredReceivers = appraisal.receivers;
			if (filterSearch.trim() !== '') {
				filteredReceivers = filteredReceivers.filter(receiver =>
					receiver.employee_name.toLowerCase().includes(filterSearch.trim().toLowerCase()) || receiver.employee_nip.toLowerCase().includes(filterSearch.trim().toLowerCase())
				);
			}

			setDetails(filteredReceivers);

			// Get current list, pagination
			const lastIndex = currentPage * itemPerPage;
			const firstIndex = lastIndex - itemPerPage;

			const currentData = filteredReceivers.slice(firstIndex, lastIndex);
			setCurrentItems(currentData);
		}
	}, [appraisal, currentPage, filterSearch]);

	const handleQuestionReOrder = async (result) => {
		const { destination, draggableId } = result;
		// dropped outside the list

		if (!destination) {
			return;
		} else {
			const items = Array.from(questions);
			const [reorderedItem] = items.splice(result.source.index, 1);
			items.splice(result.destination.index, 0, reorderedItem);

			setQuestions(items);
			await reOrderQuestionApi({ id: draggableId, body: { destination: destination.index } });
			refetch();
		}
	};

	const toggleCollapseSurvey = (param) => {
		if (param === openId) {
			setOpenId("0");
		} else {
			setOpenId(param);
		}
	};

	const handleQuestionEdit = async (row) => {
		setQuestionSelected({
			questionId: row.survey_question_id,
			type: { label: row.survey_question_type, value: row.survey_question_type },
			title: row.survey_question_title,
			choices: row.survey_question_choice,
		});
		setModal({ ...modal, question: true });
	}

	const handleQuestionSubmit = async (formData) => {
		try {
			setIsLoadingData({ ...isLoadingData, question: true });
			if (formData.questionId != null) {
				await editQuestionApi({
					id: formData.questionId,
					body: {
						title: formData.title,
						type: formData.type.value,
						choices: formData.choices,
					}
				}).unwrap();
			} else {
				await createQuestionApi({
					id: appraisal.survey_id,
					body: {
						title: formData.title,
						type: formData.type.value,
						choices: formData.choices,
					}
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Survey Question has been ${formData.questionId != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			await refetch();
			setModal({ ...modal, question: false });
			setIsLoadingData({ ...isLoadingData, question: false });
		}
	}

	const handleDeleteQuestion = async (questionId) => {
		Swal.fire({
			title: `Delete Question?`,
			text: "Are you sure want to delete this Question?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, question: true });
					await deleteQuestionApi(questionId).unwrap();

					setAlert({
						open: true,
						message: `Survey Question has been Deleted`,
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
					setIsLoadingData({ ...isLoadingData, question: false });
				}
			}
		});
	}

	const handleGenerateReceiver = async (data) => {
		try {
			if (data.length == 0) {
				throw "Please select at least 1 employee!";
			}

			setIsLoadingData({ ...isLoadingData, receiver: true });

			await generateReceiverApi({
				id: appraisal.survey_id,
				body: {
					ids: data
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Survey Receivers has been generated',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error || error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			await refetch();
			setIsLoadingData({ ...isLoadingData, receiver: false });
			setModal({ ...modal, receiver: false });
		}
	}

	const handleCheckedBoxSingle = (value) => {
		// Check if the checkbox corresponding to the given value is already checked
		const isChecked = employeeCheckboxes.includes(value);
		const updatedCheckboxes = isChecked
			? employeeCheckboxes.filter((id) => id !== value)
			: [...employeeCheckboxes, value];
		setEmployeeCheckboxes(updatedCheckboxes);
	};

	const handleCheckedBoxMultiple = () => {
		// Check if all checkboxes are already checked
		const allChecked = employeeCheckboxes.length === appraisal?.receivers?.length;
		const empsChecked = allChecked ? [] : appraisal?.receivers?.map((data) => data.survey_to_id);
		setEmployeeCheckboxes(empsChecked);
	};

	const handleDeleteSingleReceiver = async (surveyToIds) => {
		Swal.fire({
			title: `Delete Receiver?`,
			text: "Are you sure want to delete survey receiver?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, deleteSingleReceiver: { id: surveyToIds, loading: true } });

					await deleteReceiverSingleApi(surveyToIds).unwrap();

					setAlert({
						open: true,
						message: 'Survey Receiver has been deleted',
						type: 'success',
					})
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					await refetch();
					setIsLoadingData({ ...isLoadingData, deleteSingleReceiver: { id: null, loading: false } });
				}
			}
		});
	}

	const handleDeleteMultipleReceiver = async () => {
		Swal.fire({
			title: `Delete Receiver?`,
			text: "Are you sure want to delete survey receiver?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, deleteMultipleReceiver: true });

					await deleteReceiverMultipleApi({
						id,
						body: { ids: employeeCheckboxes }
					}).unwrap();

					setAlert({
						open: true,
						message: 'Survey Receiver has been deleted',
						type: 'success',
					})
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					setEmployeeCheckboxes([]);
					setIsLoadingData({ ...isLoadingData, deleteMultipleReceiver: false });
					await refetch();
				}
			}
		});
	}

	const handleDeleteSurvey = async () => {
		Swal.fire({
			title: `Delete Receiver?`,
			text: "Are you sure want to delete survey receiver?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, surveyDelete: true });

					await deleteSurveyApi(appraisal.survey_id).unwrap();

					setAlert({
						open: true,
						message: 'Survey has been deleted',
						type: 'success',
					});

					setTimeout(() => {
						navigate('/principal/survey');
					}, 2000);
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					await refetch();
					setIsLoadingData({ ...isLoadingData, surveyDelete: false });
				}
			}
		});
	}

	const handlePublish = () => {
		Swal.fire({
			title: `Publish Survey?`,
			text: "Are you sure want to publish this Survey?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, publish: true });
					await publishSurveyApi(appraisal.survey_id).unwrap();

					setAlert({
						open: true,
						message: `Survey has been published`,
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
					setIsLoadingData({ ...isLoadingData, publish: false });
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Survey?`,
			text: "Are you sure want to Approve this Survey?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approve: true });
					await approveSurveyApi(id).unwrap();

					setAlert({
						open: true,
						message: `Survey has been Approved`,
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

	const handleReceiverPageChange = (pageNumber) => setCurrentPage(pageNumber);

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
							<div className="toggle-wrap nk-block-tools-toggle">
								{appraisal && (
									<>
										<div className="toggle-expand-content" >
											<ul className="nk-block-tools g-3">
												<>
													{appraisal.survey_progress == 0 && appraisal.receivers.length > 0 && user.user_role == 'supervisor' && (
														<li>
															<Button color="primary" onClick={() => handlePublish()}>
																{isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Publish"}
															</Button>
														</li>
													)}
													{appraisal.survey_progress == 1 && user.user_role == 'manager' && (
														<li>
															<Button color="primary" onClick={() => handleApprove()}>
																{isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
															</Button>
														</li>
													)}
													{appraisal.survey_progress == 0 && canAccess('survey_delete') && (
														<li>
															<Button color="danger" onClick={() => handleDeleteSurvey()}>Delete</Button>
														</li>
													)}
												</>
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
				{isLoading ? (
					<>
						<Row>
							<Col size={12}>
								<Skeleton height={120} />
							</Col>
						</Row>
						<Row className="mt-3">
							<Col size={3}>
								<Skeleton height="60vh" />
							</Col>
							<Col size={9}>
								<Skeleton height="60vh" />
							</Col>
						</Row>
					</>
				) : (
					<Block>
						<Card className='border shadow'>
							<CardBody className="py-4">
								<Row>
									<Col md="2">
										<small className="tb-head">Title</small>
										<h6 className="mt-1">{appraisal?.survey_title}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Company</small>
										<h6 className="mt-1">{appraisal?.company_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Group</small>
										<h6 className="mt-1">{appraisal?.company_group_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Branch</small>
										<h6 className="mt-1">{appraisal?.branch_name}</h6>
									</Col>
									<Col md="2">
										<small className="tb-head">Receiver</small>
										<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'start' }}>
											<h6 className={`mb-1 me-2 ${!appraisal?.headers?.appraisal_editable && 'mt-1'}`}>{capitalizeFirstChar(appraisal?.survey_receiver)}</h6>
										</div>
									</Col>
									<Col md="2">
										<small className="tb-head">Status</small>
										<h6 className="mt-1">
											<Badge color="primary" className="ms-0">{appraisal?.survey_status}</Badge>
										</h6>
									</Col>
								</Row>
							</CardBody>
						</Card>
						{questions.length > 0 ? (
							<Row className="mt-3">
								<Col size={3}>
									<Card className="border shadow">
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Questions</h6>
											{appraisal?.survey_progress == 0 && canAccess('survey_edit') && (
												<Button
													color="primary"
													className="btn-xs"
													disabled={isLoadingData.question}
													onClick={(e) => {
														e.preventDefault();
														setModal({ ...modal, question: true });
													}}
												>
													{isLoadingData.question ? <Spinner size="sm" /> : 'Create Question'}
												</Button>
											)}
										</CardHeader>
										<CardBody>
											<DragDropContext onDragEnd={handleQuestionReOrder}>
												<Droppable droppableId="droppable1">
													{(provided) => (
														<div ref={provided.innerRef} {...provided.droppableProps}>
															{questions.map((item, index) => (
																<Draggable draggableId={`${item.survey_question_id}`} key={item.survey_question_id} index={index}>
																	{(provided) => (
																		<div
																			ref={provided.innerRef}
																			{...provided.draggableProps}
																			className="p-3 bg-white border border-light round-lg mb-3"
																		>
																			<div className="d-flex justify-content-between align-items-center dnd-handle">
																				{appraisal.survey_progress == 0 && canAccess('survey_edit') && (
																					<span {...provided.dragHandleProps} className="handle" style={{ marginTop: '-10px' }} />
																				)}
																				<div style={{ width: '100%' }} className="d-flex justify-content-start align-items-center">
																					{item.survey_question_title}
																					{appraisal.survey_progress == 0 && canAccess('survey_edit') && (
																						<>
																							<Icon name="edit" className="ms-1 text-primary text-md clickable" onClick={() => handleQuestionEdit(item)} />
																							<Icon name="trash" className="ms-1 text-danger text-md clickable" onClick={() => handleDeleteQuestion(item.survey_question_id)} />
																						</>
																					)}
																				</div>
																				{item.survey_question_type == 'Choice' && (
																					<a href="#" color="link" className="text-black ps-1" id={`toggler-${item.survey_question_id}`} onClick={(e) => {
																						e.preventDefault();
																						toggleCollapseSurvey(item.survey_question_id);
																					}}>
																						{openId == item.survey_question_id ? <Icon name="upword-ios" /> : <Icon name="downward-ios" />}
																					</a>
																				)}
																			</div>
																			{item.survey_question_type == 'Choice' && (
																				<UncontrolledCollapse toggler={`#toggler-${item.survey_question_id}`} isOpen={openId === item.survey_question_id}>
																					<div className="mt-2">
																						{Object.keys(item.survey_question_choice).map((choice) => (
																							<div className="form-group mt-3">
																								<div className="input-group mt-3">
																									<div className="input-group-append">
																										<span className="input-group-text fw-bold">
																											{choice}
																										</span>
																									</div>
																									<input
																										disabled
																										className="form-control"
																										value={item.survey_question_choice[choice]}
																									/>
																								</div>
																							</div>
																						))}
																					</div>
																				</UncontrolledCollapse>
																			)}
																		</div>
																	)}
																</Draggable>
															))}
															{provided.placeholder}
														</div>
													)}
												</Droppable>
											</DragDropContext>
										</CardBody>
									</Card>
								</Col>
								<Col size={9}>
									{appraisal.receivers.length > 0 ? (

										<Card className="border shadow">
											<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
												<h6 className='mb-0 pb-0'>Receivers</h6>
												<div>
													{appraisal.totalUngerated > 0 && (
														<Button className='btn btn-xs btn-primary' onClick={() => setModal({ ...modal, receiver: true })}><Icon className="me-1" name="user-add" />
															Add Employee
														</Button>
													)}
												</div>
											</CardHeader>
											<CardBody>
												<div className="pb-2  border-bottom d-flex justify-between align-items-center">
													<div>
														<span>Total Employee:</span> <strong>{formatNumber(appraisal?.receivers?.length)}</strong>
													</div>
													<div className='d-flex align-items-center'>
														<div className='pe-2 border-end'>
															{employeeCheckboxes.length > 0 && (
																<>
																	<Button color="danger" disabled={isLoadingData.deleteMultiple} onClick={() => handleDeleteMultipleReceiver()}>
																		{isLoadingData.deleteMultiple ? <Spinner color="light" size={"sm"} /> : "Delete"}
																	</Button>
																</>
															)}
														</div>
														<div className="form-control-wrap ms-2">
															<div className="form-icon form-icon-right">
																<Icon name="search"></Icon>
															</div>
															<input
																type="text"
																className="form-control"
																id="default-04"
																placeholder="Search Name"
																onChange={(e) => setFilterSearch(e.target.value)}
															/>
														</div>
													</div>
												</div>
												<DataTable className="border-0">
													<DataTableBody compact>
														<DataTableHead className="nk-tb-item nk-tb-head">
															{appraisal.survey_progress == 0 && (
																<DataTableRow className="nk-tb-col-check">
																	<div className="custom-control custom-control-sm custom-checkbox notext">
																		<input
																			type="checkbox"
																			className="custom-control-input"
																			checked={employeeCheckboxes.length >= appraisal.receivers.length}
																			onChange={() => handleCheckedBoxMultiple()}
																			id="employee-generate"
																		/>
																		<label className="custom-control-label" htmlFor="employee-generate"></label>
																	</div>
																</DataTableRow>
															)}
															<DataTableRow size="lg">
																<span className="sub-text">Name</span>
															</DataTableRow>
															<DataTableRow size="sm">
																<span className="sub-text">Group / Branch</span>
															</DataTableRow>
															<DataTableRow size="sm">
																<span className="sub-text">Sent</span>
															</DataTableRow>
															<DataTableRow size="sm">
																<span className="sub-text">Read</span>
															</DataTableRow>
															<DataTableRow size="sm">
																<span className="sub-text">Completed</span>
															</DataTableRow>
															<DataTableRow size="sm">
																<span className="sub-text">Status</span>
															</DataTableRow>
															{appraisal.survey_progress == 0 && (
																<DataTableRow className="text-end">
																	<span className="sub-text">Action</span>
																</DataTableRow>
															)}
														</DataTableHead>
														{currentItems.length > 0 && currentItems?.map((item) => (
															<DataTableItem key={item.survey_to_id}>
																{appraisal.survey_progress == 0 && (
																	<DataTableRow className="nk-tb-col-check">
																		<div className="custom-control custom-control-sm custom-checkbox notext">
																			<input
																				type="checkbox"
																				className="custom-control-input"
																				checked={employeeCheckboxes.includes(item.survey_to_id)}
																				id={item.survey_to_id}
																				onChange={() => handleCheckedBoxSingle(item.survey_to_id)}
																			/>
																			<label className="custom-control-label" htmlFor={item.survey_to_id}></label>
																		</div>
																	</DataTableRow>
																)}
																<DataTableRow>
																	<span className="project-title">
																		<UserAvatar className="sq" theme="primary" text={findUpper(item.employee_name)} />
																		<div className="project-info">
																			<h6 className="title">{item.employee_name}</h6>
																			<div className="text-gray">{item.employee_nip}</div>
																		</div>
																	</span>
																</DataTableRow>
																<DataTableRow size="sm">
																	<span className="tb-lead">{item.company_group_name}</span>
																	<span className="sub-text">{item.branch_name}</span>
																</DataTableRow>
																<DataTableRow size="sm">
																	{item.survey_to_is_sent != null ? <Icon name="check" /> : '-'}
																</DataTableRow>
																<DataTableRow size="sm">
																	{item.survey_to_is_read ? <Icon name="check" /> : '-'}
																</DataTableRow>
																<DataTableRow size="sm">
																	{item.survey_to_is_completed ? <Icon name="check" /> : '-'}
																</DataTableRow>
																{document?.document_header_stamp == 1 && (
																	<DataTableRow size="sm">
																		{item.document_detail_is_stamp ? <Icon name="check" /> : '-'}
																	</DataTableRow>
																)}
																<DataTableRow>
																	<Badge color="light">
																		{item.survey_to_status}
																	</Badge>
																</DataTableRow>
																{appraisal.survey_progress == 0 && (
																	<DataTableRow className="nk-tb-col-tools text-end">
																		<ul className="nk-tb-actions gx-1">
																			<li>
																				{((user.user_role == 'supervisor' && appraisal.survey_progress == 0) || (user.user_role == 'manager' && appraisal.survey_progress == 1)) && (
																					<UncontrolledDropdown>
																						<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																							<Icon name="more-h"></Icon>
																						</DropdownToggle>
																						<DropdownMenu end>
																							<ul className="link-list-opt no-bdr">
																								<li>
																									<DropdownItem
																										tag="a"
																										href="#checked"
																										onClick={(ev) => {
																											ev.preventDefault();
																											handleDeleteSingleReceiver(item.survey_to_id);
																										}}
																									>
																										<Icon name="trash" />
																										<span>Delete</span>
																									</DropdownItem>
																								</li>
																							</ul>
																						</DropdownMenu>
																					</UncontrolledDropdown>
																				)}
																			</li>
																		</ul>
																	</DataTableRow>
																)}
															</DataTableItem>
														))}
													</DataTableBody>
													<div className="card-inner">
														{currentItems.length > 0 ? (
															<PaginationComponent
																itemPerPage={itemPerPage}
																totalItems={detail.length}
																paginate={handleReceiverPageChange}
																currentPage={currentPage}
															/>
														) : (
															<div className="text-center">
																<span className="text-silent">No request employee found</span>
															</div>
														)}
													</div>
												</DataTable>
											</CardBody>
										</Card>
									) : (
										<Card className="border shadow py-5">
											<CardBody>
												<div className="justify-center flex-column align-center mt-5">
													<div className="nk-block-image w-200px">
														<EmptyIcon />
													</div>
													<BlockContent>
														<div className="nk-block-content-head pb-4 px-lg-4 text-center mt-4">
															<h5>Add Receivers</h5>
															<p className="text-soft">
																Receivers is not available.
															</p>
														</div>
													</BlockContent>
													{canAccess('survey_edit') && (
														<BlockContent className="flex-shrink-0">
															<Button color="white" onClick={() => setModal({ ...modal, receiver: true })} outline className="btn-outline-primary btn-dim">
																Add New Receivers
															</Button>
														</BlockContent>
													)}
												</div>
											</CardBody>
										</Card>
									)}
								</Col>
							</Row>
						) : (
							<div className="justify-center flex-column align-center mt-5">
								<div className="nk-block-image w-200px">
									<EmptyIcon />
								</div>
								<BlockContent>
									<div className="nk-block-content-head pb-4 px-lg-4 text-center mt-4">
										<h5>Add Questions</h5>
										<p className="text-soft">
											Questions is not available.
										</p>
									</div>
								</BlockContent>
								{canAccess('survey_edit') && (
									<BlockContent className="flex-shrink-0">
										<Button color="white" onClick={() => setModal({ ...modal, question: true })} outline className="btn-outline-primary btn-dim">
											Create New Questions
										</Button>
									</BlockContent>
								)}
							</div>
						)}
					</Block>
				)}
			</Content>

			<QuestionModal
				modal={modal.question}
				closeModal={() => setModal({ ...modal, question: false })}
				isLoading={isLoadingData.question}
				onSubmit={handleQuestionSubmit}
				defaultValue={questionSelected}
			/>
			<EmployeeModal
				id={id}
				show={modal.receiver}
				isLoading={isLoadingData.receiver}
				onSubmit={handleGenerateReceiver}
			/>
			{modal.receiver && <div className="toggle-overlay" onClick={() => setModal({ ...modal, receiver: false, })}></div>}
		</React.Fragment>
	);
};
export default SurveyView;
