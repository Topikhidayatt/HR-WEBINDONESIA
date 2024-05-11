import React, { useEffect, useState } from "react";
import { Button, Icon, BlockHead, BlockHeadContent, BlockBetween, Block, Row, Col, DataTable, DataTableBody, DataTableHead, DataTableRow, DataTableItem } from "@components/Component";
import { Card, CardBody, CardHeader, Badge } from "reactstrap";
import { currentTime, getDateStructured } from "@utils/Utils";

const DetailView = ({
  mailData,
  toggleMessageView,
}) => {
  const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);

  useEffect(() => {}, [mailData]);

  return (
    <React.Fragment>
      {mailData && (
        <React.Fragment>
          <div className="nk-ibx-head">
            <div className="nk-ibx-head-actions">
              <ul className="nk-ibx-head-tools g-1">
                <li className="ms-n2" onClick={() => toggleMessageView()}>
                  <a href="#item" onClick={(ev) => ev.preventDefault()} className="btn btn-icon btn-trigger nk-ibx-hide">
                    <Icon name="arrow-left"></Icon>
                  </a>
                </li>
                <li>
                  <h6>{mailData.message.subject ? mailData.message.subject : "(no subject)"}</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="nk-ibx-reply-item nk-reply-item">
              <BlockHead size="sm" className="p-0 m-0">
              <BlockBetween>
                <BlockHeadContent>
                  <div>
                    <span>
                      <Badge color={(document && document?.document_header_progress > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
                      <Badge color={(document && document?.document_header_progress > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge>
                    </span>
                  </div>
                </BlockHeadContent>
                <BlockHeadContent>
                  <div className="toggle-wrap nk-block-tools-toggle">
                    {document && (
                      <>
                        <div className="toggle-expand-content" >
                          <ul className="nk-block-tools g-3">
                            {isOnProgressWorker ? (
                              <li>
                                <div className="w-250px d-flex flex-column">
                                  <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                                  <Progress striped animated value={progress} className="progress-lg bg-light" />
                                </div>
                              </li>
                            ) : (
                              <>
                                {document && document.document_header_progress == 0 && document.employee_generated == document.employee_total && user.user_role == 'supervisor' && (
                                  <li>
                                    <Button color="primary" onClick={() => handlePublish()}>
                                      {isLoadingData.publish ? <Spinner color="light" size={"sm"} /> : "Publish"}
                                    </Button>
                                  </li>
                                )}
                                {document && document.document_header_progress == 1 && user.user_role == 'manager' && (
                                  <li>
                                    <Button color="primary" onClick={() => handleApprove()}>
                                      {isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
                                    </Button>
                                  </li>
                                )}
                              </>
                            )}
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

            <Block className="p-0 mx-0">
              <Row>
                <Col md="4">
                  <Card className='border shadow'>
                    <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                      <h6>Request Information</h6>
                    </CardHeader>
                    <CardBody>
                      <div className="form-group">
                          <div className='text-gray'>Request By</div>
                          <div className="text-black"><strong>Andy</strong></div>
                      </div>
                      <div className="form-group">
                          <div className='text-gray'>Request Date</div>
                          <div className="text-black"><strong>22 April 2024</strong></div>
                      </div>
                      <div className="form-group">
                          <div className='text-gray'>Processced By</div>
                          <div className="text-black"><strong>-</strong></div>
                      </div>
                      <div className="form-group">
                          <div className='text-gray'>Processed Date</div>
                          <div className="text-black"><strong>-</strong></div>
                      </div>
                      <div className="form-group">
                          <div className='text-gray'>Document Import</div>
                          <div className="text-black"><strong>file_10_employee_reactivate.xlsx</strong></div>
                      </div>
                      <div className="form-group">
                          <div className='text-gray'>Status</div>
                          <div className="text-black"><Badge color="primary">New Request</Badge></div>
                      </div>
                    </CardBody>
                  </Card>
                </Col>
                <Col md="8">
                <Card className='border shadow'>
                  <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                    <h6 className='mb-0 pb-0'>Employee</h6>
                    <div>
                      <span>Total:</span> <strong>20</strong>
                    </div>
                  </CardHeader>
                  <CardBody className='p-0'>
                    <DataTable className="border-0 table-schedule">
                      <DataTableBody compact>
                        <DataTableHead className="nk-tb-item nk-tb-head">
                          <DataTableRow size="lg">
                            <span className="tb-lead">NIP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead">Name</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead">Alamat</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                          <DataTableRow size="sm">
                            <span className="tb-lead nowrap">No KTP</span>
                          </DataTableRow>
                        </DataTableHead>
                        {/* {currentItems.length > 0 && currentItems?.map((item) => ( */}
                          <DataTableItem>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              Ahmad Rendi
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              Jl Duku no 3
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                            <DataTableRow className="nowrap" size="sm">
                              123123123123
                            </DataTableRow>
                          </DataTableItem>
                        {/* ))} */}
                      </DataTableBody>
                      {/* <div className="card-inner">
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
                      </div> */}
                    </DataTable>
                  </CardBody>
                  </Card>
                </Col>
              </Row>
            </Block>
          </div>
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

export default DetailView;
