import React from 'react'

import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from 'react-router-dom';
import { Alert, Badge, Card, CardBody, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from 'reactstrap';

import Head from "../../../layout/head/Head";
import { useTransferViewQuery } from './transferApi';
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const TransferView = () => {
    const title = 'Transfer';
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = location.state;

    const { data: transfer, isLoading, refetch } = useTransferViewQuery(id);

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
                                    <Badge color={transfer?.grading?.grading_status > 0 ? 'primary' : 'light'} className="me-1">1 Supervisor {transfer?.grading?.current_branch ?? 'Branch'}</Badge>
                                    <Badge color={transfer?.grading?.grading_status > 1 ? 'primary' : 'light'} className="me-1">2 Manager {transfer?.grading?.current_branch ?? 'Branch'}</Badge>
                                    <Badge color={transfer?.grading?.grading_status > 2 ? 'primary' : 'light'} className="me-1">3 Supervisor UGBM</Badge>
                                    <Badge color={transfer?.grading?.grading_status > 3 ? 'primary' : 'light'} className="me-1">4 Manager UGBM</Badge>
                                    <Badge color={transfer?.grading?.grading_status > 4 ? 'primary' : 'light'} className="me-1">5 Supervisor {transfer?.employee?.company_name}</Badge>
                                    <Badge color={transfer?.grading?.grading_status > 5 ? 'primary' : 'light'} className="me-1">6 Manager {transfer?.employee?.company_name}</Badge>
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
                            {isLoading ? (
                                <Skeleton height={275} />
                            ) : (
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
                                                <UserAvatar className="md sq" theme="primary" text={findUpper("Ahmad Handayani")} />
                                                <div className="project-info">
                                                    <h6 className="title">{transfer?.employee?.employee_name}</h6>
                                                    <span className="sub-text">NIP: {transfer?.employee?.employee_nip}</span>
                                                    <div>
                                                        <Badge
                                                            className="badge-dim me-1"
                                                            color="primary">
                                                            <span>{transfer?.employee?.position_name}</span>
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
                                                                    navigate(`/hr/employee/${transfer?.employee?.non_active_status_id > 0 ? 'nonactiveview' : 'activeview'}`, { state: { id: transfer?.employee?.employee_id } });
                                                                }}
                                                            >
                                                                <Icon name="eye"></Icon>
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
                                                    <span>{transfer?.employee?.company_name}</span>
                                                </li>
                                                <li className="d-flex border-bottom py-1">
                                                    <span className="me-1"><Icon name="mobile"></Icon></span>
                                                    <span>{transfer?.employee?.employee_phone}</span>
                                                </li>
                                                <li className="d-flex border-bottom py-1">
                                                    <span className="me-1"><Icon name="mail"></Icon></span>
                                                    <span>{transfer?.employee?.employee_email ?? '-'}</span>
                                                </li>
                                                <li className="d-flex py-1">
                                                    <span className="me-1"><Icon name="map-pin"></Icon></span>
                                                    <span>{transfer?.employee?.employee_address ?? '-'}</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </CardBody>
                                </Card>
                            )}
                        </Col>

                        <Col md="9">
                            {isLoading ? (
                                <Skeleton height={275} />
                            ) : (
                                <Row>
                                    <Col md="5">
                                        <Alert color="info" className="alert-pro">
                                            {transfer?.grading?.grading_type == 'rotation' && (
                                                <>
                                                    <div className="from-group border-bottom pb-2">
                                                        <div className='text-gray'>Current Group</div>
                                                        <div className="text-black"><strong>{transfer?.grading?.current_group ?? '-'}</strong></div>
                                                    </div>
                                                    <div className="from-group mt-2 border-bottom pb-2">
                                                        <div className='text-gray'>Current Branch</div>
                                                        <div className="text-black"><strong>{transfer?.grading?.current_branch ?? '-'}</strong></div>
                                                    </div>
                                                </>
                                            )}
                                            <div className="from-group mt-2 border-bottom pb-2">
                                                <div className='text-gray'>Current Position</div>
                                                <div className="text-black"><strong>{transfer?.grading?.current_position}</strong></div>
                                            </div>
                                            <div className="from-group mt-2">
                                                <div className='text-gray'>Current Salary</div>
                                                <div className="text-black"><strong>Rp. {formatNumber(transfer?.grading?.current_salary)}</strong></div>
                                            </div>
                                        </Alert>
                                    </Col>
                                    <Col md="1" className='text-center'><Icon style={{ fontSize: '3rem' }} name="arrow-right" /></Col>
                                    <Col md="6">
                                        <Alert color="warning" className="alert-pro">
                                            {transfer?.grading?.grading_type == 'rotation' && (
                                                <>
                                                    <div className="from-group border-bottom pb-2">
                                                        <div className='text-gray'>New Group</div>
                                                        <div className="text-black"><strong>{transfer?.grading?.new_group ?? '-'}</strong></div>
                                                    </div>
                                                    <div className="from-group mt-2 border-bottom pb-2">
                                                        <div className='text-gray'>New Branch</div>
                                                        <div className="text-black"><strong>{transfer?.grading?.new_branch ?? '-'}</strong></div>
                                                    </div>
                                                </>
                                            )}
                                            <div className="from-group mt-2 border-bottom pb-2">
                                                <div className='text-gray'>New Position</div>
                                                <div className="text-black"><strong>{transfer?.grading?.current_position}</strong></div>
                                            </div>
                                            <div className="from-group mt-2 border-bottom pb-2">
                                                <div className='text-gray'>New Salary</div>
                                                <div className="text-black"><strong>Rp. {formatNumber(transfer?.grading?.current_salary)}</strong></div>
                                            </div>
                                            <div className="from-group mt-2 border-bottom pb-2">
                                                <div className='text-gray'>Status</div>
                                                <div className="text-black">
                                                    {transfer?.grading?.grading_approved == 0 && <Badge color="primary">On Progress</Badge>}
                                                    {transfer?.grading?.grading_approved == 1 && <Badge color="success">Approved</Badge>}
                                                </div>
                                            </div>
                                            <div className="from-group mt-2">
                                                <div className='text-gray'>Document</div>
                                                <div className="text-black">
                                                    {transfer?.grading?.grading_file ? (
                                                        <a href={`https://is3.cloudhost.id/hrmsfiles/grading/${transfer?.grading?.grading_file}`} target="_blank" download>
                                                            <Badge color="light">Download</Badge>
                                                        </a>
                                                    ) : (
                                                        <Badge color="light">File not Exist</Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </Alert>
                                    </Col>
                                </Row>
                            )}
                        </Col>
                    </Row>
                </Block>

            </Content>
        </React.Fragment>
    )
}

export default TransferView;