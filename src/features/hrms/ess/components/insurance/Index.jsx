import { useEffect, useState } from 'react';

import { Card, CardBody, CardHeader } from 'reactstrap';

import ModalEdit from './ModalEdit';
import { Icon } from '../../../../../components/Component';
import { useEmployeeUpdateMutation, useEmployeeViewInsurancesQuery } from '../../active/employeeApi';

const Insurances = ({ employee, alert, edit = true }) => {
    const [modalEdit, setModalEdit] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({});

    const { data: insurances, isLoading: isLoadingInsurances, refetch } = useEmployeeViewInsurancesQuery(employee.employee_id);

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    useEffect(() => {
        if (insurances) {
            handleResetForm();
        }
    }, [insurances]);

    const handleResetForm = () => {
        let dataForm = {};
        for (const insurance of insurances) {
            dataForm = {
                ...dataForm,
                [`no-${insurance.insurance_id}`]: insurance.employee_insurance_number ?? '',
                [`status-${insurance.insurance_id}`]: insurance.employee_insurance_active == 0 ? { label: 'Non-Active', value: 0 } : { label: 'Active', value: 1 },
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

            for (const insuranceId of Object.keys(submitData.insurances)) {
                results.push({
                    insurance_id: insuranceId,
                    number: submitData[`no-${insuranceId}`],
                    status: submitData[`status-${insuranceId}`].value,
                });
            }

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'insurances',
                body: { insurances: results },
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Insurances Information Has Been Updated',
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
            {!isLoadingInsurances && insurances.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Insurances</h6>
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
                        {insurances.map((item) => (
                            <div className='form-group' key={item.insurance_id}>
                                <div className='text-gray'>{item.insurance_name}</div>
                                <div className="text-black"><strong>{item.employee_insurance_number ?? '-'}</strong> {item.employee_insurance_number == null ? '' : `(${item.employee_insurance_active == 1 ? 'Active' : 'Non-Active'})`} </div>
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

export default Insurances