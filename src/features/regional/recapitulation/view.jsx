import React, { useEffect, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import download from 'downloadjs';
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Form, Modal, ModalBody, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { selectCurrentToken } from "../../../store/reducers/authSlice";
import { useRecapitulationDeleteMutation, useRecapitulationGenerateMutation, useRecapitulationImportMutation, useRecapitulationTemplateMutation, useRecapitulationViewQuery } from "./recapitulationApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "../../../components/Component";

const RecapView = () => {
  const title = 'Recapitulation';
  const location = useLocation();
  const navigate = useNavigate();

  const token = useSelector(selectCurrentToken);
  const { id } = location.state;
  const [sm, updateSm] = useState(false);
  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
  const [progressText, setProgressText] = useState('Waiting');
  const [progress, setProgress] = useState(0);
  const [otherJobs, setOtherJobs] = useState(0);
  const [modalImport, setModalImport] = useState(false);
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

  const [importApi] = useRecapitulationImportMutation();
  const [deleteApi] = useRecapitulationDeleteMutation();
  const [downloadTemplateApi] = useRecapitulationTemplateMutation();
  const [generateApi] = useRecapitulationGenerateMutation();
  const { data: recapitulation, isLoading, isFetching, refetch } = useRecapitulationViewQuery({
    id, filters: {
      page: currentPage,
      limit: itemPerPage,
    }
  });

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
          await deleteApi(id).unwrap();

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
          await generateApi(id).unwrap();

          setIsOnProgressWorker(true);
          setProgress(0);
          setProgressText('Waiting');
          setAlert({
            open: true,
            message: `Recapitulation generate has been scheduled`,
            type: 'success',
          });
        } catch (err) {
          console.log(err);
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

      await importApi({ id, body: formValues }).unwrap();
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
        message: err.message,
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
      const { data } = await downloadTemplateApi(id);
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
                {(recapHeader && recapHeader.recap_branch_status == 0) ? (
                  <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                    <ul className="nk-block-tools g-3">
                      {isOnProgressWorker && (
                        <li>
                          <div className="w-250px d-flex flex-column">
                            <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                            <Progress striped animated value={progress} className="progress-lg bg-light">
                            </Progress>
                          </div>
                        </li>
                      )}
                      {!isOnProgressWorker && <>
                        {(recapDetail && recapDetail.totalData == 0) && (
                          <li>
                            <Link tag="a" className="btn btn-primary" onClick={handleGenerate}>
                              {isLoadingGenerate ? <Spinner color="dark" size='sm' /> : 'Generate'}
                            </Link>
                          </li>
                        )}
                        <li>
                          <Link tag="a" className="btn btn-light" onClick={(e) => {
                            e.preventDefault();
                            setModalImport(true);
                          }}>
                            Import Summary
                          </Link>
                        </li>
                        <li>
                          <Link tag="a" className="btn btn-danger" onClick={handleDelete}>
                            {isLoadingDelete ? <Spinner color="dark" size='sm' /> : ' Delete'}
                          </Link>
                        </li>
                      </>}
                    </ul>
                  </div>
                ) : <></>}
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
                <Col md="3">
                  <small className="tb-head">RECAPITULATION DATE</small>
                  <h5>{recapitulation && moment(recapitulation.header.recap_branch_created).format('DD MMMM YYYY')}</h5>
                </Col>
                <Col md="3">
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
                <Col md="3">
                  <small className="tb-head">TOTAL EMPLOYEE</small>
                  <h5>
                    <span>
                      {recapitulation && recapitulation.header.recap_branch_employee}
                    </span>
                    {recapDetail && recapDetail.totalData > 0 ? <span>
                      {` / ${recapDetail?.totalData}`}
                    </span> : ''}
                  </h5>
                </Col>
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
                  <span className="sub-text">ABSENT</span>
                </DataTableRow>
              </DataTableHead>

              {/*Head*/}
              {(!isFetching || isOnProgressWorker) && recapDetail.docs?.map((item) => {
                return (
                  <DataTableItem key={item.recapitulation_id}>
                    <DataTableRow>
                      <Link to={`/hr/employee/${item.employee_id}`}>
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
                      </Link>
                    </DataTableRow>
                    <DataTableRow>
                      <span className="tb-lead">{item.employee_nip} </span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.recapitulation_overtime_effective_hours}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span>{item.recapitulation_overtime_meal}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.recapitulation_late}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.recapitulation_absent}</span>
                    </DataTableRow>
                  </DataTableItem>
                );
              })}

            </DataTableBody>

            <div className="card-inner py-2">
              <div className="text-center">
                {(isFetching && !isOnProgressWorker) && <Spinner />}
                {recapDetail?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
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
