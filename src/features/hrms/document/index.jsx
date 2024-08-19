import React, { Suspense, useEffect, useMemo, useState } from "react";

import download from 'downloadjs';
import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Document from './document';
import DocumentReceiver from './receiver';
import AddModal from './document/AddModal';
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import Content from "../../../layout/content/Content";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useDocumentReceiverExportCsvMutation, useDocumentReceiverExportExcelMutation } from "./receiver/documentReceiverApi";
import { useDocumentCreateMutation, useDocumentExportCsvMutation, useDocumentExportExcelMutation } from "./document/documentApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, Icon, RSelect } from "../../../components/Component";
import AccessDenied from "../../error/AccessDenied";

export const DocumentIndex = () => {
	const title = 'Documents';
	const { canAccess } = useAccess();

	const [refetch, setRefetch] = useState(false);
	const [filterSearch, setFilterSearch] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [sm, updateSm] = useState(false);
	const [modalAdd, setModalAdd] = useState(false);
	const [filterStatusTemp, setFilterStatusTemp] = useState(null);
	const [filterStatus, setFilterStatus] = useState(null);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [activePage, setActivePage] = useState('documents');
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({
		subject: '',
		category: '',
		receiver: '',
		company: '',
		branch: '',
		group: '',
		description: '',
		stamp: false,
	});

	const [createDocumentApi] = useDocumentCreateMutation();
	const [exportDocumentExcelApi] = useDocumentExportExcelMutation();
	const [exportDocumentCsvApi] = useDocumentExportCsvMutation();
	const [exportReceiverCsvApi] = useDocumentReceiverExportCsvMutation();
	const [exportReceiverExcelApi] = useDocumentReceiverExportExcelMutation();
	const { data: companies } = useCompanyMiscListQuery();

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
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

	const handleFilterApply = () => {
		setFilterComp(filterCompTemp);
		setFilterStatus(filterStatusTemp);
	}

	const handleFilterReset = () => {
		setFilterCompTemp([]);
		setFilterComp([]);
		setFilterStatusTemp(null);
		setFilterStatus(null);
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			let apiFunc, fileName;

			if (activePage === 'documents') {
				apiFunc = type === 'excel' ? exportDocumentExcelApi : exportDocumentCsvApi;
				fileName = type === 'excel' ? 'documents.xlsx' : 'documents.csv';
			} else {
				apiFunc = type === 'excel' ? exportReceiverExcelApi : exportReceiverCsvApi;
				fileName = type === 'excel' ? 'document-receiver.xlsx' : 'document-receiver.csv';
			}

			const { data } = await apiFunc({
				search: filterSearch,
				company: filterComp?.map((company) => company.value),
				status: filterStatus?.value,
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

	const handleCloseModal = () => {
		resetForm();
		setModalAdd(false);
	}

	const resetForm = () => {
		setFormData({
			subject: '',
			category: '',
			receiver: '',
			company: '',
			branch: '',
			group: '',
			description: '',
			stamp: false,
		});
	}

	const handleCreate = async (submitData) => {
		try {
			const { subject, category, receiver, company, group, branch, description, stamp } = submitData;

			setIsLoadingData(true);

			await createDocumentApi({
				subject: subject,
				category: category,
				receiver: receiver.value,
				company: company.value,
				description: description,
				stamp: stamp,
				group: ['branch', 'group'].includes(receiver.value) ? group.value : null,
				branch: receiver.value == 'branch' ? branch.value : null,
			}).unwrap();

			setAlert({
				open: true,
				message: 'Document has been created',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setIsLoadingData(false);
			handleCloseModal();
			setRefetch(true);
		}
	}

	return canAccess('document_view') ? (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle page> Documents</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="menu-alt-r"></Icon>
								</Button>
								{canAccess('document_add') && (
									<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
										<ul className="nk-block-tools g-3">
											<li className="nk-block-tools-opt">
												<Button color="primary" className="btn-text" onClick={() => setModalAdd(true)}>
													Add Document
												</Button>
											</li>
										</ul>
									</div>
								)}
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
										<Button className="btn-sm" color={activePage == 'documents' && 'light'} onClick={() => setActivePage('documents')}>Documents</Button>
										<Button className="btn-sm" color={activePage == 'receivers' && 'light'} onClick={() => setActivePage('receivers')}>Receivers</Button>
									</div>
								</div>
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														isMulti
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
														className="w-250px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => setFilterCompTemp(val)}
													/>
												</div>
												{activePage == 'receivers' && (
													<div className="form-wrap">
														<RSelect
															options={[
																{ label: 'Created', value: 'Created' },
																{ label: 'Sent', value: 'Sent' },
																{ label: 'Read', value: 'Read' },
																{ label: 'Sign', value: 'Sign' },
																{ label: 'Stamp', value: 'Stamp' },
																{ label: 'Rejected', value: 'Rejected' }
															]}
															className="w-150px"
															placeholder="Filter Status"
															value={filterStatusTemp}
															onChange={(val) => setFilterStatusTemp(val)}
														/>
													</div>
												)}
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterCompTemp.length == 0 && filterStatusTemp == null}
															color="light"
															outline
															className="btn-dim"
															onClick={() => handleFilterApply()}
														>
															Apply
														</Button>
														{(filterComp.length > 0 || filterStatus) && <Button
															color="danger"
															outline
															className="btn ms-1"
															onClick={() => handleFilterReset()}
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
										<li>
											<div className="form-control-wrap">
												<div className="form-icon form-icon-right">
													<Icon name="search"></Icon>
												</div>
												<input
													type="text"
													className="form-control"
													id="default-04"
													placeholder={activePage == 'documents' ? 'Search Document Name' : 'Search Employee Name / NIP'}
													onChange={filterSeachChanges}
												/>
											</div>
										</li>
									</ul>
								</div>
							</div>
						</div>

						{activePage == 'documents' ? (
							<Suspense fallback={(
								<div className="text-center align-cente">
									<Spinner />
								</div>
							)}>
								<Document company={filterComp} search={filterSearch} reloadData={refetch} setReloadData={setRefetch} />
							</Suspense>
						) : (
							<Suspense fallback={(
								<div className="text-center align-cente">
									<Spinner />
								</div>
							)}>
								<DocumentReceiver company={filterComp} status={filterStatus} search={filterSearch} />
							</Suspense>
						)}
					</DataTable>
				</Block>
				<AddModal
					modal={modalAdd}
					formData={formData}
					setFormData={setFormData}
					closeModal={() => handleCloseModal()}
					onSubmit={handleCreate}
					isLoading={isLoadingData}
				/>
			</Content>
		</React.Fragment>
	) : (
		<AccessDenied />
	);
};

export default DocumentIndex;
