import { useState } from "react";

import moment from "moment";
import { Badge, Card, CardBody, CardHeader } from "reactstrap";

import { Col, Icon, Row } from "../../../../../components/Component";

const ProfessionalInformation = ({ employee, refetch, alert }) => {
    const [modalEdit, setModalEdit] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        branch: { label: employee.branch_name, value: employee.branch_id },
        subbranch: { label: employee.subbranch_name, value: employee.subbranch_id },
        position: { label: employee.position_name, value: employee.position_id },
        join: new Date(employee.employee_join),
        start: new Date(employee.employee_start_join),
        end: new Date(employee.employee_end_contract),
    });

    return (
        <>
            <Card className='border shadow'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Professional Information</h6>
                    <div className=''>
                        <a href="#" className='text-gray me-2'>Edit Info <Icon name="edit"></Icon></a>
                        <span className="text-gray">|</span>
                        <a href="#" className='text-gray me-0 ms-2'>Manage Contract <Icon name="files"></Icon></a>
                    </div>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="4">
                            <div className='text-gray'>Company</div>
                            <div className="text-black"><strong>{employee.company_name}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Branch</div>
                            <div className="text-black"><strong>{employee.branch_name}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Sub Branch</div>
                            <div className="text-black"><strong>{employee.subbranch_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>
                                <span>Position</span>
                            </div>
                            <div className="text-black"><strong>{employee.position_name}</strong></div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>Join Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Start Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_start_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>End Contract</div>
                            <div className="text-black"><strong>{moment(employee.employee_end_contract, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        {/* TODO */}
                        {/* <Col md="3">
                        <div className='text-gray'>Active Contract</div>
                        <div className="text-black"><a href="" className="btn btn-xs btn-primary">View Contract</a></div>
                    </Col> */}
                    </Row>
                    {employee.employee_assets.length > 0 && (
                        <div className="mt-4 border-top pt-3">
                            <h6>Assets</h6>
                            <div>
                                {employee.employee_assets.map((item) => (
                                    <Badge className="me-1 bg-light" key={item.asset_id}>{item.asset_name}</Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </CardBody>
            </Card>
        </>
    );
}

export default ProfessionalInformation;