import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router';
import Head from "../../../layout/head/Head";
import SimpleBar from "simplebar-react";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Card, CardHeader, CardBody, UncontrolledDropdown, DropdownItem, DropdownMenu, DropdownToggle, Badge } from 'reactstrap';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar, Row, Col, ProjectCard, BlockDes } from "../../../components/Component";
import './style.css';
import VariableModal from './VariableModal';

const DocumentView = () => {
    const title = 'Document';
    const location = useLocation();
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalRenewal, setModalRenewal] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [formData, setFormData] = useState({
        contract_number: '',
        start_date: '',
        end_date: ''
      });
    
    const [view, setView] = useState({
        edit: false,
        add: false,
        details: false,
    });

    const toggle = (type) => {
        setView((prevState) => ({
            ...prevState,
            variable: type === "variable" ? !prevState.variable : prevState.variable,
            add: type === "add" ? !prevState.add : prevState.add,
            cordinate: type === "cordinate" ? !prevState.cordinate : prevState.cordinate,
        }));
    };

    const handleCheckSaldo = () => {
        return true;
    }

    const onCreateSubmit = async () => {

    }

    const onFileDelete = async () => {

    }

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
                <a className="btn btn-light me-2" onClick={() => handleCheckSaldo()}>Check Saldo</a>
                <a className="btn btn-primary" onClick={() => handleCheckSaldo()}>Publish</a>
            </BlockHeadContent>
        </BlockBetween>
        </BlockHead>

        <Block>
            <Row className="g-2">
                <Col md="3">
                    <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                            <h6 className='mb-0 pb-0'>Detail Document</h6>
                            <div><Badge color="primary">E-Materai</Badge></div>
                        </CardHeader>
                        <CardBody>
                            <div className='mb-3'>
                                <div className='text-gray'>Company</div>
                                <div className="text-black"><strong>PT. Nusantara Exprees Kilat (NEX)</strong></div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-gray'>Category</div>
                                <div className="text-black"><strong>Surat Permohonan</strong></div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-gray'>Subject</div>
                                <div className="text-black"><strong>PKWT BILLY MARTHA PUTRA ( UG ARTA CABANG BANDUNG )</strong></div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-gray'>Description</div>
                                <div className="text-black"><strong>Lorem ipsum dolor sit amet</strong></div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-gray'>Master File</div>
                                <div className="text-black">
                                    <a href="">KONSEP_KEMITRAAN_SHOPEE_NON_KURIR.docx</a>
                                </div>
                                <div className='mt-2'>
                                    <Link className="btn btn-xs btn-danger me-1" onClick={() => onFileDelete()}>Delete</Link>
                                    <Link className="btn btn-xs btn-light me-1" onClick={() => toggle("variable")}>Input Variable</Link>
                                    <Link className="btn btn-xs btn-primary" onClick={() => toggle("cordinate")}>Set Stamp Position</Link>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
                <Col md="9">
                    <Card className='border shadow'>
                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                            <h6 className='mb-0 pb-0'>Receiver <Badge color="light">Employee</Badge></h6>
                            <div>
                                <Link className='btn btn-xs btn-primary' onClick={() => toggle("add")}>Add Receiver <Icon className="ms-1" name="user-add" /></Link>
                            </div>
                        </CardHeader>
                        <CardBody className='p-0'>
                        <div className="py-2 px-4 border-bottom d-flex justify-between align-items-center">
                            <div>
                                <span>Total Receiver:</span> <strong>100</strong>
                            </div>
                            <div className='d-flex align-items-center'>
                                <div className='pe-2 border-end'>
                                    <Link className='btn btn-danger me-1' onClick={() => toggle("add")}>Generate</Link>
                                    <Link className='btn btn-light' onClick={() => toggle("add")}>Delete</Link>
                                </div>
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
                                <DataTableRow className="nk-tb-col-check">
                                    <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                            type="checkbox"
                                            className="custom-control-input"
                                            // checked={isCheckedAll}
                                            // onChange={(e) => selectorCheck(e)}
                                            id="uid"
                                        />
                                        <label className="custom-control-label" htmlFor="uid"></label>
                                    </div>
                                </DataTableRow>
                                <DataTableRow>
                                <span className="sub-text">No</span>
                                </DataTableRow>
                                <DataTableRow size="lg">
                                <span className="sub-text">Name</span>
                                </DataTableRow>
                                <DataTableRow size="lg">
                                <span className="sub-text">NIP</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                <span className="sub-text">Group / Branch</span>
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
                                <DataTableRow size="sm">
                                <span className="sub-text">Stamp</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                <span className="sub-text">Status</span>
                                </DataTableRow>
                                <DataTableRow className="text-end">
                                <span className="sub-text">Action</span>
                                </DataTableRow>
                            </DataTableHead>
                            {/* {!isFetching && documents.docs?.map((item) => {
                                return ( */}
                                <DataTableItem>
                                    <DataTableRow className="nk-tb-col-check">
                                        <div className="custom-control custom-control-sm custom-checkbox notext">
                                            <input
                                                type="checkbox"
                                                className="custom-control-input"
                                                // defaultChecked={item.checked}
                                                // id={item._id + "uid1"}
                                                // key={Math.random()}
                                                // onChange={(e) => onSelectChange(e, item._id)}
                                                />
                                            <label className="custom-control-label" htmlFor={"uid1"}></label>
                                        </div>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                    <span>1</span>
                                    </DataTableRow>
                                    <DataTableRow>
                                    <Link
                                        onClick={(ev) => {
                                        ev.preventDefault();
                                        // handleClickView(item.id);
                                        }}
                                        className="project-title"
                                    >
                                        <UserAvatar className="sq" theme="primary" text={findUpper('UP')} />
                                        <div className="project-info">
                                        <h6 className="title">Ahmad Handayani</h6>
                                        <div className="text-gray">Driver</div>
                                        </div>
                                    </Link>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                    <span>123455666</span>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <div>CMOS</div>
                                        <div>Jakarta Wisma I</div>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span><Icon name="check" /></span>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span><Icon name="check" /></span>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span><Icon name="check" /></span>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span><Icon name="check" /></span>
                                    </DataTableRow>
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
                                                <li onClick={() => onDeleteClick(item.id)}>
                                                    <DropdownItem
                                                    tag="a"
                                                    href="#edit"
                                                    onClick={(ev) => {
                                                        ev.preventDefault();
                                                    }}
                                                    >
                                                    <Icon name="repeat"></Icon>
                                                    <span>Generate</span>
                                                    </DropdownItem>
                                                </li>
                                                <li onClick={() => onDeleteClick(item.id)}>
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
                                {/* );
                            })} */}
                            </DataTableBody>
                        </DataTable>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Block>

        <VariableModal modal={view.variable} closeModal={() => toggle("variable")} onSubmit={() => onSubmit()} formData={formData} setFormData={() => setFormData()} />

        <SimpleBar
          className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${view.add ? "content-active" : ""
            }`}
        >
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Add Employee</BlockTitle>
              <BlockDes>
                <p>Select employee to add open shift</p>
              </BlockDes>
            </BlockHeadContent>
          </BlockHead>
          <Block>
            <Row className="g-3">
              <Col size="12">
                <div className="form-control-wrap mb-2">
                  <div className="form-icon form-icon-right">
                    <Icon name="search"></Icon>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    id="default-04"
                    placeholder="Search Name or NIP"
                    onChange={(e) => onFilterChange(e)}
                  />
                </div>
                <DataTable className="card-stretch table-employee-open-shift">
                  <DataTableBody compact>
                    <DataTableHead>
                      <DataTableRow className="nk-tb-col-check">
                        <div className="custom-control custom-control-sm custom-checkbox notext">
                          <input
                            type="checkbox"
                            className="custom-control-input"
                            onChange={() => onCheckboxAll()}
                            id="uid"
                          />
                          <label className="custom-control-label" htmlFor="uid"></label>
                        </div>
                      </DataTableRow>
                      <DataTableRow size="sm">
                        <span className="text-black fw-bold">Employee</span>
                      </DataTableRow>
                    </DataTableHead>
                    {/*Head*/}
                    {employees.map((item) => (
                      <DataTableItem key={item.id}>
                        <DataTableRow className="nk-tb-col-check">
                          <div className="custom-control custom-control-sm custom-checkbox notext">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              defaultChecked={employeeCheckboxes.includes(item.employee_id)}
                              id={item.employee_id}
                              key={Math.random()}
                              onChange={() => onCheckboxSingle(item.employee_id)}
                            />
                            <label className="custom-control-label" htmlFor={item.employee_id}></label>
                          </div>
                        </DataTableRow>
                        <DataTableRow>
                          <label className="" htmlFor={item.employee_id}>
                            <div className="user-card">
                              <UserAvatar
                                theme={item.avatarBg}
                                className="sm"
                                text={findUpper(item.employee_name)}
                                image={item.image}
                              ></UserAvatar>
                              <div className="user-name">
                                <span className="tb-lead">{item.employee_name} <span className="text-muted fw-normal">{item.employee_nip}</span></span>
                                <span className="text-muted fw-normal">{item.position_name}</span>
                              </div>
                            </div>
                          </label>
                        </DataTableRow>
                      </DataTableItem>
                    ))}

                  </DataTableBody>
                </DataTable>
              </Col>

              <Col size="12">
                <Button color="primary" type="button" disabled={isLoadingData} onClick={onCreateSubmit}>
                  {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                </Button>
              </Col>
            </Row>
          </Block>
        </SimpleBar>

        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
        </Content>
    </React.Fragment>
    )
}

export default DocumentView;