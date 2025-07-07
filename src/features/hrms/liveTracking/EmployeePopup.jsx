// EmployeePopup.jsx
import React from "react";
import { UserAvatar, Icon } from "../../../components/Component";
import moment from "moment";

const EmployeePopup = ({ item, isLoading, onClick }) => {
    return (
        <div className="d-flex flex-column">
            <div className="d-flex flex-row">
                <UserAvatar
                    theme=""
                    text={item.employee_name?.charAt(0)?.toUpperCase()}
                    image={item.employee_image}
                    className="chat-media sq"
                />
                <div className="d-flex flex-column ms-2">
                    <h6>{item.employee_name}</h6>
                    <div className="text-muted">{item.employee_nip}</div>
                </div>
            </div>

            <div className="mt-2">
                <div className="mb-1 d-flex align-items-center">
                    <Icon name="map-pin" className="text-danger me-1 fs-5" />
                    <span>Location: {item.latitude}, {item.longitude}</span>
                </div>
                <div className="mb-1 d-flex align-items-center">
                    <Icon name="clock" className="text-primary me-1 fs-5" />
                    <span>Time: {moment(item.created_at).format('hh:mm A')}</span>
                </div>
                <div className="mb-1 d-flex align-items-center">
                    <Icon name="calendar" className="text-success me-1 fs-5" />
                    <span>Date: {moment(item.created_at).format('DD MMMM YYYY')}</span>
                </div>
                {item.employee_case && (
                    <div className="mb-2 d-flex align-items-center">
                        <Icon name="alert-fill" className="text-danger me-1 fs-4" />
                        <span>Case: {item.employee_case}</span>
                    </div>
                )}
                <button
                    className="btn btn-primary mt-2 w-100 d-flex justify-content-center"
                    onClick={onClick}
                >
                    {isLoading ? (
                        <div className="spinner-border text-white" style={{ width: '18px', height: '18px' }} role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    ) : (
                        <span>View Route</span>
                    )}
                </button>
            </div>
        </div>
    );
};

export default EmployeePopup;