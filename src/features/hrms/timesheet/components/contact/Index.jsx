import { useState } from "react";

import { Badge, Card, CardBody, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import ModalEdit from './ModalEdit';
import { isValidUrl } from "../../../../../utils/helpers";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";
import { Icon, UserAvatar } from "../../../../../components/Component";
import { findUpper, parseNullString } from "../../../../../utils/utils";

const ContactInformation = ({ employee, refetch, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);
    const [formData, setFormData] = useState({
        nip: employee?.employee_nip,
        name: employee.employee_name,
        address: employee.employee_address,
        addressKtp: employee.employee_address_ktp,
        phone: employee.employee_phone,
        email: employee.employee_email,
        image: employee.employee_image,
        password: '',
        confirmationPassword: '',
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            nip: employee.employee_nip,
            name: employee.employee_name,
            address: employee.employee_address,
            addressKtp: employee.employee_address_ktp,
            phone: employee.employee_phone,
            email: employee.employee_email,
            image: employee.employee_image,
            password: '',
            confirmationPassword: '',
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            const formData = new FormData();
            formData.append('name', submitData.name);
            formData.append('email', submitData.email ?? null);
            formData.append('address', submitData.address ?? null);
            formData.append('addressKtp', submitData.addressKtp ?? null);
            formData.append('phone', submitData.phone ?? null);

            if (!isValidUrl(submitData.image) && submitData.image != null) {
                formData.append('image', submitData.image);
            }

            if (submitData.password != '') {
                formData.append('password', submitData.password);
            }

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'contact',
                body: formData
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Information Has Been Updated',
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
                        {edit && (
                            <UncontrolledDropdown>
                                <DropdownToggle
                                    tag="a"
                                    className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                                >
                                    <Icon name="more-h"></Icon>
                                </DropdownToggle>
                                <DropdownMenu end>
                                    <ul className="link-list-opt no-bdr">
                                        <li>
                                            <DropdownItem
                                                tag="a"
                                                href="#edit"
                                                onClick={(ev) => {
                                                    ev.preventDefault();
                                                    handleResetForm();
                                                    setModalEdit(true);
                                                }}
                                            >
                                                <Icon name="edit"></Icon>
                                                <span>Edit</span>
                                            </DropdownItem>
                                        </li>
                                    </ul>
                                </DropdownMenu>
                            </UncontrolledDropdown>
                        )}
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

            <ModalEdit
                modal={modalEdit}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleSubmit}
            />
        </>
    )
}


export default ContactInformation;