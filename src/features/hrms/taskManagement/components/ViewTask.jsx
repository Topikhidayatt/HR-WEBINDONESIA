import React, { useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import { Modal, ModalBody, ModalHeader } from "reactstrap";

import { DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, RSelectAsync, Row, Col } from "@components/Component";

import CreateSubtask from "./CreateSubtask";
import TaskStatusBadge from "./TaskStatusBadge";
import TaskPriorityBadge from "./TaskPriorityBadge";
import { useLazyEmployeeListQuery } from "../../employee/active/employeeApi";

import './index.css';
import { Link } from "react-router-dom";
import SimpleBar from "simplebar-react";

const CreateTask = ({ modal, closeModal }) => {
    const [taskName, setTaskName] = useState("");
    const [dueDate, setDueDate] = useState(new Date());
    const [status, setStatus] = useState("Todo");
    const [priority, setPriority] = useState("Low");
    const [subtask, setSubtask] = useState({
        title: "",
        dueDate: new Date(),
        status: "Todo",
    });
    const [subtasks, setSubtasks] = useState([]);
    const [addSubtaskMode, setAddSubtaskMode] = useState(false);
    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery();

    const promiseOptions = (value, cb) => {
        getEmployeeByCompanyApi({ search: value }).then(({ data }) => {
            cb(data.docs.map(employee => ({ label: `(${employee.employee_nip}) ${employee.employee_name}`, value: employee.employee_id })));
        });
    };

    return (
        <>
            <Modal isOpen={modal} toggle={closeModal} size="xl" fullscreen="xl">
                <ModalHeader toggle={closeModal}>
                    <span>Create Task</span>
                </ModalHeader>
                <ModalBody className="" style={{ padding: '0' }}>
                    <Row>
                        <Col size={12}>
                            <div className="task-container p-4" style={{ borderRight: '1px solid #e0e0e0' }}>
                                <div className="task-header">
                                    <input
                                        type="text"
                                        className="form-control transparent fs-3 mb-3"
                                        value={taskName}
                                        onChange={e => setTaskName(e.target.value)}
                                        placeholder="Write a task name"
                                    />
                                </div>
                                <div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />
                                <div className="task-details">
                                    <div className="row">
                                        <div className="col-md-7">
                                            <div className="detail-row">
                                                <div className="detail-label">
                                                    <i className="bi bi-person"></i> Assignees
                                                </div>
                                                <div className="detail-value">
                                                    <RSelectAsync
                                                        isMulti
                                                        loadOptions={promiseOptions}
                                                        className="w-full"
                                                        placeholder="Search Employee"
                                                        noOptionsMessage={({ inputValue }) => inputValue === '' ? 'Search Employee' : 'No Employee Found\'s'}
                                                    />
                                                </div>
                                            </div>
                                            <div className="detail-row">
                                                <div className="detail-label">
                                                    <i className="bi bi-calendar"></i> Due Date
                                                </div>
                                                <div className="detail-value">
                                                    <DatePicker
                                                        selected={dueDate}
                                                        onChange={setDueDate}
                                                        onKeyDown={e => e.preventDefault()}
                                                        disabledKeyboardNavigation={false}
                                                        dateFormat="dd MMMM y"
                                                        maxDate={new Date()}
                                                        minDate={moment().subtract(56, 'year').toDate()}
                                                        showMonthDropdown
                                                        showYearDropdown
                                                        scrollableYearDropdown
                                                        dropdownMode="select"
                                                        className="form-control transparent"
                                                    />
                                                </div>
                                            </div>
                                            <div className="detail-row">
                                                <div className="detail-label">
                                                    <i className="bi bi-circle"></i> Status
                                                </div>
                                                <div className="detail-value">
                                                    <TaskStatusBadge status={status} onStatusChange={setStatus} />
                                                </div>
                                            </div>
                                            <div className="detail-row">
                                                <div className="detail-label">
                                                    <i className="bi bi-flag"></i> Priority
                                                </div>
                                                <div className="detail-value">
                                                    <TaskPriorityBadge priority={priority} onPriorityChange={setPriority} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="divider" />
                                <div className="subtasks-container">
                                    <h2 className="fs-5 mb-3">Subtasks</h2>
                                    <DataTable className="card-stretch">
                                        {subtasks.length > 0 && (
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
                                                {subtasks.map((subtask, index) => (
                                                    <DataTableItem key={index} >
                                                        <DataTableRow style={{ padding: '0.5rem 1.5rem', width: '40%' }}>
                                                            <Link onClick={() => {
                                                                setSubtask(subtask);
                                                                setAddSubtaskMode(true);
                                                            }}>{subtask.title}</Link>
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
                                                title: "",
                                                dueDate: new Date(),
                                                status: "Todo",
                                            });
                                            setAddSubtaskMode(true);
                                        }}>
                                            <i className="bi bi-plus"></i> New Task
                                        </div>
                                    </DataTable>
                                </div>
                            </div>

                        </Col>
                        <Col size={4}>
                            <SimpleBar className="" style={{ borderLeft: '1px solid #e0e0e0' }}>
                                <div className="task-description">
                                </div>
                            </SimpleBar>
                        </Col>
                    </Row>
                </ModalBody>
            </Modal>
            <CreateSubtask
                isOpen={addSubtaskMode}
                toggle={() => setAddSubtaskMode(!addSubtaskMode)}
                onAddSubtask={subtask => {
                    if (subtask.id) {
                        setSubtasks(subtasks.map(s => s.id === subtask.id ? subtask : s));
                    } else {
                        setSubtasks([...subtasks, { ...subtask, id: Math.random().toString(36).substr(2, 9) }]);
                    }
                }}
                formData={subtask}
            />
        </>
    );
};

export default CreateTask;
