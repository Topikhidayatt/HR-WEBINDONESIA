import React, { useEffect, useRef, useState } from 'react'

import _ from 'lodash';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import SimpleBar from "simplebar-react";
import { useLocation } from 'react-router';
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import VariableModal from './VariableModal';
import Head from "../../../layout/head/Head";
import CoordinateModal from './CoordinateModal';
import { findUpper } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useDocumentCoordinateMutation, useDocumentDeleteMasterFileMutation, useDocumentUploadMasterFileMutation, useDocumentViewQuery } from './documentApi';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';
import EmployeeModal from './EmployeeModal';

const DocumentView = () => {
  const title = 'Document';
  const location = useLocation();
  const { id } = location.state;

  const filterMasterRef = useRef(null);
  const [isLoadingData, setIsLoadingData] = useState({ receiver: false, uploadFile: false, deleteFile: false, coordinate: false });
  const [employees, setEmployees] = useState([]);
  const [modal, setModal] = useState({ variable: false });
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [view, setView] = useState({ edit: false, add: false, details: false });

  const [documentCoordinateApi] = useDocumentCoordinateMutation();
  const [documentDeleteMasterFileApi] = useDocumentDeleteMasterFileMutation();
  const [documentUploadMasterFileApi] = useDocumentUploadMasterFileMutation();
  const { data: document, isLoading, refetch } = useDocumentViewQuery(id);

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

  const toggle = (type) => {
    setView({
      add: type === "add",
    });
  };

  const handleCheckSaldo = () => {
    return true;
  }

  const onCreateSubmit = async () => {

  }

  const handleCoordinateSave = async (data) => {
    try {
      setIsLoadingData({ ...isLoadingData, coordinate: true });

      await documentCoordinateApi({
        id,
        body: data
      }).unwrap();

      setAlert({
        open: true,
        message: 'Coordinate has been updated',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      });
    } finally {
      setModal({ ...modal, coordinate: false });
      setIsLoadingData({ ...isLoadingData, coordinate: false });
      await refetch();
    }
  }

  const handleFileDelete = async () => {
    Swal.fire({
      title: `Delete Master File?`,
      text: "Are you sure want to delete this master file?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, deleteFile: true });

          await documentDeleteMasterFileApi(id).unwrap();

          setAlert({
            open: true,
            message: 'Master File has been deleted',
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
          setIsLoadingData({ ...isLoadingData, deleteFile: false });
        }
      }
    });
  }

  const handleFileMasterClick = () => {
    if (filterMasterRef.current) {
      // Resetting the value of the file input
      filterMasterRef.current.value = null;
      // Triggering click event on file input
      filterMasterRef.current.click();
    }
  }

  const handleUploadFileMaster = async (e) => {
    Swal.fire({
      title: `Upload Master File?`,
      text: "Are you sure want to upload this master file?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Upload`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, uploadFile: true });

          const formData = new FormData();

          formData.append('file', e.target.files[0]);

          await documentUploadMasterFileApi({
            id,
            body: formData
          }).unwrap();

          setAlert({
            open: true,
            message: 'Master File has been uploaded',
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

  const onSubmit = () => {
    return true;
  }

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h5" page>
                {title}
              </BlockTitle>
              <div>
                <span>
                  <Badge color={(document && document?.document_header_progress > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
                  <Badge color={(document && document?.document_header_progress > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge>
                </span>
              </div>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <div className="toggle-expand-content" >
                  <ul className="nk-block-tools g-3">
                    <li>
                      <Button color="light" onClick={() => handleCheckSaldo()}>Check Balance</Button>
                    </li>
                    {document && document.document_header_progress == 0 && document.document_details.length > 0 && (
                      <li>
                        <Button color="primary" onClick={() => handleCheckSaldo()}>Publish</Button>
                      </li>
                    )}
                    {document && document.document_details.length == 0 && (
                      <li>
                        <Button color="danger" onClick={() => handleCheckSaldo()}>Delete Document</Button>
                      </li>
                    )}
                    <li></li>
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
          <Row className="g-2">
            {isLoading ? (
              <>
                <Col md="3">
                  <Skeleton height={466} />
                </Col>
                <Col md="9">
                  <Skeleton height={466} />
                </Col>
              </>
            ) : (
              <>
                <Col md="3">
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Detail Document</h6>
                      {document.document_header_stamp == 1 && (
                        <div><Badge color="primary">E-Materai</Badge></div>
                      )}
                    </CardHeader>
                    <CardBody>
                      <div className='mb-3'>
                        <div className='text-gray'>Company</div>
                        <div className="text-black"><strong>{document.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Category</div>
                        <div className="text-black"><strong>{document.document_category_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Subject</div>
                        <div className="text-black"><strong>{document.document_header_subject}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Description</div>
                        <div className="text-black"><strong>{document.document_header_description}</strong></div>
                      </div>
                      <div>
                        {document.document_header_file != null ? (
                          <>
                            <div className="d-flex justify-between">
                              <div className='text-gray'>Master File</div>
                              {['docx', 'doc'].includes(document.document_header_file_type) && (
                                <Link onClick={(e) => {
                                  e.preventDefault();
                                  setModal({ ...modal, variable: true });
                                }}>
                                  Shortcode
                                </Link>
                              )}
                            </div>
                            <div className="text-black">
                              <a target='_blank' href={document.document_header_file_url_doc}>{document.document_header_file}</a>
                            </div>
                            {document.document_header_progress == 0 && document.document_details.length == 0 && (
                              <div className='mt-2'>
                                <Button color="danger" className="btn-block mb-2" onClick={() => handleFileDelete()}>
                                  {isLoadingData.deleteFile ? <Spinner color="light" size={"sm"} /> : "Delete File"}
                                </Button>
                                <Button color="primary" className="btn-block" onClick={() => setModal({ ...modal, coordinate: true })}>Set Stamp Position</Button>
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <div className='mt-2'>
                              <div>
                                <input
                                  type="file"
                                  ref={filterMasterRef}
                                  className="d-none"
                                  accept=".docx, .doc"
                                  onChange={(e) => handleUploadFileMaster(e)}
                                  id="upload-file-master"
                                />
                                <Button color="primary" className="btn-block mb-2" disabled={isLoadingData.uploadFile} onClick={handleFileMasterClick}>
                                  {isLoadingData.uploadFile ? <Spinner color="light" size={"sm"} /> : "Upload File"}
                                </Button>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </Col>

                <Col md="9">
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Employee <Badge color="light">{_.capitalize(document.document_header_receiver)}</Badge></h6>
                      {document.document_header_file != null && !_.isEmpty(document?.document_stamps) && (
                        <div>
                          <Button className='btn btn-xs btn-primary' onClick={() => toggle("add")}><Icon className="me-1" name="user-add" /> Add Employee</Button>
                        </div>
                      )}
                    </CardHeader>
                    <CardBody className='p-0'>
                      <div className="py-2 px-4 border-bottom d-flex justify-between align-items-center">
                        <div>
                          <span>Total Employee:</span> <strong>{document.document_details.length}</strong>
                        </div>
                        <div className='d-flex align-items-center'>
                          <div className='pe-2 border-end'>
                            {/* <Button color="danger" className='me-1' onClick={() => toggle("add")}>Generate</Button>
                            <Button color="light" onClick={() => toggle("add")}>Delete</Button> */}
                          </div>
                          <div className="form-control-wrap ms-2">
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
                        </div>
                      </div>
                      <DataTable className="border-0">
                        <DataTableBody compact>
                          <DataTableHead className="nk-tb-item nk-tb-head">
                            <DataTableRow className="nk-tb-col-check">
                              <div className="custom-control custom-control-sm custom-checkbox notext">
                                <input
                                  type="checkbox"
                                  className="custom-control-input"
                                  id="uid"
                                />
                                <label className="custom-control-label" htmlFor="uid"></label>
                              </div>
                            </DataTableRow>
                            <DataTableRow size="lg">
                              <span className="sub-text">Name</span>
                            </DataTableRow>
                            <DataTableRow size="lg">
                              <span className="sub-text">NIP</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Group / Branch</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Sent</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Read</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Sign</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Stamp</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Status</span>
                            </DataTableRow>
                            <DataTableRow className="text-end">
                              <span className="sub-text">Action</span>
                            </DataTableRow>
                          </DataTableHead>
                          {document.document_details.map((item) => (
                            <DataTableItem>
                              <DataTableRow className="nk-tb-col-check">
                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                  <input
                                    type="checkbox"
                                    className="custom-control-input"
                                  // defaultChecked={item.checked}
                                  // id={item._id + "uid1"}
                                  // key={Math.random()}
                                  // onChange={(e) => onSelectChange(e, item._id)}
                                  />
                                  <label className="custom-control-label" htmlFor={"uid1"}></label>
                                </div>
                              </DataTableRow>
                              <DataTableRow>
                                <Link
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                  }}
                                  className="project-title"
                                >
                                  <UserAvatar className="sq" theme="primary" text={findUpper('UP')} />
                                  <div className="project-info">
                                    <h6 className="title">Ahmad Handayani</h6>
                                    <div className="text-gray">Driver</div>
                                  </div>
                                </Link>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span>123455666</span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <div>CMOS Jakarta Wisma I</div>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span><Icon name="check" /></span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span><Icon name="check" /></span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span><Icon name="check" /></span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span><Icon name="check" /></span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <Badge color="light">Created</Badge>
                              </DataTableRow>
                              <DataTableRow className="nk-tb-col-tools">
                                <ul className="nk-tb-actions gx-1">
                                  <li>
                                    <UncontrolledDropdown>
                                      <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                        <Icon name="more-h"></Icon>
                                      </DropdownToggle>
                                      <DropdownMenu end>
                                        <ul className="link-list-opt">
                                          <li onClick={() => onDeleteClick(item.id)}>
                                            <DropdownItem
                                              tag="a"
                                              href="#edit"
                                              onClick={(ev) => {
                                                ev.preventDefault();
                                              }}
                                            >
                                              <Icon name="repeat"></Icon>
                                              <span>Generate</span>
                                            </DropdownItem>
                                          </li>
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
                          ))}
                        </DataTableBody>
                        <div className="card-inner py-2">
                          <div className="text-center">
                            {document.document_details.length == 0 && <span className="text-silent">You have no document generated, please generate first</span>}
                          </div>
                        </div>
                      </DataTable>
                    </CardBody>
                  </Card>
                </Col>
              </>
            )}
          </Row>
        </Block>

        <VariableModal modal={modal.variable} closeModal={() => setModal({ ...modal, variable: false })} />
        <CoordinateModal
          modal={modal.coordinate}
          closeModal={() => setModal({ ...modal, coordinate: false })}
          document={document?.document_header_file_url_pdf}
          coordinates={document?.document_stamps}
          isLoading={isLoadingData.coordinate}
          onSubmit={handleCoordinateSave}
        />
        <EmployeeModal 
          show={view.add}
        />

      
        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment >
  )
}

export default DocumentView;