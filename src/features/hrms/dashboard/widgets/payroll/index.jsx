import React, { useState } from "react";

import { Bar } from "react-chartjs-2";
import { CardTitle } from "reactstrap";

import { formatNumber } from "../../../../../utils/Utils";
import { Col, Icon, Row } from "../../../../../components/Component";
import moment from "moment";

const PayrollOverview = ({ data }) => {
  return (
    <React.Fragment>
      <div className="card-title-group align-start mb-3">
        <CardTitle className="card-title">
          <h6 className="title">Invoice Overview</h6>
          <p>
            Detail invoice overview for year {moment().year()}.
          </p>
        </CardTitle>
        <div className="card-tools mt-n1 me-n1">
        </div>
      </div>
      <div className="nk-order-ovwg">
        <Row className="g-4 align-end">
          <Col xxl="8">
            <div className="nk-order-ovwg-ck">
              <Bar
                className="chartjs-render-monitor"
                data={{
                  labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "Mei",
                    "Jun",
                    "Jul",
                    "Ags",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                  ],
                  dataUnit: "IDR",
                  datasets: [
                    {
                      label: "Total Invoice",
                      color: "#9cabff",
                      backgroundColor: "#9cabff",
                      barPercentage: 0.8,
                      categoryPercentage: 0.6,
                      data: data.invoices.map((item) => item.invoice_total),
                    }
                  ],
                }}
                options={{
                  plugins: {
                    legend: {
                      display: false,
                    },
                    tooltip: {
                      enabled: true,
                      displayColors: false,
                      backgroundColor: "#eff6ff",
                      titleFont: {
                        size: '13px',
                      },
                      titleColor: "#6783b8",
                      titleMarginBottom: 6,
                      bodyColor: "#9eaecf",
                      bodyFont: {
                        size: '12px',
                      },
                      bodySpacing: 4,
                      padding: 10,
                      footerMarginTop: 0,
                    },
                  },
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      display: true,
                      ticks: {
                        beginAtZero: true,
                        color: "#9eaecf",
                        font: {
                          size: '10px',
                        },
                        padding: 10,
                        callback: function (value) {
                          return "Rp. " + formatNumber(value);
                        },
                        min: 0,
                        stepSize: 5000000000,
                      },
                      grid: {
                        tickMarkLength: 0,
                      },
                    },
                    x: {
                      display: true,
                      ticks: {
                        color: "#9eaecf",
                        font: {
                          size: '9px',
                        },
                        source: "auto",
                        padding: 10,
                        stepSize: 2400,
                      },
                      grid: {
                        color: "transparent",
                        tickMarkLength: 0,
                        zeroLineColor: "transparent",
                      },
                    },
                  },
                }}
              />
            </div>
          </Col>
          <Col xxl="4">
            <Row className="g-4">
              <Col xxl="12" sm="6">
                <div className="nk-order-ovwg-data buy">
                  <div className="amount no-wrap">
                    <small className="currenct currency-usd" >Rp. <span className="fw-bold">{formatNumber(data.invoiceThisYear.total)}</span></small>
                  </div>
                  <div className="info">
                    Total Invoice {moment().year()}
                  </div>
                  <div className="title">
                    <Icon name="report-profit"></Icon> {formatNumber(data.invoiceThisYear.companies)} Company
                  </div>
                </div>
              </Col>
              <Col xxl="12" sm="6">
                <div className="nk-order-ovwg-data sell">
                  <div className="amount">
                    <small className="currenct currency-usd" >Rp. <span className="fw-bold">{formatNumber(data.invoiceLastYear.total)}</span></small>
                  </div>
                  <div className="info">
                    Total Invoice {moment().subtract(1, 'year').year()}
                  </div>
                  <div className="title">
                    <Icon name="report-profit"></Icon> {formatNumber(data.invoiceLastYear.companies)} Company
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </React.Fragment>
  );
};
export default PayrollOverview;
