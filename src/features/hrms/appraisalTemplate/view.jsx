import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Badge, Spinner, UncontrolledAlert, Alert } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/Utils";
import { numberText } from "@utils/helpers";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import Content from "@layout/content/Content";
import { usePayslipCreateMutation } from "../payslip/payslipApi";
import { memoizedUserSelector } from "@store/reducers/authSlice";
import { useInvoiceApprovedMutation, useInvoiceCheckedMutation, useInvoicePublishMutation, useInvoiceViewQuery } from "./invoiceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row, BlockContent, Button } from "@components/Component";

import 'react-loading-skeleton/dist/skeleton.css'
import AddCriteria from "./addCriteria";
import EditCriteria from "./editCriteria";

const AppraisalView = () => {
  const location = useLocation();
  const { appraisal_id } = location.state.item;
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
  const { data: invoice, isLoading, refetch } = useInvoiceViewQuery(appraisal_id);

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
      <Head title="Detail Appraisal"></Head>
      <Content>
        {isLoading ? (
          <Skeleton height={700} />
        ) : (
          <>
            <BlockHead>
              <BlockBetween className="g-3">
                <BlockHeadContent>
                  <BlockTitle>
                    Detail Template
                  </BlockTitle>
                </BlockHeadContent>
                <BlockHeadContent>
                  <div className="toggle-wrap nk-block-tools-toggle">
                    <div className="toggle-expand-content" >
                      <ul className="nk-block-tools g-3">
                        {/* Operator / Supervisor Stage */}
                        {invoice && invoice.invoice_status == 0 && ['supervisor', 'operator'].includes(user.user_role) && (
                          <li onClick={() => handleClose()}>
                            <Link tag="a" className="btn btn-danger" onClick={(e) => {
                              e.preventDefault();
                            }}>
                              {isLoadingData.publish ? <Spinner color="dark" size='sm' /> : 'Status Closed'}
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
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
                  <Row className="g-3">
                      <Col md="3">
                        <div className="border-start border-2 ps-2 border-primary">
                          <small className="tb-head">NAME</small>
                          <h5>Testing nama</h5>
                        </div>
                      </Col>
                      <Col md="3">
                        <div className="border-start border-2 ps-2 border-info">
                          <small className="tb-head">DESCRIPTION</small>
                          <div className="tb-head">Description lorem ipsum</div>
                        </div>
                      </Col>
                      <Col md="2">
                        <div className="border-start border-2 ps-2 border-success">
                          <small className="tb-head">COMPANY</small>
                          <h5>Testing nama</h5>
                        </div>
                      </Col>
                      <Col md="2">
                        <div className="border-start border-2 ps-2 border-warning">
                          <small className="tb-head">GROUP</small>
                          <h5>Testing nama</h5>
                        </div>
                      </Col>
                      <Col md="2">
                        <div className="border-start border-2 ps-2 border-light">
                          <small className="tb-head">POSITION</small>
                          <h5>Testing nama</h5>
                        </div>
                      </Col>
                    </Row>
                  </div>
                  <hr />
                  <div className="invoice-bills">
                    {
                        criterias?.length > 0 ? (
                            <div className="data-wrapper">
                                <Row>
                                    <Col lg="10">
                                        <h6 className="mb-4">Criteria and Assessment</h6>
                                    </Col>
                                    <Col lg="2" className="text-end">
                                        <Button color="primary" size="sm" className="" onClick={() => toggle('add')}>
                                            + Add
                                        </Button>
                                    </Col>
                                </Row>
                                {
                                    criterias?.map((item, idx) => (
                                        <div key={idx} className="mb-3">
                                            <Alert color="primary" className="alert-pro">
                                                <Row>
                                                    <Col lg="11">
                                                        {idx+1}. {item.name}
                                                    </Col>
                                                    <Col lg="1" className="text-end">
                                                        <Link className="text-gray" onClick={(e) => {e.preventDefault(); onEditCriteria(item)}}>
                                                            <Icon name="edit-alt" />
                                                        </Link>
                                                    </Col>
                                                </Row>
                                            </Alert>
                                            <div className="assessmetns-wrapper">
                                                {
                                                    item.assessments.map((assess) => (
                                                        <Alert color="light" className="border mb-1 py-2">
                                                            <Row>
                                                                <Col sm="8" md="9" lg="11">
                                                                    {assess.description}
                                                                </Col>
                                                                <Col sm="4" md="3" lg="1" className="nowrap">
                                                                    <strong>Score: {assess.score}</strong>
                                                                </Col>
                                                            </Row>
                                                        </Alert>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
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
export default AppraisalView;
