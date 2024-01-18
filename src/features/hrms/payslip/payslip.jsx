import React, { useState, useEffect } from "react";
import {
  BlockHead,
  BlockTitle,
  Button,
  Icon,
  BlockDes,
  BlockHeadContent,
  Block,
  BlockBetween,
} from "../../../components/Component";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import LogoDark from "../../../images/logo-dark.png";
import { invoiceData } from "./Invoice";
import { useParams, Link, useNavigate } from "react-router-dom";

const PayslipDetail = () => {
  const [data] = useState(invoiceData);
  const [user, setUser] = useState();
  const navigate = useNavigate();

  let { invoiceId } = useParams();

  useEffect(() => {
    const id = invoiceId;
    if (id !== undefined || null || "") {
      let spUser = data.find((item) => item.id === Number(id));
      setUser(spUser);
    } else {
      setUser(data[0]);
    }
  }, [invoiceId, data]);

  return (
    <React.Fragment>
      <Head title="Invoice Detail"></Head>
      {user && (
        <Content>
          <BlockHead>
            <BlockBetween className="g-3">
              <BlockHeadContent>
                <BlockTitle>
                  Payslip
                  <strong className="text-primary small">#18200033</strong>
                </BlockTitle>
                <BlockDes className="text-soft">
                      <span className="text-dark fw-bold">Febuari 2023</span>
                </BlockDes>
              </BlockHeadContent>
              <BlockHeadContent>
                <Link onClick={() => navigate(-1)}>
                  <Button color="light" outline className="bg-white d-none d-sm-inline-flex">
                    <Icon name="arrow-left"></Icon>
                    <span>Back</span>
                  </Button>
                </Link>
                <Link onClick={() => navigate(-1)}>
                  <Button color="light" outline className="btn-icon bg-white d-inline-flex d-sm-none">
                    <Icon name="arrow-left"></Icon>
                  </Button>
                </Link>
              </BlockHeadContent>
            </BlockBetween>
          </BlockHead>

          <Block>
            <div className="invoice">
              {/* <div className="invoice-action">
                <Link to={`/invoice-print/${user.id}`} target="_blank">
                  <Button size="lg" color="primary" outline className="btn-icon btn-white btn-dim">
                    <Icon name="printer-fill"></Icon>
                  </Button>
                </Link>
              </div> */}
              <div className="invoice-wrap">
                {/* <div className="invoice-brand text-center">
                  <img src={LogoDark} alt="" />
                </div> */}

                <div className="invoice-head">
                  <div className="invoice-contact">
                    <span className="overline-title">Pay To</span>
                    <div className="invoice-contact-info">
                      <h4 className="title">{user.name}</h4>
                      <ul className="list-plain">
                        <li>
                        <span>Position</span>: <span>DRIVER</span>
                        </li>
                        <li>
                        <span>Status</span>: <span>TK</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="invoice-desc">
                    <h3 className="title">Company</h3>
                    <ul className="list-plain">
                      <li className="invoice-id">
                        <span>Name</span>: <span>PT UG Mandiri</span>
                      </li>
                      <li className="invoice-date">
                        <span>Branch</span>: <span>CMOS BINTARO</span>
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
                            <td>Dashlite - Conceptual App Dashboard - Regular License</td>
                            <td>Rp {user.invoiceItem1}</td>
                            </tr>
                            <tr>
                            <td>24 months premium support</td>
                            <td>Rp {user.invoiceItem2}</td>
                            </tr>
                            <tr>
                            <td>Invest Management Dashboard - Regular License</td>
                            <td>Rp {user.invoiceItem3}</td>
                            </tr>
                            <tr>
                            <td>6 months premium support</td>
                            <td>Rp {user.invoiceItem4}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                            <td className="fw-bold">Total Earning</td>
                            <td className="fw-bold">Rp {user.totalAmount}</td>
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
                            <tr>
                            <td>Dashlite - Conceptual App Dashboard - Regular License</td>
                            <td>Rp {user.invoiceItem1}</td>
                            </tr>
                            <tr>
                            <td>24 months premium support</td>
                            <td>Rp {user.invoiceItem2}</td>
                            </tr>
                            <tr>
                            <td>Invest Management Dashboard - Regular License</td>
                            <td>Rp {user.invoiceItem3}</td>
                            </tr>
                            <tr>
                            <td>6 months premium support</td>
                            <td>Rp {user.invoiceItem4}</td>
                            </tr>
                        </tbody>
                        <tfoot>                            
                            <tr>
                            <td className="fw-bold">Total Deduction</td>
                            <td className="fw-bold">Rp {user.totalAmount}</td>
                            </tr>
                        </tfoot>
                        </table>
                    </div>
                    </div>
                </div>
                <div className="mt-4">
                <h5>GAJI BERSIH Rp. 4.774.366</h5>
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
