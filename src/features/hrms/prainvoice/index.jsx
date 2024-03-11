import React, { useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useLazyPrainvoiceListQuery } from "./prainvoiceApi";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, RSelect, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const PrainvoiceList = () => {
  const title = "Prainvoice";
  const navigate = useNavigate();

  const [sm, updateSm] = useState(false);
  const [prainvoices, setPrainvoices] = useState([]);
  const [filterCompTemp, setFilterCompTemp] = useState(null);
  const [filterComp, setFilterComp] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date());
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const [getPrainvoicesApi, { isFetching }] = useLazyPrainvoiceListQuery();
  const { data: companies } = useCompanyMiscListQuery();

  useEffect(() => {
    if (filterComp) {
      getDataAttendance();
    }
  }, [filterComp, selectedYear]);


  const onFilterApply = async () => {
    setFilterComp(filterCompTemp);
  }

  const getDataAttendance = async () => {
    try {
      const response = await getPrainvoicesApi({
        year: moment(selectedYear).year(),
        company: filterComp.value,
      }).unwrap();
      setPrainvoices(response);
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    }
  }

  const onFilterReset = () => {
    setPrainvoices([]);
    setSelectedYear(new Date());
    setFilterCompTemp(null);
    setFilterComp(null);
  }

  const onFilterCompanyChange = (val) => {
    setFilterCompTemp(val);
  }

  const viewDetail = (e, id) => {
    e.preventDefault();
    navigate('/payroll/pra-invoice/view', { state: { id } });
  }

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> {title} {moment(selectedYear).year()}</BlockTitle>
              <BlockDes className="text-soft">Total {title} {prainvoices && prainvoices.length}</BlockDes>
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
          {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
            <Icon name="check-circle" />
            {alert.message}
          </UncontrolledAlert>}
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
                        <div>
                          {item.invoice_company_approved ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
                          {item.invoice_company_invoice ? <Badge className="ms-2" color="success">Created</Badge> : <Badge className="ms-2" color="primary">Not Created</Badge>}
                        </div>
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
