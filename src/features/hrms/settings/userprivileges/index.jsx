import React, { useState } from "react";

import moment from 'moment';
import download from 'downloadjs';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../../utils/Utils";
import { useCompanyMiscListQuery, useCompanyPositionMiscListQuery } from "../../../../utils/miscHrmsApi";
import { useEmployeeExportCsvMutation, useEmployeeExportExcelMutation, useEmployeeListQuery } from "./employeeApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../../components/Component";
import AddModal from "./AddModal";

const UserPrivileges = () => {
  const title = 'User Privileges';
  const navigate = useNavigate();

  const userTypes = [
    {label: 'Admin', value: 'admin'},
    {label: 'Principal', value: 'company'},
    {label: 'Branch', value: 'branch'},
    {label: 'Direktorat', value: 'direktorat'}
  ];

  const [sm, updateSm] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterTypeTemp, setFilterTypeTemp] = useState([]);
  const [filterPos, setFilterType] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const formData = {
    name: '',
    type: ''
  };

  const { data: employees, isLoading, isFetching, refetch } = useEmployeeListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch
  });

  const onFilterDropdownApply = () => {
    setFilterType(filterTypeTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterType([]);
    setFilterTypeTemp([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const handleView = (item) => {
    navigate('/setting/user-privileges/view', {state: item});
  }

  const handleAddPrivileges = () => {
    console.log('Submiting...');
    const item = 'Submit to DB and get the item response';
    navigate('/setting/user-privileges/view', {state: item});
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
                          placeholder="Privileges Name"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            options={userTypes.map((type) => ({ label: type.label, value: type.value }))}
                            className="w-150px"
                            placeholder="Filter Type"
                            value={filterTypeTemp}
                            onChange={(val) => setFilterTypeTemp(val)}
                          />
                        </div>

                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterTypeTemp.length == 0}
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
                      <Button color="primary" onClick={() => setModalAdd(true)}>Add</Button>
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
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Type</span>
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
                        handleView(item)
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
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">user type</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>active/inactive</span>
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
        
        <AddModal modal={modalAdd} userTypes={userTypes} formData={formData} closeModal={() => setModalAdd(false)} onSubmit={() => handleAddPrivileges()} />
      </Content>
    </React.Fragment>
  );
};
export default UserPrivileges;
