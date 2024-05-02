import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Badge, Spinner, UncontrolledAlert, Alert, Form } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/Utils";
import { numberText } from "@utils/helpers";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import Content from "@layout/content/Content";
import { usePayslipCreateMutation } from "../payslip/payslipApi";
import { memoizedUserSelector } from "@store/reducers/authSlice";
import { useInvoiceApprovedMutation, useInvoiceCheckedMutation, useInvoicePublishMutation, useInvoiceViewQuery } from "../appraisalTemplate/invoiceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row, BlockContent, Button } from "@components/Component";

import 'react-loading-skeleton/dist/skeleton.css'
import AddCriteria from "../appraisalTemplate/addCriteria";
import EditCriteria from "../appraisalTemplate/editCriteria";

const AppraisalAdd = () => {
  const location = useLocation();
  const { id } = location.state;
  const navigate = useNavigate();
  const user = useSelector(memoizedUserSelector);
  const criteriaData = [
    {
        id: 1, 
        name: "Absensi Kehadiran",
        assessments: [
        {id: 1, description: "Lorem ipsum dolor sit amet", score: 80},
        {id: 2, description: "Lorem ipsum dolor sit amet", score: 70},
        {id: 3, description: "Lorem ipsum dolor sit amet", score: 60},
        {id: 4, description: "Lorem ipsum dolor sit amet", score: 50},
        {id: 5, description: "Lorem ipsum dolor sit amet", score: 40},
    ]},
    {
        id: 1, 
        name: "Kerapihan Pakaian",
        assessments: [
        {id: 6, description: "Lorem ipsum dolor sit amet", score: 80},
        {id: 7, description: "Lorem ipsum dolor sit amet", score: 70},
        {id: 8, description: "Lorem ipsum dolor sit amet", score: 60},
        {id: 9, description: "Lorem ipsum dolor sit amet", score: 50},
        {id: 10, description: "Lorem ipsum dolor sit amet", score: 40},
    ]},
    {
        id: 1, 
        name: "Sikap dan Tingkah Laku",
        assessments: [
        {id: 11, description: "Lorem ipsum dolor sit amet", score: 80},
        {id: 12, description: "Lorem ipsum dolor sit amet", score: 70},
        {id: 13, description: "Lorem ipsum dolor sit amet", score: 60},
        {id: 14, description: "Lorem ipsum dolor sit amet", score: 50},
        {id: 15, description: "Lorem ipsum dolor sit amet", score: 40},
    ]},
  ];
  const [criterias, setCriteria] = useState(criteriaData); // Contoh data terisi, gunakan criteriaData
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [view, setView] = useState({ add: false, edit: false, assesment: false });
  const [editCriteria, setEditCriteria] = useState();

  const [isLoadingData, setIsLoadingData] = useState({
    publish: false,
    checked: false,
    approve: false,
    payslip: false,
  });

  const [createPayslipApi] = usePayslipCreateMutation();
  const [publishInvoiceApi] = useInvoicePublishMutation();
  const [checkedInvoiceApi] = useInvoiceCheckedMutation();
  const [approvedInvoiceApi] = useInvoiceApprovedMutation();
  const { data: invoice, isLoading, refetch } = useInvoiceViewQuery(id);

  const [formData, setFormData] = useState([]);

  const { reset, register, handleSubmit, formState: { errors } } = useForm();

  const toggle = (type) => {
        setView({
            add: type === "add" ? true : false,
            edit: type === "edit" ? true : false,
            assesment: type === "shift" ? true : false,
        });
    };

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

  const onSubmit = () => {

  }

  const handleClose = () => {
    Swal.fire({
      title: `Publish Invoice?`,
      text: "Are you sure want to publish this invoice?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, publish`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, publish: true });
          await publishInvoiceApi(id).unwrap();

          setAlert({
            open: true,
            message: `Invoice has been published`,
            type: 'success',
          });
        } catch (error) {
          setAlert({
            open: true,
            message: error?.data?.message || error.message,
            type: 'danger',
          })
        } finally {
          await refetch();
          setIsLoadingData({ ...isLoadingData, publish: false });
        }
      }
    });
  }
  
  const onCloseAdd = () => {
    setView(prevState => ({
        ...prevState, // Keep other properties unchanged
        add: false,   // Update 'add' property
    }));
  }
  const onCloseEdit = () => {
    setView(prevState => ({
        ...prevState, // Keep other properties unchanged
        edit: false,   // Update 'add' property
    }));
  }

  const onEditCriteria = (item) => {
    toggle('edit')
    setEditCriteria(item)
  }

  const onSubmitEdit = () => {

  }

  const onAddCriteria = (newCriteria) => {
    setCriteria([...criterias, newCriteria]);
    setView(prevState => ({
        ...prevState, // Keep other properties unchanged
        add: false,   // Update 'add' property
    }));
  }

  return (
    <React.Fragment>
      <Head title="Add Appraisal"></Head>
      <Content>
        {isLoading ? (
          <Skeleton height={700} />
        ) : (
          <>
            <BlockHead>
              <BlockBetween className="g-3">
                <BlockHeadContent>
                  <BlockTitle>
                    Add Employee Appraisal
                  </BlockTitle>
                </BlockHeadContent>
                <BlockHeadContent>
                  
                </BlockHeadContent>
              </BlockBetween>
              {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                <Icon name="check-circle" />
                {alert.message}
              </UncontrolledAlert>}
            </BlockHead>
            <Block>
              <div className="invoice">
                <div className="invoice-wrap" style={{ padding: '2rem' }}>
                  <div className="" style={{ paddingBottom: '0px' }}>
                  <h4 className="title text-center">FORMULIR PENILAIAN KONDITE KARYAWAN</h4>

                    <div className="row mt-5 mb-5">
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">NAMA KARYAWAN</small>
                                <h6>AKHWALUDI</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">JABATAN</small>
                                <h6>FMl</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">STATUS KARYAWAN</small>
                                <h6>KARYAWAN</h6>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">APPRAISAL PERIODE</small>
                                <h6>2019-07-01 / 2019-12-31</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">JOIN/CONTRACT DATE</small>
                                <h6>2019-01-01 / 2019-12-31</h6>
                            </div>
                            <div className="form-group">
                                <small className="tb-head">ASSESSMENT PURPOSE</small>
                                <h6>Jabatan</h6>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="form-group">
                                <small className="tb-head">DOKUMEN PENDUKUNG</small>
                                <div><Button size="xs" color="primary">UPLOAD DOCUMENT</Button></div>
                            </div>
                        </div>
                    </div>
                  </div>
                  <hr />
                  
                  <div className="invoice-bills">
                    {
                        criterias?.length > 0 ? (
                          <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
                            <div className="data-wrapper">
                                <h6 className="mb-4">Criteria and Assessment</h6>
                                {
                                    criterias?.map((item, idx) => (
                                        <div key={idx} className="mb-3">
                                            <Alert color="primary" className="alert-pro">{idx+1}. {item.name}</Alert>
                                            <div className="assessmetns-wrapper">
                                                {
                                                    item.assessments.map((assess, aid) => (
                                                        <Alert color="light" className="border mb-1 py-2" key={aid}>
                                                            <div className="d-flex justify-between">
                                                                <div className="me-1">
                                                                  <div className="custom-control custom-control-sm custom-radio d-flex">
                                                                    <input type="radio" className="custom-control-input" name={`assess-${idx}`} id={`assess-${assess.id}`} />
                                                                    <label className="custom-control-label" htmlFor={`assess-${assess.id}`}></label>
                                                                  </div>
                                                                </div>
                                                                <div className="flex-grow-1">
                                                                    {assess.description}
                                                                </div>
                                                                <div className=" nowrap">
                                                                    <strong>Score: {assess.score}</strong>
                                                                </div>
                                                            </div>
                                                        </Alert>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    ))
                                }
                                <hr/>
                                <Row className="mb-4">
                                  <Col md="6">
                                    <div className="form-group">
                                      <label className="form-label">Recomendation <sup className="text-danger">*</sup></label>
                                      <textarea
                                        {...register('recomendation', { required: "Title field is required" })}
                                        value={formData.recomendation}
                                        placeholder="Enter Recomendation"
                                        onChange={(e) => setFormData({ ...formData, recomendation: e.target.value })}
                                        className="form-control" />
                                      {errors.recomendation && <span className="invalid">{errors.recomendation.message}</span>}
                                    </div>
                                  </Col>
                                  <Col md="6">
                                    <div className="form-group">
                                      <label className="form-label">Note <sup className="text-danger">*</sup></label>
                                      <textarea
                                        {...register('recomendation', { required: "Title field is required" })}
                                        value={formData.recomendation}
                                        placeholder="Enter Note"
                                        onChange={(e) => setFormData({ ...formData, recomendation: e.target.value })}
                                        className="form-control" />
                                      {errors.recomendation && <span className="invalid">{errors.recomendation.message}</span>}
                                    </div>
                                  </Col>
                                </Row>
                                <Button className="btn btn-primary" onClick={(e) => {
                                  e.preventDefault();
                                }}>
                                  {isLoadingData.publish ? <Spinner color="dark" size='sm' /> : 'Submit Appraisal'}
                                </Button>
                            </div>
                            </Form>
                        ):(
                            <>
                                <Block className="mt-5">
                                    <div className="justify-center flex-column align-center">
                                        <div className="nk-block-image w-200px">
                                            <EmptyIcon />
                                        </div>
                                        <BlockContent>
                                            <div className="nk-block-content-head pb-4 px-lg-4 text-center">
                                                <h5>Add Criteria!</h5>
                                                <p className="text-soft">
                                                    Appraisal criteria is not available.
                                                </p>
                                            </div>
                                        </BlockContent>
                                        <BlockContent className="flex-shrink-0">
                                            <Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
                                                Add Criteria
                                            </Button>
                                        </BlockContent>
                                    </div>
                                </Block>
                            </>
                        )
                    }                    
                  </div>
                </div>
              </div>
            </Block>
          </>
        )}
      </Content>
      <AddCriteria
        modal={view.add}
        closeModal={onCloseAdd}
        onSubmit={onAddCriteria}
        isLoading=""
      />
      <EditCriteria
        modal={view.edit}
        editCriteria={editCriteria}
        closeModal={onCloseEdit}
        onSubmit={onSubmitEdit}
        isLoading=""
      />
    </React.Fragment>
  );
};
export default AppraisalAdd;
