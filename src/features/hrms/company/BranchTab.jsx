import React, { useState } from 'react';
import { Row, Col, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Card, CardTitle } from "reactstrap";
import {
    Block,
    BlockHead,
    BlockHeadContent,
    BlockTitle,
    BlockDes,
    BlockContent,
    PreviewCard,
    Button,
    ProjectCard,
    UserAvatar,
    Icon,
    BlockBetween,
    DataTableItem,
    DataTableRow,
    DataTable,
    DataTableBody,
    DataTableHead,
} from "../../../components/Component";
import { findUpper } from '../../../utils/Utils';
import { svgIcons } from './ProjectData';

export default function BranchTab() {
    const [branchs, setBranchs] = useState(true); // Check template for data empty == false and exist == true
    const [selectedId, setSelectedId] = useState();
    const currentItems = [
        {id:1, title: "BUSSINES DEVLOPMENT", group: "UG ARTA HEAD OFFICE", phone: '08823232323', email: 'mailname@mail.com', employee: 123, avatarClass: "primary-dim"},
        {id:2, title: "FINANCE & ACCOUNTING", group: "UG ARTA HEAD OFFICE", phone: '08823232323', email: 'mailname@mail.com', employee: 123, avatarClass: "primary-dim"},
    ];

    const onBranchClick = (e, item) => {
        console.log(item)
        setSelectedId(item.id)
    }
  return (
    <React.Fragment>
        {/* <BlockBetween>
            <BlockHead>
                <BlockTitle tag="h5">Branch Information</BlockTitle>
                <p>Branch info, like branch name and address of current company.</p>
            </BlockHead>     
            <BlockContent>
                {branchs && (
                <Button color="primary">Add Branch</Button>    
                )}
            </BlockContent>                       
        </BlockBetween> */}
        {branchs? (
            <Block>
            <Row>
                <Col lg="5">
                    <Card className="card-bordered card-full">
                    <div className="card-inner-group">
                        <div className="card-inner card-inner-md">
                        <div className="card-title-group">
                            <CardTitle>
                                <h6 className="title">Branch</h6>
                                <div>Total Branch 123</div>
                            </CardTitle>
                            <div className="card-tools me-n1">
                                <Button className="btn btn-outline-primary">Add Branch</Button>    
                            </div>
                        </div>
                        </div>
                        <div className="card-inner card-inner-md">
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
                        </div>
                        
                        {currentItems &&
                        currentItems.map((item, idx) => {
                        return (
                            <div className={`card-inner user-list-item ${selectedId === item.id ? "current" : ""}`} key={idx} onClick={(e) => onBranchClick(e, item)}>
                                <div className="user-card align-items-start">
                                    <UserAvatar className="sq" theme={item.avatarClass} text={(idx+1)} />
                                    <div className="user-info">
                                        <div className="lead-text">{item.title}</div>
                                        <div><Icon name="link-group" /> {item.group}</div>
                                        {selectedId === item.id && (
                                            <div>
                                                <div><Icon name="call" /> {item.phone}</div>
                                                <div><Icon name="mail" /> {item.email}</div>
                                                <div><Icon name="users" /> {item.employee} Employee</div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="user-action">
                                    <UncontrolledDropdown>
                                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger me-n1">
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
                                    </div>
                                </div>
                            </div>
                        );
                        })}
                        
                    </div>
                    </Card>
                </Col>
                <Col lg="7">
                    {selectedId? (
                        <Block>
                        <BlockBetween>
                            <BlockHead>
                                <BlockTitle tag="h5">Sub-Branch</BlockTitle>
                                <p>Total Sub-Branch 123.</p>
                            </BlockHead>     
                            <BlockContent>
                                <Button className="btn btn-outline-light">Add Sub-Branch</Button>
                            </BlockContent>                       
                        </BlockBetween>

                        <Block>
                            <DataTable className="card-stretch">
                            <DataTableBody compact>
                                <DataTableHead className="nk-tb-item nk-tb-head">
                                    <DataTableRow size="md">
                                        <span className="sub-text">ID</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className="sub-text">Name</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text">Employee</span>
                                    </DataTableRow>
                                    <DataTableRow size="md">
                                        <span className="sub-text text-end">Action</span>
                                    </DataTableRow>
                                </DataTableHead>
                                <DataTableItem>
                                    <DataTableRow>
                                        <span className='tb-lead'>#111</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className='tb-lead'>Jakarta Timur II</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                        <span className='sub-text'>12</span>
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
                            </DataTableBody>
                            </DataTable>
                        </Block>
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
                                    <h5>Sub-Branch not available!</h5>
                                    <p className="text-soft">
                                    Please select branch to view detail Sub-Branch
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
            ) : (
            <Block className="w-600px">
                <PreviewCard>
                <div className="align-center flex-wrap flex-md-nowrap g-4">
                    <div className="nk-block-image w-120px flex-shrink-0">
                        {svgIcons[0].emptyIcon}
                    </div>
                    <BlockContent>
                    <div className="nk-block-content-head px-lg-4">
                        <h5>Branch not already exist!</h5>
                        <p className="text-soft">
                        Please add branch for this Company
                        </p>
                    </div>
                    </BlockContent>
                    <BlockContent className="flex-shrink-0">
                    <Button color="white" outline className="btn-outline-primary btn-dim">
                        Add Branch
                    </Button>
                    </BlockContent>
                </div>
                </PreviewCard>
            </Block>
            )}
    </React.Fragment>
  )
}
