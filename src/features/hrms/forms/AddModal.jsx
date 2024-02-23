import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import DatePicker from "react-datepicker";
import { useLazyFormTagListQuery } from "./formsApi";
import { useLazyCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useLazyFormTemplateListQuery } from "../formTemplate/formTemplateApi";
import { Button, Col, Icon, RCreatableSelect, RSelect } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [tags, setTags] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const [getTagApi] = useLazyFormTagListQuery();
  const [getCompanyApi] = useLazyCompanyMiscListQuery();
  const [getTemplateApi] = useLazyFormTemplateListQuery();

  const handleCreateTag = (value) => {
    let newTags = { title: value, _id: 'new' };
    setTags([...tags, newTags]);
    setValue('tags', [...(getValues('tags') ?? []), { label: value, value: 'new' }]);
    setFormData({ ...formData, tags: getValues('tags') });
  }

  const getData = async () => {
    try {
      const { data: tags } = await getTagApi();
      const { data: templates } = await getTemplateApi();
      const { data: companies } = await getCompanyApi();
      setTags(tags);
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
          <h5 className="title">Create New Form</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    {...register('title', { required: "This field is required" })}
                    value={formData.title}
                    placeholder="Enter Title"
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="form-control" />
                  {errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <RSelect
                    options={[
                      { label: 'Job Vacancies', value: 'Job Vacancies' },
                    ]}
                    value={formData.type}
                    placeholder="Select Form Type"
                    {...register('type', { required: "Type field is required" })}
                    onChange={(val) => setFormData({ ...formData, type: val })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Template</label>
                  <RSelect
                    options={templates?.map((template) => ({ label: template.title, value: template._id }))}
                    value={formData.template}
                    placeholder="Select Template Type (Optional)"
                    onChange={(val) => setFormData({ ...formData, template: val })}
                  />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Position</label>
                  <RSelect
                    options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
                    value={formData.company}
                    placeholder="Select Position"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => setFormData({ ...formData, company: val })}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <RSelect
                    options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
                    value={formData.company}
                    placeholder="Select Company"
                    {...register('company', { required: "Company field is required" })}
                    onChange={(val) => setFormData({ ...formData, company: val })}
                  />
                  {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Branch</label>
                  <RCreatableSelect
                    isMulti
                    onCreateOption={handleCreateTag}
                    options={tags?.map((tag) => ({ label: tag.title, value: tag._id }))}
                    value={formData.tags}
                    placeholder="Select Branch (Default All Branch)"
                    onChange={(val) => {
                      setValue('tags', val);
                      setFormData({ ...formData, tags: val });
                    }}
                  />
                  {errors.tags && <span className="text-danger fs-11px fw-italic">{errors.tags.message}</span>}
                </div>
              </Col>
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
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Target</label>
                  <input
                    type="number"
                    {...register('target', { required: "This field is required" })}
                    value={formData.target}
                    placeholder="Target Entries"
                    onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                    className="form-control" />
                  {errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Tags</label>
                  <RCreatableSelect
                    isMulti
                    onCreateOption={handleCreateTag}
                    options={tags?.map((tag) => ({ label: tag.title, value: tag._id }))}
                    value={formData.tags}
                    placeholder="Select Tags (Optional)"
                    onChange={(val) => {
                      setValue('tags', val);
                      setFormData({ ...formData, tags: val });
                    }}
                  />
                  {errors.tags && <span className="text-danger fs-11px fw-italic">{errors.tags.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Active From</label>
                  <DatePicker
                      selected={startDate}
                      onChange={setStartDate}
                      className="form-control date-picker"
                  />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Active Until</label>
                  <DatePicker
                      selected={endDate}
                      onChange={setEndDate}
                      className="form-control date-picker"
                  />
                </div>
              </Col>
              <Col sm="12">
                <div className="preview-block">
                  <div className="custom-control custom-checkbox">
                    <input type="checkbox"
                      onChange={(event) => {
                        setValue('validate', event.target.checked);
                        setFormData({ ...formData, validate: event.target.checked });
                      }}
                      className="custom-control-input"
                      checked={formData.validate}
                      id="customCheck1"
                    />
                    <label className="custom-control-label" htmlFor="customCheck1">
                      Check Email/Phone/No. KTP before view Form?
                    </label>
                  </div>
                </div>
              </Col>
              <Col size="12">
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
              </Col>
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default AddModal;
