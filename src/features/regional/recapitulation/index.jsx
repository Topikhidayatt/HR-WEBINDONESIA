import React, { useState } from "react";

import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useRecapitulationListQuery } from "./recapitulationApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, UserAvatar } from "../../../components/Component";

const RecapList = () => {
  const title = "Recapitulation";

  const currentYear = moment().year();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);
  const [sm, updateSm] = useState(false);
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
    start: "",
    end: "",
  });

  const { data: recapitulations, isLoading } = useRecapitulationListQuery({
    year: selectedYear,
  })

  // function to reset the form
  const resetForm = () => {
    setFormData({
      periode: {
        value: moment(new Date()).format('YYYY-MM'),
        label: moment(new Date()).format('MMMM YYYY')
      },
      start: "",
      end: "",
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  // submit function to add a new item
  const onFormSubmit = (sData) => {
    const { title, subtitle, description, tasks, totalTask } = sData;
    resetForm();
    setModal({ add: false });
  };

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Recapitulation {selectedYear}</BlockTitle>
              <BlockDes className="text-soft">Total Recapitulation {recapitulations && recapitulations.length}</BlockDes>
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
                    <li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
                      <Button color="primary">
                        <span>Add Recapitulation</span>
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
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
                      <a
                        href="#title"
                        onClick={(ev) => {
                          ev.preventDefault();
                        }}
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
                      </a>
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
        />
      </Content>
    </React.Fragment>
  );
};
export default RecapList;
