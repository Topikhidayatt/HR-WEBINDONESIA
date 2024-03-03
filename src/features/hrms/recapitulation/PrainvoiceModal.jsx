import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../components/Component";
import { useLazyCompanyMiscAdminQuery, useLazyPrivilegeQuery } from "../../../utils/miscHrmsApi";

const PrainvoiceModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  // const [privileges, setPrivileges] = useState([]);
  // const [companies, setCompanies] = useState([]);
  // const [branches, setBranches] = useState([]);
  // const [groups, setGroups] = useState([]);

  // const [getPrivilegeApi] = useLazyPrivilegeQuery();
  // const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

  // const fetchDataEmployee = async () => {
  //   const { data: privileges } = await getPrivilegeApi({ type: formData?.type });
  //   setPrivileges(privileges);
  // }

  // const fetchDataCompany = async () => {
  //   const { data: companies } = await getCompanyApi();
  //   setCompanies(companies);
  // }

  // const handleCompanyChange = (val) => {
  //   setValue('company', val);
  //   setValue('group', '');
  //   setValue('branch', '');
  //   setGroups(val.extras);
  //   setFormData({ ...formData, company: val, group: '' })
  // }

  // const handleGroupChange = (val) => {
  //   setValue('group', val);
  //   setValue('branch', '');
  //   setBranches(val.extras);
  //   setFormData({ ...formData, group: val, branch: '' })
  // }

  // const handleBranchChange = (val) => {
  //   setValue('branch', val);
  //   setFormData({ ...formData, branch: val });
  // }

  // useEffect(() => {
  //   if (modal) {
  //     fetchDataEmployee();

  //     if (formData?.type != 'admin') {
  //       fetchDataCompany();
  //     }
  //   } else {
  //     setGroups([]);
  //     setBranches([]);
  //   }
  // }, [modal]);


  // useEffect(() => {
  //   reset(formData)
  // }, [formData]);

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
          <h5 className="title">Create Pra-Invoice</h5>
          <div className="mt-4">
            <div className="form-group">
              <label htmlFor="" className="form-label">Company</label>
              <input disabled className="form-control disabled" value={formData?.header.company_name} />
            </div>
            <div className="form-group">
              <label htmlFor="" className="form-label">Group</label>
              <RSelect
              
              />
            </div>
            <div className="row form-group">
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Periode</label>
                <input disabled className="form-control disabled" value={`${formData?.header.recap_company_month}-${formData?.header.recap_company_year}`} />
              </div>
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Attendance</label>
                <input disabled className="form-control disabled" value={`${formData?.header.recap_company_att_start} - ${formData?.header.recap_company_att_end}`} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="" className="form-label">Total Branch</label>
              <input disabled className="form-control disabled" value={formData?.header.recap_company_total_branch} />
            </div>
          </div>
          <Button className="mt-4" color="primary">Create Pra-Invoice</Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default PrainvoiceModal;
