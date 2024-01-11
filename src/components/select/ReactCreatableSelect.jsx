import React from "react";
import CreatableSelect from 'react-select/creatable';

const RCreatableSelect = ({ ...props }) => {
  return (
    <div className="form-control-select">
      <CreatableSelect
        className={`react-select-container ${props.className ? props.className : ""}`}
        classNamePrefix="react-select"
        {...props}
      />
    </div>
  );
};

export default RCreatableSelect;
