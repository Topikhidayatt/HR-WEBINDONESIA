import { useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from 'reactstrap';

import { Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "@components/Component";

import ModalReprimand from './ModalReprimand';
import { useReprimandCreateMutation, useReprimandDeleteMutation, useReprimandListQuery, useReprimandUpdateMutation } from "./reprimandApi";

const ReprimandInformation = ({ employee, alert, edit = true }) => {

    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        date: null,
        companyReprimand: null,
        file: null,
        note: null,
    });

    const { data: locations, isFetching, refetch } = useReprimandListQuery(employee.employee_id);
    const [createReprimandApi] = useReprimandCreateMutation();
    const [deleteReprimandApi] = useReprimandDeleteMutation();
    const [updateReprimandApi] = useReprimandUpdateMutation();

    const handleCloseModal = () => {
        setModal(false);
        handleResetForm();
    }

    const handleResetForm = () => {
        setFormData({
            id: null,
            date: null,
            companyReprimand: null,
            file: null,
            note: null,
        });
    }

    const handleEditClick = (row) => {
        setFormData({
            id: row.reprimand_id,
            date: moment(row.reprimand_date, 'Y-MM-DD').toDate(),
            companyReprimand: { label: row.company_reprimand_name, value: row.company_reprimand_id },
            file: null,
            note: row.reprimand_note,
        });
        setModal(true);
    }

    const handleReprimandSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            const { id, companyReprimand, date, note, file } = submitData;

            const formValues = new FormData();
            formValues.append('companyReprimand', companyReprimand.value);
            formValues.append('date', moment(date).format('YYYY-MM-DD'));

            if (note) {
                formValues.append('note', note);
            }

            if (file) {
                formValues.append('file', file);
            }

            if (id != null) {
                await updateReprimandApi({
                    id,
                    body: formValues,
                }).unwrap();

                alert({
                    open: true,
                    message: 'Employee Reprimand Has Been Updated',
                    type: 'success',
                });
            } else {
                await createReprimandApi({
                    id: employee.employee_id,
                    body: formValues,
                }).unwrap();

                alert({
                    open: true,
                    message: 'Employee Reprimand Has Been Created',
                    type: 'success',
                });
            }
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
            title: 'Delete Employee Reprimand?',
            text: 'Are you sure want to delete this Employee Reprimand?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteReprimandApi(id).unwrap();
                    alert({
                        open: true,
                        message: 'Employee Reprimand has been deleted',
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
                            <h6 className='my-0'>Reprimands</h6>
                        </div>
                        <div className="card-tools me-n1">
                            {edit && (
                                <ul className="nk-block-tools ">
                                    <li>
                                        <Button onClick={() => setModal(true)} color="primary">Add</Button>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
                <DataTableBody compact>
                    <DataTableHead className="nk-tb-item nk-tb-head">
                        <DataTableRow>
                            <span className="sub-text">Name</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Date</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">File</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Note</span>
                        </DataTableRow>
                        {edit && (
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        )}
                    </DataTableHead>
                    {!isFetching && locations?.map((item) => (
                        <DataTableItem key={item.reprimand_id}>
                            <DataTableRow>
                                <span className='tb-lead'>{item.company_reprimand_name}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{moment(item.reprimand_date).format('DD MMMM Y')}</span>
                            </DataTableRow>
                            <DataTableRow>
                                {item.reprimand_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/reprimand/${item.reprimand_file}`} target="_blank" download>
                                    <Badge color="light">Download</Badge>
                                </a> : <Badge color="light">File not Exist</Badge>}
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.reprimand_note}</span>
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
                                                <li onClick={() => handleDelete(item.reprimand_id)}>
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
                        {locations?.length == 0 && <span className="text-silent">Employee does not have reprimands</span>}
                    </div>
                </div>
            </DataTable>

            <ModalReprimand
                companyId={employee.company_id}
                modal={modal}
                isLoading={isLoadingData}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleReprimandSubmit}
            />
        </>
    );
}

export default ReprimandInformation;