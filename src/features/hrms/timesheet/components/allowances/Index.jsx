import { useEffect, useState } from 'react';

import { Card, CardBody, CardHeader } from 'reactstrap';

import ModalEdit from './ModalEdit';
import { formatNumber } from '../../../../../utils/utils';
import { Icon } from '../../../../../components/Component';
import { useEmployeeUpdateMutation, useEmployeeViewAllowancesQuery } from '../../active/employeeApi';

const Allowances = ({ employee, alert, edit = true }) => {
    const [modalEdit, setModalEdit] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({});

    const { data: allowances, isLoading: isLoadingInsurances, refetch } = useEmployeeViewAllowancesQuery(employee.employee_id);

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    useEffect(() => {
        if (allowances) {
            handleResetForm();
        }
    }, [allowances]);

    const handleResetForm = () => {
        let dataForm = {};
        for (const allowance of allowances) {
            dataForm = {
                ...dataForm,
                [`value-${allowance.allowance_id}`]: allowance.employee_allowance_value ?? 0,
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

            for (const allowanceId of Object.keys(submitData.allowances)) {
                results.push({
                    allowance_id: allowanceId,
                    value: submitData[`value-${allowanceId}`],
                });
            }

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'allowances',
                body: { allowances: results },
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Allowances Information Has Been Updated',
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
            {!isLoadingInsurances && allowances.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Allowance</h6>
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
                        {allowances.map((item) => (
                            <div className='form-group' key={item.allowance_id}>
                                <div className='text-gray'>{item.allowance_name}</div>
                                <div className="text-black"><strong>{item.employee_allowance_value != null && item.employee_allowance_value != 0 ? `Rp. ${formatNumber(item.employee_allowance_value)}` : '-'}</strong></div>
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

export default Allowances