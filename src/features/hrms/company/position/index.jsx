import React, { useEffect, useState } from 'react';

import Swal from 'sweetalert2';
import { useForm } from "react-hook-form";
import { Card, Col, DropdownItem, DropdownMenu, DropdownToggle, Form, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import useAccess from '../../../../utils/access';
import { formatNumber } from '../../../../utils/utils';
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useJobTitleCreateMutation, useJobTitleDeleteMutation, useJobTitleListQuery, useJobTitleUpdateMutation } from './jobTitleApi';
import { Block, BlockBetween, BlockContent, BlockHead, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, PreviewCard } from "../../../../components/Component";

export default function JobTitleTab({ id }) {
	const { canAccess } = useAccess();
	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	const [filterSearch, setFilterSearch] = useState('');
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [formMode, setFormMode] = useState('add');
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [formData, setFormData] = useState({
		name: ''
	});
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})

	const [createJobTitleApi] = useJobTitleCreateMutation();
	const [editJobTitleApi] = useJobTitleUpdateMutation();
	const [deleteJobTitleApi] = useJobTitleDeleteMutation();
	const { data: positions, isLoading, isFetching, refetch } = useJobTitleListQuery({
		id,
		filters: {
			page: currentPage,
			limit: itemPerPage,
			search: filterSearch
		}
	});

	useEffect(() => {
		reset(formData)
	}, [formData]);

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

	const handleDelete = (id) => {
		Swal.fire({
			title: 'Delete JobTitle?',
			text: 'Are you sure want to delete this position?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, delete',
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					await deleteJobTitleApi(id).unwrap();
					setAlert({
						open: true,
						message: 'JobTitle has been deleted',
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setFormMode('add');
					setFormData({
						name: '',
					});
					await refetch();
				}
			}
		});
	}

	const handleEdit = (row) => {
		setFormMode('edit');
		setFormData({
			id: row.position_id,
			name: row.position_name
		});
	}

	const cancelEdit = () => {
		setFormMode('add');
		setFormData({
			name: '',
		});
	}

	const onSubmit = async (submitData) => {
		try {
			let messages = '';
			setIsLoadingData(true);
			if (formMode == 'edit') {
				await editJobTitleApi({ id: submitData.id, body: submitData }).unwrap();
				messages = 'JobTitle has been updated';
			} else {
				await createJobTitleApi({ id, body: submitData }).unwrap();
				messages = 'JobTitle has been created';
			}

			setAlert({
				open: true,
				message: messages,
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
			setFormMode('add');
			setFormData({
				name: '',
			});
			await refetch();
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
			<BlockBetween>
				<BlockHead>
					<BlockTitle tag="h5">JobTitle Information</BlockTitle>
				</BlockHead>
				<BlockContent className="mb-2">
					<div className="form-control-wrap">
						<div className="form-icon form-icon-right">
							<Icon name="search"></Icon>
						</div>
						<input
							type="text"
							className="form-control"
							id="default-04"
							placeholder="Search JobTitle Name"
							onChange={(e) => setFilterSearch(e.target.value)}
						/>
					</div>
				</BlockContent>
			</BlockBetween>
			{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
				<Icon name="check-circle" />
				{alert.message}
			</UncontrolledAlert>}
			<Block>
				<Row>
					{canAccess('company_edit') && (
						<Col lg="5">
							<Card className="card-bordered card">
								<Form className="card-inner" onSubmit={handleSubmit(onSubmit)}>
									<div className="form-group">
										<label className="form-label">Name</label>
										<input
											type="text"
											{...register('name', { required: "This field is required" })}
											value={formData.name}
											placeholder="Enter JobTitle Name"
											onChange={(e) => setFormData({ ...formData, name: e.target.value })}
											className="form-control" />
										{errors.name && <span className="invalid">{errors.name.message}</span>}
									</div>
									<ul className="align-center flex-wrap flex-sm-nowrap gx-2">
										<li>
											<Button color="primary" type="submit">
												{isLoadingData ? <Spinner color="light" size={"sm"} /> : formMode == 'edit' ? 'Edit JobTitle' : 'Create JobTitle'}
											</Button>
										</li>
										{formMode == 'edit' && (
											<li>
												<Button
													onClick={(ev) => {
														ev.preventDefault();
														cancelEdit()
													}}
													className="btn btn-outline-light"
												>
													Cancel
												</Button>
											</li>
										)}
									</ul>
								</Form>
							</Card>
						</Col>
					)}
					<Col lg={canAccess('company_edit') ? '7' : '12'}>
						{isLoading ? (
							<div className="d-flex justify-content-center align-items-center mt-5">
								<Spinner />
							</div>
						) : (positions?.docs?.length > 0) ? (
							<Block>
								<DataTable className="card-stretch">
									<DataTableBody compact>
										<DataTableHead className="nk-tb-item nk-tb-head">
											<DataTableRow>
												<span className="sub-text">JobTitle Name</span>
											</DataTableRow>
											<DataTableRow size="md">
												<span className="sub-text">Employee</span>
											</DataTableRow>
											{canAccess('company_edit') && (
												<DataTableRow size="md">
													<span className="sub-text text-end">Action</span>
												</DataTableRow>
											)}
										</DataTableHead>
										{positions?.docs?.map((item) => {
											return (
												<DataTableItem key={item.position_id}>
													<DataTableRow>
														<span className='tb-lead'>{item.position_name}</span>
													</DataTableRow>
													<DataTableRow>
														<span className='sub-text'>{item.total_employee}</span>
													</DataTableRow>
													{canAccess('company_edit') && (
														<DataTableRow className="text-end">
															<UncontrolledDropdown>
																<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																	<Icon name="more-h"></Icon>
																</DropdownToggle>
																<DropdownMenu end>
																	<ul className="link-list-opt no-bdr">
																		<li onClick={() => handleEdit(item)}>
																			<DropdownItem
																				tag="a"
																				href="#dropdownitem"
																				onClick={(ev) => {
																					ev.preventDefault();
																				}}
																			>
																				<Icon name="edit"></Icon>
																				<span>Edit</span>
																			</DropdownItem>
																		</li>
																		{(item.total_employee == 0) && (
																			<li onClick={() => handleDelete(item.position_id)}>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																					}}
																				>
																					<Icon name="cross-round"></Icon>
																					<span>Delete</span>
																				</DropdownItem>
																			</li>
																		)}
																	</ul>
																</DropdownMenu>
															</UncontrolledDropdown>
														</DataTableRow>
													)}
												</DataTableItem>
											);
										})}
									</DataTableBody>

									<div className="card-inner py-2">
										<div className="text-center">
											{isFetching && <Spinner />}
										</div>
										<div className="d-flex justify-between">
											{!isLoading && positions?.docs?.length > 0 && (
												<PaginationComponent
													itemPerPage={positions.limit}
													totalItems={positions.totalData}
													paginate={onPageChange}
													currentPage={currentPage}
												/>
											)}
											<div>
												<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (positions?.totalData) ? (positions?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(positions?.totalData ?? 0) : 0}</span>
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
								</DataTable>
							</Block>
						) : (
							<Block className="w-600px">
								<PreviewCard>
									<div className="align-center flex-wrap flex-md-nowrap g-4">
										<div className="nk-block-image w-120px flex-shrink-0">
											<EmptyIcon />
										</div>
										<BlockContent>
											<div className="nk-block-content-head px-lg-4">
												<h5>JobTitle not available!</h5>
												<p className="text-soft">
													Please add first position for current Company.
												</p>
											</div>
										</BlockContent>
									</div>
								</PreviewCard>
							</Block>
						)}
					</Col>
				</Row>
			</Block>
		</React.Fragment>
	)
}