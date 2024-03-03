import React, { useEffect } from "react";

import Dropzone from "react-dropzone";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { isValidUrl } from "../../../utils/helpers";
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
          <h5 className="title">Edit Company</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Name <sup className="text-danger fw-italic">*</sup></label>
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
                  <label className="form-label">Email <sup className="text-danger fw-italic">*</sup></label>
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
                  <label className="form-label">Fax <sup className="text-danger fw-italic">*</sup></label>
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
                  <label className="form-label">Phone <sup className="text-danger fw-italic">*</sup></label>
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
                  <label className="form-label">Handphone <sup className="text-danger fw-italic">*</sup></label>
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
                  <label className="form-label">Address <sup className="text-danger fw-italic">*</sup></label>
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
                <div className="form-group">
                  <label className="form-label">Company Logo</label>
                  <Dropzone multiple={false} accept={{ 'image/*': ['.jpeg', '.png'] }} onDrop={(acceptedFiles) => setFormData({ ...formData, file: acceptedFiles[0] })}>
                    {({ getRootProps, getInputProps }) => (
                      <section>
                        <div {...getRootProps()} className="dropzone upload-zone small bg-lighter my-2 dz-clickable">
                          <input {...getInputProps()} />
                          {formData.file == null ? <>
                            <p className="text-center">Drag 'n' drop some files here, or click to select files</p>
                          </> : isValidUrl(formData.file) ? (
                            <div
                              key={formData.file.name}
                              className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                            >
                              <div className="dz-image">
                                <img src={formData.file} alt="preview" />
                              </div>
                            </div>
                          ) : (
                            <div
                              key={formData.file.name}
                              className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                            >
                              <div className="dz-image">
                                <img src={URL.createObjectURL(formData.file)} alt="preview" />
                              </div>
                            </div>
                          )}
                        </div>
                      </section>
                    )}
                  </Dropzone>
                </div>
              </Col>
              <Col sm="12" md="12">
                <div className="preview-block">
                  <div className="custom-control custom-checkbox">
                    <input type="checkbox"
                      onChange={(event) => setFormData({ ...formData, dashboard: event.target.checked })}
                      className="custom-control-input"
                      checked={formData.dashboard}
                      id="dashboard"
                    />
                    <label className="custom-control-label" htmlFor="dashboard">
                      Show in dashboard?
                    </label>
                  </div>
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
