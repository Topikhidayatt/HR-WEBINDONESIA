import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import { Button, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./addModal";
import EditModal from "./editModal";
import useAccess from "../../../../../../utils/access";
import { Block, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../../../components/Component";
import { useCompanyInsuranceGroupCreateMutation, useCompanyInsuranceGroupDeleteMutation, useCompanyInsuranceGroupListQuery, useCompanyInsuranceGroupUpdateMutation } from "./companyInsuranceGroupApi";

const CompanyInsuranceGroupList = ({ id, reload }) => {
    const { canAccess } = useAccess();

    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modal, setModal] = useState({ add: false, edit: false });
    const [filterSearch, setFilterSearch] = useState('');
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({
        group: '',
        insurance: '',
        type: '',
        employee: '',
        company: '',
    });

    const [deleteInsuranceGroupApi] = useCompanyInsuranceGroupDeleteMutation();
    const [createInsuranceGroupApi] = useCompanyInsuranceGroupCreateMutation();
    const [editInsuranceGroupApi] = useCompanyInsuranceGroupUpdateMutation();
    const { data: insurances, isFetching, refetch } = useCompanyInsuranceGroupListQuery({ id, filters: { search: filterSearch } });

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

    useEffect(() => {
        if (reload) {
            refetch();
        }
    }, [reload])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createInsuranceGroupApi({
                id,
                body: {
                    group: submitData.group.value,
                    insurance: submitData.insurance.value,
                    type: submitData.type.value,
                    employee: submitData.employee,
                    company: submitData.company
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Insurance Group has been created',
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
            await editInsuranceGroupApi({
                id: submitData.id,
                body: {
                    group: submitData.group.value,
                    insurance: submitData.insurance.value,
                    type: submitData.type.value,
                    employee: submitData.employee,
                    company: submitData.company
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Insurance has been Updated',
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
            title: 'Delete Insurance?',
            text: 'Are you sure want to delete this insurance?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteInsuranceGroupApi(id).unwrap();
                    setAlert({
                        open: true,
                        message: 'Insurance has been deleted',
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
            id: row.insurance_group_id,
            group: { label: row.company_group_name, value: row.company_group_id },
            insurance: { label: row.insurance_name, value: row.insurance_id },
            type: { label: row.insurance_group_type_text2, value: row.insurance_group_type },
            employee: row.insurance_group_employee_value,
            company: row.insurance_group_company_value,
        });
        setModal({ add: false, edit: true });
    }

    const resetForm = () => {
        setFormData({
            group: '',
            insurance: '',
            type: '',
            employee: '',
            company: '',
        })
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
                            <h5 className='my-0'>Custom Insurance Group</h5>
                            <div className="text-muted">Total Insurance {insurances?.length}</div>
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
                                            placeholder="Search Insurance Name"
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
                            <span className="sub-text">Group</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Insurance Name</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Type</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Employee Deduction</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Company Expenses</span>
                        </DataTableRow>
                        {canAccess('company_edit') && (
                            <DataTableRow size="md">
                                <span className="sub-text text-end">Action</span>
                            </DataTableRow>
                        )}
                    </DataTableHead>
                    {!isFetching && insurances?.map((item, idx) => {
                        return (
                            <DataTableItem key={idx}>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.company_group_name}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.insurance_name}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.insurance_group_type_text}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.insurance_group_employee_value} {item.insurance_group_type != 0 && '%'}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.insurance_group_company_value} {item.insurance_group_type != 0 && '%'}</span>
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
                                                    <li onClick={() => handleDelete(item.insurance_group_id)}>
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
                id={id}
                modal={modal.add}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={handleCreate}
                isLoading={isLoadingData}
            />
            <EditModal
                id={id}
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

export default CompanyInsuranceGroupList;