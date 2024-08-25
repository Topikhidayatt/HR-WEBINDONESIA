import React, { useEffect, useState } from "react";

import moment from "moment";
import download from 'downloadjs';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import EditModal from "./EditModal";
import AddModal from "./AddModal";
import Head from "@layout/head/Head";
import { findUpper, formatNumber } from "@utils/Utils";
import Content from "@layout/content/Content";
import { useAssetCategoryListQuery, useAssetCreateMutation, useAssetExportCsvMutation, useAssetExportExcelMutation, useAssetListQuery, useAssetUpdateMutation } from "./assetApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

export const RequestEmployee = () => {
  const title = 'Assets';
  const { canAccess } = useAccess();

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterSearch, setFilterSearch] = useState('');
  const [filterCatTemp, setFilterCatTemp] = useState([]);
  const [filterCat, setFilterCat] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [selectedRow, setSelectedRow] = useState('');
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    category: "",
    brand: "",
    location: "",
    employee: "",
    purchaseDate: new Date(),
    file: null,
    note: null
  });

  const { data: categories } = useAssetCategoryListQuery();
  const { data: assets, isLoading, isFetching, refetch } = useAssetListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch,
    category: filterCat?.map((cat) => cat.value) ?? null,
  });
  const [exportExcelApi] = useAssetExportExcelMutation();
  const [exportCsvApi] = useAssetExportCsvMutation();
  const [createAssetApi] = useAssetCreateMutation();
  const [updateAssetApi] = useAssetUpdateMutation();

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

  const onCreateSubmit = async (submitData) => {
    try {
      const { name, number, brand, category, location, employee, purchaseDate, file, note } = submitData;

      const formValues = new FormData();
      formValues.append('name', name);
      formValues.append('employee_id', employee.value);
      formValues.append('brand', brand);
      formValues.append('number', number);
      formValues.append('category', JSON.stringify(category));
      formValues.append('location', JSON.stringify(location));
      formValues.append('date', purchaseDate);

      if (note) {
        formValues.append('note', note);
      }
      if (file) {
        formValues.append('file', file);
      }
      setIsLoadingData(true);
      let response = await createAssetApi(formValues).unwrap();

      setAlert({
        open: true,
        message: response.message,
        type: 'success',
      })
    } catch (err) {
      console.log(err);
      setAlert({
        open: true,
        message: err?.data?.message ?? err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const onUpdateSubmit = async (submitData) => {
    try {
      const { name, number, brand, category, location, employee, purchaseDate, file, note } = submitData;

      const formValues = new FormData();
      formValues.append('name', name);
      formValues.append('employee_id', employee.value);
      formValues.append('brand', brand);
      formValues.append('number', number);
      formValues.append('category', JSON.stringify(category));
      formValues.append('location', JSON.stringify(location));
      formValues.append('date', purchaseDate);

      if (note) {
        formValues.append('note', note);
      }
      if (file) {
        formValues.append('file', file);
      }
      setIsLoadingData(true);
      let response = await updateAssetApi({ assetId: selectedRow.asset_id, body: formValues }).unwrap();

      setAlert({
        open: true,
        message: response.message,
        type: 'success',
      })
    } catch (err) {
      console.log(err);
      setAlert({
        open: true,
        message: err?.data?.message ?? err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          search: filterSearch,
          category: filterCat?.map((cat) => cat.value) ?? null,
        });
        download(data, 'assets.xlsx');
      } else {
        const { data } = await exportCsvApi({
          search: filterSearch,
          category: filterCat?.map((cat) => cat.value) ?? null,
        });
        download(data, 'assets.csv');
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

  const handleEditClick = (row) => {
    setFormData({
      name: row.asset_name,
      number: row.asset_code,
      brand: row.asset_brand,
      category: { label: row.asset_category_name, value: row.asset_category_id },
      location: { label: row.asset_location_name, value: row.asset_location_id },
      employee: { label: `(${row.employee_nip}) ${row.employee_name}`, value: row.employee_id },
      purchaseDate: moment(row.asset_created).toDate(),
      file: null,
      note: row.asset_note
    });
    setSelectedRow(row);
    setModal({ edit: true });
  };

  const onFilterCategoryApply = () => {
    setFilterCat(filterCatTemp);
  }

  const onFilterCategoryReset = () => {
    setFilterCat([]);
    setFilterCatTemp([]);
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const resetForm = () => {
    setFormData({
      name: "",
      number: "",
      category: "",
      brand: "",
      location: 0,
      employee: "",
      purchaseDate: new Date(),
      file: null,
      note: null
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };



  return canAccess('asset_view') ? (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Assets</BlockTitle>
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
                          value={filterSearch}
                          type="text"
                          className="form-control w-250px"
                          id="default-04"
                          placeholder="Asset Name or Employee Name"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={categories?.map((category) => ({ label: category.asset_category_name, value: category.asset_category_id }))}
                            className="w-250px"
                            placeholder="Filter Category"
                            value={filterCatTemp}
                            onChange={(val) => setFilterCatTemp(val)}
                          />
                        </div>
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterCatTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterCategoryApply()}
                            >
                              Apply
                            </Button>
                            {filterCat.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterCategoryReset()}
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
                    {canAccess('asset_add') && (
                      <>
                        <li className="btn-toolbar-sep"></li>
                        <li className="nk-block-tools-opt">
                          <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                            Add Asset
                          </Button>
                        </li>
                      </>
                    )}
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
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Name / Category</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Asset Number</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Brand</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Location</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Used By</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Purchase Date</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Image</span>
                </DataTableRow>
                {canAccess('asset_edit') && (
                  <DataTableRow className="text-end">
                    <span className="sub-text">Action</span>
                  </DataTableRow>
                )}
              </DataTableHead>
              {/*Head*/}
              {!isFetching && assets?.docs?.map((item) => {
                return (
                  <DataTableItem key={item.asset_id}>
                    <DataTableRow>
                      <a
                        href="#title"
                        onClick={(ev) => {
                          ev.preventDefault();
                        }}
                        className="project-title"
                      >
                        <UserAvatar className="sq" theme={item.color} text={findUpper(item.asset_name)} />
                        <div className="project-info">
                          <h6 className="title">{item.asset_name}</h6>
                          <div className="text-gray">{item.asset_category_name}</div>
                        </div>
                      </a>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{item.asset_code}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{moment(item.asset_created).format('DD MMM YYYY')}</span>
                      <span>{moment(item.asset_created).format('hh:mm A')}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span>{item.asset_brand || '-'}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span>{item.asset_location_name}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span>{item.employee_name}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{moment(item.asset_purchase_date).format('DD MMM YYYY')}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      {item.asset_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/asset/${item.asset_file}`} target="_blank" download>
                        <Badge color="light">Download</Badge>
                      </a> : <Badge color="light">File not Exist</Badge>}
                    </DataTableRow>
                    {canAccess('asset_edit') && (
                      <DataTableRow className="nk-tb-col-tools">
                        <ul className="nk-tb-actions gx-1">
                          <li>
                            <UncontrolledDropdown>
                              <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                <Icon name="more-h"></Icon>
                              </DropdownToggle>
                              <DropdownMenu end>
                                <ul className="link-list-opt no-bdr">
                                  <li>
                                    <DropdownItem
                                      tag="a"
                                      href="#edit"
                                      onClick={(ev) => {
                                        ev.preventDefault();
                                        handleEditClick(item);
                                      }}
                                    >
                                      <Icon name="edit"></Icon>
                                      <span>Edit</span>
                                    </DropdownItem>
                                  </li>
                                </ul>
                              </DropdownMenu>
                            </UncontrolledDropdown>
                          </li>
                        </ul>
                      </DataTableRow>
                    )}
                  </DataTableItem>
                );
              })}
            </DataTableBody>
            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {assets?.docs?.length == 0 && <span className="text-silent">No assets found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && assets?.docs?.length > 0 && (
                  <>
                    <PaginationComponent
                      itemPerPage={assets.limit}
                      totalItems={assets.totalData}
                      paginate={onPageChange}
                      currentPage={currentPage}
                    />
                    <div>
                      <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (assets?.totalData) ? (assets?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(assets?.totalData ?? 0) : 0}</span>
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
                  </>
                )}

              </div>
            </div>
          </DataTable>
        </Block>
        <AddModal
          modal={modal.add}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onCreateSubmit}
          isLoading={isLoadingData}
        />
        <EditModal
          modal={modal.edit}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onUpdateSubmit}
          isLoading={isLoadingData}
        />

        {/* <AddModal modal={modal.edit} modalType="edit" formData={editFormData} setFormData={setEditFormData} closeModal={closeEditModal} onSubmit={onEditSubmit} /> */}
      </Content>
    </React.Fragment>
  ) : (<AccessDenied />);
};

export default RequestEmployee;
