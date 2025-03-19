import React, { useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import { Modal, ModalBody, ModalHeader } from "reactstrap";

import { Button } from "@components/Component";

import TaskStatusBadge from "./TaskStatusBadge";

import './index.css';

const CreateSubtask = ({ isOpen, toggle, onAddSubtask, formData }) => {
    const [subtaskName, setSubtaskName] = useState("");
    const [dueDate, setDueDate] = useState(new Date());
    const [status, setStatus] = useState("Todo");

    const handleSubmit = () => {
        if (!subtaskName) return;
        onAddSubtask({ id: formData.id, title: subtaskName, dueDate, status });
        toggle();
        setSubtaskName("");
    };

    useEffect(() => {
        if (formData.id) {
            console.log('formData', formData);
            setSubtaskName(formData.title);
            setDueDate(formData.dueDate);
            setStatus(formData.status);
        }

        return () => {
            setStatus("Todo");
            setDueDate(new Date());
            setSubtaskName("");
        };
    }, [formData]);

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" fullscreen="lg">
            <ModalHeader toggle={toggle}>Subtask</ModalHeader>
            <ModalBody>
                <div className="task-container">
                    <div className="task-header">
                        <input
                            type="text"
                            className="form-control transparent fs-3 mb-3"
                            value={subtaskName}
                            onChange={(e) => setSubtaskName(e.target.value)}
                            placeholder="Write a task name"
                        />
                    </div>

                    <div className="divider" style={{ margin: '0.5rem 0', borderTop: '2px solid #e0e0e0' }} />

                    <div className="task-details">
                        <div className="row">
                            <div className="col-md-7">
                                <div className="detail-row">
                                    <div className="detail-label">
                                        <i className="bi bi-calendar"></i> Due Date
                                    </div>
                                    <div className="detail-value">
                                        <DatePicker
                                            selected={dueDate}
                                            onChange={(date) => {
                                                setDueDate(date);
                                            }}
                                            onKeyDown={(e) => {
                                                e.preventDefault();
                                            }}
                                            disabledKeyboardNavigation={false}
                                            dateFormat={"dd MMMM y"}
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

                                <div className="detail-row">
                                    <div className="detail-label">
                                        <i className="bi bi-circle"></i> Status
                                    </div>
                                    <div className="detail-value">
                                        <TaskStatusBadge status={status} onStatusChange={(status) => setStatus(status)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="d-flex justify-content-end">
                    <Button color="secondary" onClick={toggle} className="me-2">Cancel</Button>
                    <Button color="primary" onClick={handleSubmit}>{formData.id ? "Update" : "Add"} Subtask</Button>
                </div>
            </ModalBody>
        </Modal>
    );
};

export default CreateSubtask;
