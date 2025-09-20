import { useEffect, useState } from "react";

import moment from "moment";
import _, { debounce } from 'lodash';
import Dropzone from "react-dropzone";
import DatePicker from "react-datepicker";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardBody, Spinner, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import { useCreateTaskMutation } from "./taskApi";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import CreateSubtask from "./components/CreateSubtask";
import TaskStatusBadge from "./components/TaskStatusBadge";
import TaskPriorityBadge from "./components/TaskPriorityBadge";
import { AttachmentPreview, Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, RSelectAsync } from "../../../components/Component";

import './index.css';
import { useLazyEmployeeListAccessQuery } from "../../../utils/miscHrmsApi";

const AddTask = () => {
    const title = "Create New Task";
    const navigate = useNavigate();
    const { canAccess } = useAccess();
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({
        taskName: "",
        dueDate: new Date(),
        status: "Todo",
        priority: "Low",
        employee: null,
        files: [],
        subtasks: [],
    });
    const [modalSubtask, setModalSubtask] = useState(false);
    const [subtask, setSubtask] = useState({
        title: "",
        dueDate: new Date(),
        status: "Todo",
    });

    const [createTask, { isLoading: isLoadingCreateTask }] = useCreateTaskMutation();
    const [getEmployee] = useLazyEmployeeListAccessQuery();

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


    const debouncedPromiseOptions = debounce((value, cb) => {
        getEmployee({ search: value, code: 'task_management_view' }).then(({ data }) => {
            cb(data.map(employee => ({
                label: `(${employee.employee_nip}) ${employee.employee_name}`,
                value: employee.employee_id
            })));
        });
    }, 300); // 300ms debounce delay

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
            forms.append('subtasks', JSON.stringify(formData.subtasks));
            forms.append('employee', JSON.stringify(formData.employee.map((item) => item.value)));
            forms.append('description', formData.description);
            if (formData.files && formData.files.length > 0) {
                formData.files.forEach((file, index) => {
                    forms.append(`files[${index}]`, file);
                });
            }

            await createTask(forms).unwrap();

            setAlert({
                open: true,
                message: 'Task Has Been Created!',
                type: 'success',
            });

            setTimeout(() => {
                navigate(-1);
            }, 1500);

        } catch (error) {
            console.error(error);
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            })
        }
    }

    const handleDropChange = (acceptedFiles) => {
        const updatedFiles = acceptedFiles.map((file) =>
            Object.assign(file, {
                preview: URL.createObjectURL(file),
            })
        );
        setFormData({ ...formData, files: [...formData.files, ...updatedFiles] });
    };

    const handleDropDelete = (file) => {
        setFormData({ ...formData, files: formData.files.filter(f => f !== file) });
    }

    const onAddSubtask = (subtask) => {
        if (subtask.id) {
            setFormData({
                ...formData,
                subtasks: formData.subtasks.map(existingSubtask =>
                    existingSubtask.id === subtask.id ? { ...existingSubtask, ...subtask } : existingSubtask
                )
            });
        } else {
            setFormData({ ...formData, subtasks: [...formData.subtasks, { ...subtask, id: Date.now() }] });
        }
    }

    return canAccess('task_management_add') ? (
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
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <Button color="primary" onClick={handleSubmit} disabled={isLoadingCreateTask}>
                                    {isLoadingCreateTask ? <Spinner size="sm" /> : "Save Task"}
                                </Button>
                            </div>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>
                <Block>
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
                                                            <TaskStatusBadge status={formData.status} onStatusChange={(e) => setFormData({ ...formData, status: e })} withDraft={true} />
                                                        </div>
                                                    </div>
                                                    <div className="detail-row">
                                                        <div className="detail-label">
                                                            <i className="bi bi-flag"></i> Priority <sup className="text-danger">*</sup>
                                                        </div>
                                                        <div className="detail-value">
                                                            <TaskPriorityBadge priority={formData.priority} onPriorityChange={(e) => setFormData({ ...formData, priority: e })} />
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
                                                                className="form-control w-100"
                                                                value={formData.description}
                                                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                                            />
                                                        </div>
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
                                                                        onClick={() => {
                                                                            setSubtask(subtask);
                                                                            setModalSubtask(true);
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
                                            </DataTable>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        </Col>
                        <Col size={4}>
                            <Card>
                                <CardBody>
                                    <h6 className=" mb-3">Attachments</h6>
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
                                            <section>
                                                <div {...getRootProps()} className="dropzone upload-zone dz-clickable">
                                                    <input {...getInputProps()} />
                                                    {formData.files.length === 0 && (
                                                        <div className="dz-message">
                                                            <span className="dz-message-text">Drag and drop file</span>
                                                            <span className="dz-message-or">or</span>
                                                            <Button color="primary">SELECT</Button>
                                                        </div>
                                                    )}
                                                    {formData.files.map((file) => (
                                                        <div
                                                            key={file.name}
                                                            className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                                                            style={{ width: '6rem', height: '6rem' }}
                                                        >
                                                            <div className="dz-image" style={{ width: 'auto', height: 'auto' }}>
                                                                <AttachmentPreview file={file} className="" />
                                                                {/* Tombol Hapus */}
                                                                <button className="delete-btn" onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleDropDelete(file);
                                                                }}>
                                                                    <i className="bi bi-trash-fill me-1"></i> Delete
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {formData.files.length > 0 && (
                                                        <div {...getRootProps()} className="dz-preview dz-processing dz-image-preview dz-error dz-complete">
                                                            <input {...getInputProps()} />
                                                            <div className="dz-image d-flex px-2 align-items-center justify-content-center" style={{ width: '6rem', height: '6rem' }}>
                                                                <div className="dz-message">
                                                                    <span className="dz-message-text">+</span>
                                                                    <span className="dz-message-text">Add another file</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </section>
                                        )}
                                    </Dropzone>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Block>

                <CreateSubtask
                    isOpen={modalSubtask}
                    toggle={() => setModalSubtask(!modalSubtask)}
                    onAddSubtask={onAddSubtask}
                    formData={subtask}
                />
            </Content>
        </>
    ) : (
        <AccessDenied />
    )
}


export default AddTask;