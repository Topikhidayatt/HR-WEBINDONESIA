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

export default function PayrollTab() {
    const currentItems = [
        { id: 1, name: "Tunjangan Jabatan" },
        { id: 2, name: "Tunjangan Pulsa" },
        { id: 3, name: "Rapel Lembur" },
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
                    <BlockTitle tag="h5">Payroll Setting</BlockTitle>
                    <p>Manage payroll setting for Invoice and Pra-Invoice of current company.</p>
                </BlockHead>
            </BlockBetween>
            <Block className="mt-4">
                <Row className='gx-2'>
                    <Col lg="3">
                        <Alert color="primary" className="alert-pro"><h6>Benefit</h6></Alert>
                        <DataTable className="card-stretch mb-3">
                            <DataTableBody compact>
                                <DataTableItem className="bg-primary">
                                    <DataTableRow>
                                        <span className='text-white'>Allowance</span>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>Insurance</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>THR</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>Pph21</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>Management Fee</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                            </DataTableBody>
                        </DataTable>

                        <Alert color="primary" className="alert-pro"><h6>Tax</h6></Alert>
                        <DataTable className="card-stretch mb-3">
                            <DataTableBody compact>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>BPJS Kesehatan</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>B Jabatan</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>JP</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                            </DataTableBody>
                        </DataTable>

                        <Alert color="primary" className="alert-pro"><h6>Payslip</h6></Alert>
                        <DataTable className="card-stretch">
                            <DataTableBody compact>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>Deduction</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                                <DataTableItem>
                                    <DataTableRow>
                                        <Link to="">
                                            <span className='tb-lead'>Absence Deduction</span>
                                        </Link>
                                    </DataTableRow>
                                </DataTableItem>
                            </DataTableBody>
                        </DataTable>
                    </Col>
                    <Col lg="9">
                        {currentItems.length > 0 ? (
                            <Block>
                                <DataTable className="card-stretch">
                                    <div className="card-inner position-relative card-tools-toggle">
                                        <div className="card-title-group">
                                            <div className="card-title">
                                                <h5 className='my-0'>Allowance</h5>
                                                <div className="text-muted">Total Allowance 3</div>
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
                                                                placeholder="Search Benefit Name"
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
                                                <span className="sub-text">Allowance Name</span>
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
                                                <h5>Benefit not available!</h5>
                                                <p className="text-soft">
                                                    Please add first benefit for current Company.
                                                </p>
                                            </div>
                                        </BlockContent>
                                    </div>
                                </PreviewCard>
                            </Block>
                        )}
                    </Col>
                </Row>
            </Block>
        </React.Fragment>
    )
}