import { useState } from "react";

import { Link } from 'react-router-dom';
import Skeleton from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
import { Button, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/utils";
import Content from "../../../layout/content/Content";
import { useFormTemplateCreateMutation, useFormTemplateListQuery } from "./formTemplateApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, ProjectCard, Row, UserAvatar } from "../../../components/Component";
import AddTemplate from "../forms/AddTemplate";
import useAccess from "../../../utils/access";

const FormTemplateList = () => {
  const title = "Form Templates";
  const navigate = useNavigate();

  const [modalTemplate, setModalTemplate] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const { isGranted } = useAccess();

  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const [createFormTemplateApi] = useFormTemplateCreateMutation();
  const { data: templates, isFetching, refetch } = useFormTemplateListQuery();

  const onTemplateSave = async (sData) => {
    try {
      const { title } = sData;

      setIsLoadingData(true);
      let response = await createFormTemplateApi({
        title,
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
      setModalTemplate(false);
      await refetch();
    }
  };

  return isGranted('form_add') ? (
    <>
      <Head title={title} />
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>{title} </BlockTitle>
              <BlockDes className="text-soft">Total {title} </BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <div className="toggle-expand-content">
                  <ul className="nk-block-tools g-3">
                    <li className="nk-block-tools-opt">
                      <Button color="primary" onClick={() => setModalTemplate(true)}>
                        Create Template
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

        {isFetching ? (
          <Block>
            <Row>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={131} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={131} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={131} />
              </Col>
              <Col sm="6" lg="4" xxl="3">
                <Skeleton height={131} />
              </Col>
            </Row>
          </Block>
        ) : (
          <Block>
            <Row className="g-gs">
              {templates?.map((item) => (
                <Col sm="6" lg="4" xxl="3" key={item.recap_company_id}>
                  <ProjectCard>
                    <div className="project-head d-flex align-items-center flex-row g-1">
                      <Link
                        onClick={(ev) => {
                          ev.preventDefault();
                          navigate('/recruitment/forms/templates/view', { state: { id: item._id } });
                        }}
                        className="project-title"
                      >
                        <UserAvatar className="sq" theme={item.color} text={findUpper(item.title)} />
                        <div className="project-info">
                          <h6 className="title">
                            {item.title}
                          </h6>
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
                                  navigate('/recruitment/forms/templates/view', { state: { id: item._id } });
                                }}
                              >
                                <Icon name="eye"></Icon>
                                <span>View Template</span>
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </div>
                  </ProjectCard>
                </Col>
              ))}
            </Row>
          </Block>
        )}
        <AddTemplate modal={modalTemplate} isLoading={isLoadingData} closeModal={() => setModalTemplate(false)} onSubmit={onTemplateSave} />
      </Content>
    </>
  ) : (
    <>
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
    </>
  );
}

export default FormTemplateList;