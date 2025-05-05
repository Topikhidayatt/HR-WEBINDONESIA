import { useEffect, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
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
import { useLazyEmployeeListQuery } from "../employee/active/employeeApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, RSelectAsync } from "../../../components/Component";

import './index.css';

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
    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery();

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
        getEmployeeByCompanyApi({ search: value }).then(({ data }) => {
            cb(data.docs.map(employee => ({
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
                            {canAccess('appraisal_edit') && (
                                <div className="toggle-wrap nk-block-tools-toggle">
                                    <Button color="primary" onClick={handleSubmit} disabled={isLoadingCreateTask}>
                                        {isLoadingCreateTask ? <Spinner size="sm" /> : "Save Task"}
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
                                                        >
                                                            <div className="dz-image">
                                                                {file.type === "application/pdf" ? (
                                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><rect x="15" y="5" width="56" height="70" rx="6" ry="6" fill="#e3e7fe" stroke="#6576ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></rect><path d="M69.88,85H30.12A6.06,6.06,0,0,1,24,79V21a6.06,6.06,0,0,1,6.12-6H59.66L76,30.47V79A6.06,6.06,0,0,1,69.88,85Z" fill="#fff" stroke="#6576ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path><polyline points="60 16 60 31 75 31.07" fill="none" stroke="#6576ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline><path d="M57.16,60.13c-.77,0-1.53,0-2.28.08l-.82.07c-.28-.31-.55-.63-.81-1a32.06,32.06,0,0,1-4.11-6.94,28.83,28.83,0,0,0,.67-3.72,16.59,16.59,0,0,0-.49-7.29c-.29-.78-1-1.72-1.94-1.25S46.08,42.2,46,43.28a11,11,0,0,0,.12,2.63,20.88,20.88,0,0,0,.61,2.51c.23.76.49,1.51.77,2.25-.18.59-.37,1.16-.56,1.72-.46,1.28-1,2.49-1.43,3.65l-.74,1.7C44,59.52,43.18,61.26,42.25,63a27.25,27.25,0,0,0-5.72,2.85,12.36,12.36,0,0,0-2.26,2A4.33,4.33,0,0,0,33,70.24a1.62,1.62,0,0,0,.59,1.39,2.36,2.36,0,0,0,2,.27c2.19-.48,3.86-2.48,5.29-4.15a46.09,46.09,0,0,0,3.27-4.41h0a47.26,47.26,0,0,1,6.51-1.63c1.06-.18,2.15-.34,3.26-.44a15.74,15.74,0,0,0,2.54,2.07,11.65,11.65,0,0,0,2.28,1.16,15.78,15.78,0,0,0,2.45.65,7,7,0,0,0,1.3.07c1,0,2.4-.44,2.49-1.71a1.93,1.93,0,0,0-.2-1C64,61,61.33,60.55,60.1,60.34A17,17,0,0,0,57.16,60.13Zm-16,4.68c-.47.75-.91,1.44-1.33,2-1,1.48-2.2,3.25-3.9,3.91a3,3,0,0,1-1.2.22c-.4,0-.79-.21-.77-.69a2,2,0,0,1,.3-.89,5,5,0,0,1,.7-1,11.3,11.3,0,0,1,2.08-1.79,24.17,24.17,0,0,1,4.4-2.33C41.36,64.49,41.27,64.65,41.18,64.81ZM47,45.76a9.07,9.07,0,0,1-.07-2.38,6.73,6.73,0,0,1,.22-1.12c.1-.3.29-1,.61-1.13.51-.15.67,1,.73,1.36a15.91,15.91,0,0,1-.36,5.87c-.06.3-.13.59-.21.88-.12-.36-.24-.73-.35-1.09A19.24,19.24,0,0,1,47,45.76Zm3.55,15A46.66,46.66,0,0,0,45,62a14.87,14.87,0,0,0,1.38-2.39,29.68,29.68,0,0,0,2.42-5.92,28.69,28.69,0,0,0,3.87,6.15l.43.51C52.22,60.48,51.36,60.6,50.52,60.74Zm13.15,2.64c-.07.41-.89.65-1.27.71A6.84,6.84,0,0,1,59,63.74a10,10,0,0,1-2.15-1.06,12.35,12.35,0,0,1-1.9-1.51c.73,0,1.47-.07,2.21-.06a18.42,18.42,0,0,1,2.23.15,7.6,7.6,0,0,1,4,1.63C63.63,63.07,63.7,63.24,63.67,63.38Z" fill="#6576ff"></path></svg>
                                                                ) : (
                                                                    <img src={file.preview} alt="preview" />
                                                                )}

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