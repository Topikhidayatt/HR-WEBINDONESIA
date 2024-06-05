import { useEffect, useState } from "react";

import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { useEmployeeListQuery } from "./employeeApi";
import { findUpper, formatNumber } from "../../../../utils/Utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "../../../../components/Component";

const EmployeeActiveList = ({ company, branch, position, search, reloadData, setReloadData }) => {
    const navigate = useNavigate();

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
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(employees?.totalEmployee ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">New Hire</div>
                        <div className="fs-4">{formatNumber(employees?.newEmployee ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Leaving</div>
                        <div className="fs-4">{formatNumber(employees?.employeeLeaving ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Active ESS Login</div>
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
                        <span className="sub-text">Join Date</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">End Date</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">PTKP</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Last Active</span>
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
                            <DataTableRow>
                                <span>{moment(item.employee_start_join, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span>{moment(item.employee_end_contract, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                <span>{item.status_name}</span>
                            </DataTableRow>
                            <DataTableRow size="md">
                                {item.employee_last_active ? moment(item.employee_last_active, 'YYYY-MM-DD').format('llll') : '-'}
                                <span></span>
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
                                                    <li onClick={() => { }}>
                                                        <DropdownItem
                                                            tag="a"
                                                            href="#suspend"
                                                            onClick={(ev) => {
                                                                ev.preventDefault();
                                                            }}
                                                        >
                                                            <Icon name="repeat"></Icon>
                                                            <span>Transfer</span>
                                                        </DropdownItem>
                                                    </li>
                                                    <li onClick={() => { }}>
                                                        <DropdownItem
                                                            tag="a"
                                                            href="#suspend"
                                                            onClick={(ev) => {
                                                                ev.preventDefault();
                                                            }}
                                                        >
                                                            <Icon name="cross-c"></Icon>
                                                            <span>Deactivate</span>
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