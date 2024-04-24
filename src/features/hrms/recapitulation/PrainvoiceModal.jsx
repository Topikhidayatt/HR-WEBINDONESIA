import React, { useEffect, useState } from "react";

import moment from "moment";
import { Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon, RSelect } from "../../../components/Component";

const PrainvoiceModal = ({ modal, closeModal, onSubmit, formData, isLoading: isLoadingData, groups }) => {
  const [selectedGroup, setSelectedGroup] = useState({});

  const handleSubmit = () => {
    onSubmit(selectedGroup);
  }

  useEffect(() => {
    if (groups) {
      setSelectedGroup(groups != undefined  ? { label: groups[0]?.company_group_name, value: groups[0]?.company_group_id } : '');
    }
  }, [groups])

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
              <input disabled className="form-control disabled" value={formData?.company_name} />
            </div>
            <div className="form-group">
              <label htmlFor="" className="form-label">Group</label>
              <RSelect
                value={selectedGroup}
                options={groups?.map((employee) => ({
                  value: employee.company_group_id,
                  label: employee.company_group_name
                }))}
                onChange={(val) => setSelectedGroup(val)}
              />
            </div>
            <div className="row form-group">
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Periode</label>
                <input disabled className="form-control disabled" value={moment(`${formData?.recap_company_month}-${formData?.recap_company_year}`, 'MM-YYYY').format('MMMM YYYY')} />
              </div>
              <div className="col-md-6">
                <label htmlFor="" className="form-label">Total Branch</label>
                <input disabled className="form-control disabled" value={formData?.recap_company_total_branch} />
              </div>
            </div>
            <div className="col-12">
              <label htmlFor="" className="form-label">Attendance</label>
              <input disabled className="form-control disabled" value={`${moment(formData?.recap_company_att_start, 'YYYY-MM-DD').format('DD MMMM YYYY')} - ${moment(formData?.recap_company_att_end, 'YYYY-MM-DD').format('DD MMMM YYYY')}`} />
            </div>

          </div>
          <Button className="mt-4" color="primary" size="md" type="submit" disabled={isLoadingData} onClick={() => handleSubmit()}>
            {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Create Prainvoice"}
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default PrainvoiceModal;
