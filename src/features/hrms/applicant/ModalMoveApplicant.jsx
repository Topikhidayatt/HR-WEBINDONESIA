import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RCreatableSelect } from "../../../components/Component";
import { useLazyTalentRoleListQuery } from "./talentRoleApi";
import _ from 'lodash';

const ModalMoveApplicant = ({ modal, closeModal, formData, setFormData, onSubmit, isLoading }) => {
    const { reset, register, handleSubmit, getValues, formState: { errors } } = useForm();

    const [talentRoles, setTalentRoles] = useState([]);
    const [getTalentRolesApi] = useLazyTalentRoleListQuery();

    const handleCreateTag = (value) => {
        const uniqueId = _.uniqueId('TLI');
        let newTags = { talent_role_name: value, talent_role_id: uniqueId };
        setTalentRoles([...talentRoles, newTags]);
        setFormData({ ...formData, roles: [...(getValues('roles') ?? []), { label: value, value: uniqueId }] });
    }

    const getData = async () => {
        try {
            const { data: talentRoles } = await getTalentRolesApi();
            setTalentRoles(talentRoles);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (modal) {
            getData();
        }
    }, [modal]);

    useEffect(() => {
        reset(formData);
    }, [modal, formData]);

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
            <ModalBody>
                <a
                    href="#cancel"
                    onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                    }}
                    className="close"
                >
                    <Icon name="cross-sm"></Icon>
                </a>
                <div className="p-2">
                    <h5 className="title">Move To {formData.type}</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Talent Roles <span className="text-danger">*</span></label>
                                    <RCreatableSelect
                                        isMulti
                                        onCreateOption={handleCreateTag}
                                        options={talentRoles?.map((talentRole) => ({ label: talentRole.role_name, value: talentRole.role_id }))}
                                        {...register('roles', { required: "Talent Roles is required" })}
                                        value={formData.roles}
                                        placeholder="Select Talent Roles"
                                        onChange={(val) => setFormData({ ...formData, roles: val })}
                                    />
                                    {errors.roles && <span className="text-danger fs-11px fw-italic">{errors.roles.message}</span>}
                                </div>
                            </Col>
                            <Col size="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <Button
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                                closeModal();
                                            }}
                                            className="link link-light"
                                        >
                                            Cancel
                                        </Button>
                                    </li>
                                </ul>
                            </Col>
                        </Form>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );
};

export default ModalMoveApplicant;
