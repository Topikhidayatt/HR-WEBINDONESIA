import React, { Suspense, useEffect, useMemo, useState } from "react";

import download from 'downloadjs';
import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AppraisalTableList from './list';
import { Link, useNavigate } from "react-router-dom";
import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { useEmployeeExportCsvMutation, useEmployeeExportExcelMutation } from "./employeeApi";
import { useCompanyMiscListQuery, useCompanyPositionMiscListQuery } from "@utils/miscHrmsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, Icon, RSelect } from "@components/Component";

import './style.css';
import AddModal from "./addModal";

const AppraisalList = () => {
	const title = 'Appraisal';

	const [sm, updateSm] = useState(false);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [filterSearch, setFilterSearch] = useState("");
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [modal, setModal] = useState(false);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})
	const [formData, setFormData] = useState({
		employee: '',
		type: '',
		start: new Date(),
		startPeriode: new Date(),
		end: new Date(),
		endPeriode: new Date(),
		note: null,
		file: null,
	});

	const navigate = useNavigate();
	const { data: positions } = useCompanyPositionMiscListQuery();
	const { data: companies } = useCompanyMiscListQuery();
	const [exportEmployeeActiveExcelApi] = useEmployeeExportExcelMutation();
	const [exportEmployeeActiveCsvApi] = useEmployeeExportCsvMutation();

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
		};
	});

	const onCreateSubmit = async (submitData) => {
		navigate('/hr/appraisal/add', { state: { id:1 } });
	}

	const resetForm = () => {
		setFormData({
			employee: '',
			type: '',
			start: new Date(),
			end: new Date(),
			note: null,
			file: null,
		});
	};

	const closeModal = () => {
		setModal(false)
		resetForm();
	};

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			let apiFunc, fileName;

			apiFunc = type === 'excel' ? exportEmployeeActiveExcelApi : exportEmployeeActiveCsvApi;
			fileName = type === 'excel' ? 'employee.xlsx' : 'employee.csv';

			const { data } = await apiFunc({
				position: filterPos?.map((pos) => pos.value) ?? null,
				company: filterComp?.map((comp) => comp.value) ?? null,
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

	const onFilterDropdownApply = () => {
		setFilterPos(filterPosTemp);
		setFilterComp(filterCompTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterPos([]);
		setFilterPosTemp([]);
		setFilterComp([]);
		setFilterCompTemp([]);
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
											<Button className="btn btn-primary" onClick={() => setModal(true)}>
												<span>Add Appraisal</span>
											</Button>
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
					<DataTable className="card-stretch">
						<div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
							<div className="card-title-group mx-1">
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
														className="w-250px"
														placeholder="All Template"
														value={filterCompTemp}
														onChange={(val) => setFilterCompTemp(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
														className="w-250px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => setFilterCompTemp(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isMulti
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
															disabled={filterPosTemp.length == 0 && filterCompTemp.length == 0}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterPos.length > 0 || filterComp.length > 0) && <Button
															color="danger"
															outline
															className="btn ms-1"
															onClick={() => onFilterDropdownReset()}
														>
															Reset
														</Button>}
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
									</ul>
								</div>
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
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
													onChange={filterSeachChanges}
												/>
											</div>
										</li>
									</ul>
								</div>
							</div>
						</div>

						<Suspense fallback={(
							<div className="text-center align-cente">
								<Spinner />
							</div>
						)}>
							<AppraisalTableList company={filterComp} position={filterPos} search={filterSearch} />
						</Suspense>
					</DataTable>
				</Block>
			</Content>
			<AddModal
				modal={modal}
				formData={formData}
				setFormData={setFormData}
				closeModal={closeModal}
				onSubmit={onCreateSubmit}
			/>
		</React.Fragment>
	);
};

export default AppraisalList;