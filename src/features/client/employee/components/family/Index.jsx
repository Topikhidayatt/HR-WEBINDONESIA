import { Card, CardBody, CardHeader } from "reactstrap";

import { Col, Row } from "../../../../../components/Component";

const FamilyInformation = ({ employee }) => {
    return (
        <>
            <Card className='border shadow'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Family Information</h6>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Father Name</div>
                            <div className="text-black"><strong>{employee.employee_ayah ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Mother Name</div>
                            <div className="text-black"><strong>{employee.employee_ibu ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Wife Name</div>
                            <div className="text-black">
                                <strong>{employee.employee_mate_name ?? '-'}</strong>
                                <div><small>{employee.employee_mate_nik ?? ''}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>1st Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_1 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_1}</small></div>
                            </div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>2nd Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_2 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_2}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>3rd Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_3 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_3}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>4th Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_4 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_4}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>5th Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_5 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_5}</small></div>
                            </div>
                        </Col>
                    </Row>
                </CardBody>
            </Card>

        </>
    );
}

export default FamilyInformation;