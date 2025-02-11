import { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../components/Component";

const ModalReactivate = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
    useEffect(() => {
        reset(formData);
    }, [formData]);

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
                    <h5 className="title">Reactivate Employee</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">End Contract Date <sup className="text-danger fw-italic">*</sup></label>
                                    <DatePicker
                                        placeholderText="Non-Active Date"
                                        {...register('date', { required: "Non-Active Date field is required" })}
                                        selected={formData.date}
                                        onChange={(val) => setFormData({ ...formData, date: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM y"
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dropdownMode="select"
                                    />
                                    {errors.date && <span className="text-danger fs-11px fw-italic">{errors.date.message}</span>}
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

export default ModalReactivate;