import React, { useState } from "react";

import moment from 'moment';
import download from 'downloadjs';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useCompanyMiscListQuery, useCompanyPositionMiscListQuery } from "../../../utils/miscHrmsApi";
import { useEmployeeExportCsvMutation, useEmployeeExportExcelMutation, useEmployeeListQuery } from "./employeeApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

const EmployeeList = () => {
  const title = 'Employee';

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterComp, setFilterComp] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [activePage, setActivePage] = useState("actived");
  const navigate = useNavigate();
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const { data: positions } = useCompanyPositionMiscListQuery();
  const { data: companies } = useCompanyMiscListQuery();
  const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
    page: currentPage,
    limit: itemPerPage,
    position: filterPos?.map((pos) => pos.value) ?? null,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });
  const [exportExcelApi] = useEmployeeExportExcelMutation();
  const [exportCsvApi] = useEmployeeExportCsvMutation();

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          position: filterPos?.map((pos) => pos.value) ?? null,
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'employee.xlsx');
      } else {
        const { data } = await exportCsvApi({
          position: filterPos?.map((pos) => pos.value) ?? null,
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'employee.csv');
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

  const onFilterDropdownApply = () => {
    setFilterPos(filterPosTemp);
    setFilterComp(filterCompTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
    setFilterComp([]);
    setFilterCompTemp([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const handleView = (id) => {
    navigate('/hr/employee/view', { state: { id } });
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
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="menu-alt-r"></Icon>
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                    <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="btn btn-light">
                          <span>More</span>
                          <Icon name="chevron-down"></Icon>
                        </DropdownToggle>
                        <DropdownMenu className="dropdown-menu">
                          <ul className="link-check">
                          {activePage == 'actived' ? (
                            <>
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  handleExport('excel');
                                }}
                              >
                                Mass Update Data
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
                                Mass Deactivate
                              </DropdownItem>
                            </li>
                            </>
                          ) : (
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  handleExport('csv');
                                }}
                              >
                                Mass Activate
                              </DropdownItem>
                            </li>
                          )}
                            
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                    {activePage == 'actived' &&
                      <li>
                        <UncontrolledDropdown>
                          <DropdownToggle tag="a" className="btn btn-primary">
                            <span>Add Employee</span>
                            <Icon name="chevron-down"></Icon>
                          </DropdownToggle>
                          <DropdownMenu end className="dropdown-menu">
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
                                  Add New Employee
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
                                  Import New Employee
                                </DropdownItem>
                              </li>
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </li>
                    }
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
          <div className="card-inner position-relative card-tools-toggle" style={{ padding: '15px'}}>
              <div className="card-title-group mx-1">
                <div className="card-tools">
                <div className="border rounded" style={{padding: '5px'}}>
                  <Button className="btn-sm" color={activePage == 'actived' && 'light'} onClick={() => setActivePage('actived')}>Actived</Button>
                  <Button className="btn-sm" color={activePage == 'non-actived' && 'light'} onClick={() => setActivePage('non-actived')}>Non-Actived</Button>
                  </div>                
                </div>
                <div className="card-tools">
                <ul className="nk-block-tools g-3">
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
                            className="w-250px"
                            placeholder="Filter Company"
                            value={filterCompTemp}
                            onChange={(val) => setFilterCompTemp(val)}
                          />
                        </div>
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                            className="w-200px"
                            placeholder="Filter Position"
                            value={filterPosTemp}
                            onChange={(val) => setFilterPosTemp(val)}
                          />
                        </div>

                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterPosTemp.length == 0 && filterCompTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterDropdownApply()}
                            >
                              Apply
                            </Button>
                            {(filterPos.length > 0 || filterComp.length > 0) && <Button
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
                  </ul>
                </div>
              </div>
              {activePage == 'actived' ? (
                <div className="border p-1 row mx-1 mt-3 rounded">
                  <div className="col-md-2">
                    <div className="text-gray">Overview of Period</div>
                    <div className="fs-4">Maret 2024</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">Total Employee</div>
                    <div className="fs-4">2045</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">New Hire</div>
                    <div className="fs-4">45</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">Leaving</div>
                    <div className="fs-4">122</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">Active ESS Login</div>
                    <div className="fs-4">1024</div>
                  </div>
                  <div className="col-md-2 d-flex align-items-center">
                    <Link>See Report <Icon name="arrow-right" /></Link>
                  </div>
                </div>
              ) : (
                <div className="border p-1 row mx-1 mt-3 rounded">
                  <div className="col-md-2">
                    <div className="text-gray">Overview of Period</div>
                    <div className="fs-4">Maret 2024</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">Total Employee</div>
                    <div className="fs-4">2045</div>
                  </div>
                  <div className="col-md-2 d-flex align-items-center">
                    <Link>See Report <Icon name="arrow-right" /></Link>
                  </div>
                </div>
              )}
            </div>
            <DataTableBody compact>
              <DataTableHead>
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Company / Branch</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Position</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Join Date</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">End Date</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">PTKP</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Last Active</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text"></span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && employees.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow>
                      <Link onClick={(e) => {
                        e.preventDefault();
                        handleView(item.employee_id)
                      }}>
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
                    <DataTableRow size="sm">
                      <span className="tb-lead">{item.company_name}</span>
                      <span className="sub-text">{item.branch_name}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span>{item.position_name}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>{moment(item.employee_start_join, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>{moment(item.employee_start_join, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.status_name}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      {item.employee_last_active ? moment(item.employee_last_active, 'YYYY-MM-DD').format('llll') : '-'}
                      <span></span>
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
                                <li onClick={() => { }}>
                                  <DropdownItem
                                    tag="a"
                                    href="#suspend"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="eye"></Icon>
                                    <span>Detail</span>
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
                                    <Icon name="repeat"></Icon>
                                    <span>Transfer</span>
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
                                    <Icon name="cross-c"></Icon>
                                    <span>Deactivate</span>
                                  </DropdownItem>
                                </li>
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
              <div className="d-flex justify-between">
                {!isLoading && employees.docs.length > 0 && (
                  <PaginationComponent
                    itemPerPage={employees.limit}
                    totalItems={employees.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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

      </Content>
    </React.Fragment>
  );
};
export default EmployeeList;
