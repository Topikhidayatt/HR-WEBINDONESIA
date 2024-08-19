import { useEffect, useState } from "react";

import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { findUpper, formatNumber } from "../../../../utils/Utils";
import { useEmployeeNonactiveListQuery } from "./employeeNonactiveApi";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "../../../../components/Component";
import useAccess from "../../../../utils/access";

const EmployeeNonactiveList = ({ company, branch, position, search, reloadData, setReloadData }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const navigate = useNavigate();
    const { canAccess } = useAccess();

    useEffect(() => {
        if (reloadData) {
            refetch();
            setReloadData(false);
        }
    }, [reloadData]);

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const handleView = (id) => {
        navigate('/hr/employee/nonactiveview', { state: { id } });
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const { data: employees, isLoading, isFetching, refetch } = useEmployeeNonactiveListQuery({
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
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(employees?.totalEmployee ?? 0)}</div>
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
                        <span className="sub-text">Non-active Date</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Status</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                        <span className="sub-text">Note</span>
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
                                <span>{moment(item.employee_active_end, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <Badge color="secondary">{item.non_active_status_name}</Badge>
                            </DataTableRow>
                            <DataTableRow size="sm">
                                <span>{item.employee_non_active_note}</span>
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

export default EmployeeNonactiveList;