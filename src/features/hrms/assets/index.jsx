import React, { useEffect, useState, useMemo } from "react";

import { debounce } from 'lodash';
import moment from "moment";
import download from 'downloadjs';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { findUpper, formatNumber } from "@utils/utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useAssetCategoryListQuery, useAssetExportCsvMutation, useAssetExportExcelMutation, useAssetListQuery } from "./assetApi";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

export const AssetList = () => {
  const { canAccess } = useAccess();
  const title = 'Assets';

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterSearch, setFilterSearch] = useState('');
  const [filterCatTemp, setFilterCatTemp] = useState([]);
  const [filterCat, setFilterCat] = useState([]);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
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
                          type="text"
                          className="form-control w-250px"
                          id="default-04"
                          placeholder="Asset Name or Employee Name"
                          onChange={filterSeachChanges}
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
                  <span className="sub-text">Company / Branch</span>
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
                      <span className="tb-lead">{item.company_name}</span>
                      <span className="sub-text">{item.branch_name}</span>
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
      </Content>
    </React.Fragment>
  ) : (
    <AccessDenied />
  );
};

export default AssetList;
