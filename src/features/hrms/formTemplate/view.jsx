import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import classnames from 'classnames';
import { useLocation } from 'react-router-dom';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { Card, CardBody, Nav, NavItem, NavLink, Spinner, TabContent, TabPane, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import FieldOption from "../forms/FieldOption";
import FormElements from "../forms/FormElements";
import { genCode } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { generalField, standardField } from "../forms/defaultFields";
import { useFormTemplateUpdateMutation, useFormTemplateViewQuery } from "./formTemplateApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "../../../components/Component";

const FormTemplateView = () => {
    const location = useLocation();
    const { id } = location.state;

    const [isLoadingSave, setIsLoadingSave] = useState(false);
    const [activeTab, setActiveTab] = useState("tab_fields");
    const [editField, setEditField] = useState(false);
    const [formFields, setFormFields] = useState([]);
    const [formData, setFormData] = useState({
        title: "",
    });
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    });
    const toggleTab = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    const [updateFormTemplateApi] = useFormTemplateUpdateMutation();
    const { data: form, isFetching, refetch } = useFormTemplateViewQuery(id);

    useEffect(() => {
        if (form) {
            setFormFields(form?.fields ?? []);
        }

        setFormData({
            title: form?.title,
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

    const addFormField = (item) => {
        const isNameExists = formFields.some(field => field.name === item.name);

        if (isNameExists) {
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
                newField.choices = [{ id: genCode(), default: false, value: '', label: '' }];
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

    const onUpdate = async () => {
        setIsLoadingSave(true);
        try {
            if (formData.title == '') {
                throw new Error('Title Required');
            }

            let response = await updateFormTemplateApi({
                id: id,
                body: {
                    title: formData.title,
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
            setIsLoadingSave(false);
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

    return (
        <React.Fragment>
            <Head title="Form Detail"></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle page>Form Template Detail</BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <div className="toggle-expand-content">
                                    <ul className="nk-block-tools g-3">
                                        <li>
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    value={formData.title}
                                                    placeholder="Enter Title"
                                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                    className="form-control w-250px"
                                                    required
                                                />
                                            </div>
                                        </li>
                                        <li className="nk-block-tools-opt" onClick={() => onUpdate()}>
                                            <Button color="primary">
                                                {isLoadingSave ? <Spinner color="light" size={"sm"} /> : "Save"}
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
                                            <FieldOption editField={editField} formFields={formFields} setFormFields={setFormFields} />
                                        </TabPane>
                                    </TabContent>
                                </CardBody>
                            </Card>
                        </Col>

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

export default FormTemplateView;