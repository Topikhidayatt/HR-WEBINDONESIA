import React, { useState } from 'react'

import SimpleBar from "simplebar-react";
import { useForm } from "react-hook-form";
import { Collapse, Spinner } from 'reactstrap';

import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button } from '@components/Component';

const ColumnList = ({ open, columns, setColumns, onSubmit, isLoading }) => {
    const [openedSection, setOpenedSection] = useState([1]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const handleCheckboxChange = (sectionId, columnField) => {
        setColumns(prevSections => {
            return prevSections.map(section => {
                if (section.id === sectionId) {
                    const updatedColumns = section.columns.map(column => {
                        if (column.field === columnField) {
                            return { ...column, checked: !column.checked };
                        }
                        return column;
                    });

                    const allColumnsChecked = updatedColumns.every(column => column.checked);
                    return { ...section, checked: allColumnsChecked, columns: updatedColumns };
                }
                return section;
            });
        });
    };

    const handleSectionCheckboxChange = (sectionId) => {
        setColumns(prevSections => {
            return prevSections.map(section => {
                if (section.id === sectionId) {
                    const updatedCheckedState = !section.checked;
                    const updatedColumns = section.columns.map(column => {
                        return { ...column, checked: updatedCheckedState };
                    });
                    return { ...section, checked: updatedCheckedState, columns: updatedColumns };
                }
                return section;
            });
        });
    };

    const handleOpenSection = (sectionId) => {
        setOpenedSection(prevOpened => prevOpened.includes(sectionId) ? prevOpened.filter((item) => item != sectionId) : [...prevOpened, sectionId])
    }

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
                        {columns.map((section) => (
                            <div className="accordion-item">
                                <div className="accordion-head py-2" onClick={() => handleOpenSection(section.id)}>
                                    <div className="title">
                                        <div className="custom-control custom-control-sm custom-checkbox" style={{ minHeight: '1rem' }}>
                                            <input
                                                type="checkbox"
                                                className="custom-control-input"
                                                id={`labelgroup-${section.id}`}
                                                checked={section.checked}
                                                onChange={() => handleSectionCheckboxChange(section.id)} />
                                            <label className="custom-control-label fw-bold" htmlFor={`labelgroup-${section.id}`}></label>
                                        </div>
                                        {section.name}
                                    </div>
                                    <span className="accordion-icon"></span>
                                </div>

                                <Collapse className="accordion-body" isOpen={openedSection.includes(section.id)}>
                                    <div className="accordion-inner pb-1">
                                        {section.columns.map((column) => (
                                            <div className="mb-1">
                                                <div className="custom-control custom-control-sm custom-checkbox">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        id={`labelcol-${column.field}`}
                                                        checked={column.checked}
                                                        onChange={() => handleCheckboxChange(section.id, column.field)} />
                                                    <label className="custom-control-label" htmlFor={`labelcol-${column.field}`}>
                                                        {column.label}
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Collapse>
                            </div>
                        ))}
                    </div>
                    <div className="mt-3">
                        <Button color="primary" type="button" disabled={isLoading} onClick={() => onSubmit()}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "View Report"}
                        </Button>
                    </div>
                </Block>
            </SimpleBar>
        </>
    )
}

export default ColumnList;