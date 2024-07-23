import React, { useEffect, useState } from 'react'

import _ from 'lodash';
import Swal from 'sweetalert2';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import Head from "@layout/head/Head";
import { findUpper } from "@utils/Utils";
import Content from "@layout/content/Content";
import { memoizedUserSelector } from '@store/reducers/authSlice';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import { useOnboardingViewQuery } from './onboardingApi';

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';
import moment from 'moment';

const OnboardingView = () => {
  const title = 'Onboarding Detail';
  const { id } = useParams();
  const user = useSelector(memoizedUserSelector);

  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [view, setView] = useState({ edit: false, add: false, details: false });
  const [filterSearch, setFilterSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(10);
  const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
  const [detail, setDetails] = useState([]);
  const [currentItems, setCurrentItems] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState({
    export: false,
    receiver: false,
    uploadFile: false,
    deleteFile: false,
    coordinate: false,
    generateDetail: false,
    deleteMultiple: false,
    publish: false,
    approve: false,
    delete: false,
    stamp: {
      id: null,
      type: null,
      loading: false,
    }
  });

  const { data: onboarding, isLoading, refetch } = useOnboardingViewQuery(id);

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
    if (onboarding && onboarding?.document_details) {
      // Filter search
      let filteredDetails = onboarding?.document_details;
      if (filterSearch.trim() !== '') {
        filteredDetails = filteredDetails.filter(detail => {
          return detail.employee_name.toLowerCase().includes(filterSearch.trim().toLowerCase()) || detail.employee_nip.toLowerCase().includes(filterSearch.trim().toLowerCase());
        });
      }

      setDetails(filteredDetails);

      // Get current list, pagination
      const lastIndex = currentPage * itemPerPage;
      const firstIndex = lastIndex - itemPerPage;

      const currentData = filteredDetails.slice(firstIndex, lastIndex);
      setCurrentItems(currentData);
    }
  }, [onboarding, currentPage, filterSearch]);


  const onCheckboxAll = () => {
    // Check if all checkboxes are already checked
    const allChecked = employeeCheckboxes.length === detail.length;
    const empsChecked = allChecked ? [] : detail.map((data) => data.employee_id);
    setEmployeeCheckboxes(empsChecked);
  };

  const onCheckboxSingle = (value) => {
    // Check if the checkbox corresponding to the given value is already checked
    const isChecked = employeeCheckboxes.includes(value);
    const updatedCheckboxes = isChecked
      ? employeeCheckboxes.filter((id) => id !== value)
      : [...employeeCheckboxes, value];
    setEmployeeCheckboxes(updatedCheckboxes);
  };

  const toggle = (type) => {
    setView({
      add: type === "add",
    });
  };



  const handlePublish = () => {
    Swal.fire({
      title: `Move To Employee?`,
      text: "Are you sure want to move this Candidate to Employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, Move`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData({ ...isLoadingData, publish: true });
          // await documentPublishApi(id).unwrap();

          setAlert({
            open: true,
            message: `Employee Has Been Selected To Employee`,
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

  // Change Page
  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h5" page>
                {title}
              </BlockTitle>
              <div>
                <span>
                  <Badge color={(onboarding && onboarding?.document_header_progress > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
                  <Badge color={(onboarding && onboarding?.document_header_progress > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge>
                </span>
              </div>
            </BlockHeadContent>
            <BlockHeadContent>
              <div className="toggle-wrap nk-block-tools-toggle">
                {onboarding && (
                  <>
                    <div className="toggle-expand-content" >
                      <ul className="nk-block-tools g-3">
                        <li>
                          <Button color="primary" onClick={() => handlePublish()}>
                            {isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Move To Employee"}
                          </Button>
                        </li>
                      </ul>
                    </div>
                  </>
                )}
              </div>
            </BlockHeadContent>
          </BlockBetween>
          {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
            <Icon name="check-circle" />
            {alert.message}
          </UncontrolledAlert>}
        </BlockHead>

        <Block>
          <Row className="g-2">
            {isLoading ? (
              <>
                <Col md="3">
                  <Skeleton height={466} />
                </Col>
                <Col md="9">
                  <Skeleton height={466} />
                </Col>
              </>
            ) : (
              <>
                <Col md="4">
                  <Card className='border shadow mb-2'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Detail Candidate</h6>
                      <div>
                        <Button color="primary" size="sm">Edit</Button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className='mb-3'>
                        <div className='text-gray'>Company</div>
                        <div className="text-black"><strong>{onboarding?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Group</div>
                        <div className="text-black"><strong>{onboarding?.company_group_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Branch</div>
                        <div className="text-black"><strong>{onboarding?.branch_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Position</div>
                        <div className="text-black"><strong>{onboarding?.position_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Name</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_fullname}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Birthplace</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_birthplace ?? '-'}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Birthdate</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_birthday ? moment(onboarding.onboarding_birthday).format('DD MMMM Y') : '-'}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Email</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_email}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>No KTP</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_ktp ?? '-'}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Last Study</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_study ?? '-'}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Address</div>
                        <div className="text-black"><strong>{onboarding?.onboarding_address}</strong></div>
                      </div>
                    </CardBody>
                  </Card>
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Document</h6>
                      <div>
                        <Button color="primary" size="sm">Add</Button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className='text-center'>
                        <span>No Documents Found</span>
                      </div>
                      {/* <div className='mb-3'>
                        <div className='text-gray'>KTP</div>
                        <div className="text-black"><strong>{onboarding?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>NPWP</div>
                        <div className="text-black"><strong>{onboarding?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>SIM</div>
                        <div className="text-black"><strong>{onboarding?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>STNK</div>
                        <div className="text-black"><strong>{onboarding?.company_name}</strong></div>
                      </div> */}
                    </CardBody>
                  </Card>
                </Col>
                <Col md="8">
                  <Row className="mb-2">
                    <Col md="6">
                      <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                          <h6 className='mb-0 pb-0'>Psycotest</h6>
                        </CardHeader>
                        <CardBody>
                          <div className='mb-3'>
                            <div className='text-gray'>Date</div>
                            <div className="text-black"><input type="text" className='form-control' /></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Result</div>
                            <div className="text-black"><textarea className='form-control'></textarea></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Document</div>
                            <div className="text-black"><input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={(e) => console.log('Upload document')} /></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Score</div>
                            <div className="text-black"><input type="number" className='form-control' /></div>
                          </div>
                          <div className='mb-3'>
                            <Button color="primary">Submit</Button>
                          </div>
                        </CardBody>
                      </Card>
                    </Col>
                    <Col md="6">
                      <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                          <h6 className='mb-0 pb-0'>Interview</h6>
                        </CardHeader>
                        <CardBody>
                          <div className='mb-3'>
                            <div className='text-gray'>Date</div>
                            <div className="text-black"><input type="text" className='form-control' /></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Result</div>
                            <div className="text-black"><textarea className='form-control'></textarea></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Document</div>
                            <div className="text-black"><input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={(e) => console.log('Upload document')} /></div>
                          </div>
                          <div className='mb-3'>
                            <div className='text-gray'>Score</div>
                            <div className="text-black"><input type="number" className='form-control' /></div>
                          </div>
                          <div className='mb-3'>
                            <Button color="primary">Submit</Button>
                          </div>
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                  <Row>
                    <Col md="12">
                      <Card className='border shadow mb-2'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                          <h6 className='mb-0 pb-0'>Job History</h6>
                        </CardHeader>
                        <CardBody className='p-0'>
                          <DataTable className="border-0">
                            <DataTableBody compact>
                              <DataTableHead className="nk-tb-item nk-tb-head">
                                {!isOnProgressWorker && onboarding?.document_header_progress == 0 && (
                                  <DataTableRow className="nk-tb-col-check">
                                    <div className="custom-control custom-control-sm custom-checkbox notext">
                                      <input
                                        type="checkbox"
                                        className="custom-control-input"
                                        checked={employeeCheckboxes.length >= detail.length}
                                        onChange={() => onCheckboxAll()}
                                        id="employee-generate"
                                      />
                                      <label className="custom-control-label" htmlFor="employee-generate"></label>
                                    </div>
                                  </DataTableRow>
                                )}
                                <DataTableRow size="lg">
                                  <span className="sub-text">Date</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Type</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Title</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Note</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Status</span>
                                </DataTableRow>
                                {!isOnProgressWorker && (
                                  <DataTableRow className="text-end">
                                    <span className="sub-text">Action</span>
                                  </DataTableRow>
                                )}
                              </DataTableHead>
                              {currentItems.length > 0 && currentItems?.map((item) => (
                                <DataTableItem key={item.document_detail_id}>
                                  {!isOnProgressWorker && onboarding?.document_header_progress == 0 && (
                                    <DataTableRow className="nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          checked={employeeCheckboxes.includes(item.employee_id)}
                                          id={item.employee_id}
                                          onChange={() => onCheckboxSingle(item.employee_id)}
                                        />
                                        <label className="custom-control-label" htmlFor={item.employee_id}></label>
                                      </div>
                                    </DataTableRow>
                                  )}
                                  <DataTableRow>
                                    <span className="project-title">
                                      <UserAvatar className="sq" theme="primary" text={findUpper(item.employee_name)} />
                                      <div className="project-info">
                                        <h6 className="title">{item.employee_name}</h6>
                                        <div className="text-gray">{item.employee_nip}</div>
                                      </div>
                                    </span>
                                  </DataTableRow>
                                  <DataTableRow size="sm">
                                    <span className="tb-lead">{item.company_group_name}</span>
                                    <span className="sub-text">{item.branch_name}</span>
                                  </DataTableRow>
                                  <DataTableRow size="sm">
                                    <Badge color="light">
                                      {item.document_detail_status}
                                    </Badge>
                                  </DataTableRow>
                                  {!isOnProgressWorker && (
                                    <DataTableRow className="nk-tb-col-tools text-end">
                                      {isLoadingData.stamp.id == item.document_detail_id && isLoadingData.stamp.loading == true ? (
                                        <Spinner color='dark' size="sm" className='me-2' />
                                      ) : (
                                        <ul className="nk-tb-actions gx-1">
                                          <li>
                                            <UncontrolledDropdown>
                                              <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                <Icon name="more-h"></Icon>
                                              </DropdownToggle>
                                              <DropdownMenu end>
                                                <ul className="link-list-opt">
                                                  <li>
                                                    <DropdownItem
                                                      tag="a"
                                                      href="#edit"
                                                      onClick={(ev) => {
                                                        ev.preventDefault();
                                                      }}
                                                    >
                                                      <Icon name="user"></Icon>
                                                      <span>
                                                        Stamp File Employee
                                                      </span>
                                                    </DropdownItem>
                                                  </li>
                                                </ul>
                                              </DropdownMenu>
                                            </UncontrolledDropdown>
                                          </li>
                                        </ul>
                                      )}
                                    </DataTableRow>
                                  )}
                                </DataTableItem>
                              ))}
                            </DataTableBody>
                            <div className="card-inner">
                              {currentItems.length > 0 ? (
                                <PaginationComponent
                                  itemPerPage={itemPerPage}
                                  totalItems={detail.length}
                                  paginate={handlePageChange}
                                  currentPage={currentPage}
                                />
                              ) : (
                                <div className="text-center">
                                  <span className="text-silent">No experience found</span>
                                </div>
                              )}
                            </div>
                          </DataTable>
                        </CardBody>
                      </Card>
                      <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                          <h6 className='mb-0 pb-0'>Reprimand</h6>
                        </CardHeader>
                        <CardBody className='p-0'>
                          <DataTable className="border-0">
                            <DataTableBody compact>
                              <DataTableHead className="nk-tb-item nk-tb-head">
                                {!isOnProgressWorker && onboarding?.document_header_progress == 0 && (
                                  <DataTableRow className="nk-tb-col-check">
                                    <div className="custom-control custom-control-sm custom-checkbox notext">
                                      <input
                                        type="checkbox"
                                        className="custom-control-input"
                                        checked={employeeCheckboxes.length >= detail.length}
                                        onChange={() => onCheckboxAll()}
                                        id="employee-generate"
                                      />
                                      <label className="custom-control-label" htmlFor="employee-generate"></label>
                                    </div>
                                  </DataTableRow>
                                )}
                                <DataTableRow size="lg">
                                  <span className="sub-text">Date</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Type</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Title</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Note</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                  <span className="sub-text">Status</span>
                                </DataTableRow>
                                {!isOnProgressWorker && (
                                  <DataTableRow className="text-end">
                                    <span className="sub-text">Action</span>
                                  </DataTableRow>
                                )}
                              </DataTableHead>
                              {currentItems.length > 0 && currentItems?.map((item) => (
                                <DataTableItem key={item.document_detail_id}>
                                  {!isOnProgressWorker && onboarding?.document_header_progress == 0 && (
                                    <DataTableRow className="nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          checked={employeeCheckboxes.includes(item.employee_id)}
                                          id={item.employee_id}
                                          onChange={() => onCheckboxSingle(item.employee_id)}
                                        />
                                        <label className="custom-control-label" htmlFor={item.employee_id}></label>
                                      </div>
                                    </DataTableRow>
                                  )}
                                  <DataTableRow>
                                    <span className="project-title">
                                      <UserAvatar className="sq" theme="primary" text={findUpper(item.employee_name)} />
                                      <div className="project-info">
                                        <h6 className="title">{item.employee_name}</h6>
                                        <div className="text-gray">{item.employee_nip}</div>
                                      </div>
                                    </span>
                                  </DataTableRow>
                                  <DataTableRow size="sm">
                                    <span className="tb-lead">{item.company_group_name}</span>
                                    <span className="sub-text">{item.branch_name}</span>
                                  </DataTableRow>
                                  <DataTableRow size="sm">
                                    <Badge color="light">
                                      {item.document_detail_status}
                                    </Badge>
                                  </DataTableRow>
                                  <DataTableRow className="nk-tb-col-tools text-end">
                                    <ul className="nk-tb-actions gx-1">
                                      <li>
                                        <UncontrolledDropdown>
                                          <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                            <Icon name="more-h"></Icon>
                                          </DropdownToggle>
                                          <DropdownMenu end>
                                            <ul className="link-list-opt">
                                              <li onClick={() => { }}>
                                                <DropdownItem
                                                  tag="a"
                                                  href="#edit"
                                                  onClick={(ev) => {
                                                    ev.preventDefault();
                                                  }}
                                                >
                                                  <Icon name="cross-circle"></Icon>
                                                  <span>Delete</span>
                                                </DropdownItem>
                                              </li>
                                            </ul>
                                          </DropdownMenu>
                                        </UncontrolledDropdown>
                                      </li>
                                    </ul>
                                  </DataTableRow>
                                </DataTableItem>
                              ))}
                            </DataTableBody>
                            <div className="card-inner">
                              {currentItems.length > 0 ? (
                                <PaginationComponent
                                  itemPerPage={itemPerPage}
                                  totalItems={detail.length}
                                  paginate={handlePageChange}
                                  currentPage={currentPage}
                                />
                              ) : (
                                <div className="text-center">
                                  <span className="text-silent">No reprimand history found</span>
                                </div>
                              )}
                            </div>
                          </DataTable>
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                </Col>
              </>
            )}
          </Row>
        </Block>


        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment >
  )
}

export default OnboardingView;