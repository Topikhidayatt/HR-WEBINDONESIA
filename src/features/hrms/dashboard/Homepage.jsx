import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { Card, CardTitle, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import NewEmployee from "./widgets/employee/Employee";
import EndContract from "./widgets/endcontract/Employee";
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PreviewAltCard, Row , PreviewCard, TooltipComponent} from "../../../components/Component";
import Reprimand from "./widgets/reprimand/Reprimand";
import Birthday from "./widgets/birthday/Birthday";
import GendeAge from "./widgets/gender-age/GenderAge";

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
                    {/* <li>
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
                    </li> */}
                    <li className="nk-block-tools-opt">
                    <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-primary">
                            <span>Reports</span>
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
                                Employee
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                              >
                                Attendance
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                }}
                              >
                                Payroll
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </div>
        </BlockHead>

        <Block>      
          <Row className="g-gs">
            <Col lg="7">
              <PreviewCard>
                <GendeAge />
              </PreviewCard>
            </Col>
            <Col lg="5">
              <Row className="g-gs">
              <Col lg="6">
                <PreviewCard>
                  <div className="card-title-group align-start mb-2">
                  <CardTitle>
                    <h6 className="title">Total Employee</h6>
                  </CardTitle>
                  <div className="card-tools">
                    <TooltipComponent
                      icon="help-fill"
                      iconClass="card-hint"
                      direction="left"
                      id="Tooltip-2"
                      text="Total active employee"
                    />
                  </div>
                </div>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount">2.345</span>
                    <span className="sub-title">
                      Since this month
                    </span>
                  </div>
                </div>
                </PreviewCard>
              </Col>
              <Col lg="6">
              <PreviewCard>
                  <div className="card-title-group align-start mb-2">
                  <CardTitle>
                    <h6 className="title">Non-Active Employee</h6>
                  </CardTitle>
                  <div className="card-tools">
                    <TooltipComponent
                      icon="help-fill"
                      iconClass="card-hint"
                      direction="left"
                      id="Tooltip-2"
                      text="Total available talent"
                    />
                  </div>
                </div>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount">145</span>
                    <span className="sub-title">
                      {/* <span className="change down text-danger">
                        <Icon name="arrow-long-down" />
                        1.93%
                      </span> */}
                      Total employee non-active
                    </span>
                  </div>
                </div>
                </PreviewCard>
              </Col>
              <Col lg="6">
              <PreviewCard>
                  <div className="card-title-group align-start mb-2">
                  <CardTitle>
                    <h6 className="title">Total Principal</h6>
                  </CardTitle>
                  <div className="card-tools">
                    <TooltipComponent
                      icon="help-fill"
                      iconClass="card-hint"
                      direction="left"
                      id="Tooltip-2"
                      text="Total assets"
                    />
                  </div>
                </div>
                <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                  <div className="nk-sale-data">
                    <span className="amount">145</span>
                    <span className="sub-title">
                      {/* <span className="change down text-danger">
                        <Icon name="arrow-long-down" />
                        1.93%
                      </span> */}
                      All Items
                    </span>
                  </div>
                </div>
                </PreviewCard>
              </Col>
              <Col lg="6">
            <PreviewCard>
                <div className="card-title-group align-start mb-2">
                <CardTitle>
                  <h6 className="title">Total Assets</h6>
                </CardTitle>
                <div className="card-tools">
                  <TooltipComponent
                    icon="help-fill"
                    iconClass="card-hint"
                    direction="left"
                    id="Tooltip-2"
                    text="Total employee birthday"
                  />
                </div>
              </div>
              <div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
                <div className="nk-sale-data">
                  <span className="amount">145</span>
                  <span className="sub-title">
                    {/* <span className="change down text-danger">
                      <Icon name="arrow-long-down" />
                      1.93%
                    </span> */}
                    On this month
                  </span>
                </div>
              </div>
              </PreviewCard>
            </Col>
              </Row>
            </Col>
            
            <Col lg="6">
              <Card className="card-bordered card-full">
                <NewEmployee />
              </Card>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <EndContract />
              </Card>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <Reprimand />
              </Card>
            </Col>
            <Col lg="6">
              <Card className="card-bordered card-full">
                <Birthday />
              </Card>
            </Col>
          </Row>
          
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default HomePage;
