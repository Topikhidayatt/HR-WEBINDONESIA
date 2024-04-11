import React, { useState } from "react";

import moment from 'moment';
import { Link, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";
import download from 'downloadjs';

import AddModal from './addModal';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useAttendanceCreateMutation, useAttendanceExportCsvMutation, useAttendanceExportExcelMutation, useAttendanceListQuery } from "./attendanceApi";
import { usePositionListQuery } from "../../../utils/miscRegionalApi";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

const AttendanceList = () => {
  const title = 'Attendance';

  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [filterPeriode, setFilterPeriode] = useState(new Date());
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const navigate = useNavigate();

  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [formData, setFormData] = useState({
    employee: "",
    date: "",
    type: { label: 'Present', value: 1 },
    checkin: "",
    checkout: "",
    absenType: "",
    absentNote: "",
  });

  // API
  const { data: positions } = usePositionListQuery();
  const { data: attendances, isLoading, isFetching, refetch } = useAttendanceListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch,
    periode: moment(filterPeriode).format('YYYY-MM'),
    position: filterPos?.map((pos) => pos.value) ?? null,
  });
  const [attendanceCreateApi] = useAttendanceCreateMutation();
  const [exportCsvApi] = useAttendanceExportCsvMutation();
  const [exportExcelApi] = useAttendanceExportExcelMutation();

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          search: filterSearch,
          periode: moment(filterPeriode).format('YYYY-MM'),
          position: filterPos?.map((pos) => pos.value) ?? null,
        });
        download(data, 'attendance.xlsx');
      } else {
        const { data } = await exportCsvApi({
          search: filterSearch,
          periode: moment(filterPeriode).format('YYYY-MM'),
          position: filterPos?.map((pos) => pos.value) ?? null,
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

  const onFilterPositionApply = () => {
    setFilterPos(filterPosTemp);
  }

  const onFilterPositionReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const onCreateSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);
      const { employee, date, type, checkin, checkout, absentType, absentNote } = submitData;

      let response = await attendanceCreateApi({
        employeeId: employee.value,
        date,
        type: type.value,
        checkin: moment(checkin).format('HH:mm'),
        checkout: moment(checkout).format('HH:mm'),
        absenType: absentType?.value,
        absentNote
      }).unwrap();

      console.log(response);

      setAlert({
        open: true,
        message: response.message,
        type: 'success',
      })
    } catch (err) {
      setAlert({
        open: true,
        message: err?.data?.message ?? err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const resetForm = () => {
    setFormData({
      employee: "",
      date: "",
      type: { label: 'Present', value: 1 },
      checkin: "",
      checkout: "",
      absenType: "",
      absentNote: "",
    });
  }

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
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
                      <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          placeholder="Search Name or NIP"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li>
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
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">

                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                            className="w-250px"
                            placeholder="Filter Position"
                            value={filterPosTemp}
                            onChange={(val) => setFilterPosTemp(val)}
                          />
                        </div>
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterPosTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterPositionApply()}
                            >
                              Apply
                            </Button>
                            {filterPos.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn-dim ms-1"
                              onClick={() => onFilterPositionReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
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
                    <li className="btn-toolbar-sep"></li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                        Add
                      </Button>
                    </li>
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

        <Block>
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
              </DataTableHead>

              {/*Head*/}
              {!isFetching && attendances.docs?.map((item) => {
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

            </DataTableBody>

            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {attendances?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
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
      </Content>
    </React.Fragment>
  );
};
export default AttendanceList;
