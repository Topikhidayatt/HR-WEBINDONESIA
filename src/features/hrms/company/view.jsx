import React, { lazy, Suspense, useEffect, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, Modal, ModalBody, Spinner, TabContent, TabPane, UncontrolledDropdown } from "reactstrap";

import NavTabs from "./components/NavTabs";
import Loadable from "./components/Loadable";
import Head from "../../../layout/head/Head";
import Skeleton from "react-loading-skeleton";
import { useCompanyViewQuery } from "./companyApi";
import Content from "../../../layout/content/Content";
import { currentTime, findUpper, monthNames, todaysDate } from "../../../utils/Utils";
import { Block, BlockHead, BlockHeadContent, Button, Col, Icon, Row, UserAvatar } from "../../../components/Component";

const ContactTab = Loadable(lazy(() => import('./contacts')));
const BranchTab = Loadable(lazy(() => import('./branch')));
const GroupTab = Loadable(lazy(() => import('./group')));
const PositionTab = Loadable(lazy(() => import('./position')));
const PayrollTab = Loadable(lazy(() => import('./payroll')));
const LeaveTab = Loadable(lazy(() => import('./leave')));
const ContractTab = Loadable(lazy(() => import('./contract')));
const ScheduleTab = Loadable(lazy(() => import('./schedule')));

import 'react-loading-skeleton/dist/skeleton.css'

const CompanyView = () => {
  const location = useLocation();
  const { id } = location.state;
  const navigate = useNavigate();

  const [addNoteModal, setAddNoteModal] = useState(false);
  const [addNoteText, setAddNoteText] = useState("");
  const [activeTab, setActiveTab] = useState("tab-contact");

  const { data: company, isLoading, refetch } = useCompanyViewQuery(id)

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const submitNote = () => {
    let submitData = {
      id: Math.random(),
      text: addNoteText,
      date: `${monthNames[todaysDate.getMonth()]} ${todaysDate.getDate()}, ${todaysDate.getFullYear()}`,
      time: `${currentTime()}`,
      company: "Softnio",
    };
    setNoteData([...noteData, submitData]);
    setAddNoteModal(false);
    setAddNoteText("");
  };

  return (
    <React.Fragment>
      <Head title="Company Detail"></Head>
      <Content>
        <BlockHead size="sm">
          <Block>
            <BlockHeadContent>
              <Button
                color="light"
                outline
                className="bg-white d-none d-sm-inline-flex"
                onClick={() => navigate(-1)}
              >
                <Icon name="arrow-left"></Icon>
                <span>Back</span>
              </Button>
              <a
                href="#back"
                onClick={(ev) => {
                  ev.preventDefault();
                  navigate(-1);
                }}
                className="btn btn-icon btn-outline-light bg-white d-inline-flex d-sm-none"
              >
                <Icon name="arrow-left"></Icon>
              </a>
            </BlockHeadContent>
          </Block>
        </BlockHead>
        <Block>
          {isLoading ? (
            <>
              <Row className="gx-2">
                <Col sm="12" md="3" className="mb-sm-2">
                  <Skeleton height={423} />
                </Col>
                <Col sm="12" md="9">
                  <Skeleton height={423} />
                </Col>
              </Row>
            </>
          ) : (
            <Row className="gx-2">
              <Col sm="12" md="3" className="mb-sm-2">
                <Card className="card-bordered">
                  <div className="card-inner">
                    <div className="user-card align-items-start">
                      <UserAvatar className="sq md" theme="transparent" text={findUpper(company.company_name)} image={company.company_image} />
                      <div className="user-info">
                        <h5>{company.company_name}</h5>
                        <span className="sub-text text-black">ID: {company.company_ids}</span>
                      </div>
                      <div className="user-action">
                        <UncontrolledDropdown>
                          <DropdownToggle
                            tag="a"
                            className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                          >
                            <Icon name="more-h"></Icon>
                          </DropdownToggle>
                          <DropdownMenu end>
                            <ul className="link-list-opt no-bdr">
                              <li onClick={() => onEditClick(item.id)}>
                                <DropdownItem
                                  tag="a"
                                  href="#edit"
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                  }}
                                >
                                  <Icon name="edit"></Icon>
                                  <span>Edit</span>
                                </DropdownItem>
                              </li>
                              {true && (
                                <li onClick={() => completeProject(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#markasdone"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="cross-round"></Icon>
                                    <span>Delete</span>
                                  </DropdownItem>
                                </li>
                              )}
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </div>
                    </div>
                  </div>

                  <div className="card-inner border-top">
                    <Row className="g-3">
                      <Col sm="6">
                        <span className="sub-text">Email:</span>
                        <span className="fw-bold">{company.company_email}</span>
                      </Col>
                      <Col sm="6">
                        <span className="sub-text">Phone:</span>
                        <span className="fw-bold">{company.company_phone}</span>
                      </Col>
                      <Col sm="6">
                        <span className="sub-text">Mobile:</span>
                        <span className="fw-bold">{company.company_handphone != '' ? company.company_handphone : '-'}</span>
                      </Col>
                      <Col sm="6">
                        <span className="sub-text">Fax:</span>
                        <span className="fw-bold">{company.company_fax != '' ? company.company_fax : '-'}</span>
                      </Col>
                      <Col size="12">
                        <span className="sub-text">Address:</span>
                        <span className="fw-bold">{company.company_address}</span>
                      </Col>
                    </Row>
                  </div>
                </Card>
              </Col>
              <Col sm="12" md="9">
                <Card className="card-bordered">
                  <div className="card-aside-wrap" id="user-detail-block">
                    <div className="card-content">

                      <NavTabs activeTab={activeTab} toggleTab={toggleTab} />

                      <div className="card-inner">
                        <TabContent activeTab={activeTab}>
                          {activeTab === 'tab-contact' && (
                            <TabPane tabId="tab-contact">
                              <ContactTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-branch' && (
                            <TabPane tabId="tab-branch">
                              <BranchTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-group' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-group">
                                <GroupTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                          {activeTab === 'tab-position' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-position">
                                <PositionTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                          {activeTab === 'tab-payroll' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-payroll">
                                <PayrollTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                          {activeTab === 'tab-leave' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-leave">
                                <LeaveTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                          {activeTab === 'tab-contract' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-contract">
                                <ContractTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                          {activeTab === 'tab-schedule' && (
                            <Suspense fallback={<Spinner />}>
                              <TabPane tabId="tab-schedule">
                                <ScheduleTab id={id} />
                              </TabPane>
                            </Suspense>
                          )}
                        </TabContent>
                      </div>
                    </div>

                    <Modal
                      isOpen={addNoteModal}
                      toggle={() => setAddNoteModal(false)}
                      className="modal-dialog-centered"
                      size="lg"
                    >
                      <ModalBody>
                        <a
                          href="#cancel"
                          onClick={(ev) => {
                            ev.preventDefault();
                            setAddNoteModal(false);
                            setAddNoteText("");
                          }}
                          className="close"
                        >
                          <Icon name="cross-sm"></Icon>
                        </a>
                        <div className="p-2">
                          <h5 className="title">Add Admin Note</h5>
                          <div className="mt-4 mb-4">
                            <textarea
                              defaultValue={addNoteText}
                              className="form-control no-resize"
                              onChange={(e) => setAddNoteText(e.target.value)}
                            />
                          </div>
                          <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                            <li>
                              <Button color="primary" size="md" type="submit" onClick={submitNote}>
                                Add Note
                              </Button>
                            </li>
                            <li>
                              <Button onClick={() => setAddNoteModal(false)} className="link link-light">
                                Cancel
                              </Button>
                            </li>
                          </ul>
                        </div>
                      </ModalBody>
                    </Modal>
                  </div>
                </Card>
              </Col>
            </Row>
          )}
        </Block>
      </Content>
    </React.Fragment >
  );
};
export default CompanyView;
