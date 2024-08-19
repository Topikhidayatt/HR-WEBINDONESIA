import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import { Button, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./addModal";
import EditModal from "./editModal";
import useAccess from "../../../../../utils/access";
import { Block, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../../components/Component";
import { useCompanyAllowanceCreateMutation, useCompanyAllowanceDeleteMutation, useCompanyAllowanceListQuery, useCompanyAllowanceUpdateMutation } from "./companyAllowanceApi";

const CompanyAllowanceList = ({ id }) => {
    const { canAccess } = useAccess();
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState({ add: false, edit: false });
    const [filterSearch, setFilterSearch] = useState('');
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({ name: '' });

    const [deleteAllowanceApi] = useCompanyAllowanceDeleteMutation();
    const [createAllowanceApi] = useCompanyAllowanceCreateMutation();
    const [editAllowanceApi] = useCompanyAllowanceUpdateMutation();
    const { data: insurances, isFetching, refetch } = useCompanyAllowanceListQuery({ id, filters: { search: filterSearch } });

    useEffect(() => {
        if (alert.open) {
            setTimeout(() => {
                setAlert({
                    type: '',
                    message: '',
                    open: false,
                })
            }, 5000);
        }
    }, [alert]);

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createAllowanceApi({
                id,
                body: {
                    name: submitData.name,
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Allowance has been created',
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            setIsLoadingData(false);
            handleCloseModal();
            await refetch();
        }
    }

    const handleEdit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await editAllowanceApi({
                id: submitData.id,
                body: { name: submitData.name }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Allowance has been updated',
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            setIsLoadingData(false);
            handleCloseModal();
            await refetch();
        }
    }

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Allowance?',
            text: 'Are you sure want to delete this insurance?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteAllowanceApi(id).unwrap();
                    setAlert({
                        open: true,
                        message: 'Allowance has been deleted',
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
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

    const handleEditClick = (row) => {
        setFormData({
            id: row.allowance_id,
            name: row.allowance_name,
        });
        setModal({ add: false, edit: true });
    }

    const resetForm = () => {
        setFormData({ name: '' });
    }

    const handleCloseModal = () => {
        resetForm();
        setModal({ add: false, edit: false });
    }

    return (
        <Block>
            {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                <Icon name="check-circle" />
                {alert.message}
            </UncontrolledAlert>}
            <DataTable className="card-stretch">
                <div className="card-inner position-relative card-tools-toggle">
                    <div className="card-title-group">
                        <div className="card-title">
                            <h5 className='my-0'>Default Allowance</h5>
                            <div className="text-muted">Total Allowance {insurances?.length}</div>
                        </div>
                        <div className="card-tools me-n1">
                            <ul className="nk-block-tools g-3">
                                <li>
                                    <div className="form-control-wrap">
                                        <div className="form-icon form-icon-right">
                                            <Icon name="search"></Icon>
                                        </div>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="default-04"
                                            placeholder="Search Allowance Name"
                                            onChange={(e) => setFilterSearch(e.target.value)}
                                        />
                                    </div>
                                </li>
                                {canAccess('company_edit') && (
                                    <li>
                                        <Button color="primary" onClick={() => setModal({ add: true, edit: false })}>Add</Button>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
                <DataTableBody compact>
                    <DataTableHead className="nk-tb-item nk-tb-head">
                        <DataTableRow>
                            <span className="sub-text">Allowance Name</span>
                        </DataTableRow>
                        {canAccess('company_edit') && (
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        )}
                    </DataTableHead>
                    {!isFetching && insurances.map((item, idx) => {
                        return (
                            <DataTableItem key={idx}>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.allowance_name}</span>
                                </DataTableRow>
                                {canAccess('company_edit') && (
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
                                                    <li onClick={() => handleDelete(item.allowance_id)}>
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
                        );
                    })}
                </DataTableBody>
                <div className="card-inner py-2">
                    <div className="text-center">
                        {isFetching && <Spinner />}
                        {(!isFetching && insurances?.length == 0) && <span className="text-silent">No Allowances found</span>}
                    </div>
                </div>
            </DataTable>

            <AddModal
                modal={modal.add}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleCreate}
                isLoading={isLoadingData}
            />
            <EditModal
                modal={modal.edit}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleEdit}
                isLoading={isLoadingData}
            />
        </Block>
    );
}

export default CompanyAllowanceList;