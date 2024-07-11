import { useState } from "react";

import moment from "moment";
import { Card, CardBody, CardHeader } from "reactstrap";

import ModalEdit from './ModalEdit';
import { Col, Icon, Row } from "../../../../../components/Component";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";

const StudyInformation = ({ employee, refetch, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);
    const [formData, setFormData] = useState({
        lastStudy: { label: employee.employee_last_study, value: employee.employee_last_study },
        schoolName: employee.employee_last_study_name,
        faculty: employee.employee_last_faculty,
        graduation: new Date(employee.employee_last_graduation),
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            lastStudy: employee.employee_last_study ? { label: employee.employee_last_study, value: employee.employee_last_study } : null,
            schoolName: employee.employee_last_study_name,
            faculty: employee.employee_last_faculty,
            graduation: employee.employee_last_graduation ? new Date(employee.employee_last_graduation) : new Date(),
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'study',
                body: {
                    lastStudy: submitData.lastStudy.value,
                    schoolName: submitData.schoolName,
                    faculty: submitData.faculty,
                    graduation: moment(submitData.graduation).year(),
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Study Information Has Been Updated',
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
                    <h6>Study Information</h6>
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
                        <Col md="4">
                            <div className='text-gray'>Last Study</div>
                            <div className="text-black"><strong>{employee.employee_last_study ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>School/Univ. Name</div>
                            <div className="text-black"><strong>{employee.employee_last_study_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Faculty</div>
                            <div className="text-black"><strong>{employee.employee_last_faculty ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Last Graduation</div>
                            <div className="text-black"><strong>{employee.employee_last_graduation ?? '-'}</strong></div>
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


export default StudyInformation;

