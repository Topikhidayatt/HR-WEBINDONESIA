import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../components/Component";
import { useLazyCompanyMiscAdminQuery, useLazyPrivilegeQuery } from "../../../utils/miscHrmsApi";

const ModalUpdate = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {


  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
      {console.log(formData)}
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
          <h5 className="title">Pra-Invoice Item</h5>
          {/* <div className="mt-4">
            <div className="form-group">
              <label htmlFor="" className="form-label">Company</label>
              <input disabled className="form-control disabled" value={formData.header.company_name} />
            </div>
            <div className="row form-group">
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Periode</label>
                <input disabled className="form-control disabled" value={`${formData.header.recap_company_month}-${formData.header.recap_company_year}`} />
              </div>
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Attendance</label>
                <input disabled className="form-control disabled" value={`${formData.header.recap_company_att_start} - ${formData.header.recap_company_att_end}`} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="" className="form-label">Total Branch</label>
              <input disabled className="form-control disabled" value={formData.header.recap_company_total_branch} />
            </div>
          </div> */}
          <Button className="mt-4" color="primary">Update</Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default ModalUpdate;
