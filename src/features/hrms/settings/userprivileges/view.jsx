import React, { useState } from 'react'
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { Card, CardBody, CardTitle } from 'reactstrap';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Row, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow } from "../../../../components/Component";
import { useLocation } from 'react-router-dom';
import './style.css';

const UserPrivilegesView = () => {
  const title = 'View Privileges';
  const location = useLocation();
  const item = location.state;
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [selectedAction, setSelectedAction] = useState([]);
  const companies = [
    {value: 1, label: 'PT UG Mandiri'},
    {value: 2, label: 'PT Bank Mandiri'},
    {value: 3, label: 'PT NEX Indonesia'}
  ];
  const sections = [
    {id: 1, name: 'Recruitment'},
    {id: 1, name: 'Human Resources'}
  ];
  const actions = [
    {value: 'view', label: 'View'},
    {value: 'add', label: 'Add'},
    {value: 'edit', label: 'Edit'},
    {value: 'detail', label: 'Detail'},
    {value: 'delete', label: 'Delete'},
    {value: 'checked', label: 'Checked'},
    {value: 'approved', label: 'Approved'},
    {value: 'publish', label: 'Publish'},
  ];
  const modules = [
    {id: 1, name: 'Employee', permissions: [
      {id: 41, code: 'employee_view', group: 'view'},
      {id: 42, code: 'employee_add', group: 'add'},
    ]},
    {id: 2, name: 'Leave Request', permissions: [
      {id: 51, code: 'leave_request_view', group: 'view'},
      {id: 52, code: 'leave_request_add', group: 'add'},
    ]},
    {id: 3, name: 'Permit Request', permissions: [
      {id: 61, code: 'permit_request_view', group: 'view'},
      {id: 62, code: 'permit_request_add', group: 'add'},
      {id: 62, code: 'permit_request_edit', group: 'edit'},
    ]}
  ];

  const checkCompany = (ev, value) => {
    // Check if the value is already in the selectedCompanies array
    const isSelected = selectedCompanies.includes(value);

    // If it's selected, remove it; if it's not selected, add it
    if (isSelected) {
      setSelectedCompanies(selectedCompanies.filter(company => company !== value));
    } else {
      setSelectedCompanies([...selectedCompanies, value]);
    }
  };

  const checkActions = (ev, value) => {
    // Check if the value is already in the selectedAction array
    const isSelected = selectedAction.includes(value);

    // If it's selected, remove it; if it's not selected, add it
    if (isSelected) {
      setSelectedAction(selectedAction.filter(action => action !== value));
    } else {
      setSelectedAction([...selectedAction, value]);
    }
  };

  const hasPermission = (module, action) => {
    return module.permissions.some(permission => permission.group === action);
  };

  const getCodeByGroup = (moduleName, group) => {
    const module = modules.find(mod => mod.name === moduleName);

    if (module) {
      const permission = module.permissions.find(perm => perm.group === group);

      return permission ? permission.code : null;
    }

    return null;
  };

    return (
    <React.Fragment>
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
              <Button color="primary" onClick={() => console.log(true)}>Save</Button>
            </BlockHeadContent>
        </BlockBetween>
        </BlockHead>

        <Block>
            <Row className="g-2">
              <Col md="4">
                <Card>
                  <CardBody className="card-inner">
                    <div className="form-group">
                      <label htmlFor="name" className='form-label'>Privileges Name</label>
                      <input type="text" className='form-control' name="name" value="Supervisor" />
                    </div>
                    <div>
                      <label className='form-label'>Company</label>
                    </div>
                    {
                      companies.map((company) => (
                        <div className='mb-1'>
                        <div className="custom-control custom-control-sm custom-checkbox">
                          <input type="checkbox"
                            onChange={(ev) => checkCompany(ev, company.value)}
                            className="custom-control-input"
                            checked={selectedCompanies.includes(company.value)}
                            id={`company-${company.value}`}
                          />
                          <label className="custom-control-label" htmlFor={`company-${company.value}`}>
                            {company.label}
                          </label>
                        </div>
                        </div>
                      ))
                    }
                  </CardBody>
                </Card>
              </Col>
              <Col md="8">
                {sections.map((sec, sidx) => (
                  <Card>
                    <CardBody className="card-inner">
                      <CardTitle tag="h6">{sec.name}</CardTitle>
                      <DataTable className="card-stretch">
                        <DataTableBody compact>
                          <DataTableHead>
                            <DataTableRow size="md">
                              <span className="sub-text">Module</span>
                            </DataTableRow>
                            {actions.map((act, idx) => (
                              <DataTableRow size="sm">
                                <span className="sub-text vtext">{act.label}</span>
                              </DataTableRow>
                            ))}
                          </DataTableHead>

                          {modules.map((item) => {
                            return (
                              <DataTableItem key={item.id}>
                                <DataTableRow>
                                  <span className='tb-head'>{item.name}</span>
                                </DataTableRow>     
                                {actions.map((act, idx) => {
                                  const itemCode = getCodeByGroup(item.name, act.value);                             
                                  return (
                                    <DataTableRow>
                                      {hasPermission(item, act.value) ? (
                                        <div className="custom-control custom-control-sm custom-checkbox">
                                          <input type="checkbox"
                                            onChange={(ev) => checkActions(ev, itemCode)}
                                            className="custom-control-input"
                                            checked={selectedAction.includes(itemCode)}
                                            id={`action-${itemCode}`}
                                          />
                                          <label className="custom-control-label" htmlFor={`action-${itemCode}`}></label>
                                        </div>
                                      ) : '-'}
                                    </DataTableRow>
                                  );
                                })}
                              </DataTableItem>
                            );
                          })}
                        </DataTableBody>
                      </DataTable>
                    </CardBody>
                  </Card>
                ))}                
              </Col>
            </Row>
        </Block>
        </Content>
    </React.Fragment>
    );
}

export default UserPrivilegesView;