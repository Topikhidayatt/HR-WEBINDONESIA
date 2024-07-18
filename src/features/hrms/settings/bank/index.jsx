import React, { useEffect, useMemo, useState } from "react";

import Swal from "sweetalert2";
import _, { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ModalBank from "./ModalBank";
import Head from "../../../../layout/head/Head";
import { formatNumber } from "../../../../utils/Utils";
import Content from "../../../../layout/content/Content";
import { useBankCreateMutation, useBankDeleteMutation, useBankEditMutation, useBankListQuery } from "./bankApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent } from "../../../../components/Component";

const BankList = () => {
	const title = 'Banks';

	const [sm, updateSm] = useState(false);
	const [selectedBank, setSelectedBank] = useState(null);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [modal, setModal] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [filterSearch, setFilterSearch] = useState('');
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [deleteMaritalStatus] = useBankDeleteMutation();
	const [createMaritalStatus] = useBankCreateMutation();
	const [editMaritalStatus] = useBankEditMutation();
	const { data: employees, isFetching, isLoading, refetch } = useBankListQuery({
		page: currentPage,
		limit: itemPerPage,
		search: filterSearch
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

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
		};
	});

	const handleDeleteBank = async (statusId) => {
		Swal.fire({
			title: `Delete Bank?`,
			text: "Are you sure want to delete this Bank?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData(true);
					await deleteMaritalStatus(statusId).unwrap();

					setAlert({
						open: true,
						message: `Bank has been Deleted`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					await refetch();
					setIsLoadingData(false);
				}
			}
		});
	}

	const handleBankSubmit = async (formData) => {
		try {
			setIsLoadingData(true);
			if (formData.bankId != null) {
				await editMaritalStatus({
					id: formData.bankId,
					body: {
						name: formData.name,
						code: formData.code
					}
				}).unwrap();
			} else {
				await createMaritalStatus({
					name: formData.name,
					code: formData.code
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Marital Status has been ${formData.bankId != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal(false);
			setSelectedBank(null);
			setIsLoadingData(false);
		}
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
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
											<div className="form-control-wrap">
												<div className="form-icon form-icon-right">
													<Icon name="search"></Icon>
												</div>
												<input
													type="text"
													className="form-control"
													id="default-04"
													placeholder="Search Bank Name"
													onChange={filterSeachChanges}
												/>
											</div>
										</li>
										<li>
											<Button color="primary" onClick={() => setModal(true)}>
												{isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add"}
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
						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow>
									<span className="sub-text">Name</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Code</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Total Employee</span>
								</DataTableRow>
								<DataTableRow className="text-end">
									<span className="sub-text">Action</span>
								</DataTableRow>
							</DataTableHead>
							{!isFetching && employees?.docs?.map((item) => {
								return (
									<DataTableItem key={item.bank_id}>
										<DataTableRow>
											<span className="tb-lead fw-bold">{item.bank_name}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{item.bank_code}</span>
										</DataTableRow>

										<DataTableRow>
											<span className="tb-lead">{formatNumber(item.total_employees)}</span>
										</DataTableRow>
										<DataTableRow className="nk-tb-col-tools">
											<ul className="nk-tb-actions gx-1">
												<li>
													<UncontrolledDropdown>
														<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
															<Icon name="more-h"></Icon>
														</DropdownToggle>
														<DropdownMenu end>
															<ul className="link-list-opt no-bdr">
																<li onClick={() => { }}>
																	<DropdownItem
																		tag="a"
																		href="#approve"
																		onClick={(ev) => {
																			ev.preventDefault();
																			setSelectedBank({
																				name: item.bank_name,
																				code: item.bank_code,
																				bankId: item.bank_id
																			});
																			setModal(true);
																		}}
																	>
																		<Icon name="pen2"></Icon>
																		<span>Edit</span>
																	</DropdownItem>
																</li>
																{item.total_employees == 0 && (
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#approve"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleDeleteBank(item.bank_id);
																			}}
																		>
																			<Icon name="trash"></Icon>
																			<span>Delete</span>
																		</DropdownItem>
																	</li>
																)}
															</ul>
														</DropdownMenu>
													</UncontrolledDropdown>
												</li>
											</ul>
										</DataTableRow>
									</DataTableItem>
								);
							})}
						</DataTableBody>
						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{employees?.length == 0 && <span className="text-silent">No user found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && employees?.totalPage > 1 && (
									<>
										<PaginationComponent
											itemPerPage={employees.limit}
											totalItems={employees.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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
					</DataTable>
				</Block>

				<ModalBank
					modal={modal}
					closeModal={() => setModal(false)}
					onSubmit={handleBankSubmit}
					isLoading={isLoadingData}
					defaultValue={selectedBank}
				/>
			</Content>
		</React.Fragment>
	);
};
export default BankList;
