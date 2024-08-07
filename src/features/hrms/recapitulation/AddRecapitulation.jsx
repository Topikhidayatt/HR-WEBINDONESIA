import React, { useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { generateRecapAddOptions } from "@components/utils/Utils";
import { Button, Col, Icon, RSelect } from "@components/Component";

import { useLazyRecapitulationCheckPeriodeQuery } from "./recapitulationApi";

const AddRecapitulation = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, companies }) => {
    const [branches, setBranches] = useState([]);
    const [isAlready, setIsAlready] = useState(false);
    const [checkPayrollPeriodeApi, { isFetching }] = useLazyRecapitulationCheckPeriodeQuery();


    const getDataPayrollPeriode = async () => {
        try {
            const data = await checkPayrollPeriodeApi({ periode: `${formData.periode.value}-01`, company: formData.company.value }).unwrap();
            setFormData({ ...formData, start: new Date(data.recap_company_att_start), end: new Date(data.recap_company_att_end) });
            setIsAlready(true);
        } catch (error) {
            setIsAlready(false);
            setFormData({ ...formData, start: new Date(), end: new Date() })
        }
    }

    useEffect(() => {
        reset(formData)
    }, [formData]);

    useEffect(() => {
        if (formData?.periode?.value != undefined) {
            getDataPayrollPeriode();
        }
    }, [formData.periode, formData.company])

    const handleCompanyChanges = (value) => {
        setFormData({ ...formData, company: value, periode: null, branches: null });
        const addOn = [{ branch_name: 'All Branches', branch_id: 'all' }, ...JSON.parse(JSON.stringify(value.branches))];
        setBranches(addOn);
    }

    const handleBranchChanges = (value) => {
        let result = value;

        if (value.some((item) => item.value == 'all')) {
            setFormData({ ...formData, branches: [{ label: 'All Branches', value: 'all' }] });
        } else {
            setFormData({ ...formData, branches: result });
        }
    }

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
                    <h5 className="title">Add Recapitulation</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <span className="text-danger">*</span></label>
                                    <RSelect
                                        options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
                                        value={formData.company}
                                        {...register('company', { required: "Company field is required" })}
                                        onChange={handleCompanyChanges}
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Periode <span className="text-danger">*</span></label>
                                    <RSelect
                                        isDisabled={formData?.company == null}
                                        options={generateRecapAddOptions()}
                                        value={formData.periode}
                                        {...register('periode', { required: "Periode field is required" })}
                                        onChange={(val) => setFormData({ ...formData, periode: val })}
                                    />
                                    {errors.periode && <span className="text-danger fs-11px fw-italic">{errors.periode.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Branches <span className="text-danger">*</span></label>
                                    <RSelect
                                        isMulti
                                        isDisabled={formData?.company == null}
                                        options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                                        value={formData.branches}
                                        {...register('branches', { required: "Branch field is required" })}
                                        onChange={handleBranchChanges}
                                    />
                                    {errors.branches && <span className="text-danger fs-11px fw-italic">{errors.branches.message}</span>}
                                </div>
                            </Col>

                            {isFetching ? (
                                <>
                                    <div className="text-center py-3">
                                        <Spinner color="dark" />
                                    </div>
                                </>
                            ) : formData?.periode != null && (
                                <>
                                    <Col md="6">
                                        <div className="form-group">
                                            <label className="form-label">Attendace Start <span className="text-danger">*</span></label>
                                            <DatePicker
                                                disabled={isAlready}
                                                selected={formData.start}
                                                {...register('start', { required: "Attendance Start field is required" })}
                                                onChange={(val) => setFormData({ ...formData, start: val })}
                                                className="form-control date-picker"
                                                dateFormat={"dd MMMM Y"}
                                            />
                                            {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                                        </div>
                                    </Col>
                                    <Col md="6">
                                        <div className="form-group">
                                            <label className="form-label">Attendace End <span className="text-danger">*</span></label>
                                            <DatePicker
                                                disabled={isAlready}
                                                selected={formData.end}
                                                {...register('end', { required: "Attendance End field is required" })}
                                                onChange={(val) => setFormData({ ...formData, end: val })}
                                                className="form-control date-picker"
                                                dateFormat={"dd MMMM Y"}
                                            />
                                            {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                                        </div>
                                    </Col>
                                    <Col size="12">
                                        <div className="preview-block">
                                            <div className="custom-control custom-checkbox">
                                                <input
                                                    type="checkbox"
                                                    onChange={({ target: { checked } }) =>
                                                        setFormData({
                                                            ...formData,
                                                            generate: checked,
                                                            approve: formData.approve && checked
                                                        })
                                                    }
                                                    className="custom-control-input"
                                                    id="generate"
                                                />
                                                <label className="custom-control-label" htmlFor="generate">
                                                    Auto Generate
                                                </label>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col size="12">
                                        <div className="preview-block">
                                            <div className="custom-control custom-checkbox">
                                                <input
                                                    type="checkbox"
                                                    disabled={!formData.generate}
                                                    checked={formData.approve}
                                                    onChange={(event) => setFormData({ ...formData, approve: event.target.checked })}
                                                    className="custom-control-input"
                                                    id="approve"
                                                />
                                                <label className="custom-control-label" htmlFor="approve">
                                                    Auto Approve
                                                </label>
                                            </div>
                                        </div>
                                    </Col>
                                </>
                            )}

                            <Col size="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <Button
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                                closeModal();
                                            }}
                                            className="link link-light"
                                        >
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
export default AddRecapitulation;
