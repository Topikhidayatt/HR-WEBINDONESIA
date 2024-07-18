
import ManagementFeeCustom from "./custom"
import CompanyManagementDefault from "./default"

const CompanyManagementFee = ({ id }) => {
    return (
        <>
            <CompanyManagementDefault id={id} />
            <ManagementFeeCustom id={id} />
        </>
    )
}

export default CompanyManagementFee