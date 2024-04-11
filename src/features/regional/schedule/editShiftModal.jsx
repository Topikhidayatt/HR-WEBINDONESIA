import React, { useEffect } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../components/Component";

const ExampleCustomInput = React.forwardRef(({ value, onClick, onChange, disabled }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" disabled={disabled} type="text" value={value} onChange={onChange} />
  </div>
));

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const fileType = file.type;
      if (fileType.startsWith('image/') || fileType === 'application/pdf') {
        // Valid file type
        setFormData({ ...formData, file });
      }
    }
  };



  return (
    <Modal isOpen={modal} toggle={() => closeModal()} modalClassName="zoom" size="md">
      <ModalBody>
        <a
          href="#cancel"
          onClick={(ev) => {
            ev.preventDefault();
            closeModal()
          }}
          className="close"
        >
          <Icon name="cross-sm"></Icon>
        </a>
        <div className="p-2">
          <h5 className="title">Edit Shift</h5>
          <div className="mt-4">
            <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <div className="form-control-wrap">
                    <input type="text" className="form-control form-control" value={formData.name} />
                  </div>
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="5">
                <div className="form-group">
                  <label className="form-label">Shift Start</label>
                  <DatePicker
                    selected={formData.start}
                    {...register('start', { required: "Shift Start field is required" })}
                    onChange={(val) => setFormData({ ...formData, start: val })}
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    timeCaption="Time"
                    dateFormat="h:mm aa"
                    className="form-control date-picker"
                  />
                  {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                </div>
              </Col>
              <Col md="7">
                <div className="form-group">
                  <label className="form-label">Shift End</label>
                  <div className="align-center">
                    <DatePicker
                      selected={formData.end}
                      {...register('end', { required: "Shift End field is required" })}
                      onChange={(val) => setFormData({ ...formData, end: val })}
                      showTimeSelect
                      showTimeSelectOnly
                      timeIntervals={15}
                      timeCaption="Time"
                      dateFormat="h:mm aa"
                      className="form-control date-picker"
                    />
                    <div className="custom-control custom-control-sm custom-switch ms-2">
                      <input type="checkbox" className="custom-control-input" defaultChecked id="customSwitch2"/>
                      <label className="custom-control-label" htmlFor="customSwitch2"> <strong>Overnight</strong></label>
                    </div>
                  </div>
                  {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                    value={formData.note}
                    placeholder=""
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.note && <span className="invalid">{errors.note.message}</span>}
                </div>
              </Col>

              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                      {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                    </Button>
                  </li>
                  <li>
                    <a
                      href="#cancel"
                      onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                      }}
                      className="link link-light"
                    >
                      Cancel
                    </a>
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
export default EditModal;
