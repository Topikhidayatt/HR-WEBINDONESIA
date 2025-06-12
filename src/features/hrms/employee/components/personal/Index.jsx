import { useState } from "react";

import _ from 'lodash';
import moment from "moment";
import { Badge, Card, CardBody, CardHeader } from "reactstrap";

import ModalEdit from "./ModalEdit";
import { Col, Icon, Row } from "../../../../../components/Component";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";

const PersonalInformation = ({ employee, alert, refetch, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);

    const [formData, setFormData] = useState({
        name: employee.employee_name,
        gender: { label: employee.employee_gender, value: employee.employee_gender },
        birthplace: employee.employee_birth_place,
        birthdate: new Date(employee.employee_birth_date) != 'Invalid Date' ? new Date(employee.employee_birth_date) : new Date(),
        religion: { label: _.capitalize(employee.employee_religion), value: employee.employee_religion },
        status: { label: employee.status_name, value: employee.status_id },
        ktp: employee.employee_ktp,
        kk: employee.employee_no_kk,
        npwp: employee.employee_npwp,
        case: employee.employee_case ? { label: employee.employee_case, value: employee.employee_case } : null,
        tracking: { label: _.capitalize(employee.employee_tracking == 1 ? 'Yes' : 'No'), value: employee.employee_tracking == 1 },
        manageable: { label: _.capitalize(employee.employee_task_manageable == 1 ? 'Yes' : 'No'), value: employee.employee_task_manageable == 1 }
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            name: employee.employee_name,
            gender: { label: employee.employee_gender, value: employee.employee_gender },
            birthplace: employee.employee_birth_place,
            birthdate: new Date(employee.employee_birth_date),
            religion: { label: _.capitalize(employee.employee_religion), value: employee.employee_religion },
            status: { label: employee.status_name, value: employee.status_id },
            ktp: employee.employee_ktp,
            kk: employee.employee_no_kk,
            npwp: employee.employee_npwp,
            case: employee.employee_case ? { label: employee.employee_case, value: employee.employee_case } : null,
            tracking: { label: _.capitalize(employee.employee_tracking == 1 ? 'Yes' : 'No'), value: employee.employee_tracking == 1 },
            manageable: { label: _.capitalize(employee.employee_task_manageable == 1 ? 'Yes' : 'No'), value: employee.employee_task_manageable == 1 }
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'personal',
                body: {
                    name: submitData.name,
                    gender: submitData.gender.value,
                    birthplace: submitData.birthplace,
                    birthdate: moment(submitData.birthdate).format('YYYY-MM-DD'),
                    religion: submitData.religion.value,
                    status: submitData.status.value,
                    ktp: submitData.ktp,
                    kk: submitData.kk,
                    npwp: submitData.npwp,
                    case: submitData?.case?.value || null,
                    tracking: submitData.tracking.value,
                    manageable: submitData.manageable.value
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Personal Information Has Been Updated',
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
                <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                    <h6>Personal Information</h6>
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
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Full Name</div>
                            <div className="text-black"><strong>{employee.employee_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Gender</div>
                            <div className="text-black"><strong>{employee.employee_gender}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Birth Place & Date</div>
                            <div className="text-black"><strong>{employee.employee_birth_place}, {moment(employee.employee_birth_date, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Religion</div>
                            <div className="text-black"><strong>{employee.employee_religion}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Status</div>
                            <div className="text-black"><strong>{employee.status_name}</strong></div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="2">
                            <div className='text-gray'>No KTP</div>
                            <div className="text-black"><strong>{employee.employee_ktp}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>No KK</div>
                            <div className="text-black"><strong>{employee.employee_no_kk}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>NPWP</div>
                            <div className="text-black"><strong>{employee.employee_npwp ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Tracking</div>
                            <div className="text-black"><strong>{employee.employee_tracking == 1 ? 'Yes' : 'No'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Case</div>
                            <div className="text-black">{employee.employee_case ? (<Badge color="danger">{employee.employee_case}</Badge>) : '-'}</div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Manage Task</div>
                            <div className="text-black">{employee.employee_task_manageable == 1 ? "Yes" : "No"}</div>
                        </Col>
                    </Row>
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
    );
}

export default PersonalInformation;