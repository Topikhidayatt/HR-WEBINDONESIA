import React, { useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { usePrainvoiceListQuery } from "./prainvoiceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const PrainvoiceList = () => {
  const [sm, updateSm] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date());
  const navigate = useNavigate();

  const { data: prainvoices, isFetching } = usePrainvoiceListQuery({
    year: moment(selectedYear).format('YYYY')
  });

  const viewDetail = (e, id) => {
    e.preventDefault();
    navigate('/payroll/pra-invoice/view', { state: { id } });
  }


  return (
    <React.Fragment>
      <Head title="Pra-Invoice" />
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Pra-Invoice 2023</BlockTitle>
              <BlockDes className="text-soft">Total Pra-Invoice {prainvoices?.length}</BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="menu-alt-r"></Icon>
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                      <div className="form-wrap">
                        <DatePicker
                          selected={selectedYear ?? new Date()}
                          onChange={(date) => setSelectedYear(date)}
                          dateFormat="yyyy"
                          showYearPicker
                          showFullYearPicker
                          className="form-control date-picker"
                        />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        {isFetching ? (
          <Block>
            <Row>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={185} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={185} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={185} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={185} />
              </Col>
            </Row>
          </Block>
        ) : (
          <Block>
            <Row className="g-gs">
              {prainvoices.map((item) => {
                return (
                  <Col sm="6" lg="4" xxl="3" key={item.id}>
                    <ProjectCard>
                      <div className="project-head">
                        <Link
                          onClick={(ev) => viewDetail(ev, item.invoice_company_id)}
                          className="project-title"
                        >
                          <UserAvatar className="sq" theme={item.color} text={item.invoice_company_month} />
                          <div className="project-info">
                            <h6 className="title">
                              {moment(`${item.invoice_company_month}-${item.invoice_company_year}`, 'M-YYYY').format('MMMM YYYY')}
                            </h6>
                            <span className="sub-text">
                              {item.group_name ?? ''}
                            </span>
                          </div>
                        </Link>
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
                                  <Icon name="eye"></Icon>
                                  <span>View Prainvoice</span>
                                </DropdownItem>
                              </li>
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </div>
                      <div className="project-progress">
                        <div className="project-progress-details">
                          <div className="project-progress-task">
                            <span>Progress</span>
                          </div>
                          <div className="project-progress-percent">
                          </div>
                        </div>
                        <div className="row gx-1 justify-content-between">
                          <Col sm="2">
                            <Progress className="progress-pill progress-md bg-light" value={item.invoice_company_status > 0 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="2">
                            <Progress className="progress-pill progress-md bg-light" value={item.invoice_company_status > 1 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="2">
                            <Progress className="progress-pill progress-md bg-light" value={item.invoice_company_status > 2 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="2">
                            <Progress className="progress-pill progress-md bg-light" value={item.invoice_company_status > 3 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="2">
                            <Progress className="progress-pill progress-md bg-light" value={item.invoice_company_status > 4 ? '100' : '0'}></Progress>
                          </Col>
                        </div>
                      </div>
                      <div className="project-meta">
                        <div className="text-muted">{`${item.total_emp != null ? formatNumber(item.total_emp) : 0} Employee`}</div>
                        {item.invoice_company_approved ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
                      </div>
                    </ProjectCard>
                  </Col>
                );
              })}
            </Row>
          </Block>
        )}
      </Content>
    </React.Fragment>
  );
};
export default PrainvoiceList;
