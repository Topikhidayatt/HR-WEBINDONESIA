import React, { useEffect, useMemo, useState } from "react";

import _ from 'lodash';
import moment from 'moment';
import Swal from "sweetalert2";
import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './AddModal';
import EditModal from './EditModal';
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../../utils/Utils";
import { useCompanyMiscListQuery } from "../../../../utils/miscHrmsApi";
import { useUserCreateMutation, useUserDeleteMutation, useUserListQuery, useUserUpdateMutation } from "./userApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../../components/Component";

const UsersList = () => {
  const title = 'Users';

  const [sm, updateSm] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterComp, setFilterComp] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedRow, setSelectedRow] = useState(null);
  const [modal, setModal] = useState({
    add: false,
    edit: false,
  });
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const [formData, setFormData] = useState({
    type: '',
    name: '',
    username: '',
    password: '',
    role: '',
    privilege: '',
    company: '',
    group: '',
    branch: '',
  });

  const { data: companies } = useCompanyMiscListQuery();
  const [createUserApi] = useUserCreateMutation();
  const [updateUserApi] = useUserUpdateMutation();
  const [deleteUserApi] = useUserDeleteMutation();
  const { data: employees, isLoading, isFetching, refetch } = useUserListQuery({
    page: currentPage,
    limit: itemPerPage,
    role: filterPos?.map((pos) => pos.value) ?? null,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });

  useEffect(() => {
    if (alert.open) {
      setTimeout(() => {
        setAlert({
          type: '',
          message: '',
          open: false,
        })
      }, 5000);
    }
  }, [alert]);

  const filterSearchChanges = useMemo(() => {
    return debounce((e) => {
      setFilterSearch(e.target.value);
      setCurrentPage(1);
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      filterSearchChanges.cancel();
    };
  });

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

  const onAddUser = (type) => {
    setFormData({
      ...formData,
      type
    })
    setModal({ add: true, edit: false });
  }

  const closeModal = () => {
    setModal({ add: false, edit: false });
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      type: '',
      name: '',
      username: '',
      password: '',
      role: '',
      privilege: '',
      company: '',
      group: '',
      branch: '',
    });
  }

  const onCreateSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);

      const { type, name, username, password, role, privilege, company, group, branch } = submitData;
      const body = {
        type,
        name,
        username,
        password,
        role: role.value,
        privilege: privilege.value,
      }

      if (['company', 'branch'].includes(type)) {
        body.company = company.value;
      }

      if (type == 'branch') {
        body.group = group.value;
        body.branch = branch.value;
      }

      await createUserApi(body).unwrap();

      setAlert({
        open: true,
        message: 'User has been created',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      });
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const onEditSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);

      const { type, name, username, password, role, privilege, company, group, branch } = submitData;
      const body = {
        type,
        name,
        username,
        password,
        role: role.value,
        privilege: privilege.value,
      }

      if (['company', 'branch'].includes(type)) {
        body.company = company.value;
      }

      if (type == 'branch') {
        body.group = group.value;
        body.branch = branch.value;
      }

      await updateUserApi({ id: selectedRow.user_id, body }).unwrap();

      setAlert({
        open: true,
        message: 'User has been updated',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      });
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const onEditUser = (row) => {
    setFormData({
      type: row.user_type,
      name: row.user_name,
      username: row.user_account,
      role: { label: _.startCase(row.user_role), value: row.user_role },
      privilege: row.privilege_id,
      company: row.company_id,
      group: row.group_id,
      branch: row.branch_id,
    });
    setSelectedRow(row);
    setModal({ edit: true, add: false });
  }

  const onDeleteUser = async (id) => {
    Swal.fire({
      title: `Delete this user?`,
      text: "You won't be able to revert this action",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData(true);

          await deleteUserApi(id).unwrap();

          setAlert({
            open: true,
            message: `User has been deleted`,
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          refetch();
          setIsLoadingData(false);
        }
      }
    });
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
                          onChange={filterSearchChanges}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={[
                              { label: 'Admin', value: "admin" },
                              { label: "Manager", value: "manager" },
                              { label: "Supervisor", value: "supervisor" },
                              { label: "Operator", value: "operator" },
                            ]}
                            className="w-150px"
                            placeholder="Filter Role"
                            value={filterPosTemp}
                            onChange={(val) => setFilterPosTemp(val)}
                          />
                        </div>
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
                        <DropdownToggle tag="a" className="btn btn-primary">
                          Add
                        </DropdownToggle>
                        <DropdownMenu end className="dropdown-menu-xs">
                          <ul className="link-check">
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  onAddUser('admin')
                                }}
                              >
                                Admin
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  onAddUser('company')
                                }}
                              >
                                Principal
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  onAddUser('branch')
                                }}
                              >
                                Branch
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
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
                <DataTableRow>
                  <span className="sub-text">Account</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Type</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Role</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Company / Branch</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Privilege</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Last Active</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>
              {/*Head*/}
              {!isFetching && employees?.docs?.map((item) => {
                return (
                  <DataTableItem key={item.user_id}>
                    <DataTableRow>
                      <div className="user-card">
                        <UserAvatar
                          theme={item.avatarBg}
                          className="xs"
                          text={findUpper(item.user_name)}
                          image={item.image}
                        ></UserAvatar>
                        <div className="user-name">
                          <span className="tb-lead">{item.user_name}</span>
                        </div>
                      </div>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.user_account}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{_.startCase(item.user_type)}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{_.startCase(item.user_role)}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{item.company_name}</span>
                      {item.company_name != '' && <span className="sub-text">{item.branch_name}</span>}
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.privilege_name}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      {item.user_last_active ? moment(item.user_last_active).format('llll') : '-'}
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
                                    href="#approve"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                      onEditUser(item);
                                    }}
                                  >
                                    <Icon name="pen2"></Icon>
                                    <span>Edit User</span>
                                  </DropdownItem>
                                </li>
                                <li onClick={() => { }}>
                                  <DropdownItem
                                    tag="a"
                                    href="#approve"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                      onDeleteUser(item.user_id);
                                    }}
                                  >
                                    <Icon name="trash"></Icon>
                                    <span>Delete User</span>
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
                {employees?.docs?.length == 0 && <span className="text-silent">No user found</span>}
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
        <AddModal modal={modal.add} isLoading={isLoadingData} formData={formData} setFormData={setFormData} closeModal={() => closeModal(false)} onSubmit={onCreateSubmit} />
        <EditModal modal={modal.edit} isLoading={isLoadingData} formData={formData} setFormData={setFormData} closeModal={() => closeModal(false)} onSubmit={onEditSubmit} />
      </Content>
    </React.Fragment>
  );
};
export default UsersList;
