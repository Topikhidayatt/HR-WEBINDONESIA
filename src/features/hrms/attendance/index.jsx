import React, { useEffect, useState } from "react";

import moment from 'moment';
import download from 'downloadjs';
import DatePicker from "react-datepicker";
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useAttendanceExportCsvMutation, useAttendanceExportExcelMutation, useLazyAttendanceListQuery } from "./attendanceApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

const AttendanceList = () => {
  const title = 'Attendance';
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [attendances, setAttendances] = useState([]);
  const [branches, setBranches] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [filterCompTemp, setFilterCompTemp] = useState(null);
  const [filterComp, setFilterComp] = useState(null);
  const [filterBranchTemp, setFilterBranchTemp] = useState(null);
  const [filterBranch, setFilterBranch] = useState(null);
  const [filterPeriode, setFilterPeriode] = useState(new Date());
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  // API
  const { data } = useCompanyMiscListQuery();
  const [getAttendanceApi] = useLazyAttendanceListQuery();
  const [exportCsvApi] = useAttendanceExportCsvMutation();
  const [exportExcelApi] = useAttendanceExportExcelMutation();

  useEffect(() => {
    if (data) {
      setCompanies(data);
    }
  }, [data]);

  useEffect(() => {
    if (filterBranch) {
      getDataAttendance();
    }
  }, [filterBranch, filterPeriode, currentPage, itemPerPage]);


  const getDataAttendance = async () => {
    try {
      setIsLoading(true);
      const response = await getAttendanceApi({
        page: currentPage,
        limit: itemPerPage,
        periode: moment(filterPeriode).format('YYYY-MM'),
        company: filterComp.value,
        branch: filterBranch.value,
      }).unwrap();
      setAttendances(response);
    } catch (error) {
      console.log('ERROR DISINI');
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setIsLoading(false);
    }
  }

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          periode: moment(filterPeriode).format('YYYY-MM'),
          company: filterComp?.map((pos) => pos.value) ?? null,
          branch: filterBranch?.map((pos) => pos.value) ?? null,
        });
        download(data, 'attendance.xlsx');
      } else {
        const { data } = await exportCsvApi({
          periode: moment(filterPeriode).format('YYYY-MM'),
          company: filterComp?.map((pos) => pos.value) ?? null,
          branch: filterBranch?.map((pos) => pos.value) ?? null,
        });
        download(data, 'attendance.csv');
      }

    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingExport(false);
    }
  }

  const onFilterApply = async () => {
    setFilterBranch(filterBranchTemp);
    setFilterComp(filterCompTemp);
  }

  const onFilterReset = () => {
    setFilterBranch(null);
    setFilterBranchTemp(null);
    setFilterCompTemp(null);
    setFilterComp(null);
    setBranches([]);
    setAttendances([]);
  }

  const onFilterCompanyChange = (val) => {
    setCurrentPage(1);
    setBranches(val.branches);
    setFilterBranchTemp(null);
    setFilterCompTemp(val);

    setFilterBranch(null);
    setAttendances([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const viewDetail = (e, data) => {
    e.preventDefault();
    navigate('/payroll/attendance/view', { state: { data, period: filterPeriode } });
  }

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
                {title}
              </BlockTitle>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <div className="toggle-expand-content">
                  <ul className="nk-block-tools g-3">
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
                            className="w-250px"
                            placeholder="Select Company"
                            value={filterCompTemp}
                            onChange={(val) => onFilterCompanyChange(val)}
                          />
                        </div>
                        <div className="form-wrap">
                          <RSelect
                            isDisabled={branches.length == 0}
                            options={branches?.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                            className="w-250px"
                            placeholder="Select Branch"
                            value={filterBranchTemp}
                            onChange={(val) => setFilterBranchTemp(val)}
                          />
                        </div>
                        <div className="form-wrap">
                          <DatePicker
                            selected={filterPeriode}
                            onChange={(date) => setFilterPeriode(date)}
                            dateFormat="MMMM yyyy"
                            showMonthYearPicker
                            showFullMonthYearPicker
                            className="form-control date-picker"
                          />
                        </div>
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterCompTemp == null || filterBranchTemp == null}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={async () => await onFilterApply()}
                            >
                              Apply
                            </Button>
                            {(filterComp && filterBranch) && (
                              <Button
                                color="danger"
                                outline
                                className="btn-dim ms-1"
                                onClick={() => onFilterReset()}
                              >
                                Reset
                              </Button>
                            )}
                          </span>
                        </div>
                      </div>
                    </li>
                    {(filterComp && filterBranch) && (
                      <li>
                        <UncontrolledDropdown>
                          <DropdownToggle tag="a" className="btn btn-light">
                            {isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
                          </DropdownToggle>
                          <DropdownMenu end className="dropdown-menu-xs">
                            <ul className="link-check">
                              <li>
                                <DropdownItem
                                  tag="a"
                                  href="#dropdownitem"
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                    handleExport('excel');
                                  }}
                                >
                                  Export to Excel
                                </DropdownItem>
                              </li>
                              <li>
                                <DropdownItem
                                  tag="a"
                                  href="#dropdownitem"
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                    handleExport('csv');
                                  }}
                                >
                                  Export to CSV
                                </DropdownItem>
                              </li>
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
          {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
            <Icon name="check-circle" />
            {alert.message}
          </UncontrolledAlert>}
        </BlockHead>
        {(filterBranch && filterComp) && <Block>
          <DataTable className="card-stretch">
            <DataTableBody compact>
              <DataTableHead>
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Present</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Holiday</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Absent</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Leave</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Permit</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Overtime</span>
                </DataTableRow>

                <DataTableRow size="md">
                  <span className="sub-text">Late</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead >
              {!isLoading && attendances.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow>
                      <Link
                        onClick={(ev) => viewDetail(ev, item)}
                        className="project-title"
                      >
                        <div className="user-card">
                          <UserAvatar
                            theme={item.avatarBg}
                            className="xs"
                            text={findUpper(item.employee_name)}
                            image={item.image}
                          ></UserAvatar>
                          <div className="user-name">
                            <span className="tb-lead">{item.employee_name}</span>
                            <span className="text-muted fw-normal">{item.position_name}</span>
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span className="tb-lead">{item.employee_nip}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.attendance_present} Days</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.attendance_holiday} Days</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.attendance_absent} Day</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.attendance_permit} Day</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.attendance_permit} Day</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.attendance_overtimes == '0 hours 0 minutes' ? '-' : item.attendance_overtimes}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.attendance_late == '0 hours 0 minutes' ? '-' : item.attendance_late}</span>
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
                                <li>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="eye"></Icon>
                                    <span>View Detail</span>
                                  </DropdownItem>
                                </li>
                                {item.status !== "Suspend" && (
                                  <React.Fragment>
                                    <li className="divider"></li>
                                    <li onClick={() => { }}>
                                      <DropdownItem
                                        tag="a"
                                        href="#suspend"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                        }}
                                      >
                                        <Icon name="check-round"></Icon>
                                        <span>Checked</span>
                                      </DropdownItem>
                                    </li>
                                  </React.Fragment>
                                )}
                              </ul>
                            </DropdownMenu>
                          </UncontrolledDropdown>
                        </li>
                      </ul>
                    </DataTableRow>
                  </DataTableItem>
                );
              })}
            </DataTableBody >

            <div className="card-inner py-2">
              <div className="text-center">
                {isLoading && <Spinner />}
                {attendances?.docs?.length == 0 && <span className="text-silent">No employee attendances found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && attendances?.docs?.length > 0 && (
                  <PaginationComponent
                    itemPerPage={attendances.limit}
                    totalItems={attendances.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (attendances?.totalData) ? (attendances?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(attendances?.totalData ?? 0) : 0}</span>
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
              </div>
            </div>
          </DataTable >
        </Block>}
      </Content >
    </React.Fragment >
  );
};
export default AttendanceList;
