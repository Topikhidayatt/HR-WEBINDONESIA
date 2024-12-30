import React, { useEffect, useState } from 'react';

import moment from 'moment';
import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, UncontrolledAlert } from 'reactstrap';

import Head from "../../../../layout/head/Head";
import ModalReactivate from './ModalReactivate';
import Documents from '../components/documents/Index';
import Insurances from '../components/insurance/Index';
import Allowances from '../components/allowances/Index';
import Deductions from '../components/deductions/Index';
import Content from "../../../../layout/content/Content";
import PersonalInformation from '../components/personal/Index';
import StudyInformation from '../components/study/Index';
import FamilyInformation from '../components/family/Index';
import JobHistoryInformation from '../components/job/Index';
import PayrollInformation from '../components/payroll/Index';
import ContactInformation from '../components/contact/Index';
import ProfessionalInformation from '../components/professional/Index';
import { useEmployeeNonActiveViewQuery, useEmployeeReactiveMutation } from './employeeNonactiveApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';

import '../style.css';
import useAccess from '../../../../utils/access';

const EmployeeNonActiveView = () => {
    const title = 'Employee Non-Active Detail';
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = location.state;
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [modal, setModal] = useState(false);
    const [isLoadingReactivate, setIsLoadingReactivate] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date(),
    });

    const { data: employee, isLoading, refetch } = useEmployeeNonActiveViewQuery(id);
    const [reactiveEmployeeApi] = useEmployeeReactiveMutation();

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

    const handleReactivateSubmit = async (submitData) => {
        try {
            setIsLoadingReactivate(true);

            await reactiveEmployeeApi({
                id: employee.employee_id,
                body: {
                    date: moment(submitData.date).format('Y-MM-DD'),
                },
            }).unwrap();

            setAlert({
                open: true,
                message: 'Employee Has Been Reactivated',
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
            setIsLoadingReactivate(false);
            handleCloseModal();
        }
    }

    const handleCloseModal = () => {
        setModal(false);
        setFormData({
            date: new Date(),
        });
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
                        </BlockHeadContent>
                        <BlockHeadContent>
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
                                                onClick={() => setModal(true)}
                                            >
                                                Reactivate
                                            </Button>
                                        </span>
                                    </div>
                                </li>
                            )}
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && (
                        <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                            <Icon name="check-circle" />
                            {alert.message}
                        </UncontrolledAlert>
                    )}
                    {
                        !alert.open && (
                            <Alert className="alert-icon mt-4" alert-dismis color="info" fade={true}>
                                <Icon name="check-circle" />
                                Employee Is Non-Active After: <strong className="fw-bold">{moment(employee?.employee_end_contract, 'YYYY-MM-DD').format('DD MMMM Y')}</strong>
                            </Alert>
                        )
                    }
                </BlockHead>
                <Block>
                    <Row className="g-2">
                        <Col md="3">
                            {isLoading ? (
                                <Skeleton height={241} className='mb-4' />
                            ) : (
                                <ContactInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                            )}

                            {/* Documents */}
                            {isLoading ? (
                                <Skeleton height={271} className='mb-4' />
                            ) : (
                                <Documents employee={employee} alert={setAlert} edit={false} />
                            )}

                            {/* Insurances */}
                            {isLoading ? (
                                <Skeleton height={259} className='mb-4' />
                            ) : (
                                <>
                                    <Insurances employee={employee} edit={false} />
                                </>
                            )}

                            {/* Allowances */}
                            {isLoading ? (
                                <Skeleton height={325} className='mb-4' />
                            ) : (
                                <>
                                    <Allowances employee={employee} alert={setAlert} edit={false} />
                                </>
                            )}

                            {/* Deductions */}
                            {isLoading ? (
                                <Skeleton height={239} />
                            ) : (
                                <>
                                    <Deductions employee={employee} alert={setAlert} edit={false} />
                                </>
                            )}
                        </Col>

                        <Col md="9">
                            {isLoading ? (
                                <Skeleton height={193} className='mb-4' />
                            ) : (
                                <PersonalInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                            )}

                            {isLoading ? (
                                <Skeleton height={284} className="mb-4" />
                            ) : (
                                <ProfessionalInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                            )}

                            {isLoading ? (
                                <Skeleton height={196} className="mb-4" />
                            ) : (
                                <>
                                    {canAccess('employee_salary_view') && (
                                        <PayrollInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                                    )}
                                </>
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className='mb-4' />
                            ) : (
                                <StudyInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                            )}

                            {isLoading ? (
                                <Skeleton height={240} className="mb-4" />
                            ) : (
                                <FamilyInformation employee={employee} refetch={refetch} alert={setAlert} edit={false} />
                            )}

                            {isLoading ? (
                                <Skeleton height={123} className="mb-4" />
                            ) : (
                                <JobHistoryInformation employee={employee} alert={setAlert} edit={false} />
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>

            <ModalReactivate
                modal={modal}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleReactivateSubmit}
                isLoading={isLoadingReactivate}
                closeModal={handleCloseModal}
            />
        </React.Fragment>
    )
}

export default EmployeeNonActiveView;

