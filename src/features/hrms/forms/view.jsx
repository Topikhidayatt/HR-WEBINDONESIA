import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import classnames from 'classnames';
import { useLocation } from 'react-router-dom';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { Card, CardBody, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, UncontrolledAlert } from "reactstrap";

import UrlModal from "./UrlModal";
import EditModal from './EditModal';
import FieldOption from "./FieldOption";
import AddTemplate from "./AddTemplate";
import FormElements from "./FormElements";
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import { genCode } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { generalField, standardField } from "./defaultFields";
import { useFormTemplateCreateMutation } from "../formTemplate/formTemplateApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "../../../components/Component";
import { useFormCloseMutation, useFormDetailUpdateMutation, useFormHeaderUpdateMutation, useFormPublishMutation, useFormViewQuery } from "./formsApi";

const FormView = () => {
  const location = useLocation();
  const { id } = location.state;
  const { isGranted } = useAccess();

  const [isLoadingData, setIsLoadingData] = useState(false);
  const [sm, updateSm] = useState(false);
  const [activeTab, setActiveTab] = useState("tab_fields");
  const [editField, setEditField] = useState(false);
  const [formFields, setFormFields] = useState([]);
  const [isLoadingStatus, setLoadingStatus] = useState(false);
  const [modal, setModal] = useState(false);
  const [modalUrl, setModalUrl] = useState(false);
  const [modalTemplate, setModalTemplate] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    template: '',
    company: '',
    tags: [],
    target: '',
    activeUntil: '',
    branch: [],
    position: '',
    validate: false,
    description: '',
  });
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const [closeFormApi] = useFormCloseMutation();
  const [publishFormApi] = useFormPublishMutation();
  const [updateFormDetailApi] = useFormDetailUpdateMutation();
  const [updateFormHeaderApi] = useFormHeaderUpdateMutation();
  const [createFormTemplateApi] = useFormTemplateCreateMutation();
  const { data: form, isFetching, refetch } = useFormViewQuery(id);

  useEffect(() => {
    if (form) {
      setFormFields(form?.fields ?? []);
    }

    setFormData({
      title: form?.title,
      description: form?.description,
      type: { label: form?.type, value: form?.type },
      validate: form?.validate ?? false,
      target: form?.target ?? 0,
      activeUntil: new Date(form?.activeUntil),
      template: form?.templateDetails ? { label: form?.templateDetails?.title, value: form?.templateDetails?._id } : '',
      company: form?.company?.company_id,
      position: form?.position?.position_id,
      branch: form?.branch?.map((branch) => branch.branch_id),
      tags: form?.tagsDetails?.map((tag) => ({ label: tag.title, value: tag._id })),
    });
  }, [form]);

  useEffect(() => {
    if (alert.open) {
      setTimeout(() => {
        setAlert({
          type: '',
          message: '',
          open: false,
        })
      }, 5000);
    }
  }, [alert]);

  const addFormField = (item, checkExist) => {
    const isNameExists = formFields.some(field => field.name === item.name);

    if (isNameExists && checkExist) {
      Swal.fire({
        icon: "error",
        title: "This field already added!",
        text: "Not allow duplicate standard field.",
        focusConfirm: false,
      });
      return;
    }

    let newField = {
      id: genCode(),
      type: item.type,
      title: item.label,
      label: item.label,
      description: item.desc,
      name: item?.name ? item?.name : genCode(),
      placeholder: '',
      defaultValue: '',
      required: false,
      email: item?.email,
    };
    if (item?.choices) {
      if (item?.choices?.length > 0) {
        newField.choices = item.choices;
      } else {
        newField.choices = [{ id: genCode(), default: true, value: '', label: '' }];
      }
    }

    setFormFields([...formFields, newField]);
  };

  const editFormField = (item) => {
    toggleTab("tab_field_options");
    setEditField(item);
  }

  const confirmDeleteField = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedFields = formFields.filter((field) => field.id !== id);
        setFormFields(updatedFields);
        setEditField(false);
        toggleTab("tab_fields");
      }
    });
  };

  const onCloseForm = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Are you sure to close this form?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Close",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setLoadingStatus(true);
          let response = await closeFormApi(id).unwrap();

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
          setLoadingStatus(false);
          setModal(false);
          await refetch();
        }
      }
    });
  };

  const onPublishForm = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Are you sure to publish this form?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Publish",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setLoadingStatus(true);
          let response = await publishFormApi(id).unwrap();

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
          setLoadingStatus(false);
          setModal(false);
          await refetch();
        }
      }
    });
  };

  const onHeaderUpdate = async (sData) => {
    try {
      const { title, type, description, template, tags, company, validate, target, position, branch, activeUntil } = sData;

      let body = {
        title,
        type: type.value,
        tags: null,
        company: company.value,
        template: null,
        validate,
        target,
        branch: branch.map((branch) => branch.value),
        position: position.value,
        activeUntil: moment(activeUntil).format('YYYY-MM-DD'),
        description,
      }

      if (tags.length > 0) {
        body.tags = tags;
      }

      if (template != '') {
        body.template = template.value;
      }

      setIsLoadingData(true);
      let response = await updateFormHeaderApi({
        id,
        body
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
      setModal(false);
      resetFormData()
      await refetch();
    }
  };

  const resetFormData = () => {
    setFormData({
      title: '',
      type: '',
      template: '',
      company: '',
      tags: [],
      target: '',
      activeUntil: '',
      branch: [],
      position: '',
      validate: false,
      description: '',
    })
  }

  const onTemplateSave = async (sData) => {
    try {
      setIsLoadingData(true);

      const { title } = sData;
      let response = await createFormTemplateApi({
        title,
        fields: formFields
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

  const onDetailUpdate = async () => {
    try {
      let response = await updateFormDetailApi({
        id: id,
        body: {
          fields: formFields
        }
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
      await refetch();
    }
  }

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updatedFields = Array.from(formFields);
    const [movedField] = updatedFields.splice(result.source.index, 1);
    updatedFields.splice(result.destination.index, 0, movedField);

    setFormFields(updatedFields);
  };

  return isGranted('form_detail') ? (
    <React.Fragment>
      <Head title="Form Detail"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>Form Detail</BlockTitle>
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
                    {isGranted('form_edit') && (
                      <li className="nk-block-tools-opt" onClick={() => setModal(true)}>
                        <Button color="light">
                          <Icon name="setting"></Icon>
                        </Button>
                      </li>
                    )}
                    {form?.status == 'Draft' && (
                      <li className="nk-block-tools-opt" onClick={() => onDetailUpdate()}>
                        <Button color="primary">
                          <span>Save</span>
                        </Button>
                      </li>
                    )}
                    {(form?.status == 'Draft' && form?.fields) && isGranted('form_publish') && (
                      <li className="nk-block-tools-opt" onClick={() => onPublishForm()}>
                        <Button color="danger">
                          {isLoadingStatus ? <Spinner color="light" size={"sm"} /> : "Publish Form"}
                        </Button>
                      </li>
                    )}
                    {form?.status == 'Published' && (
                      <>
                        <li className="nk-block-tools-opt">
                          <Button color="light" onClick={() => setModalUrl(true)}>
                            Form URL
                          </Button>
                        </li>
                        {!form?.template && (
                          <li className="nk-block-tools-opt">
                            <Button color="light" onClick={() => setModalTemplate(true)}>
                              Save as Template
                            </Button>
                          </li>
                        )}
                        <li className="nk-block-tools-opt">
                          <Button color="danger" onClick={() => onCloseForm()}>
                            {isLoadingStatus ? <Spinner color="light" size={"sm"} /> : "Close Form"}
                          </Button>
                        </li>
                      </>
                    )}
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
        <Block>
          <Row className="g-gs">
            {form?.status == 'Draft' && (
              <Col sm="12" lg="4" xxl="3">
                <Card>
                  <CardBody className="card-inner">
                    <Nav tabs>
                      <NavItem>
                        <NavLink
                          tag="a"
                          href="#tab"
                          className={classnames({ active: activeTab === "tab_fields" })}
                          onClick={(ev) => {
                            ev.preventDefault();
                            toggleTab("tab_fields");
                          }}
                        >
                          Add Fields
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag="a"
                          href="#tab"
                          className={classnames({ active: activeTab === "tab_field_options" })}
                          onClick={(ev) => {
                            ev.preventDefault();
                            toggleTab("tab_field_options");
                          }}
                        >
                          Field Options
                        </NavLink>
                      </NavItem>
                    </Nav>
                    <TabContent activeTab={activeTab}>
                      <TabPane tabId="tab_fields">
                        <Row className="g-2">
                          <Col size="12">
                            <div className="fw-bold">Standard Fields</div>
                          </Col>
                          {standardField.map((item, idx) => (
                            <Col sm="12" md="6" key={idx}>
                              <Button color="secondary" className="btn-block text-left justify-start text-nowrap px-3 fw-normal" onClick={() => addFormField(item, true)}>
                                {item.label}
                              </Button>
                            </Col>
                          ))}
                          <Col size="12">
                            <div className="border-top mb-3"></div>
                            <div className="fw-bold">General Fields</div>
                          </Col>
                          {generalField.map((item, idx) => (
                            <Col sm="12" md="6" key={idx}>
                              <Button color="info" className="btn-block text-left justify-start text-nowrap px-3 fw-normal" onClick={() => addFormField(item, false)}>
                                {item.label}
                              </Button>
                            </Col>
                          ))}
                        </Row>
                      </TabPane>
                      <TabPane tabId="tab_field_options">
                        <FieldOption editField={editField} formFields={formFields} setFormFields={setFormFields} />
                      </TabPane>
                    </TabContent>
                  </CardBody>
                </Card>
              </Col>
            )}
            <Col sm="12" lg="8" xxl="9" className={form?.status !== 'Draft' && ('mx-auto')}>
              {isFetching ? (
                <Card>
                  <CardBody className="text-center my-4 card-inner">
                    <Spinner />
                  </CardBody>
                </Card>
              ) : (
                <Card>
                  <CardBody className="card-inner">
                    <h4>{form.title} {form?.company?.company_name != undefined && ` - ${form.company.company_name}`}</h4>
                    <Block className="border-bottom pb-2 mb-4">{location.state.desc}</Block>
                    {form?.status == 'Draft' ? (
                      <DragDropContext onDragEnd={onDragEnd}>
                        <Droppable droppableId="formFields" direction="vertical" className="d-block">
                          {(provided) => (
                            <div ref={provided.innerRef} {...provided.droppableProps} >
                              {formFields.map((field, index) => (
                                <Draggable key={field.id} draggableId={field.id.toString()} index={index}>
                                  {(provided) => (
                                    <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                      <FormElements status={form?.status} field={field} onDelete={confirmDeleteField} onEdit={editFormField} />
                                    </div>
                                  )}
                                </Draggable>
                              ))}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      </DragDropContext>
                    ) : (
                      <div>
                        {formFields.map((field, index) => (
                          <div key={index}>
                            <FormElements status={form?.status} field={field} onDelete={confirmDeleteField} onEdit={editFormField} />
                          </div>
                        ))}
                      </div>
                    )}
                  </CardBody>
                </Card>
              )}
            </Col>
          </Row>
        </Block>

        {isGranted('form_edit') && (
          <EditModal modal={modal} isLoading={isLoadingData} status={form?.status} formData={formData} setFormData={setFormData} closeModal={() => setModal(false)} onSubmit={onHeaderUpdate} />
        )}
        <UrlModal modal={modalUrl} closeModal={() => setModalUrl(false)} code={form?.code} />
        <AddTemplate modal={modalTemplate} isLoading={isLoadingData} closeModal={() => setModalTemplate(false)} onSubmit={onTemplateSave} />
      </Content>
    </React.Fragment>
  ) : (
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

export default FormView;