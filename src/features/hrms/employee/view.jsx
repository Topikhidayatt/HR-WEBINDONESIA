import React from 'react'

import { useLocation } from 'react-router-dom';
import { Alert, Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from 'reactstrap';

import Head from "../../../layout/head/Head";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useEmployeeViewQuery } from './employeeApi';
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row, UserAvatar } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'
import './style.css';
import Skeleton from 'react-loading-skeleton';


const EmployeeView = () => {
    const title = 'Employee Detail';
    const location = useLocation();
    const { id } = location.state;


    const { data: employee, isLoading, isFetching, refetch } = useEmployeeViewQuery(id);

    return (
        <React.Fragment>
            <Head title={title}></Head>


            {isLoading ? (
                <Content>
                    <BlockHead size="sm">
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle tag="h5" page>
                                    {title}
                                </BlockTitle>
                            </BlockHeadContent>
                            <BlockHeadContent>
                                <span>Last Login: <strong>21 Jan 2024 14:55</strong></span>
                            </BlockHeadContent>
                        </BlockBetween>
                    </BlockHead>

                    <Block>
                        <Row className="gx-2 mb-4">
                            <Col md="3">
                                <Skeleton className='border shadow' height={125} />
                            </Col>
                            <Col md="3">
                                <Skeleton className='border shadow' height={125} />
                            </Col>
                            <Col md="3">
                                <Skeleton className='border shadow' height={125} />
                            </Col>
                            <Col md="3">
                                <Skeleton className='border shadow' height={125} />
                            </Col>
                        </Row>

                        <Row className="g-2">
                            <Col md="3">
                                <Skeleton className='border shadow' height={241} />
                                <Skeleton className='border shadow mt-4' height={241} />
                                <Skeleton className='border shadow mt-4' height={241} />
                            </Col>
                            <Col md={9}>
                                <Skeleton className='border shadow' height={193} />
                                <Skeleton className='border shadow mt-4' height={193} />
                                <Skeleton className='border shadow mt-4' height={193} />
                            </Col>
                        </Row>
                    </Block>
                </Content>
            ) : (
                <>
                    <Content>
                        <BlockHead size="sm">
                            <BlockBetween>
                                <BlockHeadContent>
                                    <BlockTitle tag="h5" page>
                                        {title}
                                    </BlockTitle>
                                </BlockHeadContent>
                                <BlockHeadContent>
                                    <span>Last Login: <strong>21 Jan 2024 14:55</strong></span>
                                </BlockHeadContent>
                            </BlockBetween>
                        </BlockHead>

                        <Block>
                            {location?.state?.ref === 'non-active' && (
                                <div className='mb-4'>
                                    <Alert color="warning" className='text-center'>
                                        <strong>This Employee is Non-Active </strong>
                                        <Badge color="danger">Contract has been Ended</Badge>
                                    </Alert>
                                </div>
                            )}

                            <Row className="gx-2 mb-4">
                                <Col md="3">
                                    <Card className='border shadow bg-grad-8 text-white'>
                                        <CardBody>
                                            <h6>Attendance Feb 2024</h6>
                                            <h2>25</h2>
                                            <div className="d-flex justify-between">
                                                <div>Present</div>
                                                <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                                <Col md="3">
                                    <Card className='border shadow bg-grad-3 text-white'>
                                        <CardBody>
                                            <h6>Leaves 2024</h6>
                                            <h2>05</h2>
                                            <div className="d-flex justify-between">
                                                <div>Available: <strong>07</strong></div>
                                                <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                                <Col md="3">
                                    <Card className='border shadow bg-grad-7 text-white'>
                                        <CardBody>
                                            <h6>Permits Feb 2024</h6>
                                            <h2>04</h2>
                                            <div className="d-flex justify-between">
                                                <div>Permit Applied</div>
                                                <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                                <Col md="3">
                                    <Card className='border shadow bg-grad-4 text-white'>
                                        <CardBody>
                                            <h6>Overtime Feb 2024</h6>
                                            <h2>23</h2>
                                            <div className="d-flex justify-between">
                                                <div>Hours</div>
                                                <a href="" className='text-white'>View <Icon name="external"></Icon></a>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                            </Row>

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
                                                    <UserAvatar className="md" theme="primary" text={findUpper(employee.employee_name)} />
                                                    <div className="project-info">
                                                        <h6 className="title">{employee.employee_name}</h6>
                                                        <span className="sub-text">NIP: {employee.employee_nip}</span>
                                                        <div>
                                                            <Badge
                                                                className="badge-dim me-1"
                                                                color="primary">
                                                                <span>{employee.position_name}</span>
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
                                                                    <span>Edit Credential</span>
                                                                </DropdownItem>
                                                            </li>
                                                            <li onClick={() => onEditClick(item.id)}>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#edit"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="edit"></Icon>
                                                                    <span>Edit Contact</span>
                                                                </DropdownItem>
                                                            </li>
                                                            <li onClick={() => onEditClick(item.id)}>
                                                                <DropdownItem
                                                                    tag="a"
                                                                    href="#edit"
                                                                    onClick={(ev) => {
                                                                        ev.preventDefault();
                                                                    }}
                                                                >
                                                                    <Icon name="cross-circle"></Icon>
                                                                    <span>Non-Active</span>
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
                                                        <span>{employee.employee_phone}</span>
                                                    </li>
                                                    <li className="d-flex border-bottom py-1">
                                                        <span className="me-1"><Icon name="mail"></Icon></span>
                                                        <span>{employee.employee_email || '-'}</span>
                                                    </li>
                                                    <li className="d-flex py-1">
                                                        <span className="me-1"><Icon name="map-pin"></Icon></span>
                                                        <span>{employee.employee_address}</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        </CardBody>
                                    </Card>

                                    <Card className='border shadow bg-grad-1 text-white'>
                                        <CardHeader className='bg-transparent d-flex justify-between'>
                                            <h6>Documents</h6>
                                            <a href="#" className='text-white'>Edit <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <ul className="mb-0 pb-0">
                                                <li className="d-flex justify-between align-center pb-1">
                                                    <span>Dokumen Permohonan Candidate</span>
                                                    <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                                </li>
                                                <li className="d-flex justify-between align-center pb-1">
                                                    <span>Dokumen Psikotes Candidate</span>
                                                    <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                                </li>
                                                <li className="d-flex justify-between align-center pb-1">
                                                    <span>Ijazah</span>
                                                    <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                                </li>
                                                <li className="d-flex justify-between align-center pb-1">
                                                    <span>Panduan</span>
                                                    <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                                </li>
                                                <li className="d-flex justify-between align-center pb-1">
                                                    <span>Nota</span>
                                                    <a className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                                </li>
                                            </ul>
                                        </CardBody>
                                    </Card>

                                    <Card className='shadow border-top-warning'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Insurance</h6>
                                            <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <div className='form-group'>
                                                <div className='text-gray'>BPJS Tenaga Kerjaan</div>
                                                <div className="text-black"><strong>012312123123</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>BPJS Kesehatan</div>
                                                <div className="text-black"><strong>0123123123123</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>BPJS Pensiun</div>
                                                <div className="text-black"><strong>0123123123</strong></div>
                                            </div>
                                        </CardBody>
                                    </Card>

                                    <Card className='shadow border-top-warning'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Allowance</h6>
                                            <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <div className='form-group'>
                                                <div className='text-gray'>Tj. Transport</div>
                                                <div className="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>Tj. Kendaraan</div>
                                                <div className="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>Tj. Makan</div>
                                                <div className="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>Tunjangan Pulsa</div>
                                                <div className="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                        </CardBody>
                                    </Card>

                                    <Card className='shadow border-top-warning'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Deductions</h6>
                                            <a href="#" className='text-gray'>Edit <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <div className='form-group'>
                                                <div className='text-gray'>Potongan Perusahaan</div>
                                                <div className="text-black"><span>23 Feb 2022 - 22 Mar 2023</span></div>
                                                <div classname="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                            <div className='form-group'>
                                                <div className='text-gray'>Potongan Ketidakhadiran</div>
                                                <div className="text-black"><span>23 Feb 2022 - 22 Mar 2023</span></div>
                                                <div classname="text-black"><strong>Rp. 100.000</strong></div>
                                            </div>
                                        </CardBody>
                                    </Card>

                                </Col>
                                <Col md="9">
                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Personal Information</h6>
                                            <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="3">
                                                    <div className='text-gray'>Full Name</div>
                                                    <div className="text-black"><strong>{employee.employee_name}</strong></div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Gender</div>
                                                    <div className="text-black"><strong>{employee.employee_gender}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Birth Place & Date</div>
                                                    <div className="text-black"><strong>{employee.employee_birth_place}, {employee.employee_birth_date}</strong></div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Religion</div>
                                                    <div className="text-black"><strong>{employee.employee_religion}</strong></div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Status</div>
                                                    <div className="text-black"><strong>{employee.status_name}</strong></div>
                                                </Col>
                                            </Row>
                                            <Row className="mt-4">
                                                <Col md="3">
                                                    <div className='text-gray'>Identity Number</div>
                                                    <div className="text-black"><strong>{employee.employee_ktp}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>No KK</div>
                                                    <div className="text-black"><strong>{employee.employee_no_kk}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>NPWP</div>
                                                    <div className="text-black"><strong>{employee.employee_npwp || '-'}</strong></div>
                                                </Col>
                                            </Row>
                                        </CardBody>
                                    </Card>

                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Professional Information</h6>
                                            <div className=''>
                                                <a href="#" className='text-gray me-2'>Edit Info <Icon name="edit"></Icon></a>
                                                <span className="text-gray">|</span>
                                                <a href="#" className='text-gray me-0 ms-2'>Manage Contract <Icon name="files"></Icon></a>
                                            </div>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="4">
                                                    <div className='text-gray'>Company</div>
                                                    <div className="text-black"><strong>{employee.company_name}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Branch</div>
                                                    <div className="text-black"><strong>{employee.branch_name || '-'}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Sub Branch</div>
                                                    <div className="text-black"><strong>{employee.subbranch_name || '-'}</strong></div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>
                                                        <span>Position</span>
                                                        <a className="ms-1 text-gray" href="#" title="View Grading"><Icon name="external"></Icon></a>
                                                    </div>
                                                    <div className="text-black"><strong>{employee.position_name || '-'}</strong></div>
                                                </Col>
                                            </Row>
                                            <Row className="mt-4">
                                                <Col md="3">
                                                    <div className='text-gray'>Join Date</div>
                                                    <div className="text-black"><strong>{employee.employee_join}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Start Date</div>
                                                    <div className="text-black"><strong>{employee.employee_start_join}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>End Contract</div>
                                                    <div className="text-black"><strong>{employee.employee_end_contract}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Active Contract</div>
                                                    <div className="text-black"><a href="" className="btn btn-xs btn-primary">View Contract</a></div>
                                                </Col>
                                            </Row>
                                            {employee.employee_assets > 0 && (
                                                <div className="mt-4 border-top pt-3">
                                                    <h6>Assets</h6>
                                                    <div>
                                                        {assets.map((item) => (<Badge className="me-1 bg-light" key={item.asset_id}>{item.asset_name}</Badge>))}
                                                    </div>
                                                </div>
                                            )}
                                        </CardBody>
                                    </Card>

                                    <Card className='shadow border-top-warning'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Payroll Information</h6>
                                            <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="3">
                                                    <div className='text-gray'>Basic Salary</div>
                                                    <div className="text-black"><strong>Rp. {formatNumber(employee.employee_basic_salary)}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>UMP</div>
                                                    <div className="text-black"><strong>-</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Overtime</div>
                                                    <div className="text-black"><strong>Maximum Overtime</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Absence Deduction Value</div>
                                                    <div className="text-black"><strong>Rp. 15.000</strong></div>
                                                </Col>
                                            </Row>
                                            <Row className="mt-4">
                                                <Col md="4">
                                                    <div className='text-gray'>Bank Name</div>
                                                    <div className="text-black"><strong>{employee.bank_name}</strong></div>
                                                </Col>
                                                <Col md="4">
                                                    <div className='text-gray'>Account Name</div>
                                                    <div className="text-black"><strong>{employee.bank_account_name}</strong></div>
                                                </Col>
                                                <Col md="4">
                                                    <div className='text-gray'>Account Number</div>
                                                    <div className="text-black"><strong>{employee.bank_account_number}</strong></div>
                                                </Col>
                                            </Row>
                                        </CardBody>
                                    </Card>

                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Study Information</h6>
                                            <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="4">
                                                    <div className='text-gray'>Last Study</div>
                                                    <div className="text-black"><strong>{employee.employee_last_study}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>School/Univ. Name</div>
                                                    <div className="text-black"><strong>{employee.employee_last_study_name || '-'}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Faculty</div>
                                                    <div className="text-black"><strong>{employee.employee_last_faculty || '-'}</strong></div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Last Graduation</div>
                                                    <div className="text-black"><strong>{employee.employee_last_graduation || '-'}</strong></div>
                                                </Col>
                                            </Row>
                                        </CardBody>
                                    </Card>

                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Job History</h6>
                                            <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="3">
                                                    <div className='text-gray'>Company</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Position</div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Job Desc</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>Start Date</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-gray'>End Date</div>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col md="3">
                                                    <div className='text-black'>PT ABC</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-black'>Web Programmer</div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-black'>Web Development</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-black'>20 Feb 2023</div>
                                                </Col>
                                                <Col md="2">
                                                    <div className='text-black'>01 Jan 2024</div>
                                                </Col>
                                            </Row>
                                        </CardBody>
                                    </Card>

                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between'>
                                            <h6>Family Information</h6>
                                            <a href="#" className='text-gray'>Edit Info <Icon name="edit"></Icon></a>
                                        </CardHeader>
                                        <CardBody>
                                            <Row>
                                                <Col md="3">
                                                    <div className='text-gray'>Nama Ayah</div>
                                                    <div className="text-black"><strong>{employee.employee_name}</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Nama Ibu</div>
                                                    <div className="text-black"><strong>Rosi Lestari</strong></div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Nama Istri</div>
                                                    <div className="text-black">
                                                        <strong>Maya Estianti</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Anak ke-1</div>
                                                    <div className="text-black">
                                                        <strong>Doni Fatah</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <Row className="mt-4">
                                                <Col md="3">
                                                    <div className='text-gray'>Anak ke-2</div>
                                                    <div className="text-black">
                                                        <strong>Doni Fatah</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Anak ke-3</div>
                                                    <div className="text-black">
                                                        <strong>Doni Fatah</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Anak ke-4</div>
                                                    <div className="text-black">
                                                        <strong>Doni Fatah</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                                <Col md="3">
                                                    <div className='text-gray'>Anak ke-5</div>
                                                    <div className="text-black">
                                                        <strong>Doni Fatah</strong>
                                                        <div><small>12344545456565</small></div>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </CardBody>
                                    </Card>
                                </Col>
                            </Row>
                        </Block>
                    </Content>
                </>
            )}


        </React.Fragment>
    )
}

export default EmployeeView;