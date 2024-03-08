import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useLazyFormTemplateListQuery } from "../formTemplate/formTemplateApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component";

const VariableModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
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
          <h5 className="subject">Document Variable</h5>
          <div className="mt-4">
            <Form onSubmit={handleSubmit(onSubmit)}>
              <div className="row mb-2">
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Variable Data</label>
                  <input
                    type="text"
                    readOnly
                    value="document_number"
                    className="form-control" />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Custom Variable</label>
                  <input
                    type="text"
                    {...register('subject', { required: "This field is required" })}
                    value="nomor_surat"
                    placeholder="Enter Subject"
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-control" />
                  {errors.subject && <span className="text-danger fs-11px fw-italic">{errors.subject.message}</span>}
                </div>
              </Col>
              </div>
              <div className="row mb-2">
              <Col md="6">
                <div className="form-group">
                  <input
                    type="text"
                    readOnly
                    value="employee_name"
                    className="form-control" />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <input
                    type="text"
                    {...register('name', { required: "This field is required" })}
                    value="nama_pegawai"
                    placeholder="Enter Subject"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-control" />
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              </div>
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default VariableModal;
