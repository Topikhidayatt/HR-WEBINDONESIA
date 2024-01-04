import React, { useEffect, useState, forwardRef } from "react";
import {
  Modal,
  ModalBody,
  Form,
} from "reactstrap";
import DatePicker from "react-datepicker";
import {
  Icon,
  Col,
  Button,
  RSelect,
} from "../../../components/Component";
import { useForm } from "react-hook-form";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, filterStatus }) => {
  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();
  const [startIconDate, setStartIconDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());

  const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
    <div onClick={onClick} ref={ref}>
      <div className="form-icon form-icon-left">
        <Icon name="calendar"></Icon>
      </div>
      <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
    </div>
  ));

  return (

    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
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
          <h5 className="title">Add Promotion Request</h5>
          <div className="mt-4">
            <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Employee</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={[]}
                      value={{
                        value: '',
                        label: 'Select Employee',
                      }}
                      onChange={(e) => setFormData({ ...formData, status: e.value })}
                    />
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Current Group</label>
                  <input
                      type="text"
                      disabled
                      {...register('position', { required: "This field is required" })}
                      value={'Junior Programmer'}
                      placeholder="Enter Title"
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Current Branch</label>
                  <input
                      type="text"
                      disabled
                      {...register('position', { required: "This field is required" })}
                      value={'Junior Programmer'}
                      placeholder="Enter Title"
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Current Position</label>
                  <input
                      type="text"
                      disabled
                      {...register('position', { required: "This field is required" })}
                      value={'Junior Programmer'}
                      placeholder="Enter Title"
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Current Salary</label>
                  <input
                      type="text"
                      disabled
                      {...register('salary', { required: "This field is required" })}
                      value={'Rp. 5.000.000'}
                      placeholder="Enter Title"
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                  {errors.email && <span className="invalid">{errors.email.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">New Group</label>
                  <RSelect
                      options={[]}
                      value={{
                        value: 4,
                        label: 'Senior Programmer',
                      }}
                      onChange={(e) => setFormData({ ...formData, status: e.value })}
                    />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">New Branch</label>
                  <RSelect
                      options={[]}
                      value={{
                        value: 4,
                        label: 'Senior Programmer',
                      }}
                      onChange={(e) => setFormData({ ...formData, status: e.value })}
                    />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">New Position</label>
                  <RSelect
                      options={[]}
                      value={{
                        value: 4,
                        label: 'Senior Programmer',
                      }}
                      onChange={(e) => setFormData({ ...formData, status: e.value })}
                    />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">New Salary</label>
                  <input
                      type="text"
                      {...register('new_salary', { required: "This field is required" })}
                      value={''}
                      placeholder="Rp. 5.000.000"
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                  {errors.email && <span className="invalid">{errors.email.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                      {...register('description', { required: "This field is required" })}
                      value={formData.description}
                      placeholder=""
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="form-control-xl form-control no-resize" />
                  {errors.balance && <span className="invalid">{errors.balance.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Document</label>
                  <div className="form-control-wrap">
                        <div className="form-file">
                            <input type="file" className="btn btn-outline-light" multiple id="customMultipleFiles" />
                        </div>
                    </div>

                  {errors.phone && <span className="invalid">{errors.phone.message}</span>}
                </div>
              </Col>

              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit">
                      Submit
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
export default AddModal;
