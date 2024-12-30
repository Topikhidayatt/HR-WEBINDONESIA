import React, { useEffect, useMemo, useState } from "react";

import Swal from "sweetalert2";
import download from "downloadjs";
import { debounce } from 'lodash';
import { Link, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "@components/Component";

import AddModal from "./AddModal";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import { useCompanyCreateMutation, useCompanyExportCsvMutation, useCompanyExportExcelMutation, useCompanyListQuery, useCompanyNonActiveMutation } from "./companyApi";

export const CompanyList = () => {
  const title = `Company`;
  const { canAccess } = useAccess();
  const navigate = useNavigate();

  const [sm, updateSm] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [filterSearch, setFilterSearch] = useState('');
  const [modalAdd, setModalAdd] = useState(false);
  const [activePage, setActivePage] = useState("active");
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    fax: "",
    phone: "",
    handphone: "",
    file: null,
    dashboard: false,
  });

  const [companyNonActiveApi] = useCompanyNonActiveMutation();
  const [companyExportExcelApi] = useCompanyExportExcelMutation();
  const [companyExportCsvApi] = useCompanyExportCsvMutation();
  const [companyCreateApi] = useCompanyCreateMutation();
  const { data: companies, isFetching, isLoading, refetch } = useCompanyListQuery({
    status: activePage == 'active' ? 1 : 0,
    filters: {
      page: currentPage,
      limit: itemPerPage,
      search: filterSearch
    }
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

  const filterSeachChanges = useMemo(() => {
    return debounce((e) => setFilterSearch(e.target.value), 300);
  }, []);

  useEffect(() => {
    return () => {
      filterSeachChanges.cancel();
    };
  });

  // function to reset the form
  const resetForm = () => {
    setFormData({
      name: "",
      address: "",
      email: "",
      fax: "",
      phone: "",
      handphone: "",
      file: null,
      dashboard: false,
    });
  };

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await companyExportExcelApi({
          status: activePage == 'active' ? 1 : 0,
          filters: {
            search: filterSearch
          }
        });
        download(data, 'company.xlsx');
      } else {
        const { data } = await companyExportCsvApi({
          status: activePage == 'active' ? 1 : 0,
          filters: {
            search: filterSearch
          }
        });
        download(data, 'company.csv');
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

  const closeModal = () => {
    setModalAdd(false);
    resetForm();
  };

  const onCreateSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);
      const { name, address, email, fax, phone, handphone, file, dashboard } = submitData;

      const formData = new FormData();
      formData.append('name', name)
      formData.append('email', email)
      formData.append('fax', fax)
      formData.append('address', address)
      formData.append('phone', phone)
      formData.append('handphone', handphone)
      formData.append('dashboard', dashboard)

      if (file) {
        formData.append('file', file);
      }

      await companyCreateApi(formData).unwrap();

      setAlert({
        open: true,
        message: 'Company has been created',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      setModalAdd(false);
      resetForm();
      await refetch();
    }
  };

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const viewDetail = (e, id) => {
    e.preventDefault();
    navigate('/principal/company/view', { state: { id } });
  }

  const handleArchive = async (row) => {
    Swal.fire({
      title: `Archive Company ${row.company_name}?`,
      text: `Are you sure want to archive this company? this action cannot be revert!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Archive`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, uploadFile: true });

          await companyNonActiveApi(row.company_id).unwrap();

          setAlert({
            open: true,
            message: 'Company Has Been Archived',
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message || 'Internal Server Error',
            type: 'danger',
          });
        } finally {
          await refetch();
          setIsLoadingData({ ...isLoadingData, uploadFile: false });
        }
      }
    });
  }

  return canAccess('company_view') ? (
    <>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>{title}</BlockTitle>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="menu-alt-r"></Icon>
                </Button>
                {canAccess('company_add') && (
                  <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                    <ul className="nk-block-tools g-3">
                      <li className="nk-block-tools-opt" onClick={() => setModalAdd(true)}>
                        <Button color="primary">
                          <span>Add Company</span>
                        </Button>
                      </li>
                    </ul>
                  </div>
                )}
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
            <div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
              <div className="card-title-group mx-1">
                <div className="card-tools">
                  <div className="border rounded" style={{ padding: '5px' }}>
                    <Button className="btn-sm" color={activePage == 'active' && 'light'} onClick={() => setActivePage('active')}>Active</Button>
                    <Button className="btn-sm" color={activePage == 'non-active' && 'light'} onClick={() => setActivePage('non-active')}>Non-Active</Button>
                  </div>
                </div>
                <div className="card-tools">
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
                          placeholder="Search Name or ID"
                          onChange={filterSeachChanges}
                        />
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
                  </ul>
                </div>
              </div>
            </div>
            <div className="card-inner overview-card position-relative card-tools-toggle">
              <div className="border p-1 mx-0 row rounded">
                <div className="col-md-2">
                  <div className="text-gray">Total Company</div>
                  <div className="fs-4">{formatNumber(companies?.totalData ?? '0')}</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Directorat</div>
                  <div className="fs-4">{formatNumber(companies?.totalGroups ?? '0')}</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Branch</div>
                  <div className="fs-4">{formatNumber(companies?.totalBranches ?? '0')}</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Sub-Branch</div>
                  <div className="fs-4">{formatNumber(companies?.totalSubBranches ?? '0')}</div>
                </div>
                <div className="col-md-2 d-flex align-items-center">
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/report/employee')
                    }}
                  >
                    See Report <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
            <DataTableBody compact>
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Company Name</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">ID</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Employee</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Department</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Branch / Sub Branch</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Position</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                {canAccess('company_edit') && (
                  <DataTableRow size="mb">
                    <span className="sub-text text-end">Action</span>
                  </DataTableRow>
                )}
              </DataTableHead>
              {!isFetching && companies.docs?.map((item) => (
                <DataTableItem key={item.company_id}>
                  <DataTableRow>
                    <Link
                      onClick={(ev) => {
                        canAccess('company_detail') && viewDetail(ev, item.company_id);
                      }}
                      className={`project-title ${!canAccess('company_detail') && 'unclickable'}`}
                    >
                      <UserAvatar
                        className="sq"
                        theme="transparent"
                        text={findUpper(item.company_name)}
                        image={item.company_image}
                      />
                      <div className="project-info">
                        <h6 className="title">{item.company_name}</h6>
                        <span className="text-muted">{item.company_address && item.company_address.length > 50 ? `${item.company_address.substring(0, 50)}...` : item.company_address}</span>
                      </div>
                    </Link>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span className="tb-lead">{item.company_ids}</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span>{formatNumber(item.total_employee_active)} Active</span>
                    <span className="d-block">{formatNumber(item.total_employee_non_active)} Non-Active</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span>{formatNumber(item.total_group)}</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span>{`${formatNumber(item.total_branch)} / ${formatNumber(item.total_subbranch)}`}</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span>{formatNumber(item.total_position)}</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span>
                      {item.company_status_active == 1 && <Badge color="primary">Active</Badge>}
                      {item.company_status_active == 0 && <Badge color="danger">Archived</Badge>}
                    </span>
                  </DataTableRow>
                  {canAccess('company_edit') && (
                    <DataTableRow className="nk-tb-col-tools text-end">
                      {item.company_status_active == 1 && (
                        <ul className="nk-tb-actions gx-1">
                          <li>
                            <UncontrolledDropdown>
                              <DropdownToggle tag="a" className="text-soft dropdown-toggle btn btn-icon btn-trigger">
                                <Icon name="more-h"></Icon>
                              </DropdownToggle>
                              <DropdownMenu end>
                                <ul className="link-list-opt no-bdr">
                                  <li onClick={() => handleArchive(item)}>
                                    <DropdownItem
                                      tag="a"
                                      href="#markasdone"
                                      onClick={(e) => e.preventDefault()}
                                    >
                                      <Icon name="trash"></Icon>
                                      <span>Deactivate</span>
                                    </DropdownItem>
                                  </li>
                                </ul>
                              </DropdownMenu>
                            </UncontrolledDropdown>
                          </li>
                        </ul>
                      )}
                    </DataTableRow>
                  )}
                </DataTableItem>
              ))}
            </DataTableBody>
            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {companies?.docs?.length == 0 && <span className="text-silent">No companies found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && companies?.docs?.length > 0 && (
                  <PaginationComponent
                    itemPerPage={companies.limit}
                    totalItems={companies.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (companies?.totalData) ? (companies?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(companies?.totalData ?? 0) : 0}</span>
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
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onCreateSubmit}
          isLoading={isLoadingData}
        />
      </Content >
    </>
  ) : (
    <AccessDenied />
  );
};

export default CompanyList;
