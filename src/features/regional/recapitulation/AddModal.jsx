import React, { useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";

import { useLazyRecapitulationCheckPeriodeQuery } from "./recapitulationApi";
import { generateRecapAddOptions } from "../../../components/utils/Utils";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
  const [isAlready, setIsAlready] = useState(false);
  const [checkPayrollPeriodeApi, { isFetching }] = useLazyRecapitulationCheckPeriodeQuery();


  const getDataPayrollPeriode = async () => {
    try {
      const data = await checkPayrollPeriodeApi(`${formData.periode.value}-01`).unwrap();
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
  }, [formData.periode])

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
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Periode <span className="text-danger">*</span></label>
                  <RSelect
                    options={generateRecapAddOptions()}
                    value={formData.periode}
                    {...register('periode', { required: "Periode field is required" })}
                    onChange={(val) => setFormData({ ...formData, periode: val })}
                  />
                  {errors.periode && <span className="text-danger fs-11px fw-italic">{errors.periode.message}</span>}
                </div>
              </Col>

              {isFetching ? (
                <>
                  <div className="text-center py-3">
                    <Spinner color="dark" />
                  </div>
                </>
              ) : formData?.periode?.value != undefined && (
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
                        dateFormat={"dd MMMM y"}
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
                        dateFormat={"dd MMMM y"}
                      />
                      {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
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
export default AddModal;
