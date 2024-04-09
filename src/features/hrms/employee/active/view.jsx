import React, { useEffect, useState } from 'react';

import Skeleton from "react-loading-skeleton";
import { useLocation } from 'react-router-dom';
import { Card, CardBody, CardHeader, UncontrolledAlert } from 'reactstrap';

import Head from "../../../../layout/head/Head";
import { formatNumber } from "../../../../utils/Utils";
import Content from "../../../../layout/content/Content";
import PersonalInformation from '../components/personal';
import ProfessionalInformation from '../components/professional/Index';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "../../../../components/Component";
import { useEmployeeViewAllowancesQuery, useEmployeeViewDeductionsQuery, useEmployeeViewInsurancesQuery, useEmployeeViewQuery } from './employeeApi';

import 'react-loading-skeleton/dist/skeleton.css';

import StudyInformation from '../components/study/Index';
import '../style.css';
import FamilyInformation from '../components/family/Index';
import PayrollInformation from '../components/payroll/Index';
import ContactInformation from '../components/contact/Index';

const EmployeeView = () => {
    const title = 'Employee Detail';
    const location = useLocation();

    const { id } = location.state;
    const [alert, setAlert] = useState({ type: '', message: '', open: false });

    const { data: employee, isLoading, refetch } = useEmployeeViewQuery(id);
    const { data: insurances, isLoading: isLoadingInsurances } = useEmployeeViewInsurancesQuery(id);
    const { data: allowances, isLoading: isLoadingAllowances } = useEmployeeViewAllowancesQuery(id);
    const { data: deductions, isLoading: isLoadingDeductions } = useEmployeeViewDeductionsQuery(id);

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
                                <Card className='border shadow bg-grad-1 text-white'>
                                    <CardHeader className='bg-transparent d-flex justify-between'>
                                        <h6>Documents</h6>
                                        <a href="#" className='text-white'>Edit <Icon name="edit"></Icon></a>
                                    </CardHeader>
                                    <CardBody>
                                        <ul className="mb-0 pb-0">
                                            <li className="d-flex justify-between align-center pb-1">
                                                <span>Dokumen Permohonan Candidate</span>
                                                <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                            </li>
                                            <li className="d-flex justify-between align-center pb-1">
                                                <span>Dokumen Psikotes Candidate</span>
                                                <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                            </li>
                                            <li className="d-flex justify-between align-center pb-1">
                                                <span>Ijazah</span>
                                                <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                            </li>
                                            <li className="d-flex justify-between align-center pb-1">
                                                <span>Panduan</span>
                                                <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                            </li>
                                            <li className="d-flex justify-between align-center pb-1">
                                                <span>Nota</span>
                                                <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                            </li>
                                        </ul>
                                    </CardBody>
                                </Card>
                            )}

                            {/* Insurances */}
                            {isLoadingInsurances ? (
                                <Skeleton height={259} className='mb-4' />
                            ) : (
                                <Card className='shadow border-top-warning'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                        <h6>Insurances</h6>
                                        <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                    </CardHeader>
                                    <CardBody>
                                        {insurances.map((item) => (
                                            <div className='form-group' key={item.insurance_id}>
                                                <div className='text-gray'>{item.insurance_name}</div>
                                                <div className="text-black"><strong>{item.employee_insurance_number ?? '-'}</strong> {item.employee_insurance_number == null ? '' : item.employee_insurance_active == 1 ? 'Active' : 'Inactive'} </div>
                                            </div>
                                        ))}
                                    </CardBody>
                                </Card>
                            )}

                            {/* Allowances */}
                            {isLoadingAllowances ? (
                                <Skeleton height={325} className='mb-4' />
                            ) : (
                                <Card className='shadow border-top-warning'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                        <h6>Allowance</h6>
                                        <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                    </CardHeader>
                                    <CardBody>
                                        {allowances.map((item) => (
                                            <div className='form-group' key={item.allowance_id}>
                                                <div className='text-gray'>{item.allowance_name}</div>
                                                <div className="text-black"><strong>{item.employee_allowance_value != null && item.employee_allowance_value != 0 ? `Rp. ${formatNumber(item.employee_allowance_value)}` : '-'}</strong></div>
                                            </div>
                                        ))}
                                    </CardBody>
                                </Card>
                            )}

                            {/* Deductions */}
                            {isLoadingDeductions ? (
                                <Skeleton height={239} />
                            ) : (
                                <Card className='shadow border-top-warning'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                        <h6>Deductions</h6>
                                        <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                    </CardHeader>
                                    <CardBody>
                                        {deductions.map((item) => (
                                            <div className='form-group' key={item.deduction_id}>
                                                <div className='text-gray'>{item.deduction_name}</div>
                                                {item.employee_deduction_start ? (
                                                    <>
                                                        <div className="text-black"><span>23 Feb 2022 - 22 Mar 2023</span></div>
                                                        <div classname="text-black"><strong>Rp. 100.000</strong></div>
                                                    </>
                                                ) : '-'}
                                            </div>
                                        ))}
                                    </CardBody>
                                </Card>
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
                                <Card className='border shadow'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                        <h6>Job History</h6>
                                        <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                    </CardHeader>
                                    <CardBody>
                                        <Row>
                                            <Col md="3">
                                                <div className='text-gray'>Company</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Position</div>
                                            </Col>
                                            <Col md="3">
                                                <div className='text-gray'>Job Desc</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>Start Date</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-gray'>End Date</div>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col md="3">
                                                <div className='text-black'>PT ABC</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-black'>Web Programmer</div>
                                            </Col>
                                            <Col md="3">
                                                <div className='text-black'>Web Development</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-black'>20 Feb 2023</div>
                                            </Col>
                                            <Col md="2">
                                                <div className='text-black'>01 Jan 2024</div>
                                            </Col>
                                        </Row>
                                    </CardBody>
                                </Card>
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>
        </React.Fragment>
    )
}

export default EmployeeView;

