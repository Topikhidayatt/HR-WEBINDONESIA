import React, { useEffect, useState } from "react";

import moment from 'moment';
import { Link, useLocation } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown, Modal, ModalBody, Badge, Form } from "reactstrap";

import Head from "../../../layout/head/Head";
import { usePph21SummaryQuery } from "./pph21Api";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar, RSelect, Button } from "../../../components/Component";

const PphSummary = () => {
    const title = 'Pph21 Summary';
    const location = useLocation();
    const { id } = location.state;

    const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
    const [isLoadingUpload, setIsLoadingUpload] = useState(false);
    const [modalImport, setModalImport] = useState(false);
    const [updateItem, setUpdateItem] = useState();
    const [header, setHeader] = useState({});
    const [detail, setDetail] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    });

    const { data: pph21, isLoading, isFetching, refetch } = usePph21SummaryQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
        }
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

    useEffect(() => {
        if (pph21) {
            setHeader(pph21.header);
            setDetail(pph21.detail);
        }
    }, [pph21]);

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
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
                                {title}
                            </BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                        <ul className="nk-block-tools g-3">
                            <li>
                            <Link tag="a" className="btn btn-light" onClick={(e) => {
                                e.preventDefault();
                                setModalImport(true);
                            }}>
                                Update Item
                            </Link>
                            </li>
                        </ul>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>

                <Block>
                    {(header != null && !isFetching) ? (
                        <>
                            <DataTable className="card-stretch">
                                <div className="card-inner">
                                    <Row>
                                        <Col md="3">
                                            <small className="tb-head">COMPANY</small>
                                            <h5>{header.company_name}</h5>
                                        </Col>
                                        <Col md="2">
                                            <small className="tb-head">PERIODE</small>
                                            <h5>{moment(`${header.invoice_company_year}-${header.invoice_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                                        </Col>
                                        <Col md="3">
                                            <small className="tb-head">TOTAL EMPLOYEE</small>
                                            <h5>
                                                <span>
                                                    {header.invoice_company_total_employee}
                                                </span>
                                                {header.invoice_company_total_done > 0 ? <span>
                                                    {` / ${header?.invoice_company_total_done}`}
                                                </span> : ''}
                                            </h5>
                                        </Col>
                                    </Row>
                                </div>
                            </DataTable>
                            <DataTable className="card-stretch mt-0 table-payslip-summary">
                                <DataTableBody>
                                    <DataTableHead>
                                        <DataTableRow size="lg" style={{ width: '1000px' }}>
                                            <span className="text-dark">Name / Position</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">NIP</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">Group</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">Branch</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black">Status</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Start Join</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Basic Salary</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Wage</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Total Earning</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Rapel</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Uang Muka</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">THR</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Earning Yearly</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">JKM</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">JKK</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">BPJS Kes.</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Pot. Absen</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">B jabatan</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">JP</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">JHT</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Pend. Nett</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">PTKP</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">PKP</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Total Pph21</span>
                                        </DataTableRow>
                                    </DataTableHead>
                                    {detail?.docs?.map((item) => {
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
                                                    </div>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="text-dark">{item.employee_nip}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text">{item.company_group_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">{item.branch_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text">{item.status_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">{moment(item.employee_start_join, 'YYYY-MM-DD').format('DD MMMM YYYY')}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_basic_salary)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_wage)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_earning)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_rapel)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_uang_muka)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_thr)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_total_earning)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jkm)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jkk)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_bpjs_kesehatan)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_absent)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_bjabatan)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jp)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jht)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_net)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_ptkp)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_pkp)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_21)}</span>
                                                </DataTableRow>
                                            </DataTableItem>
                                        );
                                    })}
                                </DataTableBody>

                                {detail?.docs?.length == 0 && (
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            <span className="text-silent">No pph21 generated</span>
                                        </div>
                                    </div>
                                )}
                            </DataTable>
                        </>
                    ) : (
                        <div className="d-flex w-100 justify-content-center py-5">
                            <Spinner color="dark" />
                        </div>
                    )}

                    <div className="card-inner py-2">
                        <div className="text-center">
                            {detail?.docs?.length == 0 && <span className="text-silent">No prainvoice employee found</span>}
                        </div>
                        <div className="d-flex justify-between">
                            {!isLoading && detail?.docs?.length > 0 && (
                                <PaginationComponent
                                    itemPerPage={detail?.limit}
                                    totalItems={detail?.totalData}
                                    paginate={onPageChange}
                                    currentPage={currentPage}
                                />
                            )}
                            <div>
                                <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (detail?.totalData) ? (detail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(detail?.totalData ?? 0) : 0}</span>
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
												{value: 'thr', label: 'THR'},
												{value: 'absence_deduction', label: 'Absence Deduction'}
											]}
											// value={updateItem}
											onChange={(e) => setUpdateItem(e.value)}
											/>
										</div>
									</Col>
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
    )

}


export default PphSummary; 