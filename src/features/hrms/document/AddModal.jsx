import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useLazyFormTemplateListQuery } from "../formTemplate/formTemplateApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [templates, setTemplates] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [getCompanyApi] = useLazyCompanyMiscAdminQuery();
  const [getTemplateApi] = useLazyFormTemplateListQuery();

  const handleCompanyChange = (val) => {
    setFormData({ ...formData, company: val });
  }

  const getData = async () => {
    try {
      const { data: templates } = await getTemplateApi();
      const { data: companies } = await getCompanyApi();
      setTemplates(templates);
      setCompanies(companies);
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
          <h5 className="subject">Create New Document</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Subject <sup className="text-danger fw-italic">*</sup></label>
                  <input
                    type="text"
                    {...register('subject', { required: "This field is required" })}
                    value={formData.subject}
                    placeholder="Enter Subject"
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-control" />
                  {errors.subject && <span className="text-danger fs-11px fw-italic">{errors.subject.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Category <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={templates?.map((template) => ({ label: template.subject, value: template._id }))}
                    value={formData.template}
                    placeholder="Select Template Type (Optional)"
                    onChange={(val) => setFormData({ ...formData, template: val })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Receiver</label>
                  <RSelect
                    options={[
                      {value: 'company', label: 'All Company Employee'},
                      {value: 'group', label: 'All Group Employee'},
                      {value: 'branch', label: 'All Branch Employee'},
                      {value: 'employee', label: 'Selected Company Employee'}
                    ]}
                    value={formData.receiver}
                    placeholder="Select Receiver"
                    onChange={(e) => setFormData({ ...formData, receiver: e.value })}
                  />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Company <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, extras: { positions: company.positions, groups: company.groups } }))}
                    value={formData.company}
                    placeholder="Select Company"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => handleCompanyChange(val)}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              {['group','branch'].includes(formData.receiver) && (
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Group <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, extras: { positions: company.positions, groups: company.groups } }))}
                    value={formData.company}
                    placeholder="Select Company"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => handleCompanyChange(val)}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              )}
              {formData.receiver === 'branch' && (
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Branch <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, extras: { positions: company.positions, groups: company.groups } }))}
                    value={formData.company}
                    placeholder="Select Company"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => handleCompanyChange(val)}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              )}
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    {...register('description', { required: "This field is required" })}
                    value={formData.description}
                    placeholder="Description"
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.description && <span className="text-danger fs-11px fw-italic">{errors.description.message}</span>}
                </div>
              </Col>
              <Col sm="12">
                <div className="preview-block">
                  <div className="custom-control custom-checkbox">
                    <input type="checkbox"
                      onChange={(event) => setFormData({ ...formData, isStamp: event.target.checked })}
                      className="custom-control-input"
                      checked={formData.isStamp}
                      id="isStamp" />
                    <label className="custom-control-label" htmlFor="isStamp">
                      Is Stamp Materai?
                    </label>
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
export default AddModal;
