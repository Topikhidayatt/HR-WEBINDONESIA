import { Card, CardBody, CardHeader } from 'reactstrap';

import { formatNumber } from '../../../../../utils/utils';
import { useEmployeeViewAllowancesQuery } from '../../active/employeeApi';

const Allowances = ({ employee }) => {

    const { data: allowances, isLoading: isLoadingInsurances } = useEmployeeViewAllowancesQuery(employee.employee_id);

    return (
        <>
            {!isLoadingInsurances && allowances.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Allowance</h6>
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
        </>
    );
}

export default Allowances