import React, { forwardRef, useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyLeaveTypeListQuery } from "./leaveApi";
import { useLazyEmployeeMiscListQuery } from "../../../utils/miscRegionalApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);

  const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
  const [getLeaveTypeAPI] = useLazyLeaveTypeListQuery();

  const getData = async () => {
    const { data: leaves } = await getLeaveTypeAPI();
    const { data: employees } = await getEmployeeAPI();
    setEmployees(employees);
    setLeaves(leaves);
  }

  useEffect(() => {
    if (modal) {
      getData();
    } else {
      setEmployees([]);
    }

    reset(formData)
  }, [modal, formData]);


  const { reset, register, handleSubmit, formState: { errors } } = useForm();
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type;
      if (fileType.startsWith('image/') || fileType === 'application/pdf') {
        // Valid file type
        setFormData({ ...formData, file });
      }
    }
  };

  const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
    <div onClick={onClick} ref={ref}>
      <div className="form-icon form-icon-left">
        <Icon name="calendar"></Icon>
      </div>
      <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
    </div>
  ));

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
          <h5 className="title">Add Leave Request</h5>
          {(employees.length == 0 || leaves.length == 0) ? <div className="text-center py-5"><Spinner color="dark" /></div> : <div className="mt-4">
            <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Employee</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={employees.map((employee) => ({
                        value: employee.employee_id,
                        label: `(${employee.employee_nip}) ${employee.employee_name}`
                      }))}
                      placeholder="Select Employee"
                      {...register('employee', { required: "Employee field is required" })}
                      value={formData.employee}
                      onChange={(val) => setFormData({ ...formData, employee: val })}
                    />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Leave Type</label>
                  <RSelect
                    options={leaves.map((leave) => ({ value: leave.company_leave_id, label: leave.leave_master_name }))}
                    value={formData.type}
                    placeholder="Select Leave Type"
                    {...register('type', { required: "Leave Type field is required" })}
                    onChange={(val) => setFormData({ ...formData, type: val })}
                  />
                  {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <DatePicker
                    selected={formData.start}
                    {...register('start', { required: "Start Date field is required" })}
                    className="form-control date-picker"
                    onChange={(val) => setFormData({ ...formData, start: val })}
                    customInput={<ExampleCustomInput />}
                  />
                  {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <DatePicker
                    selected={formData.end}
                    {...register('end', { required: "End Date field is required" })}
                    className="form-control date-picker"
                    onChange={(val) => setFormData({ ...formData, end: val })}
                    customInput={<ExampleCustomInput />}
                  />
                  {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                    value={formData.note}
                    placeholder=""
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="form-control-xl form-control no-resize" />
                  {errors.note && <span className="invalid">{errors.note.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Document</label>
                  <div className="form-control-wrap">
                    <div className="form-file">
                      <input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={handleFileChange} />
                    </div>
                  </div>
                  {errors.phone && <span className="invalid">{errors.phone.message}</span>}
                </div>
              </Col>

              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit">
                      {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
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
          </div>}
        </div>
      </ModalBody>
    </Modal>
  );
};
export default AddModal;
