import React, { useState } from "react";

import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import { projectData } from "./ProjectData";
import Head from "../../../layout/head/Head";
import { usePayslipListQuery } from "./payslipApi";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, UserAvatar } from "../../../components/Component";

const PayslipList = () => {

  const currentYear = moment().year();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);
  const [selectedYear, setSelectedYear] = useState(moment().year());
  const [sm, updateSm] = useState(false);
  const [data, setData] = useState(projectData);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(12);
  const navigate = useNavigate();

  const { data: payslips, isLoading, refetch } = usePayslipListQuery({
    year: selectedYear
  });

  // function that loads the want to editted data
  const onViewClick = (e, id) => {
    e.preventDefault();
    navigate('/payroll/payslip/view', { state: { id } });
  };

  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <React.Fragment>
      <Head title="Payslip"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Payslip {selectedYear}</BlockTitle>
              <BlockDes className="text-soft">Total Payslip {payslips?.length}</BlockDes>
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
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-white btn-dim btn-outline-light">
                          <Icon name="calendar" className="d-none d-sm-inline"></Icon>
                          <span>{selectedYear}</span>
                          <Icon name="chevron-right" className="dd-indc"></Icon>
                        </DropdownToggle>
                        <DropdownMenu end>
                          <ul className="link-list-opt no-bdr">
                            {years.map((year, index) => (
                              <li key={index}>
                                <DropdownItem
                                  tag="a"
                                  href="#dropdownitem"
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                    setSelectedYear(year)
                                  }}
                                >
                                  <span>{year}</span>
                                </DropdownItem>
                              </li>
                            ))}
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>

        {isLoading ? <Row>
          <Col sm="6" lg="4" xxl="3">
            <Skeleton height={90} />
          </Col>
          <Col sm="6" lg="4" xxl="3">
            <Skeleton height={90} />
          </Col>
          <Col sm="6" lg="4" xxl="3">
            <Skeleton height={90} />
          </Col>
          <Col sm="6" lg="4" xxl="3">
            <Skeleton height={90} />
          </Col>
        </Row> : <Block>
          <Row className="g-gs">
            {payslips.map((item) => {
              return (
                <Col sm="6" lg="4" xxl="3" key={item.salary_branch_id}>
                  <ProjectCard>
                    <div className="project-head mb-0">
                      <Link
                        onClick={(ev) => onViewClick(ev, item.salary_branch_id)}
                        className="project-title"
                      >
                        <UserAvatar className="sq" theme={item.color} text={item.salary_branch_month} />
                        <div className="project-info">
                          <h6 className="title">
                            {moment(`${item.salary_branch_month}-${item.salary_branch_year}`, 'MM-YYYY').format('MMMM YYYY')}
                          </h6>
                          <span className="sub-text">{`${item.salary_branch_total_employee} Employee`}</span>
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
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#edit"
                                onClick={(ev) => onViewClick(ev, item.salary_branch_id)}
                              >
                                <Icon name="eye"></Icon>
                                <span>View Detail</span>
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </div>
                  </ProjectCard>
                </Col>
              );
            })}
          </Row>
        </Block>}


      </Content>
    </React.Fragment>
  );
};
export default PayslipList;
