import moment from "moment";
import { Badge, Card, CardBody, CardHeader } from "reactstrap";

import { Col, Row } from "../../../../../components/Component";

const ProfessionalInformation = ({ employee }) => {
    return (
        <>
            <Card className='border shadow'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Professional Information</h6>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Company</div>
                            <div className="text-black"><strong>{employee.company_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Group</div>
                            <div className="text-black"><strong>{employee.company_group_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Branch</div>
                            <div className="text-black"><strong>{employee.branch_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Sub Branch</div>
                            <div className="text-black"><strong>{employee.subbranch_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Attendance Method</div>
                            <div className="text-black"><strong>{employee.employee_attendance == 0 ? 'By Location' : 'Open Location'}</strong></div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>
                                <span>Position</span>
                            </div>
                            <div className="text-black"><strong>{employee.position_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Join Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Start Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_start_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>End Contract</div>
                            <div className="text-black"><strong>{moment(employee.employee_end_contract, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        {/* TODO */}
                        <Col md="2">
                            <div className='text-gray'>Active Contract</div>
                            <div className="text-black">-</div>
                            {/* <div className="text-black"><a href="" className="btn btn-xs btn-primary">View Contract</a></div> */}
                        </Col>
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