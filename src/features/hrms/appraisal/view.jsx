import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Badge, Spinner, UncontrolledAlert } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import { numberText } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { usePayslipCreateMutation } from "../payslip/payslipApi";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { useInvoiceApprovedMutation, useInvoiceCheckedMutation, useInvoicePublishMutation, useInvoiceViewQuery } from "./invoiceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row, Button } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const InvoiceView = () => {
  const location = useLocation();
  const { id } = location.state;
  const navigate = useNavigate();
  const user = useSelector(memoizedUserSelector);
  const [alert, setAlert] = useState({ type: '', message: '', open: false });

  const [isLoadingData, setIsLoadingData] = useState({
    publish: false,
    checked: false,
    approve: false,
    payslip: false,
  });

  const [createPayslipApi] = usePayslipCreateMutation();
  const [publishInvoiceApi] = useInvoicePublishMutation();
  const [checkedInvoiceApi] = useInvoiceCheckedMutation();
  const [approvedInvoiceApi] = useInvoiceApprovedMutation();
  const { data: invoice, isLoading, refetch } = useInvoiceViewQuery(id);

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

  const handleCreate = () => {
    Swal.fire({
      title: `Create Payslip?`,
      text: "Are you sure want to create payslip?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Create`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, payslip: true });
          await createPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been created`,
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
          setIsLoadingData({ ...isLoadingData, payslip: false });
        }
      }
    });
  }

  const handlePublish = () => {
    Swal.fire({
      title: `Publish Invoice?`,
      text: "Are you sure want to publish this invoice?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, publish`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, publish: true });
          await publishInvoiceApi(id).unwrap();

          setAlert({
            open: true,
            message: `Invoice has been published`,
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

  const handleChecked = () => {
    Swal.fire({
      title: `Checked Invoice?`,
      text: "Are you sure want to Checked this invoice?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Checked`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, checked: true });
          await checkedInvoiceApi(id).unwrap();

          setAlert({
            open: true,
            message: `Invoice has been Checked`,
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
          setIsLoadingData({ ...isLoadingData, checked: false });
        }
      }
    });
  }

  const handleApprove = () => {
    Swal.fire({
      title: `Approve Invoice?`,
      text: "Are you sure want to Approve this invoice?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Approve`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, approve: true });
          await approvedInvoiceApi(id).unwrap();

          setAlert({
            open: true,
            message: `Invoice has been Approved`,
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

  return (
    <React.Fragment>
      <Head title="Invoice Detail"></Head>
      <Content>
        {isLoading ? (
          <Skeleton height={700} />
        ) : (
          <>
            <BlockHead>
              <BlockBetween className="g-3">
                <BlockHeadContent>
                  <BlockTitle>
                    Detail Appraisal <strong className="text-primary small"></strong>
                  </BlockTitle>
                  <BlockDes className="text-soft">
                    {/* <span>
                      <Badge color={(invoice && invoice?.invoice_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 3) ? 'primary' : 'light'} className="me-1">4 Supervisor {invoice && invoice?.company_name}</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 4) ? 'primary' : 'light'} className="me-1">5 Manager {invoice && invoice?.company_name}</Badge>
                    </span> */}
                  </BlockDes>
                </BlockHeadContent>
                <BlockHeadContent>
                  <div className="toggle-wrap nk-block-tools-toggle">
                    <div className="toggle-expand-content" >
                      <ul className="nk-block-tools g-3">
                        {/* <li onClick={() => navigate('/payroll/pra-invoice/view', { state: { id: invoice?.invoice_company_id } })}>
                          <Link tag="a" className="btn btn-light" onClick={(e) => {
                            e.preventDefault();
                          }}>
                            Edit
                          </Link>
                        </li> */}

                        {/* Operator / Supervisor Stage */}
                        {/* {invoice && invoice.invoice_status == 0 && ['supervisor', 'operator'].includes(user.user_role) && (
                          <li onClick={() => handlePublish()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.publish ? <Spinner color="dark" size='sm' /> : 'Publish'}
                            </Link>
                          </li>
                        )}

                        {/* Supervisor Stage */}
                        {/* {invoice && invoice.invoice_status == 1 && user.user_role == 'supervisor' && (
                          <li onClick={() => handleChecked()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.checked ? <Spinner color="dark" size='sm' /> : 'Checked'}
                            </Link>
                          </li>
                        )} */}

                        {/* Manager Stage */}
                        {/* {invoice && invoice.invoice_status == 2 && user.user_role == 'manager' && (
                          <li onClick={() => handleApprove()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.approve ? <Spinner color="dark" size='sm' /> : 'Approved'}
                            </Link>
                          </li>
                        )} */}

                        {/* Approved Stage */}
                        {/* {invoice && invoice.invoice_status == 5 && user.user_role == 'supervisor' && invoice.invoice_payslip == 0 && (
                          <li onClick={() => handleCreate()}>
                            <Link tag="a" className="btn btn-primary" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.payslip ? <Spinner color="dark" size='sm' /> : 'Create Payslip'}
                            </Link>
                          </li>
                        )} */}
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
              <div className="invoice">
                <div className="invoice-wrap" style={{ padding: '2rem' }}>
                    <h4 className="title text-center">FORMULIR PENILAIAN KONDITE KARYAWAN</h4>

                    <div className="row mt-5 mb-5">
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">NAMA KARYAWAN</small>
                                <h6>AKHWALUDI</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">JABATAN</small>
                                <h6>FMl</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">STATUS KARYAWAN</small>
                                <h6>KARYAWAN</h6>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">APPRAISAL PERIODE</small>
                                <h6>2019-07-01 / 2019-12-31</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">JOIN/CONTRACT DATE</small>
                                <h6>2019-01-01 / 2019-12-31</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">ASSESSMENT PURPOSE</small>
                                <h6>Jabatan</h6>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">DOKUMEN PENDUKUNG</small>
                                <div><Button size="xs" color="primary">UPLOAD DOCUMENT</Button></div>
                            </div>
                        </div>
                    </div>

                  <div className="invoice-bill">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered" >
                        <thead>
                          <tr>
                            <th className="text-center fw-bold w-40px">NO</th>
                            <th className="w-20">CRITERIA</th>
                            <th colspan="5">ASSESSMENT</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="text-center">1</td>
                            <td className="pb-5">Kerapihan Pakaian</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td className="py-0 position-relative">
                                <div>Lorem ipsum dolor sit amet</div>
                                <div className="bg-light d-flex justify-between align-center" style={{position:'absolute',bottom: 0, left: 0, right: 0}}>
                                    <div className="ms-2"><Icon name="check" /></div>
                                    <div className="bg-black text-white text-center py-1" style={{width:'40px'}}>90</div>
                                </div>
                            </td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                          </tr>
                          <tr>
                            <td className="text-center">2</td>
                            <td className="pb-5">Absensi Kehadiran</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                            <td>Lorem ipsum dolor sit amet</td>
                          </tr>
                        </tbody>
                        </table>
                        </div>

                    <div className="row mt-4">
                        <div className="col-md-6">
                            <div className="form-group">
                                <small className="tb-head">TOTAL VALUE</small>
                                <h6>1040 / 15 = 69,33</h6>
                            </div>                            
                            <div className="form-group">
                                <small className="tb-head">RECOMMENDATION</small>
                                <h6>GOOD</h6>
                            </div>                            
                            <div className="form-group">
                                <small className="tb-head">NOTE</small>
                                <h6>-</h6>
                            </div>                            
                        </div>
                        <div className="col-md-6">
                            <table className="table table-striped table-bordered">
                                <thead>
                                    <tr>
                                        <th colspan="2">KRITERIA NILAI</th>
                                        <th>PERDIKAT</th>
                                    </tr>
                                </thead>
                                <tfoot>
                                <tr>
                                    <td>90 - 100</td>
                                    <td>A</td>
                                    <td>Sangat Baik</td>
                                </tr>
                                <tr>
                                    <td>79 - 89</td>
                                    <td>B</td>
                                    <td>Baik</td>
                                </tr>
                                <tr>
                                    <td className="bg-success text-white">68 - 78</td>
                                    <td className="bg-success text-white">C</td>
                                    <td className="bg-success text-white">Cukup</td>
                                </tr>
                                <tr>
                                    <td>57 - 67</td>
                                    <td>D</td>
                                    <td>Kurang</td>
                                </tr>
                                <tr>
                                    <td>46 - 56</td>
                                    <td>E</td>
                                    <td>Kurang Sekali</td>
                                </tr>
                                <tr>
                                    <td>&lt; 46</td>
                                    <td>F</td>
                                    <td>Sangat Kurang</td>
                                </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    <Row className="mt-5">
                      <Col md="3" className="text-center">
                        <div>Supervisor</div>
                        <div style={{ marginTop: '100px' }}>
                          <div>(.....................)</div>
                        </div>
                      </Col>
                      <Col md="3" className="text-center">
                        <div>Manager</div>
                        <div style={{ marginTop: '100px' }}>
                          <div>(.....................)</div>
                        </div>
                      </Col>
                      <Col md="3" className="text-center">
                        <div>Direktur</div>
                        <div style={{ marginTop: '100px' }}>
                          <div>(.....................)</div>
                        </div>
                      </Col>
                      <Col md="3" className="text-center">
                        <div>Direktur Umum</div>
                        <div style={{ marginTop: '100px' }}>
                          <div>(.....................)</div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </Block>
          </>
        )}
      </Content>
    </React.Fragment>
  );
};
export default InvoiceView;
