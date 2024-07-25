import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";
import { useLazyPositionMiscListQuery } from "@utils/miscRegionalApi";

const FormModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [positions, setPositions] = useState([]);
  const [gender] = useState([
    { label: 'Laki-Laki', value: 'Laki-Laki' },
    { label: 'Perempuan', value: 'Perempuan' },
    { label: 'Laki-Laki/Perempuan', value: 'Laki-Laki/Perempuan' },
  ])
  const [study] = useState([
    { label: 'SD', value: 'SD' },
    { label: 'SMP', value: 'SMP' },
    { label: 'SMA', value: 'SMA' },
    { label: 'D3', value: 'D3' },
    { label: 'S1', value: 'S1' },
    { label: 'S2', value: 'S2' },
    { label: 'S3', value: 'S3' },
  ])

  const [getPositionsApi] = useLazyPositionMiscListQuery();

  const getData = async () => {
    try {
      const { data: positions } = await getPositionsApi();
      setPositions(positions);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (modal) {
      getData();
    }
  }, [modal]);

  useEffect(() => {
    reset(formData)
  }, [formData]);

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
          <h5 className="title">Add Talent Acquisition</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Position Request <sup className="text-danger">*</sup></label>
                  <RSelect
                    options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                    value={formData.position}
                    placeholder="Select Position"
                    {...register('position', { required: "Position field is required" })}
                    onChange={(val) => setFormData({ ...formData, position: val })}
                  />
                  {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                </div>
              </Col>
              <Col md="3">
                <div className="form-group">
                  <label className="form-label">Total <sup className="text-danger">*</sup></label>
                  <input
                    type="number"
                    {...register('total', { required: "Total field is required" })}
                    value={formData.total}
                    onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                    className="form-control"
                    placeholder="Request Total"
                  />
                  {errors.total && <span className="text-danger fs-11px fw-italic">{errors.total.message}</span>}
                </div>
              </Col>
              <Col md="3">
                <div className="form-group">
                  <label className="form-label">Max Age <sup className="text-danger">*</sup></label>
                  <input
                    type="number"
                    {...register('age', { required: "Max Age field is required" })}
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="form-control"
                    placeholder="Maximum Age"
                  />
                  {errors.age && <span className="text-danger fs-11px fw-italic">{errors.age.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Gender <sup className="text-danger">*</sup></label>
                  <RSelect
                    options={gender}
                    value={formData.gender}
                    placeholder="Select Gender"
                    {...register('gender', { required: "Gender field is required" })}
                    onChange={(val) => setFormData({ ...formData, gender: val })}
                  />
                  {errors.gender && <span className="text-danger fs-11px fw-italic">{errors.gender.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Last Study <sup className="text-danger">*</sup></label>
                  <RSelect
                    options={study}
                    value={formData.study}
                    placeholder="Select Last Study"
                    {...register('study', { required: "Last Study field is required" })}
                    onChange={(val) => setFormData({ ...formData, study: val })}
                  />
                  {errors.study && <span className="text-danger fs-11px fw-italic">{errors.study.message}</span>}
                </div>
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                    value={formData.note}
                    placeholder="Your description"
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="form-control-xl form-control no-resize"
                  />
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Document</label>
                  <div className="form-control-wrap">
                    <div className="form-file">
                      <input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={handleFileChange} />
                    </div>
                  </div>
                </div>
              </Col>

              <Col size="12">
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
export default FormModal;
