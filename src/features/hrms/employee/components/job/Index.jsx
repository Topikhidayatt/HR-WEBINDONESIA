import { useState } from "react";

import moment from "moment";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from 'reactstrap';
import Swal from "sweetalert2";

import ModalAdd from './ModalAdd';
import ModalEdit from './ModalEdit';
import { Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../../components/Component";
import { useJobHistoryCreateMutation, useJobHistoryDeleteMutation, useJobHistoryListQuery, useJobHistoryUpdateMutation } from "./jobHistoryApi";

const JobHistoryInformation = ({ employee, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState({ add: false, edit: false });
    const [formData, setFormData] = useState({
        company: '',
        position: '',
        description: '',
        start: new Date(),
        end: new Date(),
    });

    const { data: jobs, isFetching, refetch } = useJobHistoryListQuery(employee.employee_id);
    const [createJobHistoryApi] = useJobHistoryCreateMutation();
    const [deleteJobHistoryApi] = useJobHistoryDeleteMutation();
    const [updateJobHistoryApi] = useJobHistoryUpdateMutation();


    const handleCloseModal = () => {
        setModal({ add: false, edit: false });
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            company: '',
            position: '',
            description: '',
            start: new Date(),
            end: new Date(),
        });
    }

    const handleEditClick = (row) => {
        setFormData({
            id: row.employee_job_id,
            company: row.employee_job_company,
            position: row.employee_job_position,
            description: row.employee_job_description,
            start: row.employee_job_start ? new Date(row.employee_job_start) : '',
            end: row.employee_job_end ? new Date(row.employee_job_end) : '',
        });
        setModal({ add: false, edit: true });
    }

    const handleCreateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createJobHistoryApi({
                id: employee.employee_id,
                body: {
                    company: submitData.company,
                    position: submitData.position,
                    start: moment(submitData.start).format('Y-MM-DD'),
                    end: moment(submitData.end).format('Y-MM-DD'),
                    description: submitData.description,
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Job History Has Been Created',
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

    const handleEditSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateJobHistoryApi({
                id: formData.id,
                body: {
                    company: submitData.company,
                    position: submitData.position,
                    start: moment(submitData.start).format('Y-MM-DD'),
                    end: moment(submitData.end).format('Y-MM-DD'),
                    description: submitData.description,
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Job History Has Been Updated',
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

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Employee Job History?',
            text: 'Are you sure want to delete this Job History?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteJobHistoryApi(id).unwrap();
                    alert({
                        open: true,
                        message: 'Employee Job History has been deleted',
                        type: 'success',
                    });
                } catch (error) {
                    alert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetch();
                }
            }
        });
    }

    return (
        <>
            <DataTable className="card-stretch">
                <div className="card-inner">
                    <div className="card-title-group">
                        <div className="card-title">
                            <h6 className='my-0'>Job History</h6>
                        </div>
                        <div className="card-tools me-n1">
                            {edit && (
                                <ul className="nk-block-tools ">
                                    <li>
                                        <Button onClick={() => setModal({ add: true })} color="primary">Add</Button>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
                <DataTableBody compact>
                    <DataTableHead className="nk-tb-item nk-tb-head">
                        <DataTableRow>
                            <span className="sub-text">Company</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Position</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Description</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Start</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">End</span>
                        </DataTableRow>
                        {edit && (
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        )}
                    </DataTableHead>
                    {!isFetching && jobs?.map((item) => (
                        <DataTableItem key={item.employee_job_id}>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_company}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_position}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className="tb-lead">{item.employee_job_description && item.employee_job_description.length > 40 ? `${item.employee_job_description.substring(0, 40)}...` : (item.employee_job_description ?? '-')}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_start ? moment(item.employee_job_start, 'Y-MM-DD').format('DD MMMM Y') : '-'}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_end ? moment(item.employee_job_end, 'Y-MM-DD').format('DD MMMM Y') : '-'}</span>
                            </DataTableRow>
                            {edit && (
                                <DataTableRow className="text-end">
                                    <UncontrolledDropdown>
                                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                            <Icon name="more-h"></Icon>
                                        </DropdownToggle>
                                        <DropdownMenu end>
                                            <ul className="link-list-opt no-bdr">
                                                <li onClick={() => handleEditClick(item)}>
                                                    <DropdownItem
                                                        tag="a"
                                                        href="#dropdownitem"
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                        }}
                                                    >
                                                        <Icon name="edit"></Icon>
                                                        <span>Edit</span>
                                                    </DropdownItem>
                                                </li>
                                                <li onClick={() => handleDelete(item.employee_job_id)}>
                                                    <DropdownItem
                                                        tag="a"
                                                        href="#dropdownitem"
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                        }}
                                                    >
                                                        <Icon name="cross-round"></Icon>
                                                        <span>Delete</span>
                                                    </DropdownItem>
                                                </li>
                                            </ul>
                                        </DropdownMenu>
                                    </UncontrolledDropdown>
                                </DataTableRow>
                            )}
                        </DataTableItem>
                    ))}
                </DataTableBody>
                <div className="card-inner">
                    <div className="text-center">
                        {isFetching && <Spinner />}
                        {jobs?.length == 0 && <span className="text-silent">Employee does not have job history</span>}
                    </div>
                </div>
            </DataTable>

            <ModalAdd
                modal={modal.add}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleCreateSubmit}
            />
            <ModalEdit
                modal={modal.edit}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleEditSubmit}
            />
        </>
    );
}

export default JobHistoryInformation;