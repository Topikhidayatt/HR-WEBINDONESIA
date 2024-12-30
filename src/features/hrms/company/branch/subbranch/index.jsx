import React, { useEffect, useState } from 'react';

import Swal from 'sweetalert2';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import EditModal from './editModal';
import useAccess from '../../../../../utils/access';
import { formatNumber } from '../../../../../utils/utils';
import { useSubBranchCreateMutation, useSubBranchDeleteMutation, useSubBranchListQuery, useSubBranchUpdateMutation } from './subBranchApi';
import { Block, BlockBetween, BlockContent, BlockHead, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent } from "../../../../../components/Component";

const SubbranchList = ({ id }) => {
    const { canAccess } = useAccess();

    const [modal, setModal] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(5);
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [formData, setFormData] = useState({
        name: '',
        latitude: '',
        longitude: '',
        distance: '',
    });

    const [createSubBranchApi] = useSubBranchCreateMutation();
    const [editSubBranchApi] = useSubBranchUpdateMutation();
    const [deleteSubBranchApi] = useSubBranchDeleteMutation();
    const { data: subbranches, isFetching, isLoading, refetch } = useSubBranchListQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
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


    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Sub-Branch?',
            text: 'Are you sure want to delete this Sub-Branch?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteSubBranchApi(id).unwrap();
                    setAlert({
                        open: true,
                        message: 'Sub-Branch has been deleted',
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    resetForm();
                    await refetch();
                }
            }
        });
    }

    const onCreateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);
            await createSubBranchApi({
                id,
                body: submitData
            }).unwrap();

            setAlert({
                open: true,
                message: 'Sub-Branch has been created',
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
            await editSubBranchApi({
                id: submitData.id,
                body: submitData,
            }).unwrap();

            setAlert({
                open: true,
                message: 'Sub-Branch has been updated',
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

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onEditClick = (row) => {
        setFormData({
            id: row.subbranch_id,
            name: row.subbranch_name,
            latitude: row.subbranch_latitude,
            longitude: row.subbranch_longitude,
            distance: row.subbranch_distance,
        });
        setModal({ edit: true });
    }

    const resetForm = () => {
        setFormData({
            name: '',
            latitude: '',
            longitude: '',
            distance: '',
        });
    }

    const closeModal = () => {
        setModal({ add: false, edit: false });
        resetForm();
    }

    return (
        <Block>
            <BlockBetween>
                <BlockHead className="mb-2">
                    <BlockTitle tag="h5">Sub-Branch</BlockTitle>
                    <p>Total Sub-Branch {subbranches?.totalData || 0}</p>
                </BlockHead>
                {canAccess('company_edit') && (
                    <BlockContent>
                        <Button className="btn btn-outline-light" onClick={() => setModal({ add: true, edit: false })}>Add Sub-Branch</Button>
                    </BlockContent>
                )}
            </BlockBetween>
            {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                <Icon name="check-circle" />
                {alert.message}
            </UncontrolledAlert>}
            <Block>
                <DataTable className="card-stretch">
                    <DataTableBody compact>
                        <DataTableHead className="nk-tb-item nk-tb-head">
                            <DataTableRow>
                                <span className="sub-text">Sub-Branch Name</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span className="sub-text">Employee</span>
                            </DataTableRow>
                            {canAccess('company_edit') && (
                                <DataTableRow size="md">
                                    <span className="sub-text text-end">Action</span>
                                </DataTableRow>
                            )}
                        </DataTableHead>
                        {isLoading ? (
                            <div className="d-flex justify-content-center align-items-center mt-5">
                                <Spinner />
                            </div>
                        ) : !isFetching && subbranches.docs?.map((item) => (
                            <DataTableItem>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.subbranch_name}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='sub-text'>{item.total_employee}</span>
                                </DataTableRow>
                                {canAccess('company_edit') && (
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

                                                    {item.total_employee == 0 && (
                                                        <li onClick={() => handleDelete(item.subbranch_id)}>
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
                                )}
                            </DataTableItem>
                        ))}
                    </DataTableBody>
                    <div className="card-inner py-2">
                        <div className="text-center">
                            {isFetching && <Spinner />}
                            {subbranches?.docs?.length == 0 && <span className="text-silent text-center">No subbranches found</span>}
                        </div>
                        <div className="d-flex justify-between">
                            {!isLoading && subbranches?.docs?.length > 0 && (
                                <PaginationComponent
                                    itemPerPage={subbranches.limit}
                                    totalItems={subbranches.totalData}
                                    paginate={onPageChange}
                                    currentPage={currentPage}
                                />
                            )}
                            <div>
                                {subbranches?.totalData > 0 && (
                                    <>
                                        <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (subbranches?.totalData) ? (subbranches?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(subbranches?.totalData ?? 0) : 0}</span>
                                        <UncontrolledDropdown>
                                            <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                                                <Icon name="chevron-down"></Icon>
                                            </DropdownToggle>
                                            <DropdownMenu end className="dropdown-menu-xs">
                                                <ul className="link-check">
                                                    <li>
                                                        <span>Show</span>
                                                    </li>
                                                    <li className={itemPerPage === 5 ? "active" : ""}>
                                                        <DropdownItem
                                                            tag="a"
                                                            href="#dropdownitem"
                                                            onClick={(ev) => {
                                                                ev.preventDefault();
                                                                onLimitChange(5);
                                                            }}
                                                        >
                                                            5
                                                        </DropdownItem>
                                                    </li>
                                                    <li className={itemPerPage === 10 ? "active" : ""}>
                                                        <DropdownItem
                                                            tag="a"
                                                            href="#dropdownitem"
                                                            onClick={(ev) => {
                                                                ev.preventDefault();
                                                                onLimitChange(10);
                                                            }}
                                                        >
                                                            10
                                                        </DropdownItem>
                                                    </li>
                                                </ul>
                                            </DropdownMenu>
                                        </UncontrolledDropdown>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </DataTable>
            </Block>
            <AddModal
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

export default SubbranchList;