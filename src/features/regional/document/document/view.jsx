import React, { useEffect, useState } from 'react'

import _ from 'lodash';
import { useLocation } from 'react-router';
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import VariableModal from './VariableModal';
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../../utils/Utils";
import { useDocumentViewQuery } from './documentApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

import '../style.css';

const DocumentView = () => {
  const title = 'Document';
  const location = useLocation();
  const { id } = location.state;

  const [modal, setModal] = useState({ variable: false });
  const [alert, setAlert] = useState({ type: '', message: '', open: false });
  const [filterSearch, setFilterSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage] = useState(10);
  const [detail, setDetails] = useState([]);
  const [currentItems, setCurrentItems] = useState([]);

  const { data: document, isLoading } = useDocumentViewQuery(id);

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
    if (document && document?.document_details) {
      setDetails(document.document_details);
      // Get current list, pagination
      const lastIndex = currentPage * itemPerPage;
      const firstIndex = lastIndex - itemPerPage;

      if (filterSearch != '') {
        document.document_data
      }

      const currentData = document.document_details.slice(firstIndex, lastIndex);
      setCurrentItems(currentData);
    }
  }, [document, currentPage]);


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
                <Col md="3">
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Detail Document</h6>
                      {document?.document_header_stamp == 1 && (
                        <div><Badge color="primary">E-Materai</Badge></div>
                      )}
                    </CardHeader>
                    <CardBody>
                      <div className='mb-3'>
                        <div className='text-gray'>Company</div>
                        <div className="text-black"><strong>{document?.company_name}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Category</div>
                        <div className="text-black"><strong>{document?.document_category_name ?? '-'}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Subject</div>
                        <div className="text-black"><strong>{document?.document_header_subject}</strong></div>
                      </div>
                      <div className='mb-3'>
                        <div className='text-gray'>Description</div>
                        <div className="text-black"><strong>{document?.document_header_description ?? '-'}</strong></div>
                      </div>
                    </CardBody>
                  </Card>
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Master File</h6>
                    </CardHeader>
                    <CardBody>
                      <div>
                        {document?.document_header_file != null && (
                          <>
                            <div className="text-black">
                              <a target='_blank' href={document?.document_header_file_url_doc}>{document?.document_header_file}</a>
                            </div>
                          </>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </Col>
                <Col md="9">
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                      <h6 className='mb-0 pb-0'>Employee <Badge color="light">{_.capitalize(document?.document_header_receiver)}</Badge></h6>
                    </CardHeader>
                    <CardBody className='p-0'>
                      <div className="py-2 px-4 border-bottom d-flex justify-between align-items-center">
                        <div>
                          <span>Total Employee:</span> <strong>{formatNumber(detail?.length)}</strong>
                        </div>
                        <div className='d-flex align-items-center'>
                          <div className="form-control-wrap ms-2">
                            <div className="form-icon form-icon-right">
                              <Icon name="search"></Icon>
                            </div>
                            <input
                              type="text"
                              className="form-control"
                              id="default-04"
                              placeholder="Search Name"
                              onChange={(e) => setFilterSearch(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                      <DataTable className="border-0">
                        <DataTableBody compact>
                          <DataTableHead className="nk-tb-item nk-tb-head">
                            <DataTableRow size="lg">
                              <span className="sub-text">Name</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Group / Branch</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Generated</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Sent</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Read</span>
                            </DataTableRow>
                            <DataTableRow size="sm">
                              <span className="sub-text">Sign</span>
                            </DataTableRow>
                            {document?.document_header_stamp == 1 && (
                              <DataTableRow size="sm">
                                <span className="sub-text">Stamp</span>
                              </DataTableRow>
                            )}
                            <DataTableRow size="sm">
                              <span className="sub-text">Status</span>
                            </DataTableRow>
                            <DataTableRow className="text-end">
                              <span className="sub-text">Action</span>
                            </DataTableRow>
                          </DataTableHead>
                          {currentItems.length > 0 && currentItems?.map((item) => (
                            <DataTableItem>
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
                                {item.document_detail_file_employee != null ? <Icon name="check" /> : '-'}
                              </DataTableRow>
                              <DataTableRow size="sm">
                                {item.document_detail_is_sent ? <Icon name="check" /> : '-'}
                              </DataTableRow>
                              <DataTableRow size="sm">
                                {item.document_detail_is_read ? <Icon name="check" /> : '-'}
                              </DataTableRow>
                              <DataTableRow size="sm">
                                {item.document_detail_is_sign ? <Icon name="check" /> : '-'}
                              </DataTableRow>
                              {document?.document_header_stamp == 1 && (
                                <DataTableRow size="sm">
                                  {item.document_detail_is_stamp ? <Icon name="check" /> : '-'}
                                </DataTableRow>
                              )}
                              <DataTableRow size="sm">
                                <Badge color="light">Created</Badge>
                              </DataTableRow>
                              <DataTableRow className="nk-tb-col-tools">
                                <ul className="nk-tb-actions gx-1">
                                  <li>
                                    <UncontrolledDropdown>
                                      <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                        <Icon name="more-h"></Icon>
                                      </DropdownToggle>
                                      <DropdownMenu end>
                                        <ul className="link-list-opt">
                                          {item.document_detail_file_employee != null && (
                                            <li>
                                              <DropdownItem
                                                tag="a"
                                                href={item.document_detail_file_employee}
                                                target="_blank"
                                              >
                                                <Icon name="user"></Icon>
                                                <span>
                                                  View File Employee
                                                </span>
                                              </DropdownItem>
                                            </li>
                                          )}

                                          {item.document_detail_file_company != null && (
                                            <li>
                                              <DropdownItem
                                                tag="a"
                                                href={item.document_detail_file_company}
                                                target="_blank"
                                              >
                                                <Icon name="building"></Icon>
                                                <span>
                                                  View File Company
                                                </span>
                                              </DropdownItem>
                                            </li>
                                          )}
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
                              <span className="text-silent">No request employee found</span>
                            </div>
                          )}
                        </div>
                      </DataTable>
                    </CardBody>
                  </Card>
                </Col>
              </>
            )}
          </Row>
        </Block>

        <VariableModal modal={modal.variable} closeModal={() => setModal({ ...modal, variable: false })} />
      </Content>
    </React.Fragment >
  )
}

export default DocumentView;