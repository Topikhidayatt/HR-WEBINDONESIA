import React, { useEffect, useRef, useState } from 'react'

import _ from 'lodash';
import Swal from 'sweetalert2';
import download from 'downloadjs';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/Utils";
import { memoizedUserSelector, selectCurrentToken } from '@store/reducers/authSlice';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import EmployeeModal from './EmployeeModal';
import { useDocumentReceiverExportCsvMutation, useDocumentReceiverExportExcelMutation } from './documentReceiverApi';
import { useDocumentApprovedMutation, useDocumentCoordinateMutation, useDocumentDeleteDetailMultipleMutation, useDocumentDeleteDetailSingleMutation, useDocumentDeleteMasterFileMutation, useDocumentDeleteMutation, useDocumentGenerateDetailMutation, useDocumentGenerateMultipleMutation, useDocumentGenerateSingleMutation, useDocumentPublishMutation, useDocumentStampMutation, useDocumentUploadMasterFileMutation, useDocumentViewQuery } from './documentApi';

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';

const OnboardingView = () => {
  const title = 'Onboarding Detail';
  const { id } = useParams();
  const token = useSelector(selectCurrentToken);
  const user = useSelector(memoizedUserSelector);
  const navigate = useNavigate();

  const filterMasterRef = useRef(null);
  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
  const [progressText, setProgressText] = useState('Waiting');
  const [progress, setProgress] = useState(0);
  const [otherJobs, setOtherJobs] = useState(0);
  const [modal, setModal] = useState({ variable: false });
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [view, setView] = useState({ edit: false, add: false, details: false });
  const [filterSearch, setFilterSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(10);
  const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
  const [detail, setDetails] = useState([]);
  const [currentItems, setCurrentItems] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState({
    export: false,
    receiver: false,
    uploadFile: false,
    deleteFile: false,
    coordinate: false,
    generateDetail: false,
    deleteMultiple: false,
    publish: false,
    approve: false,
    delete: false,
    stamp: {
      id: null,
      type: null,
      loading: false,
    }
  });

  const [exportReceiverExcelApi] = useDocumentReceiverExportExcelMutation();
  const [exportReceiverCsvApi] = useDocumentReceiverExportCsvMutation();
  const [documentDeleteApi] = useDocumentDeleteMutation();
  const [documentPublishApi] = useDocumentPublishMutation();
  const [documentApprovedApi] = useDocumentApprovedMutation();
  const [documentStampApi] = useDocumentStampMutation();
  const [documentDetaiSinglelDeleteApi] = useDocumentDeleteDetailSingleMutation();
  const [documentDetailMultipleDeleteApi] = useDocumentDeleteDetailMultipleMutation();
  const [documentCoordinateApi] = useDocumentCoordinateMutation();
  const [documentDeleteMasterFileApi] = useDocumentDeleteMasterFileMutation();
  const [documentUploadMasterFileApi] = useDocumentUploadMasterFileMutation();
  const [documentGenerateMultiple] = useDocumentGenerateMultipleMutation();
  const [documentGenerateSingle] = useDocumentGenerateSingleMutation();
  const [documentGenerateDetailApi] = useDocumentGenerateDetailMutation();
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

  useEffect(() => {
    if (document && document?.document_details) {
      // Filter search
      let filteredDetails = document?.document_details;
      if (filterSearch.trim() !== '') {
        filteredDetails = filteredDetails.filter(detail => {
          return detail.employee_name.toLowerCase().includes(filterSearch.trim().toLowerCase()) || detail.employee_nip.toLowerCase().includes(filterSearch.trim().toLowerCase());
        });
      }

      setDetails(filteredDetails);

      // Get current list, pagination
      const lastIndex = currentPage * itemPerPage;
      const firstIndex = lastIndex - itemPerPage;

      const currentData = filteredDetails.slice(firstIndex, lastIndex);
      setCurrentItems(currentData);
    }
  }, [document, currentPage, filterSearch]);


  useEffect(() => {
    let sse;
    sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/document/${id}/process`, {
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
    sse.onerror = () => {
      // error log here 
      sse.close();
    }

    return () => {
      sse?.close();
    };
  }, [isOnProgressWorker]);

  const onCheckboxAll = () => {
    // Check if all checkboxes are already checked
    const allChecked = employeeCheckboxes.length === detail.length;
    const empsChecked = allChecked ? [] : detail.map((data) => data.employee_id);
    setEmployeeCheckboxes(empsChecked);
  };

  const onCheckboxSingle = (value) => {
    // Check if the checkbox corresponding to the given value is already checked
    const isChecked = employeeCheckboxes.includes(value);
    const updatedCheckboxes = isChecked
      ? employeeCheckboxes.filter((id) => id !== value)
      : [...employeeCheckboxes, value];
    setEmployeeCheckboxes(updatedCheckboxes);
  };

  const toggle = (type) => {
    setView({
      add: type === "add",
    });
  };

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

  const onGenerateEmployee = async (data) => {
    try {
      if (data.length == 0) {
        throw "Please select at least 1 employee!";
      }

      setIsLoadingData({ ...isLoadingData, generateDetail: true });

      await documentGenerateDetailApi({
        id,
        body: {
          employees: data
        }
      }).unwrap();

      setAlert({
        open: true,
        message: 'Document has been generated',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error || error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      });
    } finally {
      await refetch();
      setIsLoadingData({ ...isLoadingData, generateDetail: false });
      toggle();
    }
  }

  const handleGenerateMultiple = async () => {
    Swal.fire({
      title: `Generate Document Employee?`,
      text: "Are you sure want to generate document employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Generate`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, uploadFile: true });

          await documentGenerateMultiple({
            id,
            body: {
              employees: employeeCheckboxes
            }
          }).unwrap();

          setIsOnProgressWorker(true);

          setAlert({
            open: true,
            message: 'Document Employee Generate has been scheduled',
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message || 'Internal Server Error',
            type: 'danger',
          });
        } finally {
          setEmployeeCheckboxes([]);
          await refetch();
          setIsLoadingData({ ...isLoadingData, uploadFile: false });
        }
      }
    });
  }

  const handleGenerateSingle = async (employeeId) => {
    Swal.fire({
      title: `Generate Document Employee?`,
      text: "Are you sure want to generate document employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Generate`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, uploadFile: true });

          await documentGenerateSingle({
            id,
            body: {
              employee: employeeId
            }
          }).unwrap();

          setAlert({
            open: true,
            message: 'Document Employee has been generated',
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message || 'Internal Server Error',
            type: 'danger',
          });
        } finally {
          setEmployeeCheckboxes([]);
          await refetch();
          setIsLoadingData({ ...isLoadingData, uploadFile: false });
        }
      }
    });
  }

  const handleDeleteSingle = async (documentDetailId) => {
    Swal.fire({
      title: `Delete Document Employee?`,
      text: "Are you sure want to delete document employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, uploadFile: true });

          await documentDetaiSinglelDeleteApi(documentDetailId).unwrap();

          setAlert({
            open: true,
            message: 'Document employee has been deleted',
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

  const handleDeleteMultiple = async () => {
    Swal.fire({
      title: `Delete Document Employee?`,
      text: "Are you sure want to delete document employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, deleteMultiple: true });

          await documentDetailMultipleDeleteApi({
            id,
            body: { employees: employeeCheckboxes }
          }).unwrap();

          setAlert({
            open: true,
            message: 'Document employee has been deleted',
            type: 'success',
          })
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message || 'Internal Server Error',
            type: 'danger',
          });
        } finally {
          setEmployeeCheckboxes([]);
          await refetch();
          setIsLoadingData({ ...isLoadingData, deleteMultiple: false });
        }
      }
    });
  }

  const handlePublish = () => {
    Swal.fire({
      title: `Publish Document?`,
      text: "Are you sure want to publish this Document?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Publish`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, publish: true });
          await documentPublishApi(id).unwrap();

          setAlert({
            open: true,
            message: `Document has been published`,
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
          setIsLoadingData({ ...isLoadingData, publish: false });
        }
      }
    });
  }

  const handleApprove = () => {
    Swal.fire({
      title: `Approve Document?`,
      text: "Are you sure want to Approve this Document?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Approve`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, approve: true });
          await documentApprovedApi(id).unwrap();

          setAlert({
            open: true,
            message: `Document has been Approved`,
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
          setIsLoadingData({ ...isLoadingData, approve: false });
        }
      }
    });
  }

  const handleStampDetail = (detailId, type) => {
    Swal.fire({
      title: `Stamp Document ${type}?`,
      text: `Are you sure want to stamp this Document ${type}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Stamp`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, stamp: { loading: true, id: detailId, type } });
          await documentStampApi({ id: detailId, type }).unwrap();

          setAlert({
            open: true,
            message: `Document has been Stamped`,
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
          setIsLoadingData({ ...isLoadingData, stamp: { loading: false, id: null, type: null } });
        }
      }
    });
  }

  const handleDelete = () => {
    Swal.fire({
      title: `Delete Document?`,
      text: "Are you sure want to Delete this Document?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, delete: true });
          await documentDeleteApi(id).unwrap();

          setAlert({
            open: true,
            message: `Document has been Deleted`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingData({ ...isLoadingData, approve: false });
          setTimeout(() => {
            navigate('/hr/documents', { replace: true });
          }, 1000);
        }
      }
    });
  }

  const handleExport = async (type) => {
    try {
      setIsLoadingData({ ...isLoadingData, export: true });

      if (type == 'excel') {
        const { data } = await exportReceiverExcelApi({ search: filterSearch, id: id });

        download(data, `${document?.document_header_subject}.xlsx`);
      } else {
        const { data } = await exportReceiverCsvApi({ search: filterSearch, id: id });
        download(data, `${document?.document_header_subject}.csv`);
      }
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData({ ...isLoadingData, export: false });
    }
  }

  // Change Page
  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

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
                {document && (
                  <>
                    <div className="toggle-expand-content" >
                      <ul className="nk-block-tools g-3">
                        {isOnProgressWorker ? (
                          <li>
                            <div className="w-250px d-flex flex-column">
                              <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                              <Progress striped animated value={progress} className="progress-lg bg-light" />
                            </div>
                          </li>
                        ) : (
                          <>
                            {document && document?.document_header_progress == 0 && document?.document_details.length > 0 && user.user_role == 'supervisor' && (
                              <li>
                                <Button color="primary" onClick={() => handlePublish()}>
                                  {isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Publish"}
                                </Button>
                              </li>
                            )}
                            {document && document?.document_header_progress == 1 && user.user_role == 'manager' && (
                              <li>
                                <Button color="primary" onClick={() => handleApprove()}>
                                  {isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
                                </Button>
                              </li>
                            )}
                            {document && document?.document_header_progress == 0 && (
                              <li>
                                <Button color="danger" onClick={() => handleDelete()}>Delete</Button>
                              </li>
                            )}
                          </>
                        )}
                      </ul>
                    </div>
                  </>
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
                <Col md="4">
                  <Card className='border shadow mb-2'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Detail Candidate</h6>
                      <div>
                        <Button color="primary" size="sm">Edit</Button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className='mb-3'>
                        <div className='text-gray'>Name</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Gender</div>
                        <div className="text-black"><strong>{document?.document_category_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Religion</div>
                        <div className="text-black"><strong>{document?.document_header_subject}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Address</div>
                        <div className="text-black"><strong>{document?.document_header_description}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Last Study</div>
                        <div className="text-black"><strong>{document?.document_header_description}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>No KTP</div>
                        <div className="text-black"><strong>{document?.document_header_description}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>No NPWP</div>
                        <div className="text-black"><strong>{document?.document_header_description}</strong></div>
                      </div>
                    </CardBody>
                  </Card>
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Document</h6>
                      <div>
                        <Button color="primary" size="sm">Add</Button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className='mb-3'>
                        <div className='text-gray'>KTP</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>NPWP</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>SIM</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>STNK</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                    </CardBody>
                  </Card>
                </Col>
                <Col md="8">
                <Row className="mb-2">
                  <Col md="6">
                    <Card className='border shadow'>
                      <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                        <h6 className='mb-0 pb-0'>Psycotest</h6>
                      </CardHeader>
                      <CardBody>
                        <div className='mb-3'>
                          <div className='text-gray'>Date</div>
                          <div className="text-black"><input type="text" className='form-control' /></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Result</div>
                          <div className="text-black"><textarea className='form-control'></textarea></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Document</div>
                          <div className="text-black"><input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={(e) => console.log('Upload document')} /></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Score</div>
                          <div className="text-black"><input type="number" className='form-control' /></div>
                        </div>
                        <div className='mb-3'>
                          <Button color="primary">Submit</Button>
                        </div>
                      </CardBody>
                    </Card>
                  </Col>
                  <Col md="6">
                    <Card className='border shadow'>
                      <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                        <h6 className='mb-0 pb-0'>Interview</h6>
                      </CardHeader>
                      <CardBody>
                        <div className='mb-3'>
                          <div className='text-gray'>Date</div>
                          <div className="text-black"><input type="text" className='form-control' /></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Result</div>
                          <div className="text-black"><textarea className='form-control'></textarea></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Document</div>
                          <div className="text-black"><input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={(e) => console.log('Upload document')} /></div>
                        </div>
                        <div className='mb-3'>
                          <div className='text-gray'>Score</div>
                          <div className="text-black"><input type="number" className='form-control' /></div>
                        </div>
                        <div className='mb-3'>
                          <Button color="primary">Submit</Button>
                        </div>
                      </CardBody>
                    </Card>
                  </Col>
                </Row>
                <Row>
                  <Col md="12">
                  <Card className='border shadow mb-2'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Job History</h6>
                    </CardHeader>
                    <CardBody className='p-0'>
                      <DataTable className="border-0">
                        <DataTableBody compact>
                          <DataTableHead className="nk-tb-item nk-tb-head">
                            {!isOnProgressWorker && document?.document_header_progress == 0 && (
                              <DataTableRow className="nk-tb-col-check">
                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                  <input
                                    type="checkbox"
                                    className="custom-control-input"
                                    checked={employeeCheckboxes.length >= detail.length}
                                    onChange={() => onCheckboxAll()}
                                    id="employee-generate"
                                  />
                                  <label className="custom-control-label" htmlFor="employee-generate"></label>
                                </div>
                              </DataTableRow>
                            )}
                            <DataTableRow size="lg">
                              <span className="sub-text">Date</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Type</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Title</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Note</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Status</span>
                            </DataTableRow>
                            {!isOnProgressWorker && (
                              <DataTableRow className="text-end">
                                <span className="sub-text">Action</span>
                              </DataTableRow>
                            )}
                          </DataTableHead>
                          {currentItems.length > 0 && currentItems?.map((item) => (
                            <DataTableItem key={item.document_detail_id}>
                              {!isOnProgressWorker && document?.document_header_progress == 0 && (
                                <DataTableRow className="nk-tb-col-check">
                                  <div className="custom-control custom-control-sm custom-checkbox notext">
                                    <input
                                      type="checkbox"
                                      className="custom-control-input"
                                      checked={employeeCheckboxes.includes(item.employee_id)}
                                      id={item.employee_id}
                                      onChange={() => onCheckboxSingle(item.employee_id)}
                                    />
                                    <label className="custom-control-label" htmlFor={item.employee_id}></label>
                                  </div>
                                </DataTableRow>
                              )}
                              <DataTableRow>
                                <span className="project-title">
                                  <UserAvatar className="sq" theme="primary" text={findUpper(item.employee_name)} />
                                  <div className="project-info">
                                    <h6 className="title">{item.employee_name}</h6>
                                    <div className="text-gray">{item.employee_nip}</div>
                                  </div>
                                </span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span className="tb-lead">{item.company_group_name}</span>
                                <span className="sub-text">{item.branch_name}</span>
                              </DataTableRow>                              
                              <DataTableRow size="sm">
                                <Badge color="light">
                                  {item.document_detail_status}
                                </Badge>
                              </DataTableRow>
                              {!isOnProgressWorker && (
                                <DataTableRow className="nk-tb-col-tools text-end">
                                  {isLoadingData.stamp.id == item.document_detail_id && isLoadingData.stamp.loading == true ? (
                                    <Spinner color='dark' size="sm" className='me-2' />
                                  ) : (
                                    <ul className="nk-tb-actions gx-1">
                                      <li>
                                        <UncontrolledDropdown>
                                          <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                            <Icon name="more-h"></Icon>
                                          </DropdownToggle>
                                          <DropdownMenu end>
                                            <ul className="link-list-opt">
                                              {item.document_detail_is_sign == 1 && document?.document_header_stamp == 1 && (
                                                <>
                                                  {item.document_detail_file_stamp_employee == null && (
                                                    <li>
                                                      <DropdownItem
                                                        tag="a"
                                                        href="#edit"
                                                        onClick={(ev) => {
                                                          ev.preventDefault();
                                                          if (isLoadingData.stamp.loading == false) {
                                                            handleStampDetail(item.document_detail_id, 'employee');
                                                          }
                                                        }}
                                                      >

                                                        <Icon name="user"></Icon>
                                                        <span>
                                                          Stamp File Employee
                                                        </span>
                                                      </DropdownItem>
                                                    </li>
                                                  )}

                                                  {item.document_detail_file_stamp_company == null && (
                                                    <li>
                                                      <DropdownItem
                                                        tag="a"
                                                        href="#edit"
                                                        onClick={(ev) => {
                                                          ev.preventDefault();
                                                          if (isLoadingData.stamp.loading == false) {
                                                            handleStampDetail(item.document_detail_id, 'company');
                                                          }
                                                        }}
                                                      >
                                                        <Icon name="building"></Icon>
                                                        <span>
                                                          Stamp File Company
                                                        </span>
                                                      </DropdownItem>
                                                    </li>
                                                  )}

                                                </>
                                              )}
                                              {item.document_detail_is_sent == 0 && (
                                                <li onClick={() => handleGenerateSingle(item.employee_id)}>
                                                  <DropdownItem
                                                    tag="a"
                                                    href="#edit"
                                                    onClick={(ev) => {
                                                      ev.preventDefault();
                                                    }}
                                                  >
                                                    <Icon name="repeat"></Icon>
                                                    <span>
                                                      {item.document_detail_file_employee == null ? 'Generate' : 'Regenerate'}
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {item.document_detail_file_employee != null && (
                                                <li>
                                                  <DropdownItem
                                                    tag="a"
                                                    href={item.document_detail_file_employee_url}
                                                    target="_blank"
                                                  >
                                                    <Icon name="user"></Icon>
                                                    <span>
                                                      View File Employee
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {item.document_detail_file_company != null && (
                                                <li>
                                                  <DropdownItem
                                                    tag="a"
                                                    href={item.document_detail_file_company_url}
                                                    target="_blank"
                                                  >
                                                    <Icon name="building"></Icon>
                                                    <span>
                                                      View File Company
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {document?.document_header_progress == 0 && (
                                                <li onClick={() => handleDeleteSingle(item.document_detail_id)}>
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
                                              )}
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
                        <div className="card-inner">
                          {currentItems.length > 0 ? (
                            <PaginationComponent
                              itemPerPage={itemPerPage}
                              totalItems={detail.length}
                              paginate={handlePageChange}
                              currentPage={currentPage}
                            />
                          ) : (
                            <div className="text-center">
                              <span className="text-silent">No experience found</span>
                            </div>
                          )}
                        </div>
                      </DataTable>
                    </CardBody>
                  </Card>
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Reprimand</h6>
                    </CardHeader>
                    <CardBody className='p-0'>
                      <DataTable className="border-0">
                        <DataTableBody compact>
                          <DataTableHead className="nk-tb-item nk-tb-head">
                            {!isOnProgressWorker && document?.document_header_progress == 0 && (
                              <DataTableRow className="nk-tb-col-check">
                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                  <input
                                    type="checkbox"
                                    className="custom-control-input"
                                    checked={employeeCheckboxes.length >= detail.length}
                                    onChange={() => onCheckboxAll()}
                                    id="employee-generate"
                                  />
                                  <label className="custom-control-label" htmlFor="employee-generate"></label>
                                </div>
                              </DataTableRow>
                            )}
                            <DataTableRow size="lg">
                              <span className="sub-text">Date</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Type</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Title</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Note</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Status</span>
                            </DataTableRow>
                            {!isOnProgressWorker && (
                              <DataTableRow className="text-end">
                                <span className="sub-text">Action</span>
                              </DataTableRow>
                            )}
                          </DataTableHead>
                          {currentItems.length > 0 && currentItems?.map((item) => (
                            <DataTableItem key={item.document_detail_id}>
                              {!isOnProgressWorker && document?.document_header_progress == 0 && (
                                <DataTableRow className="nk-tb-col-check">
                                  <div className="custom-control custom-control-sm custom-checkbox notext">
                                    <input
                                      type="checkbox"
                                      className="custom-control-input"
                                      checked={employeeCheckboxes.includes(item.employee_id)}
                                      id={item.employee_id}
                                      onChange={() => onCheckboxSingle(item.employee_id)}
                                    />
                                    <label className="custom-control-label" htmlFor={item.employee_id}></label>
                                  </div>
                                </DataTableRow>
                              )}
                              <DataTableRow>
                                <span className="project-title">
                                  <UserAvatar className="sq" theme="primary" text={findUpper(item.employee_name)} />
                                  <div className="project-info">
                                    <h6 className="title">{item.employee_name}</h6>
                                    <div className="text-gray">{item.employee_nip}</div>
                                  </div>
                                </span>
                              </DataTableRow>
                              <DataTableRow size="sm">
                                <span className="tb-lead">{item.company_group_name}</span>
                                <span className="sub-text">{item.branch_name}</span>
                              </DataTableRow>                              
                              <DataTableRow size="sm">
                                <Badge color="light">
                                  {item.document_detail_status}
                                </Badge>
                              </DataTableRow>
                              {!isOnProgressWorker && (
                                <DataTableRow className="nk-tb-col-tools text-end">
                                  {isLoadingData.stamp.id == item.document_detail_id && isLoadingData.stamp.loading == true ? (
                                    <Spinner color='dark' size="sm" className='me-2' />
                                  ) : (
                                    <ul className="nk-tb-actions gx-1">
                                      <li>
                                        <UncontrolledDropdown>
                                          <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                            <Icon name="more-h"></Icon>
                                          </DropdownToggle>
                                          <DropdownMenu end>
                                            <ul className="link-list-opt">
                                              {item.document_detail_is_sign == 1 && document?.document_header_stamp == 1 && (
                                                <>
                                                  {item.document_detail_file_stamp_employee == null && (
                                                    <li>
                                                      <DropdownItem
                                                        tag="a"
                                                        href="#edit"
                                                        onClick={(ev) => {
                                                          ev.preventDefault();
                                                          if (isLoadingData.stamp.loading == false) {
                                                            handleStampDetail(item.document_detail_id, 'employee');
                                                          }
                                                        }}
                                                      >

                                                        <Icon name="user"></Icon>
                                                        <span>
                                                          Stamp File Employee
                                                        </span>
                                                      </DropdownItem>
                                                    </li>
                                                  )}

                                                  {item.document_detail_file_stamp_company == null && (
                                                    <li>
                                                      <DropdownItem
                                                        tag="a"
                                                        href="#edit"
                                                        onClick={(ev) => {
                                                          ev.preventDefault();
                                                          if (isLoadingData.stamp.loading == false) {
                                                            handleStampDetail(item.document_detail_id, 'company');
                                                          }
                                                        }}
                                                      >
                                                        <Icon name="building"></Icon>
                                                        <span>
                                                          Stamp File Company
                                                        </span>
                                                      </DropdownItem>
                                                    </li>
                                                  )}

                                                </>
                                              )}
                                              {item.document_detail_is_sent == 0 && (
                                                <li onClick={() => handleGenerateSingle(item.employee_id)}>
                                                  <DropdownItem
                                                    tag="a"
                                                    href="#edit"
                                                    onClick={(ev) => {
                                                      ev.preventDefault();
                                                    }}
                                                  >
                                                    <Icon name="repeat"></Icon>
                                                    <span>
                                                      {item.document_detail_file_employee == null ? 'Generate' : 'Regenerate'}
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {item.document_detail_file_employee != null && (
                                                <li>
                                                  <DropdownItem
                                                    tag="a"
                                                    href={item.document_detail_file_employee_url}
                                                    target="_blank"
                                                  >
                                                    <Icon name="user"></Icon>
                                                    <span>
                                                      View File Employee
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {item.document_detail_file_company != null && (
                                                <li>
                                                  <DropdownItem
                                                    tag="a"
                                                    href={item.document_detail_file_company_url}
                                                    target="_blank"
                                                  >
                                                    <Icon name="building"></Icon>
                                                    <span>
                                                      View File Company
                                                    </span>
                                                  </DropdownItem>
                                                </li>
                                              )}

                                              {document?.document_header_progress == 0 && (
                                                <li onClick={() => handleDeleteSingle(item.document_detail_id)}>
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
                                              )}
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
                        <div className="card-inner">
                          {currentItems.length > 0 ? (
                            <PaginationComponent
                              itemPerPage={itemPerPage}
                              totalItems={detail.length}
                              paginate={handlePageChange}
                              currentPage={currentPage}
                            />
                          ) : (
                            <div className="text-center">
                              <span className="text-silent">No reprimand history found</span>
                            </div>
                          )}
                        </div>
                      </DataTable>
                    </CardBody>
                  </Card>
                  </Col>
                </Row>
                </Col>
              </>
            )}
          </Row>
        </Block>

        <EmployeeModal id={id} show={view.add} isLoading={isLoadingData.generateDetail} onSubmit={onGenerateEmployee} />

        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment >
  )
}

export default OnboardingView;