import React, { useState } from "react";
import { Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { Icon } from "../../../../components/Component";

const priorityOptions = [
    { label: "Low", value: "Low" },
    { label: "Medium", value: "Medium" },
    { label: "High", value: "High" },
];

const getPriorityStyles = (priority) => {
    switch (priority.toLowerCase()) {
        case "low":
            return { color: "#198754", backgroundColor: "rgba(25, 135, 84, 0.25)", fontFamily: "Arial" };
        case "medium":
            return { color: "#ffc107", backgroundColor: "rgba(255, 193, 7, 0.25)", fontFamily: "Arial" };
        case "high":
            return { color: "#dc3545", backgroundColor: "rgba(220, 53, 69, 0.25)", fontFamily: "Arial" };
        default:
            return { color: "#6c757d", backgroundColor: "rgba(108, 117, 125, 0.25)", fontFamily: "Arial" };
    }
};

const TaskPriorityBadge = ({ priority, onPriorityChange = null }) => {
    const styles = getPriorityStyles(priority);
    const [isOpen, setIsOpen] = useState(false);

    if (!onPriorityChange) {
        return (
            <span style={{ fontSize: "12px", display: "inline-flex", alignItems: "center", padding: "0.25rem 0.5rem", borderRadius: "0.25rem", ...styles }}>
                {priority}
            </span>
        );
    }

    const toggle = () => {
        setIsOpen(!isOpen);
    };

    return (
        <Dropdown isOpen={isOpen} toggle={toggle}>
            <DropdownToggle style={{ border: "none", fontSize: "12px", display: "inline-flex", alignItems: "center", padding: "0.25rem 0.5rem", borderRadius: "0.25rem", ...styles }}>
                {priority}
                <Icon name="chevron-down" />
            </DropdownToggle>
            <DropdownMenu className="p-2">
                {priorityOptions.map((option) => {
                    const optionStyles = getPriorityStyles(option.value);
                    return (
                        <DropdownItem key={option.value} onClick={() => onPriorityChange(option.value)} style={{ ...optionStyles, padding: "0.25rem 0.5rem", marginBottom: "10px", display: "flex", alignItems: "center", width: "auto", borderRadius: "0.25rem" }}>
                            {option.label}
                        </DropdownItem>
                    );
                })}
            </DropdownMenu>
        </Dropdown>
    );
};

export default TaskPriorityBadge;