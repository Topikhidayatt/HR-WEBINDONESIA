import React, { useEffect, useState } from "react";

import download from "downloadjs";
import { useForm } from "react-hook-form";
import { Badge, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../components/Component"
import { useLazyScheduleImportTemplateQuery } from "./scheduleApi";

const ImportModal = ({ modal, closeModal, formData, setFormData, onSubmit, isLoading, month, year }) => {
    const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
    const [downloadTemplateImportScheduleApi] = useLazyScheduleImportTemplateQuery()

    useEffect(() => {
        reset(formData);
    }, [formData]);

    const handleDownloadTemplate = async () => {
        setIsLoadingTemplate(true);

        try {
            const { data } = await downloadTemplateImportScheduleApi({
                month,
                year,
            });
            download(data, 'Update-schedule.xlsx');
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoadingTemplate(false);
        }
    }

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const fileType = file.type;
            // Add '.xlsx' to the accepted file types
            if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
                setFormData({ ...formData, file: file });
            } else {
                console.log('Invalid file type. Please select an image, PDF, or Excel file.');
            }
        }
    };

    const { reset, handleSubmit, formState: { errors } } = useForm();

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
                    <h5 className="title">Import Schedule</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <div className="d-flex flex-row justify-content-between">
                                        <label className="form-label">File <sup className="text-danger fw-italic">*</sup></label>
                                        <div>
                                            {isLoadingTemplate ? (
                                                <Spinner size="sm" />
                                            ) : (
                                                <Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
                                                    Download Template
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                    <div className="form-control-wrap">
                                        <div className="form-file">
                                            <input
                                                type="file"
                                                accept=".xlsx"
                                                name="file"
                                                className="btn btn-outline-light w-100"
                                                required
                                                onChange={(e) => handleFileChange(e)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Col>
                            <Col size="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <Button type="button" onClick={() => closeModal()} className="link link-light" >
                                            Cancel
                                        </Button>
                                    </li>
                                </ul>
                            </Col>
                        </Form>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );
};


export default ImportModal;
