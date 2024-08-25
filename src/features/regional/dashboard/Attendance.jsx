import React, { useState } from "react";

import { Card, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PreviewAltCard, PreviewCard, Row, TooltipComponent } from "@components/Component";

import Leave from "./widgets/leave/Leave";
import Permit from "./widgets/permit/Permit";
import Overtime from "./widgets/overtime/Overtime";
import PresentChart from "./widgets/present/PresentChart";
import RecentAttendance from "./widgets/attendance/RecentAttendance";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const Attendance = () => {
  const [sm, updateSm] = useState(false);
  const { canAccess } = useAccess();

  return canAccess('dashboard_attendance') ? (
    <>
      <Head title="Attendance Dashboard"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page tag="h3">
                Attendance Overview
              </BlockTitle>
              <BlockDes className="text-soft">
                <p>Dashboard for attendance performance</p>
              </BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="more-v" />
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-white btn-dim btn-outline-light">
                          <Icon className="d-none d-sm-inline" name="calender-date" />
                          <span>
                            <span className="d-none d-md-inline">Today</span>
                          </span>
                          <Icon className="dd-indc" name="chevron-right" />
                        </DropdownToggle>
                        <DropdownMenu end>
                          <ul className="link-list-opt no-bdr">
                            <li>
                              <DropdownItem
                                tag="a"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                                href="#!"
                              >
                                <span>Today</span>
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                tag="a"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                                href="#dropdownitem"
                              >
                                <span>Yesterday</span>
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary">
                        <Icon name="reports" />
                        <span>Reports</span>
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        <Block>
          <Row className="g-gs">
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">345</span>
                    <span className="sub-title">
                      Today Attendance
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">5</span>
                    <span className="sub-title">
                      Today Late
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">15</span>
                    <span className="sub-title">
                      Today Overtime
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">5</span>
                    <span className="sub-title">
                      Today Dayoff
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">2</span>
                    <span className="sub-title">
                      Today Permit
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>
            <Col lg="2">
              <PreviewCard>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount fw-bold">0</span>
                    <span className="sub-title">
                      Today Leave
                    </span>
                  </div>
                </div>
              </PreviewCard>
            </Col>

            <Col lg="4">
              <Card className="card-bordered card-full">
                <RecentAttendance />
              </Card>
            </Col>
            <Col lg="4">
              <PreviewAltCard className="h-100 card-bordered">
                <PresentChart />
              </PreviewAltCard>
            </Col>
            <Col lg="4">
              <Card className="card-bordered card-full">
                <Overtime />
              </Card>
            </Col>

            <Col lg="6">
              <Card className="card-bordered card-full">
                <Leave />
              </Card>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <Permit />
              </Card>
            </Col>
          </Row>

          {/* <Row className="g-gs">
            <Col xxl="6">
              <Row className="g-gs">
                <Col lg="6" xxl="12">
                  <PreviewCard>
                    <SaleRevenue />
                  </PreviewCard>
                </Col>
                <Col lg="6" xxl="12">
                  <Row className="g-gs">
                    <Col sm="6" lg="12" xxl="6">
                      <PreviewAltCard className="card-bordered">
                        <ActiveSubscription />
                      </PreviewAltCard>
                    </Col>
                    <Col sm="6" lg="12" xxl="6">
                      <PreviewAltCard className="card-bordered">
                        <AvgSubscription />
                      </PreviewAltCard>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
            <Col xxl="6">
              <PreviewAltCard className="h-100 card-bordered">
                <SalesOverview />
              </PreviewAltCard>
            </Col>
            <Col xxl="8">
              <Card className="card-bordered card-full">
                <TransactionTable />
              </Card>
            </Col>
            <Col xxl="4" md="6">
              <Card className="card-bordered card-full">
                <RecentActivity />
              </Card>
            </Col>
            <Col xxl="4" md="6">
              <Card className="card-bordered card-full">
                <NewsUsers />
              </Card>
            </Col>
            <Col lg="6" xxl="4">
              <Card className="card-bordered h-100">
                <Support />
              </Card>
            </Col>
            <Col lg="6" xxl="4">
              <Card className="card-bordered h-100">
                <Notifications />
              </Card>
            </Col>
          </Row> */}
        </Block>
      </Content>
    </>
  ) : (
    <AccessDenied />
  );
};
export default Attendance;
