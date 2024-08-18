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
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "../../../components/Component";
import Logo from '../../../assets/images/logo/logo_ugbm_wide.png';

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const InvoiceView = () => {
  const location = useLocation();
  const { id } = location.state;
  const navigate = useNavigate();
  const user = useSelector(memoizedUserSelector);
  const { canAccess } = useAccess();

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
          let data = await createPayslipApi(id).unwrap();

          setAlert({
            open: true,
            message: `Payslip has been created`,
            type: 'success',
          });

          setTimeout(() => {
            navigate('/payroll/payslip/summary', { state: { id: data } });
          }, 1000);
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

  return canAccess('invoice_detail') ? (
    <>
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
                    Invoice <strong className="text-primary small"></strong>
                  </BlockTitle>
                  <BlockDes className="text-soft">
                    <span>
                      <Badge color={(invoice && invoice?.invoice_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager UGBM</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 3) ? 'primary' : 'light'} className="me-1">4 Supervisor {invoice && invoice?.company_name}</Badge>
                      <Badge color={(invoice && invoice?.invoice_status > 4) ? 'primary' : 'light'} className="me-1">5 Manager {invoice && invoice?.company_name}</Badge>
                    </span>
                  </BlockDes>
                </BlockHeadContent>
                <BlockHeadContent>
                  <div className="toggle-wrap nk-block-tools-toggle">
                    <div className="toggle-expand-content" >
                      <ul className="nk-block-tools g-3">
                        <li onClick={() => navigate('/payroll/pra-invoice/view', { state: { id: invoice?.invoice_company_id } })}>
                          <Link tag="a" className="btn btn-light" onClick={(e) => {
                            e.preventDefault();
                          }}>
                            View Summary
                          </Link>
                        </li>

                        {/* Operator / Supervisor Stage */}
                        {invoice && invoice.invoice_status == 0 && ['supervisor', 'operator'].includes(user.user_role) && canAccess('invoice_publish') && (
                          <li onClick={() => handlePublish()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.publish ? <Spinner color="dark" size='sm' /> : 'Publish'}
                            </Link>
                          </li>
                        )}

                        {/* Supervisor Stage */}
                        {invoice && invoice.invoice_status == 1 && user.user_role == 'supervisor' && canAccess('invoice_publish') && (
                          <li onClick={() => handleChecked()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.checked ? <Spinner color="dark" size='sm' /> : 'Checked'}
                            </Link>
                          </li>
                        )}

                        {/* Manager Stage */}
                        {invoice && invoice.invoice_status == 2 && user.user_role == 'manager' && canAccess('invoice_approve') && (
                          <li onClick={() => handleApprove()}>
                            <Link tag="a" className="btn btn-success" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.approve ? <Spinner color="dark" size='sm' /> : 'Approved'}
                            </Link>
                          </li>
                        )}

                        {/* Approved Stage */}
                        {invoice && invoice.invoice_status == 5 && user.user_role == 'supervisor' && invoice.invoice_payslip == 0 && canAccess('payslip_add') && (
                          <li onClick={() => handleCreate()}>
                            <Link tag="a" className="btn btn-primary" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.payslip ? <Spinner color="dark" size='sm' /> : 'Create Payslip'}
                            </Link>
                          </li>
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
              <div className="invoice">
                <div className="invoice-wrap" style={{ padding: '2rem' }}>
                  <div className="invoice-head" style={{ paddingBottom: '0px' }}>
                    <div className="invoice-contact">
                      <div className="invoice-contact-info">
                        <h4 className="title">PT USAHA GUNABHAKTI MANDIRI</h4>
                        <ul className="list-plain">
                          <li>
                            <span>
                              Wisma Staco Lt. 3 Jalan Casablanca Kav 18 Jakarta Selatan
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="invoice-desc">
                      <div className="invoice-brand text-center">
                        <img src={Logo} alt="" />
                      </div>
                    </div>
                  </div>
                  <hr />
                  <div className="invoice-head" style={{ marginBottom: '0px !important;' }}>
                    <div className="invoice-contact">
                      <div className="invoice-contact-info">
                        <span className="overline-title">Kepada: </span>
                        <h5 className="title">{invoice?.company_name}</h5>
                        <ul className="list-plain">
                          <li>
                            <span> {invoice.company_address} </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="invoice-desc">
                    </div>
                  </div>
                  <div className="invoice-bills">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered" >
                        <thead>
                          <tr>
                            <th className="text-center fw-bold fw- w-40px">No</th>
                            <th className="w-60">Description Item</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="text-center">1</td>
                            <td className="pb-5">Biaya Gaji Tenaga Alih Daya {invoice.company_name} <br /> Bulan : {moment(`${invoice.invoice_month}-${invoice.invoice_year}`, 'MM-YYYY').locale('de').format('MMMM YYYY')}</td>
                            <td>Rp. {formatNumber(invoice.invoice_amount)}</td>
                          </tr>
                          <tr>
                            <td className="text-center">2</td>
                            <td className="pb-5">Management Fee</td>
                            <td>Rp. {formatNumber(invoice.invoice_fee)}</td>
                          </tr>
                        </tbody>
                        <tfoot>
                          <tr>
                            <td colSpan="2" className="fw-bold">TOTAL TAGIHAN	</td>
                            <td> Rp. {formatNumber(invoice.invoice_subtotal)}</td>
                          </tr>
                          <tr>
                            <td colSpan="2" className="fw-bold">PPN 11%	</td>
                            <td> Rp. {formatNumber(invoice.invoice_ppn)}</td>
                          </tr>
                          <tr>
                            <td colSpan="2" className="fw-bold">PPH 23 (2%)	</td>
                            <td> - Rp. {formatNumber(invoice.invoice_pph23)}</td>
                          </tr>
                          <tr>
                            <td colSpan="2" className="fw-bold">TOTAL YANG HARUS DIBAYARKAN</td>
                            <td>Rp. {formatNumber(invoice.invoice_total)}</td>
                          </tr>
                          <tr className="text-start">
                            <td colSpan="3" className="fw-bold text-start">Terbilang: "{numberText(invoice.invoice_total)} "</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                    <Row>
                      <Col md={8}>
                        <div className="nk-notes ff-italic " >
                          <u>Note:</u>
                        </div>
                        <div><small>*) Pembayaran Invoice Mohon ditransfer ke rekening sebagai berikut:</small></div>
                        <div><small>a/n PT. Usaha Gunabhakti Mandiri</small></div>
                        <div><small>Bank Mandiri</small></div>
                        <div><small>A/C No 124.000990507-7</small></div>
                        <div><small>Harap Mencantumkan No. Invoice pada saat pembayaran</small></div>
                      </Col>
                      <Col md="4" className="text-center">
                        <div>PT USAHA GUNABHAKTI MANDIRI</div>
                        <div style={{ marginTop: '100px' }}>
                          <div><u>Rudi Eko Putra</u></div>
                          <div>Direktur</div>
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
    </>
  ) : (
    <AccessDenied />
  );
};
export default InvoiceView;
