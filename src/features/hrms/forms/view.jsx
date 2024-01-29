import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import classnames from 'classnames';
import { useLocation } from 'react-router-dom';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { Card, CardBody, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, UncontrolledAlert } from "reactstrap";

import FormElements from "./FormElements";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useFormFormUpdateMutation, useFormViewQuery } from "./formsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "../../../components/Component";

const FormView = () => {
  const location = useLocation();
  const { id } = location.state;

  const [sm, updateSm] = useState(false);
  const [activeTab, setActiveTab] = useState("tab_fields");
  const [editField, setEditField] = useState(false);
  const [editLabel, setEditLabel] = useState(editField?.label);
  const [editDesc, setEditDesc] = useState(editField?.description);
  const [editPlaceholder, setEditPlaceholder] = useState(editField?.placeholder);
  const [editValue, setEditValue] = useState(editField?.defaultValue);
  const [_editRequired, setEditRequired] = useState(editField?.required);
  const [formFields, setFormFields] = useState([]);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  });
  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const [updateFormApi] = useFormFormUpdateMutation();
  const { data: form, isFetching, refetch } = useFormViewQuery(id);

  useEffect(() => {
    if (form) {
      setFormFields(form?.forms ?? []);
    }
  }, [form])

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

  const standardField = [
    { id: 1, type: 'text', name: 'name', label: 'Name', desc: '' },
    { id: 2, type: 'text', name: 'email', label: 'Email', desc: '' },
    { id: 3, type: 'text', name: 'phone', label: 'Phone', desc: '' },
    { id: 4, type: 'date', name: 'birthday', label: 'Birthday', desc: '' },
    { id: 5, type: 'text', name: 'birthplace', label: 'Birth Place', desc: '' },
    { id: 6, type: 'textarea', name: 'address', label: 'Address', desc: '' },
    { id: 7, type: 'file', name: 'ktp', label: 'Upload KTP', desc: '' },
    { id: 8, type: 'file', name: 'sim', label: 'Upload SIM', desc: '' }
  ];

  const generalField = [
    { id: 9, type: 'header', name: 'header', label: 'Header', desc: '' },
    { id: 10, type: 'content', name: 'content', label: 'Content Display', desc: 'Sample description for content display' },
    { id: 11, type: 'text', name: 'singleinput', label: 'Single Line Input', desc: '' },
    { id: 12, type: 'textarea', name: 'multiinput', label: 'Multi Line Input', desc: '' },
    { id: 13, type: 'select', name: 'dropdown', label: 'Dropdown', desc: '' },
    { id: 14, type: 'radio', name: 'multiplechoice', label: 'Multiple Choice', desc: '' },
    { id: 15, type: 'checkbox', name: 'checkbox', label: 'Checkbox', desc: '' },
    { id: 16, type: 'number', name: 'number', label: 'Number', desc: '' },
    { id: 17, type: 'date', name: 'date', label: 'Date', desc: '' },
    { id: 18, type: 'time', name: 'time', label: 'Time', desc: '' },
    { id: 19, type: 'datetime', name: 'datetime', label: 'Date Time', desc: '' },
    { id: 20, type: 'file', name: 'fileupload', label: 'File Upload', desc: '' }
  ];

  const addFormField = (item) => {
    const newField = {
      id: formFields.length + 1,
      type: item.type,
      title: item.label,
      label: item.label,
      description: item.desc,
      placeholder: '',
      defaultValue: '',
      required: false,
    };

    setFormFields([...formFields, newField]);
  };

  const editFormField = (item) => {
    toggleTab("tab_field_options");
    setEditField(item);
    setEditLabel(item.label);
    setEditDesc(item.description);
    setEditPlaceholder(item.placeholder);
    setEditValue(item.defaultValue);
    setEditRequired(item.required);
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
        removeFormField(id);
      }
    });
  };

  const removeFormField = (id) => {
    const updatedFields = formFields.filter((field) => field.id !== id);
    setFormFields(updatedFields);
    setEditField(false);
    toggleTab("tab_fields");
  };

  const onChangeLabel = (id, text) => {
    setEditLabel(text);
    setFormFields((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, label: text } : item
      )
    );
  };
  const onChangeDesc = (id, text) => {
    setEditDesc(text);
    setFormFields((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, description: text } : item
      )
    );
  };
  const onChangePlaceholder = (id, text) => {
    setEditPlaceholder(text);
    setFormFields((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, placeholder: text } : item
      )
    );
  };
  const onChangeValue = (id, val) => {
    setEditValue(val);
    setFormFields((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, defaultValue: val } : item
      )
    );
  };
  const onChangeRequired = (id, isChecked) => {
    setEditRequired(isChecked);
    setFormFields((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, required: isChecked } : item
      )
    );
  };

  const onSave = async () => {
    try {
      let response = await updateFormApi({
        id: id,
        body: {
          forms: formFields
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

  const FieldOption = () => {
    return (
      <div>
        {editField ? (
          <div>
            <div className="fw-bold mb-2">{editField.title}</div>
            {editField.type !== 'content' && (
              <div className="form-group">
                {editField.type !== 'header' && (
                  <label htmlFor="">Label</label>
                )}
                <input type="text" className="form-control" onChange={(e) => onChangeLabel(editField.id, e.target.value)} value={editLabel} />
              </div>
            )}
            {editField.type !== 'header' && (
              <div className="form-group">
                {editField.type !== 'content' && (
                  <label htmlFor="">Description</label>
                )}
                <textarea onChange={(e) => onChangeDesc(editField.id, e.target.value)} className="form-control" value={editDesc} />
              </div>
            )}
            {(editField.type === "text" || editField.type === "textarea") && (
              <div className="form-group">
                <label htmlFor="">Placeholder</label>
                <input type="text" className="form-control" onChange={(e) => onChangePlaceholder(editField.id, e.target.value)} value={editPlaceholder} />
              </div>
            )}
            {(editField.type !== 'header' && editField.type !== 'content' && editField.type != 'file') && (
              <>
                <div className="form-group">
                  <label htmlFor="">Default Value</label>
                  <input type="text" className="form-control" onChange={(e) => onChangeValue(editField.id, e.target.value)} value={editValue} />
                </div>
              </>
            )}
            {(editField.type !== 'header' && editField.type !== 'content') && (
              <div className="form-group">
                <div className="custom-control custom-control-sm custom-switch">
                  <input type="checkbox" className="custom-control-input" onChange={(e) => onChangeRequired(editField.id, e.target.checked)} id={`field${editField.id}`} />
                  <label className="custom-control-label" htmlFor={`field${editField.id}`}> Required</label>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="fw-bold">Please select field on right side.</div>
        )}
      </div>
    )
  }

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updatedFields = Array.from(formFields);
    const [movedField] = updatedFields.splice(result.source.index, 1);
    updatedFields.splice(result.destination.index, 0, movedField);

    setFormFields(updatedFields);
  };

  return (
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
                    <li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
                      <Button color="light">
                        <Icon name="setting"></Icon>
                      </Button>
                    </li>
                    <li className="nk-block-tools-opt" onClick={() => onSave()}>
                      <Button color="primary">
                        <span>Save</span>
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
        <Block>
          <Row className="g-gs">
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
                        {
                          standardField.map((item, idx) => {
                            return (
                              <Col sm="12" md="6" key={idx}>
                                <Button color="secondary" className="btn-block text-left justify-start text-nowrap px-3 fw-normal" onClick={() => addFormField(item)}>
                                  {item.label}
                                </Button>
                              </Col>
                            );
                          })
                        }
                        <Col size="12">
                          <div className="border-top mb-3"></div>
                          <div className="fw-bold">General Fields</div>
                        </Col>
                        {
                          generalField.map((item, idx) => {
                            return (
                              <Col sm="12" md="6" key={idx}>
                                <Button color="info" className="btn-block text-left justify-start text-nowrap px-3 fw-normal" onClick={() => addFormField(item)}>
                                  {item.label}
                                </Button>
                              </Col>
                            );
                          })
                        }
                      </Row>
                    </TabPane>
                    <TabPane tabId="tab_field_options">
                      {FieldOption()}
                    </TabPane>
                  </TabContent>
                </CardBody>
              </Card>
            </Col>
            <Col sm="12" lg="8" xxl="9">
              {isFetching ? (
                <Card>
                  <CardBody className="text-center my-4 card-inner">
                    <Spinner />
                  </CardBody>
                </Card>
              ) : (
                <Card>
                  <CardBody className="card-inner">
                    <h4>{form.title}</h4>
                    <Block className="border-bottom pb-2 mb-4">{location.state.desc}</Block>

                    <DragDropContext onDragEnd={onDragEnd}>
                      <Droppable droppableId="formFields" direction="vertical" className="d-block">
                        {(provided) => (
                          <div ref={provided.innerRef} {...provided.droppableProps} >
                            {formFields.map((field, index) => (
                              <Draggable key={field.id} draggableId={field.id.toString()} index={index}>
                                {(provided) => (
                                  <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                    <FormElements field={field} onDelete={confirmDeleteField} onEdit={editFormField} />
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>
                  </CardBody>
                </Card>
              )}
            </Col>
          </Row>
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default FormView;