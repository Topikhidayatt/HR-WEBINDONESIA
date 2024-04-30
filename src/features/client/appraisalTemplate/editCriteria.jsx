import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, Row } from "@components/Component";

const EditCriteria = ({ modal, editCriteria, closeModal, onSubmit, isLoading }) => {

  const [formData, setFormData] = useState({name: ''});

  useEffect(() => {
    reset(formData)
    setFormData(editCriteria)
  }, [formData, editCriteria]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
          <h5 className="title">Edit Criteria & Assessments</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Criteria Name <sup className="text-danger">*</sup></label>
                  <input
                    type="text"
                    {...register('name', { required: "Name field is required" })}
                    value={formData?.name}
                    placeholder="Enter Name"
                    onChange={(e) => setFormData({...formData, name: e.target.value })}
                    className="form-control" />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="12" className="mt-3">
                <h6>Assessments</h6>
                <div className="form-group bg-light p-2 rounded">
                  {
                    formData?.assessments?.map((assess, aid) => (
                      <div className="d-flex g-1" key={aid}>
                        <div className="">
                          <Button className="btn-primary px-1 py-1" onClick={() => console.log()}><Icon name="plus" /></Button>
                        </div>
                        <div className="">
                          <Button className="btn-danger px-1 py-1" onClick={() => console.log()}><Icon name="minus" /></Button>
                        </div>
                        <div className="flex-grow-1">
                          <input
                            type="text"
                            {...register('description', { required: "Description field is required" })}
                            value={assess.description}
                            placeholder="Description"
                            onChange={(e) => setFormData({...assess, description: e.target.value })}
                            className="form-control" />
                          {errors.description && <span className="invalid">{errors.description.message}</span>}
                        </div>
                        <div className="col-2">
                          <input
                            type="number"
                            {...register('score', { required: "Score field is required" })}
                            value={assess.score}
                            placeholder="Score"
                            onChange={(e) => setFormData({...assess, score: e.target.value })}
                            className="form-control" />
                          {errors.score && <span className="invalid">{errors.score.message}</span>}
                        </div>
                      </div>
                    ))
                  }
                </div>
              </Col>
              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit" disabled={isLoading}>
                      {isLoading ? <Spinner color="light" size={"sm"} /> : "Add"}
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
export default EditCriteria;
