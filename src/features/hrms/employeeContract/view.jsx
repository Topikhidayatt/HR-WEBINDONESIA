import React, { useState } from 'react'
import  { useLocation } from 'react-router-dom';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Card, CardHeader, CardBody, UncontrolledDropdown, DropdownItem, DropdownMenu, DropdownToggle, Badge } from 'reactstrap';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar, Row, Col, ProjectCard } from "../../../components/Component";
import './style.css';
import AddModal from "./AddModal";

const EmployeeContractView = () => {
    const title = 'Employee Contract Detail';
    const location = useLocation();
    const [modalRenewal, setModalRenewal] = useState(false);
    const [formData, setFormData] = useState({
        contract_number: '',
        start_date: '',
        end_date: ''
      });

    const onSubmit = () => {
        return true;
    }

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
                <Badge color='primary' className="me-1">1 Supervisor Publish</Badge>
                <Badge color='light' className="me-1">2 Manager Approved</Badge>
                {/* <Badge color={(headers && headers?.invoice_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
                <Badge color={(headers && headers?.invoice_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge> */}
                </span>
              </div>
            </BlockHeadContent>
            <BlockHeadContent>
                <a className="btn btn-success" onClick={() => setModalRenewal(true)}>Renewal Contract</a>
            </BlockHeadContent>
        </BlockBetween>
        </BlockHead>

        <Block>
            <Row className="g-2">
                <Col md="3">
                    <Card className='border shadow'>
                    <CardBody>
                    <div className="project-head">
                    <a
                        href="#title"
                        onClick={(ev) => {
                        ev.preventDefault();
                        }}
                        className="project-title"
                    >
                        <UserAvatar className="md" theme="primary" text={findUpper("Ahmad Handayani")} />
                        <div className="project-info">
                        <h6 className="title">Ahmad Handayani</h6>
                        <span className="sub-text">NIP: 12334455</span>
                        <div>
                        <Badge
                            className="badge-dim me-1"
                            color="primary">
                            <span>Web Programmer</span>
                        </Badge>
                        </div>
                        </div>
                    </a>
                    <UncontrolledDropdown>
                        <DropdownToggle
                        tag="a"
                        className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                        >
                        <Icon name="more-h"></Icon>
                        </DropdownToggle>
                        <DropdownMenu end>
                        <ul className="link-list-opt no-bdr">
                            <li onClick={() => onEditClick(item.id)}>
                            <DropdownItem
                                tag="a"
                                href="#edit"
                                onClick={(ev) => {
                                ev.preventDefault();
                                }}
                            >
                                <Icon name="lock"></Icon>
                                <span>View Employee</span>
                            </DropdownItem>
                            </li>
                        </ul>
                        </DropdownMenu>
                    </UncontrolledDropdown>
                    </div>
                    <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                    <ul className="mb-0 pb-0">
                        <li className="d-flex border-bottom pb-1">
                        <span className="me-1"><Icon name="mobile"></Icon></span>
                        <span>08892382323232</span>
                        </li>
                        <li className="d-flex border-bottom py-1">
                        <span className="me-1"><Icon name="mail"></Icon></span>
                        <span>namaemail@gmail.com</span>
                        </li>
                        <li className="d-flex py-1">
                        <span className="me-1"><Icon name="map-pin"></Icon></span>
                        <span>Bebekbentang Rt 004/002, Sindang Jaya, Mandalajati, Kota Bandung, - 0</span>
                        </li>
                    </ul>
                    </div>
                    </CardBody>
                    </Card>
                </Col>
                <Col md="9">
                    <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                            <h6 className='mb-0 pb-0'>Information</h6>
                            <div>
                                <span>Status:</span> <Badge color="primary" className='ms-2'>New Contract</Badge>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Row>
                                <Col md="4">
                                    <div className='text-gray'>Company</div>
                                    <div className="text-black"><strong>PT. Pabrik Cat dan Tinta Pacific (Pacific Paint)</strong></div>
                                </Col>
                                <Col md="2">
                                    <div className='text-gray'>Group</div>
                                    <div className="text-black"><strong>CMOS</strong></div>
                                </Col>
                                <Col md="2">
                                    <div className='text-gray'>Branch</div>
                                    <div className="text-black"><strong>KARAWANG</strong></div>
                                </Col>
                                <Col md="2">
                                    <div className='text-gray'>Sub Branch</div>
                                    <div className="text-black"><strong>Karawang Barat</strong></div>
                                </Col>
                                <Col md="2">
                                    <div className='text-gray'>Position</div>
                                    <div className="text-black"><strong>Web Programmer</strong></div>
                                </Col>
                            </Row>
                            <Row className="mt-4 border-top pt-3">
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>Contract Type</div>
                                    <div className="text-black"><strong>PKWT</strong></div>
                                </Col>
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>Contract Number</div>
                                    <div className="text-black"><strong>PKW-0123</strong></div>
                                </Col>
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>Join Date</div>
                                    <div className="text-black"><strong>2024-02-20</strong></div>
                                </Col>
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>Start Date</div>
                                    <div className="text-black"><strong>2024-02-20</strong></div>
                                </Col>
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>End Contract</div>
                                    <div className="text-black"><strong>2024-02-20</strong></div>
                                </Col>
                                <Col md="2" className="mb-3">
                                    <div className='text-gray'>Document</div>
                                    <div className="text-black"><a href="" className="btn btn-xs btn-light">View Document</a></div>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Block>

        <AddModal modal={modalRenewal} closeModal={() => setModalRenewal(false)} onSubmit={() => onSubmit()} formData={formData} setFormData={() => setFormData()} />
        </Content>
    </React.Fragment>
    )
}

export default EmployeeContractView;