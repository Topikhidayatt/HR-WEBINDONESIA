import React, { useState } from "react";

import moment from "moment";
import download from 'downloadjs'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Col, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, UncontrolledDropdown, Modal, ModalBody, Form, Badge } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { usePayslipDetailDataQuery, usePayslipDetailHeaderQuery, usePayslipExportCsvMutation, usePayslipExportExcelMutation } from "./payslipApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar, RSelect } from "../../../components/Component";
import { useRecapitulationGenerateMutation, useRecapitulationImportMutation, useRecapitulationTemplateMutation, useRecapitulationViewQuery } from "../../regional/recapitulation/recapitulationApi";

import "./index.css";

const PayslipSummary = () => {
  const title = 'Payslip';
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = location.state;

  const [sm, updateSm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
  const [isLoadingUpload, setIsLoadingUpload] = useState(false);
  const [modalImport, setModalImport] = useState(false);
  const [filterSearch, setFilterSearch] = useState('');
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const [updateItem, setUpdateItem] = useState();
  const [downloadTemplateApi] = useRecapitulationTemplateMutation();
  const [exportExcelApi] = usePayslipExportExcelMutation();
  const [exportCsvApi] = usePayslipExportCsvMutation();
  const { data: headers } = usePayslipDetailHeaderQuery(id);
  const { data: details, isLoading, isFetching, refetch: refetchDetail } = usePayslipDetailDataQuery({
    id,
    filters: {
      page: currentPage,
      limit: itemPerPage,
      search: filterSearch
    }
  });

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          id,
          filters: {
            search: filterSearch
          }
        });

        download(data, 'payslip.xlsx');
      } else {
        const { data } = await exportCsvApi({
          id,
          filters: {
            search: filterSearch
          }
        });
        download(data, 'payslip.csv');
      }

    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingExport(false);
    }
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetchDetail();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetchDetail();
  };

  const onViewClick = (e, salaryId) => {
    e.preventDefault();
    navigate('/payroll/payslip/detail', { state: { id: salaryId, salaryCompanyId: id } });
  };

  const onBenefitClick = (e, salaryId) => {
    e.preventDefault();
    navigate('/payroll/payslip/benefit', { state: { id: salaryId, salaryCompanyId: id } });
  };

  const handleImport = async (event) => {
		event.preventDefault();
		setIsLoadingUpload(true);

		try {
			const formValues = new FormData();
			formValues.append('file', fileImport);

			await importApi({ id: ids, body: formValues }).unwrap();
			setIsOnProgressWorker(true);
			setProgress(0);
			setProgressText('Waiting');
			setModalImport(false);
			setAlert({
				open: true,
				message: `Recapitulation import has been scheduled`,
				type: 'success',
			});
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setModalImport(false);
			setIsLoadingUpload(false);
		}
	}

  const handleFileChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const fileType = file.type;

			// Add '.xlsx' to the accepted file types
			if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
				// Valid file type
				setFileImport(file);
			} else {
				// Invalid file type, you may want to handle this case accordingly
				console.log('Invalid file type. Please select an image, PDF, or Excel file.');
			}
		}
	};

	const handleDownloadTemplate = async () => {
		setIsLoadingTemplate(true);

		try {
			const { data } = await downloadTemplateApi(ids);
			download(data, 'import-summary.xlsx');
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setIsLoadingTemplate(false);
		}
	}

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
                {title} - {headers && moment(`${headers.salary_company_month}-${headers.salary_company_year}`, 'MM-YYYY').format('MMMM YYYY')}
              </BlockTitle>
              <BlockDes className="text-soft">
                <strong>Total {details?.totalData ?? 0} Employee</strong>
              </BlockDes>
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
                          value={filterSearch}
                          className="form-control"
                          id="default-04"
                          placeholder="Search Name or NIP"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    {headers?.salary_company_done > 0 && (
                      <li>
                        <UncontrolledDropdown>
                          <DropdownToggle tag="a" className="btn btn-light">
                            {isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
                          </DropdownToggle>
                          <DropdownMenu end className="dropdown-menu-xs">
                            <ul className="link-check">
                              <li>
                                <DropdownItem
                                  tag="a"
                                  href="#dropdownitem"
                                  onClick={(ev) => {
                                    ev.preventDefault();
                                    handleExport('csv');
                                  }}
                                >
                                  Export to CSV
                                </DropdownItem>
                              </li>
                            </ul>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </li>
                    )}
                    <li>
                      <Link tag="a" className="btn btn-light" onClick={(e) => {
                        e.preventDefault();
                        setModalImport(true);
                      }}>
                        Update Item
                      </Link>
                    </li>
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
          {(headers != null && !isFetching) ? (
            <>
              <DataTable className="card-stretch">
                <div className="card-inner">
                  <Row>
                    <Col md="3">
                      <small className="tb-head">COMPANY</small>
                      <h5>{headers.company_name}</h5>
                    </Col>
                    <Col md="2">
                      <small className="tb-head">PERIODE</small>
                      <h5>{moment(`${headers.salary_company_year}-${headers.salary_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                    </Col>
                    <Col md="3">
                      <small className="tb-head">TOTAL EMPLOYEE</small>
                      <h5>
                        <span>
                          {headers.salary_company_total_employee}
                        </span>
                        {console.log(headers.salary_company_done)}
                        <span>
                          {` / ${headers?.salary_company_done}`}
                        </span>
                      </h5>
                    </Col>
                  </Row>
                </div>
              </DataTable>
              <DataTable className="card-stretch table-payslip-summary mt-0">
                <DataTableBody>
                  <DataTableHead>
                    <DataTableRow size="sm">
                      <span className="text-dark">Name / Position</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-dark">NIP</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black">Status</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Basic Salary</span>
                    </DataTableRow>
                    {headers?.allowance.map((item, index) => (
                      <DataTableRow size="sm" key={index}>
                        <span className="text-black no-wrap">{item.salary_template_name}</span>
                      </DataTableRow>
                    ))}
                    {headers?.earning.map((item, index) => (
                      <DataTableRow size="sm" key={index}>
                        <span className="text-black no-wrap">{item.salary_template_name}</span>
                      </DataTableRow>
                    ))}
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Rapel</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Reimburse</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">{headers?.company_label_overtime}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">{headers?.company_label_meal_overtime}</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">{headers?.company_label_overtime} Earning</span>
                    </DataTableRow>
                    {headers?.deduction.map((item, index) => (
                      <DataTableRow size="sm" key={index}>
                        <span className="text-black no-wrap">{item.salary_template_name}</span>
                      </DataTableRow>
                    ))}
                    {headers?.insurance.map((item, index) => (
                      <DataTableRow size="sm" key={index}>
                        <span className="text-black no-wrap">{item.salary_template_name}</span>
                      </DataTableRow>
                    ))}
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Pot. Loan</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Pot. Ketidakhadiran</span>
                    </DataTableRow>
                    {headers?.company_deduction.map((item, index) => (
                      <DataTableRow size="sm" key={index}>
                        <span className="text-black no-wrap">{item.salary_template_name}</span>
                      </DataTableRow>
                    ))}
                    {headers?.taxStatus && (
                      <DataTableRow size="sm">
                        <span className="text-black no-wrap">Pot. Pph21</span>
                      </DataTableRow>
                    )}
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Total Deduction</span>
                    </DataTableRow>
                    <DataTableRow size="sm">
                      <span className="text-black no-wrap">Take Home Pay</span>
                    </DataTableRow>
                  </DataTableHead>

                  {/*Head*/}
                  {details?.docs?.map((item) => {
                    return (
                      <DataTableItem key={item.id}>
                        <DataTableRow className="nk-tb-col-tool">
                          <div className="d-flex justify-between">
                            <Link onClick={(ev) => { onViewClick(ev, item.salary_id); }}>
                              <div className="user-card">
                                <UserAvatar
                                  theme={item.avatarBg}
                                  className="sm"
                                  text={findUpper(item.employee_name)}
                                  image={item.image}
                                ></UserAvatar>
                                <div className="user-name">
                                  <span className="tb-lead">{item.employee_name}</span>
                                  <span className="text-muted fw-normal">{item.position_name}</span>
                                </div>
                              </div>
                            </Link>
                            <UncontrolledDropdown>
                              <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                <Icon name="more-h"></Icon>
                              </DropdownToggle>
                              <DropdownMenu end>
                                <ul className="link-list-opt no-bdr">
                                  <li>
                                    <DropdownItem
                                      tag="a"
                                      href="#edit"
                                      onClick={(ev) => {
                                        onViewClick(ev, item.salary_id);
                                      }}
                                    >
                                      <span>View Detail</span>
                                    </DropdownItem>
                                  </li>
                                  <li>
                                    <DropdownItem
                                      tag="a"
                                      href="#edit"
                                      onClick={(ev) => {
                                        onBenefitClick(ev, item.salary_id);
                                      }}
                                    >
                                      <span>View Benefit</span>
                                    </DropdownItem>
                                  </li>
                                </ul>
                              </DropdownMenu>
                            </UncontrolledDropdown>
                          </div>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="text-dark">{item.employee_nip}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text">{item.status_name}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_basic)}</span>
                        </DataTableRow>
                        {item?.allowance?.map((allowance) => (
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(allowance.invoice_earning_value)}</span>
                          </DataTableRow>
                        ))}
                        {item?.earning?.map((earning) => (
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(earning.salary_earning_value)}</span>
                          </DataTableRow>
                        ))}
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_rapel)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_reimburse)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_overtime)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_overtime_meal)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_earning)}</span>
                        </DataTableRow>
                        {item?.deduction?.map((deduction) => (
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(deduction.salary_deduction_value)}</span>
                          </DataTableRow>
                        ))}
                        {item?.insurance?.map((insurance) => (
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(insurance.salary_deduction_value)}</span>
                          </DataTableRow>
                        ))}
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_loan)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_absence_deduction)}</span>
                        </DataTableRow>
                        {item?.company_deduction?.map((company_deduction) => (
                          <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. {formatNumber(company_deduction.salary_deduction_value)}</span>
                          </DataTableRow>
                        ))}
                        {headers?.taxStatus && (
                          <>
                            <DataTableRow size="sm">
                              <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_tax)}</span>
                            </DataTableRow>
                          </>
                        )}
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_deduction)}</span>
                        </DataTableRow>
                        <DataTableRow size="sm">
                          <span className="sub-text no-wrap">Rp. {formatNumber(item.salary_total)}</span>
                        </DataTableRow>
                      </DataTableItem>
                    );
                  })}
                </DataTableBody>

                {details?.docs?.length == 0 && <div className="card-inner py-2">
                  <div className="text-center">
                    <span className="text-silent">No payslips generated</span>
                  </div>
                </div>}
              </DataTable>
            </>
          ) : (
            <div className="d-flex w-100 justify-content-center py-5">
              <Spinner color="dark" />
            </div>
          )}

          <div className="card-inner py-2">
            <div className="d-flex justify-between">
              {!isLoading && details?.docs?.length > 0 && (
                <>
                  <PaginationComponent
                    itemPerPage={details?.limit}
                    totalItems={details?.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                  <div>
                    <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (details?.totalData) ? (details?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(details?.totalData ?? 0) : 0}</span>
                    <UncontrolledDropdown>
                      <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                        <Icon name="chevron-down"></Icon>
                      </DropdownToggle>
                      <DropdownMenu end className="dropdown-menu-xs">
                        <ul className="link-check">
                          <li>
                            <span>Show</span>
                          </li>
                          <li className={itemPerPage === 20 ? "active" : ""}>
                            <DropdownItem
                              tag="a"
                              href="#dropdownitem"
                              onClick={(ev) => {
                                ev.preventDefault();
                                onLimitChange(20);
                              }}
                            >
                              20
                            </DropdownItem>
                          </li>
                          <li className={itemPerPage === 100 ? "active" : ""}>
                            <DropdownItem
                              tag="a"
                              href="#dropdownitem"
                              onClick={(ev) => {
                                ev.preventDefault();
                                onLimitChange(100);
                              }}
                            >
                              100
                            </DropdownItem>
                          </li>
                        </ul>
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                </>
              )}

            </div>
          </div>
        </Block>

        <Modal isOpen={modalImport} toggle={() => setModalImport(false)} className="modal-dialog-centered" size="md">
					<ModalBody>
						<a
							href="#cancel"
							onClick={(ev) => {
								ev.preventDefault();
								setModalImport(false);
							}}
							className="close"
						>
							<Icon name="cross-sm"></Icon>
						</a>
						<div className="p-2">
							<h5 className="title">Update Item</h5>
							<div className="mt-4">
								<Form className="row gy-4" onSubmit={handleImport}>
									<Col md="12">
										<div className="form-group">
											<label className="form-label">Item Name</label>
											<RSelect
											options={[
												{value: 'deduction', label: 'Deduction'},
												{value: 'insurance', label: 'Insurance'}
											]}
											// value={updateItem}
											onChange={(e) => setUpdateItem(e.value)}
											/>
										</div>
									</Col>
									{updateItem === 'deduction' && (
										<Col md="12">
											<div className="form-group">
											<label className="form-label">Deduction</label>
											<RSelect
											options={[
												{value: '1', label: 'Tunjangan Transport'}
											]}
											/>
											</div>
										</Col>
									)}
									{updateItem === 'insurance' && (
										<Col md="12">
											<div className="form-group">
											<label className="form-label">Insurance</label>
											<RSelect
											options={[
												{value: '1', label: 'Manulife'}
											]}
											/>
											</div>
										</Col>
									)}
									<Col md="12">
										<div className="form-group">
											<div className="d-flex flex-row justify-content-between">
												<label className="form-label">Document</label>
												<div>
													{isLoadingTemplate ? <Spinner size="sm" /> : <Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
														Download Template
													</Badge>}
												</div>
											</div>
											<div className="form-control-wrap">
												<div className="form-file">
													<input required type="file" accept=".xlsx" className="btn btn-outline-light w-100" id="customMultipleFiles" onChange={handleFileChange} />
												</div>
											</div>
										</div>
									</Col>
									<Col size="12">
										<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
											<li>
												<Button color="primary" size="md" type="submit" disabled={isLoadingUpload}>
													{isLoadingUpload ? <Spinner color="light" size={"sm"} /> : "Submit"}
												</Button>
											</li>
											<li>
												<Button
													onClick={(ev) => {
														ev.preventDefault();
														setModalImport(false);
													}}
													className="link link-light"
												>
													Cancel
												</Button>
											</li>
										</ul>
									</Col>
								</Form>
							</div>
						</div>
					</ModalBody>
				</Modal>
      </Content>
    </React.Fragment>
  );
};

export default PayslipSummary;
