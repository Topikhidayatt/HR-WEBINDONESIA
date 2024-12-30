import React, { useEffect, useState } from "react";

import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/utils";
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
import { useNavigate, useLocation } from 'react-router-dom';

export const ApplicantEmployee = () => {
  const title = "Applicants to Employee";
  const [sm, updateSm] = useState(false);
  const [applicants, setApplicants] = useState([]);
  const { isGranted } = useAccess();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAddEmployee = () => {
    console.log(applicants);
  }

  useEffect(() => {
    const items = location.state;
    if(items.length > 0) {
        setApplicants(items);
    }
  }, []);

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
                      applicants.length > 0 && 
                      <li>
                        <Button color="primary" onClick={() => handleAddEmployee()}>Add to Employee</Button>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        <Block>
          <Row className="g-gs">
            {applicants.map((item) => (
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
                      {/* <div className="custom-control custom-checkbox" style={{ marginRight: '-15px' }}>
                        <input type="checkbox" className="custom-control-input" id={`applicant_${item._id}`} onChange={(e) => handleCheckItem(e, item._id)} />
                        <label className="custom-control-label" htmlFor={`applicant_${item._id}`}></label>
                      </div> */}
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
                    </ul>
                  </div>
                </ProjectCard>
              </Col>
            ))}
          </Row>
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

export default ApplicantEmployee;
