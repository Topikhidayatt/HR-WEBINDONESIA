import React, { useEffect, useState } from 'react';

import Skeleton from "react-loading-skeleton";
import { useLocation } from 'react-router-dom';
import { Card, CardBody, UncontrolledAlert } from 'reactstrap';

import Head from "../../../../layout/head/Head";
import { useEmployeeViewQuery } from './employeeApi';
import Documents from '../components/documents/Index';
import Insurances from '../components/insurance/Index';
import Allowances from '../components/allowances/Index';
import Deductions from '../components/deductions/Index';
import Content from "../../../../layout/content/Content";
import PersonalInformation from '../components/personal';
import StudyInformation from '../components/study/Index';
import FamilyInformation from '../components/family/Index';
import JobHistoryInformation from '../components/job/Index';
import PayrollInformation from '../components/payroll/Index';
import ContactInformation from '../components/contact/Index';
import ProfessionalInformation from '../components/professional/Index';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';

import '../style.css';

const EmployeeView = () => {
    const title = 'Employee Detail';
    const location = useLocation();

    const { id } = location.state;
    const [alert, setAlert] = useState({ type: '', message: '', open: false });

    const { data: employee, isLoading, refetch } = useEmployeeViewQuery(id);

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
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <span>Last Login: <strong>21 Jan 2024 14:55</strong></span>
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
                                        <h6>Attendance Feb 2024</h6>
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
                                        <h6>Leaves 2024</h6>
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
                                        <h6>Permits Feb 2024</h6>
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
                                        <h6>Overtime Feb 2024</h6>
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
                                <ContactInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {/* Documents */}
                            {isLoading ? (
                                <Skeleton height={271} className='mb-4' />
                            ) : (
                                <Documents employee={employee} alert={setAlert} />
                            )}

                            {/* Insurances */}
                            {isLoading ? (
                                <Skeleton height={259} className='mb-4' />
                            ) : (
                                <>
                                    <Insurances employee={employee} />
                                </>
                            )}

                            {/* Allowances */}
                            {isLoading ? (
                                <Skeleton height={325} className='mb-4' />
                            ) : (
                                <>
                                    <Allowances employee={employee} alert={setAlert} />
                                </>
                            )}

                            {/* Deductions */}
                            {isLoading ? (
                                <Skeleton height={239} />
                            ) : (
                                <>
                                    <Deductions employee={employee} alert={setAlert} />
                                </>
                            )}
                        </Col>

                        <Col md="9">
                            {isLoading ? (
                                <Skeleton height={193} className='mb-4' />
                            ) : (
                                <PersonalInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {isLoading ? (
                                <Skeleton height={284} className="mb-4" />
                            ) : (
                                <ProfessionalInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {isLoading ? (
                                <Skeleton height={196} className="mb-4" />
                            ) : (
                                <PayrollInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className='mb-4' />
                            ) : (
                                <StudyInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {isLoading ? (
                                <Skeleton height={240} className="mb-4" />
                            ) : (
                                <FamilyInformation employee={employee} refetch={refetch} alert={setAlert} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className="mb-4" />
                            ) : (
                                <JobHistoryInformation employee={employee} alert={setAlert} />
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>
        </React.Fragment>
    )
}

export default EmployeeView;

