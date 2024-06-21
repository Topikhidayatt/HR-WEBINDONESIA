import React, { useEffect, useState } from "react";

import download from "downloadjs";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/Utils";
import Content from "@layout/content/Content";
import { PaginationComponent } from "@components/Component";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "@components/Component";

import ColumnList from "./ColumnList";
import { employeeCols } from "./Columns";
import CreateReport from "./CreateReport";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useLazyCompanySettingsQuery } from "../../../../utils/miscHrmsApi";
import { useReportEmployeeExportCsvMutation, useReportEmployeeExportExcelMutation, useReportEmployeeViewMutation } from "./reportEmployeeApi";

import "./index.css";

const ReportEmployee = () => {
	const title = 'Employee Report';

	const [employees, setEmployees] = useState([]);
	const [columns, setColumns] = useState(JSON.parse(JSON.stringify(employeeCols)));
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [isReportSend, setIsReportSend] = useState(false);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ add: false, columns: false });
	const [formData, setFormData] = useState({
		type: 'active',
		company: null,
		group: null,
		branch: [],
		position: [],
		employee: [],
		joinDate: new Date(),
		endDate: new Date(),
	});

	const [exportExcelReportEmployeeApi] = useReportEmployeeExportExcelMutation();
	const [exportCsvReportEmployeeApi] = useReportEmployeeExportCsvMutation();
	const [getCompanySettingsApi] = useLazyCompanySettingsQuery();
	const [reportEmployeeApi] = useReportEmployeeViewMutation();

	const getCompanySettings = async () => {
		try {
			const { data } = await getCompanySettingsApi(formData.company.value);

			const dataColumns = JSON.parse(JSON.stringify(employeeCols));

			const generateFields = (items, type) =>
				items.map(item => ({
					label: item[`${type}_name`],
					field: `${type}_${item[`${type}_id`]}`
				}));

			const newColumns = dataColumns.map((item) => {
				if (item.id === 6) {
					item.columns.push(
						...generateFields(data.insurances, 'insurance'),
						...generateFields(data.allowances, 'allowance'),
						...generateFields(data.deductions, 'deduction')
					);
				}
				return item;
			});

			setColumns(newColumns);
		} catch (error) {
			console.error('uncaught error get company settings', error);
		}
	}

	useEffect(() => {
		if (isReportSend && formData.company?.value != undefined) {
			getCompanySettings();
		}
	}, [isReportSend, formData.company?.value]);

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

	// toggle function to view product details
	const toggle = (type) => {
		setView({
			columns: type === "columns" ? true : false,
			add: type === "add" ? true : false,
		});
	};

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				type: formData.type,
				company: formData.company.value,
				columns: columns.flatMap((item) => item.columns).filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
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

			if (type == 'excel') {
				const { data } = await exportExcelReportEmployeeApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
				});
				download(data, 'employee-report.xlsx');
			} else {
				const { data } = await exportCsvReportEmployeeApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
				});
				download(data, 'employee-report.csv');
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

	const onFilterApplied = async (page = null) => {
		try {
			setIsLoadingData(true);

			if (page != null) setCurrentPage(page);

			const body = {
				type: formData.type,
				company: formData.company.value,
				columns: columns.flatMap((item) => item.columns).filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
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

			const { data: employees } = await reportEmployeeApi({
				filters: {
					page: page ?? currentPage,
					limit: itemPerPage,
				},
				body,
			}).unwrap();

			setEmployees(employees);
			setIsReportSend(true);
		} catch (err) {
			setAlert({
				open: true,
				message: err?.data?.data ?? err.message,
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

	const resetFilter = () => {
		setIsReportSend(false);
		setColumns(JSON.parse(JSON.stringify(employeeCols)));
		setFormData({
			type: 'active',
			company: null,
			group: null,
			branch: [],
			position: [],
			employee: [],
			joinDate: new Date(),
			endDate: new Date(),
		});
	}

	useEffect(() => {
		if (employees?.totalData > 0) {
			onFilterApplied();
		}
	}, [currentPage, itemPerPage]);

	const onLimitChange = (value) => {
		setItemPerPage(value);
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
	};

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
															<DropdownMenu className="dropdown-menu-xs">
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
								<DataTable className="table-report-employee mt-0">
									<DataTableBody compact>
										<DataTableHead>
											{employees.headers?.map((item, idx) => (
												<DataTableRow size="sm" key={idx}>
													<span className="text-black fw-bold no-wrap">{item}</span>
												</DataTableRow>
											))}
										</DataTableHead>
										{/*Head*/}
										{!isLoadingData && employees?.values?.map((row, id) => {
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
											{employees?.values?.length == 0 && <span className="text-silent">No employee found</span>}
										</div>
									</div>
								</DataTable>
								<div className="mt-4 d-flex justify-between">
									{employees?.totalPage > 1 && (
										<>
											<PaginationComponent
												itemPerPage={employees.limit}
												totalItems={employees.totalData}
												paginate={onPageChange}
												currentPage={currentPage}
											/>
											<div>
												<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {formatNumber(employees?.totalData ?? 0)}</span>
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
												Create employee report.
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
					toggle={toggle}
					alert={setAlert}
					formData={formData}
					setFormData={setFormData}
					isLoading={isLoadingData}
					onSubmit={onFilterApplied}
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
export default ReportEmployee;
