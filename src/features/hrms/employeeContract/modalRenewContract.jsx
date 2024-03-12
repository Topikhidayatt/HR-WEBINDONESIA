import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
                  {...register('number', { required: "Contract Number field is required" })}
                  value={formData.number}
                  placeholder="Contract Number"
                  onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                  className="form-control" />
                {errors.number && <span className="text-danger fs-11px fw-italic">{errors.number.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Start Date <sup className="text-danger fw-italic">*</sup></label>
                <DatePicker
                  disabled={true}
                  placeholderText="Start Date"
                  {...register('start', { required: "Start Date field is required" })}
                  selected={formData.start}
                  dateFormat={'dd MMMM yyyy'}
                  onChange={(val) => setFormData({ ...formData, start: val })}
                  className="form-control date-picker"
                />
                {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">End Date <sup className="text-danger fw-italic">*</sup></label>
                <DatePicker
                  placeholderText="End Date"
                  {...register('end', { required: "End Date field is required" })}
                  selected={formData.end}
                  dateFormat={'dd MMMM yyyy'}
                  onChange={(val) => setFormData({ ...formData, end: val })}
                  className="form-control date-picker"
                />
                {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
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
