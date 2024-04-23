import React, { useState } from "react";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import TopPayroll from "./widgets/top-payroll";
import PayrollOverview from "./widgets/payroll";
import PraInvoice from "./widgets/prainvoice";
import Payslip from "./widgets/payslip";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";
import {
  Block,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Icon,
  Button,
  Row,
  Col,
  BlockBetween,
  PreviewAltCard,
} from "../../../components/Component";

const PayrollHomePage = () => {
  const [sm, updateSm] = useState(false);
  return (
    <React.Fragment>
      <Head title="Payroll Dashboard" />
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>Payroll</BlockTitle>
              <BlockDes className="text-soft">
                <p>Detail Payroll Dashboard Overview</p>
              </BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <Button color="primary">Payroll Report</Button>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        <Block>
          <Row className="g-gs">
            <Col lg="8">
              <PreviewAltCard className="h-100 card-bordered">
                <PayrollOverview />
              </PreviewAltCard>
            </Col>
            <Col lg="4">
              <PreviewAltCard className="card-full card-bordered">
                <TopPayroll />
              </PreviewAltCard>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <PraInvoice />
              </Card>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <Payslip />
              </Card>
            </Col>
          </Row>
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default PayrollHomePage;
