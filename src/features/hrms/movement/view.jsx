import React, { useState } from 'react'
import  { useLocation } from 'react-router-dom';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Card, CardHeader, CardBody, UncontrolledDropdown, DropdownItem, DropdownMenu, DropdownToggle, Badge, Alert } from 'reactstrap';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar, Row, Col, ProjectCard } from "../../../components/Component";

const TransferView = () => {
    const title = 'Transfer';
    const location = useLocation();

    return (
    <React.Fragment>
        <Head title={title}></Head>
        <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h5" page>
                {title}
              </BlockTitle>
              <div>
                <span>
                <Badge color='primary' className="me-1">1 Supervisor CMOS Serang</Badge>
                <Badge color='primary' className="me-1">2 Manager CMOS Serang</Badge>
                <Badge color='primary' className="me-1">3 Supervisor UGBM</Badge>
                <Badge color='primary' className="me-1">4 Manager UGBM</Badge>
                <Badge color='primary' className="me-1">5 Supervisor PT UG Mandiri</Badge>
                <Badge color='light' className="me-1">6 Manager PT UG Mandiri</Badge>
                {/* <Badge color={(headers && headers?.invoice_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
                <Badge color={(headers && headers?.invoice_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge> */}
                </span>
              </div>
            </BlockHeadContent>
            <BlockHeadContent>
                <a className="btn btn-primary" onClick={() => setModalRenewal(true)}>Approved</a>
            </BlockHeadContent>
        </BlockBetween>
        </BlockHead>

        <Block>
            <Row className="g-2">
                <Col md="3">
                    <Card className='border shadow'>
                    <CardBody>
                    <div className="project-head">
                    <a
                        href="#title"
                        onClick={(ev) => {
                        ev.preventDefault();
                        }}
                        className="project-title"
                    >
                        <UserAvatar className="md" theme="primary" text={findUpper("Ahmad Handayani")} />
                        <div className="project-info">
                        <h6 className="title">Ahmad Handayani</h6>
                        <span className="sub-text">NIP: 12334455</span>
                        <div>
                        <Badge
                            className="badge-dim me-1"
                            color="primary">
                            <span>Web Programmer</span>
                        </Badge>
                        </div>
                        </div>
                    </a>
                    <UncontrolledDropdown>
                        <DropdownToggle
                        tag="a"
                        className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                        >
                        <Icon name="more-h"></Icon>
                        </DropdownToggle>
                        <DropdownMenu end>
                        <ul className="link-list-opt no-bdr">
                            <li onClick={() => onEditClick(item.id)}>
                            <DropdownItem
                                tag="a"
                                href="#edit"
                                onClick={(ev) => {
                                ev.preventDefault();
                                }}
                            >
                                <Icon name="lock"></Icon>
                                <span>View Employee</span>
                            </DropdownItem>
                            </li>
                        </ul>
                        </DropdownMenu>
                    </UncontrolledDropdown>
                    </div>
                    <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                    <ul className="mb-0 pb-0">
                        <li className="d-flex border-bottom pb-1">
                        <span className="me-1"><Icon name="building"></Icon></span>
                        <span>PT UG Mandiri</span>
                        </li>
                        <li className="d-flex border-bottom pb-1">
                        <span className="me-1"><Icon name="mobile"></Icon></span>
                        <span>08892382323232</span>
                        </li>
                        <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="mail"></Icon></span>
                        <span>namaemail@gmail.com</span>
                        </li>
                        <li className="d-flex py-1">
                        <span className="me-1"><Icon name="map-pin"></Icon></span>
                        <span>Bebekbentang Rt 004/002, Sindang Jaya, Mandalajati, Kota Bandung, - 0</span>
                        </li>
                    </ul>
                    </div>
                    </CardBody>
                    </Card>
                </Col>
                <Col md="9">
                    <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                            <h6 className='mb-0 pb-0'>Transfer Detail</h6>
                            <div>
                                <span>Status:</span> <Badge color="primary" className='ms-2'>New Request</Badge>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Row>
                                <Col md="5">
                                    <Alert color="info" className="alert-pro">
                                        <div className="from-group border-bottom pb-2">
                                            <div className='text-gray'>Current Group</div>
                                            <div className="text-black"><strong>CMOS</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>Current Branch</div>
                                            <div className="text-black"><strong>CMOS JAKARTA SLM</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>Current Position</div>
                                            <div className="text-black"><strong>FLM</strong></div>
                                        </div>
                                        <div className="from-group mt-2">
                                            <div className='text-gray'>Current Salary</div>
                                            <div className="text-black"><strong>Rp. 3.085.349</strong></div>
                                        </div>
                                    </Alert>
                                </Col>
                                <Col md="1" className='text-center'><Icon style={{ fontSize: '3rem' }} name="arrow-right"/></Col>
                                <Col md="5">
                                    <Alert color="warning" className="alert-pro">
                                        <div className="from-group border-bottom pb-2">
                                            <div className='text-gray'>New Group</div>
                                            <div className="text-black"><strong>IT BS</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>New Branch</div>
                                            <div className="text-black"><strong>IT Business Solution</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>New Position</div>
                                            <div className="text-black"><strong>CPC</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>New Salary</div>
                                            <div className="text-black"><strong>Rp. 3.085.349</strong></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>Document</div>
                                            <div className="text-black"><Badge>File Not Exist</Badge></div>
                                        </div>
                                        <div className="from-group mt-2 border-bottom pb-2">
                                            <div className='text-gray'>Status</div>
                                            <div className="text-black"><Badge color="success">Approved</Badge></div>
                                        </div>
                                        <div className="from-group mt-2">
                                            <div className='text-gray'>Final Document</div>
                                            <div className="text-black"><Badge>File Not Exist</Badge></div>
                                        </div>
                                    </Alert>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Block>

        </Content>
    </React.Fragment>
    )
}

export default TransferView;