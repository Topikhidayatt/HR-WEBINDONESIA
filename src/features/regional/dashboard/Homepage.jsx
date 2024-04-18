import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { selectCurrentToken } from "../../../store/reducers/authSlice";
import UserMap from "../../../components/partials/default/user-map/UserMap";
import PageViewer from "../../../components/partials/default/page-view/PageView";
import ActiveUser from "../../../components/partials/default/active-user/ActiveUser";
import BrowserUser from "../../../components/partials/default/browser-users/BrowserUser";
import TrafficChannel from "../../../components/partials/default/traffic-channel/Traffic";
import SessionDevice from "../../../components/partials/default/session-devices/SessionDevice";
import TrafficDougnut from "../../../components/partials/default/traffic-dougnut/TrafficDoughnut";
import AudienceOverview from "../../../components/partials/default/audience-overview/AudienceOverview";
import WebsitePerformance from "../../../components/partials/default/website-perfomance/WebsitePerfomance";
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PreviewAltCard, Row } from "../../../components/Component";

const HomePage = () => {
  const [sm, updateSm] = useState(false);
  return (
    <React.Fragment>
      <Head title="Overview Dashboard" />
      <Content>
        <BlockHead size="sm">
          <div className="nk-block-between">
            <BlockHeadContent>
              <BlockTitle page tag="h3">
                Overview
              </BlockTitle>
              <BlockDes className="text-soft">
                <p>Dashboard overview detail.</p>
              </BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="more-v"></Icon>
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-white btn-dim btn-outline-light">
                          <Icon className="d-none d-sm-inline" name="calender-date"></Icon>
                          <span>
                            <span className="d-none d-md-inline">Last</span> 30 Days
                          </span>
                          <Icon className="dd-indc" name="chevron-right"></Icon>
                        </DropdownToggle>
                        <DropdownMenu>
                          <ul className="link-list-opt no-bdr">
                            <li>
                              <DropdownItem
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                              >
                                Last 30 days
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                              >
                                Last 6 months
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                              >
                                Last 3 weeks
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary">
                        <Icon name="reports"></Icon>
                        <span>Reports</span>
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </div>
        </BlockHead>

        <Block>      
          <Row className="g-gs">
            <Col lg="3">
                Total Employee
            </Col>
            <Col lg="3">
                Total Talent
            </Col>
            <Col lg="3">
                Total Asset
            </Col>
            <Col lg="3">
                Today Employee Birthday
            </Col>
          </Row>
          <Row className="g-gs">
            <Col lg="6">
              New Employee
            </Col>
            <Col lg="6">
              End-Contract
            </Col>
          </Row>
          <Row className="g-gs">
            <Col lg="6">
              Recent Transfer
            </Col>
            <Col lg="6">
            Recent Reprimand
            </Col>
          </Row>
          <Row className="g-gs">
            <Col lg="6">
            New Document
            </Col>
            <Col lg="6">
            Recent Activity
            </Col>
          </Row>

          <Row className="g-gs">
            <Col lg="12">
            <div>Birthday</div>
            </Col>
          </Row>

          {/* <Row className="g-gs">
            <Col lg="7" xxl="6">
              <PreviewAltCard className="h-100 card-bordered">
                <AudienceOverview />
              </PreviewAltCard>
            </Col>
            <Col md="6" lg="5" xxl="3">
              <PreviewAltCard className="h-100 card-bordered">
                <ActiveUser />
              </PreviewAltCard>
            </Col>
            <Col md="6" lg="5" xxl="3">
              <PreviewAltCard className="h-100 card-bordered">
                <WebsitePerformance />
              </PreviewAltCard>
            </Col>
            <Col lg="7" xxl="6">
              <Card className="card-bordered h-100">
                <TrafficChannel />
              </Card>
            </Col>
            <Col md="6" xxl="3">
              <PreviewAltCard className="h-100 card-bordered">
                <TrafficDougnut />
              </PreviewAltCard>
            </Col>
            <Col md="6" xxl="3">
              <PreviewAltCard className="h-100 card-bordered">
                <UserMap />
              </PreviewAltCard>
            </Col>
            <Col xxl="6">
              <Card className="card-bordered h-100">
                <BrowserUser />
              </Card>
            </Col>
            <Col md="6" xxl="3">
              <Card className="card-bordered h-100">
                <PageViewer />
              </Card>
            </Col>
            <Col md="6" xxl="3">
              <PreviewAltCard className="h-100 card-bordered" bodyClass="h-100 stretch flex-column">
                <SessionDevice />
              </PreviewAltCard>
            </Col>
          </Row> */}
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default HomePage;
