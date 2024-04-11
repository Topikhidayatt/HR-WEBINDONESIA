import React, { useEffect, useState, useMemo, forwardRef } from "react";

import moment from "moment";
import { useForm } from "react-hook-form";
import { Spinner, UncontrolledAlert, Form } from "reactstrap";
import SimpleBar from "simplebar-react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";

import Head from "../../../layout/head/Head";
import Swal from "sweetalert2"
import { usePositionListQuery } from "../../../utils/miscRegionalApi";
import Content from "../../../layout/content/Content";
import { debounce } from 'lodash';
import { useEmployeeListQuery } from "./employeeApi";
import { findUpper, formatNumber } from "../../../utils/Utils";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar, RSelect, BlockContent } from "../../../components/Component";

import "./index.css";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
  </div>
));
const TimeCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="clock"></Icon>
    </div>
    <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
  </div>
));

const AttendanceList = () => {
  const title = 'Attendance';

  const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [editAttendance, setEditAttendance] = useState();
  const today = new Date();

  const { data: positions } = usePositionListQuery();

  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    workday: null,
    schedule: null,
    shift: null,
  });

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

  const { data: employees, isFetching } = useEmployeeListQuery({
      page: 1,
      limit: 10,
      position: filterPosTemp?.map((pos) => pos.value) ?? null,
      search: filterSearch
  });

  useEffect(() => {
  }, [employees]);

  const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

  const onSubmit = async () => {
    try {
      setIsLoadingData(true);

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
      add: type === "add" ? true : false
    });
  };

  const onEditAttendance = (ev, item) => {
    ev.preventDefault();
    setEditAttendance(item);
    toggle("add");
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
          {employees?.docs?.length > 0 ? (
            <div className="card-stretch">
              <div className="card card-bordered border-bottom-0">
              <div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
              <div className="border p-1 mb-2 mx-1 row rounded">
                    <div className="col-md-2">
                        <div className="text-gray">Overview today</div>
                        <div className="fs-4">{moment().format("DD MMMM YYYY")}</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Employee</div>
                        <div className="fs-4">{formatNumber(employees?.docs?.length ?? 0)}</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">On time</div>
                        <div className="fs-4">12</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Late</div>
                        <div className="fs-4">12</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Overtime</div>
                        <div className="fs-4">12</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Day off</div>
                        <div className="fs-4">12</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Permit</div>
                        <div className="fs-4">12</div>
                    </div>
                    <div className="col-md-1">
                        <div className="text-gray">Leave</div>
                        <div className="fs-4">12</div>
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
                          selected={today}
                          onChange={(date) => setMonth(date)}
                          dateFormat="dd MMMM yyyy"
                          customInput={<ExampleCustomInput />}
                          className="form-control date-picker text-center fw-bold"
                        />
                      </li>
                    </ul>
                  </div>
                  <div className="card-tools">
                    <ul className="nk-block-tools g-3">
                      <li>
                        <div className="form-inline flex-nowrap gx-3">
                          <div className="form-wrap">
                            <RSelect
                              isMulti
                              options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                              className="w-250px"
                              placeholder="Select Shift"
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
                                onClick={() => onFilterDropdownApply()}
                              >
                                Apply
                              </Button>
                              {(filterPos.length > 0) && <Button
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
                      <div className="ms-1">
                        <span className="text-black fw-bold no-wrap">Employee</span>
                        <span className="sub-text">Position</span>
                      </div>
                    </div>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">NIP</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Shift</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Schedule In</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Schedule Out</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Clock In</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Clock Out</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Ontime?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Late?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Overtime?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Day off?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Permit?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Leave?</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap"></span>
                  </DataTableRow>
                </DataTableHead>
                {/*Head*/}
                {employees?.docs?.map((item, idx) => {
                  return (
                    <DataTableItem key={idx}>
                      <DataTableRow>                        
                          <div className="user-card">
                            <UserAvatar
                              theme={item.avatarBg}
                              className="sm"
                              text={findUpper(item.employee_name)}
                              image={item.image}
                            ></UserAvatar>
                            <div className="user-name">
                              <span className="tb-lead">{item.employee_name}</span>
                              <span className="text-muted fw-normal no-wrap">{item.position_name}</span>
                            </div>
                          </div>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead">{item.employee_nip}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap">Shift Pagi - Produksi</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">08.00</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">17.00</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">07.50</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">17.10</span>
                        {/* <small className="tb-lead text-muted nowrap text-center">(Overnight)</small> */}
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center fs-5"><Icon name="check-circle" /></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap"></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap"></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap"></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap"></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap"></span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="tb-lead nowrap text-center">
                        <Link className="btn btn-xs" onClick={(ev) => onEditAttendance(ev, item)}><Icon name="edit-alt" /></Link>
                        </span>
                      </DataTableRow>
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
										<h5>No Data Employee!</h5>
										<p className="text-soft">
                    Please add employee first.
										</p>
									</div>
								</BlockContent>
							</div>
					</Block>
          )}
        </Block>}

        <SimpleBar style={{width: '520px'}}
          className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${view.add ? "content-active" : ""
            }`}
        >
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Edit Attendance - {moment(today).format("DD MMMM yyyy")}</BlockTitle>
            </BlockHeadContent>
          </BlockHead>
          <Block>
          <Form className="mt-3" noValidate onSubmit={handleSubmit(onSubmit)}>
            <Row className="gy-4">
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Employee</label>
                  <div className="form-control-wrap">
                    <input type="text" className="form-control" value={editAttendance?.employee_name} disabled />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Shift</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={[{value: 1, label: "Shift A (08.00 - 17.00)"}]}
                      placeholder="Select Shift"
                      value=""
                      onChange={(val) => console.log(val)}
                    />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label htmlFor="" className="form-label">Clock In</label>
                  <div className="form-control-wrap">
                    <DatePicker
                      selected={formData.end}
                      {...register('end', { required: "Shift End field is required" })}
                      onChange={(val) => setFormData({ ...formData, end: val })}
                      showTimeSelect
                      showTimeSelectOnly
                      customInput={<TimeCustomInput />}
                      timeIntervals={15}
                      timeCaption="Time"
                      dateFormat="h:mm aa"
                      className="form-control date-picker"
                    />
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label htmlFor="" className="form-label">Clock Out</label>
                  <div className="form-control-wrap">
                    <DatePicker
                      selected={formData.end}
                      {...register('end', { required: "Shift End field is required" })}
                      onChange={(val) => setFormData({ ...formData, end: val })}
                      showTimeSelect
                      showTimeSelectOnly
                      customInput={<TimeCustomInput />}
                      timeIntervals={15}
                      timeCaption="Time"
                      dateFormat="h:mm aa"
                      className="form-control date-picker"
                    />
                  </div>
                </div>
              </Col>
              {/* If Overnight / Crossday */}
              <Col md="12">
                <div className="alert alert-icon alert-primary"><Icon name="info-fill" /> Clock in at <strong>10 Maret 2024</strong> &#8594; Clock out at <strong>11 Maret 2024</strong></div>
              </Col>
              <Col md="12">
                <Button color="primary">Save</Button>
              </Col>
            </Row>
            </Form>
          </Block>
        </SimpleBar>

        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment>
  );
};
export default AttendanceList;
