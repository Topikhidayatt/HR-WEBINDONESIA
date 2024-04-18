
import { Card, CardBody, CardHeader } from "reactstrap";

import { formatNumber } from "../../../../../utils/Utils";
import { Col, Row } from "../../../../../components/Component";

function PayrollInformation({ employee }) {
    return (
        <>
            <Card className='shadow border-top-warning'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Payroll Information</h6>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Basic Salary</div>
                            <div className="text-black"><strong>Rp. {formatNumber(employee.employee_basic_salary)}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>UMP</div>
                            <div className="text-black"><strong>Rp. {formatNumber(employee.employee_ump)}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Overtime</div>
                            <div className="text-black"><strong>{employee.overtime_name}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Absence Deduction Value</div>
                            <div className="text-black"><strong>Rp. {formatNumber(employee.company_absence_deduction_value)}</strong></div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="4">
                            <div className='text-gray'>Bank Name</div>
                            <div className="text-black"><strong>{employee.bank_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="4">
                            <div className='text-gray'>Account Name</div>
                            <div className="text-black"><strong>{employee.bank_account_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="4">
                            <div className='text-gray'>Account Number</div>
                            <div className="text-black"><strong>{employee.bank_account_number ?? '-'}</strong></div>
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </>
    );
}

export default PayrollInformation;