import React from "react";
import Select from "react-select/async";

const RSelectAsync = ({ ...props }) => {
    return (
        <div className="form-control-select">
            <Select
                className={`react-select-container ${props.className ? props.className : ""}`}
                classNamePrefix="react-select"
                {...props}
            />
        </div>
    );
};

export default RSelectAsync;
