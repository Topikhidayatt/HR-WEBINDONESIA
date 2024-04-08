import React, { useEffect, useState, useMemo } from "react";

import moment from "moment";
import { Spinner, UncontrolledAlert } from "reactstrap";
import SimpleBar from "simplebar-react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { debounce } from 'lodash';
import { useEmployeeListQuery } from "./employeeApi";
import { useScheduleCreateMutation, useScheduleListQuery } from "./scheduleApi";
import { findUpper, getAllDatesInMonth } from "../../../utils/Utils";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar, PreviewCard, BlockContent } from "../../../components/Component";

import "./index.css";

const ScheduleList = () => {
  const title = 'Schedule';

  const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [month, setMonth] = useState(new Date());
  const [dates] = useState(getAllDatesInMonth(moment(month).year(), '01'));
  const [scheduless, setSchedules] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");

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
  const { data: employees, isLoading, isEmployeeFetching, employeeRefetch } = useEmployeeListQuery({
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

  // Function to handle checking/unchecking all employee checkboxes
  const onCheckboxAll = () => {
    // Check if all checkboxes are already checked
    const allChecked = employeeCheckboxes.length === employees?.docs?.length;
    const empsChecked = allChecked ? [] : employees?.docs?.map((data) => data.employee_id);
    setEmployeeCheckboxes(empsChecked);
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
      // setModal({ edit: false }, { add: false });
    }
  };


  // toggle function to view product details
  const toggle = (type) => {
    setView({
      edit: type === "edit" ? true : false,
      add: type === "add" ? true : false,
      details: type === "details" ? true : false,
    });
  };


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
              {(schedules && (scheduless.length > 0 || employees?.docs?.length > 0)) && (
                <BlockDes className="text-soft">
                  <p>Total Open Shift {scheduless.length} / {employees?.docs?.length} Employee.</p>
                </BlockDes>
              )}
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="menu-alt-r"></Icon>
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li className="nk-block-tools-opt">
                      <DatePicker
                        selected={month}
                        onChange={(date) => setMonth(date)}
                        dateFormat="MMMM yyyy"
                        showMonthYearPicker
                        showFullMonthYearPicker
                        className="form-control date-picker"
                      />
                    </li>
                    {scheduless.length > 0 && (
                    <>
                      <li>
                        <a
                          href="#export"
                          onClick={(ev) => {
                            ev.preventDefault();
                          }}
                          className="btn btn-white btn-outline-light"
                        >
                          <Icon name="download-cloud"></Icon>
                          <span>Export</span>
                        </a>
                      </li>
                      <li className="nk-block-tools-opt">
                        <Button color="primary" className="btn-text" onClick={() => {
                          toggle("add");
                        }}>
                          Add Schedule
                        </Button>
                      </li>
                    </>
                    )}
                  </ul>
                </div>
              </div>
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
            <DataTable className="card-stretch table-schedule">
              <DataTableBody compact>
                <DataTableHead>
                  <DataTableRow size="sm">
                    <div className="nk-fmg-search">
                      <Icon name="search"></Icon>
                      <input
                        type="text"
                        className="form-control border-transparent form-focus-none"
                        placeholder="Search Employee"
                      />
                    </div>
                  </DataTableRow>

                  {dates.map((date) => (
                    <DataTableRow size="sm">
                      <span className="text-black fw-bold no-wrap">{moment(date).format('DD dddd')}</span>
                      <span className="sub-text">{moment(date).format('MMM YYYY')}</span>
                    </DataTableRow>
                  ))}
                </DataTableHead>
                {/*Head*/}
                {scheduless?.map((item) => {
                  return (
                    <DataTableItem key={item.id}>
                      <DataTableRow>
                        <Link to={`/user-details-regular/${item.id}`}>
                          <div className="user-card">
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
                        </Link>
                      </DataTableRow>
                      {item.schedules.map((schedule) => (
                        <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>{schedule.schedule_start} - {schedule.schedule_end}</strong>
                          </div>
                        </DataTableRow>
                      ))}
                    </DataTableItem>
                  );
                })}
              </DataTableBody>
            </DataTable>
          ) : (
            <Block className="">
							<div className="justify-center flex-column align-center">
								<div className="nk-block-image w-200px">
									<EmptyIcon />
								</div>
								<BlockContent>
									<div className="nk-block-content-head pb-4 px-lg-4 text-center">
										<h5>Schedule not already exist!</h5>
										<p className="text-soft">
											Please add schedule for this Branch
										</p>
									</div>
								</BlockContent>
								<BlockContent className="flex-shrink-0">
									<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
										Add Schedule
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
                    {schedules && employees?.docs?.map((item) => (
                      <DataTableItem key={item.id}>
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

        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment>
  );
};
export default ScheduleList;
