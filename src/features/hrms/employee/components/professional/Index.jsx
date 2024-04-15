import { useState } from "react";

import moment from "moment";
import { Badge, Card, CardBody, CardHeader } from "reactstrap";

import { Col, Icon, Row } from "../../../../../components/Component";
import { useEmployeeUpdateMutation } from "../../active/employeeApi";
import ModalEdit from "./ModalEdit";

const ProfessionalInformation = ({ employee, refetch, alert, edit = true }) => {
    const [modalEdit, setModalEdit] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        company: employee.company_name,
        branch: { label: employee.branch_name, value: employee.branch_id },
        subbranch: { label: employee.subbranch_name, value: employee.subbranch_id },
        position: { label: employee.position_name, value: employee.position_id },
        join: new Date(employee.employee_join),
        start: new Date(employee.employee_start_join),
        end: new Date(employee.employee_end_contract),
        attendance: { label: employee.employee_attendance == 0 ? 'By Location' : 'Open Location', value: employee.employee_attendance },
    });

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            company: employee.company_name,
            group: { label: employee.company_group_name, value: employee.company_group_id },
            branch: employee.branch_id ? { label: employee.branch_name, value: employee.branch_id } : '',
            subbranch: employee.subbranch_id ? { label: employee.subbranch_name, value: employee.subbranch_id } : '',
            position: { label: employee.position_name, value: employee.position_id },
            join: new Date(employee.employee_join),
            start: new Date(employee.employee_start_join),
            end: new Date(employee.employee_end_contract),
            attendance: { label: employee.employee_attendance == 0 ? 'By Location' : 'Open Location', value: employee.employee_attendance },
        });
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'professional',
                body: {
                    group: submitData.group.value,
                    branch: submitData.branch.value,
                    subbranch: submitData.subbranch.value,
                    position: submitData.position.value,
                    attendance: submitData.attendance.value,
                    join: moment(submitData.join).format('Y-MM-DD'),
                    start: moment(submitData.start).format('Y-MM-DD'),
                    end: moment(submitData.end).format('Y-MM-DD'),
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Professional Information Has Been Updated',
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
                    <h6>Professional Information</h6>
                    <div className=''>
                        {edit && (
                            <>
                                <a
                                    href="#"
                                    className='text-gray me-2'
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleResetForm();
                                        setModalEdit(true);
                                    }}>
                                    Edit Info <Icon name="edit"></Icon>
                                </a>
                                <span className="text-gray">|</span>
                            </>
                        )}
                        <a href="#" className='text-gray me-0 ms-2'>Manage Contract <Icon name="files"></Icon></a>
                    </div>
                </CardHeader>
                <CardBody>
                    <Row>
                        <Col md="3">
                            <div className='text-gray'>Company</div>
                            <div className="text-black"><strong>{employee.company_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Group</div>
                            <div className="text-black"><strong>{employee.company_group_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Branch</div>
                            <div className="text-black"><strong>{employee.branch_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Sub Branch</div>
                            <div className="text-black"><strong>{employee.subbranch_name ?? '-'}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Attendance Method</div>
                            <div className="text-black"><strong>{employee.employee_attendance == 0 ? 'By Location' : 'Open Location'}</strong></div>
                        </Col>

                    </Row>
                    <Row className="mt-4">
                        <Col md="3">
                            <div className='text-gray'>
                                <span>Position</span>
                            </div>
                            <div className="text-black"><strong>{employee.position_name}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Join Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>Start Date</div>
                            <div className="text-black"><strong>{moment(employee.employee_start_join, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        <Col md="2">
                            <div className='text-gray'>End Contract</div>
                            <div className="text-black"><strong>{moment(employee.employee_end_contract, 'YYYY-MM-DD').format('DD MMMM Y')}</strong></div>
                        </Col>
                        {/* TODO */}
                        <Col md="2">
                            <div className='text-gray'>Active Contract</div>
                            <div className="text-black">-</div>
                            {/* <div className="text-black"><a href="" className="btn btn-xs btn-primary">View Contract</a></div> */}
                        </Col>
                    </Row>
                    {employee.employee_assets.length > 0 && (
                        <div className="mt-4 border-top pt-3">
                            <h6>Assets</h6>
                            <div>
                                {employee.employee_assets.map((item) => (
                                    <Badge className="me-1 bg-light" key={item.asset_id}>{item.asset_name}</Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </CardBody>
            </Card>

            <ModalEdit
                modal={modalEdit}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleSubmit}
                company={employee.company_id}
            />
        </>
    );
}

export default ProfessionalInformation;