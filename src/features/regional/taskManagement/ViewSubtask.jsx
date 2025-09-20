import { useEffect, useRef, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import SimpleBar from 'simplebar-react';
import DatePicker from "react-datepicker";
import Skeleton from "react-loading-skeleton";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardBody, CardHeader, Spinner, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import TaskStatusBadge from "./components/TaskStatusBadge";
import { useSubtaskAddActivityMutation, useSubtaskDeleteMutation, useSubtaskUpdateMutation, useSubtaskViewQuery } from "./subtaskApi";
import { AttachmentPreview, Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';

import './index.css';

const ViewTask = () => {
	const title = "Subtask Detail";
	const { id } = useParams();
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [files, setFiles] = useState([]);
	const [isChanged, setIsChanged] = useState(false);
	const fileInputRef = useRef(null);
	const messagesEndRef = useRef(null);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [comment, setComment] = useState("");
	const [formData, setFormData] = useState({
		taskName: "",
		dueDate: new Date(),
		status: "Todo",
	});

	const { data: subtask, isLoading, refetch } = useSubtaskViewQuery(id);
	const [deleteSubtask, { isLoading: isLoadingDeleteSubtask }] = useSubtaskDeleteMutation();
	const [addActivity, { isLoading: isLoadingAddActivity }] = useSubtaskAddActivityMutation();
	const [updateSubtask, { isLoading: isLoadingUpdateSubtask }] = useSubtaskUpdateMutation();

	useEffect(() => {
		if (alert.open) {
			const timer = setTimeout(() => {
				setAlert({ type: '', message: '', open: false });
			}, 5000);
			return () => clearTimeout(timer);
		}
	}, [alert]);

	useEffect(() => {
		if (subtask) {
			setFormData({
				taskName: subtask.subtask_title,
				dueDate: moment(subtask.subtask_due_date).toDate(),
				status: subtask.subtask_status,
			});
			setIsChanged(false);
		}
	}, [subtask]);

	useEffect(() => {
		if (subtask) {
			const isDueDateSame = moment(formData.dueDate).isSame(moment(subtask.subtask_due_date), 'day');
			setIsChanged(
				formData.taskName !== subtask.subtask_title ||
				!isDueDateSame ||
				formData.status !== subtask.subtask_status
			);
		}
	}, [formData]);

	const scrollToBottom = () => {
		if (messagesEndRef.current) {
			const { scrollHeight, clientHeight } = messagesEndRef.current;
			const maxScrollTop = scrollHeight - clientHeight;
			messagesEndRef.current.scrollTop = maxScrollTop > 0 ? maxScrollTop : 0;
		}
	};

	useEffect(() => {
		scrollToBottom();
	}, [subtask, files]);

	const handleDeleteSubtask = async () => {
		const result = await Swal.fire({
			title: `Delete this subtask?`,
			text: "You won't be able to revert this action",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		});
		if (result.isConfirmed) {
			try {
				await deleteSubtask(subtask.subtask_id).unwrap();
				setAlert({ open: true, message: 'Subtask has been deleted', type: 'success' });
				setTimeout(() => navigate(-1), 1500);
			} catch (error) {
				setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
			}
		}
	};

	const handleAttachment = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = (event) => {
		const selectedFiles = Array.from(event.target.files);
		setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
	};

	const handleDeleteFile = (index) => {
		setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
	};

	const handleAddActivity = async () => {
		try {
			const forms = new FormData();
			forms.append('message', comment);
			files.forEach((file, index) => forms.append(`files[${index}]`, file));
			await addActivity({ id: subtask.subtask_id, body: forms }).unwrap();
			refetch();
			setComment("");
			setFiles([]);
		} catch (error) {
			setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
		}
	};

	const handleSaveChanges = async () => {
		try {
			await updateSubtask({
				id: subtask.subtask_id,
				body: {
					title: formData.taskName,
					dueDate: formData.dueDate,
					status: formData.status,
				}
			}).unwrap();
			setAlert({ open: true, message: 'Subtask has been updated', type: 'success' });
			refetch();
		} catch (error) {
			setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
		}
	};

	return canAccess('task_management_view') ? (
		<>
			<Head title={title} />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>{title}</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							{isChanged && (
								<Button color="primary" onClick={handleSaveChanges} disabled={isLoadingUpdateSubtask}>
									{isLoadingUpdateSubtask ? <Spinner size="sm" /> : "Save Changes"}
								</Button>
							)}
							{canAccess('task_management_edit') && (
								<Button color="danger" className="ms-2" onClick={handleDeleteSubtask} disabled={isLoadingDeleteSubtask}>
									{isLoadingDeleteSubtask ? <Spinner size="sm" /> : "Delete"}
								</Button>
							)}
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && (
						<UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>
					)}
				</BlockHead>
				<Block>
					{isLoading ? (
						<Row>
							<Col size={8}><Skeleton height={700} className='mb-4' /></Col>
							<Col size={4}><Skeleton height={700} className='mb-4' /></Col>
						</Row>
					) : (
						<Row>
							<Col size={8}>
								<Card>
									<CardBody>
										<div className="task-container">
											<div className="task-header">
												<input
													type="text"
													className="form-control transparent fs-3 mb-3"
													value={formData.taskName}
													onChange={e => setFormData({ ...formData, taskName: e.target.value })}
													placeholder="Write a task name"
													disabled={!canAccess('task_management_edit')}
												/>
											</div>
											<div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />
											<div className="task-details">
												<div className="row">
													<div className="col-md-6">
														<div className="detail-row">
															<div className="detail-label">
																<i className="bi bi-calendar"></i> Due Date <sup className="text-danger">*</sup>
															</div>
															<div className="detail-value">
																<DatePicker
																	disabled={!canAccess('task_management_edit')}
																	selected={formData.dueDate}
																	onChange={(e) => setFormData({ ...formData, dueDate: e })}
																	onKeyDown={e => e.preventDefault()}
																	disabledKeyboardNavigation={false}
																	dateFormat="dd MMMM y"
																	maxDate={moment().add(1, 'year').toDate()}
																	minDate={moment().subtract(56, 'year').toDate()}
																	showMonthDropdown
																	showYearDropdown
																	scrollableYearDropdown
																	dropdownMode="select"
																	className="form-control transparent"
																/>
															</div>
														</div>
													</div>
													<div className="col-md-6">
														<div className="detail-row">
															<div className="detail-label">
																<i className="bi bi-circle"></i> Status <sup className="text-danger">*</sup>
															</div>
															<div className="detail-value">
																<TaskStatusBadge status={formData.status} onStatusChange={canAccess('task_management_edit') ? (e) => setFormData({ ...formData, status: e }) : null} forSubtask={true} />
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</CardBody>
								</Card>
							</Col>
							<Col size={4}>
								<Card>
									<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
										<h6 className='mb-0 pb-0'>Activity</h6>
									</CardHeader>
									<CardBody>
										<div className="show-chat">
											<SimpleBar className="nk-chat-panel" style={{ height: files.length > 0 ? '50vh' : '60vh', padding: '1rem' }} scrollableNodeProps={{ ref: messagesEndRef }}>
												{tasklist.activity.map((activity) => {
													const createdAt = moment(activity.task_activity_created_at).utcOffset(7, true).format('DD MMMM YYYY HH:mm');

													return (
														activity.task_activity_type === 'Comment' ? (
															<div className="chat-card" key={activity.task_activity_id}>
																<div className="d-flex justify-content-between">
																	<span className="chat-header">{activity.user_name}</span>
																	<span className="chat-time">{createdAt}</span>
																</div>
																<div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />
																<div className="d-flex flex-row flex-wrap">
																	{activity.attachments?.map((file) => (
																		<AttachmentPreview file={file.task_attachment_file_url} className="me-2 mb-1" />
																	))}
																</div>
																<div className="chat-content">{activity.task_activity_message}</div>
															</div>
														) : (
															<div className="mb-3 d-flex justify-content-between align-items-start" key={activity.task_activity_id}>
																<span className="flex-grow-1">{activity.task_activity_message}</span>
																<span className="chat-time ms-5" style={{ whiteSpace: 'nowrap' }}>{createdAt}</span>
															</div>
														)
													);
												})}
											</SimpleBar>
											<div className="d-flex flex-column py-2">
												{files.length > 0 && (
													<div className="d-flex flex-wrap">
														{files.map((file, index) => (
															<AttachmentPreview file={file} className="me-2 mb-1" onDelete={() => handleDeleteFile(index)} />
														))}
													</div>
												)}
												{canAccess('task_management_edit') && (
													<div className="nk-chat-editor px-0 d-flex justify-between align-items-center">
														<ul className="nk-chat-editor-tools g-2">
															<li>
																<Button outline color="secondary" onClick={handleAttachment} className="btn-round btn-icon text-center">
																	<Icon name="file" />
																</Button>
																<input
																	type="file"
																	accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-powerpoint"
																	ref={fileInputRef}
																	multiple
																	style={{ display: "none" }}
																	onChange={handleFileChange}
																/>
															</li>
														</ul>
														<div className="nk-chat-editor-form">
															<div className="form-control-wrap">
																<textarea
																	className="form-control form-control-simple no-resize"
																	style={{ border: '1px solid #e0e0e0', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}
																	rows="1"
																	placeholder="Type your message..."
																	value={comment}
																	onChange={(e) => setComment(e.target.value)}
																	onKeyDown={(e) => e.code === "Enter" && handleAddActivity()}
																></textarea>
															</div>
														</div>
														<ul className="nk-chat-editor-tools g-2">
															<li>
																<Button color="primary" disabled={isLoadingAddActivity} onClick={handleAddActivity} className="btn-round btn-icon text-center">
																	{isLoadingAddActivity ? <Spinner size="sm" /> : <Icon name="send-alt" />}
																</Button>
															</li>
														</ul>
													</div>
												)}
											</div>
										</div>
									</CardBody>
								</Card>
							</Col>
						</Row>
					)}
				</Block>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};

export default ViewTask;