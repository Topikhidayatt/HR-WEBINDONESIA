import React, { useState } from "react";
import {
  Modal,
  ModalBody,
  Card,
  CardBody,
} from "reactstrap";
import {
  Icon,
  Col,
  Row,
  Button,
} from "../../../components/Component";

const CheckedModal = ({ modal, closeModal, data, onChecked }) => {
  const [note, setNote] = useState('');

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
      <ModalBody>
        <a
          href="#cancel"
          onClick={(ev) => {
            ev.preventDefault();
            closeModal()
          }}
          className="close"
        >
          <Icon name="cross-sm"></Icon>
        </a>
        <div className="p-2">
          <h5 className="title">Update Leave Request</h5>
        </div>
        <Row className="mt-2">
          <Col>
            <Card className="card-bordered" color="light">
              <CardBody className="card-inner">
                <Row>
                  <Col md="6">
                    <div class="form-group">
                      <span class="">NIP</span>
                      <h6 className="fs-15px my-1">{data.employee_nip}</h6>
                    </div>
                  </Col>
                  <Col md="6">
                    <div class="form-group">
                      <span class="">Employee</span>
                      <h6 className="fs-15px my-1">{data.employee_name}</h6>
                    </div>
                  </Col>

                </Row>
                <Row className="mt-3">
                  <Col md="6">
                    <div class="form-group">
                      <span class="">Start Date</span>
                      <h6 className="fs-15px my-1">{data.leave_start}</h6>
                    </div>
                  </Col>
                  <Col md="6">
                    <div class="form-group">
                      <span class="">End Date</span>
                      <h6 className="fs-15px my-1">{data.leave_end}</h6>
                    </div>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col md="6">
                    <div class="form-group">

                      <span class="">Note</span>
                      <h6 className="fs-14px my-1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, reprehenderit.</h6>
                    </div>
                  </Col>
                  {data.leave_file && <Col md="6">
                    <div class="form-group">
                      <div class="">Document</div>
                      <Button className="btn-dim" outline size="sm" color="light">Download</Button>
                    </div>
                  </Col>}
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col>
            <div className="form-group ">
              <div className="form-control-wrap">
                <textarea
                  className="no-resize form-control"
                  type="textarea"
                  id="default-textarea"
                  placeholder="Feedback..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
            </div>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col size="12">
            <Button className="btn-block" color="primary" size="md" type="submit" onClick={onChecked}>
              Checked
            </Button>
            <Button className="btn-block mt-2" color="light" size="md" type="submit" onClick={() => closeModal()}>
              Cancel
            </Button>
          </Col>
        </Row>
      </ModalBody>
    </Modal>
  );
};

export default CheckedModal;
