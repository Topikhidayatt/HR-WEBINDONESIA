
import AbsenceDeduction from './absence-deduction';
import DeductionList from './deduction';
import AbsenceDeductionGroup from './absence-deduction-group';

const CompanyDeduction = ({ id }) => {
    return (<>
        <AbsenceDeduction id={id} />
        <DeductionList id={id} />
        <AbsenceDeductionGroup id={id} />
    </>);
}

export default CompanyDeduction;