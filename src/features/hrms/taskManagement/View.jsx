import { useEffect, useRef, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { debounce } from 'lodash';
import Dropzone from "react-dropzone";
import SimpleBar from "simplebar-react";
import DatePicker from "react-datepicker";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Card, CardBody, CardHeader, Spinner, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import TaskStatusBadge from "./components/TaskStatusBadge";
import CreateSubtaskApi from "./components/CreateSubtaskApi";
import TaskPriorityBadge from "./components/TaskPriorityBadge";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { useLazyEmployeeListAccessQuery } from "../../../utils/miscHrmsApi";
import { useTaskAddActivityMutation, useTaskDeleteMutation, useTaskUpdateMutation, useTaskViewQuery } from "./taskApi";
import { AttachmentPreview, Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, RSelectAsync } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';
import './index.css';

const ViewTask = () => {
	const user = useSelector(memoizedUserSelector);
	const title = "Task Detail";
	const navigate = useNavigate();
	const { id } = useParams();
	const { canAccess } = useAccess();
	const messagesEndRef = useRef(null);
	const fileInputRef = useRef(null);
	const [files, setFiles] = useState([]);
	const [attachments, setAttachments] = useState([]);
	const [newFiles, setNewFiles] = useState([]);
	const [deletedAttachments, setDeletedAttachments] = useState([]);
	const [comment, setComment] = useState("");
	const [isChanged, setIsChanged] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({
		taskName: "",
		dueDate: new Date(),
		status: "Todo",
		priority: "Low",
		employee: null,
		files: [],
		subtasks: [],
		activity: [],
	});

	const [modalSubtask, setModalSubtask] = useState(false);
	const [subtask, setSubtask] = useState({ title: "", dueDate: new Date(), status: "Todo" });

	const [updateTask, { isLoading: isLoadingUpdateTask }] = useTaskUpdateMutation();
	const [addActivity, { isLoading: isLoadingAddActivity }] = useTaskAddActivityMutation();
	const [deleteTask, { isLoading: isLoadingDeleteTask }] = useTaskDeleteMutation();
	const [getEmployeeByCompanyApi] = useLazyEmployeeListAccessQuery();

	const { data: tasklist, isLoading, refetch } = useTaskViewQuery(id);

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

	const handleDeleteFile = (index) => {
		setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
	};

	useEffect(() => {
		if (tasklist) {
			setFormData({
				taskName: tasklist.task_title,
				dueDate: moment(tasklist.task_due_date).toDate(),
				status: tasklist.task_status,
				priority: tasklist.task_priority,
				employee: tasklist.employees.map((item) => ({
					label: `(${item.employee_nip}) ${item.employee_name}`,
					value: item.employee_id
				})),
				subtasks: tasklist.subtasks.map(subtask => ({
					id: subtask.subtask_id_hash,
					title: subtask.subtask_title,
					dueDate: moment(subtask.subtask_due_date).toDate(),
					status: subtask.subtask_status,
				})),
				files: [],
				description: tasklist.task_description,
				activity: tasklist.task_activity,
			});
			setAttachments(tasklist.attachments);
		}
	}, [tasklist]);

	useEffect(() => {
		if (tasklist && canAccess('task_management_edit')) {
			const isDueDateSame = moment(formData.dueDate).isSame(moment(tasklist.task_due_date), 'day');


			const formEmployeeIds = formData.employee?.map(emp => emp.value) || [];
			const taskEmployeeIds = tasklist.employees?.map(emp => emp.employee_id) || [];

			const isEmployeeSame =
				formEmployeeIds.length === taskEmployeeIds.length &&
				formEmployeeIds.every(id => taskEmployeeIds.includes(id));

			setIsChanged(
				formData.taskName !== tasklist.task_title ||
				!isDueDateSame ||
				formData.status !== tasklist.task_status ||
				formData.priority !== tasklist.task_priority ||
				!isEmployeeSame ||
				formData.description !== tasklist.task_description ||
				newFiles.length > 0 ||
				deletedAttachments.length > 0
			);
		}
	}, [formData, tasklist, newFiles, deletedAttachments]);

	const scrollToBottom = () => {
		if (messagesEndRef.current) {
			const { scrollHeight, clientHeight } = messagesEndRef.current;
			const maxScrollTop = scrollHeight - clientHeight;
			messagesEndRef.current.scrollTop = maxScrollTop > 0 ? maxScrollTop : 0;
		}
	};

	useEffect(() => {
		scrollToBottom();
	}, [tasklist, files]);

	const debouncedPromiseOptions = debounce((value, cb) => {
		getEmployeeByCompanyApi({ search: value, code: 'task_management_view' }).then(({ data }) => {
			cb(data.map(employee => ({
				label: `(${employee.employee_nip}) ${employee.employee_name}`,
				value: employee.employee_id
			})));
		});
	}, 300);

	const promiseOptions = (value, cb) => {
		debouncedPromiseOptions(value, cb);
	};

	const handleSubmit = async () => {
		if (formData.taskName === "" || formData.dueDate === "" || formData.status === "" || formData.priority === "" || formData.employee === null) {
			setAlert({
				open: true,
				message: 'Please fill all the required fields',
				type: 'danger',
			});
			return;
		}

		try {
			const forms = new FormData();
			forms.append('title', formData.taskName);
			forms.append('dueDate', formData.dueDate);
			forms.append('status', formData.status);
			forms.append('priority', formData.priority);
			forms.append('employee', JSON.stringify(formData.employee.map((item) => item.value)));
			forms.append('description', formData.description);
			forms.append('deletedAttachments', JSON.stringify(deletedAttachments));

			if (newFiles.length > 0) {
				newFiles.forEach((file, index) => {
					forms.append(`files[${index}]`, file);
				});
			}

			await updateTask({
				id: tasklist.task_id,
				body: forms
			}).unwrap();

			setAlert({
				open: true,
				message: 'Task Has Been Updated!',
				type: 'success',
			});
			setIsChanged(false);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		}
	}

	const handleAddActivity = async () => {
		try {
			const forms = new FormData();
			forms.append('message', comment);
			files.forEach((file, index) => forms.append(`files[${index}]`, file));

			await addActivity({ id: tasklist.task_id, body: forms }).unwrap();
			refetch();
			setComment("");
			setFiles([]);
		} catch (error) {
			setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
		}
	};

	const handleAttachment = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = (event) => {
		const selectedFiles = Array.from(event.target.files);
		setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
	};

	const handleDropChange = (acceptedFiles) => {
		const updatedFiles = acceptedFiles.map((file) =>
			Object.assign(file, {
				preview: URL.createObjectURL(file),
			})
		);
		setAttachments([...attachments, ...updatedFiles]);
		setNewFiles([...newFiles, ...updatedFiles]);
		setIsChanged(true);
	};

	const handleDelete = (fileToDelete) => {
		if (fileToDelete.task_attachment_id) {
			setDeletedAttachments([...deletedAttachments, fileToDelete.task_attachment_id]);
		}
		setAttachments(attachments.filter(file => file !== fileToDelete));
		setNewFiles(newFiles.filter(file => file !== fileToDelete));
		setIsChanged(true);
	};

	const onAddSubtask = () => {
		refetch();
		setModalSubtask(false);
	}

	const handleDeleteTask = async () => {
		const result = await Swal.fire({
			title: `Delete this task?`,
			text: "You won't be able to revert this action",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		});
		if (result.isConfirmed) {
			try {
				await deleteTask(tasklist.task_id).unwrap();
				setAlert({ open: true, message: 'Task has been deleted', type: 'success' });
				setTimeout(() => navigate('/extensions/task-management'), 1500);
			} catch (error) {
				setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
			}
		}
	};

	return canAccess('task_management_detail') ? (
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
							{(canAccess('task_management_edit') && !isLoading && isChanged) && (
								<div className="toggle-wrap nk-block-tools-toggle">
									<Button color="primary" onClick={handleSubmit} disabled={isLoadingUpdateTask}>
										{isLoadingUpdateTask ? <Spinner size="sm" /> : "Save Changes"}
									</Button>
								</div>
							)}
							{user?.user_role == 'admin' && (
								<div className="toggle-wrap nk-block-tools-toggle">
									<Button color="danger" onClick={handleDeleteTask} disabled={isLoadingDeleteTask}>
										{isLoadingDeleteTask ? <Spinner size="sm" /> : "Delete Task"}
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
						<Row>
							<Col size={8}>
								<Skeleton height={700} className='mb-4' />
							</Col>
							<Col size={4}>
								<Skeleton height={700} className='mb-4' />
							</Col>
						</Row>
					) : (
						<Row>
							<Col size={8}>
								<Card>
									<CardBody>
										<div className="task-container ">
											<div className="task-header">
												<input
													type="text"
													className="form-control transparent fs-3 mb-3"
													value={formData.taskName}
													onChange={e => setFormData({ ...formData, taskName: e.target.value })}
													placeholder="Write a task name"
												/>
											</div>
											<div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />
											<div className="task-details">
												<div className="row">
													<div className="col-md-6">
														<div className="detail-row">
															<div className="detail-label">
																<i className="bi bi-person"></i> Assignees <sup className="text-danger">*</sup>
															</div>
															<div className="detail-value">
																<RSelectAsync
																	isMulti
																	loadOptions={promiseOptions}
																	className="w-full"
																	placeholder="Search Employee"
																	value={formData.employee}
																	onChange={(e) => setFormData({ ...formData, employee: e })}
																	noOptionsMessage={({ inputValue }) => inputValue === '' ? 'Search Employee' : 'No Employee Found\'s'}
																/>
															</div>
														</div>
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
																<TaskStatusBadge status={formData.status} onStatusChange={canAccess('task_management_edit') ? (e) => setFormData({ ...formData, status: e }) : null} withDraft={true} />
															</div>
														</div>
														<div className="detail-row">
															<div className="detail-label">
																<i className="bi bi-flag"></i> Priority <sup className="text-danger">*</sup>
															</div>
															<div className="detail-value">
																<TaskPriorityBadge priority={formData.priority} onPriorityChange={canAccess('task_management_edit') ? (e) => setFormData({ ...formData, priority: e }) : null} />
															</div>
														</div>
													</div>
												</div>
												<div className="row">
													<div className="col-md-12">
														<div className="detail-row d-flex flex-column w-100 align-items-start">
															<div className="detail-label">
																<i className="bi bi-file-earmark-text"></i> Description
															</div>
															<div className="detail-value w-100 mt-2">
																<textarea
																	disabled={!canAccess('task_management_edit')}
																	className="form-control w-100"
																	value={formData.description}
																	onChange={e => setFormData({ ...formData, description: e.target.value })}
																/>
															</div>
														</div>
													</div>
												</div>

												<div className="row">
													<div className="col-md-12">
														<div className="detail-label">
															<i className="bi bi-file-earmark-text"></i> Attachments
														</div>
														<div className="d-flex flex-wrap">
															<Dropzone
																onDrop={(acceptedFiles) => handleDropChange(acceptedFiles)}
																accept={{
																	"image/*": [".png", ".gif", ".jpeg", ".jpg"],
																	"application/pdf": [".pdf"],
																	"application/msword": [".doc"],
																	"application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
																	"application/vnd.ms-excel": [".xls"],
																	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
																	"application/vnd.ms-powerpoint": [".ppt"],
																	"application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
																}}
															>
																{({ getRootProps, getInputProps }) => (
																	<>
																		{attachments.length === 0 && (
																			<div {...getRootProps()} className="dropzone upload-zone dz-clickable w-100">
																				<input {...getInputProps()} />
																				<div className="dz-message">
																					<span className="dz-message-text">Drag and drop file</span>
																					<span className="dz-message-or">or</span>
																					<Button color="primary">SELECT</Button>
																				</div>
																			</div>
																		)}
																		{attachments.map((file) => (
																			<div
																				key={file.task_attachment_id}
																				className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
																			>
																				<div className="dz-image">
																					<AttachmentPreview file={file?.task_attachment_file_url || file} className="" />
																					<button className="delete-btn" onClick={(e) => {
																						e.stopPropagation();
																						handleDelete(file);
																					}}>
																						<i className="bi bi-trash-fill me-1"></i> Delete
																					</button>
																				</div>
																			</div>
																		))}
																		{attachments.length > 0 && (
																			<div {...getRootProps()} className="dz-preview dz-processing dz-image-preview dz-error dz-complete">
																				<input {...getInputProps()} />
																				<div className="dz-image d-flex align-items-center justify-content-center" style={{ width: '6rem', height: '6rem' }}>
																					<div className="dz-message text-center d-flex flex-column">
																						<span className="dz-message-text">+</span>
																						<span className="dz-message-text">Add File</span>
																					</div>
																				</div>
																			</div>
																		)}
																	</>
																)}
															</Dropzone>
														</div>
													</div>
												</div>
											</div>
											<div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />
											<div className="subtasks-container mt-4">
												<h2 className="fs-5 mb-3">Subtasks</h2>
												<DataTable className="card-stretch">
													{formData.subtasks.length > 0 && (
														<DataTableBody>
															<DataTableHead>
																<DataTableRow>
																	<span className="sub-text">Task</span>
																</DataTableRow>
																<DataTableRow>
																	<span className="sub-text">Due Date</span>
																</DataTableRow>
																<DataTableRow>
																	<span className="sub-text">Status</span>
																</DataTableRow>
															</DataTableHead>
															{formData.subtasks.map((subtask, index) => (
																<DataTableItem key={index} >
																	<DataTableRow style={{ padding: '0.5rem 1.5rem', width: '40%' }}>
																		<Link
																			onClick={(e) => {
																				e.preventDefault();
																				navigate(`/extensions/task-management/${subtask.id}/subtask`);
																			}}>
																			{subtask.title}
																		</Link>
																	</DataTableRow>
																	<DataTableRow style={{ padding: '0.5rem 0.5rem' }}>
																		<span>{moment(subtask.dueDate).format('DD MMMM YYYY')}</span>
																	</DataTableRow>
																	<DataTableRow style={{ padding: '0.5rem 0.5rem' }}>
																		<TaskStatusBadge status={subtask.status} />
																	</DataTableRow>
																</DataTableItem>
															))}
														</DataTableBody>
													)}
													{canAccess('task_management_edit') && (
														<div className="card-inner py-2 clickable" onClick={() => {
															setSubtask({
																...subtask,
																title: "",
																dueDate: new Date(),
																status: "Todo",
															});
															setModalSubtask(true);
														}}>
															<i className="bi bi-plus"></i> New Task
														</div>
													)}
												</DataTable>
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
								<Card className="mt-3">
									<CardBody>

									</CardBody>
								</Card>
							</Col>
						</Row>
					)}
				</Block>

				<CreateSubtaskApi
					isOpen={modalSubtask}
					toggle={() => setModalSubtask(!modalSubtask)}
					onAddSubtask={onAddSubtask}
					taskId={tasklist?.task_id}
				/>
			</Content>
		</>
	) : (
		<AccessDenied />
	)
}


export default ViewTask;