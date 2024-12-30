import { useState } from "react";

import Swal from "sweetalert2";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from 'reactstrap';

import ModalAdd from './ModalAdd';
import ModalEdit from './ModalEdit';
import { formatNumber } from "../../../../../utils/utils";
import { Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../../components/Component";
import { useEmployeeLocationCreateMutation, useEmployeeLocationDeleteMutation, useEmployeeLocationListQuery, useEmployeeLocationUpdateMutation } from "./employeeLocationApi";

const AttendanceLocationInformation = ({ employee, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState({ add: false, edit: false });
    const [formData, setFormData] = useState({
        lat: '',
        lng: '',
        distance: 0,
    });

    const { data: locations, isFetching, refetch } = useEmployeeLocationListQuery(employee.employee_id);
    const [createEmployeeLocationApi] = useEmployeeLocationCreateMutation();
    const [deleteEmployeeLocationApi] = useEmployeeLocationDeleteMutation();
    const [updateEmployeeLocationApi] = useEmployeeLocationUpdateMutation();

    const handleCloseModal = () => {
        setModal({ add: false, edit: false });
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            lat: '',
            lng: '',
            distance: 0,
        });
    }

    const handleEditClick = (row) => {
        setFormData({
            id: row.employee_attendance_id,
            lat: row.employee_attendance_latitude,
            lng: row.employee_attendance_longitude,
            distance: row.employee_attendance_distance,
        });
        setModal({ add: false, edit: true });
    }

    const handleCreateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createEmployeeLocationApi({
                id: employee.employee_id,
                body: {
                    lat: submitData.lat,
                    lng: submitData.lng,
                    distance: submitData.distance,
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Location Attendance Has Been Created',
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
            await updateEmployeeLocationApi({
                id: formData.id,
                body: {
                    lat: submitData.lat,
                    lng: submitData.lng,
                    distance: submitData.distance,
                }
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Location Attendance Has Been Updated',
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
            title: 'Delete Employee Location Attendance?',
            text: 'Are you sure want to delete this Employee Location Attendance?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteEmployeeLocationApi(id).unwrap();
                    alert({
                        open: true,
                        message: 'Employee Location Attendance has been deleted',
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
                            <h6 className='my-0'>Attendance Location</h6>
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
                            <span className="sub-text">Latitude</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Longitude</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Distance</span>
                        </DataTableRow>
                        {edit && (
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        )}
                    </DataTableHead>
                    {!isFetching && locations?.map((item) => (
                        <DataTableItem key={item.employee_attendance_id}>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_attendance_latitude}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_attendance_longitude}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{formatNumber(item.employee_attendance_distance)}</span>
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
                                                <li onClick={() => handleDelete(item.employee_attendance_id)}>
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
                        {locations?.length == 0 && <span className="text-silent">Employee does not have attendance locations</span>}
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

export default AttendanceLocationInformation;