import React, { useState } from "react";

import { Link } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { filterRole } from "../../../store/UserData";
import { useEmployeeListQuery } from "./employee";
import { bulkActionOptions } from "../../../utils/Utils";
import { findUpper } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, UserAvatar, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, TooltipComponent } from "../../../components/Component";
import { formatNumber } from "../../../utils/Utils";

const EmployeeList = () => {
  const title = 'Employee';

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [onSearch, setonSearch] = useState(true);
  const [onSearchText, setSearchText] = useState("");

  // State 
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("ASC");
  const [itemPerPage, setItemPerPage] = useState(20);
  const [actionText, setActionText] = useState("");

  // API
  const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
    page: currentPage,
    sort,
    limit: itemPerPage
  });

  const onFilterChange = (e) => {
    setSearchText(e.target.value);
  };

  // function which selects all the items
  const selectorCheck = (e) => {
    let newData;
    newData = employees.docs?.map((item) => {
      item.checked = e.currentTarget.checked;
      return item;
    });
    // setData([...newData]);
  };

  // function to set the action to be taken in table header
  const onActionText = (e) => {
    setActionText(e.value);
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

  const onEditClick = (id) => {
  };

  // function to toggle the search option
  const toggleSearch = () => setonSearch(!onSearch);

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
                <p>You have total {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0} employee.</p>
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
                       <RSelect
                         options={bulkActionOptions}
                         className="w-130px"
                         placeholder="Bulk Action"
                         onChange={(e) => onActionText(e)}
                       />
                     </div>
                     <div className="btn-wrap">
                       <span className="d-none d-md-block">
                         <Button
                           disabled={actionText !== "" ? false : true}
                           color="light"
                           outline
                           className="btn-dim"
                           onClick={(e) => onActionClick(e)}
                         >
                           Apply
                         </Button>
                       </span>
                       <span className="d-md-none">
                         <Button
                           color="light"
                           outline
                           disabled={actionText !== "" ? false : true}
                           className="btn-dim  btn-icon"
                           onClick={(e) => onActionClick(e)}
                         >
                           <Icon name="arrow-right"></Icon>
                         </Button>
                       </span>
                     </div>
                   </div>
                 </div>
                <div className="card-tools me-n1">
                  <ul className="btn-toolbar gx-1">
                    <li>
                      <a
                        href="#search"
                        onClick={(ev) => {
                          ev.preventDefault();
                          toggleSearch();
                        }}
                        className="btn btn-icon search-toggle toggle-search"
                      >
                        <Icon name="search"></Icon>
                      </a>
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
                                  <div className="dot dot-primary"></div>
                                  <Icon name="filter-alt"></Icon>
                                </DropdownToggle>
                                <DropdownMenu
                                  end
                                  className="filter-wg dropdown-menu-xl"
                                  style={{ overflow: "visible" }}
                                >
                                  <div className="dropdown-head">
                                    <span className="sub-title dropdown-title">Filter Users</span>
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
                                          <label className="overline-title overline-title-alt">Position</label>
                                          <RSelect options={filterRole} placeholder="Any Position" />
                                        </div>
                                      </Col>
                                      <Col size="12">
                                        <div className="form-group">
                                          <Button color="secondary">Filter</Button>
                                        </div>
                                      </Col>
                                    </Row>
                                  </div>
                                  <div className="dropdown-foot between">
                                    <a
                                      href="#reset"
                                      onClick={(ev) => {
                                        ev.preventDefault();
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
              <div className={`card-search search-wrap ${!onSearch && "active"}`}>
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
                      placeholder="Search by user or email"
                      value={onSearchText}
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
                <DataTableRow className="nk-tb-col-check">
                  <div className="custom-control custom-control-sm custom-checkbox notext">
                    <input
                      type="checkbox"
                      className="custom-control-input"
                      onChange={(e) => selectorCheck(e)}
                      id="uid"
                    />
                    <label className="custom-control-label" htmlFor="uid"></label>
                  </div>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Position</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Join Date</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Last Active</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && employees.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow className="nk-tb-col-check">
                      <div className="custom-control custom-control-sm custom-checkbox notext">
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          defaultChecked={item.checked}
                          id={item.id + "uid1"}
                          key={Math.random()}
                          onChange={(e) => onSelectChange(e, item.id)}
                        />
                        <label className="custom-control-label" htmlFor={item.id + "uid1"}></label>
                      </div>
                    </DataTableRow>
                    <DataTableRow>
                      <Link to={`${import.meta.env.VITE_PUBLIC_URL}/user-details-regular/${item.id}`}>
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
                    <DataTableRow>
                      <span className="tb-lead">{item.employee_nip} </span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.position_name}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>21 Jan 2022</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>K1</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>Sen, 01 Jan 2024</span>
                    </DataTableRow>
                    <DataTableRow className="nk-tb-col-tools">
                      <ul className="nk-tb-actions gx-1">
                        <li className="nk-tb-action-hidden" onClick={() => console.log('edit')}>
                          <TooltipComponent
                            tag="a"
                            containerClassName="btn btn-trigger btn-icon"
                            id={"edit" + item.id}
                            icon="edit-alt-fill"
                            direction="top"
                            text="Edit"
                          />
                        </li>
                        {item.status !== "Non-Active" && (
                          <React.Fragment>
                            <li className="nk-tb-action-hidden" onClick={() => { }}>
                              <TooltipComponent
                                tag="a"
                                containerClassName="btn btn-trigger btn-icon"
                                id={"suspend" + item.id}
                                icon="user-cross-fill"
                                direction="top"
                                text="Non-Active"
                              />
                            </li>
                          </React.Fragment>
                        )}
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
                                <li onClick={() => onEditClick(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="star"></Icon>
                                    <span>Promotion</span>
                                  </DropdownItem>
                                </li>
                                <li onClick={() => onEditClick(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="repeat"></Icon>
                                    <span>Rotation / Mutation</span>
                                  </DropdownItem>
                                </li>
                                <li onClick={() => onEditClick(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="arrow-down-round"></Icon>
                                    <span>Demotion</span>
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
                                        <Icon name="na"></Icon>
                                        <span>Non-Active</span>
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
                {employees?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>

              {!isLoading && employees.docs.length > 0 && (
                <PaginationComponent
                  itemPerPage={employees.limit}
                  totalItems={employees.totalData}
                  paginate={onPageChange}
                  currentPage={currentPage}
                />
              )}
            </div>
          </DataTable>
        </Block>

      </Content>
    </React.Fragment>
  );
};
export default EmployeeList;
