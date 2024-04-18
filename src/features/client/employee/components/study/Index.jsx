import { Card, CardBody, CardHeader } from "reactstrap";

import { Col, Row } from "../../../../../components/Component";

const StudyInformation = ({ employee }) => {
    return (
        <>
            <Card className='border shadow'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Study Information</h6>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="4">
                            <div className='text-gray'>Last Study</div>
                            <div className="text-black"><strong>{employee.employee_last_study ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>School/Univ. Name</div>
                            <div className="text-black"><strong>{employee.employee_last_study_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Faculty</div>
                            <div className="text-black"><strong>{employee.employee_last_faculty ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Last Graduation</div>
                            <div className="text-black"><strong>{employee.employee_last_graduation ?? '-'}</strong></div>
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </>
    );
}


export default StudyInformation;

