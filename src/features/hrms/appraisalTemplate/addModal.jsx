import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [positions, setPositions] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [groups, setGroups] = useState([]);

  const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

  useEffect(() => {
    if (modal) {
      getData();
    }
  }, [modal]);

  useEffect(() => {
    reset(formData)
  }, [formData]);

  const handleCompanyChange = (val) => {
    const groupCompany = [{ company_group_name: 'All Groups', company_group_id: '0' }, ...val.extras.groups];
    const positionCompany = [{ position_name: 'All Positions', position_id: '0', }, ...val.extras.positions];

    setPositions(positionCompany)
    setGroups(groupCompany);
    setFormData({ ...formData, company: val, group: '', branch: '' })
  }

  const getData = async () => {
    try {
      const { data: companies } = await getCompanyApi();
      setCompanies(companies);
    } catch (error) {
      console.log(error);
    }
  }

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
          <h5 className="title">Add Appraisal Template</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Title <sup className="text-danger">*</sup></label>
                  <input
                    type="text"
                    {...register('title', { required: "Title field is required" })}
                    value={formData.title}
                    placeholder="Enter Title"
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="form-control" />
                  {errors.title && <span className="invalid">{errors.title.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Total Assesment <span className="text-danger">*</span></label>
                  <input
                    type="number"
                    {...register('assessment', { required: "Assesment field is required" })}
                    value={formData.assessment}
                    placeholder="Enter Total Assessment"
                    onChange={(e) => setFormData({ ...formData, assessment: e.target.value })}
                    className="form-control"
                  />
                  {errors.assessment && <span className="invalid">{errors.assessment.message}</span>}
                </div>
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    {...register('description', { required: "This field is required" })}
                    value={formData.description}
                    placeholder="Your description"
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.description && <span className="invalid">{errors.description.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Company <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={companies?.map((company) => ({
                      label: company.company_name, value: company.company_id, extras: {
                        groups: company.groups,
                        positions: company.positions
                      }
                    }))}
                    value={formData.company}
                    placeholder="Select Company"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => handleCompanyChange(val)}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Group <sup className="text-danger">*</sup></label>
                  <RSelect
                    placeholder="Select Group"
                    isDisabled={groups.length == 0}
                    options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id }))}
                    {...register('group', { required: "Group field is required" })}
                    value={formData.group}
                    onChange={(val) => setFormData({ ...formData, group: val })}
                  />
                  {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Position <sup className="text-danger">*</sup></label>
                  <RSelect
                    placeholder="Select Position"
                    isDisabled={positions.length == 0}
                    options={positions.map((position) => ({ label: position.position_name, value: position.position_id }))}
                    {...register('position', { required: "Position field is required" })}
                    value={formData.position}
                    onChange={(val) => setFormData({ ...formData, position: val })}
                  />
                  {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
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
export default AddModal;
