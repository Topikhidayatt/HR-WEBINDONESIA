import React from "react";

import { Alert, NavLink } from "reactstrap";

import { Icon } from "../../../components/Component";

const FormElements = ({ field, onDelete, onEdit, status }) => {
    const descText = (text) => {
        return (
            <div>
                {text}
            </div>
        );
    }
    return (
        <Alert className="alert-pro mb-4" color="primary" fade={false}>
            <div className="alert-text position-relative">
                {(field.type !== "header" && field.type !== 'content') && (
                    <label className="fw-bold">{field.label}</label>
                )}
                {field.type !== "header" && descText(field.description)}
                <div className={field.type !== 'header' && field.type !== 'content' ? 'mt-2' : ''}>
                    {(field.type === "text" || field.type === "date" || field.type === "number" || field.type === "file") && (
                        <input type={field.type} name="" className="form-control bg-white" placeholder={field.placeholder} value={field.defaultValue} disabled />
                    )}
                    {field.type === "textarea" && (
                        <textarea name="" className="form-control bg-white" placeholder={field.placeholder} disabled>{field.defaultValue}</textarea>
                    )}
                    {field.type === "header" && (
                        <h5>{field.label}</h5>
                    )}
                    {/* { field.type === "content" && (
                    <div>{field.description}</div>
                    )} */}
                    {field.type === "select" && (
                        <select name="" className="form-control bg-white">
                            <option value="">Select</option>
                            {
                                field.choices.map((choice) =>
                                    <option value={choice.value}>{choice.label}</option>
                                )
                            }
                        </select>
                    )}
                    {field.type === "radio" && (
                        field.choices.map((choice) =>                         
                        <div>
                            <label><input type="radio" name={'choice'+field.id} value={choice.value} /> {choice.label}</label>
                        </div>
                        )
                    )}
                    {field.type === "checkbox" && (
                        field.choices.map((choice) =>                         
                        <div>
                            <label><input type="checkbox" name={'choice'+field.id} value={choice.value} /> {choice.label}</label>
                        </div>
                        )
                    )}
                </div>
                {status == 'Draft' && (
                <div className="position-absolute d-flex" style={{ right: '0px', top: '0px' }}>
                    <NavLink style={{ cursor: 'pointer', fontSize: '1.2rem', marginRight: '8px' }} color="light" onClick={() => onEdit(field)}><Icon name="pen"></Icon></NavLink>
                    <NavLink style={{ cursor: 'pointer', fontSize: '1.2rem' }} color="light" onClick={() => onDelete(field.id)}><Icon name="trash"></Icon></NavLink>
                </div>
                )}
            </div>
        </Alert>
    );
};

export default FormElements;