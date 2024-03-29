import React, { useEffect, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { usePositionListQuery } from "../../../utils/miscRegionalApi";
import { useTalentAcquisitionCreateMutation, useTalentAcquisitionExportCsvMutation, useTalentAcquisitionExportExcelMutation, useTalentAcquisitionListQuery } from './talentAcquisitionApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

export const TalentAcquisition = () => {
  const title = 'Talent Acquisition';

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [modal, setModal] = useState({ edit: false, add: false });
  const [alert, setAlert] = useState({ type: '', message: '', open: false });

  const [formData, setFormData] = useState({
    position: '',
    total: '',
    age: '',
    gender: '',
    study: '',
    note: '',
    file: ''
  });

  const [createTalentAcquisitionApi] = useTalentAcquisitionCreateMutation();
  const [exportTalentAcquisitionCsvApi] = useTalentAcquisitionExportCsvMutation();
  const [exportTalentAcquisitionExcelApi] = useTalentAcquisitionExportExcelMutation();
  const { data: positions } = usePositionListQuery();
  const { data: talents, isLoading, isFetching, refetch } = useTalentAcquisitionListQuery({
    page: currentPage,
    limit: itemPerPage,
    position: filterPos?.map((item) => item.value),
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

  const handleFilterApply = () => {
    setFilterPos(filterPosTemp);
  }

  const handleFilterReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportTalentAcquisitionExcelApi({
          position: filterPos?.map((item) => item.value),
        });

        download(data, 'talent-acquisition.xlsx');
      } else {
        const { data } = await exportTalentAcquisitionCsvApi({
          position: filterPos?.map((item) => item.value),
        });

        download(data, 'talent-acquisition.csv');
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

  // function to reset the form
  const resetForm = () => {
    setFormData({
      position: '',
      total: '',
      age: '',
      gender: '',
      study: '',
      note: '',
      file: ''
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  const handleCreate = async (submitData) => {
    try {
      const { position, total, age, gender, study, note, file } = submitData;

      setIsLoadingData(true);

      const formValues = new FormData();
      formValues.append('position', position.value);
      formValues.append('total', total);
      formValues.append('age', age);
      formValues.append('gender', gender.value);
      formValues.append('study', study.value);
      if (note) {
        formValues.append('note', note);
      }
      formValues.append('file', file);

      await createTalentAcquisitionApi(formValues).unwrap();

      setAlert({
        open: true,
        message: 'Document has been created',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      });
    } finally {
      setIsLoadingData(false);
      handleCloseModal();
      await refetch();
    }
  }

  const handleCloseModal = () => {
    resetForm();
    setModal({ add: false, edit: false });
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
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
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
                              disabled={filterPosTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => handleFilterApply()}
                            >
                              Apply
                            </Button>
                            {filterPos.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn-dim ms-1"
                              onClick={() => handleFilterReset()}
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
                    <li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
                      <Button color="primary">
                        <span>Add</span>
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
            <DataTableBody>
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Position Name</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Study</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Max Age</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Progress</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>
              {!isFetching && talents?.docs?.map((item) => (<>
                <DataTableItem key={item.request_id}>
                  <DataTableRow>
                    <a
                      href="#title"
                      onClick={(ev) => {
                        ev.preventDefault();
                      }}
                      className="project-title"
                    >
                      <UserAvatar className="sq" theme={item.color} text={findUpper(item.position_name)} />
                      <div className="project-info">
                        <h6 className="title">{item.position_name}</h6>
                        <div className="text-gray">{formatNumber(item.request_total)} Orang - {item.request_gender}</div>
                      </div>
                    </a>
                  </DataTableRow>

                  <DataTableRow size="lg">
                    <span>{item.request_study}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span>{item.request_max_age} Tahun</span>
                  </DataTableRow>
                  <DataTableRow size="mb">
                    {item.request_status == 0 && <Badge color="primary">Created</Badge>}
                    {item.request_status == 1 && <Badge color="info">On Process</Badge>}
                    {item.request_status == 2 && <Badge color="success">Approved</Badge>}
                  </DataTableRow>
                  <DataTableRow size="md">
                    <div className="project-list-progress level-approve">
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 0 ? '100' : '0'}></Progress>
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 1 ? '100' : '0'}></Progress>
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 2 ? '100' : '0'}></Progress>
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 3 ? '100' : '0'}></Progress>
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 4 ? '100' : '0'}></Progress>
                      <Progress className="progress-pill progress-md bg-light" value={item.request_progress > 5 ? '100' : '0'}></Progress>
                    </div>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{moment(item.request_created).format('DD MMMM YYYY')}</span>
                    <span>{moment(item.request_created).format('HH:mm A')}</span>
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
                </DataTableItem>
              </>))}
            </DataTableBody>
            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {talents?.docs?.length == 0 && <span className="text-silent">No talent acquisition found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && talents?.docs?.length > 0 && (
                  <>
                    <PaginationComponent
                      itemPerPage={talents.limit}
                      totalItems={talents.totalData}
                      paginate={onPageChange}
                      currentPage={currentPage}
                    />
                    <div>
                      <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (talents?.totalData) ? (talents?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(talents?.totalData ?? 0) : 0}</span>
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
          modalType="add"
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={handleCreate}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};

export default TalentAcquisition;
