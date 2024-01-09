import React, { useState, useEffect } from 'react';
import { Row, Col, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Card, Form } from "reactstrap";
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
} from "../../../components/Component";
import { svgIcons } from './ProjectData';
import { useForm } from "react-hook-form";

export default function PositionTab() {
    const currentItems = [
        {id:11, name: "Admin Finance", employee: 123},
        {id:12, name: "Koordinator Strategic Transformation", employee: 123},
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
                <BlockTitle tag="h5">Position Information</BlockTitle>
                <p>Total Position 123.</p>
            </BlockHead>        
            <BlockContent>
            <div className="form-control-wrap">
                <div className="form-icon form-icon-right">
                <Icon name="search"></Icon>
                </div>
                <input
                type="text"
                className="form-control"
                id="default-04"
                placeholder="Search Position Name"
                onChange={(e) => setFilterSearch(e.target.value)}
                />
            </div>
            </BlockContent>              
        </BlockBetween>
        <Block>
            <Row>
                <Col lg="5">
                    <Card className="card-bordered card-full">
                    <Form className="card-inner" onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label className="form-label">Name</label>
                        <input
                        type="text"
                        {...register('name', { required: "This field is required" })}
                        value={formData.name}
                        placeholder="Enter Position Name"
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-control" />
                        {errors.name && <span className="invalid">{errors.name.message}</span>}
                    </div>
                    <ul className="align-center flex-wrap flex-sm-nowrap gx-2">
                        <li>
                        <Button color="primary" size="md" type="submit">
                            Create Position
                        </Button>
                        </li>
                        <li>
                        <Button
                            onClick={(ev) => {
                            ev.preventDefault();
                            reset(formData)
                            }}
                            className="btn btn-outline-light"
                        >
                            Cancel
                        </Button>
                        </li>
                    </ul>
                    </Form>
                    </Card>
                </Col>
                <Col lg="7">
                    {currentItems.length > 0? (
                        <Block>
                            <DataTable className="card-stretch">
                            <DataTableBody compact>
                                <DataTableHead className="nk-tb-item nk-tb-head">
                                    <DataTableRow size="md">
                                        <span className="sub-text">ID</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className="sub-text">Position Name</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text">Employee</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text text-end">Action</span>
                                    </DataTableRow>
                                </DataTableHead>
                                {currentItems.map((item, idx) => {
                                    return (
                                        <DataTableItem key={item.id}>
                                            <DataTableRow>
                                                <span className='tb-lead'>#{item.id}</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className='tb-lead'>{item.name}</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className='sub-text'>{item.employee}</span>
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
                                    {svgIcons[0].emptyIcon}
                                </div>
                                <BlockContent>
                                <div className="nk-block-content-head px-lg-4">
                                    <h5>Position not available!</h5>
                                    <p className="text-soft">
                                    Please add first position for current Company.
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