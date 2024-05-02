import { useState } from "react";

import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown, Badge, Progress } from "reactstrap";

import { useEmployeeListQuery } from "./employeeApi";
import { findUpper, formatNumber } from "@utils/Utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "@components/Component";

const AppraisalTableList = ({ company, position, search }) => {
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const handleView = (id) => {
        navigate('/hr/appraisal/view', { state: { id } });
    }

    const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
        page: currentPage,
        limit: itemPerPage,
        position: position?.map((pos) => pos.value) ?? null,
        company: company?.map((comp) => comp.value) ?? null,
        search: search
    });

    return (
        <>
            <div className="card-inner overview-card position-relative card-tools-toggle">
                <div className="border p-1 mx-0 row rounded">
                    <div className="col">
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(employees?.totalEmployee ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Sangat Baik</div>
                        <div className="fs-4">{formatNumber(employees?.newEmployee ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Baik</div>
                        <div className="fs-4">{formatNumber(employees?.employeeLeaving ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Cukup</div>
                        <div className="fs-4">{formatNumber(employees?.activeESS ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Kurang</div>
                        <div className="fs-4">{formatNumber(employees?.activeESS ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Kurang Sekali</div>
                        <div className="fs-4">{formatNumber(employees?.activeESS ?? 0)}</div>
                    </div>
                    <div className="col">
                        <div className="text-gray">Sangat Kurang</div>
                        <div className="fs-4">{formatNumber(employees?.activeESS ?? 0)}</div>
                    </div>
                    {/* <div className="col-md-2 d-flex align-items-center">
                        <Link>See Report <Icon name="arrow-right" /></Link>
                    </div> */}
                </div>
            </div>

            <DataTableBody compact>
                <DataTableHead>
                    <DataTableRow size="md">
                        <span className="sub-text">Name</span>
                    </DataTableRow>
                    <DataTableRow>
                        <span className="sub-text">NIP</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Company / Branch</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Position</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Created At</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                        <span className="sub-text">Predicate</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                        <span className="sub-text">Score</span>
                    </DataTableRow>
                </DataTableHead>

                {/*Head*/}
                {!isFetching && employees.docs?.map((item) => {
                    return (
                        <DataTableItem key={item.employee_id}>
                            <DataTableRow>
                                <Link onClick={(e) => {
                                    e.preventDefault();
                                    handleView(item.employee_id)
                                }}>
                                    <div className="user-card">
                                        <UserAvatar
                                            theme={item.avatarBg}
                                            className="sq"
                                            text={findUpper(item.employee_name)}
                                            image={item.employee_image}
                                        />
                                        <div className="user-name">
                                            <span className="tb-lead">{item.employee_name}</span>
                                            <span className="text-muted fw-normal">{item.employee_gender}</span>
                                        </div>
                                    </div>
                                </Link>
                            </DataTableRow>
                            <DataTableRow>
                                <span className="tb-lead">{item.employee_nip} </span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span className="tb-lead">{item.company_name}</span>
                                <span className="sub-text">{item.branch_name}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>{item.position_name}</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                {item.employee_last_active ? moment(item.employee_last_active, 'YYYY-MM-DD').format('llll') : '-'}
                                <span></span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>Baik Sekali</span>
                            </DataTableRow>
                            <DataTableRow size="lg">
                                <div className="progress-rating" style={{width:'150px'}}>
                                <Progress value={72} color="primary" className="progress-md w-100"></Progress>
                                <div className="progress-rating-percent">72%</div>
                                </div>
                            </DataTableRow>
                        </DataTableItem>
                    );
                })}
            </DataTableBody>

            <div className="card-inner py-2">
                <div className="text-center">
                    {isFetching && <Spinner />}
                    {employees?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
                </div>
                <div className="d-flex justify-between">
                    {!isLoading && employees?.docs?.length > 0 && (
                        <>
                            <PaginationComponent
                                itemPerPage={employees.limit}
                                totalItems={employees.totalData}
                                paginate={onPageChange}
                                currentPage={currentPage}
                            />
                            <div>
                                <span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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

export default AppraisalTableList;