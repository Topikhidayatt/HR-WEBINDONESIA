import React, { Suspense, useEffect, useMemo, useState } from "react";

import download from 'downloadjs';
import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./addModal";
import EmployeeActiveList from './active';
import AddBulkModal from "./addBulkModal";
import ActivateModal from "./activateModal";
import Head from "../../../layout/head/Head";
import EmployeeNonactiveList from "./nonactive";
import UpdateBulkModal from "./updateBulkModal";
import DeactivateModal from "./deactivateModal";
import Content from "../../../layout/content/Content";
import { useCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useEmployeeExportCsvMutation, useEmployeeExportExcelMutation } from "./active/employeeApi";
import { useEmployeeNonactiveExportCsvMutation, useEmployeeNonactiveExportExcelMutation } from './nonactive/employeeNonactiveApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, Icon, RSelect } from "../../../components/Component";

import './style.css';

const EmployeeList = () => {
	const title = 'Employee';

	const [positions, setPositions] = useState([]);
	const [sm, updateSm] = useState(false);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterCompTemp, setFilterCompTemp] = useState(null);
	const [filterPos, setFilterPos] = useState([]);
	const [filterComp, setFilterComp] = useState({});
	const [filterSearch, setFilterSearch] = useState("");
	const [activePage, setActivePage] = useState("actived");
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})
	const [modal, setModal] = useState({
		updatebulk: false,
		add: false,
		addbulk: false,
		activate: false,
		deactivate: false,
	});

	const { data: companies } = useCompanyMiscAdminQuery();
	const [exportEmployeeActiveExcelApi] = useEmployeeExportExcelMutation();
	const [exportEmployeeActiveCsvApi] = useEmployeeExportCsvMutation();
	const [exportEmployeeNonactiveExcelApi] = useEmployeeNonactiveExportExcelMutation();
	const [exportEmployeeNonactiveCsvApi] = useEmployeeNonactiveExportCsvMutation();

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSearchChanges.cancel();
		};
	});

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			let apiFunc, fileName;

			if (activePage === 'actived') {
				apiFunc = type === 'excel' ? exportEmployeeActiveExcelApi : exportEmployeeActiveCsvApi;
				fileName = type === 'excel' ? 'employee.xlsx' : 'employee.csv';
			} else {
				apiFunc = type === 'excel' ? exportEmployeeNonactiveExcelApi : exportEmployeeNonactiveCsvApi;
				fileName = type === 'excel' ? 'employee-nonactive.xlsx' : 'employee-nonactive.csv';
			}

			const { data } = await apiFunc({
				position: filterPos?.map((pos) => pos.value) ?? null,
				company: filterComp?.value ?? null,
				search: filterSearch
			});
			download(data, fileName);
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			});
		} finally {
			setIsLoadingExport(false);
		}
	};

	const onFilterCompanyChange = (val) => {
		setFilterCompTemp(val);
		setPositions(val.positions);
		setFilterPos([]);
	}

	const onFilterDropdownApply = () => {
		setFilterPos(filterPosTemp);
		setFilterComp(filterCompTemp);
	}

	const onFilterDropdownReset = () => {
		setPositions([]);
		setFilterPos([]);
		setFilterPosTemp([]);
		setFilterComp(null);
		setFilterCompTemp(null);
	}

	const closeModal = () => {
		setModal({ add: false })
	};

	const closeAddBulk = () => {
		setModal({ addbulk: false })
	};

	const closeUpdateBulk = () => {
		setModal({ updatebulk: false })
	};

	const closeDeactivate = () => {
		setModal({ deactivate: false })
	};

	const closeActivate = () => {
		setModal({ activate: false })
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
											<UncontrolledDropdown>
												<DropdownToggle tag="a" className="btn btn-light">
													<span>More</span>
													<Icon name="chevron-down"></Icon>
												</DropdownToggle>
												<DropdownMenu className="dropdown-menu">
													<ul className="link-check">
														{activePage == 'actived' ? (
															<>
																<li>
																	<DropdownItem
																		tag="a"
																		href="#dropdownitem"
																		onClick={(ev) => {
																			ev.preventDefault();
																			setModal({ updatebulk: true })
																		}}
																	>
																		Mass Update Data
																	</DropdownItem>
																</li>
																<li>
																	<DropdownItem
																		tag="a"
																		href="#dropdownitem"
																		onClick={(ev) => {
																			ev.preventDefault();
																			setModal({ deactivate: true })
																		}}
																	>
																		Mass Deactivate
																	</DropdownItem>
																</li>
															</>
														) : (
															<li>
																<DropdownItem
																	tag="a"
																	href="#dropdownitem"
																	onClick={(ev) => {
																		ev.preventDefault();
																		setModal({ activate: true })
																	}}
																>
																	Mass Activate
																</DropdownItem>
															</li>
														)}

													</ul>
												</DropdownMenu>
											</UncontrolledDropdown>
										</li>
										{activePage == 'actived' &&
											<li>
												<UncontrolledDropdown>
													<DropdownToggle tag="a" className="btn btn-primary">
														<span>Add Employee</span>
														<Icon name="chevron-down"></Icon>
													</DropdownToggle>
													<DropdownMenu end className="dropdown-menu">
														<ul className="link-check">
															<li>
																<DropdownItem
																	tag="a"
																	href="#dropdownitem"
																	onClick={(ev) => {
																		ev.preventDefault();
																		setModal({ add: true })
																	}}
																>
																	Add New Employee
																</DropdownItem>
															</li>
															<li>
																<DropdownItem
																	tag="a"
																	href="#dropdownitem"
																	onClick={(ev) => {
																		ev.preventDefault();
																		setModal({ addbulk: true })
																	}}
																>
																	Import New Employee
																</DropdownItem>
															</li>
														</ul>
													</DropdownMenu>
												</UncontrolledDropdown>
											</li>
										}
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
					<DataTable className="card-stretch">
						<div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
							<div className="card-title-group mx-1">
								<div className="card-tools">
									<div className="border rounded" style={{ padding: '5px' }}>
										<Button className="btn-sm" color={activePage == 'actived' && 'light'} onClick={() => setActivePage('actived')}>Active</Button>
										<Button className="btn-sm" color={activePage == 'non-actived' && 'light'} onClick={() => setActivePage('non-actived')}>Non-Active</Button>
									</div>
								</div>
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, positions: company.positions }))}
														className="w-250px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => onFilterCompanyChange(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isMulti
														isDisabled={positions.length == 0}
														options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
														className="w-200px"
														placeholder="Filter Position"
														value={filterPosTemp}
														onChange={(val) => setFilterPosTemp(val)}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterPosTemp.length == 0 && !filterCompTemp}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{console.log(filterComp)}
														{(filterPos.length > 0 || filterComp) && (
															<Button
																color="danger"
																outline
																className="btn ms-1"
																onClick={() => onFilterDropdownReset()}
															>
																Reset
															</Button>
														)}
													</span>
												</div>
											</div>
										</li>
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
										<li>
											<div className="form-control-wrap">
												<div className="form-icon form-icon-right">
													<Icon name="search"></Icon>
												</div>
												<input
													type="text"
													className="form-control"
													id="default-04"
													placeholder="Search Name or NIP"
													onChange={filterSearchChanges}
												/>
											</div>
										</li>
									</ul>
								</div>
							</div>
						</div>

						{activePage == 'actived' ? (
							<Suspense fallback={(
								<div className="text-center align-cente">
									<Spinner />
								</div>
							)}>
								<EmployeeActiveList company={filterComp} position={filterPos} search={filterSearch} />
							</Suspense>
						) : (
							<Suspense fallback={(
								<div className="text-center align-cente">
									<Spinner />
								</div>
							)}>
								<EmployeeNonactiveList company={filterComp} position={filterPos} search={filterSearch} />
							</Suspense>
						)}
					</DataTable>
				</Block>
			</Content>
			<AddModal
				modal={modal.add}
				closeModal={closeModal}
			/>
			<AddBulkModal
				modal={modal.addbulk}
				closeModal={closeAddBulk}
			/>
			<UpdateBulkModal
				modal={modal.updatebulk}
				closeModal={closeUpdateBulk}
			/>
			<DeactivateModal
				modal={modal.deactivate}
				closeModal={closeDeactivate}
			/>
			<ActivateModal
				modal={modal.activate}
				closeModal={closeActivate}
			/>
		</React.Fragment>
	);
};

export default EmployeeList;