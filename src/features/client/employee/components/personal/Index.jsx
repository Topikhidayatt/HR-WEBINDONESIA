import _ from 'lodash';
import moment from "moment";
import { Card, CardBody, CardHeader } from "reactstrap";

import { Col, Row } from "../../../../../components/Component";

const PersonalInformation = ({ employee }) => {

    return (
        <>
            <Card className='border shadow'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Personal Information</h6>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Full Name</div>
                            <div className="text-black"><strong>{employee.employee_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Gender</div>
                            <div className="text-black"><strong>{employee.employee_gender}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Birth Place & Date</div>
                            <div className="text-black"><strong>{employee.employee_birth_place}, {moment(employee.employee_birth_date, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Religion</div>
                            <div className="text-black"><strong>{employee.employee_religion}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Status</div>
                            <div className="text-black"><strong>{employee.status_name}</strong></div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>No KTP</div>
                            <div className="text-black"><strong>{employee.employee_ktp}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>No KK</div>
                            <div className="text-black"><strong>{employee.employee_no_kk}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>NPWP</div>
                            <div className="text-black"><strong>{employee.employee_npwp ?? '-'}</strong></div>
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </>
    );
}

export default PersonalInformation;