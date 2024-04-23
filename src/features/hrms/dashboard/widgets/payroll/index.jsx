import React, { useState } from "react";
import { UncontrolledDropdown, CardTitle, DropdownMenu, DropdownItem, DropdownToggle } from "reactstrap";
import {Icon, Row, Col} from "../../../../../components/Component";
import { DoubleBar } from "./Charts";
import { Link } from "react-router-dom";

const PayrollOverview = () => {
  const [orderOverview, setOverview] = useState("");
  return (
    <React.Fragment>
      <div className="card-title-group align-start mb-3">
        <CardTitle className="card-title">
          <h6 className="title">Invoice Overview</h6>
          <p>
            Detail invoice overview for year 2024.
          </p>
        </CardTitle>
        <div className="card-tools mt-n1 me-n1">
          
        </div>
      </div>
      <div className="nk-order-ovwg">
        <Row className="g-4 align-end">
          <Col xxl="8">
            <div className="nk-order-ovwg-ck">
              <DoubleBar state={orderOverview} />
            </div>
          </Col>
          <Col xxl="4">
            <Row className="g-4">
              <Col xxl="12" sm="6">
                <div className="nk-order-ovwg-data buy">
                  <div className="amount">
                  <small className="currenct currency-usd">IDR</small> {orderOverview === "set2" ? "12,495" : "8,051"}
                  </div>
                  <div className="info">
                    Total Invoice Maret 2024
                  </div>
                  <div className="title">
                    <Icon name="report-profit"></Icon> 3 Company
                  </div>
                </div>
              </Col>
              <Col xxl="12" sm="6">
                <div className="nk-order-ovwg-data sell">
                  <div className="amount">
                    <small className="currenct currency-usd">IDR</small>{" "}
                    {orderOverview === "set2" ? "18,920" : "10,820"}{" "}
                  </div>
                  <div className="info">
                    Total Invoice April 2024
                  </div>
                  <div className="title">
                    <Icon name="report-profit"></Icon> 3 Company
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
