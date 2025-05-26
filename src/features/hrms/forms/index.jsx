import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from 'react-router-dom';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import { findUpper } from "../../../utils/utils";
import { formatDate } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { useFormCreateMutation, useFormDeleteMutation, useFormListQuery } from "./formsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PaginationComponent, Progress, ProjectCard, Row, RSelect, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const FormList = () => {
  const title = "Forms";
  const navigate = useNavigate();
  const { isGranted } = useAccess();

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(12);
  const [filterTypeTemp, setFilterTypeTemp] = useState([]);
  const [filterType, setFilterType] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [filterSearch, setFilterSearch] = useState('');
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const [modal, setModal] = useState({
    add: false,
  });

  const [formData, setFormData] = useState({
    title: '',
    type: '',
    startDate: new Date(),
    endDate: new Date(),
    target: '',
    template: '',
    company: '',
    position: '',
    branch: '',
    activeFrom: '',
    activeUntil: '',
    tags: [],
    validate: false,
    description: '',
  });

  const [deleteFormApi] = useFormDeleteMutation();
  const [createFormApi] = useFormCreateMutation();
  const { data: forms, isLoading, refetch } = useFormListQuery({
    page: currentPage,
    limit: itemPerPage,
    search: filterSearch,
    type: filterType?.map((type) => type.value),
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

  // function to reset the form
  const resetForm = () => {
    setFormData({
      title: '',
      type: '',
      startDate: new Date(),
      endDate: new Date(),
      target: '',
      template: '',
      company: '',
      position: '',
      branch: '',
      activeFrom: '',
      activeUntil: '',
      tags: [],
      validate: false,
      description: '',
    });
  };

  const onFilterApply = () => {
    setFilterType(filterTypeTemp);
  }

  const onFilterReset = () => {
    setFilterType([]);
    setFilterTypeTemp([]);
  }

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  // submit function to add a new item
  const onCreateSubmit = async (sData) => {
    try {
      const { title, type, description, template, tags, company, validate, target, branch, position, activeFrom, activeUntil } = sData;

      let body = {
        title,
        type: type.value,
        tags: null,
        company: company.value,
        template: null,
        validate,
        target,
        branch: branch.map((branch) => branch.value),
        position: position.value,
        activeFrom: moment(activeFrom).format('YYYY-MM-DD'),
        activeUntil: moment(activeUntil).format('YYYY-MM-DD'),
        description,
      }

      if (tags.length > 0) {
        body.tags = tags;
      }

      if (template != '') {
        body.template = template.value;
      }

      let response = await createFormApi(body).unwrap();

      setAlert({
        open: true,
        message: response.message,
        type: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const handleDelete = (e, id) => {
    e.preventDefault();
    Swal.fire({
      title: `Delete Form`,
      text: "Are you sure want to delete this forms?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, delete`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await deleteFormApi(id).unwrap();
          setAlert({
            open: true,
            message: response.message,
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
        }
      }
    });
  }

  return isGranted('form_view') ? (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>{title}</BlockTitle>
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
                      <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          value={filterSearch}
                          placeholder="Search Title"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>

                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={[
                              { label: 'Job Vacancies', value: 'Job vancancies' },
                            ]}
                            className="w-200px"
                            placeholder="All Type"
                            value={filterTypeTemp}
                            onChange={(val) => setFilterTypeTemp(val)}
                          />
                        </div>
                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={!filterTypeTemp}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterApply()}
                            >
                              Apply
                            </Button>
                            {filterType.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
                    {
                      isGranted('form_add') && (
                        <>
                          <li className="btn-toolbar-sep"></li>
                          <li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
                            <Button color="primary">
                              <span>Create Form</span>
                            </Button>
                          </li>
                          <li className="btn-toolbar-sep"></li>
                          <li className="nk-block-tools-opt" onClick={() => navigate('/recruitment/forms/templates')}>
                            <Button outline="primary" color="primary">
                              <span>Create Template</span>
                            </Button>
                          </li>
                        </>
                      )
                    }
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

        {isLoading ? (
          <Block>
            <Row className="g-gs">
              {[...Array(12)].map((_, index) => (
                <Col key={index} sm="6" lg="4" xxl="3">
                  <Skeleton height={189.7} />
                </Col>
              ))}
            </Row>
          </Block>
        ) : (
          <Block>
            <Row className="g-gs">
              {forms?.docs?.map((item) => {
                const progressPercent = item.entries.length ? ((item.entries.length / item.target) * 100).toFixed(0) : 0;
                return (
                  <Col sm="6" lg="4" xxl="3" key={item._id}>
                    <ProjectCard>
                      <div className="project-head">
                        {
                          isGranted('form_detail') ? (
                            <Link
                              onClick={(ev) => {
                                ev.preventDefault();
                                navigate('/recruitment/forms/view', { state: { id: item._id } });
                              }}
                              className="project-title"
                            >
                              <UserAvatar className="sq" theme={item.color} text={findUpper(item.title)} />
                              <div className="project-info">
                                <h6 className="title">{item.title}</h6>
                                <span className="sub-text">{item.type}</span>
                              </div>
                            </Link>
                          ) : (
                            <div className="project-title">
                              <UserAvatar className="sq" theme={item.color} text={findUpper(item.title)} />
                              <div className="project-info">
                                <h6 className="title">{item.title}</h6>
                                <span className="sub-text">{item.type}</span>
                              </div>
                            </div>
                          )
                        }
                        <UncontrolledDropdown>
                          <DropdownToggle
                            tag="a"
                            className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                          >
                            <Icon name="more-h"></Icon>
                          </DropdownToggle>
                          <DropdownMenu end>
                            <ul className="link-list-opt no-bdr">
                              {
                                isGranted('form_detail') && (
                                  <li>
                                    <DropdownItem
                                      tag="a"
                                      href="#edit"
                                      onClick={(ev) => {
                                        ev.preventDefault();
                                        navigate('/recruitment/forms/view', { state: { id: item._id } });
                                      }}
                                    >
                                      <Icon name="eye"></Icon>
                                      <span>View Forms</span>
                                    </DropdownItem>
                                  </li>
                                )
                              }
                              {item.status != 'Draft' && isGranted('form_detail') && (
                                <li>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                      navigate('/recruitment/forms/entries', { state: { id: item._id } });
                                    }}
                                  >
                                    <Icon name="table-view"></Icon>
                                    <span>View Entries</span>
                                  </DropdownItem>
                                </li>
                              )}
                              {(item.status == 'Draft' && isGranted('form_delete')) && (
                                <li>
                                  <DropdownItem
                                    tag="a"
                                    href="#markasdone"
                                    onClick={(e) => handleDelete(e, item._id)}
                                  >
                                    <Icon name="trash"></Icon>
                                    <span>Delete Forms</span>
                                  </DropdownItem>
                                </li>
                              )}
                              {item.status == 'Published' && (
                                <li>
                                  <DropdownItem
                                    tag="a"
                                    href={'https://form.ugbm.co.id/' + item?.code}
                                    target="_blank"
                                  >
                                    <Icon name="external"></Icon>
                                    <span>Form URL</span>
                                  </DropdownItem>
                                </li>
                              )}
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </div>
                      <div className="project-details">
                        {/* {item.description.length > 90 ? item.description.substring(0, 89) + "... " : item.description} */}
                        Active Date: <strong>{item?.activeFrom ? formatDate(item?.activeFrom) : '-'} - {item?.activeUntil ? formatDate(item?.activeUntil) : '-'}</strong>
                      </div>
                      <div className="project-progress">
                        <div className="project-progress-details">
                          <div className="project-progress-task">
                            <Icon name="check-round-cut"></Icon>
                            {item.status != 'draft' && isGranted('entries_view') ? (
                              <Link
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  navigate('/recruitment/forms/entries', { state: { id: item._id } });
                                }}
                                className="project-title"
                              >
                                <span> {item.target} / {item.entries.length} Entries</span>
                              </Link>

                            ) : (
                              <div className="project-title">
                                <span> {item.target} / {item.entries.length} Entries</span>
                              </div>
                            )}
                          </div>
                          <div className="project-progress-percent">{progressPercent}%</div>
                        </div>
                        <Progress className="progress-pill progress-md bg-light" value={progressPercent}></Progress>
                      </div>
                      <div className="project-progress">
                        <div className="project-progress-details">
                          <div className="project-progress-task">
                            <Icon name="user"></Icon>
                            {item?.createdBy?.user_name}
                          </div>
                          <div className="project-progress-percent">
                            {item.status == 'Closed' && <Badge className="badge-dim" color="danger"><span>Closed</span></Badge>}
                            {item.status == 'Published' && <Badge className="badge-dim" color="primary"><span>Published</span></Badge>}
                            {item.status == 'Draft' && <Badge className="badge-dim" color="secondary"><span>Draft</span></Badge>}
                          </div>
                        </div>
                      </div>
                      <div className="project-meta">
                      </div>
                    </ProjectCard>
                  </Col>
                )
              })}
            </Row>
            <div className="mt-3">
              {!isLoading && forms?.docs?.length > 0 && (
                <PaginationComponent
                  itemPerPage={forms.limit}
                  totalItems={forms.totalData}
                  paginate={onPageChange}
                  currentPage={currentPage}
                />
              )}
            </div>
          </Block>
        )}
        {isGranted('form_add') && (
          <AddModal modal={modal.add} isLoading={isLoadingData} formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onCreateSubmit} />
        )}
      </Content>
    </React.Fragment>
  ) : (
    <React.Fragment>
      <Head title="Access Denied"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>Access Denied</BlockTitle>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
      </Content>
    </React.Fragment>
  );
};

export default FormList;
