import React, { useEffect, useState } from "react";

import moment from 'moment';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import DatePicker from "react-datepicker";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Label, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import Head from "../../../layout/head/Head";
import { useDemotionCreateMutation, useDemotionExportCsvMutation, useDemotionExportExcelMutation, useDemotionListQuery } from "./demotionApi";
import Content from "../../../layout/content/Content";
import { usePositionListQuery } from "../../../utils/miscRegionalApi";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, UserAvatar } from "../../../components/Component";
import download from 'downloadjs';

const DemotionList = () => {
  const title = 'Demotion';
  const navigate = useNavigate();

  const [sm, updateSm] = useState(false);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [requestDate, setRequestDate] = useState(null);
  const [requestDateTemp, setRequestDateTemp] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [formData, setFormData] = useState({
    employee: "",
    position: "",
    salary: "",
    file: null,
    type: "",
  });

  // API
  const { data: positions } = usePositionListQuery();
  const { data: overtimes, isLoading, isFetching, refetch } = useDemotionListQuery({
    page: currentPage,
    limit: itemPerPage,
    date: requestDate ? moment(requestDate).format('YYYY-MM-DD') : '',
    search: filterSearch,
    position: filterPos?.map((pos) => pos.value) ?? null,
  });
  const [createDemotionApi] = useDemotionCreateMutation();
  const [exportExcelApi] = useDemotionExportExcelMutation();
  const [exportCsvApi] = useDemotionExportCsvMutation();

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

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          date: requestDate ? moment(requestDate).format('YYYY-MM-DD') : '',
          search: filterSearch,
          position: filterPos?.map((pos) => pos.value) ?? null,
        });

        console.log(data);

        download(data, 'demotion-request.xlsx');
      } else {
        const { data } = await exportCsvApi({
          date: requestDate ? moment(requestDate).format('YYYY-MM-DD') : '',
          search: filterSearch,
          position: filterPos?.map((pos) => pos.value) ?? null,
        });
        download(data, 'demotion-request.csv');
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

  const onFilterPositionApply = () => {
    setFilterPos(filterPosTemp);
  }

  const onFilterPositionReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

  const onFilterReset = () => {
    setRequestDateTemp(null);
    setRequestDate(null);
  }

  const onFilterApply = () => {
    setRequestDate(requestDateTemp);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const onClickView = (item) => {
    navigate('/grading/demotion/view', { state: item })
  }

  const onCreateSubmit = async (sData) => {
    try {
      const { employee, position, salary, file, type } = sData;

      const formValues = new FormData();
      formValues.append('employee_id', employee.value);
      formValues.append('type_id', type.value);
      formValues.append('position_id', position.value);
      formValues.append('salary', salary.replace(',', ''));
      if (file) {
        formValues.append('file', file);
      }
      setIsLoadingData(true);
      let data = await createDemotionApi(formValues).unwrap();

      setAlert({
        open: true,
        message: data.message,
        type: 'success',
      })
    } catch (err) {
      setAlert({
        open: true,
        message: err?.data?.data ?? err.message,
        type: 'danger',
      })
    } finally {
      await refetch();
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
    }
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      employee: "",
      position: "",
      salary: "",
      file: null,
      type: "",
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
                          value={filterSearch}
                          className="form-control"
                          id="default-04"
                          placeholder="Search Name or NIP"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>

                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                            className="w-250px"
                            placeholder="Filter Position"
                            value={filterPosTemp}
                            onChange={(val) => setFilterPosTemp(val)}
                          />
                        </div>
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterPosTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterPositionApply()}
                            >
                              Apply
                            </Button>
                            {filterPos.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterPositionReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                          {requestDate && <div className="dot dot-primary"></div>}
                          <Icon name="filter-alt"></Icon>
                        </DropdownToggle>
                        <DropdownMenu
                          end
                          className="filter-wg dropdown-menu-xl"
                          style={{ overflow: "visible" }}
                        >
                          <div className="dropdown-head">
                            <span className="sub-title dropdown-title">Filter Overtimes</span>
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
                                  <Label>Request Date</Label>
                                  <div className="form-control-wrap">
                                    <DatePicker dateFormat="yyyy/MM/dd" selected={requestDateTemp} onChange={(val) => setRequestDateTemp(val)} className="form-control date-picker" />{" "}
                                  </div>
                                  <div className="form-note">
                                    Date Format <code>YYYY/MM/DD</code>
                                  </div>
                                </div>
                              </Col>
                              <Col size="12">
                                <div className="form-group">
                                  <Button color="secondary" onClick={() => onFilterApply()}>Filter</Button>
                                </div>
                              </Col>
                            </Row>
                          </div>
                          <div className="dropdown-foot between">
                            <a
                              href="#reset"
                              onClick={(ev) => {
                                ev.preventDefault();
                                onFilterReset();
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
                      <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                        Add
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
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Type</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Current Detail</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Demotion Detail</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Document</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {!isFetching && overtimes.docs?.map((item) => {
                return (
                  <DataTableItem key={item.demotion_id}>
                    <DataTableRow>
                      <Link
                      onClick={(e) => {
                        e.preventDefault();
                        onClickView(item);
                      }}
                      >
                        <div className="user-card">
                          <UserAvatar
                            theme={item.avatarBg}
                            className="xs"
                            text={findUpper(item.employee_name)}
                            image={item.image}
                          ></UserAvatar>
                          <div className="user-name">
                            <span className="tb-lead">{item.employee_name}</span>
                            <span className="text-muted fw-normal">{item.employee_gender}</span>
                          </div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.employee_nip}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{moment(item.demotion_created).format('YYYY-MM-DD')}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.demotion_type}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span className="tb-lead">{item.position_name}</span>
                      <span className="text-muted fw-normal">Rp. {formatNumber(item.employee_basic_salary)}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span className="tb-lead"><Icon name="arrow-down"></Icon> {item.demotion_position}</span>
                      <span className="text-muted fw-normal"><Icon name="arrow-down"></Icon> Rp. {formatNumber(item.demotion_salary)}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      {item.demotion_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/grading/${item.demotion_file}`} target="_blank" download>
                        <Badge color="light">Download</Badge>
                      </a> : <Badge color="light">File not Exist</Badge>}
                    </DataTableRow>
                    <DataTableRow size="lg">
                      {item.demotion_approved == 0 && <Badge color="primary">On Progress</Badge>}
                      {item.demotion_approved == 1 && <Badge color="success">Approved</Badge>}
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
                                <li>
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
                                        <Icon name="check-round"></Icon>
                                        <span>Checked</span>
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
                {overtimes?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && overtimes?.docs?.length > 0 && (
                  <PaginationComponent
                    itemPerPage={overtimes.limit}
                    totalItems={overtimes.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (overtimes?.totalData) ? (overtimes?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(overtimes?.totalData ?? 0) : 0}</span>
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
          modal={modal.add}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onCreateSubmit}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};
export default DemotionList;
