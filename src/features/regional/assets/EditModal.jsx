import React, { forwardRef, useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyEmployeeMiscListQuery } from "../../../utils/miscRegionalApi";
import { useLazyAssetCategoryListQuery, useLazyAssetLocationListQuery } from "./assetApi";
import { Button, Col, Icon, RCreatableSelect, RSelect } from "../../../components/Component";
import moment from "moment";

const CustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
  </div>
));

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  const [employees, setEmployees] = useState([]);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);

  const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
  const [getLocationAPI] = useLazyAssetLocationListQuery();
  const [getCategoryAPI] = useLazyAssetCategoryListQuery();

  const getData = async () => {
    const { data: locations } = await getLocationAPI();
    const { data: categories } = await getCategoryAPI();
    const { data: employees } = await getEmployeeAPI();
    setEmployees(employees);
    setLocations(locations);
    setCategories(categories);
  }

  const handleCreateLocations = (value) => {
    let newLocation = { asset_location_name: value, asset_location_id: 'new' };
    setLocations([...locations, newLocation]);
    setValue('location', { label: value, value: value });
    setFormData({ ...formData, location: { label: value, value: value } });
  }

  const handleCreateCategory = (value) => {
    let newLocation = { asset_category_name: value, asset_category_id: 'new' };
    setCategories([...categories, newLocation]);
    setValue('category', { label: value, value: value });
    setFormData({ ...formData, category: { label: value, value: value } });
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type;
      if (fileType.startsWith('image/') || fileType === 'application/pdf') {
        // Valid file type
        setValue('file', file);
        setFormData({ ...formData, file });
      }
    }
  };

  useEffect(() => {
    if (modal) {
      getData();
    } else {
      setEmployees([]);
    }

  }, [modal]);

  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      name: formData.asset_name,
      number: formData.asset_code,
      brand: formData.asset_brand,
      category: { label: formData.asset_category_name, value: formData.asset_category_id },
      location: { label: formData.asset_location_name, value: formData.asset_location_id },
      employee: { label: `(${formData.employee_nip}) ${formData.employee_name}`, value: formData.employee_id },
      purchaseDate: moment(formData.asset_created).toDate(),
      file: null,
      note: formData.asset_note
    }
  });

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
          <h5 className="title">Add Asset</h5>
          <div className="mt-4">
            <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    {...register('name', { required: "Asset Name field is required" })}
                    value={formData.name}
                    placeholder="Asset Name"
                    onChange={(e) => {
                      setValue('name', e.target.value);
                      setFormData({ ...formData, name: e.target.value })
                    }}
                    className="form-control" />
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Asset Number</label>
                  <input
                    type="text"
                    {...register('number', { required: "Asset Number field is required" })}
                    value={formData.number}
                    placeholder="Asset Number"
                    onChange={(e) => {
                      setValue('number', e.target.value);
                      setFormData({ ...formData, number: e.target.value });
                    }}
                    className="form-control" />
                  {errors.number && <span className="text-danger fs-11px fw-italic">{errors.number.message}</span>}
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <RCreatableSelect
                    onCreateOption={handleCreateCategory}
                    options={categories?.map((category) => ({ label: category.asset_category_name, value: category.asset_category_id }))}
                    {...register('category', { required: "Category field is required" })}
                    value={formData.category}
                    placeholder="Select Category"
                    onChange={(val) => {
                      setValue('category', val);
                      setFormData({ ...formData, category: val });
                    }}
                  />
                  {errors.category && <span className="text-danger fs-11px fw-italic">{errors.category.message}</span>}
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Brand</label>
                  <input
                    type="text"
                    {...register('brand', { required: "Brand field is required" })}
                    value={formData.brand}
                    placeholder="Brand"
                    onChange={(e) => {
                      setValue('brand', e.target.value);
                      setFormData({ ...formData, brand: e.target.value });
                    }}
                    className="form-control" />
                  {errors.brand && <span className="text-danger fs-11px fw-italic">{errors.brand.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <RCreatableSelect
                    onCreateOption={handleCreateLocations}
                    options={locations?.map((location) => ({ label: location.asset_location_name, value: location.asset_location_id }))}
                    {...register('location', { required: "Location field is required" })}
                    value={formData.location}
                    placeholder="Select Location"
                    onChange={(val) => {
                      setValue('location', val);
                      setFormData({ ...formData, location: val });
                    }}
                  />
                  {errors.location && <span className="text-danger fs-11px fw-italic">{errors.location.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Used By</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={employees.map((employee) => ({
                        value: employee.employee_id,
                        label: `(${employee.employee_nip}) ${employee.employee_name}`
                      }))}
                      placeholder="Select Employee"
                      {...register('employee', { required: "Used By field is required" })}
                      value={formData.employee}
                      onChange={(val) => {
                        setValue('employee', val);
                        setFormData({ ...formData, employee: val });
                      }}
                    />
                  </div>
                  {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Purchase Date</label>
                  <DatePicker
                    {...register('purchaseDate', { required: "Purchase Date field is required" })}
                    selected={formData.purchaseDate}
                    dateFormat={"dd MMMM Y"}
                    className="form-control date-picker"
                    onChange={(val) => {
                      setValue('purchaseDate', val);
                      setFormData({ ...formData, purchaseDate: val });
                    }}
                    customInput={<CustomInput />}
                  />
                  {errors.purchaseDate && <span className="text-danger fs-11px fw-italic">{errors.purchaseDate.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">Image <sup class="text-danger ff-italic">* fill if you want to update document</sup></label>
                  <div className="form-control-wrap">
                    <div className="form-file">
                      <input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={handleFileChange} />
                    </div>
                  </div>
                </div>
              </Col>
              <Col md="12">
                <div className="form-group">
                  <label className="form-label">Note</label>
                  <textarea
                    value={formData.note}
                    placeholder="Note..."
                    onChange={(e) => {
                      setValue('note', e.target.value);
                      setFormData({ ...formData, note: e.target.value });
                    }}
                    className="form-control-xl form-control no-resize"
                  />
                </div>
              </Col>
              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                      {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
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
export default EditModal;
