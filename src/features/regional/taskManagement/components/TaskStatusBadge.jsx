import React, { useState } from "react";
import { FaRegClock, FaCheckCircle, FaClipboardCheck, FaTasks, FaQuestionCircle } from "react-icons/fa";
import { Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { Icon } from "../../../../components/Component";

const statusOptions = [
    { label: "Draft", value: "Draft" },
    { label: "Todo", value: "Todo" },
    { label: "In Progress", value: "In Progress" },
    { label: "Done", value: "Done" },
    { label: "In Review", value: "In Review" },
    { label: "Complete", value: "Complete" },
];

const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
        case "draft":
            return { color: '#6c757d', backgroundColor: 'rgba(108, 117, 125, 0.25)', fontFamily: 'Arial' };
        case "in progress":
            return { color: '#0d6efd', backgroundColor: 'rgba(13, 110, 253, 0.25)', fontFamily: 'Arial' };
        case "done":
            return { color: '#198754', backgroundColor: 'rgba(25, 135, 84, 0.25)', fontFamily: 'Arial' };
        case "in review":
            return { color: '#6f42c1', backgroundColor: 'rgba(111, 66, 193, 0.25)', fontFamily: 'Arial' };
        case "complete":
            return { color: '#20c997', backgroundColor: 'rgba(32, 201, 151, 0.25)', fontFamily: 'Arial' };
        default:
            return { color: '#6c757d', backgroundColor: 'rgba(108, 117, 125, 0.25)', fontFamily: 'Arial' };
    }
};

const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
        case "draft":
            return <FaRegClock />;
        case "in progress":
            return <FaRegClock />;
        case "done":
            return <FaCheckCircle />;
        case "in review":
            return <FaClipboardCheck />;
        case "complete":
            return <FaTasks />;
        default:
            return <FaQuestionCircle />;
    }
};

const TaskStatusBadge = ({ status, onStatusChange = null, withDraft = false, forSubtask = false }) => {
    const styles = getStatusStyles(status);
    const [isOpen, setIsOpen] = useState(false);

    if (!onStatusChange) {
        return (
            <span style={{ fontSize: '12px', display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', ...styles }}>
                {getStatusIcon(status)}
                <span style={{ marginLeft: '0.25rem' }}>{status}</span>
            </span>
        );
    }

    const toggle = () => {
        setIsOpen(!isOpen);
    }

    return (
        <Dropdown isOpen={isOpen} toggle={toggle}>
            <DropdownToggle style={{ border: 'none', fontSize: '12px', display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', ...styles }}>
                {getStatusIcon(status)}
                <span style={{ marginLeft: '0.25rem' }}>{status}</span>
                <Icon name="chevron-down" />
            </DropdownToggle>
            <DropdownMenu className="p-2">
                {statusOptions.map(option => {
                    if (!withDraft && option.value === "Draft") {
                        return null;
                    }

                    if (forSubtask && ['In Review', 'Complete', 'Draft'].includes(option.value)) {
                        return null;
                    }

                    const optionStyles = getStatusStyles(option.value);
                    return (
                        <DropdownItem key={option.value} onClick={() => onStatusChange(option.value)} style={{ ...optionStyles, padding: '0.25rem 0.5rem', marginBottom: '10px', display: 'flex', alignItems: 'center', width: 'auto', borderRadius: '0.25rem' }}>
                            {getStatusIcon(option.value)}
                            <span style={{ marginLeft: '0.25rem' }}>{option.label}</span>
                        </DropdownItem>
                    );
                })}
            </DropdownMenu>
        </Dropdown>
    );
};

export default TaskStatusBadge;
