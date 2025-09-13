import { useEffect, useState } from 'react'

import Skeleton from "react-loading-skeleton";
import { useLocation } from 'react-router-dom';
import { Card, CardBody, CardTitle, Spinner, UncontrolledAlert, Nav, NavItem, NavLink, TabPane, TabContent } from 'reactstrap';

import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { usePrivilegeUpdateMutation, usePrivilegeViewQuery } from './privilegeApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row } from "../../../../components/Component";
import classnames from "classnames";
import SeparateAccess from './overrideAccess/SeparateAccess';

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';

const UserPrivilegesView = () => {
  const title = 'View Privileges';
  const location = useLocation();
  const { id } = location.state;

  const [isLoadingData, setIsLoadingData] = useState(false);
  const [privilegeName, setPrivilegeName] = useState('');
  const [activeTab, setActiveTab] = useState("tab-active");
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [selectedModule, setSelectedModule] = useState([]);
  const [separateAccess, setSeparateAccess] = useState({
    modal: false,
    title: null,
    code: null,
  });
  const [actions] = useState([
    { value: 'view', label: 'View' },
    { value: 'add', label: 'Add' },
    { value: 'edit', label: 'Edit' },
    { value: 'detail', label: 'Detail' },
    { value: 'delete', label: 'Delete' },
    { value: 'publish', label: 'Publish' },
    { value: 'approve', label: 'Approve' },
    { value: 'reject', label: 'Reject' },
  ]);

  const toggleModal = (title = null, code = null) => setSeparateAccess({
    ...separateAccess,
    modal: !separateAccess.modal,
    title: title,
    code: code,
  });

  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const toggle = (tab) => { if (activeTab !== tab) setActiveTab(tab) };
  const [updatePrivilegeApi] = usePrivilegeUpdateMutation();
  const { data: privileges, isLoading, refetch } = usePrivilegeViewQuery(id);

  useEffect(() => {
    if (privileges) {
      if (privileges?.privileges?.companies?.length > 0) {
        setSelectedCompanies(privileges?.privileges?.companies?.map((item) => parseInt(item)));
      }

      setSelectedModule(Array.isArray(privileges.privileges.modules) ? privileges.privileges.modules : []);
      setPrivilegeName(privileges.privileges.privilege_name);
    }
  }, [privileges])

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

  const onEditSubmit = async () => {
    try {
      setIsLoadingData(true);
      const body = {
        name: privilegeName,
        companies: selectedCompanies,
        module: selectedModule,
      };

      let response = await updatePrivilegeApi({
        id,
        body
      }).unwrap();

      setAlert({
        open: true,
        message: response.message,
        type: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      await refetch();
    }
  };

  const hasPermission = (module, action) => {
    return module.some(permission => permission.section === action);
  };

  const checkCompany = (value) => {
    if (selectedCompanies.includes(value)) {
      setSelectedCompanies(selectedCompanies.filter(company => company !== value));
    } else {
      setSelectedCompanies([...selectedCompanies, value]);
    }
  };

  const checkModule = (value) => {
    if (selectedModule.includes(value)) {
      setSelectedModule(selectedModule.filter(action => action !== value));
    } else {
      setSelectedModule([...selectedModule, value]);
    }
  };

  const getSectionCode = (modules, section) => {
    const currentSection = modules.find((module) => module.section == section)
    if (currentSection) {
      return currentSection.code;
    }
  };

  return (
    <>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
                {title}
              </BlockTitle>
            </BlockHeadContent>
            <BlockHeadContent>
              <Button color="primary" onClick={onEditSubmit}>
                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Save"}
              </Button>
            </BlockHeadContent>
          </BlockBetween>
          {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
            <Icon name="check-circle" />
            {alert.message}
          </UncontrolledAlert>}
        </BlockHead>
        <Block>
          <Row className="g-2">
            <Col md="4">
              {isLoading ? <>
                <Skeleton height={350.7} />
              </> : (
                <Card>
                  <CardBody className="card-inner">
                    <div className="form-group">
                      <label htmlFor="name" className='form-label'>Privilege Name</label>
                      <input type="text" className='form-control' name="name" value={privilegeName} onChange={(e) => setPrivilegeName(e.target.value)} />
                    </div>

                    {privileges?.companies != undefined && (
                      <>
                        <Nav tabs>
                          <NavItem>
                            <NavLink
                              tag="a"
                              href="#tab-active"
                              className={classnames({ active: activeTab === "tab-active" })}
                              onClick={(ev) => {
                                ev.preventDefault();
                                toggle("tab-active");
                              }}
                            >
                              Company Active
                            </NavLink>
                          </NavItem>
                          <NavItem>
                            <NavLink
                              tag="a"
                              href="#tab-nonactive"
                              className={classnames({ active: activeTab === "tab-nonactive" })}
                              onClick={(ev) => {
                                ev.preventDefault();
                                toggle("tab-nonactive");
                              }}
                            >
                              Company Non-Active
                            </NavLink>
                          </NavItem>
                        </Nav>

                        <TabContent activeTab={activeTab}>
                          <TabPane tabId="tab-active">
                            {privileges?.companies?.map((company, cidx) => (
                              <div className='mb-1' key={cidx}>
                                <div className="custom-control custom-control-sm custom-checkbox">
                                  <input type="checkbox"
                                    onChange={() => checkCompany(company.company_id)}
                                    className="custom-control-input"
                                    checked={selectedCompanies?.includes(company.company_id)}
                                    id={`company-${company.company_id}`}
                                  />
                                  <label className="custom-control-label" htmlFor={`company-${company.company_id}`}>
                                    {company.company_name}
                                  </label>
                                </div>
                              </div>
                            ))}
                          </TabPane>
                          <TabPane tabId="tab-nonactive">
                            {privileges?.nonActiveCompanies?.map((company, cidx) => (
                              <div className='mb-1' key={cidx}>
                                <div className="custom-control custom-control-sm custom-checkbox">
                                  <input type="checkbox"
                                    onChange={() => checkCompany(company.company_id)}
                                    className="custom-control-input"
                                    checked={selectedCompanies?.includes(company.company_id)}
                                    id={`company-${company.company_id}`}
                                  />
                                  <label className="custom-control-label" htmlFor={`company-${company.company_id}`}>
                                    {company.company_name}
                                  </label>
                                </div>
                              </div>
                            ))}
                          </TabPane>
                        </TabContent>
                      </>
                    )}
                  </CardBody>
                </Card>
              )}
            </Col>
            <Col md="8">
              {isLoading ? (
                <>
                  <Skeleton height={283.56} className='mb-3' />
                  <Skeleton height={283.56} />
                </>
              ) :
                privileges?.actions?.map((item) => (
                  <Card key={item.privilege_section_id}>
                    <CardBody className="card-inner">
                      <CardTitle tag="h6">{item.name}</CardTitle>
                      <DataTable className="card-stretch">
                        <DataTableBody compact>
                          <DataTableHead>
                            <DataTableRow size="md">
                              <span className="sub-text">Module</span>
                            </DataTableRow>
                            {actions.map((act) => (
                              <DataTableRow size="sm">
                                <span className="sub-text vtext">{act.label}</span>
                              </DataTableRow>
                            ))}
                          </DataTableHead>
                          {item.actions.map((itemAction, index) => (
                            <DataTableItem key={index}>
                              <DataTableRow style={{ minWidth: '180px', maxWidth: '180px' }}>
                                <div className="d-flex flex-row align-items-center justify-content-between">
                                  <span className='tb-head'>{itemAction.name}</span>
                                  {(itemAction.separate_access == 1 && privileges.privileges?.app == 'Admin') && (
                                    <span className="badge bg-primary clickable" onClick={() => toggleModal(itemAction.name, itemAction.code)}>Change Access</span>
                                  )}
                                </div>
                              </DataTableRow>
                              {actions.map((act, index) => {
                                const itemCode = getSectionCode(itemAction.privileges, act.value);
                                return (
                                  <DataTableRow key={index}>
                                    {hasPermission(itemAction.privileges, act.value) ? (
                                      <div className="custom-control custom-control-sm custom-checkbox">
                                        <input type="checkbox"
                                          onChange={() => checkModule(itemCode)}
                                          className="custom-control-input"
                                          checked={selectedModule.includes(itemCode)}
                                          id={`action-${itemCode}`}
                                        />
                                        <label className="custom-control-label" htmlFor={`action-${itemCode}`}></label>
                                      </div>
                                    ) : '-'}
                                  </DataTableRow>
                                );
                              })}
                            </DataTableItem>
                          ))}
                        </DataTableBody>
                      </DataTable>
                    </CardBody>
                  </Card>
                ))
              }
            </Col>
          </Row>
        </Block>
        <SeparateAccess
          separate={separateAccess}
          onSubmit={toggleModal}
          privilegeId={id}
        />
        {(separateAccess.modal) && <div className="toggle-overlay" onClick={() => toggleModal()}></div>}
      </Content>
    </>
  );
}

export default UserPrivilegesView;