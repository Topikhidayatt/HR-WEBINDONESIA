import React, { useState } from "react";

import moment from 'moment';
import DatePicker from "react-datepicker";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Label, Spinner, UncontrolledDropdown } from "reactstrap";
import { Link } from "react-router-dom";

import Head from "../../../layout/head/Head";
import { formatNumber, findUpper } from "../../../utils/Utils";
import { useOvertimeasdQuery } from "./overtimeApi";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, TooltipComponent, RSelect, UserAvatar } from "../../../components/Component";
import AddModal from './addModal';
import { usePositionListQuery } from "../../../utils/miscApi";

const OvertimeList = () => {
  const title = 'Overtime Request';

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [isSearchHeader, setIsSearchHeader] = useState(true);
  const [filterPosTemp, setFilterPosTemp] = useState("");
  const [filterPos, setFilterPos] = useState("");
  const [filterSearch, setFilterSearch] = useState("");

  // State 
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("DESC");
  const [itemPerPage, setItemPerPage] = useState(10);
  const [requestDate, setRequestDate] = useState(null);
  const [requestDateTemp, setRequestDateTemp] = useState(null);
  const [searchText, setSearchText] = useState("");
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
  const { data: overtimes, isLoading, isFetching, refetch } = useOvertimeasdQuery({
    page: currentPage,
    sort,
    limit: itemPerPage,
    date: requestDate ? moment(requestDate).format('YYYY-MM-DD') : '',
    search: searchText
  }, { refetchOnMountOrArgChange: true });

  const onFilterPositionApply = () => {
    setFilterPos(filterPosTemp);
  }

  const onFilterPositionReset = () => {
    setFilterPos('');
    setFilterPosTemp('');
  }

  const onFilterReset = () => {
    setRequestDateTemp(null);
    setRequestDate(null);
  }

  const onFilterApply = () => {
    setRequestDate(requestDateTemp);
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
                <p>You have total {!isLoading ? formatNumber(overtimes?.totalData ?? 0) : 0} employee.</p>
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
                      <Button color="primary" className="btn-icon" onClick={() => setModal({ add: true })}>
                        <Icon name="plus"></Icon>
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
            <div className="card-inner position-relative card-tools-toggle">
              <div className="card-title-group">
                <div className="card-tools">
                <div className="form-inline flex-nowrap gx-3">
                    <div className="form-wrap">
                      <RSelect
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
                        {filterPos && <Button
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
                                  {requestDate && <div className="dot dot-primary"></div>}
                                  <Icon name="filter-alt"></Icon>
                                </DropdownToggle>
                                <DropdownMenu
                                  end
                                  className="filter-wg dropdown-menu-xl"
                                  style={{ overflow: "visible" }}
                                >
                                  <div className="dropdown-head">
                                    <span className="sub-title dropdown-title">Filter Overtimes</span>
                                    <div className="dropdown">
                                      <DropdownItem
                                        href="#more"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                        }}
                                        className="btn btn-sm btn-icon"
                                      >
                                        <Icon name="more-h"></Icon>
                                      </DropdownItem>
                                    </div>
                                  </div>
                                  <div className="dropdown-body dropdown-body-rg">
                                    <Row className="gx-6 gy-3">
                                      <Col size="12">
                                        <div className="form-group">
                                          <Label>Request Date</Label>
                                          <div className="form-control-wrap">
                                            <DatePicker dateFormat="yyyy/MM/dd" selected={requestDateTemp} onChange={(val) => setRequestDateTemp(val)} className="form-control date-picker" />{" "}
                                          </div>
                                          <div className="form-note">
                                            Date Format <code>YYYY/MM/DD</code>
                                          </div>
                                        </div>
                                      </Col>
                                      <Col size="12">
                                        <div className="form-group">
                                          <Button color="secondary" onClick={() => onFilterApply()}>Filter</Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </div>
                                  <div className="dropdown-foot between">
                                    <a
                                      href="#reset"
                                      onClick={(ev) => {
                                        ev.preventDefault();
                                        onFilterReset();
                                      }}
                                      className="clickable"
                                    >
                                      Reset Filter
                                    </a>
                                  </div>
                                </DropdownMenu>
                              </UncontrolledDropdown>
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
                      value={searchText}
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
                  <span className="sub-text">Date</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Start Time</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">End Time</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Overtime</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Notes</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Document</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && overtimes.docs?.map((item) => {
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
                            <span className="text-muted fw-normal">Driver</span>
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.employee_nip}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_date}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_start}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_end}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>3:34 Hours</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.overtime_request_note ?? '-'}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                    <Badge color="light">File not Exist</Badge>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>
                        {item.overtime_request_status == 0 && <Badge color="primary">New Request</Badge>}
                        {item.overtime_request_status == 1 && <Badge color="info">Checked</Badge>}
                        {item.overtime_request_status == 2 && <Badge color="success">Approved</Badge>}
                      </span>
                    </DataTableRow>
                    <DataTableRow className="nk-tb-col-tools">
                      <ul className="nk-tb-actions gx-1">
                        {/* {item.status !== "Suspend" && (
                          <React.Fragment>
                            <li className="nk-tb-action-hidden" onClick={() => { }}>
                              <TooltipComponent
                                tag="a"
                                containerClassName="btn btn-trigger btn-icon"
                                id={"suspend" + item.id}
                                icon="user-cross-fill"
                                direction="top"
                                text="Suspend"
                              />
                            </li>
                          </React.Fragment>
                        )} */}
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
                                    <Icon name="edit"></Icon>
                                    <span>Edit</span>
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
                                    <li onClick={() => { }}>
                                      <DropdownItem
                                        tag="a"
                                        href="#suspend"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                        }}
                                      >
                                        <Icon name="check-round"></Icon>
                                        <span>Approved</span>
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

            <div className="card-inner">
              <div className="text-center">
                {isFetching && <Spinner />}
                {overtimes?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              {!isLoading && overtimes.docs.length > 0 && (
                <PaginationComponent
                  itemPerPage={overtimes.limit}
                  totalItems={overtimes.totalData}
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
export default OvertimeList;
