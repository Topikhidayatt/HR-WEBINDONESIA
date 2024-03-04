import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../components/Component";
import { useLazyCompanyMiscAdminQuery, useLazyPrivilegeQuery } from "../../../utils/miscHrmsApi";

const ModalBranch = ({ modal, closeModal, onSubmit, totalBranch, isLoading: isLoadingData }) => {
  const [newTotalBranch, setTotalBranch] = useState(totalBranch);
  const handleSubmit = () => {
    onSubmit(newTotalBranch);
  }

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="sm">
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
          <h5 className="title">Total Branch</h5>
          <div className="mt-4">
            <div className="form-group">
              <label htmlFor="" className="form-label">Total Branch</label>
              <input type="number" className="form-control" value={newTotalBranch} onChange={(e) => setTotalBranch(e.target.value)} />
            </div>
          </div>
          <Button className="mt-4" color="primary" onClick={() => handleSubmit()}>Update</Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default ModalBranch;
