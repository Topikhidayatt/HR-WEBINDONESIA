import { Card, CardBody, CardHeader } from 'reactstrap';

import { formatNumber } from '../../../../../utils/utils';
import { useEmployeeViewDeductionsQuery } from '../../active/employeeApi';

const Deductions = ({ employee }) => {

    const { data: deductions, isLoading: isLoadingInsurances } = useEmployeeViewDeductionsQuery(employee.employee_id);


    return (
        <>
            {!isLoadingInsurances && deductions.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Deductions</h6>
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
        </>
    );
}

export default Deductions;