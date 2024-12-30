import React, { useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { Badge, Progress, UncontrolledAlert } from "reactstrap";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/utils";
import Content from "@layout/content/Content";
import { useCompanyMiscListQuery } from "@utils/miscHrmsApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, RSelect, UserAvatar } from "@components/Component";

import useAccess from "../../../utils/access";
import AddTaxPiece from "./AddTaxPiece";
import AccessDenied from "../../error/AccessDenied";
import { useTaxPieceCreateMutation, useTaxPieceListQuery } from "./taxPieceApi";
import { findUpper } from "../../../utils/utils";

const TaxPieceList = () => {
  const title = "Tax Piece";
  const navigate = useNavigate();
  const { canAccess } = useAccess();

  const [sm, updateSm] = useState(false);
  const [filterCompTemp, setFilterCompTemp] = useState(null);
  const [filterComp, setFilterComp] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date());
  const [modal, setModal] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [formData, setFormData] = useState({
    periode: null,
    company: null,
    generate: false,
  });
  const [isLoadingData, setIsLoadingData] = useState(false);

  const [createTaxPieceApi] = useTaxPieceCreateMutation();
  const { data: companies } = useCompanyMiscListQuery();
  const { data: taxPieces, isFetching, refetch } = useTaxPieceListQuery({
    year: moment(selectedYear).year(),
    company: filterComp?.value,
  });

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


  const onFilterApply = async () => {
    setFilterComp(filterCompTemp);
  }

  const onFilterReset = () => {
    setSelectedYear(new Date());
    setFilterCompTemp(null);
    setFilterComp(null);
  }

  const onFilterCompanyChange = (val) => {
    setFilterComp(null);
    setFilterCompTemp(val);
  }

  const resetForm = () => {
    setFormData({
      periode: null,
      company: null,
      generate: false,
      approve: false,
    });
  };

  const closeModal = () => {
    setModal(false)
    resetForm();
  };

  const viewDetail = (e, id) => {
    e.preventDefault();
    navigate('/payroll/tax-piece/view', { state: id });
  }

  // submit function to add a new item
  const onFormSubmit = async (sData) => {
    setIsLoadingData(true);

    try {
      const { company, periode, generate } = sData;

      const data = await createTaxPieceApi({
        company: company.value,
        periode: moment(periode.value).format('Y'),
        generate,
      }).unwrap();

      setAlert({
        open: true,
        message: `Tax Piece has been Created`,
        type: 'success',
      });

      setTimeout(() => {
        navigate('/payroll/tax-piece/view', { state: data });
      }, 1000);
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      await refetch();
      setIsLoadingData(false);
      setModal(false);
      resetForm();
    }
  };

  return canAccess('taxpiece_view') ? (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> Tax Piece {moment(selectedYear).year()}</BlockTitle>
              <BlockDes className="text-soft">Total Tax Piece {formatNumber(taxPieces?.length ?? 0)}</BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                <Button
                  className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                  onClick={() => updateSm(!sm)}
                >
                  <Icon name="menu-alt-r"></Icon>
                </Button>
                <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                  <ul className="nk-block-tools g-3">
                    <li>
                      <div className="form-wrap">
                        <RSelect
                          options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
                          className="w-250px"
                          placeholder="Select Company"
                          value={filterCompTemp}
                          onChange={(val) => onFilterCompanyChange(val)}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-wrap">
                        <DatePicker
                          selected={selectedYear ?? new Date()}
                          onChange={(date) => setSelectedYear(date)}
                          dateFormat="yyyy"
                          showYearPicker
                          showFullYearPicker
                          className="form-control date-picker"
                        />
                      </div>
                    </li>
                    <li className="nk-block-tools-opt">
                      <div className="btn-wrap">
                        <span className="d-none d-md-block">
                          <Button
                            disabled={filterCompTemp == null}
                            color="light"
                            outline
                            className="btn-dim"
                            onClick={async () => await onFilterApply()}
                          >
                            Apply
                          </Button>
                          {filterComp && (
                            <Button
                              color="danger"
                              outline
                              className="btn-dim ms-2"
                              onClick={() => onFilterReset()}
                            >
                              Reset
                            </Button>
                          )}
                        </span>
                      </div>
                    </li>
                    {canAccess('taxpiece_add') && (
                      <>
                        <li className="btn-toolbar-sep"></li>
                        <li className="nk-block-tools-opt" onClick={() => setModal(true)}>
                          <Button color="primary">
                            <span>Add Tax Piece</span>
                          </Button>
                        </li>
                      </>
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

        {isFetching ? (
          <Block>
            <Row className="g-gs">
              {[...Array(12)].map((_, index) => (
                <Col md="3" key={index}>
                  <Skeleton height={185} />
                </Col>
              ))}
            </Row>
          </Block>
        ) : (

          <Block>
            <Row className="g-gs">
              {taxPieces?.map((item) => {
                return (
                  <Col md="4" key={item.tax_piece_id}>
                    <ProjectCard>
                      <div className="project-head">
                        <Link
                          onClick={(ev) => canAccess('taxpiece_detail') && viewDetail(ev, item.tax_piece_id)}
                          className={`project-title ${!canAccess('taxpiece_detail') && 'unclickable'}`}
                        >
                          <UserAvatar
                            className="sq"
                            theme="transparent"
                            text={findUpper(item.company_name)}
                            image={item.company_image}
                          />
                          <div className="project-info">
                            <h6 className="title">
                              {item.company_name}
                            </h6>
                          </div>
                        </Link>
                      </div>
                      <div className="project-progress">
                        <div className="project-progress-details">
                          <div className="project-progress-task">
                            <span>Progress</span>
                          </div>
                          <div className="project-progress-percent">
                          </div>
                        </div>
                        <div className="row gx-1 justify-content-between">
                          <Col sm="4">
                            <Progress className="progress-pill progress-md bg-light" value={item.tax_piece_status > 0 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="4">
                            <Progress className="progress-pill progress-md bg-light" value={item.tax_piece_status > 1 ? '100' : '0'}></Progress>
                          </Col>
                          <Col sm="4">
                            <Progress className="progress-pill progress-md bg-light" value={item.tax_piece_status > 2 ? '100' : '0'}></Progress>
                          </Col>
                        </div>
                      </div>
                      <div className="project-meta">
                        <div className="text-muted">{`${formatNumber(item.tax_piece_total)} Employee`}</div>
                        {item.tax_piece_status == 3 ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
                      </div>
                    </ProjectCard>
                  </Col>
                );
              })}
            </Row>
          </Block>
        )}

        <AddTaxPiece
          companies={companies}
          modal={modal}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onFormSubmit}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  ) : (
    <AccessDenied />
  );
};

export default TaxPieceList;
