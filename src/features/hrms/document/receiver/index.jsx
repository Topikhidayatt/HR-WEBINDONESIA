import { useState } from "react";

import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { findUpper, formatNumber } from "@utils/utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "@components/Component";

import useAccess from "../../../../utils/access";
import { useDocumentReceiverListQuery } from "./documentReceiverApi";

const DocumentReceiverList = ({ search, status, company }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const navigate = useNavigate();
    const { canAccess } = useAccess();

    const { data: documents, isLoading, isFetching, refetch } = useDocumentReceiverListQuery({
        page: currentPage,
        limit: itemPerPage,
        search: search,
        status: status?.value,
        company: company?.map(company => company.value)
    });

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    return (
        <>
            <div className="card-inner overview-card">
                <div className="border p-1 mx-0 row rounded">
                    <div className="col-md-2">
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(documents?.total?.employee ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Sent</div>
                        <div className="fs-4">{formatNumber(documents?.total?.sent ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Read</div>
                        <div className="fs-4">{formatNumber(documents?.total?.read ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Sign</div>
                        <div className="fs-4">{formatNumber(documents?.total?.sign ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Stamp</div>
                        <div className="fs-4">{formatNumber(documents?.total?.stamp ?? 0)}</div>
                    </div>
                    <div className="col-md-2 d-flex align-items-center">
                        <Link to="/report/document">See Report <Icon name="arrow-right" /></Link>
                    </div>
                </div>
            </div>

            <DataTableBody compact>
                <DataTableHead className="nk-tb-item nk-tb-head">
                    <DataTableRow>
                        <span className="sub-text">Name</span>
                    </DataTableRow>
                    <DataTableRow>
                        <span className="sub-text">NIP</span>
                    </DataTableRow>
                    <DataTableRow>
                        <span className="sub-text">Document</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Company / Branch</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Created At</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Status</span>
                    </DataTableRow>
                    {canAccess('document_detail') && (
                        <DataTableRow className="text-end">
                            <span className="sub-text">Action</span>
                        </DataTableRow>
                    )}
                </DataTableHead>
                {!isFetching && documents?.docs?.map((item) => {
                    return (
                        <DataTableItem key={item.id}>
                            <DataTableRow>
                                <Link
                                    onClick={(e) => {
                                        e.preventDefault();
                                        canAccess('document_detail') && navigate(`/hr/documents/${item.document_id}`);
                                    }}
                                    className={`project-title ${!canAccess('document_detail') && 'unclickable'}`}
                                >
                                    <div className="user-card">
                                        <UserAvatar
                                            theme={item.avatarBg}
                                            className="sq"
                                            text={findUpper(item.employee_name)}
                                            image={item.employee_image}
                                        />
                                        <div className="user-name">
                                            <span className="tb-lead">{item.employee_name}</span>
                                            <span className="text-muted fw-normal">{item.position_name}</span>
                                        </div>
                                    </div>
                                </Link>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>{item.employee_nip}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span className="tb-lead">{item.document_header_subject}</span>
                                <span className="sub-text">{item.document_category_name}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span className="tb-lead">{item.company_name}</span>
                                <span className="sub-text">{item.branch_name}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span className="tb-lead">{moment(item.document_detail_created_at).format('DD MMMM YYYY')}</span>
                                <span>{moment(item.document_detail_created_at).format('HH:mm A')}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <Badge color="primary">{item.document_detail_status}</Badge>
                            </DataTableRow>
                            {canAccess('document_detail') && (
                                <DataTableRow className="nk-tb-col-tools">
                                    {item.document_detail_file_employee != null || item.document_detail_file_company != null && (
                                        <ul className="nk-tb-actions gx-1">
                                            <li>
                                                <UncontrolledDropdown>
                                                    <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                        <Icon name="more-h"></Icon>
                                                    </DropdownToggle>
                                                    <DropdownMenu end>
                                                        <ul className="link-list-opt no-bdr">
                                                            {item.document_detail_file_employee != null && (
                                                                <li>
                                                                    <DropdownItem
                                                                        tag="a"
                                                                        href={item.document_detail_file_employee}
                                                                        target="_blank"
                                                                    >
                                                                        <Icon name="user"></Icon>
                                                                        <span>
                                                                            View File Employee
                                                                        </span>
                                                                    </DropdownItem>
                                                                </li>
                                                            )}

                                                            {item.document_detail_file_company != null && (
                                                                <li>
                                                                    <DropdownItem
                                                                        tag="a"
                                                                        href={item.document_detail_file_company}
                                                                        target="_blank"
                                                                    >
                                                                        <Icon name="building"></Icon>
                                                                        <span>
                                                                            View File Company
                                                                        </span>
                                                                    </DropdownItem>
                                                                </li>
                                                            )}
                                                        </ul>
                                                    </DropdownMenu>
                                                </UncontrolledDropdown>
                                            </li>
                                        </ul>
                                    )}
                                </DataTableRow>
                            )}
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

export default DocumentReceiverList;