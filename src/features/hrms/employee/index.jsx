import React, { Suspense, useEffect, useMemo, useState } from "react";

import moment from "moment";
import download from 'downloadjs';
import { debounce } from 'lodash';
import { useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import CreateModal from "./addModal";
import EmployeeActiveList from './active';
import Head from "../../../layout/head/Head";
import DeactiveModal from "./deactivateModal";
import useAccess from "../../../utils/access";
import ReactivateModal from "./reactivateModal";
import EmployeeNonactiveList from "./nonactive";
import CreateBulkModal from "./CreateBulkModal";
import UpdateBulkModal from "./updateBulkModal";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useRequestCreateMutation } from "../inbox/requests/requestApi";
import { useEmployeeCreateMutation, useEmployeeExportCsvMutation, useEmployeeExportExcelMutation } from "./active/employeeApi";
import { useEmployeeNonactiveExportCsvMutation, useEmployeeNonactiveExportExcelMutation } from './nonactive/employeeNonactiveApi';
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, Icon, RSelect } from "../../../components/Component";

import './style.css';

const EmployeeList = () => {
	const title = 'Employee';
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [refetch, setRefetch] = useState(false);
	const [branches, setBranches] = useState([]);
	const [positions, setPositions] = useState([]);
	const [isLoadingCreate, setIsLoadingCreate] = useState(false);
	const [isLoadingRequest, setIsLoadingRequest] = useState(false);
	const [filterCompTemp, setFilterCompTemp] = useState(null);
	const [filterBranchTemp, setFilterBranchTemp] = useState([]);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterEssTemp, setFilterEssTemp] = useState(null);
	const [filterComp, setFilterComp] = useState({});
	const [filterBranch, setFilterBranch] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
	const [filterEss, setFilterEss] = useState(null);
	const [filterSearch, setFilterSearch] = useState("");
	const [activePage, setActivePage] = useState("actived");
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formRequest, setFormRequest] = useState({ company: null, title: '', file: null, type: null });
	const [formEmployee, setFormEmployee] = useState({
		name: '',
		nip: null,
		gender: '',
		religion: '',
		birthplace: '',
		birthdate: null,
		ktp: '',
		kk: '',
		ptkp: '',
		npwp: '',
		phone: '',
		email: '',
		address: '',
		company: null,
		group: null,
		branch: null,
		subbranch: null,
		position: null,
		joinDate: null,
		startContractDate: null,
		endContractDate: null,
	})
	const [modal, setModal] = useState({
		create: false,
		updateBulk: false,
		createBulk: false,
		activate: false,
		deactivate: false,
	});

	const { data: companies } = useCompanyMiscListQuery();
	const [createRequestApi] = useRequestCreateMutation();
	const [createEmployeeApi] = useEmployeeCreateMutation();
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

	const handleRequestSubmit = async (submitData) => {
		try {
			setIsLoadingRequest(true);
			const { title, file, type, company } = submitData;

			const formValues = new FormData();
			formValues.append('company', company.value);
			formValues.append('title', title);
			formValues.append('file', file);
			formValues.append('type', type);

			await createRequestApi(formValues).unwrap();

			setAlert({
				open: true,
				message: 'Requests has been created!',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			setRefetch(true);
			setIsLoadingRequest(false);
			closeModal();
		}
	}

	const handleCreateSubmit = async (submitData) => {
		try {
			setIsLoadingCreate(true);

			const { data } = await createEmployeeApi({
				name: submitData.name,
				nip: submitData.nip != '' || submitData.nip != null ? submitData.nip : null,
				gender: submitData.gender.value,
				religion: submitData.religion.value,
				birthplace: submitData.birthplace,
				birthdate: moment(submitData.birthdate).format('Y-MM-DD'),
				ktp: submitData.ktp,
				kk: submitData.kk,
				status: submitData.ptkp.value,
				npwp: submitData.npwp,
				phone: submitData.phone,
				email: submitData.email,
				address: submitData.address,
				company: submitData.company.value,
				group: submitData.group.value,
				branch: submitData.branch.value,
				subBranch: submitData.subBranch?.value ?? null,
				position: submitData.position.value,
				join: moment(submitData.joinDate).format('Y-MM-DD'),
				start: moment(submitData.startContractDate).format('Y-MM-DD'),
				end: moment(submitData.endContractDate).format('Y-MM-DD'),
			}).unwrap();

			setAlert({
				open: true,
				message: 'Employee Has Been Created!',
				type: 'success',
			});

			setTimeout(() => {
				navigate('/hr/employee/activeview', { state: { id: data } });
			}, 1500);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			setRefetch(true);
			setIsLoadingCreate(false);
			closeModal();
		}
	}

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
				company: filterComp?.value ?? null,
				branch: filterBranch?.value ?? null,
				position: filterPos?.map((pos) => pos.value) ?? null,
				search: filterSearch,
				ess: filterEss?.value ?? null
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
		setBranches(val.branches);
		setFilterBranchTemp(null);
		setPositions(val.positions);
		setFilterPos([]);
	}

	const onFilterDropdownApply = () => {
		setFilterComp(filterCompTemp);
		setFilterBranch(filterBranchTemp);
		setFilterPos(filterPosTemp);
		setFilterEss(filterEssTemp);
	}

	const onFilterDropdownReset = () => {
		setPositions([]);
		setFilterPos([]);
		setFilterPosTemp([]);
		setBranches([]);
		setFilterBranch([]);
		setFilterBranchTemp([]);
		setFilterComp(null);
		setFilterCompTemp(null);
		setFilterEss(null);
		setFilterEssTemp(null);
	}

	const closeModal = () => {
		setModal(prevState => {
			const newState = {};
			for (let key in prevState) {
				newState[key] = false;
			}
			return newState;
		});

		resetForm();
	};

	const resetForm = () => {
		setFormRequest({
			type: null,
			title: '',
			fille: null
		});

		setFormEmployee({
			name: '',
			nip: null,
			gender: '',
			religion: '',
			birthplace: '',
			birthdate: null,
			ktp: '',
			kk: '',
			ptkp: '',
			npwp: '',
			phone: '',
			email: '',
			address: '',
			company: null,
			group: null,
			branch: null,
			subbranch: null,
			position: null,
			joinDate: null,
			startContractDate: null,
			endContractDate: null,
		});
	}

	return canAccess('employee_view') ? (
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
											{canAccess(['employee_add', 'employee_edit']) && (
												<UncontrolledDropdown>
													<DropdownToggle tag="a" className="btn btn-light">
														<span>More</span>
														<Icon name="chevron-down"></Icon>
													</DropdownToggle>
													<DropdownMenu className="dropdown-menu">
														<ul className="link-check">
															{activePage == 'actived' && canAccess(['employee_add', 'employee_edit']) ? (
																<>
																	{canAccess('employee_add') && (
																		<li>
																			<DropdownItem
																				tag="a"
																				href="#dropdownitem"
																				onClick={(ev) => {
																					ev.preventDefault();
																					setFormRequest({ ...formRequest, type: 'create' })
																					setModal({ createBulk: true })
																				}}
																			>
																				Mass Create
																			</DropdownItem>
																		</li>
																	)}
																	{canAccess('employee_edit') && (
																		<>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						setFormRequest({ ...formRequest, type: 'update' })
																						setModal({ updateBulk: true })
																					}}
																				>
																					Mass Update
																				</DropdownItem>
																			</li>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						setModal({ deactivate: true });
																						setFormRequest({ ...formRequest, type: 'deactivate' })
																					}}
																				>
																					Mass Deactivate
																				</DropdownItem>
																			</li>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						setModal({ activate: true });
																						setFormRequest({ ...formRequest, type: 'reactivate' })
																					}}
																				>
																					Mass Reactivate
																				</DropdownItem>
																			</li>
																		</>
																	)}
																</>
															) : (
																<>
																</>
															)}
														</ul>
													</DropdownMenu>
												</UncontrolledDropdown>
											)}
										</li>
										{activePage == 'actived' && canAccess('employee_add') &&
											<li>
												<Button
													color="primary"
													onClick={(ev) => {
														ev.preventDefault();
														setModal({ create: true })
													}}
												>
													<span>Add Employee</span>
												</Button>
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
														options={[{ label: "Installed ESS", value: true }, { label: "Not Installed ESS", value: false }]}
														className="w-200px"
														placeholder="Filter ESS"
														value={filterEssTemp}
														onChange={(val) => setFilterEssTemp(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, positions: company.positions, branches: company.branches }))}
														className="w-200px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => onFilterCompanyChange(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isDisabled={branches.length == 0}
														options={branches?.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
														className="w-200px"
														placeholder="Select Branch"
														value={filterBranchTemp}
														onChange={(val) => setFilterBranchTemp(val)}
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
															disabled={filterPosTemp.length == 0 && !filterCompTemp && !filterEssTemp}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterPos.length > 0 || filterComp?.value != undefined || filterEss) && (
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
								<EmployeeActiveList company={filterComp} branch={filterBranch} position={filterPos} search={filterSearch} reloadData={refetch} setReloadData={setRefetch} ess={filterEss?.value} />
							</Suspense>
						) : (
							<Suspense fallback={(
								<div className="text-center align-cente">
									<Spinner />
								</div>
							)}>
								<EmployeeNonactiveList company={filterComp} branch={filterBranch} position={filterPos} search={filterSearch} reloadData={refetch} setReloadData={setRefetch} ess={filterEss?.value} />
							</Suspense>
						)}
					</DataTable>
				</Block>
			</Content>
			<CreateModal
				modal={modal.create}
				formData={formEmployee}
				setFormData={setFormEmployee}
				closeModal={closeModal}
				onSubmit={handleCreateSubmit}
				isLoading={isLoadingCreate}
			/>
			<CreateBulkModal
				modal={modal.createBulk}
				isLoading={isLoadingRequest}
				onSubmit={handleRequestSubmit}
				formData={formRequest}
				setFormData={setFormRequest}
				closeModal={closeModal}
			/>
			<UpdateBulkModal
				modal={modal.updateBulk}
				isLoading={isLoadingRequest}
				onSubmit={handleRequestSubmit}
				formData={formRequest}
				setFormData={setFormRequest}
				closeModal={closeModal}
			/>
			<DeactiveModal
				modal={modal.deactivate}
				isLoading={isLoadingRequest}
				onSubmit={handleRequestSubmit}
				formData={formRequest}
				setFormData={setFormRequest}
				closeModal={closeModal}
			/>
			<ReactivateModal
				modal={modal.activate}
				isLoading={isLoadingRequest}
				onSubmit={handleRequestSubmit}
				formData={formRequest}
				setFormData={setFormRequest}
				closeModal={closeModal}
			/>
		</React.Fragment>
	) : <AccessDenied />;
};

export default EmployeeList;