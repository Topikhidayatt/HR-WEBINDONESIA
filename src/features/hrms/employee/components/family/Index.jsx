import { useState } from "react";

import moment from "moment";
import { Card, CardBody, CardHeader } from "reactstrap";

import ModalEdit from './ModalEdit';
import { Col, Icon, Row } from "../../../../../components/Component";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";

const FamilyInformation = ({ employee, refetch, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);
    const [formData, setFormData] = useState({
        father: employee.employee_ayah,
        mother: employee.employee_ibu,
        wife: employee.employee_mate_name,
        nikWife: employee.employee_mate_nik,
        nameChild1: employee.employee_child_name_1,
        nikChild1: employee.employee_child_nik_1,
        birthDateChild1: employee.employee_child_birth_date_1 ? new Date(employee.employee_child_birth_date_1) : null,
        nameChild2: employee.employee_child_name_2,
        nikChild2: employee.employee_child_nik_2,
        birthDateChild2: employee.employee_child_birth_date_2 ? new Date(employee.employee_child_birth_date_2) : null,
        nameChild3: employee.employee_child_name_3,
        nikChild3: employee.employee_child_nik_3,
        birthDateChild3: employee.employee_child_birth_date_3 ? new Date(employee.employee_child_birth_date_3) : null,
        nameChild4: employee.employee_child_name_4,
        nikChild4: employee.employee_child_nik_4,
        birthDateChild4: employee.employee_child_birth_date_4 ? new Date(employee.employee_child_birth_date_4) : null,
        nameChild5: employee.employee_child_name_5,
        nikChild5: employee.employee_child_nik_5,
        birthDateChild5: employee.employee_child_birth_date_5 ? new Date(employee.employee_child_birth_date_5) : null,
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            father: employee.employee_ayah,
            mother: employee.employee_ibu,
            wife: employee.employee_mate_name,
            nikWife: employee.employee_mate_nik,
            nameChild1: employee.employee_child_name_1,
            nikChild1: employee.employee_child_nik_1,
            birthDateChild1: employee.employee_child_birth_date_1 ? new Date(employee.employee_child_birth_date_1) : null,
            nameChild2: employee.employee_child_name_2,
            nikChild2: employee.employee_child_nik_2,
            birthDateChild2: employee.employee_child_birth_date_2 ? new Date(employee.employee_child_birth_date_2) : null,
            nameChild3: employee.employee_child_name_3,
            nikChild3: employee.employee_child_nik_3,
            birthDateChild3: employee.employee_child_birth_date_3 ? new Date(employee.employee_child_birth_date_3) : null,
            nameChild4: employee.employee_child_name_4,
            nikChild4: employee.employee_child_nik_4,
            birthDateChild4: employee.employee_child_birth_date_4 ? new Date(employee.employee_child_birth_date_4) : null,
            nameChild5: employee.employee_child_name_5,
            nikChild5: employee.employee_child_nik_5,
            birthDateChild5: employee.employee_child_birth_date_5 ? new Date(employee.employee_child_birth_date_5) : null,
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            const body = {
                father: submitData.father,
                mother: submitData.mother,
                wife: submitData.wife,
                nikWife: submitData.nikWife,
                nameChild1: null,
                nikChild1: null,
                birthDateChild1: null,
                nameChild2: null,
                nikChild2: null,
                birthDateChild2: null,
                nameChild3: null,
                nikChild3: null,
                birthDateChild3: null,
                nameChild4: null,
                nikChild4: null,
                birthDateChild4: null,
                nameChild5: null,
                nikChild5: null,
                birthDateChild5: null,
            }

            if (submitData.nameChild1) {
                body.nameChild1 = submitData.nameChild1;
                body.nikChild1 = submitData.nikChild1;
                body.birthDateChild1 = submitData.birthDateChild1 ? moment(submitData.birthDateChild1).format('YYYY-MM-DD') : null;
            }

            if (submitData.nameChild2) {
                body.nameChild2 = submitData.nameChild2;
                body.nikChild2 = submitData.nikChild2;
                body.birthDateChild2 = submitData.birthDateChild2 ? moment(submitData.birthDateChild2).format('YYYY-MM-DD') : null;
            }

            if (submitData.nameChild3) {
                body.nameChild3 = submitData.nameChild3;
                body.nikChild3 = submitData.nikChild3;
                body.birthDateChild3 = submitData.birthDateChild3 ? moment(submitData.birthDateChild3).format('YYYY-MM-DD') : null;
            }

            if (submitData.nameChild4) {
                body.nameChild4 = submitData.nameChild4;
                body.nikChild4 = submitData.nikChild4;
                body.birthDateChild4 = submitData.birthDateChild4 ? moment(submitData.birthDateChild4).format('YYYY-MM-DD') : null;
            }

            if (submitData.nameChild5) {
                body.nameChild5 = submitData.nameChild5;
                body.nikChild5 = submitData.nikChild5;
                body.birthDateChild5 = submitData.birthDateChild5 ? moment(submitData.birthDateChild5).format('YYYY-MM-DD') : null;
            }

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'family',
                body,
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Family Information Has Been Updated',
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
                    <h6>Family Information</h6>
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
                            <div className='text-gray'>Father Name</div>
                            <div className="text-black"><strong>{employee.employee_ayah ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Mother Name</div>
                            <div className="text-black"><strong>{employee.employee_ibu ?? '-'}</strong></div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>Wife Name</div>
                            <div className="text-black">
                                <strong>{employee.employee_mate_name ?? '-'}</strong>
                                <div><small>{employee.employee_mate_nik ?? ''}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>1st Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_1 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_1}</small></div>
                            </div>
                        </Col>
                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>2nd Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_2 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_2}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>3rd Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_3 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_3}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>4th Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_4 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_4}</small></div>
                            </div>
                        </Col>
                        <Col md="3">
                            <div className='text-gray'>5th Child</div>
                            <div className="text-black">
                                <strong>{employee.employee_child_name_5 ?? '-'}</strong>
                                <div><small>{employee.employee_child_nik_5}</small></div>
                            </div>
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

export default FamilyInformation;