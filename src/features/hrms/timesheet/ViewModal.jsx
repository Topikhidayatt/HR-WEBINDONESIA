import React, { useEffect, useState } from "react";

import moment from "moment";
import { Badge, Card, CardBody, Modal, ModalBody } from "reactstrap";

import { Button, Col, Icon, Row } from "@components/Component";
import { AttachmentPreview } from "../../../components/Component";

const ViewModal = ({ modal, closeModal, data }) => {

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
                    <h5 className="title">Timesheet Detail</h5>
                </div>
                <Row className="mt-2">
                    <Col>
                        <Card className="">
                            <CardBody className="card-inner">
                                <Row>
                                    <Col md="6">
                                        <div class="form-group">
                                            <span class="">NIP</span>
                                            <h6 className="fs-15px my-1">{data?.employee_nip}</h6>
                                        </div>
                                    </Col>
                                    <Col md="6">
                                        <div class="form-group">
                                            <span class="">Employee</span>
                                            <h6 className="fs-15px my-1">{data?.employee_name}</h6>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="mt-3">
                                    <Col md="12">
                                        <div class="form-group">
                                            <span class="">Title</span>
                                            <h6 className="fs-15px my-1">{data?.timesheet_title}</h6>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="mt-3">
                                    <Col md="12">
                                        <div class="form-group">
                                            <span class="">Description</span>
                                            <h6 className="fs-15px my-1">{data?.timesheet_description ?? '-'}</h6>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="mt-3">
                                    <Col md="6">
                                        <div class="form-group">
                                            <span class="">Start At</span>
                                            <h6 className="fs-15px my-1">{moment(data?.timesheet_start_at).format('DD MMMM YYYY HH:mm')}</h6>
                                        </div>
                                    </Col>
                                    <Col md="6">
                                        <div class="form-group">
                                            <span class="">End At</span>
                                            <h6 className="fs-15px my-1">{moment(data?.timesheet_end_at).format('DD MMMM YYYY HH:mm')}</h6>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="mt-3">
                                    <Col md="6">
                                        <div className="form-group">
                                            <span class="">Duration</span>
                                            <h6 className="fs-15px my-1">
                                                {data?.timesheet_duration ?? '0'} Minutes
                                            </h6>
                                        </div>
                                    </Col>
                                    <Col md="6">
                                        <div class="form-group d-flex align-items-start flex-column">
                                            <span class="mb-1">Status</span>
                                            <Badge color={data?.timesheet_status === 'DONE' ? 'success' : 'primary'}>
                                                {data?.timesheet_status}
                                            </Badge>
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="mt-3">
                                    <Col md="12">
                                        <div className="form-group">
                                            <span className="">Attachments</span>
                                            <div className="d-flex flex-wrap g-1 mt-1">
                                                {data?.timesheet_attachments && data?.timesheet_attachments?.length > 0 ? (
                                                    data?.timesheet_attachments?.map((attachment, index) => (
                                                        <AttachmentPreview key={index} file={attachment['timesheet_attachment_file_path']} />
                                                    ))
                                                ) : (
                                                    <span>-</span>
                                                )}
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>

                <Row className="mt-4">
                    <Col size="12">
                        <Button className="btn-block mt-2" color="light" size="md" type="submit" onClick={() => closeModal()}>
                            Back
                        </Button>
                    </Col>
                </Row>
            </ModalBody>
        </Modal >
    );
};

export default ViewModal;
