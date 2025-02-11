import { useState } from "react";

import { Card, CardBody, CardHeader } from "reactstrap";

import ModalEdit from './ModalEdit';
import { formatNumber } from "../../../../../utils/utils";
import { Col, Icon, Row } from "../../../../../components/Component";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";

function PayrollInformation({ employee, refetch, alert, edit = true }) {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);
    const [formData, setFormData] = useState({
        basic: employee.employee_basic_salary,
        ump: employee.employee_ump,
        bank: { label: employee.bank_name, value: employee.bank_id },
        accountName: employee.bank_account_name,
        accountNumber: employee.bank_account_number,
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            basic: employee.employee_basic_salary,
            ump: employee.employee_ump,
            bank: { label: employee.bank_name, value: employee.bank_id },
            accountName: employee.bank_account_name,
            accountNumber: employee.bank_account_number,
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'payroll',
                body: {
                    basic: submitData.basic,
                    ump: submitData.ump,
                    bank: submitData.bank.value,
                    accountName: submitData.accountName,
                    accountNumber: submitData.accountNumber
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Payroll Information Has Been Updated',
                type: 'success',
            })
        } catch (error) {
            alert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            await refetch();
            setIsLoadingData(false);
            handleCloseModal();
        }
    }

    return (
        <>
            <Card className='shadow border-top-warning'>
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Payroll Information</h6>
                    {edit && (
                        <a
                            href="#"
                            className='text-gray'
                            onClick={(e) => {
                                e.preventDefault();
                                handleResetForm();
                                setModalEdit(true);
                            }}>
                            Edit Info <Icon name="edit"></Icon>
                        </a>
                    )}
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

            <ModalEdit
                modal={modalEdit}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleSubmit}
            />
        </>
    );
}

export default PayrollInformation;