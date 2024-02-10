import React, { useState } from "react";

import { Modal, ModalBody } from "reactstrap";

import { Button, Col, Icon } from "../../../components/Component";

const UrlModal = ({ modal, closeModal, code }) => {
  const [isCopied, setIsCopied] = useState(false);
  const url = `https://form.ugbm.co.id/${code}`;

  const copyTextToClipboard = async (text) => {
    if ('clipboard' in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand('copy', true, text);
    }
  }

  const copyUrl = async () => {
    try {
      await copyTextToClipboard(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    } catch (err) {
      console.log(err);
    }
  }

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
          <h5 className="title">Form URL</h5>
          <div className="mt-4">
              <Col md="12">
                <div className="form-group">
                  <div className="input-group">
                    <input
                      type="text"
                      readOnly
                      value={url}
                      className="form-control" />
                      <Button className="btn btn-primary" onClick={(e) => copyUrl()}>
                      {isCopied ? 'Copied!' : 'Copy'}
                      </Button>
                  </div>
                </div>
              </Col>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default UrlModal;
