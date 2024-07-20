import React, { useEffect, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import download from 'downloadjs';
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Form, Modal, ModalBody, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/Utils";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import { formatTime } from "../../../utils/helpers";
import { memoizedUserSelector, selectCurrentToken } from "../../../store/reducers/authSlice";
import { useRecapitulationApprovedMutation, useRecapitulationCheckedMutation, useRecapitulationDeleteMutation, useRecapitulationGenerateMutation, useRecapitulationImportMutation, useRecapitulationPublishMutation, useRecapitulationRejectMutation, useRecapitulationTemplateMutation, useRecapitulationViewQuery } from "./recapitulationApi";

const RecapView = () => {
  const title = 'Recapitulation';
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector(memoizedUserSelector);

  const token = useSelector(selectCurrentToken);
  const { id } = location.state;
  const [sm, updateSm] = useState(false);
  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
  const [progressText, setProgressText] = useState('Waiting');
  const [progress, setProgress] = useState(0);
  const [otherJobs, setOtherJobs] = useState(0);
  const [modalImport, setModalImport] = useState(false);
  const [isLoadingApproval, setIsLoadingApproval] = useState({
    checked: false,
    publish: false,
    approve: false,
    reject: false,
  })
  const [isLoadingGenerate, setIsLoadingGenerate] = useState(false);
  const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
  const [isLoadingUpload, setIsLoadingUpload] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [fileImport, setFileImport] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [recapDetail, setRecapDetail] = useState([]);
  const [recapHeader, setRecapHeader] = useState(null);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const [checkedRecapApi] = useRecapitulationCheckedMutation();
  const [publishRecapApi] = useRecapitulationPublishMutation();
  const [approvedRecapApi] = useRecapitulationApprovedMutation();
  const [rejectRecapApi] = useRecapitulationRejectMutation();
  const [importRecapApi] = useRecapitulationImportMutation();
  const [deleteRecapApi] = useRecapitulationDeleteMutation();
  const [downloadRecapTemplateApi] = useRecapitulationTemplateMutation();
  const [generateRecapApi] = useRecapitulationGenerateMutation();
  const { data: recapitulation, isLoading, isFetching, refetch } = useRecapitulationViewQuery({
    id,
    filters: {
      page: currentPage,
      limit: itemPerPage,
    }
  });

  const handlePublish = () => {
    Swal.fire({
      title: `Publish Recapitulation?`,
      text: "Are you sure want to publish this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, publish`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, publish: true });
          await publishRecapApi(id).unwrap();

          setAlert({
            open: true,
            message: `Recapitulation has been published`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          await refetch();
          setIsLoadingApproval({ ...isLoadingApproval, publish: false });
        }
      }
    });
  }

  const handleChecked = () => {
    Swal.fire({
      title: `Checked Recapitulation?`,
      text: "Are you sure want to Checked this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Checked`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, checked: true });
          await checkedRecapApi(id).unwrap();

          setAlert({
            open: true,
            message: `Recapitulation has been Checked`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          await refetch();
          setIsLoadingApproval({ ...isLoadingApproval, checked: false });
        }
      }
    });
  }

  const handleApprove = () => {
    Swal.fire({
      title: `Approve Recapitulation?`,
      text: "Are you sure want to Approve this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Approve`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, approve: true });
          await approvedRecapApi(id).unwrap();

          setAlert({
            open: true,
            message: `Recapitulation has been Approved`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          await refetch();
          setIsLoadingApproval({ ...isLoadingApproval, approve: false });
        }
      }
    });
  }

  const handleReject = () => {
    Swal.fire({
      title: `Reject Recapitulation?`,
      text: "Are you sure want to Reject this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Reject`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, reject: true });
          await rejectRecapApi(id).unwrap();

          setAlert({
            open: true,
            message: `Recapitulation has been Rejected`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          await refetch();
          setIsLoadingApproval({ ...isLoadingApproval, reject: false });
        }
      }
    });
  }

  const handleDelete = (e) => {
    e.preventDefault();
    Swal.fire({
      title: `Delete Recapitulation`,
      text: "Are you sure want to delete this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingDelete(true);
          await deleteRecapApi(id).unwrap();

          setAlert({
            open: true,
            message: `Recapitulation has been deleted`,
            type: 'success',
          });

          setTimeout(() => {
            navigate('/payroll/recapitulation');
          }, 2000);
        } catch (err) {
          setAlert({
            open: true,
            message: err.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingDelete(false);
        }
      }
    });
  }

  const handleGenerate = (e) => {
    e.preventDefault();
    Swal.fire({
      title: `Generate Recapitulation`,
      text: "Are you sure want to generate this recapitulation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, generate`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingGenerate(true);
          await generateRecapApi(id).unwrap();

          setIsOnProgressWorker(true);
          setProgress(0);
          setProgressText('Waiting');
          setAlert({
            open: true,
            message: `Recapitulation generate has been scheduled`,
            type: 'success',
          });
        } catch (err) {
          setAlert({
            open: true,
            message: err?.data?.message || err.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingGenerate(false);
        }
      }
    });
  }

  const handleImport = async (event) => {
    event.preventDefault();
    setIsLoadingUpload(true);

    try {
      const formValues = new FormData();
      formValues.append('file', fileImport);

      await importRecapApi({ id, body: formValues }).unwrap();
      setIsOnProgressWorker(true);
      setProgress(0);
      setProgressText('Waiting');
      setModalImport(false);
      setAlert({
        open: true,
        message: `Recapitulation import has been scheduled`,
        type: 'success',
      });
    } catch (err) {
      setAlert({
        open: true,
        message: err?.data?.message ?? err.message,
        type: 'danger',
      })
    } finally {
      setModalImport(false);
      setIsLoadingUpload(false);
    }
  }

  const handleDownloadTemplate = async () => {
    setIsLoadingTemplate(true);

    try {
      const { data } = await downloadRecapTemplateApi(id);
      download(data, 'import-summary.xlsx');
    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingTemplate(false);
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type;

      // Add '.xlsx' to the accepted file types
      if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
        // Valid file type
        setFileImport(file);
      } else {
        // Invalid file type, you may want to handle this case accordingly
        console.log('Invalid file type. Please select an image, PDF, or Excel file.');
      }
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

  useEffect(() => {
    if (recapitulation) {
      setRecapHeader(recapitulation.header);
      setRecapDetail(recapitulation.detail);
    }
  }, [recapitulation]);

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
    let sse;

    sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/regional/recapitulation/${id}/process`, {
      withCredentials: true,
      authorizationHeader: `Bearer ${token}`
    });

    async function getRealtimeData(data) {
      if (data.totalDone == 0 && data.totalProcess == 0) {
        if (isOnProgressWorker) {
          await refetch();
        }

        setProgress(0);
        setIsOnProgressWorker(false);
      } else {
        setIsOnProgressWorker(true);
        if (data.totalDone == 1) {
          setProgressText('Finalizing');
        } else if (data.totalDone != data.totalProcess) {
          setOtherJobs(0);
          setProgressText('Processing');
        } else {
          if (data.otherJobs > 0) {
            setOtherJobs(data.otherJobs);
          }
          setProgressText('Waiting');
        }

        const percentage = ((data.totalProcess - data.totalDone) / data.totalProcess) * 100;

        setProgress(percentage.toFixed(1));
      }
    }

    sse.onmessage = async (event) => await getRealtimeData(JSON.parse(event.data));
    sse.onerror = (e) => {
      // error log here 
      sse.close();
    }

    return () => {
      sse?.close();
    };
  }, [isOnProgressWorker]);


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
              <BlockDes className="text-soft">
                <span>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Branch</Badge>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Branch</Badge>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Branch</Badge>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 3) ? 'primary' : 'light'} className="me-1">4 Operator Admin</Badge>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 4) ? 'primary' : 'light'} className="me-1">5 Supervisor Admin</Badge>
                  <Badge color={(recapHeader && recapHeader?.recap_branch_status > 5) ? 'primary' : 'light'} className="me-1">6 Manager Admin</Badge>
                </span>
              </BlockDes>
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
                    {/* Operator/Supervisor Stage */}
                    {(recapHeader && recapHeader.recap_branch_status == 0) ? (
                      <>
                        {isOnProgressWorker && (
                          <li>
                            <div className="w-250px d-flex flex-column">
                              <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                              <Progress striped animated value={progress} className="progress-lg bg-light">
                              </Progress>
                            </div>
                          </li>
                        )}
                        {['supervisor', 'operator'].includes(user.user_role) && (
                          <>
                            {!isOnProgressWorker && (
                              <>
                                {(recapDetail && recapHeader.recap_branch_employee == recapDetail.totalData) && (
                                  <li onClick={() => handlePublish()}>
                                    <Link tag="a" className="btn btn-success" onClick={(e) => e.preventDefault()}>
                                      {isLoadingApproval.publish ? <Spinner color="dark" size='sm' /> : 'Publish'}
                                    </Link>
                                  </li>
                                )}
                                {(recapHeader.recap_branch_status == 0) && (
                                  <>
                                    {recapDetail.totalData == 0 ? (
                                      <li>
                                        <Link tag="a" className="btn btn-primary" onClick={handleGenerate}>
                                          {isLoadingGenerate ? <Spinner color="dark" size='sm' /> : 'Generate'}
                                        </Link>
                                      </li>
                                    ) : (
                                      <li>
                                        <Link tag="a" className="btn btn-light" onClick={(e) => {
                                          e.preventDefault();
                                          setModalImport(true);
                                        }}>
                                          Import Summary
                                        </Link>
                                      </li>
                                    )}
                                    <li>
                                      <Link tag="a" className="btn btn-danger" onClick={handleDelete}>
                                        {isLoadingDelete ? <Spinner color="dark" size='sm' /> : ' Delete'}
                                      </Link>
                                    </li>
                                  </>
                                )}
                              </>
                            )}
                          </>
                        )}

                      </>
                    ) : <></>}

                    {/* Supervisor Stage */}
                    {(user.user_role == 'supervisor' && recapHeader?.recap_branch_status == 1) && (
                      <>
                        <li onClick={() => handleChecked()}>
                          <Link tag="a" className="btn btn-success" onClick={(e) => e.preventDefault()}>
                            {isLoadingApproval.checked ? <Spinner color="dark" size='sm' /> : 'Checked'}
                          </Link>
                        </li>
                        <li onClick={() => handleReject()}>
                          <Link tag="a" className="btn btn-danger" onClick={(e) => e.preventDefault()}>
                            {isLoadingApproval.reject ? <Spinner color="dark" size='sm' /> : 'Reject'}
                          </Link>
                        </li>
                      </>
                    )}

                    {/* Manager Stage */}
                    {(user.user_role == 'manager' && recapHeader?.recap_branch_status == 2) && (
                      <>
                        <li onClick={() => handleApprove()}>
                          <Link tag="a" className="btn btn-success" onClick={(e) => e.preventDefault()}>
                            {isLoadingApproval.approve ? <Spinner color="dark" size='sm' /> : 'Approve'}
                          </Link>
                        </li>
                        <li onClick={() => handleReject()}>
                          <Link tag="a" className="btn btn-danger" onClick={(e) => e.preventDefault()}>
                            {isLoadingApproval.reject ? <Spinner color="dark" size='sm' /> : 'Reject'}
                          </Link>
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
            <div className="card-inner">
              <Row>
                <Col md="2">
                  <small className="tb-head">PERIODE</small>
                  <h5>{recapitulation && moment(`${recapitulation.header.recap_branch_year}-${recapitulation.header.recap_branch_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                </Col>
                <Col md="3">
                  <small className="tb-head">ATTENDANCE</small>
                  <h5>
                    <span>{recapitulation && moment(recapitulation.header.recap_branch_att_start).format('DD MMM YYYY')}</span>
                    {' '} - {' '}
                    <span>{recapitulation && moment(recapitulation.header.recap_branch_att_end).format('DD MMM YYYY')}</span>
                  </h5>
                </Col>
                <Col md="2">
                  <small className="tb-head">TOTAL EMPLOYEE</small>
                  <h5>
                    <span>
                      {recapitulation && recapitulation.header.recap_branch_employee}
                    </span>
                    {recapDetail && recapDetail.totalData > 0 ? (
                      <span>
                        {` / ${recapDetail?.totalData}`}
                      </span>
                    ) : ''}
                  </h5>
                </Col>
                {recapHeader?.recap_company_work_day > 0 && (
                  <Col md="2">
                    <small className="tb-head">EFFECTIVE WORKING DAYS</small>
                    <h5>{formatNumber(recapHeader?.recap_company_work_day)} Days</h5>
                  </Col>
                )}
              </Row>
            </div>
            <DataTableBody compact>
              <DataTableHead>
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Overtime</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">BUML</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">LATE</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">PRESENT</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {(!isFetching || isOnProgressWorker) && recapDetail.docs?.map((item) => {
                return (
                  <DataTableItem key={item.recapitulation_id}>
                    <DataTableRow>
                      <div className="user-card">
                        <UserAvatar
                          theme={item.avatarBg}
                          className="xs"
                          text={findUpper(item.employee_name)}
                          image={item.image}
                        ></UserAvatar>
                        <div className="user-name">
                          <span className="tb-lead">{item.employee_name}</span>
                          <span className="text-muted fw-normal">{item.position_name}</span>
                        </div>
                      </div>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.employee_nip} </span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{formatTime(item.recapitulation_overtime_effective_hours) != '-' ? formatTime(item.recapitulation_overtime_effective_hours) : '0 Minute'}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>Rp. {formatNumber(item.recapitulation_overtime_meal)}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{formatTime(item.recapitulation_late) != '-' ? formatTime(item.recapitulation_late) : '0 Minute'}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{formatNumber(item.recapitulation_work_day)} Days</span>
                    </DataTableRow>
                  </DataTableItem>
                );
              })}

            </DataTableBody>

            {recapDetail?.docs?.length == 0 && (
              <div className="card-inner text-center">
                <span className="text-silent">No employee found</span>
              </div>
            )}

            {recapDetail?.totalPage > 0 && (
              <div className="card-inner py-2">
                <div className="text-center">
                  {(isFetching && !isOnProgressWorker) && <Spinner />}
                </div>
                <div className="d-flex justify-between">
                  {!isLoading && recapDetail?.docs?.length > 0 && (
                    <PaginationComponent
                      itemPerPage={recapDetail.limit}
                      totalItems={recapDetail.totalData}
                      paginate={onPageChange}
                      currentPage={currentPage}
                    />
                  )}
                  <div>
                    <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (recapDetail.totalData) ? (recapDetail.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(recapDetail.totalData ?? 0) : 0}</span>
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
            )}
          </DataTable>
        </Block>

        <Modal isOpen={modalImport} toggle={() => setModalImport(false)} className="modal-dialog-centered" size="md">
          <ModalBody>
            <a
              href="#cancel"
              onClick={(ev) => {
                ev.preventDefault();
                setModalImport(false);
              }}
              className="close"
            >
              <Icon name="cross-sm"></Icon>
            </a>
            <div className="p-2">
              <h5 className="title">Recapitulation</h5>
              <div className="mt-4">
                <Form className="row gy-4" onSubmit={handleImport}>
                  <Col md="12">
                    <div className="form-group">
                      <div className="d-flex flex-row justify-content-between">
                        <label className="form-label">Document</label>
                        <div>
                          {isLoadingTemplate ? <Spinner size="sm" /> : <Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
                            Download Template
                          </Badge>}
                        </div>
                      </div>
                      <div className="form-control-wrap">
                        <div className="form-file">
                          <input required type="file" accept=".xlsx" className="btn btn-outline-light w-100" id="customMultipleFiles" onChange={handleFileChange} />
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col size="12">
                    <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                      <li>
                        <Button color="primary" size="md" type="submit" disabled={isLoadingUpload}>
                          {isLoadingUpload ? <Spinner color="light" size={"sm"} /> : "Submit"}
                        </Button>
                      </li>
                      <li>
                        <Button
                          onClick={(ev) => {
                            ev.preventDefault();
                            setModalImport(false);
                          }}
                          className="link link-light"
                        >
                          Cancel
                        </Button>
                      </li>
                    </ul>
                  </Col>
                </Form>
              </div>
            </div>
          </ModalBody>
        </Modal>

      </Content>
    </React.Fragment>
  );
};
export default RecapView;
