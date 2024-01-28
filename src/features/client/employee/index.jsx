import React, { useState } from "react";

import { Link } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { useEmployeeListQuery } from "./employee";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, UserAvatar, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, TooltipComponent } from "../../../components/Component";
import { formatNumber, findUpper } from "../../../utils/Utils";
import moment from 'moment';
import { usePositionListQuery } from "../../../utils/miscRegionalApi";

const EmployeeList = () => {
  const title = 'Employee';

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);

  // State 
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("ASC");
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");

  // API
  const { data: positions } = usePositionListQuery();
  const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
    page: currentPage,
    sort,
    limit: itemPerPage,
    position: filterPos?.map((pos) => pos.value) ?? null,
    search: filterSearch
  });

  const onFilterPositionApply = () => {
    // console.log(filterPosTemp);
    setFilterPos(filterPosTemp);
  }

  const onFilterPositionReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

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
                <p>Total {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0} employee.</p>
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
                                    <li className={itemPerPage === 10 ? "active" : ""}>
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
            </div>

            <DataTableBody compact>
              <DataTableHead>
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
              </DataTableHead>

              {/*Head*/}
              {!isFetching && employees.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow>
                      <Link to={`/hr/employee/${item.employee_id}`}>
                        <div className="user-card">
                          <UserAvatar
                            theme={item.avatarBg}
                            className="xs"
                            text={findUpper(item.employee_name)}
                            image={item.image}
                          ></UserAvatar>
                          <div className="user-name">
                            <span className="tb-lead">{item.employee_name}</span>
                            <span className="text-muted fw-normal">{item.employee_gender == 'L' ? 'Laki - Laki' : 'Perempuan'}</span>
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
                      <span>{moment(item.employee_join, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.status_name}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      {item.employee_last_active ? moment(item.employee_last_active, 'YYYY-MM-DD').format('llll') : '-'}
                      <span></span>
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
