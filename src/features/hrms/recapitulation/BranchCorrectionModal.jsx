import React, { useEffect, useState } from "react";

import { Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "../../../components/Component";

const ModalBranch = ({ modal, closeModal, onSubmit, totalBranch, isLoading }) => {
  const [newTotalBranch, setTotalBranch] = useState(totalBranch);

  const handleSubmit = () => {
    onSubmit(newTotalBranch);
  }

  useEffect(() => {
    setTotalBranch(totalBranch);
  }, [totalBranch])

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
          <h5 className="title">Branch Correction</h5>
          <div className="mt-4">
            <div className="form-group">
              <label htmlFor="" className="form-label">Total Branch</label>
              <input type="number" className="form-control" value={newTotalBranch} onChange={(e) => setTotalBranch(e.target.value)} />
            </div>
          </div>
          <Button className="mt-4" color="primary" disabled={isLoading} onClick={() => handleSubmit()}>
            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default ModalBranch;
