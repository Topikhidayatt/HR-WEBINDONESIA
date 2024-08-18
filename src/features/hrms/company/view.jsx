import React, { lazy, useEffect, useState } from "react";

import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, TabContent, TabPane, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import { findUpper } from "@utils/Utils";
import { isValidUrl } from "@utils/helpers";
import Content from "@layout/content/Content";
import { Block, BlockHead, BlockHeadContent, Button, Col, Icon, Row, UserAvatar } from "@components/Component";

import EditModal from './EditModal';
import NavTabs from "./components/NavTabs";
import Loadable from "./components/Loadable";
import useAccess from "../../../utils/access";
import { useCompanyUpdateMutation, useCompanyViewQuery } from "./companyApi";

const ContactTab = Loadable(lazy(() => import('./contacts')));
const BranchTab = Loadable(lazy(() => import('./branch')));
const GroupTab = Loadable(lazy(() => import('./group')));
const JobTitleTab = Loadable(lazy(() => import('./position')));
const PayrollTab = Loadable(lazy(() => import('./payroll')));
const LeaveTab = Loadable(lazy(() => import('./leave')));
const ReprimandTab = Loadable(lazy(() => import('./reprimand')));
const ContractTab = Loadable(lazy(() => import('./contract')));
const ScheduleTab = Loadable(lazy(() => import('./schedule')));

import 'react-loading-skeleton/dist/skeleton.css'
import AccessDenied from "../../error/AccessDenied";

const CompanyView = () => {
  const location = useLocation();
  const { id } = location.state;
  const navigate = useNavigate();
  const { canAccess } = useAccess();

  const [isLoadingData, setIsLoadingData] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [activeTab, setActiveTab] = useState("tab-directorat");
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    fax: "",
    phone: "",
    handphone: "",
    file: null,
    dashboard: false
  })

  const [editCompanyApi] = useCompanyUpdateMutation();
  const { data: company, isLoading, refetch } = useCompanyViewQuery(id);

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.company_name,
        address: company.company_address,
        email: company.company_email,
        fax: company.company_fax,
        phone: company.company_phone,
        handphone: company.company_handphone,
        file: company.company_image,
        dashboard: company.company_dashboard == 1
      });
    }
  }, [company]);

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

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      address: "",
      email: "",
      fax: "",
      phone: "",
      handphone: "",
      file: null,
    });
  };

  const closeModal = () => {
    setModalEdit(false);
    resetForm();
  };

  const onEditSubmit = async (submitData) => {
    try {
      setIsLoadingData(true);
      const { name, address, email, fax, phone, handphone, file, dashboard } = submitData;

      const formData = new FormData();
      formData.append('name', name)
      formData.append('email', email)
      formData.append('fax', fax)
      formData.append('address', address)
      formData.append('phone', phone)
      formData.append('handphone', handphone)
      formData.append('dashboard', dashboard)

      if (!isValidUrl(file)) {
        formData.append('file', file);
      }

      await editCompanyApi({ id, body: formData }).unwrap();

      setAlert({
        open: true,
        message: 'Company has been Updated',
        type: 'success',
      })
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      closeModal();
      await refetch();
    }
  };

  return canAccess('company_view') ? (
    <>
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
        {alert.open && <UncontrolledAlert className="alert-icon" alert-dismis color={alert.type} fade={true}>
          <Icon name="check-circle" />
          {alert.message}
        </UncontrolledAlert>}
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
                      {canAccess('company_edit') && (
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
                                <li onClick={() => setModalEdit(true)}>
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
                              </ul>
                            </DropdownMenu>
                          </UncontrolledDropdown>
                        </div>
                      )}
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
                          {activeTab === 'tab-directorat' && (
                            <TabPane tabId="tab-directorat">
                              <GroupTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-branch' && (
                            <TabPane tabId="tab-branch">
                              <BranchTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-position' && (
                            <TabPane tabId="tab-position">
                              <JobTitleTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-payroll' && (
                            <TabPane tabId="tab-payroll">
                              <PayrollTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-leave' && (
                            <TabPane tabId="tab-leave">
                              <LeaveTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-reprimand' && (
                            <TabPane tabId="tab-reprimand">
                              <ReprimandTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-contract' && (
                            <TabPane tabId="tab-contract">
                              <ContractTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-schedule' && (
                            <TabPane tabId="tab-schedule">
                              <ScheduleTab id={id} />
                            </TabPane>
                          )}
                          {activeTab === 'tab-contact' && (
                            <TabPane tabId="tab-contact">
                              <ContactTab id={id} />
                            </TabPane>
                          )}
                        </TabContent>
                      </div>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          )}
        </Block>
      </Content>

      <EditModal
        modal={modalEdit}
        formData={formData}
        setFormData={setFormData}
        closeModal={closeModal}
        onSubmit={onEditSubmit}
        isLoading={isLoadingData}
      />
    </>
  ) : (
    <AccessDenied />
  );
};

export default CompanyView;
