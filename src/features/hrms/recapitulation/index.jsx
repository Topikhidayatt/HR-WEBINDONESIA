import React, { useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useRecapitulationListQuery } from "./recapitulationApi";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PaginationComponent, ProjectCard, Row, RSelect, UserAvatar } from "../../../components/Component";

const RecapitulationList = () => {
  const title = "Recapitulation";
  const navigate = useNavigate();

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(12);
  const [filterCompTemp, setFilterCompTemp] = useState(null);
  const [filterComp, setFilterComp] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date());
  const { data: companies } = useCompanyMiscListQuery();
  const { data: recapitulations, isLoading, isFetching, refetch } = useRecapitulationListQuery({
    page: currentPage,
    limit: itemPerPage,
    year: moment(selectedYear).year(),
    company: filterComp?.value,
  });

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const onFilterApply = async () => {
    setFilterComp(filterCompTemp);
  }

  const onFilterReset = () => {
    setSelectedYear(new Date());
    setFilterCompTemp(null);
    setFilterComp(null);
  }

  const onFilterCompanyChange = (val) => {
    setFilterComp(null);
    setFilterCompTemp(val);
  }

  const viewDetail = (e, id) => {
    e.preventDefault();
    navigate('/payroll/recapitulation/view', { state: id });
  }

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Recapitulation {moment(selectedYear).year()}</BlockTitle>
              <BlockDes className="text-soft">Total Recapitulation {formatNumber(recapitulations?.totalData ?? 0)}</BlockDes>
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
                        <RSelect
                          options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
                          className="w-250px"
                          placeholder="Select Company"
                          value={filterCompTemp}
                          onChange={(val) => onFilterCompanyChange(val)}
                        />
                      </div>
                    </li>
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
                    <li className="nk-block-tools-opt">
                      <div className="btn-wrap">
                        <span className="d-none d-md-block">
                          <Button
                            disabled={filterCompTemp == null}
                            color="light"
                            outline
                            className="btn-dim"
                            onClick={async () => await onFilterApply()}
                          >
                            Apply
                          </Button>
                          {filterComp && (
                            <Button
                              color="danger"
                              outline
                              className="btn-dim ms-2"
                              onClick={() => onFilterReset()}
                            >
                              Reset
                            </Button>
                          )}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>

        {isFetching ? <Block>
          <Row className="g-gs">
            <Col md="4">
              <Skeleton height={131} />
            </Col>
            <Col md="4">
              <Skeleton height={131} />
            </Col>
            <Col md="4">
              <Skeleton height={131} />
            </Col>
            <Col md="4">
              <Skeleton height={131} />
            </Col>
          </Row>
        </Block> : <Block>
          <Row className="g-gs">
            {!isFetching && recapitulations?.docs?.map((item) => {
              return (
                <Col md="4" key={item.recap_company_id}>
                  <ProjectCard>
                    <div className="project-head">
                      <Link
                        onClick={(ev) => viewDetail(ev, item.recap_company_id)}
                        className="project-title"
                      >
                        <UserAvatar className="sq" theme={item.color} text={item.recap_company_month} />
                        <div className="project-info">
                          <h6 className="title">
                            {item.company_name} - {moment(`${item.recap_company_month}-${item.recap_company_year}`, 'MM-YYYY').format('MMMM YYYY')}
                          </h6>
                          <span className="sub-text">
                            {moment(item.recap_company_att_start, `YYYY-MM-DDD`).format('DD MMM YYYY')} - {moment(item.recap_company_att_end, `YYYY-MM-DDD`).format('DD MMM YYYY')}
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
                                <span>View Recapitulation</span>
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </div>
                    <div className="project-meta">
                      <div className="text-muted">{`${formatNumber(item.recap_company_total_employee)} Employee`}</div>
                      {item.recap_company_done ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
                    </div>
                  </ProjectCard>
                </Col>
              );
            })}
          </Row>
        </Block>}
        <div className="d-flex justify-between mt-4">
          {!isLoading && recapitulations?.docs?.length > 0 && recapitulations.totalData > 12 && (
            <>
              <PaginationComponent
                itemPerPage={recapitulations.limit}
                totalItems={recapitulations.totalData}
                paginate={onPageChange}
                currentPage={currentPage}
              />
              <div>
                <span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (recapitulations?.totalData) ? formatNumber(recapitulations?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(recapitulations?.totalData ?? 0) : 0}</span>
                <UncontrolledDropdown>
                  <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                    <Icon name="chevron-down"></Icon>
                  </DropdownToggle>
                  <DropdownMenu end className="dropdown-menu-xs">
                    <ul className="link-check">
                      <li>
                        <span>Show</span>
                      </li>
                      <li className={itemPerPage === 12 ? "active" : ""}>
                        <DropdownItem
                          tag="a"
                          href="#dropdownitem"
                          onClick={(ev) => {
                            ev.preventDefault();
                            onLimitChange(12);
                          }}
                        >
                          12
                        </DropdownItem>
                      </li>
                      <li className={itemPerPage === 36 ? "active" : ""}>
                        <DropdownItem
                          tag="a"
                          href="#dropdownitem"
                          onClick={(ev) => {
                            ev.preventDefault();
                            onLimitChange(36);
                          }}
                        >
                          36
                        </DropdownItem>
                      </li>
                    </ul>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </div>
            </>
          )}
        </div>
      </Content>
    </React.Fragment>
  );
};
export default RecapitulationList;
