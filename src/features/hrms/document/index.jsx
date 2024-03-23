import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import download from 'downloadjs';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './AddModal';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useDocumentCreateMutation, useDocumentExportCsvMutation, useDocumentExportExcelMutation, useDocumentListQuery } from "./documentApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

export const DocumentIndex = () => {
  const title = 'Documents';
  const navigate = useNavigate();

  const [filterSearch, setFilterSearch] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [sm, updateSm] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [filterTypeTemp, setFilterTypeTemp] = useState(null);
  const [filterType, setFilterType] = useState(null);
  const [activePage, setActivePage] = useState('documents');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(20);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    receiver: '',
    company: '',
    branch: '',
    group: '',
    description: '',
    stamp: false,
  });


  const [createDocumentApi] = useDocumentCreateMutation();
  const [exportExcelApi] = useDocumentExportExcelMutation();
  const [exportCsvApi] = useDocumentExportCsvMutation();
  const { data: documents, isLoading, isFetching, refetch } = useDocumentListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch,
    type: filterType?.value ?? null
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

  const handleFilterTypeApply = () => {
    setFilterType(filterTypeTemp);
  }

  const handleFilterTypeReset = () => {
    setFilterType('');
    setFilterTypeTemp('');
  }

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          search: filterSearch,
          type: filterType?.value ?? null
        });
        download(data, 'document.xlsx');
      } else {
        const { data } = await exportCsvApi({
          search: filterSearch,
          type: filterType?.value ?? null
        });
        download(data, 'document.csv');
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

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const handleClickView = (id) => {
    navigate('/principal/documents/view', { state: { id } });
  }

  const onDeleteClick = () => {
    Swal.fire({
      title: `Delete this document?`,
      text: "You won't be able to revert this action",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          if (response.status) {
            setAlert({
              open: true,
              message: `Document has been deleted`,
              type: 'success',
            })
          } else {
            setAlert({
              open: true,
              message: response.message,
              type: 'warning',
            })
          }
        } catch (err) {
          setAlert({
            open: true,
            message: err.message,
            type: 'danger',
          })
        } finally {
          // setIsLoadingData(false);
        }
      }
    });
  }

  const handleCloseModal = () => {
    resetForm();
    setModalAdd(false);
  }

  const resetForm = () => {
    setFormData({
      subject: '',
      category: '',
      receiver: '',
      company: '',
      branch: '',
      group: '',
      description: '',
      stamp: false,
    });
  }

  const handleCreate = async (submitData) => {
    try {
      const { subject, category, receiver, company, group, branch, description, stamp } = submitData;

      setIsLoadingData(true);
      await createDocumentApi({
        subject: subject,
        category: category,
        receiver: receiver.value,
        company: company.value,
        description: description,
        stamp: stamp,
        group: ['branch', 'group'].includes(receiver.value) ? group.value : null,
        branch: receiver.value == 'branch' ? branch.value : null,
      }).unwrap();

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

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Documents</BlockTitle>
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
                    <li className="nk-block-tools-opt">
                      <Button color="primary" className="btn-text" onClick={() => setModalAdd(true)}>
                        Add Document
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
          <div className="card-inner position-relative card-tools-toggle" style={{ padding: '15px'}}>
              <div className="card-title-group mx-1">
                <div className="card-tools">
                  <div className="border rounded" style={{padding: '5px'}}>
                  <Button className="btn-sm" color={activePage == 'documents' && 'light'} onClick={() => setActivePage('documents')}>Documents</Button>
                  <Button className="btn-sm" color={activePage == 'receivers' && 'light'} onClick={() => setActivePage('receivers')}>Receivers</Button>
                  </div>                  
                </div>
                <div className="card-tools">
                <ul className="nk-block-tools g-3">
                  <li>
                    <div className="form-inline flex-nowrap gx-3">
                      <div className="form-wrap">
                        <RSelect
                          options={[
                            { label: 'Stamp', value: 1 },
                            { label: 'Blank', value: 0 }
                          ]}
                          className="w-250px"
                          placeholder="Filter Type"
                          value={filterTypeTemp}
                          onChange={(val) => setFilterTypeTemp(val)}
                        />
                      </div>
                      <div className="btn-wrap">
                        <span className="d-none d-md-block">
                          <Button
                            disabled={!filterTypeTemp}
                            color="light"
                            outline
                            className="btn-dim"
                            onClick={() => handleFilterTypeApply()}
                          >
                            Apply
                          </Button>
                          {filterType && <Button
                            color="danger"
                            outline
                            className="btn ms-1"
                            onClick={() => handleFilterTypeReset()}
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
                        value={filterSearch}
                        placeholder="Document Name"
                        onChange={(e) => setFilterSearch(e.target.value)}
                      />
                    </div>
                  </li>
                  </ul>
                </div>
              </div>
              {activePage == 'documents' ? (
                <div className="border p-1 row mx-1 mt-3 rounded">
                  <div className="col-md-2">
                    <div className="text-gray">Total Document</div>
                    <div className="fs-4">123</div>
                  </div>
                  <div className="col-md-2">
                    <div className="text-gray">Total Employee</div>
                    <div className="fs-4">2045</div>
                  </div>
                  <div className="col-md-8 d-flex align-items-center">
                    <Link>See Report <Icon name="arrow-right" /></Link>
                  </div>
                </div>
              ) : (
              <div className="border p-1 row mx-1 mt-3 rounded">
                <div className="col-md-2">
                  <div className="text-gray">Total Employee</div>
                  <div className="fs-4">2045</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Sent</div>
                  <div className="fs-4">123</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Read</div>
                  <div className="fs-4">123</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Sign</div>
                  <div className="fs-4">123</div>
                </div>
                <div className="col-md-2">
                  <div className="text-gray">Total Stamp</div>
                  <div className="fs-4">123</div>
                </div>
                <div className="col-md-2 d-flex align-items-center">
                  <Link>See Report <Icon name="arrow-right" /></Link>
                </div>
              </div>
              )}

            </div>                    
            <DataTableBody compact>
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Name / Category</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Total Receiver</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Stamp</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>
              {!isFetching && documents?.docs?.map((item) => {
                return (
                  <DataTableItem key={item.id}>
                    <DataTableRow>
                      <Link
                        onClick={(ev) => {
                          ev.preventDefault();
                          handleClickView(item.document_id);
                        }}
                        className="project-title"
                      >
                        <UserAvatar className="sq" theme={item.color} text={findUpper(item.document_subject)} />
                        <div className="project-info">
                          <h6 className="title">{item.document_subject}</h6>
                          <div className="text-gray">{item.document_receiver}</div>
                        </div>
                      </Link>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span>{item.document_total} Employee</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      {item.document_is_stamp == 1 ? <Badge className="badge-dim" color="primary">E-Materai</Badge> : <Badge className="badge-dim" color="secondary">Blank</Badge>}
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="tb-lead">{moment(item.document_created).format('DD MMMM YYYY')}</span>
                      <span>{moment(item.document_created).format('HH:mm A')}</span>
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
                                <li onClick={() => onDeleteClick(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="cross-circle"></Icon>
                                    <span>Delete</span>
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
                {documents?.docs?.length == 0 && <span className="text-silent">No document found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && documents.docs.length > 0 && (
                  <PaginationComponent
                    itemPerPage={documents.limit}
                    totalItems={documents.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (documents?.totalData) ? (documents?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(documents?.totalData ?? 0) : 0}</span>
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
          closeModal={() => handleCloseModal()}
          onSubmit={handleCreate}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};

export default DocumentIndex;
