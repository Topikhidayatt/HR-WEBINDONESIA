import React, { useEffect, useMemo, useState } from "react";

import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../../utils/Utils";
import { usePrivilegeCreateMutation, usePrivilegeDeleteMutation, usePrivilegeListQuery } from "./privilegeApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../../components/Component";
import Swal from "sweetalert2";

const UserPrivileges = () => {
  const title = 'User Privileges';
  const navigate = useNavigate();

  const userTypes = [
    { label: 'Admin', value: 'Admin' },
    { label: 'Principal', value: 'Company' },
    { label: 'Branch', value: 'Branch' },
    { label: 'Direktorat', value: 'Direktorat' }
  ];

  const [sm, updateSm] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterType, setFilterType] = useState([]);
  const [filterTypeTemp, setFilterTypeTemp] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    type: ''
  });
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const [deletePrivilegeApi] = usePrivilegeDeleteMutation();
  const [createPrivilegeApi] = usePrivilegeCreateMutation();
  const { data: employees, isLoading, isFetching, refetch } = usePrivilegeListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch,
    role: filterType?.map((pos) => pos.value) ?? null,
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

  const onCreateSubmit = async (submitData) => {
    try {
      await createPrivilegeApi({
        name: submitData.name,
        type: submitData.type.value
      }).unwrap();

      setAlert({
        open: true,
        message: 'Privilege has been created',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      closeModal();
      await refetch();
    }
  };

  const closeModal = () => {
    setModalAdd(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: ''
    })
  }

  const handleView = (id) => {
    navigate('/setting/user-privileges/view', { state: { id } });
  }


  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deletePrivilegeApi(id).unwrap();

          setAlert({
            open: true,
            message: 'Privilege has been deleted',
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingData(false);
          closeModal();
          await refetch();
        }
      }
    });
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
                          onChange={filterSearchChanges}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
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
                            {(filterType.length > 0) && <Button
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
                  <span className="sub-text">Used</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Type</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && employees.docs?.map((item) => {
                return (
                  <DataTableItem key={item.employee_id}>
                    <DataTableRow>
                      <Link onClick={(ev) => {
                        ev.preventDefault();
                        handleView(item.privilege_id)
                      }}>
                        <div className="user-card">
                          <UserAvatar
                            theme={item.avatarBg}
                            className="xs"
                            text={findUpper(item.privilege_name)}
                            image={item.image}
                          ></UserAvatar>
                          <div className="user-name">
                            <span className="tb-lead">{item.privilege_name}</span>
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.privilege_used}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.privilege_module}</span>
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
                                    <Icon name="eye"></Icon>
                                    <span>View Privilege</span>
                                  </DropdownItem>
                                </li>
                                {item.privilege_used == 0 && (
                                  <li onClick={() => { }}>
                                    <DropdownItem
                                      tag="a"
                                      href="#approve"
                                      onClick={(ev) => {
                                        ev.preventDefault();
                                        handleDelete(item.privilege_id);
                                      }}
                                    >
                                      <Icon name="trash"></Icon>
                                      <span>Delete Privilege</span>
                                    </DropdownItem>
                                  </li>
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
                {employees?.docs?.length == 0 && <span className="text-silent">No privileges found</span>}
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

        <AddModal
          modal={modalAdd}
          userTypes={userTypes}
          formData={formData}
          setFormData={setFormData}
          closeModal={() => closeModal()}
          onSubmit={onCreateSubmit}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};
export default UserPrivileges;
