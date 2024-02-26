import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../components/Component";

const FormModal = ({ modal, closeModal, onSubmit, formData, userTypes, setFormData, isLoading: isLoadingData }) => {

  useEffect(() => {
    reset(formData)
  }, [formData]);


  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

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
          <h5 className="title">Add User Privileges</h5>
          <div className="mt-4">
            <Form className="row gy-3 gx-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <RSelect
                    placeholder="Select Type"
                    options={userTypes}
                    {...register('type', { required: "Type field is required" })}
                    value={formData.type}
                    onChange={(value) => {
                      setValue('role', value);
                      setFormData({ ...formData, type: value });
                    }}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col size="6">
                <div className="form-group">
                  <label className="form-label">Privileges Name</label>
                  <input
                    type="text"
                    {...register('name', { required: "Name field is required" })}
                    value={formData.name}
                    placeholder="User Name"
                    className="form-control"
                    onChange={(e) => {
                      setValue('name', e.target.value);
                      setFormData({ ...formData, name: e.target.value })
                    }}
                  />
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit">
                      {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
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
export default FormModal;
