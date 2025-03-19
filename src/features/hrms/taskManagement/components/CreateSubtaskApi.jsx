import React, { useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import { Modal, ModalBody, ModalHeader, Spinner, UncontrolledAlert } from "reactstrap";

import { Button } from "@components/Component";

import TaskStatusBadge from "./TaskStatusBadge";
import { Icon } from "../../../../components/Component";
import { useCreateSubtaskMutation } from "../subtaskApi";

import './index.css';

const CreateSubtaskApi = ({ isOpen, toggle, onAddSubtask, taskId }) => {

    const [createSubtask, { isLoading: isLoadingCreateSubtask }] = useCreateSubtaskMutation();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({ id: null, title: "", dueDate: new Date(), status: "Todo" });

    const handleSubmit = async () => {
        const { title, dueDate, status } = formData;

        if (!title || !dueDate || !status) return setAlert({ open: true, message: 'Please fill all the required fields', type: 'danger' });

        try {
            await createSubtask({ id: taskId, body: { title, dueDate, status } }).unwrap();
            onAddSubtask();
            setFormData({ id: null, title: "", dueDate: new Date(), status: "Todo" });
        } catch (error) {
            setAlert({ open: true, message: error?.data?.message || error.message || 'Internal Server Error', type: 'danger' });
        }
    };

    useEffect(() => {
        const alertTimeout = () => {
            if (alert.open) {
                setTimeout(() => setAlert({ type: '', message: '', open: false }), 5000);
            }
        };

        alertTimeout();
    }, [alert.open]);

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" fullscreen="lg">
            <ModalHeader toggle={toggle}>Subtask</ModalHeader>
            <ModalBody>

                <div className="task-container">
                    <div className="task-header">
                        <input
                            type="text"
                            className="form-control transparent fs-3 mb-3"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                                            selected={formData.dueDate}
                                            onChange={(date) => setFormData({ ...formData, dueDate: date })}
                                            onKeyDown={(e) => e.preventDefault()}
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
                                <div className="detail-row">
                                    <div className="detail-label">
                                        <i className="bi bi-circle"></i> Status
                                    </div>
                                    <div className="detail-value">
                                        <TaskStatusBadge status={formData.status} onStatusChange={(status) => setFormData({ ...formData, status })} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {alert.open && (
                    <UncontrolledAlert className="alert-icon" alert-dismis color={alert.type} fade>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>
                )}
                <div className="d-flex justify-content-end">
                    <Button color="secondary" onClick={toggle} className="me-2">Cancel</Button>
                    <Button color="primary" onClick={handleSubmit} disabled={isLoadingCreateSubtask}> {isLoadingCreateSubtask ? <Spinner size="sm" /> : "Add Subtask"} </Button>
                </div>
            </ModalBody>
        </Modal>
    );
};

export default CreateSubtaskApi;
