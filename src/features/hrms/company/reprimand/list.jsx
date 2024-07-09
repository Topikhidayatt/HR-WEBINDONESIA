import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import { Button, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ModalReprimand from './addModal';
import EditModal from './editModal';
import { Block, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "@components/Component";
import { useCompanyReprimandCreateMutation, useCompanyReprimandDeleteMutation, useCompanyReprimandListQuery, useCompanyReprimandUpdateMutation } from "./companyReprimandApi";

const CompanyReprimandList = ({ id }) => {
    const [filterSearch, setFilterSearch] = useState('');
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState({ add: false, edit: false });
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({
        name: '',
        late: false,
    })

    const [createCompanyReprimandApi] = useCompanyReprimandCreateMutation();
    const [deleteCompanyReprimandApi] = useCompanyReprimandDeleteMutation();
    const [editCompanyReprimandApi] = useCompanyReprimandUpdateMutation();
    const { data: reprimands, isFetching, refetch } = useCompanyReprimandListQuery({
        id,
        filters: {
            search: filterSearch
        }
    });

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

    const onCreateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createCompanyReprimandApi({
                id,
                body: submitData
            }).unwrap();

            setAlert({
                open: true,
                message: 'Company Reprimand has been created',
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
            closeModal();
            await refetch();
        }
    }

    const onEditSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await editCompanyReprimandApi({
                id: submitData.id,
                body: submitData,
            }).unwrap();

            setAlert({
                open: true,
                message: 'Company Reprimand has been updated',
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
            closeModal();
            await refetch();
        }
    }

    const onEditClick = (row) => {
        setFormData({
            id: row.company_reprimand_id,
            name: row.company_reprimand_name,
            late: row.company_reprimand_affected_late == 1
        });
        setModal({ edit: true, add: false });
    }

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Company Reprimand?',
            text: 'Are you sure want to delete this Company Reprimand?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteCompanyReprimandApi(id).unwrap();
                    setAlert({
                        open: true,
                        message: 'Company Reprimand has been deleted',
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

    const resetForm = () => {
        setFormData({
            master: '',
            days: '',
            annualy: false,
        });
    }

    const closeModal = () => {
        resetForm();
        setModal({ add: false, edit: false });
    }
    return (
        <Block className="mt-4">
            {alert.open && <UncontrolledAlert className="alert-icon mt-1 mb-3" alert-dismis color={alert.type} fade={true}>
                <Icon name="check-circle" />
                {alert.message}
            </UncontrolledAlert>}
            <Block>
                <DataTable className="card-stretch">
                    <div className="card-inner position-relative card-tools-toggle">
                        <div className="card-title-group">
                            <div className="card-title">
                                <h5 className='my-0'>Reprimand</h5>
                                <div className="text-muted">Total Reprimand {reprimands ? reprimands.length : 0}</div>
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
                                                placeholder="Search Name"
                                                onChange={(e) => setFilterSearch(e.target.value)}
                                            />
                                        </div>
                                    </li>
                                    <li>
                                        <Button onClick={() => setModal({ add: true })} color="primary">Add</Button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <DataTableBody compact>
                        <DataTableHead className="nk-tb-item nk-tb-head">
                            <DataTableRow>
                                <span className="sub-text">Reprimand Name</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        </DataTableHead>
                        {!isFetching && reprimands?.map((item) => {
                            return (
                                <DataTableItem key={item.company_reprimand_id}>
                                    <DataTableRow>
                                        <span className='tb-lead'>{item.company_reprimand_name}</span>
                                    </DataTableRow>
                                    <DataTableRow className="text-end">
                                        <UncontrolledDropdown>
                                            <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                <Icon name="more-h"></Icon>
                                            </DropdownToggle>
                                            <DropdownMenu end>
                                                <ul className="link-list-opt no-bdr">
                                                    <li onClick={() => onEditClick(item)}>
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
                                                    {item.total_reprimand == 0 && (
                                                        <li onClick={() => handleDelete(item.company_reprimand_id)}>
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
                                                    )}
                                                </ul>
                                            </DropdownMenu>
                                        </UncontrolledDropdown>
                                    </DataTableRow>
                                </DataTableItem>
                            );
                        })}
                    </DataTableBody>
                    <div className="card-inner">
                        <div className="text-center">
                            {isFetching && <Spinner />}
                            {reprimands?.length == 0 && <span className="text-silent">No Company Reprimand found</span>}
                        </div>
                    </div>
                </DataTable>
            </Block>
            <ModalReprimand
                modal={modal.add}
                formData={formData}
                setFormData={setFormData}
                closeModal={closeModal}
                onSubmit={onCreateSubmit}
                isLoading={isLoadingData}
            />
            <EditModal
                modal={modal.edit}
                formData={formData}
                setFormData={setFormData}
                closeModal={closeModal}
                onSubmit={onEditSubmit}
                isLoading={isLoadingData}
            />
        </Block>
    );
}

export default CompanyReprimandList;