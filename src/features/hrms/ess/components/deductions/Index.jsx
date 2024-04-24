import { useEffect, useState } from 'react';

import { Card, CardBody, CardHeader } from 'reactstrap';

import ModalEdit from './ModalEdit';
import { formatNumber } from '../../../../../utils/Utils';
import { Icon } from '../../../../../components/Component';
import { useEmployeeUpdateMutation, useEmployeeViewDeductionsQuery } from '../../active/employeeApi';

const Deductions = ({ employee, alert, edit = true }) => {
    const [modalEdit, setModalEdit] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({});

    const { data: deductions, isLoading: isLoadingInsurances, refetch } = useEmployeeViewDeductionsQuery(employee.employee_id);

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    useEffect(() => {
        if (deductions) {
            handleResetForm();
        }
    }, [deductions]);

    const handleResetForm = () => {
        let dataForm = {};
        for (const deduction of deductions) {
            dataForm = {
                ...dataForm,
                [`value-${deduction.deduction_id}`]: deduction.employee_deduction_value ?? 0,
            }
        }
        setFormData(dataForm);
    }

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            const results = [];

            for (const deductionId of Object.keys(submitData.allowances)) {
                results.push({
                    deduction_id: deductionId,
                    value: submitData[`value-${deductionId}`],
                });
            }

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'deductions',
                body: { deductions: results },
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Deductions Information Has Been Updated',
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
            {!isLoadingInsurances && deductions.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Deductions</h6>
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
                        {deductions.map((item) => (
                            <div className='form-group' key={item.deduction_id}>
                                <div className='text-gray'>{item.deduction_name}</div>
                                <div className="text-black"><strong>{item.employee_deduction_value != null && item.employee_deduction_value != 0 ? `Rp. ${formatNumber(item.employee_deduction_value)}` : '-'}</strong></div>
                            </div>
                        ))}
                    </CardBody>
                </Card>
            )}

            <ModalEdit
                modal={modalEdit}
                formData={formData}
                setFormData={setFormData}
                isLoading={isLoadingData}
                closeModal={handleCloseModal}
                onSubmit={handleSubmit}
                employee={employee}
            />
        </>
    );
}

export default Deductions;