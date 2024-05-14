import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { useDocumentListQuery } from "./documentApi";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "../../../../components/Component";
import { useEffect, useState } from "react";
import { findUpper, formatNumber } from "../../../../utils/Utils";

const DocumentList = ({ search, company, reloadData, setReloadData }) => {
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);

    const { data: documents, isLoading, isFetching, refetch } = useDocumentListQuery({
        page: currentPage,
        limit: itemPerPage,
        search,
        company: company?.map((company) => company.value),
    });

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const handleClickView = (id) => {
        navigate('/hr/documents/view', { state: { id } });
    }

    const onDeleteClick = () => {
        Swal.fire({
            title: `Delete this document?`,
            text: "You won't be able to revert this action",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Delete`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    if (response.status) {
                        setAlert({
                            open: true,
                            message: `Document has been deleted`,
                            type: 'success',
                        })
                    } else {
                        setAlert({
                            open: true,
                            message: response.message,
                            type: 'warning',
                        })
                    }
                } catch (err) {
                    setAlert({
                        open: true,
                        message: err.message,
                        type: 'danger',
                    })
                } finally {
                    // setIsLoadingData(false);
                }
            }
        });
    }

    useEffect(() => {
        if (reloadData) {
            refetch();

            console.log('reload');
            setReloadData(false);
        }
    }, [reloadData])

    return (
        <>
            <div className="card-inner overview-card">
                <div className="border p-1 mx-0 row rounded">
                    <div className="col-md-2">
                        <div className="text-gray">Total Document</div>
                        <div className="fs-4">{formatNumber(documents?.totalDocument ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(documents?.totalEmployee ?? 0)}</div>
                    </div>
                    <div className="col-md-8 d-flex align-items-center">
                        <Link>See Report <Icon name="arrow-right" /></Link>
                    </div>
                </div>
            </div>

            <DataTableBody compact>
                <DataTableHead className="nk-tb-item nk-tb-head">
                    <DataTableRow>
                        <span className="sub-text">Name / Category</span>
                    </DataTableRow>
                    <DataTableRow>
                        <span className="sub-text">Company</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                        <span className="sub-text">Total Receiver</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                        <span className="sub-text">Stamp</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Created At</span>
                    </DataTableRow>
                    <DataTableRow className="text-end">
                        <span className="sub-text">Action</span>
                    </DataTableRow>
                </DataTableHead>
                {!isFetching && documents?.docs?.map((item) => {
                    return (
                        <DataTableItem key={item.id}>
                            <DataTableRow>
                                <Link
                                    onClick={(ev) => {
                                        ev.preventDefault();
                                        handleClickView(item.document_id);
                                    }}
                                    className="project-title"
                                >
                                    <UserAvatar className="sq" theme={item.color} text={findUpper(item.document_subject)} />
                                    <div className="project-info">
                                        <h6 className="title">{item.document_subject}</h6>
                                        <div className="text-gray">{item.document_receiver}</div>
                                    </div>
                                </Link>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>{item.company_name}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>{item.document_total} Employee</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                {item.document_is_stamp == 1 ? <Badge className="badge-dim" color="primary">E-Materai</Badge> : <Badge className="badge-dim" color="secondary">Blank</Badge>}
                            </DataTableRow>
                            <DataTableRow size="sm" className="no-wrap">
                                <span className="tb-lead">{moment(item.document_created).format('DD MMMM YYYY')}</span>
                                <span>{moment(item.document_created).format('HH:mm A')}</span>
                            </DataTableRow>
                            <DataTableRow className="nk-tb-col-tools">
                                <ul className="nk-tb-actions gx-1">
                                    <li>
                                        <UncontrolledDropdown>
                                            <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                <Icon name="more-h"></Icon>
                                            </DropdownToggle>
                                            <DropdownMenu end>
                                                <ul className="link-list-opt no-bdr">
                                                    <li onClick={() => onDeleteClick(item.id)}>
                                                        <DropdownItem
                                                            tag="a"
                                                            href="#edit"
                                                            onClick={(ev) => {
                                                                ev.preventDefault();
                                                            }}
                                                        >
                                                            <Icon name="cross-circle"></Icon>
                                                            <span>Delete</span>
                                                        </DropdownItem>
                                                    </li>
                                                </ul>
                                            </DropdownMenu>
                                        </UncontrolledDropdown>
                                    </li>
                                </ul>
                            </DataTableRow>
                        </DataTableItem>
                    );
                })}
            </DataTableBody>
            <div className="card-inner py-2">
                <div className="text-center">
                    {isFetching && <Spinner />}
                    {documents?.docs?.length == 0 && <span className="text-silent">No document found</span>}
                </div>
                <div className="d-flex justify-between">
                    {!isLoading && documents?.docs?.length > 0 && (
                        <>
                            <PaginationComponent
                                itemPerPage={documents.limit}
                                totalItems={documents.totalData}
                                paginate={onPageChange}
                                currentPage={currentPage}
                            />
                            <div>
                                <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (documents?.totalData) ? (documents?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(documents?.totalData ?? 0) : 0}</span>
                                <UncontrolledDropdown>
                                    <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                                        <Icon name="chevron-down"></Icon>
                                    </DropdownToggle>
                                    <DropdownMenu end className="dropdown-menu-xs">
                                        <ul className="link-check">
                                            <li>
                                                <span>Show</span>
                                            </li>
                                            <li className={itemPerPage === 20 ? "active" : ""}>
                                                <DropdownItem
                                                    tag="a"
                                                    href="#dropdownitem"
                                                    onClick={(ev) => {
                                                        ev.preventDefault();
                                                        onLimitChange(20);
                                                    }}
                                                >
                                                    20
                                                </DropdownItem>
                                            </li>
                                            <li className={itemPerPage === 100 ? "active" : ""}>
                                                <DropdownItem
                                                    tag="a"
                                                    href="#dropdownitem"
                                                    onClick={(ev) => {
                                                        ev.preventDefault();
                                                        onLimitChange(100);
                                                    }}
                                                >
                                                    100
                                                </DropdownItem>
                                            </li>
                                        </ul>
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    )
}

export default DocumentList;