import React, { useEffect, useState, useMemo, forwardRef } from "react";

import moment from "moment";
import { Spinner, UncontrolledAlert } from "reactstrap";
import SimpleBar from "simplebar-react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";

import Head from "../../../layout/head/Head";
import Swal from "sweetalert2"
import Content from "../../../layout/content/Content";
import { debounce } from 'lodash';
import { useEmployeeListQuery } from "./employeeApi";
import { useScheduleCreateMutation, useScheduleListQuery } from "./scheduleApi";
import { findUpper, formatNumber, getAllDatesInMonth } from "../../../utils/Utils";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar, PreviewCard, BlockContent } from "../../../components/Component";

import "./index.css";
import ManageShift from "./manageShift";
import EditModal from "./editModal";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker text-center" type="text" value={value} onChange={onChange} />
  </div>
));

const ScheduleList = () => {
  const title = 'Schedule';

  const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
  const [scheduleCheckboxes, setScheduleCheckboxes] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [modal, setModal] = useState(false);
  const [month, setMonth] = useState(new Date());
  const [dates] = useState(getAllDatesInMonth(moment(month).year(), '01'));
  const [scheduless, setSchedules] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    workday: null,
    schedule: null,
    shift: null,
  });

  const [sm, updateSm] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })
  const [view, setView] = useState({
    edit: false,
    add: false,
    details: false,
  });

  const [createApi] = useScheduleCreateMutation();
  const { data: schedules, isFetching, refetch } = useScheduleListQuery({ month: moment(month).format('MM'), year: moment(month).year() });
  const { data: employees } = useEmployeeListQuery({
      page: 1,
      limit: 50,
      search: filterSearch
  });

  useEffect(() => {
    if (schedules) {
      setSchedules(schedules.schedules);
    }
  }, [schedules]);

  const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

  const deleteSchedule = () => {
    if(scheduleCheckboxes?.length > 0) {
      Swal.fire({
        title: `Delete Schedules?`,
        text: "You won't be able to revert this action",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes, Delete Schedules`,
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            setIsLoadingData(true);
            let response;  
              
            if (response.status) {
              setAlert({
                open: true,
                message: `Overtime Request has been Delete Schedules`,
                type: 'success',
              })
              await refetch();
            } else {
              setAlert({
                open: true,
                message: response.message,
                type: 'warning',
              })
            }
          } catch (error) {
            setAlert({
              open: true,
              message: err.message,
              type: 'danger',
            })
          } finally {
            setIsLoadingData(false);
          }
        }
      });
    } else {
      Swal.fire({
        title: `Please select Schedules?`,
        text: "Select the schedule below",
        icon: "warning",
        showCancelButton: false
      });
    }
  }

  // Function to handle checking/unchecking all employee checkboxes
  const onCheckboxAll = () => {
    // Check if all checkboxes are already checked
    const allChecked = employeeCheckboxes.length === employees?.docs?.length;
    const empsChecked = allChecked ? [] : employees?.docs?.map((data) => data.employee_id);
    setEmployeeCheckboxes(empsChecked);
  };

  const onScheduleCheckboxAll = () => {
    // Check if all checkboxes are already checked
    const allSchedChecked = scheduleCheckboxes.length === scheduless?.length;
    const schedChecked = allSchedChecked ? [] : scheduless?.map((data) => data.employee_id);
    setScheduleCheckboxes(schedChecked);
  };

  // Function to handle checking/unchecking an individual employee checkbox
  const onCheckboxSingle = (value) => {
    // Check if the checkbox corresponding to the given value is already checked
    const isChecked = employeeCheckboxes.includes(value);
    const updatedCheckboxes = isChecked
      ? employeeCheckboxes.filter((id) => id !== value)
      : [...employeeCheckboxes, value];
    setEmployeeCheckboxes(updatedCheckboxes);
  };

  // Function to handle checking/unchecking an individual employee checkbox
  const onScheduleCheckboxSingle = (value) => {
    // Check if the checkbox corresponding to the given value is already checked
    const isSchedChecked = scheduleCheckboxes.includes(value);
    const updatedSchedCheckboxes = isSchedChecked
      ? scheduleCheckboxes.filter((id) => id !== value)
      : [...scheduleCheckboxes, value];
    setScheduleCheckboxes(updatedSchedCheckboxes);
  };

  const onCreateSubmit = async () => {
    try {
      setIsLoadingData(true);
      let data = await createApi({
        year: moment(month).year(),
        month: moment(month).format('MM'),
        employees: employeeCheckboxes,
      }).unwrap();

      setAlert({
        open: true,
        message: data.message,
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
      setEmployeeCheckboxes([]);
      setIsLoadingData(false);
      toggle();
      // resetForm();
    }
  };

  // toggle function to view product details
  const toggle = (type) => {
    setView({
      edit: type === "edit" ? true : false,
      add: type === "add" ? true : false,
      shift: type === "shift" ? true : false,
    });
  };

  const onEditSchedule = (ev, item, schedule) => {
    ev.preventDefault();
    setFormData({
      ...formData, // Spread the existing formData state
      name: item.employee_name, // Update the 'name' field with the new value
      position: item.position_name,
      schedule: schedule // Update the 'name' field with the new value
    });
    setModal(true);
  }

  const onCloseModal = () => {
    setModal(false);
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
              <ul className="nk-block-tools g-3">
                <li className="nk-block-tools-opt">
                  <DatePicker
                    selected={month}
                    onChange={(date) => setMonth(date)}
                    dateFormat="MMMM yyyy"
                    showMonthYearPicker
                    showFullMonthYearPicker
                    customInput={<ExampleCustomInput />}
                    className="form-control date-picker text-center fw-bold"
                  />
                </li>
              </ul>
            </BlockHeadContent>
            <BlockHeadContent>
              <ul className="nk-block-tools g-3">
                <li className="nk-block-tools-opt">
                    <Button color="light" className="btn-text" onClick={() => {
                      toggle("shift");
                    }}>
                      Manage Shift
                    </Button>
                  </li>
              </ul>
            </BlockHeadContent>
          </BlockBetween>
          {alert.open && (
            <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
              <Icon name="check-circle" />
              {alert.message}
            </UncontrolledAlert>
          )}
        </BlockHead>

        {isFetching ? <div className="text-center py-5">
          <Spinner color="dark" />
        </div> : <Block>
          {scheduless?.length > 0 ? (
            <div className="card-stretch">
              <div className="card card-bordered border-bottom-0">
              <div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
              <div className="border p-1 mb-2 mx-1 row rounded">
                    <div className="col-md-2">
                        <div className="text-gray">Overview of Period</div>
                        <div className="fs-4">{moment(month).format("MMMM YYYY")}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Employee</div>
                        <div className="fs-4">{formatNumber(employees?.docs?.length ?? 0)}</div>
                    </div>
                    <div className="col-md-2">
                        <div className="text-gray">Total Open Shift</div>
                        <div className="fs-4">{formatNumber(scheduless.length ?? 0)}</div>
                    </div>
                    <div className="col-md-2 d-flex align-items-center">
                        <Link>See Report <Icon name="arrow-right" /></Link>
                    </div>
                </div>

							  <div className="card-title-group mx-1">
                  <div className="card-tools">
                    <ul className="nk-block-tools g-3">
                      <li>
                        <a
                          href="#export"
                          onClick={(ev) => {
                            deleteSchedule()
                          }}
                          className="btn btn-outline-light"
                        >
                          <Icon name="trash" />
                        </a>
                      </li>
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
                            onChange={filterSeachChanges}
                          />
                        </div>
                      </li>
                      <li>
                        <a
                          href="#export"
                          onClick={(ev) => {
                            ev.preventDefault();
                          }}
                          className="btn btn-white btn-outline-light"
                        >
                          <span>Export</span>
                        </a>
                      </li>
                      <li className="nk-block-tools-opt">
                        <Button color="primary" className="btn-text" onClick={() => {
                          toggle("add");
                        }}>
                          Add Employee
                        </Button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <DataTable className="table-schedule mt-0">
              <DataTableBody compact>
                <DataTableHead>
                  <DataTableRow size="sm">
                    <div className="d-flex align-center">
                      <div className="custom-control custom-control-sm custom-checkbox notext me-2">
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          id="sid"
                          onChange={() => onScheduleCheckboxAll()}
                        />
                        <label className="custom-control-label" htmlFor="sid"></label>
                      </div>
                      <div className="ms-1">
                        <span className="text-black fw-bold no-wrap">Employee Name</span>
                        <span className="sub-text">Position</span>
                      </div>
                    </div>
                  </DataTableRow>
                  {dates.map((date, idx) => (
                    <DataTableRow size="sm" key={idx}>
                      <span className="text-black fw-bold no-wrap">{moment(date).format('DD dddd')}</span>
                      <span className="sub-text">{moment(date).format('MMM YYYY')}</span>
                    </DataTableRow>
                  ))}
                </DataTableHead>
                {/*Head*/}
                {scheduless?.map((item, idx) => {
                  return (
                    <DataTableItem key={idx}>
                      <DataTableRow>                        
                          <div className="user-card">
                            <div className="custom-control custom-control-sm custom-checkbox notext me-2">
                              <input
                                type="checkbox"
                                className="custom-control-input"
                                defaultChecked={scheduleCheckboxes.includes(item.employee_id)}
                                id={item.employee_id}
                                key={Math.random()}
                                onChange={() => onScheduleCheckboxSingle(item.employee_id)}
                              />
                              <label className="custom-control-label" htmlFor={item.employee_id}></label>
                            </div>
                            <UserAvatar
                              theme={item.avatarBg}
                              className="sm"
                              text={findUpper(item.employee_name)}
                              image={item.image}
                            ></UserAvatar>
                            <div className="user-name">
                              <span className="tb-lead">{item.employee_name} <span className="text-muted fw-normal">{item.employee_nip}</span></span>
                              <span className="text-muted fw-normal no-wrap">{item.position_name}</span>
                            </div>
                          </div>
                      </DataTableRow>
                      {item.schedules.map((schedule, idx) => schedule.schedule_holiday ? (
                        // <DataTableRow size="lg" key={idx}>
                        //   {/* Empty Schedule */}
                        //   <Link onClick={(ev) => onEditSchedule(ev, item, schedule)}>
                        //   <div className="alert alert-primary px-2 w-150 text-center">
                        //     <Icon name="plus" />
                        //   </div>
                        //   </Link>
                        // </DataTableRow>
                        <DataTableRow size="lg" key={idx}>
                          {/* Overtime & Permit disable to modal edit or delete */}
                          <Link onClick={(ev) => onEditSchedule(ev, item, schedule)}>
                          <div className="alert alert-fill alert-light px-2 w-150">
                            {/* <strong>{schedule.schedule_start} - {schedule.schedule_end}</strong> */}
                            <strong>00.00 - 00.00</strong>
                            <div style={{lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden'}}><small>Day Off</small></div>
                          </div>
                          </Link>
                        </DataTableRow>
                      ) : (
                        <DataTableRow size="lg" key={idx}>
                          <Link onClick={(ev) => onEditSchedule(ev, item, schedule)}>
                          <div className="alert alert-pro alert-dim alert-primary px-2 w-150">
                            {/* <strong>{schedule.schedule_start} - {schedule.schedule_end}</strong> */}
                            <strong>08.00 - 17.00</strong>
                            <div style={{lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden'}}><small>Produksi Shif A</small></div>
                          </div>
                          </Link>
                        </DataTableRow>
                      ))}
                    </DataTableItem>
                  );
                })}
              </DataTableBody>
            </DataTable>
            </div>
          ) : (
            <Block className="">
							<div className="justify-center flex-column align-center">
								<div className="nk-block-image w-200px">
									<EmptyIcon />
								</div>
								<BlockContent>
									<div className="nk-block-content-head pb-4 px-lg-4 text-center">
										<h5>No Employee Open Shift!</h5>
										<p className="text-soft">
                    Employee open shift not exist in this month
										</p>
									</div>
								</BlockContent>
								<BlockContent className="flex-shrink-0">
									<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
										Add Employee
									</Button>
								</BlockContent>
							</div>
					</Block>
          )}
        </Block>}

        {/* <AddModal modal={modal.add} formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onFormSubmit} filterStatus={filterStatus} /> */}
        <SimpleBar
          className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${view.add ? "content-active" : ""
            }`}
        >
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Add Employee</BlockTitle>
              <BlockDes>
                <p>Select employee to add open shift</p>
              </BlockDes>
            </BlockHeadContent>
          </BlockHead>
          <Block>
            <Row className="g-3">
              <Col size="12">
                <div className="form-control-wrap mb-2">
                  <div className="form-icon form-icon-right">
                    <Icon name="search"></Icon>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    id="default-04"
                    placeholder="Search Name or NIP"
                    onChange={(e) => filterSeachChanges(e)}
                  />
                </div>
                <DataTable className="card-stretch table-employee-open-shift">
                  <DataTableBody compact>
                    <DataTableHead>
                      <DataTableRow className="nk-tb-col-check">
                        <div className="custom-control custom-control-sm custom-checkbox notext">
                          <input
                            type="checkbox"
                            className="custom-control-input"
                            onChange={() => onCheckboxAll()}
                            id="uid"
                          />
                          <label className="custom-control-label" htmlFor="uid"></label>
                        </div>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black fw-bold">Employee</span>
                      </DataTableRow>
                    </DataTableHead>
                    {/*Head*/}
                    {schedules && employees?.docs?.map((item, idx) => (
                      <DataTableItem key={idx}>
                        <DataTableRow className="nk-tb-col-check">
                          <div className="custom-control custom-control-sm custom-checkbox notext">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              defaultChecked={employeeCheckboxes.includes(item.employee_id)}
                              id={item.employee_id}
                              key={Math.random()}
                              onChange={() => onCheckboxSingle(item.employee_id)}
                            />
                            <label className="custom-control-label" htmlFor={item.employee_id}></label>
                          </div>
                        </DataTableRow>
                        <DataTableRow>
                          <label className="" htmlFor={item.employee_id}>
                            <div className="user-card">
                              <UserAvatar
                                theme={item.avatarBg}
                                className="sm"
                                text={findUpper(item.employee_name)}
                                image={item.image}
                              ></UserAvatar>
                              <div className="user-name">
                                <span className="tb-lead">{item.employee_name} <span className="text-muted fw-normal">{item.employee_nip}</span></span>
                                <span className="text-muted fw-normal">{item.position_name}</span>
                              </div>
                            </div>
                          </label>
                        </DataTableRow>
                      </DataTableItem>
                    ))}

                  </DataTableBody>
                </DataTable>
              </Col>

              <Col size="12">
                <Button color="primary" type="button" disabled={isLoadingData} onClick={onCreateSubmit}>
                  {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                </Button>
              </Col>
            </Row>
          </Block>
        </SimpleBar>

        <ManageShift toggle={view.shift} />

        <EditModal modal={modal} formData={formData} setFormData={setFormData} closeModal={onCloseModal} />

        {(view.add || view.shift) && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment>
  );
};
export default ScheduleList;
