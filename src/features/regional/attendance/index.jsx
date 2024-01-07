import React, { useState } from "react";

import moment from 'moment';
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useAttendanceListQuery } from "./attendanceApi";
import { usePositionListQuery } from "../../../utils/miscApi";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

const AttendanceList = () => {
  const title = 'Attendance';

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [isSearchHeader, setIsSearchHeader] = useState(true);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [filterPeriode, setFilterPeriode] = useState(new Date());
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("ASC");
  const [itemPerPage, setItemPerPage] = useState(10);
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    balance: 0,
    phone: "",
    status: "Active",
  });

  // API
  const { data: positions } = usePositionListQuery();
  const { data: attendances, isLoading, isFetching, refetch } = useAttendanceListQuery({
    page: currentPage,
    sort,
    limit: itemPerPage,
    search: filterSearch,
    periode: moment(filterPeriode).format('YYYY-MM'),
    position: filterPos?.map((pos) => pos.value) ?? null,
  });

  const onFilterPositionApply = () => {
    setFilterPos(filterPosTemp);
  }

  const onFilterPositionReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

  const onFilterChange = (e) => {
    setSearchText(e.target.value);
  };

  const onSortChange = (value) => {
    setSort(value);
    refetch();
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const onFormSubmit = (submitData) => {
    const { name, email, balance, phone } = submitData;
    let submittedData = {
      id: data.length + 1,
      avatarBg: "purple",
      name: name,
      role: "Customer",
      email: email,
      balance: balance,
      phone: phone,
      emailStatus: "success",
      kycStatus: "alert",
      lastLogin: "10 Feb 2020",
      status: formData.status,
      country: "Bangladesh",
    };
    setData([submittedData, ...data]);
    resetForm();
    setModal({ edit: false }, { add: false });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  const onEditClick = (id) => {
  };

  // function to toggle the search option
  const toggleSearch = () => setIsSearchHeader(!isSearchHeader);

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
              <BlockDes className="text-soft">
                <p>You have total {!isLoading ? formatNumber(attendances?.totalData ?? 0) : 0} Attendances.</p>
              </BlockDes>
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
                      <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                        Add Attendance
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>

        <Block>
          <DataTable className="card-stretch">
            <div className="card-inner position-relative card-tools-toggle py-2">
              <div className="card-title-group">
                <div className="card-tools">
                  <div className="form-inline flex-nowrap gx-3">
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
                    <div className="form-wrap">
                      <RSelect
                        isMulti
                        options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                        className="w-350px"
                        placeholder="Filter Position"
                        value={filterPosTemp}
                        onChange={(val) => setFilterPosTemp(val)}
                      />
                    </div>
                    <div className="btn-wrap">
                      <span className="d-none d-md-block">
                        <Button
                          disabled={!filterPosTemp}
                          color="light"
                          outline
                          className="btn-dim"
                          onClick={() => onFilterPositionApply()}
                        >
                          Apply
                        </Button>
                        {filterPos.length > 0 && <Button
                          color="error"
                          outline
                          className="btn-dim ml-1"
                          onClick={() => onFilterPositionReset()}
                        >
                          Reset
                        </Button>}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card-tools me-n1">
                  <ul className="btn-toolbar gx-1">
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
                          value={filterSearch}
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li className="btn-toolbar-sep"></li>
                    <li>
                      <div className="toggle-wrap">
                        <Button
                          className={`btn-icon btn-trigger toggle ${tablesm ? "active" : ""}`}
                          onClick={() => updateTableSm(true)}
                        >
                          <Icon name="menu-right"></Icon>
                        </Button>
                        <div className={`toggle-content ${tablesm ? "content-active" : ""}`}>
                          <ul className="btn-toolbar gx-1">
                            <li className="toggle-close">
                              <Button className="btn-icon btn-trigger toggle" onClick={() => updateTableSm(false)}>
                                <Icon name="arrow-left"></Icon>
                              </Button>
                            </li>
                            <li>
                              <UncontrolledDropdown>
                                <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                                  <Icon name="setting"></Icon>
                                </DropdownToggle>
                                <DropdownMenu end className="dropdown-menu-xs">
                                  <ul className="link-check">
                                    <li>
                                      <span>Show</span>
                                    </li>

                                    <li className={itemPerPage === 10 ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onLimitChange(10);
                                        }}
                                      >
                                        10
                                      </DropdownItem>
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
                                  </ul>
                                  <ul className="link-check">
                                    <li>
                                      <span>Order</span>
                                    </li>
                                    <li className={sort === "DESC" ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onSortChange('DESC');
                                        }}
                                      >
                                        DESC
                                      </DropdownItem>
                                    </li>
                                    <li className={sort === "ASC" ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onSortChange('ASC');
                                        }}
                                      >
                                        ASC
                                      </DropdownItem>
                                    </li>
                                  </ul>
                                </DropdownMenu>
                              </UncontrolledDropdown>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={`card-search search-wrap ${!isSearchHeader && "active"}`}>
                <div className="card-body">
                  <div className="search-content">
                    <Button
                      className="search-back btn-icon toggle-search active"
                      onClick={() => {
                        setSearchText("");
                        toggleSearch();
                      }}
                    >
                      <Icon name="arrow-left"></Icon>
                    </Button>
                    <input
                      type="text"
                      className="border-transparent form-focus-none form-control"
                      placeholder="Search by name"
                      value={filterSearch}
                      onChange={(e) => onFilterChange(e)}
                    />
                    <Button className="search-submit btn-icon">
                      <Icon name="search"></Icon>
                    </Button>
                  </div>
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
                      <Link to={`/hr/overtime/${item.employee_id}`}>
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
                                <li onClick={() => onEditClick(item.id)}>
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
                {attendances?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              {!isLoading && attendances.docs.length > 0 && (
                <PaginationComponent
                  itemPerPage={attendances.limit}
                  totalItems={attendances.totalData}
                  paginate={onPageChange}
                  currentPage={currentPage}
                />
              )}
            </div>
          </DataTable>
        </Block>
        <AddModal modal={modal.add} formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onFormSubmit} />
      </Content>
    </React.Fragment>
  );
};
export default AttendanceList;
