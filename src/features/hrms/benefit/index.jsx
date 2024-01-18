import React, { useState } from "react";

import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { Link, useNavigate } from 'react-router-dom';
import { useRecapitulationCreateMutation, useRecapitulationListQuery } from "./recapitulationApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, UserAvatar, RSelect } from "../../../components/Component";

const BenefitList = () => {
  const title = "Commision & Benefit";

  const currentYear = moment().year();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);
  const [sm, updateSm] = useState(false);
  const navigate = useNavigate();
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });
  const [modal, setModal] = useState({
    add: false,
    edit: false,
  });
  const [selectedYear, setSelectedYear] = useState(moment().year());
  const [formData, setFormData] = useState({
    periode: {
      value: moment(new Date()).format('YYYY-MM'),
      label: moment(new Date()).format('MMMM YYYY')
    },
    start: new Date(),
    end: new Date(),
  });

  const [createRecapAPI] = useRecapitulationCreateMutation();
  const { data: recapitulations, isLoading, refetch } = useRecapitulationListQuery({
    year: selectedYear,
  })

  // function to reset the form
  const resetForm = () => {
    setFormData({
      periode: {
        value: moment(new Date()).format('YYYY-MM'),
        label: moment(new Date()).format('MMMM YYYY')
      },
      start: new Date(),
      end: new Date(),
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  // submit function to add a new item
  const onFormSubmit = async (sData) => {

    try {
      const { periode, start, end } = sData;

      let { data } = await createRecapAPI({
        periode: periode.value,
        start: moment(start).format('YYYY-MM-DD'),
        end: moment(end).format('YYYY-MM-DD')
      }).unwrap();


      console.log('HERE', data);

      setIsLoadingData(true);
    } catch (error) {
      console.log(error);
      setAlert({
        open: true,
        message: error.message || error.data.message,
        type: 'danger',
      })
    } finally {
      resetForm();
      setIsLoadingData(false);
      setModal({ add: false });
      await refetch();
    }
  };

  const viewDetail = (e, data) => {
    e.preventDefault();
    navigate('/payroll/recapitulation/view', {state:{data}});
  }

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Commision & Benefit {selectedYear}</BlockTitle>
              <BlockDes className="text-soft">Total Commision & Benefit {recapitulations && recapitulations.length}</BlockDes>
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
                          isMulti
                          options={[]}
                          className="w-250px"
                          placeholder="Filter Company"
                          value={''}
                          onChange={(val) => console.log(val)}
                        />
                      </div>
                    </li>
                    <li>
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-white btn-dim btn-outline-light">
                          <Icon name="calendar" className="d-none d-sm-inline"></Icon>
                          <span>{selectedYear}</span>
                          <Icon name="chevron-right" className="dd-indc"></Icon>
                        </DropdownToggle>
                        <DropdownMenu end>
                          <ul className="link-list-opt no-bdr">
                            {years.map((year) => (
                              <li key={year}>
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
                    <li className="nk-block-tools-opt" onClick={() => console.log()}>
                      <Button color="primary">
                        <span>Apply</span>
                      </Button>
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

        {isLoading ? <Block>
          <Row>
            <Col sm="6" lg="4" xxl="3">
              <Skeleton height={186} />
            </Col>
            <Col sm="6" lg="4" xxl="3">
              <Skeleton height={186} />
            </Col>
            <Col sm="6" lg="4" xxl="3">
              <Skeleton height={186} />
            </Col>
            <Col sm="6" lg="4" xxl="3">
              <Skeleton height={186} />
            </Col>
          </Row>
        </Block> : <Block>
          <Row className="g-gs">
            {recapitulations.map((item) => {
              return (
                <Col sm="6" lg="4" xxl="3" key={item.id}>
                  <ProjectCard>
                    <div className="project-head">
                      <Link
                            onClick={(ev) => viewDetail(ev, item)}
                            className="project-title"
                          >
                        <UserAvatar className="sq" theme={item.color} text={item.recap_branch_month} />
                        <div className="project-info">
                          <h6 className="title">
                            {moment(`${item.recap_branch_month}-${item.recap_branch_year}`, 'MM-YYYY').format('MMMM YYYY')}
                          </h6>
                          <span className="sub-text">
                            {moment(item.recap_branch_att_start, `YYYY-MM-DDD`).format('DD MMM YYYY')} - {moment(item.recap_branch_att_end, `YYYY-MM-DDD`).format('DD MMM YYYY')}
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
                                <Icon name="edit"></Icon>
                                <span>Edit Recapitulation</span>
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
                      <div className="row gx-1">
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 0 ? '100' : '0'}></Progress>
                        </Col>
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 1 ? '100' : '0'}></Progress>
                        </Col>
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 2 ? '100' : '0'}></Progress>
                        </Col>
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 3 ? '100' : '0'}></Progress>
                        </Col>
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 4 ? '100' : '0'}></Progress>
                        </Col>
                        <Col sm="2">
                          <Progress className="progress-pill progress-md bg-light" value={item.recap_branch_status > 5 ? '100' : '0'}></Progress>
                        </Col>
                      </div>
                    </div>
                    <div className="project-meta">
                      <div className="text-muted">{`${item.recap_branch_employee} Employee`}</div>
                      {
                        item.recap_branch_status == 0 ?
                          <Badge color="info">Created</Badge> : item.recap_branch_approved == 1 ? <Badge color="success">Approved</Badge> : <Badge color="success">Approved</Badge>
                      }
                    </div>
                  </ProjectCard>
                </Col>
              );
            })}
          </Row>
        </Block>}
        <AddModal
          modal={modal.add}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onFormSubmit}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};
export default BenefitList;
