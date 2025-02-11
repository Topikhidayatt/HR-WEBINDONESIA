import { useEffect, useState } from "react";

import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown, Badge } from "reactstrap";

import { useEmployeeListQuery } from "./employeeApi";
import { findUpper, formatNumber } from "../../../../utils/utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar, UserGroup, Progress } from "../../../../components/Component";
import useAccess from "../../../../utils/access";

const EmployeeActiveList = ({ company, branch, position, search, reloadData, setReloadData }) => {
    const navigate = useNavigate();
    const { canAccess } = useAccess();

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);

    useEffect(() => {
        if (reloadData) {
            refetch();
            setReloadData(false);
        }
    }, [reloadData]);

    useEffect(() => {
        setCurrentPage(1);
    }, [company, branch, position, search]);

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const handleView = (id) => {
        navigate('/hr/employee/activeview', { state: { id } });
    }

    const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
        page: currentPage,
        limit: itemPerPage,
        position: position?.map((pos) => pos.value) ?? null,
        company: company?.value ?? null,
        branch: branch?.value ?? null,
        search: search
    });

    return (
        <>
            <div className="card-inner overview-card position-relative card-tools-toggle">
                <div className="border p-1 mx-0 row rounded">
                    <div className="col-md-2">
                        <div className="text-gray">Overview of Period</div>
                        <div className="fs-4">{moment().format("MMMM YYYY")}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Task</div>
                        <div className="fs-4">{formatNumber(employees?.totalEmployee ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Todo</div>
                        <div className="fs-4">{formatNumber(employees?.newEmployee ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">In Progress</div>
                        <div className="fs-4">{formatNumber(employees?.employeeLeaving ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Completed</div>
                        <div className="fs-4">{formatNumber(employees?.activeESS ?? 0)}</div>
                    </div>
                    <div className="col-md-2 d-flex align-items-center">
                        <Link
                            onClick={(e) => {
                                e.preventDefault();
                                navigate('/report/employee')
                            }}
                        >
                            See Report <Icon name="arrow-right" />
                        </Link>
                    </div>
                </div>
            </div>

            <DataTableBody compact>
                <DataTableHead>
                    <DataTableRow size="md">
                        <span className="sub-text">Task</span>
                    </DataTableRow>
                    <DataTableRow>
                        <span className="sub-text">Description</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Assignee</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Due Date</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="sub-text">Priority</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Progress</span>
                    </DataTableRow>
                    <DataTableRow></DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Status</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text"></span>
                    </DataTableRow>
                </DataTableHead>

                {/*Head*/}
                {!isFetching && employees.docs?.map((item) => {
                    return (
                        <DataTableItem key={item.employee_id}>
                            <DataTableRow>
                                <Link
                                    className={!canAccess('employee_detail') && 'unclickable'}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        canAccess('employee_detail') && handleView(item.employee_id)
                                    }}
                                >
                                    <span className="tb-lead">Survey Lokasi Project</span>
                                </Link>
                            </DataTableRow>
                            <DataTableRow>
                                <span className="sub-text">Lorem ipsum dolor sit amet vibrusorius apen dunior...</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <UserGroup>
                                    <UserAvatar
                                        theme="primary"
                                        className="circle xs"
                                        text="AB"
                                        image={item.employee_image}
                                    />
                                    <UserAvatar
                                        theme="warning"
                                        className="circle xs"
                                        text="FD"
                                        image={item.employee_image}
                                    />
                                    <UserAvatar
                                        theme="success"
                                        className="circle xs"
                                        text="KH"
                                        image={item.employee_image}
                                    />
                                </UserGroup>
                            </DataTableRow>
                            <DataTableRow>
                                <span>{moment(item.employee_start_join, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span><Badge className="badge-dim" color="dark">Medium</Badge></span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span><Progress className="progress-bar progress-md rounded-pill bg-light" color="info" value="50">50%</Progress></span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span className="sub-text">50%</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span><Badge className="badge-dot" color="primary">In Progress</Badge></span>
                            </DataTableRow>
                            <DataTableRow className="nk-tb-col-tools">
                                {canAccess('employee_detail') && (
                                    <ul className="nk-tb-actions gx-1">
                                        <li>
                                            <UncontrolledDropdown>
                                                <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                    <Icon name="more-h"></Icon>
                                                </DropdownToggle>
                                                <DropdownMenu end>
                                                    <ul className="link-list-opt no-bdr">
                                                        <li onClick={() => { }}>
                                                            <DropdownItem
                                                                tag="a"
                                                                href="#suspend"
                                                                onClick={(ev) => {
                                                                    ev.preventDefault();
                                                                }}
                                                            >
                                                                <Icon name="eye"></Icon>
                                                                <span>Detail</span>
                                                            </DropdownItem>
                                                        </li>
                                                    </ul>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>
                                        </li>
                                    </ul>
                                )}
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

export default EmployeeActiveList;