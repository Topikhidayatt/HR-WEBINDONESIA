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
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="sm">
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
          <h5 className="subject">Renewal Contract</h5>
          <div className="mt-4">
            <Form className="" onSubmit={handleSubmit(onSubmit)}>
             
                <div className="form-group">
                  <label className="form-label">Contract Number <sup className="text-danger fw-italic">*</sup></label>
                  <input
                    type="text"
                    {...register('contract_number', { required: "This field is required" })}
                    value={formData.contract_number}
                    placeholder="Contract Number"
                    onChange={(e) => setFormData({ ...formData, contract_number: e.target.value })}
                    className="form-control" />
                  {errors.contract_number && <span className="text-danger fs-11px fw-italic">{errors.contract_number.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Start Date <sup className="text-danger fw-italic">*</sup></label>
                  <input
                    type="date"
                    {...register('start_date', { required: "This field is required" })}
                    value={formData.start_date}
                    placeholder="Start Date"
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="form-control" />
                  {errors.start_date && <span className="text-danger fs-11px fw-italic">{errors.start_date.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">End Date <sup className="text-danger fw-italic">*</sup></label>
                  <input
                    type="date"
                    {...register('end_date', { required: "This field is required" })}
                    value={formData.end_date}
                    placeholder="End Date"
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="form-control" />
                  {errors.end_date && <span className="text-danger fs-11px fw-italic">{errors.end_date.message}</span>}
                </div>
              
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
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default AddModal;
