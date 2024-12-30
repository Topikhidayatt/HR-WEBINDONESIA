import React, { useEffect, useState } from 'react';

import moment from 'moment';
import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Card, CardBody, UncontrolledAlert } from 'reactstrap';

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "@components/Component";

import ModalNonActive from './ModalNonActive';
import Documents from '../components/documents/Index';
import Insurances from '../components/insurance/Index';
import Allowances from '../components/allowances/Index';
import Deductions from '../components/deductions/Index';
import PersonalInformation from '../components/personal/Index';
import StudyInformation from '../components/study/Index';
import FamilyInformation from '../components/family/Index';
import JobHistoryInformation from '../components/job/Index';
import PayrollInformation from '../components/payroll/Index';
import ContactInformation from '../components/contact/Index';
import ProfessionalInformation from '../components/professional/Index';
import ReprimandInformation from '../components/reprimand/Index';
import AttendanceLocationInformation from '../components/location/Index';
import { useEmployeeNonActiveMutation, useEmployeeViewQuery } from './employeeApi';

import 'react-loading-skeleton/dist/skeleton.css';

import '../style.css';
import useAccess from '../../../../utils/access';
import AccessDenied from '../../../error/AccessDenied';

const EmployeeView = () => {
    const title = 'Employee Active Detail';
    const location = useLocation();
    const navigate = useNavigate();
    const { canAccess } = useAccess();
    const { id } = location.state;

    const [modalNonActive, setModalNonActive] = useState(false);
    const [isLoadingNonActive, setIsLoadingNonActive] = useState(false);
    const [formData, setFormData] = useState({ date: new Date(), status: '', note: '' });
    const [alert, setAlert] = useState({ type: '', message: '', open: false });

    const [nonActiveEmployeeApi] = useEmployeeNonActiveMutation();
    const { data: employee, isLoading, refetch } = useEmployeeViewQuery(id);

    const handleCloseModal = () => {
        setModalNonActive(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            date: new Date(),
            status: '',
            note: '',
        })
    }

    const handleNonActiveSubmit = async (submitData) => {
        try {
            setIsLoadingNonActive(true);

            await nonActiveEmployeeApi({
                id: employee.employee_id,
                body: {
                    date: moment(submitData.date).format('Y-MM-DD'),
                    status: submitData.status.value,
                    note: submitData.note,
                },
            }).unwrap();

            setAlert({
                open: true,
                message: 'Employee Has Been Non-Activated',
                type: 'success',
            });

            setTimeout(() => {
                navigate('/hr/employee')
            }, 1500);
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            await refetch();
            setIsLoadingNonActive(false);
            handleCloseModal();
        }
    }

    useEffect(() => {
        if (alert.open) {
            setTimeout(() => {
                setAlert({
                    type: '',
                    message: '',
                    open: false,
                })
            }, 5000);
        }
    }, [alert]);

    return canAccess('employee_detail') ? (
        <>
            <Head title={title}></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h5" page>
                                {title}
                            </BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <div className="toggle-expand-content">
                                    <ul className="nk-block-tools g-3">
                                        {employee && employee.employee_last_login != null && (
                                            <li>
                                                <span>Last Login: <strong>{moment(employee.employee_last_login).format('dddd, DD MMMM Y hh:mm A')}</strong></span>
                                            </li>
                                        )}
                                        {canAccess('employee_edit') && (
                                            <li>
                                                <div className="btn-wrap">
                                                    <span className="d-none d-md-block">
                                                        <Button
                                                            color="danger"
                                                            onClick={() => setModalNonActive(true)}
                                                        >
                                                            Non-Active
                                                        </Button>
                                                    </span>
                                                </div>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && (
                        <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                            <Icon name="check-circle" />
                            {alert.message}
                        </UncontrolledAlert>
                    )}
                </BlockHead>

                <Block>
                    {isLoading ? (
                        <Row className="gx-2 mb-4">
                            {[...Array(4)].map((_, index) => (
                                <Col md="3" key={index}>
                                    <Skeleton height={126} />
                                </Col>
                            ))}
                        </Row>
                    ) : (
                        <Row className="gx-2 mb-4">
                            <Col md="3">
                                <Card className='border shadow bg-grad-8 text-white'>
                                    <CardBody>
                                        <h6>Attendance {moment().format('MMM YYYY')}</h6>
                                        <h2>{employee && employee.attendance_present}</h2>
                                        <div className="d-flex justify-between">
                                            <div>Present</div>
                                            <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>

                            <Col md="3">
                                <Card className='border shadow bg-grad-3 text-white'>
                                    <CardBody>
                                        <h6>Leaves {moment().format('YYYY')}</h6>
                                        <h2>{employee && employee.attendance_leave}</h2>
                                        <div className="d-flex justify-between">
                                            <div>Leave Applied</div>
                                            <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>

                            <Col md="3">
                                <Card className='border shadow bg-grad-7 text-white'>
                                    <CardBody>
                                        <h6>Permits {moment().format('MMM YYYY')}</h6>
                                        <h2>{employee && employee.attendance_permit}</h2>
                                        <div className="d-flex justify-between">
                                            <div>Permit Applied</div>
                                            <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>

                            <Col md="3">
                                <Card className='border shadow bg-grad-4 text-white'>
                                    <CardBody>
                                        <h6>Overtime {moment().format('MMM YYYY')}</h6>
                                        <h2>{employee && employee.attendance_overtime}</h2>
                                        <div className="d-flex justify-between">
                                            <div>Hours</div>
                                            <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>
                        </Row>
                    )}

                    <Row className="g-2">
                        <Col md="3">
                            {isLoading ? (
                                <Skeleton height={241} className='mb-4' />
                            ) : (
                                <ContactInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {/* Documents */}
                            {isLoading ? (
                                <Skeleton height={271} className='mb-4' />
                            ) : (
                                <Documents employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {/* Insurances */}
                            {isLoading ? (
                                <Skeleton height={259} className='mb-4' />
                            ) : (
                                <>
                                    <Insurances employee={employee} edit={canAccess('employee_edit')} />
                                </>
                            )}

                            {/* Allowances */}
                            {isLoading ? (
                                <Skeleton height={325} className='mb-4' />
                            ) : (
                                <>
                                    <Allowances employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                                </>
                            )}

                            {/* Deductions */}
                            {isLoading ? (
                                <Skeleton height={239} />
                            ) : (
                                <>
                                    <Deductions employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                                </>
                            )}
                        </Col>

                        <Col md="9">
                            {isLoading ? (
                                <Skeleton height={193} className='mb-4' />
                            ) : (
                                <PersonalInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={284} className="mb-4" />
                            ) : (
                                <ProfessionalInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={196} className="mb-4" />
                            ) : (
                                <>
                                    {canAccess('employee_salary_view') && (
                                        <PayrollInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                                    )}
                                </>
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className='mb-4' />
                            ) : (
                                <StudyInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={240} className="mb-4" />
                            ) : (
                                <FamilyInformation employee={employee} refetch={refetch} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className="mb-4" />
                            ) : (
                                <ReprimandInformation employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className="mb-4" />
                            ) : (
                                <AttendanceLocationInformation employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className="mb-4" />
                            ) : (
                                <JobHistoryInformation employee={employee} alert={setAlert} edit={canAccess('employee_edit')} />
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>

            <ModalNonActive
                modal={modalNonActive}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleNonActiveSubmit}
                isLoading={isLoadingNonActive}
                closeModal={handleCloseModal}
            />
        </>
    ) : (
        <AccessDenied />
    )
}

export default EmployeeView;

