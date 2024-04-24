import React, { useEffect, useState } from "react";

import download from "downloadjs";
import { useForm } from "react-hook-form";
import { Badge, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { usePrainvoiceTemplateMutation } from "./prainvoiceApi";
import { useLazyInvoiceTemplateQuery } from "../../../utils/miscHrmsApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component"

const ImportModal = ({ id, modal, closeModal, formData, setFormData, onSubmit, isLoading, deductionInvoice }) => {
    const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
    const [downloadTemplatePrainvoiceApi] = usePrainvoiceTemplateMutation();
    const [allowances, setAllowances] = useState([]);
    const [insurances, setInsurances] = useState([]);

    const [getInvoiceTemplateApi] = useLazyInvoiceTemplateQuery();

    const getData = async () => {
        const { data: invoiceTemplates } = await getInvoiceTemplateApi(id);
        setInsurances(invoiceTemplates.insurance);
        setAllowances(invoiceTemplates.allowance)
    }

    const options = [
        { value: 'basic_salary', label: 'Basic Salary' },
        { value: 'ump', label: 'UMP' },
        { value: 'bul', label: 'BUL' },
        { value: 'buml', label: 'BUML' },
        { value: 'allowance', label: 'Allowance' },
        { value: 'rapel', label: 'Rapel' },
        { value: 'uangmuka', label: 'Uang Muka' },
        { value: 'insurance', label: 'Insurance' },
        { value: 'thr', label: 'THR' },
        { value: 'fee', label: 'Fee' }
    ];

    if (deductionInvoice) {
        options.push({ label: 'Potongan Ketidakhadiran', value: 'absence_deduction' });
    }

    useEffect(() => {
        if (modal) {
            getData();
        }
    }, [modal]);

    useEffect(() => {
        reset(formData);
    }, [formData]);

    const handleDownloadTemplate = async () => {
        setIsLoadingTemplate(true);

        try {
            const { data } = await downloadTemplatePrainvoiceApi(id);
            download(data, 'Update-item.xlsx');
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

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
                    <h5 className="title">Update Item</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Import type <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={options}
                                        value={formData?.type}
                                        placeholder="Select Item"
                                        {...register('type', { required: "Type field is required" })}
                                        onChange={(val) => setFormData({ ...formData, type: val })}
                                    />
                                    {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                                </div>
                            </Col>
                            {formData?.type?.value === 'allowance' && (
                                <Col md="12">
                                    <div className="form-group">
                                        <label className="form-label">Allowance <sup className="text-danger fw-italic">*</sup></label>
                                        <RSelect
                                            options={allowances.map((allowance) => ({ label: allowance.invoice_template_name, value: allowance.invoice_template_id }))}
                                            placeholder="Select Allowance"
                                            value={formData?.allowance}
                                            {...register('allowance', { required: "Allowance field is required" })}
                                            onChange={(val) => setFormData({ ...formData, allowance: val })}
                                        />
                                        {errors.allowance && <span className="text-danger fs-11px fw-italic">{errors.allowance.message}</span>}
                                    </div>
                                </Col>
                            )}
                            {formData?.type?.value === 'insurance' && (
                                <>
                                    <Col md="12">
                                        <div className="form-group">
                                            <label className="form-label">Insurance <sup className="text-danger fw-italic">*</sup></label>
                                            <RSelect
                                                options={insurances.map((insurance) => ({ label: insurance.invoice_template_name, value: insurance.invoice_template_id }))}
                                                placeholder="Select Insurance"
                                                value={formData?.insurance}
                                                {...register('insurance', { required: "Insurance field is required" })}
                                                onChange={(val) => setFormData({ ...formData, insurance: val })}
                                            />
                                            {errors.insurance && <span className="text-danger fs-11px fw-italic">{errors.insurance.message}</span>}
                                        </div>
                                        <div className="form-group">
                                            <div className="custom-control custom-checkbox">
                                                <input type="checkbox"
                                                    onChange={(event) => setFormData({ ...formData, isBpjsKes: event.target.checked })}
                                                    className="custom-control-input"
                                                    checked={formData.isBpjsKes}
                                                    id="invoice"
                                                />
                                                <label className="custom-control-label" htmlFor="invoice">
                                                    BPJS Kesehatan
                                                </label>
                                            </div>
                                        </div>
                                    </Col>
                                </>
                            )}
                            <Col md="12">
                                <div className="form-group">
                                    <div className="d-flex flex-row justify-content-between">
                                        <label className="form-label">Document <sup className="text-danger fw-italic">*</sup></label>
                                        <div>
                                            {isLoadingTemplate ? <Spinner size="sm" /> : <Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
                                                Download Template
                                            </Badge>}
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
