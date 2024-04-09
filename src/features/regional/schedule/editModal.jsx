import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";
import moment from "moment";

import { Button, Col, Icon, RSelect } from "../../../components/Component";

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  const { reset, register, handleSubmit, formState: { errors } } = useForm();
  const [workSelected, setWorkSelected] = useState({ value: 1, label: 'Work Day' });
  const [shiftSelected, setShiftSelected] = useState();

  const shifts = [
    { value: 1, label: "Shift I"},
    { value: 2, label: "Shift II"},
    { value: 3, label: "Shift II"},
    { value: 4, label: "Shift IV"}
  ];

  const deleteSchedule = () => {
    console.log('delete')
  }
  
  useEffect(() => {
    reset(formData)
  }, [formData]);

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
          <h5 className="title">Update Schedule</h5>
          <div className="mt-4">
            <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Schedule Period</label>
                  <div className="form-control-wrap">
                    <input type="text" className="form-control form-control" disabled value={moment(formData?.schedule?.schedule_date).format('dddd, DD MMMM YYYY')} />
                  </div>
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <div className="form-control-wrap">
                    <input type="text" className="form-control form-control" disabled value={formData?.name} />
                  </div>
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Position</label>
                  <div className="form-control-wrap">
                    <input type="text" className="form-control form-control" disabled value={formData?.position} />
                  </div>
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Schedule</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={[
                        { value: 1, label: 'Work Day' },
                        { value: 0, label: 'Day Off' }
                      ]}
                      value={workSelected}
                      onChange={(val) => {
                        setWorkSelected(val)
                        setFormData({ ...formData, schedule: val })
                      }}
                    />
                  </div>
                </div>
              </Col>
              {workSelected?.value == 1 && (
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label">Shift</label>
                    <div className="form-control-wrap">
                      <RSelect
                        options={shifts}
                        value={shiftSelected}
                        onChange={(val) => {
                          setShiftSelected(val)
                          setFormData({ ...formData, shift: val })
                        }}
                      />
                    </div>
                  </div>
                </Col>
              )}

              <Col size="12">
                <div className="justify-between">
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
                <div>
                  <a
                      href="#cancel"
                      onClick={(ev) => {
                        ev.preventDefault();
                        deleteSchedule();
                      }}
                      className="link link-danger"
                    >
                      Delete
                    </a>
                </div>
                </div>
              </Col>
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default EditModal;
