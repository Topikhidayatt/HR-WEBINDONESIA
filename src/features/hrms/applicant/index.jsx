import React, { useState } from "react";

import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useApplicantListQuery } from "./applicantApi";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import {
  Block, 
  BlockBetween, 
  BlockHead, 
  BlockHeadContent, 
  BlockTitle, 
  Button, 
  Col, 
  Icon, 
  PaginationComponent, 
  ProjectCard, 
  Row, 
  RSelect, 
  UserAvatar } from "../../../components/Component";
import useAccess from "../../../utils/access";
import { useNavigate } from 'react-router-dom';

export const ApplicantList = () => {
  const title = "Applicants";
  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterSearch, setFilterSearch] = useState("");
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterComp, setFilterComp] = useState([]);
  const [itemPerPage, setItemPerPage] = useState(12);
  const [selectedItem, setSelectedItem] = useState([]);
  const [showMore, setShowMore] = useState(false);
  const { isGranted } = useAccess();
  const navigate = useNavigate();

  const { data: companies } = useCompanyMiscListQuery();
  const { data: applicants, isLoading, isFetching, refetch } = useApplicantListQuery({
    page: currentPage,
    limit: itemPerPage,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  const onFilterDropdownApply = () => {
    setFilterComp(filterCompTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterComp([]);
    setFilterCompTemp([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const handleAddEmployee = () => {
    // console.log(selectedItem)
    navigate('/recruitment/applicant-employee', {state: selectedItem});
  }

  const handleCheckItem = (ev, addItem) => {
    // console.log(ev.target.checked)
    setSelectedItem((prevItems) => {
      if (prevItems.includes(addItem)) {
        // If the item is already checked, uncheck it (remove from array)
        return prevItems.filter((item) => item._id !== addItem._id);
      } else {
        // If the item is not checked, check it (add to array)
        return [...prevItems, addItem];
      }
    });
  }

  return isGranted('applicant_view') ? (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> {title}</BlockTitle>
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
                    {
                      selectedItem.length > 0 && (
                      <>
                        <li>
                          <Button color="primary" onClick={() => handleAddEmployee()}>Add to Onboarding</Button>
                        </li>
                        <li>
                          <Button color="light" onClick={() => handleAddEmployee()}>Add to Talent Pool</Button>
                        </li>
                      </>
                      )
                    }
                    <li>
                      <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          value={filterSearch}
                          placeholder="Search Applicant Name"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
                            className="w-250px"
                            placeholder="Filter Company"
                            value={filterCompTemp}
                            onChange={(val) => setFilterCompTemp(val)}
                          />
                        </div>

                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterCompTemp.length == 0}
                              outline
                              className="btn btn-light"
                              onClick={() => onFilterDropdownApply()}
                            >
                              Apply
                            </Button>
                            {(filterComp.length > 0) && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterDropdownReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        <Block>
          <Row className="g-gs">
            {!isFetching && applicants?.docs?.map((item) => (
              <Col sm="6" lg="4" xxl="3" key={item._id}>
                <ProjectCard>
                  <div className="project-head">
                    <a
                      href="#title"
                      onClick={(ev) => {
                        ev.preventDefault();
                      }}
                      className="project-title"
                    >
                      {item?.userImage != null ? (
                        <UserAvatar className="md sq" theme={item.avatarClass} image={`https://is3.cloudhost.id/hrmsfiles/${item?.userImage}`} />
                      ) : (
                        <UserAvatar className="md sq" theme={item.avatarClass} text={findUpper(item.fullname)} />
                      )}

                      <div className="project-info">
                        <h6 className="title">{item.fullname}</h6>
                        <span className="sub-text">{item.gender ? 'Laki-laki' : 'Perempuan'} - {item.religion}</span>
                        <span className="sub-text">{item.birthplace} {item.birthday}</span>
                      </div>
                    </a>
                      <div className="custom-control custom-checkbox" style={{ marginRight: '-15px' }}>
                        <input type="checkbox" className="custom-control-input" id={`applicant_${item._id}`} onChange={(e) => handleCheckItem(e, item)} />
                        <label className="custom-control-label" htmlFor={`applicant_${item._id}`}></label>
                      </div>
                  </div>
                  <div>
                    <span>PT UG Mandiri</span>
                    {/* <Badge
                      className="badge-dim me-1"
                      color="danger">
                      <span>{item.company}</span>
                    </Badge> */}
                  </div>
                  <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                    <ul className="mb-0 pb-0">
                      <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="cc-alt"></Icon></span>
                        <span>{item.ktp ?? '-'}</span>
                      </li>
                      <li className="d-flex border-bottom pb-1">
                        <span className="me-1"><Icon name="mobile"></Icon></span>
                        <span>{item.phone ?? '-'}</span>
                      </li>
                      <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="mail"></Icon></span>
                        <span>{item.email ?? '-'}</span>
                      </li>
                      <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="map-pin"></Icon></span>
                        <span>{item.address ?? '-'}</span>
                      </li>
                      <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="award"></Icon></span>
                        <span>{item.study ?? '-'}</span>
                      </li>
                      {showMore && (
                        <>
                          <li className="d-flex border-bottom py-1">
                            <span className="me-1">
                              <Icon name="briefcase" />
                            </span>
                            <span>{item.jobExperience ?? '-'}</span>
                          </li>
                          <li className="d-flex border-bottom py-1">
                            <span className="me-1">
                              <Icon name="star" />
                            </span>
                            <span>{item.skills ?? '-'}</span>
                          </li>
                        </>
                      )}
                      <li className="d-flex justify-content-center py-2">
                        <Button color="light" className="btn-sm" onClick={toggleShowMore}>
                          {showMore ? 'Show Less' : 'Show More'}
                        </Button>
                      </li>
                    </ul>
                  </div>
                </ProjectCard>
              </Col>
            ))}
          </Row>
          <div className="mt-3">
            {!isLoading && applicants?.docs?.length > 0 && (
              <PaginationComponent
                itemPerPage={applicants.limit}
                totalItems={applicants.totalData}
                paginate={onPageChange}
                currentPage={currentPage}
              />
            )}
          </div>
        </Block>
      </Content>
    </React.Fragment>
  )  : (
    <React.Fragment>
      <Head title="Access Denied"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>Access Denied</BlockTitle>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
      </Content>
    </React.Fragment>
  );
};

export default ApplicantList;
