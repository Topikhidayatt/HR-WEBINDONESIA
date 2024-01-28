import React, { useState } from "react";

import moment from 'moment';
import DatePicker from "react-datepicker";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Label, Spinner, UncontrolledDropdown } from "reactstrap";
import { Link } from "react-router-dom";

import Head from "../../../layout/head/Head";
import { formatNumber, findUpper } from "../../../utils/Utils";
import { useOvertimeasdQuery } from "./overtimeApi";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, UserAvatar } from "../../../components/Component";
import AddModal from './addModal';
import { usePositionListQuery } from "../../../utils/miscRegionalApi";

const DemotionList = () => {
  const title = 'Demotion';

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [isSearchHeader, setIsSearchHeader] = useState(true);
  const [filterPosTemp, setFilterPosTemp] = useState("");
  const [filterPos, setFilterPos] = useState("");
  const [filterSearch, setFilterSearch] = useState("");

  // State 
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("DESC");
  const [itemPerPage, setItemPerPage] = useState(20);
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
                            disabled={!filterPosTemp}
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
                            className="btn ms-1"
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
                        <DropdownToggle tag="a" className="btn btn-light">
                          {/* <Icon name="download-cloud"></Icon> */}
                          <span>Export</span>
                        </DropdownToggle>
                        <DropdownMenu end className="dropdown-menu-xs">
                          <ul className="link-check">
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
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
                                }}
                              >
                                Export to CSV
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                    {/* <li className="btn-toolbar-sep"></li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                        Add
                      </Button>
                    </li> */}
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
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
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Current Detail</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Demotion Detail</span>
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
                            <span className="text-muted fw-normal">Laki-laki</span>
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>#99999</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_date}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span className="tb-lead">Junior Programmer</span>
                      <span className="text-muted fw-normal">Rp. 5.000.000</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span className="tb-lead"><Icon name="arrow-down"></Icon> Senior Programmer</span>
                      <span className="text-muted fw-normal"><Icon name="arrow-down"></Icon> Rp. 7.000.000</span>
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
                {overtimes?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && overtimes.docs.length > 0 && (
                  <PaginationComponent
                    itemPerPage={overtimes.limit}
                    totalItems={overtimes.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                <span>{currentPage > 1?((currentPage-1) * itemPerPage):1} to {(itemPerPage * currentPage) > (overtimes?.totalData) ? (overtimes?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(overtimes?.totalData ?? 0) : 0}</span>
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
        <AddModal modal={modal.add} formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onFormSubmit} />
      </Content>
    </React.Fragment>
  );
};
export default DemotionList;
