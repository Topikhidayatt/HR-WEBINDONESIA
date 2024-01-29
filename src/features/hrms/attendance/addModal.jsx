import React, { forwardRef, useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner, UncontrolledAlert } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../components/Component";
import { useAttendanceCheckMutation, useLazyEmployeeMiscListQuery } from "../../../utils/miscRegionalApi";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange, disabled }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" type="text" value={value} onChange={onChange} disabled={disabled} />
  </div>
));

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEmployeeSelected, setIsEmployeeSelected] = useState(false);
  const [isDatePicked, setIsDatePicked] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [absents, setAbsents] = useState([]);
  const [officeHours, setOfficeHours] = useState('');
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false
  })

  const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
  const [attendanceDetailApi] = useAttendanceCheckMutation();

  const getData = async () => {
    const { data: employees } = await getEmployeeAPI();
    setEmployees(employees);
  }

  const handleEmployeeChange = async (value) => {
    setIsEmployeeSelected(true);
    setIsDatePicked(false);
    setValue('employee', value);
    setValue('date', '');
    setFormData({ ...formData, employee: value, date: '' });
  }

  const handleChangeDate = async (value) => {
    setIsLoading(true);

    try {
      const employeeId = formData.employee?.value;
      setValue('date', value);
      setFormData({ ...formData, date: value });
      const attendance = await attendanceDetailApi({ id: employeeId, date: moment(value).format('YYYY-MM-DD') }).unwrap();

      setTimeout(() => {
        setIsDatePicked(true);
        setOfficeHours(`${attendance.startIn} - ${attendance.startOut}`);
        setIsLoading(false);

        setAbsents(attendance.absents);

        if (attendance.empIn) setValue('checkin', attendance.empIn);
        if (attendance.empOut) setValue('checkout', attendance.empOut);
      }, 1000);
    } catch (err) {
      setAlert({
        open: true,
        message: err?.data?.message ?? err.message,
        type: 'danger',
      })

      setIsDatePicked(false);
      setIsEmployeeSelected(false);
      setValue('employee', '');
      setValue('date', '');
      setFormData({ ...formData, employee: '', date: '' });
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (alert.open) {
      setTimeout(() => {
        setAlert({
          type: '',
          message: '',
          open: false,
        })
      }, 5000);
    }
  }, [alert]);

  useEffect(() => {
    if (modal) {
      getData();
    } else {
      setEmployees([]);
      setIsDatePicked(false);
      setIsEmployeeSelected(false);
      reset(formData);
    }
  }, [modal]);

  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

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
            {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
              <Icon name="check-circle" />
              {alert.message}
            </UncontrolledAlert>}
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
                      onChange={(val) => handleEmployeeChange(val)}
                    />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <DatePicker
                    disabled={!isEmployeeSelected}
                    {...register('date', { required: "Date field is required" })}
                    selected={formData.date}
                    className="form-control date-picker"
                    onChange={handleChangeDate}
                    dateFormat={'dd MMMM yyyy'}
                    customInput={<ExampleCustomInput />}
                  />
                  {errors.name && <span className="invalid">{errors.name.message}</span>}
                </div>
              </Col>

              {isLoading ? <div className="text-center py-5"><Spinner color="dark" /></div> : (isEmployeeSelected && isDatePicked) && <>
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <div className="form-control-wrap">
                      <RSelect
                        options={[
                          { label: 'Present', value: 1 },
                          { label: 'Absent', value: 0 },
                        ]}
                        placeholder="Select Type"
                        {...register('type', { required: "Type field is required" })}
                        value={formData.type}
                        onChange={(val) => {
                          setValue('type', val);
                          setFormData({ ...formData, type: val });
                        }}
                      />
                    </div>
                    {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                  </div>
                </Col>
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label">Office Hours</label>
                    <input
                      type="text"
                      disabled
                      value={officeHours}
                      className="form-control"
                    />
                  </div>
                </Col>
                {formData.type.value == 1 ? <>
                  <Col md="6">
                    <div className="form-group">
                      <label className="form-label">Check-In</label>
                      <DatePicker
                        {...register('checkin', { required: "Checkin field is required" })}
                        selected={formData.checkin}
                        onChange={(date) => {
                          setValue('checkin', date);
                          setFormData({ ...formData, checkin: date });
                        }}
                        showTimeSelect
                        showTimeSelectOnly
                        timeIntervals={5}
                        timeCaption="Check-In Time"
                        dateFormat="h:mm a"
                        className="form-control date-picker"
                      />
                      {errors.checkin && <span className="text-danger fs-11px fw-italic">{errors.checkin.message}</span>}
                    </div>
                  </Col>
                  <Col md="6">
                    <div className="form-group">
                      <label className="form-label">Check-Out</label>
                      <DatePicker
                        {...register('checkout', { required: "Checkout field is required" })}
                        selected={formData.checkout}
                        onChange={(date) => {
                          setValue('checkout', date);
                          setFormData({ ...formData, checkout: date });
                        }}
                        showTimeSelect
                        showTimeSelectOnly
                        timeIntervals={5}
                        timeCaption="Check-Out Time"
                        dateFormat="h:mm a"
                        className="form-control date-picker"
                      />
                      {errors.checkout && <span className="text-danger fs-11px fw-italic">{errors.checkout.message}</span>}
                    </div>
                  </Col>
                </> : <>
                  <Col md="6">
                    <div className="form-group">
                      <label className="form-label">Absent Type</label>
                      <div className="form-control-wrap">
                        <RSelect
                          options={absents.map((absent) => ({ label: `(${absent.absent_code}) ${absent.absent_name}`, value: absent.absent_id }))}
                          placeholder="Select Absent Type"
                          {...register('absentType', { required: "Type field is required" })}
                          value={formData.absentType}
                          onChange={(val) => {
                            setValue('absentType', val);
                            setFormData({ ...formData, absentType: val });
                          }}
                        />
                      </div>
                      {errors.absentType && <span className="text-danger fs-11px fw-italic">{errors.absentType.message}</span>}
                    </div>
                  </Col>
                  <Col md="6">
                    <div className="form-group">
                      <label className="form-label">Absent Note</label>
                      <div className="form-control-wrap">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Absent Note"
                          {...register('absentNote', { required: "Absent Note field is required" })}
                          value={formData.absentNote}
                          onChange={(e) => {
                            setValue('absentNote', e.target.value);
                            setFormData({ ...formData, absentNote: e.target.value });
                          }}
                        />
                      </div>
                      {errors.absentNote && <span className="text-danger fs-11px fw-italic">{errors.absentNote.message}</span>}
                    </div>
                  </Col>
                </>}
                <Col size="12">
                  <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                    <li>
                      <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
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
              </>}
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default AddModal;
