import React, { useEffect, useState } from "react";

import { Controller, useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon, RSelect } from "@components/Component";
import { useLazyCompanyMiscAdminQuery } from "@utils/miscHrmsApi";

const ValidEntriesModal = ({ modal, closeModal, onSubmit, isLoading }) => {
    const [companies, setCompanies] = useState([]);
    const [positions, setPositions] = useState([]);
    const { control, register, handleSubmit, reset, formState: { errors } } = useForm();

    const [getDataCompanyApi] = useLazyCompanyMiscAdminQuery();

    const getData = async () => {
        const { data: companies } = await getDataCompanyApi();
        setCompanies(companies);
    };

    useEffect(() => {
        if (modal) {
            getData();
        } else {
            setCompanies([]);
            setPositions([]);
        }

        reset({
            company: null,
            position: null,
        });
    }, [modal, reset]);

    const onSubmitForm = (data) => {
        onSubmit(data);
    };

    return (
        <Modal isOpen={modal} toggle={closeModal} className="modal-dialog-centered" size="md">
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
                    <h5 className="title">Mark as Valid Entries</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <span className="text-danger">*</span></label>
                                    <div className="form-wrap">
                                        <Controller
                                            name="company"
                                            control={control}
                                            rules={{ required: "Company field is required" }}
                                            render={({ field }) => (
                                                <RSelect
                                                    {...field}
                                                    options={companies?.map((item) => ({
                                                        label: item.company_name,
                                                        value: item.company_id,
                                                        positions: item.positions,
                                                    }))}
                                                    className="w-full"
                                                    placeholder="Select Company"
                                                    onChange={(value) => {
                                                        field.onChange(value);
                                                        setPositions(value.positions);
                                                    }}
                                                />
                                            )}
                                        />
                                        {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                    </div>
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Position <span className="text-danger">*</span></label>
                                    <div className="form-wrap">
                                        <Controller
                                            name="position"
                                            control={control}
                                            rules={{ required: "Position field is required" }}
                                            render={({ field }) => (
                                                <RSelect
                                                    {...field}
                                                    isDisabled={positions.length === 0}
                                                    options={positions?.map((position) => ({
                                                        label: position.position_name,
                                                        value: position.position_id,
                                                    }))}
                                                    className="w-full"
                                                    placeholder="Select Position"
                                                />
                                            )}
                                        />
                                        {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                    </div>
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Note</label>
                                    <textarea
                                        placeholder="Valid Note"
                                        className="form-control-xl form-control no-resize"
                                        {...register('note')}
                                    />
                                </div>
                            </Col>
                            <Col size="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" size="md" type="submit">
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <a
                                            href="#cancel"
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                                closeModal();
                                            }}
                                            className="link link-light"
                                        >
                                            Cancel
                                        </a>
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

export default ValidEntriesModal;
