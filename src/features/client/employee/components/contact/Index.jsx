import { Badge, Card, CardBody } from "reactstrap";

import { Icon, UserAvatar } from "../../../../../components/Component";
import { findUpper, parseNullString } from "../../../../../utils/Utils";

const ContactInformation = ({ employee }) => {
    return (
        <>
            <Card className='border shadow'>
                <CardBody>
                    <div className="project-head d-flex justify-between align-item-start">
                        <div className="project-title">
                            <UserAvatar
                                className="sq md"
                                theme="primary"
                                text={findUpper(employee.employee_name)}
                                image={employee.employee_image}
                            />
                            <div className="project-info">
                                <h6 className="title">{employee.employee_name}</h6>
                                <span className="sub-text">NIP: {employee.employee_nip}</span>
                                <div>
                                    <Badge className="badge-dim me-1" color="primary">
                                        <span>{employee.position_name}</span>
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                        <ul className="mb-0 pb-0">
                            <li className="d-flex border-bottom pb-1">
                                <span className="me-1"><Icon name="mobile"></Icon></span>
                                <span>{parseNullString(employee.employee_phone) ?? '-'}</span>
                            </li>
                            <li className="d-flex border-bottom py-1">
                                <span className="me-1"><Icon name="mail"></Icon></span>
                                <span>{parseNullString(employee.employee_email) ?? '-'}</span>
                            </li>
                            <li className="d-flex py-1">
                                <span className="me-1"><Icon name="map-pin"></Icon></span>
                                <span>{parseNullString(employee.employee_address) ?? '-'}</span>
                            </li>
                        </ul>
                    </div>
                </CardBody>
            </Card>
        </>
    )
}


export default ContactInformation;