import React, { useEffect, useState } from "react";

import download from "downloadjs";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ColumnList from "./ColumnList";
import CreateReport from "./CreateReport";
import { prainvoiceCols } from "./columns";
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useScheduleExportCsvMutation, useScheduleExportExcelMutation, useScheduleListQuery } from "./scheduleApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../components/Component";

import "./index.css";

const ReportPayroll = () => {
	const title = 'Pra-Invoice Report';

	const [isReportSend, setIsReportSend] = useState(false);
	const [reportList, setReportList] = useState(false);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ edit: false, add: false, details: false });
	const [columns, setColumns] = useState(prainvoiceCols)
	const [formData, setFormData] = useState({
		periode: new Date(),
		company: null,
		group: null,
		branch: [],
		position: [],
		employee: [],
	});

	const [exportExcelScheduleApi] = useScheduleExportExcelMutation();
	const [exportCsvScheduleApi] = useScheduleExportCsvMutation();
	const { data: schedules, isLoading, refetch } = useScheduleListQuery({});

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
	}, [alert, reportList]);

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
			if (type == 'excel') {
				const { data } = await exportExcelScheduleApi({});

				download(data, 'schedule.xlsx');
			} else {
				const { data } = await exportCsvScheduleApi({});
				download(data, 'schedule.csv');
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

	const resetFilter = () => {
		setIsReportSend(false);
		setFormData({
			periode: new Date(),
			company: null,
			group: null,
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
							{reportList && (
								<ul className="nk-block-tools g-3">
									<li className="nk-block-tools-opt">
										<Button color="primary" className="btn-text" onClick={() => {
											toggle("add");
										}}>
											Create Report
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
					{true ? (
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
												<Button className="btn-icon btn-trigger" onClick={() => toggle('columns')}><Icon name="view-col" /></Button>
											</div>
										</div>
									</div>
								</div>
								<DataTable className="table-schedule mt-0">
									<DataTableBody compact>
										<DataTableHead>
											<DataTableRow size="sm">
												<div className="d-flex align-center">
													<div className="ms-1">
														<span className="text-black fw-bold no-wrap">Employee Name</span>
													</div>
												</div>
											</DataTableRow>
											{columns?.map((item, idx) => (
												<DataTableRow size="sm" key={idx}>
													<span className="text-black fw-bold no-wrap">{item.name}</span>
												</DataTableRow>
											))}
										</DataTableHead>
										{/*Head*/}
										{schedules?.docs?.map((item, scidx) => {
											return (
												<DataTableItem key={scidx}>
													<DataTableRow>
														<span className="tb-lead no-wrap">{item.employee_name}</span>
													</DataTableRow>
													{columns?.map((item, idx) => (
														<>
															<DataTableRow size="lg" key={idx}>
																<span className="tb-lead no-wrap">Test Data</span>
															</DataTableRow >
														</>
													))}
												</DataTableItem>
											);
										})}
									</DataTableBody>
									{schedules?.docs.length == 0 && (
										<div className="card-inner text-center">
											<span className="text-silent">No employee found</span>
										</div>
									)}
								</DataTable>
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
										<div className="nk-block-content-head pb-4 px-lg-4 text-center">
											<h5>Create your Report!</h5>
											<p className="text-soft">
												Create prainvoice report.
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
					setReportList={setReportList}
					isLoading={isLoadingData}
				/>

				<ColumnList
					open={view.columns}
					// onSubmit={onFilterApplied}
					columns={columns}
					setColumns={setColumns}
					isLoading={isLoadingData}
				/>
				{(view.add || view.columns) && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	);
};
export default ReportPayroll;
