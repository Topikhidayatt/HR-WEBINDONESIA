import React, { useState } from "react";

import moment from 'moment';
import download from 'downloadjs';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useEmployeeUpdateExportCsvMutation, useEmployeeUpdateExportExcelMutation, useEmployeeUpdateListQuery } from "./employeeUpdateApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect } from "../../../components/Component";
import AddModal from './AddModal';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router';

const EmployeeContract = () => {
  const title = 'Employee Update';

  const navigate = useNavigate();
  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterComp, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })
  const [formData, setFormData] = useState({
    title: '',
    note: '',
    type: '',
  });

  const { data: companies } = useCompanyMiscListQuery();
  const { data: employees, isLoading, isFetching, refetch } = useEmployeeUpdateListQuery({
    page: currentPage,
    limit: itemPerPage,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });
  const [exportExcelApi] = useEmployeeUpdateExportExcelMutation();
  const [exportCsvApi] = useEmployeeUpdateExportCsvMutation();

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'employee-update.xlsx');
      } else {
        const { data } = await exportCsvApi({
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'employee-update.csv');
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

  const onFilterCompApply = () => {
    // console.log(filterPosTemp);
    setFilterPos(filterCompTemp);
  }

  const onFilterCompReset = () => {
    setFilterPos([]);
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

  const handleClickView = (item) => {
    navigate('/hr/update-employee/view', {state: item});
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
                      <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          placeholder="Search Name"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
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
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={!filterCompTemp}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterCompApply()}
                            >
                              Apply
                            </Button>
                            {filterComp.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterCompReset()}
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
                    <li className="btn-toolbar-sep"></li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary" className="btn-text" onClick={() => setModalAdd(true)}>
                        Create Update
                      </Button>
                    </li>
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
            <DataTableBody compact>
              <DataTableHead>
                <DataTableRow>
                  <span className="sub-text">Update Name</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Company / Branch</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Type</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Updated By</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && employees.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow>
                      <Link onClick={(ev) => {
                        ev.preventDefault();
                        handleClickView(item)
                      }}>
                      <span className="tb-lead">{item.employee_update_name}</span>
                      <span className="sub-text">{item.employee_update_description}</span>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{item.company_name}</span>
                      <span className="sub-text">{item.branch_name}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead"><Badge color="info">{item.employee_update_type}</Badge></span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.employee_update_name}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>{moment(item.employee_update_created, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>
                        {item.employee_update_status == 1 && <Badge color="primary">Publish</Badge>}
                        {item.employee_update_status == 2 && <Badge color="info">Active</Badge>}
                        {![1, 2].includes(item.employee_update_status) && <Badge color="success">New Update</Badge>}
                      </span>
                    </DataTableRow>
                  </DataTableItem>
                );
              })}
            </DataTableBody>
            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {employees?.docs?.length == 0 && <span className="text-silent">No employee contract found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && employees?.docs?.length > 0 && (
                  <PaginationComponent
                    itemPerPage={employees.limit}
                    totalItems={employees.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? (employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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

        <AddModal modal={modalAdd} closeModal={() => setModalAdd(false)} onSubmit={() => onSubmit()} formData={formData} setFormData={setFormData} />
      </Content>
    </React.Fragment>
  );
};

export default EmployeeContract;
