import React, { useEffect, useMemo, useState } from 'react'

import { debounce } from 'lodash';
import { Spinner, Collapse } from 'reactstrap';
import SimpleBar from "simplebar-react";

import { useForm } from "react-hook-form";
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect } from '../../../../components/Component';

const ColumnList = ({ open, toggle, columns, formData, setFormData }) => {
    const [employees, setEmployees] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
    const [groups, setGroups] = useState(columns.filter((col) => !col.field));
    const [openAcc, setOpenAcc] = useState(0);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        setEmployees([]);
    }, [open, employeeCheckboxes]);

    const onCreateSubmit = async () => {
        try {
            setIsLoadingData(true);
            let data = await createEmployeeScheduleApi({
                year,
                month,
                employees: employeeCheckboxes,
            }).unwrap();

            alert({
                open: true,
                message: data.message,
                type: 'success',
            })
        } catch (err) {
            alert({
                open: true,
                message: err?.data?.data ?? err.message,
                type: 'danger',
            })
        } finally {
            await refetch();
            setEmployeeCheckboxes([]);
            setIsLoadingData(false);
            toggle();
        }
    };

    // Function to handle checking/unchecking all employee checkboxes
    const onCheckboxAll = () => {
        // Check if all checkboxes are already checked
        const allChecked = employeeCheckboxes.length === employees?.docs?.length;
        const empsChecked = allChecked ? [] : employees?.docs?.map((data) => data.employee_id);
        setEmployeeCheckboxes(empsChecked);
    };

    // Function to handle checking/unchecking an individual employee checkbox
    const onCheckboxSingle = async (value) => {

        // Check if the checkbox corresponding to the given value is already checked
        const isChecked = employeeCheckboxes.includes(value);
        const updatedCheckboxes = isChecked
            ? employeeCheckboxes.filter((id) => id !== value)
            : [...employeeCheckboxes, value];
        setEmployeeCheckboxes(updatedCheckboxes);
    };

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Table Columns</BlockTitle>
                        <BlockDes>
                            <p>Show/Hide table data.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Block>
                    <div className="accordion">
                        {
                            groups.map((item, idx) => {
                                const cols = columns.filter(col => col.field && col.group === item.group);
                                return (
                                <div className="accordion-item">
                                <div
                                    className= "accordion-head py-2"
                                    onClick={() => setOpenAcc(idx)}
                                >
                                    <div className="title">
                                        <div className="custom-control custom-control-sm custom-checkbox" style={{minHeight: '1rem'}}>
                                            <input type="checkbox" className="custom-control-input" id={`labelgroup-${idx}`} />
                                            <label className="custom-control-label fw-bold" htmlFor={`labelgroup-${idx}`}></label>
                                        </div>
                                        {item.name}
                                    </div>
                                    <span className="accordion-icon"></span>
                                </div>
                                <Collapse
                                    className="accordion-body"
                                    isOpen={openAcc === idx ? true : false}
                                >
                                    <div className="accordion-inner pb-1">
                                    {
                                        cols.map((col, cid) => (
                                            <div className="mb-1">
                                                <div className="custom-control custom-control-sm custom-checkbox">
                                                    <input type="checkbox" className="custom-control-input" id={`labelcol-${cid}`} />
                                                    <label className="custom-control-label" htmlFor={`labelcol-${cid}`}>
                                                        {col.name}
                                                    </label>
                                                </div>
                                            </div>
                                        ))
                                    }                                        
                                    </div>
                                </Collapse>
                                </div>
                            )})
                        }
                        
                    </div>
                    <div className="mt-3">
                        <Button color="primary" type="button" disabled={isLoadingData} onClick={onCreateSubmit}>
                            {isLoadingData ? <Spinner color="light" size={"sm"} /> : "View Report"}
                        </Button>
                    </div>
                </Block>
            </SimpleBar>
        </>
    )
}

export default ColumnList;