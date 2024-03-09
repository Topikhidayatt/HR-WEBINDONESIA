import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyFormTagListQuery } from "./formsApi";
import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useLazyFormTemplateListQuery } from "../formTemplate/formTemplateApi";
import { Button, Col, Icon, RCreatableSelect, RSelect } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, setValue, getValues, formState: { errors } } = useForm();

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
          <h5 className="subject">Employee Bulk Update</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Type <sup className="text-danger fw-italic">*</sup></label>
                  <input
                    type="text"
                    {...register('title', { required: "This field is required" })}
                    value={formData.title}
                    placeholder="Enter Subject"
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="form-control" />
                  {errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Type <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={[
                      { label: 'Salary', value: 'salary' },
                      { label: 'UMP', value: 'ump' },
                      { label: 'Allowance', value: 'allowance' },
                    ]}
                    value={formData.type}
                    placeholder="Select Type"
                    {...register('type', { required: "Type field is required" })}
                    onChange={(ev) => setFormData({ ...formData, type: ev.value })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Company <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={[
                      { label: 'Salary', value: 'salary' },
                      { label: 'UMP', value: 'ump' },
                      { label: 'Allowance', value: 'allowance' },
                    ]}
                    value={formData.type}
                    placeholder="Select Type"
                    {...register('type', { required: "Type field is required" })}
                    onChange={(ev) => setFormData({ ...formData, type: ev.value })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col md="6">
                {formData.type === 'allowance' && (
                <div className="form-group">
                  <label className="form-label">Allowance <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={[
                      { label: 'Salary', value: 'salary' },
                      { label: 'UMP', value: 'ump' },
                      { label: 'Allowance', value: 'allowance' },
                    ]}
                    value={formData.type}
                    placeholder="Select Type"
                    {...register('type', { required: "Type field is required" })}
                    onChange={(ev) => setFormData({ ...formData, type: ev.value })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
                )}
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                    {...register('description', { required: "This field is required" })}
                    value={formData.description}
                    placeholder="Note"
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.note && <span className="text-danger fs-11px fw-italic">{errors.note.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit" disabled={isLoading}>
                      {isLoading ? <Spinner color="light" size={"sm"} /> : "Create"}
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
