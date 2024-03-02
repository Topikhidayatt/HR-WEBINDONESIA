import React, { useState, useEffect } from 'react';
import { Row, Col, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Alert } from "reactstrap";
import {
    Block,
    BlockHead,
    BlockTitle,
    BlockContent,
    PreviewCard,
    Button,
    Icon,
    BlockBetween,
    DataTableItem,
    DataTableRow,
    DataTable,
    DataTableBody,
    DataTableHead,
} from "../../../../components/Component";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';

import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form";

export default function LeaveTab() {
    const currentItems = [
        { id: 1, name: "Cuti Tahunan" },
        { id: 2, name: "Cuti Hamil" },
    ];

    const { reset, register, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        name: ''
    });

    useEffect(() => {
        reset(formData)
    }, [formData]);


    const onSubmit = (val) => {
        console.log(val)
    }

    return (
        <React.Fragment>
            <BlockBetween>
                <BlockHead>
                    <BlockTitle tag="h5">Leave and Permit Setting</BlockTitle>
                    <p>Manage leave and permit of current company.</p>
                </BlockHead>
            </BlockBetween>
            <Block className="mt-4">
                {currentItems.length > 0 ? (
                    <Block>
                        <DataTable className="card-stretch">
                            <div className="card-inner position-relative card-tools-toggle">
                                <div className="card-title-group">
                                    <div className="card-title">
                                        <h5 className='my-0'>Leave</h5>
                                        <div className="text-muted">Total Leave 3</div>
                                    </div>
                                    <div className="card-tools me-n1">
                                        <ul className="nk-block-tools g-3">
                                            <li>
                                                <div className="form-control-wrap">
                                                    <div className="form-icon form-icon-right">
                                                        <Icon name="search"></Icon>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        id="default-04"
                                                        placeholder="Search Name"
                                                        onChange={(e) => setFilterSearch(e.target.value)}
                                                    />
                                                </div>
                                            </li>
                                            <li>
                                                <Button color="primary">Add</Button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <DataTableBody compact>
                                <DataTableHead className="nk-tb-item nk-tb-head">
                                    <DataTableRow size="sm">
                                        <span className="sub-text">ID</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className="sub-text">Leave Name</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text text-end">Action</span>
                                    </DataTableRow>
                                </DataTableHead>
                                {currentItems.map((item, idx) => {
                                    return (
                                        <DataTableItem key={idx}>
                                            <DataTableRow>
                                                <span className='tb-lead'>#{item.id}</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className='tb-lead'>{item.name}</span>
                                            </DataTableRow>
                                            <DataTableRow className="text-end">
                                                <UncontrolledDropdown>
                                                    <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                        <Icon name="more-h"></Icon>
                                                    </DropdownToggle>
                                                    <DropdownMenu end>
                                                        <ul className="link-list-opt no-bdr">
                                                            <li>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#dropdownitem"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="edit"></Icon>
                                                                    <span>Edit</span>
                                                                </DropdownItem>
                                                            </li>
                                                            <li>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#dropdownitem"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="cross-round"></Icon>
                                                                    <span>Delete</span>
                                                                </DropdownItem>
                                                            </li>
                                                        </ul>
                                                    </DropdownMenu>
                                                </UncontrolledDropdown>
                                            </DataTableRow>
                                        </DataTableItem>
                                    );
                                })}
                            </DataTableBody>
                        </DataTable>
                    </Block>
                ) : (
                    <Block className="w-600px">
                        <PreviewCard>
                            <div className="align-center flex-wrap flex-md-nowrap g-4">
                                <div className="nk-block-image w-120px flex-shrink-0">
                                    <EmptyIcon />
                                </div>
                                <BlockContent>
                                    <div className="nk-block-content-head px-lg-4">
                                        <h5>Leave not available!</h5>
                                        <p className="text-soft">
                                            Please add first leave for current Company.
                                        </p>
                                    </div>
                                </BlockContent>
                            </div>
                        </PreviewCard>
                    </Block>
                )}
            </Block>

            <Block>
                {currentItems.length > 0 ? (
                    <Block>
                        <DataTable className="card-stretch">
                            <div className="card-inner position-relative card-tools-toggle">
                                <div className="card-title-group">
                                    <div className="card-title">
                                        <h5 className='my-0'>Permit</h5>
                                        <div className="text-muted">Total Permit 3</div>
                                    </div>
                                    <div className="card-tools me-n1">
                                        <ul className="nk-block-tools g-3">
                                            <li>
                                                <div className="form-control-wrap">
                                                    <div className="form-icon form-icon-right">
                                                        <Icon name="search"></Icon>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        id="default-04"
                                                        placeholder="Search Name"
                                                        onChange={(e) => setFilterSearch(e.target.value)}
                                                    />
                                                </div>
                                            </li>
                                            <li>
                                                <Button color="primary">Add</Button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <DataTableBody compact>
                                <DataTableHead className="nk-tb-item nk-tb-head">
                                    <DataTableRow size="sm">
                                        <span className="sub-text">ID</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className="sub-text">Permit Name</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text text-end">Action</span>
                                    </DataTableRow>
                                </DataTableHead>
                                {currentItems.map((item, idx) => {
                                    return (
                                        <DataTableItem key={idx}>
                                            <DataTableRow>
                                                <span className='tb-lead'>#{item.id}</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className='tb-lead'>{item.name}</span>
                                            </DataTableRow>
                                            <DataTableRow className="text-end">
                                                <UncontrolledDropdown>
                                                    <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                        <Icon name="more-h"></Icon>
                                                    </DropdownToggle>
                                                    <DropdownMenu end>
                                                        <ul className="link-list-opt no-bdr">
                                                            <li>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#dropdownitem"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="edit"></Icon>
                                                                    <span>Edit</span>
                                                                </DropdownItem>
                                                            </li>
                                                            <li>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#dropdownitem"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="cross-round"></Icon>
                                                                    <span>Delete</span>
                                                                </DropdownItem>
                                                            </li>
                                                        </ul>
                                                    </DropdownMenu>
                                                </UncontrolledDropdown>
                                            </DataTableRow>
                                        </DataTableItem>
                                    );
                                })}
                            </DataTableBody>
                        </DataTable>
                    </Block>
                ) : (
                    <Block className="w-600px">
                        <PreviewCard>
                            <div className="align-center flex-wrap flex-md-nowrap g-4">
                                <div className="nk-block-image w-120px flex-shrink-0">
                                    <EmptyIcon />
                                </div>
                                <BlockContent>
                                    <div className="nk-block-content-head px-lg-4">
                                        <h5>Permit not available!</h5>
                                        <p className="text-soft">
                                            Please add first permit for current Company.
                                        </p>
                                    </div>
                                </BlockContent>
                            </div>
                        </PreviewCard>
                    </Block>
                )}
            </Block>
        </React.Fragment>
    )
}