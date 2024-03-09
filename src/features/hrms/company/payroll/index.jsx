import React, { lazy, useState } from 'react';

import { Card, CardBody, CardTitle, Col, Row } from "reactstrap";

import Loadable from '../components/Loadable';
import { Block, BlockBetween, BlockHead, BlockTitle } from "../../../../components/Component";


const CompanyAllowanceList = Loadable(lazy(() => import('./allowance')));
const CompanyInsuranceList = Loadable(lazy(() => import('./insurance')));
const CompanyOvertime = Loadable(lazy(() => import('./overtime')));
const CompanyManagement = Loadable(lazy(() => import('./management')));
const CompanyTax = Loadable(lazy(() => import('./tax')));
const CompanyTHR = Loadable(lazy(() => import('./thr')));
const CompanyDeduction = Loadable(lazy(() => import('./deduction')));


export default function PayrollTab({ id }) {
    const [activeTab, setActiveTab] = useState('allowance');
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
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'allowance'}
                            color={activeTab == 'allowance' ? 'primary' : ''}
                            onClick={() => setActiveTab('allowance')}
                        >
                            <CardBody className='clickable' onClick={() => setActiveTab('allowance')}>
                                <CardTitle tag="p">Allowance</CardTitle>
                            </CardBody>
                        </Card>
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'insurance'}
                            color={activeTab == 'insurance' ? 'primary' : ''}
                            onClick={() => setActiveTab('insurance')}
                        >
                            <CardBody className='clickable'>
                                <CardTitle tag="p">Insurance</CardTitle>
                            </CardBody>
                        </Card>
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'deduction'}
                            color={activeTab == 'deduction' ? 'primary' : ''}
                            onClick={() => setActiveTab('deduction')}
                        >
                            <CardBody className='clickable'>
                                <CardTitle tag="p">Deduction</CardTitle>
                            </CardBody>
                        </Card>
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'overtime'}
                            color={activeTab == 'overtime' ? 'primary' : ''}
                            onClick={() => setActiveTab('overtime')}
                        >
                            <CardBody className='clickable' onClick={() => setActiveTab('overtime')}>
                                <CardTitle tag="p">Overtime</CardTitle>
                            </CardBody>
                        </Card>
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'thr'}
                            color={activeTab == 'thr' ? 'primary' : ''}
                            onClick={() => setActiveTab('thr')}
                        >
                            <CardBody className='clickable'>
                                <CardTitle tag="p">Tunjangan Hari Raya</CardTitle>
                            </CardBody>
                        </Card>
                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'management'}
                            color={activeTab == 'management' ? 'primary' : ''}
                            onClick={() => setActiveTab('management')}
                        >
                            <CardBody className='clickable'>
                                <CardTitle tag="p">Management</CardTitle>
                            </CardBody>
                        </Card>

                        <Card
                            className="card-bordered mb-1"
                            inverse={activeTab == 'tax-setting'}
                            color={activeTab == 'tax-setting' ? 'primary' : ''}
                            onClick={() => setActiveTab('tax-setting')}
                        >
                            <CardBody className='clickable'>
                                <CardTitle tag="p">Tax Setting</CardTitle>
                            </CardBody>
                        </Card>
                    </Col>
                    <Col lg="9">
                        {activeTab === 'allowance' && (
                            <CompanyAllowanceList id={id} />
                        )}
                        {activeTab === 'overtime' && (
                            <CompanyOvertime id={id} />
                        )}
                        {activeTab === 'insurance' && (
                            <CompanyInsuranceList id={id} />
                        )}
                        {activeTab === 'thr' && (
                            <CompanyTHR id={id} />
                        )}
                        {activeTab === 'management' && (
                            <CompanyManagement id={id} />
                        )}
                        {activeTab === 'deduction' && (
                            <CompanyDeduction id={id} />
                        )}
                        {activeTab === 'tax-setting' && (
                            <CompanyTax id={id} />
                        )}
                    </Col>
                </Row>
            </Block>
        </React.Fragment>
    )
}