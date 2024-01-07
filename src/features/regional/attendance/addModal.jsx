import React, { useEffect, useState, forwardRef } from "react";
import {
  Modal,
  ModalBody,
  Form,
} from "reactstrap";
import DatePicker from "react-datepicker";
import {
  Icon,
  Col,
  Button,
  RSelect,
} from "../../../components/Component";
import { useForm } from "react-hook-form";
import moment from "moment";
import { useLazyEmployeeMiscListQuery } from "../../../utils/miscApi";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
  </div>
));

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, filterStatus }) => {
  const [employees, setEmployees] = useState([]);

  const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();

  const fetchDataEmployee = async () => {
    const { data: employees } = await getEmployeeAPI();
    setEmployees(employees);
  }

  useEffect(() => {
    if (modal) {
      fetchDataEmployee();
    } else {
      setEmployees([]);
    }
    reset(formData)
  }, [modal, formData]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();
  const [startIconDate, setStartIconDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());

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
          <h5 className="title">Add Attendance</h5>
          <div className="mt-4">
            <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <DatePicker
                    disable
                    selected={startIconDate}
                    className="form-control date-picker"
                    onChange={setStartIconDate}
                    dateFormat={'dd MMM yyyy'}
                    minDate={moment(new Date()).toDate()}
                    maxDate={moment(new Date()).add(1, 'days').toDate()}
                    customInput={<ExampleCustomInput />}
                  />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Employee</label>
                  <div className="form-control-wrap">
                    <RSelect
                      value={formData.employee}
                      placeholder="Select Employee"
                      {...register('employee', { required: "Employee field is required" })}
                      options={employees.map((employee) => ({
                        value: employee.employee_id,
                        label: `(${employee.employee_nip}) ${employee.employee_name}`
                      }))}
                      onChange={(val) => setFormData({ ...formData, employee: val })}
                    />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="4">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <RSelect
                    options={filterStatus}
                    value={{
                      value: '',
                      label: 'Select Type',
                    }}
                    onChange={(e) => setFormData({ ...formData, status: e.value })}
                  />
                  {errors.email && <span className="invalid">{errors.email.message}</span>}
                </div>
              </Col>
              <Col md="4">
                <div className="form-group">
                  <label className="form-label">Office Hours</label>
                  <input
                    type="text"
                    disabled
                    {...register('position', { required: "This field is required" })}
                    value={'08:00 - 16:00'}
                    placeholder=""
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="form-control" />
                  {errors.email && <span className="invalid">{errors.email.message}</span>}
                </div>
              </Col>
              <Col md="4">
                <div className="form-group">
                  <label className="form-label">Check-In</label>
                  <DatePicker
                    selected={startTime}
                    onChange={(date) => setStartTime(date)}
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    timeCaption="Time"
                    dateFormat="h:mm aa"
                    className="form-control date-picker"
                  />
                  {errors.email && <span className="invalid">{errors.email.message}</span>}
                </div>
              </Col>
              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit">
                      Submit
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
export default AddModal;
