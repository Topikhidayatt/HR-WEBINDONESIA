import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalBody,
  Card,
  CardBody,
  Badge,
  Spinner,
} from "reactstrap";
import {
  Icon,
  Col,
  Row,
  Button,
} from "../../../components/Component";
import { useLazyOvertimeCommentListQuery } from "./overtimeApi";
import moment from "moment";

const ApprovalModal = ({ modal, closeModal, type, data, onSubmit, isLoading }) => {
  const [note, setNote] = useState('');
  const [comments, setComments] = useState([]);

  const [getCommentsApi] = useLazyOvertimeCommentListQuery();

  const fetchDataUser = async (id) => {
    const { data: comments } = await getCommentsApi(id);
    setComments(comments);
  };

  const handleSubmit = (type) => {
    onSubmit(note, type);
    setNote('');
  }

  useEffect(() => {
    if (modal) {
      fetchDataUser(data.overtime_request_id);
    } else {
      setNote('');
    }
  }, [modal]);

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} modalClassName="zoom" size="md">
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
          <h5 className="title">Update Overtime Request</h5>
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
                      <span class="">Date</span>
                      <h6 className="fs-15px my-1">{data.overtime_request_date}</h6>
                    </div>
                  </Col>
                  <Col md="6">
                    <div class="form-group">
                      <span class="">Hours</span>
                      <h6 className="fs-15px my-1">{data.overtime_request_hours}</h6>
                    </div>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col md="6">
                    <div class="form-group">
                      <span class="">Start</span>
                      <h6 className="fs-15px my-1">{data.overtime_request_start}</h6>
                    </div>
                  </Col>
                  <Col md="6">
                    <div class="form-group">
                      <span class="">End</span>
                      <h6 className="fs-15px my-1">{data.overtime_request_end}</h6>
                    </div>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col md="6">
                    <div class="form-group">
                      <span class="">Note</span>
                      <h6 className="fs-14px my-1">{data.overtime_request_note}</h6>
                    </div>
                  </Col>

                  <Col md="6">
                    <div class="form-group">
                      <div class="">Document</div>
                      {data.overtime_request_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/overtime-request/${data.overtime_request_file}`} target="_blank" download>
                        <Badge className="badge-dim" color="outline-secondary">Download</Badge>
                      </a> : <Badge className="badge-dim" color="outline-secondary">File not Exist</Badge>}
                    </div>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>

        {comments.length > 0 && comments.map((comment) => (<>
          <Row className="mt-2">
            <Col>
              <Card className="card-bordered card-sm" inverse color="info">
                <CardBody className="card-inner p-2">
                  <div className="d-flex justify-content-between">
                    <span class="fw-bold">{comment.user_name}</span>
                    <span>{moment(comment.overtime_feedback_created).format('HH:mm - DD MMMM YYYY')}</span>
                  </div>
                  <div className="divider my-2"></div>
                  <span>{comment.overtime_feedback_note}</span>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </>))
        }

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
            <Button className="btn-block" color="primary" size="md" type="submit" onClick={() => handleSubmit(type)}>
              {isLoading ? <Spinner color="light" size={"sm"} /> : type == 'checked' ? 'Checked' : 'Approve'}
            </Button>
            {type == 'approve' && <Button className="btn-block mt-2" color="danger" size="md" type="submit" onClick={() => handleSubmit('reject')}>
              {isLoading ? <Spinner color="light" size={"sm"} /> : 'Reject'}
            </Button>}
            <Button className="btn-block mt-2" color="light" size="md" type="submit" onClick={() => closeModal()}>
              Cancel
            </Button>
          </Col>
        </Row>
      </ModalBody>
    </Modal >
  );
};

export default ApprovalModal;
