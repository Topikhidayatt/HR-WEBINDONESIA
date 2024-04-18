
import { Card, CardBody, CardHeader } from 'reactstrap';

import { useEmployeeViewInsurancesQuery } from '../../active/employeeApi';

const Insurances = ({ employee }) => {
    const { data: insurances, isLoading: isLoadingInsurances } = useEmployeeViewInsurancesQuery(employee.employee_id);

    return (
        <>
            {!isLoadingInsurances && insurances.length > 0 && (
                <Card className='shadow border-top-warning'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                        <h6>Insurances</h6>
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
        </>
    );
}

export default Insurances