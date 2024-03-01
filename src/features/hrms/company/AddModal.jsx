import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg">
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
          <h5 className="title">Add Company</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    {...register('name', { required: "Name field is required" })}
                    value={formData.name}
                    placeholder="Enter Name"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-control"
                  />
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    {...register('email', { required: "This field is required" })}
                    value={formData.email}
                    placeholder="Enter Email"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-control"
                  />
                  {errors.email && <span className="text-danger fs-11px fw-italic">{errors.email.message}</span>}
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Fax</label>
                  <input
                    type="number"
                    {...register('fax', { required: "Fax field is required" })}
                    value={formData.fax}
                    placeholder="Enter Fax"
                    onChange={(e) => setFormData({ ...formData, fax: e.target.value })}
                    className="form-control"
                  />
                  {errors.fax && <span className="text-danger fs-11px fw-italic">{errors.fax.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="number"
                    {...register('phone', { required: "Phone field is required" })}
                    value={formData.phone}
                    placeholder="Enter Phone Number"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-control"
                  />
                  {errors.phone && <span className="text-danger fs-11px fw-italic">{errors.phone.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Handphone</label>
                  <input
                    type="number"
                    {...register('handphone', { required: "Handphone field is required" })}
                    value={formData.handphone}
                    placeholder="Handphone Number"
                    onChange={(e) => setFormData({ ...formData, handphone: e.target.value })}
                    className="form-control"
                  />
                  {errors.handphone && <span className="text-danger fs-11px fw-italic">{errors.handphone.message}</span>}
                </div>
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <textarea
                    {...register('address', { required: "This field is required" })}
                    value={formData.address}
                    placeholder="Address"
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.address && <span className="text-danger fs-11px fw-italic">{errors.address.message}</span>}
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
export default AddModal;
