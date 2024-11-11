import React, { useMemo, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ModalEdit from "./ModalEdit";
import Head from "../../../layout/head/Head";
import { formatTime } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useShiftListQuery } from "../schedule/shift/shiftApi";
import { useAttendanceCreateMutation, useAttendanceListQuery } from "./attendanceApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

import "./index.css";
import ModalView from "./viewModal";

import L from "leaflet";

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png",
});

import 'leaflet/dist/leaflet.css';
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const AttendanceList = () => {
  const title = 'Attendance';
  const { canAccess } = useAccess();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterShiftTemp, setFilterShiftTemp] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [filterDate, setFilterDate] = useState(new Date());
  const [filterShift, setFilterShift] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [modalView, setModalView] = useState(false);
  const [selectedRow, setSelectedRow] = useState({});
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [view, setView] = useState({ edit: false, add: false, details: false });
  const [formData, setFormData] = useState({
    id: '', // employeeId
    employeeId: '',
    name: '',
    date: moment(filterDate),
    shift: '',
    start: null,
    end: null,
  });

  const { data: shifts } = useShiftListQuery();
  const [createAttendanceApi] = useAttendanceCreateMutation();
  const { data: attendances, isFetching, isLoading, refetch } = useAttendanceListQuery({
    page: currentPage,
    limit: itemPerPage,
    date: moment(filterDate).format('Y-MM-DD'),
    shift: filterShift?.map((pos) => pos.value) ?? null,
    search: filterSearch,
  });

  const filterSearchChanges = useMemo(() => {
    return debounce((e) => setFilterSearch(e.target.value), 300);
  }, []);

  const onSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);

      await createAttendanceApi({
        id: submitData.id,
        date: moment(filterDate).format('Y-MM-DD'),
        clockIn: moment(submitData.start).format('HH:mm:ss'),
        clockOut: moment(submitData.end).format('HH:mm:ss'),
        shift: submitData.shift.value,
      }).unwrap();

      setAlert({
        open: true,
        message: 'Attendance Has Been Corrected',
        type: 'success',
      })
    } catch (err) {
      setAlert({
        open: true,
        message: err?.data?.data ?? err.message,
        type: 'danger',
      })
    } finally {
      await refetch();
      setIsLoadingData(false);
      toggle();
    }
  };

  const onFilterDropdownApply = () => {
    setFilterShift(filterShiftTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterShift([]);
    setFilterShiftTemp([]);
  }

  // toggle function to view product details
  const toggle = (type) => {
    setView({
      edit: type === "edit" ? true : false,
      add: type === "add" ? true : false
    });
  };

  const onEditAttendance = (ev, item) => {
    ev.preventDefault();
    setFormData({
      id: item.employee_id,
      name: item.employee_name,
      shift: item.shift_id ? { label: item.shift_name_label, value: item.shift_id, overnight: item.shift_overnight } : '',
      start: item.attendance_in ? moment(item.attendance_in, 'hh:mm:ss').toDate() : new Date(),
      end: item.attendance_out ? moment(item.attendance_out, 'hh:mm:ss').toDate() : new Date(),
    });
    toggle("add");
  }

  const onViewAttendance = (e, attendance) => {
    e.preventDefault();
    setModalView(true);
    setSelectedRow(attendance);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  return canAccess('attendance_view') ? (
    <>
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

            </BlockHeadContent>
          </BlockBetween>
          {alert.open && (
            <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
              <Icon name="check-circle" />
              {alert.message}
            </UncontrolledAlert>
          )}
        </BlockHead>

        <Block>
          <div className="card-stretch">
            <div className="card card-bordered border-bottom-0">
              <div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
                <div className="border p-1 mb-2 mx-1 row rounded">
                  <div className="col-md-2">
                    <div className="text-gray">Overview today</div>
                    <div className="fs-4">{moment(filterDate).format("DD MMMM YYYY")}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">Employee</div>
                    <div className="fs-4">{formatNumber(attendances?.totalData ?? 0)}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">Present</div>
                    <div className="fs-4">{formatNumber(attendances?.totalPresent ?? 0)}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">On time</div>
                    <div className="fs-4">{formatNumber(attendances?.totalOnTime ?? 0)}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">Late</div>
                    <div className="fs-4">{formatNumber(attendances?.totalLate ?? 0)}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">Permit</div>
                    <div className="fs-4">{formatNumber(attendances?.totalPermit ?? 0)}</div>
                  </div>
                  <div className="col-md-1">
                    <div className="text-gray">Leave</div>
                    <div className="fs-4">{formatNumber(attendances?.totalLeave ?? 0)}</div>
                  </div>
                  <div className="col-md-1 d-flex align-items-center">
                    <Link>See Report <Icon name="arrow-right" /></Link>
                  </div>
                </div>
                <div className="card-title-group mx-1">
                  <div className="card-tools">
                    <ul className="nk-block-tools g-3">
                      <li>
                        <DatePicker
                          selected={filterDate}
                          onChange={(date) => setFilterDate(date)}
                          dateFormat="dd MMMM yyyy"
                          className="form-control date-picker text-center fw-bold"
                        />
                      </li>
                      {attendances?.holiday && (
                        <li>
                          <Badge color="warning" >
                            Holiday
                          </Badge>
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="card-tools">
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
                            onChange={filterSearchChanges}
                          />
                        </div>
                      </li>
                      <li>
                        <div className="form-inline flex-nowrap gx-3">
                          <div className="form-wrap">
                            <RSelect
                              isMulti
                              options={shifts?.map((shift) => ({ label: `${shift.shift_name} (${moment(shift.shift_start, 'HH:mm:ss').format('HH:mm A')} - ${moment(shift.shift_end, 'HH:mm:ss').format('HH:mm A')})`, value: shift.shift_id }))}
                              className="w-250px"
                              placeholder="Select Shift"
                              value={filterShiftTemp}
                              onChange={(val) => setFilterShiftTemp(val)}
                            />
                          </div>
                          <div className="btn-wrap">
                            <span className="d-none d-md-block">
                              <Button
                                disabled={filterShiftTemp.length == 0}
                                color="light"
                                outline
                                className="btn-dim"
                                onClick={() => onFilterDropdownApply()}
                              >
                                Apply
                              </Button>
                              {(filterShift.length > 0) && <Button
                                color="danger"
                                outline
                                className="btn ms-1"
                                onClick={() => onFilterDropdownReset()}
                              >
                                Reset
                              </Button>}
                            </span>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <DataTable className="table-attendance mt-0">
              <DataTableBody compact>
                <DataTableHead>
                  <DataTableRow size="sm">
                    <div className="d-flex align-center">
                      <div className="ms-1">
                        <span className="text-black fw-bold no-wrap">Employee</span>
                        <span className="sub-text">Position</span>
                      </div>
                    </div>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">NIP</span>
                  </DataTableRow>
                  <DataTableRow size="lg" className="text-center">
                    <span className="text-black fw-bold no-wrap text-center">Shift</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Schedule In</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Schedule Out</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Clock In</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Clock Out</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Present?</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Late?</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Overtime?</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Permit?</span>
                  </DataTableRow>
                  <DataTableRow size="sm" className="text-center">
                    <span className="text-black fw-bold no-wrap">Input By</span>
                  </DataTableRow>
                  <DataTableRow size="sm text-center">
                    <span className="text-black fw-bold no-wrap">Actions</span>
                  </DataTableRow>
                </DataTableHead>
                {/*Head*/}
                {!isFetching && attendances?.docs?.map((item) => {
                  let classRow = '';

                  switch (item.shift_name) {
                    case 'Day Off':
                      classRow = 'bg-light';
                      break;
                    case 'On Permit':
                    case 'On Leave':
                      classRow = 'bg-info';
                      break;
                    default:
                      classRow = '';
                      break;
                  }

                  return (
                    <DataTableItem key={item.employee_id} className={classRow}>
                      <DataTableRow className={classRow}>
                        <div className="user-card">
                          <UserAvatar
                            theme={item.avatarBg}
                            className="sq"
                            text={findUpper(item.employee_name)}
                            image={item.employee_image}
                          />
                          <div className="user-name">
                            <span className="tb-lead">{item.employee_name}</span>
                            <span className="text-muted fw-normal no-wrap">{item.position_name}</span>
                          </div>
                        </div>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead text-center ">{item.employee_nip}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center fw-medium ff-italic">{item.shift_name}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">{item.shift_in ? moment(item.shift_in, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">{item.shift_out ? moment(item.shift_out, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">{item.attendance_in ? moment(item.attendance_in, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">{item.attendance_out ? moment(item.attendance_out, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
                        {item.shift_overnight == 1 && (
                          <small className="tb-lead text-muted nowrap text-center">(Overnight)</small>
                        )}
                      </DataTableRow>
                      <DataTableRow size="sm">
                        {item.attendance_present == 1 && (
                          <span className="tb-lead nowrap text-center fs-5">
                            <Icon name="check-circle" />
                          </span>
                        )}
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">{item.attendance_late > 0 ? formatTime(item.attendance_late) : ''}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        {item.attendance_overtime == 1 && (
                          <span className="tb-lead nowrap text-center fs-5">
                            <Icon name="check-circle" />
                          </span>
                        )}
                      </DataTableRow>
                      <DataTableRow size="sm">
                        {item.attendance_permit == 1 && (
                          <span className="tb-lead nowrap text-center fs-5">
                            <Icon name="check-circle" />
                          </span>
                        )}
                      </DataTableRow>
                      <DataTableRow size="sm text-center">
                        {item.attendance_present == 1 && (
                          <>
                            {item.attendance_checkin_latitude != null ? (
                              <Badge color="info">Employee</Badge>
                            ) : (
                              <Badge color="light">Admin</Badge>
                            )}
                          </>
                        )}
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-end">
                          {item.attendance_checkin_latitude != null && (
                            <Link className="btn btn-outline-light btn-xs me-1" onClick={(ev) => onViewAttendance(ev, item)}>View</Link>
                          )}
                          {canAccess('attendance_edit') && (
                            <Link className="btn btn-outline-danger btn-xs" onClick={(ev) => onEditAttendance(ev, item)}>Edit</Link>
                          )}
                        </span>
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
                    <>
                      <PaginationComponent
                        itemPerPage={attendances.limit}
                        totalItems={attendances.totalData}
                        paginate={onPageChange}
                        currentPage={currentPage}
                      />
                      <div>
                        <span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (attendances?.totalData) ? formatNumber(attendances?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(attendances?.totalData ?? 0) : 0}</span>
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
            </DataTable>
          </div>
        </Block>

        <ModalEdit
          open={view.add}
          date={moment(filterDate)}
          nextDate={moment(filterDate).add(1, 'days')}
          formData={formData}
          setFormData={setFormData}
          isLoading={isLoadingData}
          onSubmit={onSubmit}
        />
        <ModalView
          open={modalView}
          data={selectedRow}
          closeModal={() => {
            setModalView(false);
            setTimeout(() => {
              setSelectedRow({});
            }, 200)
          }}
        />
        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </>
  ) : (
    <AccessDenied />
  );
};
export default AttendanceList;
