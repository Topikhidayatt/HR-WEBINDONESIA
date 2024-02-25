import React from "react";

import { Spinner } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import { usePayslipDetailQuery } from "./payslipApi";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "../../../components/Component";

const PayslipDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { id, salaryCompanyId } = location.state;

  const { data: payslip, isFetching } = usePayslipDetailQuery(id);

  return (
    <React.Fragment>
      <Head title="Invoice Detail"></Head>
      {isFetching ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner color="dark"></Spinner>
        </div>
      ) : (
        <Content>
          <BlockHead>
            <BlockBetween className="g-3">
              <BlockHeadContent>
                <BlockTitle>
                  <strong className="text-primary small">{`${payslip.salary_month} ${payslip.salary_year}`} </strong>
                </BlockTitle>
                <BlockDes className="text-soft">
                  <span className="text-dark fw-bold">Payslip {payslip.employee_nip}</span>
                </BlockDes>
              </BlockHeadContent>
              <BlockHeadContent>
                <Link onClick={(e) => {
                  e.preventDefault();
                  navigate('/payroll/payslip/summary', { state: { id: salaryCompanyId } });
                }}>
                  <Button color="light" outline className="bg-white d-none d-sm-inline-flex">
                    <Icon name="arrow-left"></Icon>
                    <span>Back</span>
                  </Button>
                </Link>
              </BlockHeadContent>
            </BlockBetween>
          </BlockHead>

          <Block>
            <div className="invoice">
              <div className="invoice-wrap">
                <div className="invoice-head">
                  <div className="invoice-contact">
                    <span className="overline-title">Pay To</span>
                    <div className="invoice-contact-info">
                      <h4 className="title">{payslip.employee_name}</h4>
                      <ul className="list-plain">
                        <li>
                          <span>Position</span>: <span>{payslip.position_name}</span>
                        </li>
                        <li>
                          <span>Status</span>: <span>{payslip.status_name}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="invoice-desc">
                    <h3 className="title">Company</h3>
                    <ul className="list-plain">
                      <li className="invoice-id">
                        <span>Name</span>: <span>{payslip.company_name}</span>
                      </li>
                      <li className="invoice-date">
                        <span>Branch</span>: <span>{payslip.branch_name}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="row">
                  <div className="invoice-bills col-6">
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th className="w-60">Earning</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Basic Salary</td>
                            <td>Rp {formatNumber(payslip.salary_basic)}</td>
                          </tr>
                          <tr>
                            <td>Rapel</td>
                            <td>Rp {formatNumber(payslip.salary_rapel)}</td>
                          </tr>
                          {payslip.allowance.map((allowance) => <tr>
                            <td>{allowance.label}</td>
                            <td>Rp {formatNumber(allowance.value)}</td>
                          </tr>)}
                          <tr>
                            <td>Reimburse</td>
                            <td>Rp {formatNumber(payslip.salary_reimburse)}</td>
                          </tr>
                          {payslip.overtime.map((overtime) => <tr>
                            <td>{overtime.label}</td>
                            <td>Rp {formatNumber(overtime.value)}</td>
                          </tr>)}
                        </tbody>
                        <tfoot>
                          <tr>
                            <td className="fw-bold">Total Earning</td>
                            <td className="fw-bold">Rp {formatNumber(parseInt(payslip.salary_earning) + parseInt(payslip.salary_reimburse))}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                  <div className="invoice-bills col-6">
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th className="w-60">Deduction</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {payslip.deduction.map((deduction) => <tr>
                            <td>{deduction.label}</td>
                            <td>Rp {formatNumber(deduction.value)}</td>
                          </tr>)}
                          <tr>
                            <td>Potongan Loan</td>
                            <td>Rp {formatNumber(payslip.salary_loan)}</td>
                          </tr>
                          {payslip.tax_status &&
                            <tr>
                              <td>Potongan Pph21</td>
                              <td>Rp {formatNumber(payslip.salary_loan)}</td>
                            </tr>}
                        </tbody>
                        <tfoot>
                          <tr>
                            <td className="fw-bold">Total Deduction</td>
                            <td className="fw-bold">Rp {formatNumber(payslip.salary_deduction)}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <h5>GAJI BERSIH Rp. {formatNumber(payslip.salary_total)}</h5>
                </div>
                <div className="nk-notes ff-italic fs-12px text-soft">
                  Slip gaji ini dibuat otomatis oleh sistem UGBM dan tersedia disetiap akun pegawai UGBM
                </div>
              </div>
            </div>
          </Block>
        </Content>
      )}
    </React.Fragment>
  );
};
export default PayslipDetail;
