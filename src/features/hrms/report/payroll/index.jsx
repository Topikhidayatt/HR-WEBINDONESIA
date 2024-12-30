import React, { useEffect, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ColumnList from "./ColumnList";
import { payrollCols } from "./columns";
import CreateReport from "./CreateReport";
import Head from "../../../../layout/head/Head";
import { formatNumber } from "../../../../utils/utils";
import Content from "../../../../layout/content/Content";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useReportPayrollExportMutation, useReportPayrollViewMutation, useReportPayrollExportBankFormatMutation } from "./reportPayrollApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent } from "../../../../components/Component";

import "./index.css";

const PayrollReport = () => {
	const title = 'Payroll Report';

	const [payrolls, setPayrolls] = useState({});
	const [isReportSend, setIsReportSend] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ add: false, columns: false });
	const [columns, setColumns] = useState(JSON.parse(JSON.stringify(payrollCols)))
	const [formData, setFormData] = useState({
		periode: new Date(),
		company: null,
		group: null,
		bank: null,
		branch: [],
		position: [],
		employee: [],
	});

	const [exportReportPayrollApi] = useReportPayrollExportMutation();
	const [exportReportBankFormatApi] = useReportPayrollExportBankFormatMutation();
	const [reportPayrollApi] = useReportPayrollViewMutation();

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
		if (payrolls?.totalData > 0) {
			onFilterApplied();
		}
	}, [currentPage, itemPerPage]);

	// toggle function to view product details
	const toggle = (type) => {
		setView({
			columns: type === "columns" ? true : false,
			add: type === "add" ? true : false,
		});
	};

	const onFilterApplied = async (page = null) => {
		try {
			setIsLoadingData(true);

			const body = {
				periode: moment(formData.periode).format('Y-MM-01'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			if (formData.bank != null) {
				body.bank = formData.bank.value;
			}

			const { data: praInvoices } = await reportPayrollApi({
				filters: {
					page: page ?? currentPage,
					limit: itemPerPage,
				},
				body,
			}).unwrap();

			setPayrolls(praInvoices)
			setIsReportSend(true);
		} catch (err) {
			setAlert({
				open: true,
				message: err?.data?.message ?? err.message,
				type: 'danger',
			})
			setIsReportSend(false);
		} finally {
			if (view.add || view.columns) {
				toggle();
			}
			setIsLoadingData(false);
		}
	};

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				periode: moment(formData.periode).format('Y-MM-01'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			if (formData.bank != null) {
				body.bank = formData.bank.value;
			}

			if (type == 'excel') {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'excel'
				});
				download(data, 'payroll-report.xlsx');
			} else {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'csv'
				});
				download(data, 'payroll-report.csv');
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

	const handleExportBankFormat = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				periode: moment(formData.periode).format('Y-MM-01'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			if (formData.bank != null) {
				body.bank = formData.bank.value;
			}

			if (type == 'excel') {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'excel'
				});
				download(data, 'payroll-report-bank-format.xlsx');
			} else {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'csv'
				});
				download(data, 'payroll-report-bank-format.csv');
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

	const onLimitChange = async (value) => {
		setItemPerPage(value);
	}

	const onPageChange = async (pageNumber) => {
		setCurrentPage(pageNumber);
	};

	const resetFilter = () => {
		setIsReportSend(false);
		setFormData({
			periode: new Date(),
			company: null,
			group: null,
			bank: null,
			branch: [],
			position: [],
			employee: [],
		});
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
							{isReportSend && (
								<ul className="nk-block-tools g-3">
									<li className="nk-block-tools-opt">
										<Button color="danger" className="btn-text" onClick={() => resetFilter()}>
											Reset Report
										</Button>
									</li>
								</ul>
							)}
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && (
						<UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>
					)}
				</BlockHead>

				<Block>
					{isReportSend ? (
						<>
							<div className="card-stretch">
								<div className="card card-bordered border-bottom-0">
									<div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
										<div className="card-title-group mx-1">
											<div className="card-tools">
												<ul className="nk-block-tools g-3">
													<li>
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="btn btn-sm btn-success" disabled={isLoadingExport}>
																{isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
															</DropdownToggle>
															<DropdownMenu className="dropdown-menu">
																<ul className="link-check">
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#dropdownitem"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleExport('excel');
																			}}
																		>
																			Export to Excel
																		</DropdownItem>
																	</li>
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
																	{formData.bank != null && (
																		<>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleExportBankFormat('excel');
																					}}
																				>
																					Export to {formData.bank.label} Format Excel
																				</DropdownItem>
																			</li>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleExportBankFormat('csv');
																					}}
																				>
																					Export to {formData.bank.label} Format CSV
																				</DropdownItem>
																			</li>
																		</>
																	)}
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</li>
												</ul>
											</div>
											<div className="card-tools">
												<Button className="btn-light btn-sm me-2" onClick={() => toggle('columns')}>Columns</Button>
												<Button className="btn-primary btn-sm" onClick={() => toggle('add')}>Filter</Button>
											</div>
										</div>
									</div>
								</div>
								<DataTable className="table-report-payroll mt-0">
									<DataTableBody compact>
										<DataTableHead>
											{payrolls.headers?.map((item, idx) => (
												<DataTableRow size="sm" key={idx}>
													<span className="text-black fw-bold no-wrap">{item}</span>
												</DataTableRow>
											))}
										</DataTableHead>
										{/*Head*/}
										{!isLoadingData && payrolls?.values?.map((row, id) => {
											return (
												<>
													<DataTableItem key={id}>
														{row.map((column) => {
															return (
																<DataTableRow>
																	<span className="tb-lead no-wrap">{column ?? '-'}</span>
																</DataTableRow>
															)
														})}
													</DataTableItem>
												</>
											);
										})}
									</DataTableBody>
									<div className="card-inner py-2">
										<div className="text-center">
											{isLoadingData && <Spinner />}
											{payrolls?.values?.length == 0 && <span className="text-silent">No employee found</span>}
										</div>
									</div>
								</DataTable>
								<div className="mt-4 d-flex justify-between">
									{payrolls?.values?.length > 0 && (
										<>
											<PaginationComponent
												itemPerPage={payrolls.limit}
												totalItems={payrolls.totalData}
												paginate={onPageChange}
												currentPage={currentPage}
											/>
											<div>
												<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (payrolls?.totalData) ? formatNumber(payrolls?.totalData) : (itemPerPage * currentPage)} from {formatNumber(payrolls?.totalData ?? 0)}</span>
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
						</>
					) : (
						<>
							<Block className="mt-5">
								<div className="justify-center flex-column align-center">
									<div className="nk-block-image w-200px">
										<EmptyIcon />
									</div>
									<BlockContent>
										<div className="nk-block-content-head pb-4 px-lg-4 text-center mt-4">
											<h5>Create your Report!</h5>
											<p className="text-soft">
												Create payroll report.
											</p>
										</div>
									</BlockContent>
									<BlockContent className="flex-shrink-0">
										<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
											Create Report
										</Button>
									</BlockContent>
								</div>
							</Block>
						</>
					)}
				</Block>

				<CreateReport
					open={view.add}
					formData={formData}
					setFormData={setFormData}
					onSubmit={onFilterApplied}
					isLoading={isLoadingData}
				/>

				<ColumnList
					open={view.columns}
					onSubmit={onFilterApplied}
					columns={columns}
					setColumns={setColumns}
					isLoading={isLoadingData}
				/>
				{(view.add || view.columns) && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	);
};
export default PayrollReport;
