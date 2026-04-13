import React, { useState } from 'react'

import moment from 'moment';
import Skeleton from 'react-loading-skeleton';
import { Link, useLocation } from 'react-router-dom';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import RenewModal from "./modalRenewContract";
import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/utils";
import Content from "../../../layout/content/Content";
import { useEmployeeContractApprovedMutation, useEmployeeContractPublishMutation, useEmployeeContractRenewMutation, useEmployeeContractViewQuery } from './employeeContractApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';
import { useSelector } from 'react-redux';
import { memoizedUserSelector } from '../../../store/reducers/authSlice';
import Swal from 'sweetalert2';

const EmployeeContractView = () => {
    const title = 'Employee Contract Detail';
    const location = useLocation();
    const user = useSelector(memoizedUserSelector);

    const [isLoadingApproval, setIsLoadingApproval] = useState({ publish: false, approved: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalRenewal, setModalRenewal] = useState(false);
    const [formData, setFormData] = useState({ number: '', start: '', end: '' });
    const [alert, setAlert] = useState({ type: '', message: '', open: false })

    const { id } = location.state;

    const [publishEmployeeContractApi] = useEmployeeContractPublishMutation();
    const [approvedEmployeeContractApi] = useEmployeeContractApprovedMutation();
    const [renewEmployeeContractApi] = useEmployeeContractRenewMutation();
    const { data: employeeContract, isLoading, refetch } = useEmployeeContractViewQuery(id);

    const handleRenewalContract = () => {
        setFormData({
            start: new Date(employeeContract.employee_contract_end),
        });
        setModalRenewal(true);
    }

    const handleRenewalContractSubmit = async (data) => {
        try {
            setIsLoadingData(true);
            await renewEmployeeContractApi({
                id: employeeContract.employee_contract_id,
                body: {
                    number: data.number,
                    end: moment(data.end).format('YYYY-MM-DD'),
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Employee Contract Has Been Renewed',
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message,
                type: 'danger',
            })
        } finally {
            setIsLoadingData(false);
            resetForm();
            await refetch();
        }
    }

    const handlePublish = () => {
        Swal.fire({
            title: `Publish Contract?`,
            text: "Are you sure want to Publish this Contract?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Publish`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingApproval({ ...isLoadingApproval, publish: true });
                    await publishEmployeeContractApi(employeeContract.employee_contract_id).unwrap();

                    setAlert({
                        open: true,
                        message: `Contract has been Checked`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetch();
                    setIsLoadingApproval({ ...isLoadingApproval, publish: false });
                }
            }
        });
    }

    const handleApprove = () => {
        Swal.fire({
            title: `Approve Contract?`,
            text: "Are you sure want to Approve this Contract?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Approve`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingApproval({ ...isLoadingApproval, approve: true });
                    await approvedEmployeeContractApi(employeeContract.employee_contract_id).unwrap();

                    setAlert({
                        open: true,
                        message: `Contract has been Approved`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetch();
                    setIsLoadingApproval({ ...isLoadingApproval, approve: false });
                }
            }
        });
    }

    const resetForm = () => {
        setFormData({ type: '', message: '', open: false })
        setModalRenewal(false);
    }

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
                            {!isLoading && (
                                <div>
                                    <span>
                                        <Badge color={(employeeContract?.employee_contract_status > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Staffly</Badge>
                                        <Badge color={(employeeContract?.employee_contract_status > 1) ? 'primary' : 'light'} className="me-1">2 Manager Staffly</Badge>
                                    </span>
                                </div>
                            )}
                        </BlockHeadContent>
                        {employeeContract && (
                            <>
                                {user.user_role == 'supervisor' && employeeContract.employee_contract_status == 2 && moment().isAfter(moment(employeeContract.employee_contract_end).clone().subtract(1, 'months')) && (
                                    <Button color="success" onClick={() => handleRenewalContract()}>Renewal Contract</Button>
                                )}

                                {/* Supervisor Stage */}
                                {user.user_role == 'supervisor' && employeeContract.employee_contract_status == 0 && (
                                    <Button color="success" onClick={() => handlePublish()}>
                                        {isLoadingApproval.publish ? <Spinner color="white" size='sm' /> : 'Publish'}
                                    </Button>
                                )}

                                {/* Manager Stage */}
                                {user.user_role == 'manager' && employeeContract.employee_contract_status == 1 && (
                                    <Button color="success" onClick={() => handleApprove()}>
                                        {isLoadingApproval.publish ? <Spinner color="white" size='sm' /> : 'Approved'}
                                    </Button>
                                )}
                            </>
                        )}
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>
                <Block>
                    {isLoading ? (
                        <Row className="g2">
                            <Col md="3">
                                <Skeleton height={241} />
                            </Col>
                            <Col md="9" >
                                <Skeleton height={223} />
                            </Col>
                        </Row>
                    ) : (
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
                                                    <h6 className="title">{employeeContract.employee_name}</h6>
                                                    <span className="sub-text">NIP: {employeeContract.employee_nip}</span>
                                                    <div>
                                                        <Badge
                                                            className="badge-dim me-1"
                                                            color="primary">
                                                            <span>{employeeContract.position_name}</span>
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
                                                    <span className="me-1"><Icon name="mobile"></Icon></span>
                                                    <span>{employeeContract.employee_phone || '-'}</span>
                                                </li>
                                                <li className="d-flex border-bottom py-1">
                                                    <span className="me-1"><Icon name="mail"></Icon></span>
                                                    <span>{employeeContract.employee_email || '-'}</span>
                                                </li>
                                                <li className="d-flex py-1">
                                                    <span className="me-1"><Icon name="map-pin"></Icon></span>
                                                    <span>{employeeContract.employee_address}</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>
                            <Col md="9">
                                <Card className='border shadow'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                        <h6 className='mb-0 pb-0'>Information</h6>
                                        <div>
                                            <span>Status:</span> <Badge color="primary" className='ms-2'>New Contract</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardBody>
                                        <Row>
                                            <Col md="4">
                                                <div className='text-gray'>Company</div>
                                                <div className="text-black"><strong>{employeeContract.company_name}</strong></div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Group</div>
                                                <div className="text-black"><strong>{employeeContract.company_group_name}</strong></div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Branch</div>
                                                <div className="text-black"><strong>{employeeContract.branch_name}</strong></div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Sub Branch</div>
                                                <div className="text-black"><strong>{employeeContract.subbranch_name || '-'}</strong></div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Position</div>
                                                <div className="text-black"><strong>{employeeContract.position_name}</strong></div>
                                            </Col>
                                        </Row>
                                        <Row className="mt-4 border-top pt-3">
                                            <Col md="2" className="mb-3">
                                                <div className='text-gray'>Contract Type</div>
                                                <div className="text-black"><strong>{employeeContract.agreement_name}</strong></div>
                                            </Col>
                                            <Col md="2" className="mb-3">
                                                <div className='text-gray'>Contract Number</div>
                                                <div className="text-black"><strong>{employeeContract.employee_contract_number}</strong></div>
                                            </Col>
                                            <Col md="2" className="mb-3">
                                                <div className='text-gray'>Join Date</div>
                                                <div className="text-black"><strong>{moment(employeeContract.employee_contract_join).format('DD MMMM YYYY') || '-'}</strong></div>
                                            </Col>
                                            <Col md="2" className="mb-3">
                                                <div className='text-gray'>Start Date</div>
                                                <div className="text-black"><strong>{moment(employeeContract.employee_contract_start).format('DD MMMM YYYY')}</strong></div>
                                            </Col>
                                            <Col md="2" className="mb-3">
                                                <div className='text-gray'>End Contract</div>
                                                <div className="text-black"><strong>{moment(employeeContract.employee_contract_end).format('DD MMMM YYYY')}</strong></div>
                                            </Col>
                                            {/* <Col md="2" className="mb-3">
                                                <div className='text-gray'>Document</div>
                                                <div className="text-black"><a href="" className="btn btn-xs btn-light">View Document</a></div>
                                            </Col> */}
                                        </Row>
                                    </CardBody>
                                </Card>

                                {employeeContract.employee_contract_previous.length > 0 && (
                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                            <h6 className='mb-0 pb-0'>Previous Contract</h6>
                                        </CardHeader>
                                        <DataTable className="card-stretch">
                                            <DataTableBody compact>
                                                <DataTableHead className="nk-tb-item nk-tb-head">
                                                    <DataTableRow>
                                                        <span className="sub-text">Contract Type</span>
                                                    </DataTableRow>
                                                    <DataTableRow>
                                                        <span className="sub-text">Contract Number</span>
                                                    </DataTableRow>
                                                    <DataTableRow>
                                                        <span className="sub-text">Start Date</span>
                                                    </DataTableRow>
                                                    <DataTableRow>
                                                        <span className="sub-text">End Date</span>
                                                    </DataTableRow>
                                                </DataTableHead>
                                                {employeeContract.employee_contract_previous.map((item) => (
                                                    <DataTableItem key={item.employee_contract_id}>
                                                        <DataTableRow>
                                                            <span className='tb-lead'>{item.agreement_name}</span>
                                                        </DataTableRow>
                                                        <DataTableRow>
                                                            <span className='tb-lead'>{item.employee_contract_number}</span>
                                                        </DataTableRow>
                                                        <DataTableRow>
                                                            <span className='tb-lead'>{moment(item.employee_contract_start).format('DD MMMM YYYY')}</span>
                                                        </DataTableRow>
                                                        <DataTableRow>
                                                            <span className='tb-lead'>{moment(item.employee_contract_end).format('DD MMMM YYYY')}</span>
                                                        </DataTableRow>
                                                    </DataTableItem>
                                                ))}
                                            </DataTableBody>
                                            <div className="card-inner py-2">
                                            </div>
                                        </DataTable>
                                    </Card>
                                )}
                            </Col>
                        </Row>
                    )}
                </Block>

                <RenewModal
                    modal={modalRenewal}
                    closeModal={() => setModalRenewal(false)}
                    onSubmit={handleRenewalContractSubmit}
                    formData={formData}
                    setFormData={setFormData}
                    isLoading={isLoadingData}
                />
            </Content>
        </React.Fragment>
    )
}

export default EmployeeContractView;