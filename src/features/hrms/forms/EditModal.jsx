import React, { useEffect, useState } from "react";

import _ from 'lodash';
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RCreatableSelect, RSelect } from "../../../components/Component";
import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useLazyFormTemplateListQuery } from "../formTemplate/formTemplateApi";
import { useLazyFormTagListQuery } from "./formsApi";

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [tags, setTags] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [positions, setPositions] = useState([]);

  const [getTagApi] = useLazyFormTagListQuery();
  const [getCompanyApi] = useLazyCompanyMiscAdminQuery();
  const [getTemplateApi] = useLazyFormTemplateListQuery();

  const handleCreateTag = (value) => {
    let newTags = { title: value, _id: 'new' };
    setTags([...tags, newTags]);
    setValue('tags', [...(getValues('tags') ?? []), { label: value, value: 'new' }]);
    setFormData({ ...formData, tags: getValues('tags') });
  }

  const handleCompanyChange = (val) => {
    const filteredBranches = val.extras.groups.flatMap(group => group.branches.map(branch => branch));
    const positions = val.extras.positions;

    setPositions(positions);
    setBranches(filteredBranches);
    setFormData({ ...formData, company: val, positions: '' });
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
    if (formData.company != '' && !isNaN(parseInt(formData.company))) {
      const filteredCompany = companies.find((company) => company.company_id == formData.company);

      if (filteredCompany) {
        const companyValue = { label: filteredCompany.company_name, value: filteredCompany.company_id, extras: { positions: filteredCompany.positions, groups: filteredCompany.groups } };
        handleCompanyChange(companyValue);

        if (formData.position != '' && !isNaN(formData.position)) {
          const filteredPosition = filteredCompany?.positions?.find((position) => position.position_id == formData.position);

          setFormData({ ...formData, position: { label: filteredPosition.position_name, value: filteredPosition.position_id } });
        }

        if (formData.branch != '' && formData.branch.some((value) => _.isInteger(value))) {
          const filteredBranches = filteredCompany.groups.flatMap(group => group.branches.map(branch => branch));
          const filteredBranch = filteredBranches?.filter((branch) => formData.branch.includes(branch.branch_id))?.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }));

          setFormData({ ...formData, branch: filteredBranch });
        }
      }
    }
  }, [companies, positions, branches, formData]);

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
          <h5 className="title">Edit Form</h5>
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
                  <label className="form-label">Company</label>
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
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Position <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    isDisabled={positions.length == 0}
                    options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                    value={formData.position}
                    placeholder="Select Position"
                    {...register('position', { required: "position field is required" })}
                    onChange={(val) => setFormData({ ...formData, position: val })}
                  />
                  {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Branch <sup className="text-danger fw-italic">*</sup></label>
                  <RSelect
                    isMulti
                    isDisabled={branches.length == 0}
                    options={branches?.map((tag) => ({ label: tag.branch_name, value: tag.branch_id }))}
                    placeholder="Select Branch (Default All Branch)"
                    {...register('branch', { required: "Branch field is required" })}
                    value={formData?.branch?.filter((branch) => branch.label != undefined) ?? []}
                    onChange={(val) => setFormData({ ...formData, branch: val })}
                  />
                  {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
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
                    className="form-control-xl form-control no-resize"
                  />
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
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Active Until <sup className="text-danger fw-italic">*</sup></label>
                  <DatePicker
                    placeholderText="Active Until"
                    {...register('activeUntil', { required: "This field is required" })}
                    selected={formData.activeUntil}
                    onChange={(val) => setFormData({ ...formData, activeUntil: val })}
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
                      checked={getValues('validate')}
                      id="customCheck1"
                    />
                    <label className="custom-control-label" htmlFor="customCheck1">
                      Validate?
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
export default EditModal;
