import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import download from 'downloadjs'
import { debounce } from 'lodash';
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, Col, DropdownItem, DropdownMenu, DropdownToggle, Progress, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/utils";
import { useLazyCompanyPositionMiscListQuery } from "@utils/miscHrmsApi";
import { memoizedUserSelector, selectCurrentToken } from "@store/reducers/authSlice";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";

import ImportModal from './importModal';
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import { usePayslipApprovedMutation, usePayslipCheckedMutation, usePayslipDetailDataQuery, usePayslipDetailHeaderQuery, usePayslipExportCsvMutation, usePayslipExportExcelMutation, usePayslipGenerateMutation, usePayslipImportMutation, usePayslipPublishMutation, usePayslipRejectMutation } from "./payslipApi";

import "./index.css";

const PayslipSummary = () => {
  const title = 'Payslip';
  const navigate = useNavigate();
  const location = useLocation();
  const token = useSelector(selectCurrentToken);
  const user = useSelector(memoizedUserSelector);
  const { canAccess } = useAccess();
  const { id } = location.state;

  const [sm, updateSm] = useState(false);
  const [positions, setPositions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [progressText, setProgressText] = useState('Waiting');
  const [payslipHeader, setPayslipHeader] = useState(null);
  const [payslipDetail, setPayslipDetail] = useState([]);
  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
  const [isLoadingApproval, setIsLoadingApproval] = useState({ checked: false, approve: false, publish: false, reject: false });
  const [progress, setProgress] = useState(0);
  const [otherJobs, setOtherJobs] = useState(0);
  const [filterPosTemp, setFilterPosTemp] = useState([]);
  const [filterPos, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [isLoadingUpload, setIsLoadingUpload] = useState(false);
  const [isLoadingGenerate, setIsLoadingGenerate] = useState(false);
  const [modalImport, setModalImport] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [importData, setImportData] = useState({ type: '', insurance: '', allowance: '' });

  const [exportPayslipExcelApi] = usePayslipExportExcelMutation();
  const [exportPayslipCsvApi] = usePayslipExportCsvMutation();
  const [generatePayslipApi] = usePayslipGenerateMutation();

  const [publishPayslipApi] = usePayslipPublishMutation();
  const [checkedPayslipApi] = usePayslipCheckedMutation();
  const [approvedPayslipApi] = usePayslipApprovedMutation();
  const [rejectedPayslipApi] = usePayslipRejectMutation();
  const [importSalaryApi] = usePayslipImportMutation();
  const { data: headers, refetch } = usePayslipDetailHeaderQuery(id);
  const { data: details, isLoading, isFetching, refetch: refetchDetail } = usePayslipDetailDataQuery({
    id,
    filters: {
      page: currentPage,
      limit: itemPerPage,
      search: filterSearch,
      position: filterPos.map((item) => item.value),
    }
  });

  const [getPositionCompanyApi] = useLazyCompanyPositionMiscListQuery();

  const getData = async (companyId) => {
    const { data: employees } = await getPositionCompanyApi({ company: companyId });
    setPositions(employees);
  }

  useEffect(() => {
    if (details && headers) {
      if (headers && headers.company_id) {
        getData(headers.company_id);
      }

      setPayslipHeader(headers);
      setPayslipDetail(details);
    }
  }, [details, headers]);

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
    const retryTimeoutRef = { current: null };
    const sseRef = { current: null };

    function connectSSE(retryCount = 0) {

      const sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/payslip/${id}/process`, {
        withCredentials: true,
        authorizationHeader: `Bearer ${token}`
      });

      async function getRealtimeData(data) {
        if (data.totalDone == 0 && data.totalProcess == 0) {
          if (isOnProgressWorker) {
            await refetch();
            await refetchDetail();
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

          const totalDone = data.totalDone || 0;
          const totalProcess = data.totalProcess || 0;

          // Handle division by zero
          const percentage = totalProcess === 0 ? 0 : (totalDone / totalProcess) * 100;
          setProgress(percentage.toFixed(1));
        }
      }

      sse.onmessage = async (event) => {
        await getRealtimeData(JSON.parse(event.data));
      };

      sse.onerror = () => {
        console.error("SSE disconnected, retrying...");

        sse.close();

        // Exponential backoff retry
        const delay = Math.min(1000 * 2 ** retryCount, 30000); // max 30s
        retryTimeoutRef.current = setTimeout(() => {
          connectSSE(retryCount + 1);
        }, delay);
      };
    }

    connectSSE();

    return () => {
      if (sseRef.current) {
        sseRef.current.close();
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  const filterSeachChanges = useMemo(() => {
    return debounce((e) => setFilterSearch(e.target.value), 300);
  }, []);

  const handlePublish = () => {
    Swal.fire({
      title: `Publish Payslip?`,
      text: "Are you sure want to Publish this Payslip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Publish`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, publish: true });
          await publishPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been Checked`,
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
      title: `Checked Payslip?`,
      text: "Are you sure want to Checked this Payslip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Checked`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, checked: true });
          await checkedPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been Checked`,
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
      title: `Approve Payslip?`,
      text: "Are you sure want to Approve this Payslip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Approve`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, approve: true });
          await approvedPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been Approved`,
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
      title: `Reject Payslip?`,
      text: "Are you sure want to Reject this Payslip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Reject`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingApproval({ ...isLoadingApproval, reject: true });
          await rejectedPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been Rejected`,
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

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportPayslipExcelApi({
          id,
          filters: {
            search: filterSearch,
            position: filterPos.map((item) => item.value),
          }
        });

        download(data, 'payslip.xlsx');
      } else {
        const { data } = await exportPayslipCsvApi({
          id,
          filters: {
            search: filterSearch,
            position: filterPos.map((item) => item.value),
          }
        });
        download(data, 'payslip.csv');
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

  const handleGenerate = (e) => {
    e.preventDefault();

    Swal.fire({
      title: `Generate Payslip?`,
      text: "Are you sure want to generate this Paylip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, generate`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingGenerate(true);
          await generatePayslipApi(id).unwrap();

          setIsOnProgressWorker(true);
          setProgress(0);
          setProgressText('Waiting');

          setAlert({
            open: true,
            message: `Payslip Generate has been scheduled`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingGenerate(false);
        }
      }
    });
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetchDetail();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetchDetail();
  };

  const onViewClick = (e, salaryId) => {
    e.preventDefault();
    navigate('/payroll/payslip/detail', { state: { id: salaryId, salaryCompanyId: id } });
  };

  const handleImport = async (event) => {
    setIsLoadingUpload(true);

    try {
      const formValues = new FormData();
      formValues.append('file', event.file);
      formValues.append('type', event.type.value);

      if (event.type.value == 'deduction') {
        formValues.append('deduction', event.deduction.value);
      }

      if (event.type.value == 'insurance') {
        formValues.append('insurance', event.insurance.value);
      }

      await importSalaryApi({ id: id, body: formValues }).unwrap();
      setIsOnProgressWorker(true);
      setProgress(0);
      setProgressText('Waiting');
      setModalImport(false);
      setAlert({
        open: true,
        message: `Recapitulation import has been scheduled`,
        type: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setImportData({
        type: '',
        allowance: '',
        insurance: '',
        file: '',
      });
      setModalImport(false);
      setIsLoadingUpload(false);
    }
  }

  const onFilterDropdownApply = () => {
    setFilterPos(filterPosTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterPos([]);
    setFilterPosTemp([]);
  }

  return canAccess('payslip_detail') ? (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
                {title} - {payslipHeader && moment(`${payslipHeader.salary_company_month}-${payslipHeader.salary_company_year}`, 'MM-YYYY').format('MMMM YYYY')}
              </BlockTitle>
              <BlockDes className="text-soft">
                <span>
                  <Badge color={(payslipHeader && payslipHeader?.salary_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Staffly</Badge>
                  <Badge color={(payslipHeader && payslipHeader?.salary_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Staffly</Badge>
                  <Badge color={(payslipHeader && payslipHeader?.salary_company_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Staffly</Badge>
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
                {payslipHeader && (
                  <>
                    <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                      <ul className="nk-block-tools g-3">
                        {isOnProgressWorker ? (
                          <li>
                            <div className="w-250px d-flex flex-column">
                              <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                              <Progress striped animated value={progress} className="progress-lg bg-light">
                              </Progress>
                            </div>
                          </li>
                        ) : (
                          <>
                            {/* Operator / Supervisor Stage */}
                            {payslipHeader.salary_company_status == 0 && (
                              <>
                                {payslipHeader.salary_company_total_employee != payslipHeader.salary_company_done && (
                                  <>
                                    <li>
                                      <Link tag="a" className="btn btn-primary" onClick={handleGenerate}>
                                        {isLoadingGenerate ? <Spinner color="dark" size='sm' /> : 'Generate'}
                                      </Link>
                                    </li>
                                  </>
                                )}
                                {['supervisor', 'operator'].includes(user.user_role) && payslipHeader.salary_company_total_employee == payslipHeader?.salary_company_done && (
                                  <>
                                    {canAccess('payslip_publish') && (
                                      <li onClick={() => handlePublish()}>
                                        <Link tag="a" className="btn btn-success" onClick={(e) => {
                                          e.preventDefault();
                                        }}>
                                          {isLoadingApproval.publish ? <Spinner color="dark" size='sm' /> : 'Publish'}
                                        </Link>
                                      </li>
                                    )}
                                    {canAccess('payslip_edit') && (
                                      <li>
                                        <Link tag="a" className="btn btn-light" onClick={(e) => {
                                          e.preventDefault();
                                          setModalImport(true);
                                        }}>
                                          {isLoadingUpload ? <Spinner color="dark" size='sm' /> : 'Update Item'}
                                        </Link>
                                      </li>
                                    )}
                                  </>
                                )}
                              </>
                            )}

                            {(user.user_role == 'supervisor' && payslipHeader.salary_company_status == 1) && canAccess('payslip_publish') && (
                              <li onClick={() => handleChecked()}>
                                <Link tag="a" className="btn btn-success" onClick={(e) => {
                                  e.preventDefault();
                                }}>
                                  {isLoadingApproval.checked ? <Spinner color="dark" size='sm' /> : 'Publish'}
                                </Link>
                              </li>
                            )}

                            {/* Manager Stage */}
                            {(user.user_role == 'manager' && payslipHeader.salary_company_status == 2) && canAccess('payslip_approve') && (
                              <>
                                <li onClick={() => handleReject()}>
                                  <Link tag="a" className="btn btn-danger" onClick={(e) => {
                                    e.preventDefault();
                                  }}>
                                    {isLoadingApproval.reject ? <Spinner color="dark" size='sm' /> : 'Reject'}
                                  </Link>
                                </li>
                                <li onClick={() => handleApprove()}>
                                  <Link tag="a" className="btn btn-success" onClick={(e) => {
                                    e.preventDefault();
                                  }}>
                                    {isLoadingApproval.approve ? <Spinner color="dark" size='sm' /> : 'Approve'}
                                  </Link>
                                </li>
                              </>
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
          {(payslipHeader != null) ? (
            <>
              <DataTable className="card-stretch">
                <div className="card-inner">
                  <Row>
                    <Col md="4">
                      <small className="tb-head">COMPANY</small>
                      <h5>{payslipHeader.company_name}</h5>
                    </Col>
                    <Col md="3">
                      <small className="tb-head">PERIODE</small>
                      <h5>{moment(`${payslipHeader.salary_company_year}-${payslipHeader.salary_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                    </Col>
                    <Col md="3">
                      <small className="tb-head">TOTAL EMPLOYEE</small>
                      <h5>
                        <span>
                          {payslipHeader.salary_company_total_employee}
                        </span>
                        <span>
                          {` / ${payslipHeader?.salary_company_done}`}
                        </span>
                      </h5>
                    </Col>
                  </Row>
                </div>
                <div className="card-inner " style={{ padding: '15px' }}>
                  <div className="card-title-group mx-1">
                    <div className="card-tools">
                      <ul className="nk-block-tools g-3">
                        <li>
                          <div className="form-inline flex-nowrap gx-3">
                            <div className="form-wrap">
                              <RSelect
                                isMulti
                                options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                className="w-300px"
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
                                  onClick={() => onFilterDropdownApply()}
                                >
                                  Apply
                                </Button>
                                {filterPos.length > 0 && <Button
                                  color="danger"
                                  outline
                                  className="btn ms-1"
                                  onClick={() => onFilterDropdownReset()}
                                >
                                  Reset
                                </Button>}
                              </span>
                            </div>
                          </div>
                        </li>
                        {payslipHeader?.salary_company_done > 0 && (
                          <>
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
                          </>
                        )}
                      </ul>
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
                              placeholder="Search Name or NIP"
                              onChange={filterSeachChanges}
                            />
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </DataTable>
              {!isFetching && (
                <DataTable className="card-stretch is-compact table-bordered table-payslip-summary mt-0">
                  <DataTableBody>
                    <DataTableHead>
                      <DataTableRow size="sm">
                        <span className="text-dark">Name / NIP</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-dark">Position</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-dark">Group</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-dark">Branch</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black">Status</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Basic Salary</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">UMP</span>
                      </DataTableRow>
                      {payslipHeader?.company_tax_status == 1 && (
                        <DataTableRow size="sm">
                          <span className="text-black no-wrap">PPh 21</span>
                        </DataTableRow>
                      )}
                      {payslipHeader?.allowance.map((item, index) => (
                        <DataTableRow size="sm" key={index}>
                          <span className="text-black no-wrap">{item.salary_template_name}</span>
                        </DataTableRow>
                      ))}
                      {payslipHeader?.earning.map((item, index) => (
                        <DataTableRow size="sm" key={index}>
                          <span className="text-black no-wrap">{item.salary_template_name}</span>
                        </DataTableRow>
                      ))}
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Rapel</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Reimburse</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">{payslipHeader?.company_label_overtime}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">{payslipHeader?.company_label_meal_overtime}</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Total Earning</span>
                      </DataTableRow>
                      {payslipHeader?.deduction.map((item, index) => (
                        <DataTableRow size="sm" key={index}>
                          <span className="text-black no-wrap">{item.salary_template_name}</span>
                        </DataTableRow>
                      ))}
                      {payslipHeader?.insurance.map((item, index) => (
                        <DataTableRow size="sm" key={index}>
                          <span className="text-black no-wrap">{item.salary_template_name}</span>
                        </DataTableRow>
                      ))}
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Pot. Loan</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Pot. Ketidakhadiran</span>
                      </DataTableRow>
                      {payslipHeader?.company_deduction.map((item, index) => (
                        <DataTableRow size="sm" key={index}>
                          <span className="text-black no-wrap">{item.salary_template_name}</span>
                        </DataTableRow>
                      ))}
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">PPh 21</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Total Deduction</span>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Take Home Pay</span>
                      </DataTableRow>
                    </DataTableHead>

                    {/*Head*/}
                    {payslipDetail?.docs?.map((item) => {
                      return (
                        <DataTableItem key={item.id}>
                          <DataTableRow className="nk-tb-col-tool">
                            <div className="d-flex justify-between">
                              <Link onClick={(ev) => { onViewClick(ev, item.salary_id); }}>
                                <div className="user-card">
                                  <UserAvatar
                                    theme={item.avatarBg}
                                    className="sq"
                                    text={findUpper(item.employee_name)}
                                    image={item.employee_image}
                                  ></UserAvatar>
                                  <div className="user-name">
                                    <span className="tb-lead no-wrap">{item.employee_name}</span>
                                    <span className="text-muted fw-normal">{item.employee_nip}</span>
                                  </div>
                                </div>
                              </Link>
                            </div>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="text-dark">{item.position_name}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="text-dark">{item.company_group_name}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="text-dark no-wrap">{item.branch_name}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text">{item.status_name}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_basic)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_ump)}</span>
                          </DataTableRow>
                          {payslipHeader?.company_tax_status == 1 && (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_tax)}</span>
                            </DataTableRow>
                          )}
                          {item?.allowance?.map((allowance) => (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(allowance.invoice_earning_value)}</span>
                            </DataTableRow>
                          ))}
                          {item?.earning?.map((earning) => (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(earning.invoice_earning_value)}</span>
                            </DataTableRow>
                          ))}
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_rapel)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_reimburse)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_overtime)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_overtime_meal)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_earning)}</span>
                          </DataTableRow>
                          {item?.deduction?.map((deduction) => (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(deduction.salary_deduction_value)}</span>
                            </DataTableRow>
                          ))}
                          {item?.insurance?.map((insurance) => (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(insurance.salary_deduction_value)}</span>
                            </DataTableRow>
                          ))}
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_loan)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_absence_deduction)}</span>
                          </DataTableRow>
                          {item?.company_deduction?.map((company_deduction) => (
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(company_deduction.salary_deduction_value)}</span>
                            </DataTableRow>
                          ))}
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_tax)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_deduction)}</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_total)}</span>
                          </DataTableRow>
                        </DataTableItem>
                      );
                    })}
                  </DataTableBody>

                  {payslipDetail?.docs?.length == 0 && <div className="card-inner py-2">
                    <div className="text-center">
                      <span className="text-silent">No payslips generated</span>
                    </div>
                  </div>}
                </DataTable>
              )}
            </>
          ) : (
            <div className="d-flex w-100 justify-content-center py-5">
              <Spinner color="dark" />
            </div>
          )}

          <div className="card-inner py-2">
            <div className="d-flex justify-between">
              {!isLoading && payslipDetail?.docs?.length > 0 && (
                <>
                  <PaginationComponent
                    itemPerPage={payslipDetail?.limit}
                    totalItems={payslipDetail?.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                  <div>
                    <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (payslipDetail?.totalData) ? (payslipDetail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(payslipDetail?.totalData ?? 0) : 0}</span>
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
        </Block>

        <ImportModal
          id={id}
          modal={modalImport}
          formData={importData}
          setFormData={setImportData}
          closeModal={() => {
            setImportData({
              type: '',
              allowance: '',
              deduction: '',
              file: '',
            });
            setModalImport(false)
          }}
          onSubmit={handleImport}
          isLoading={isLoadingUpload}
        />

      </Content>
    </React.Fragment >
  ) : (
    <AccessDenied />
  );
};

export default PayslipSummary;
