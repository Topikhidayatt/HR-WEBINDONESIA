import React, { useEffect, useState } from 'react';

import Swal from 'sweetalert2';
import { useForm } from "react-hook-form";
import { Card, Col, DropdownItem, DropdownMenu, DropdownToggle, Form, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useGroupCreateMutation, useGroupDeleteMutation, useGroupListQuery, useGroupUpdateMutation } from './groupApi';
import { Block, BlockBetween, BlockContent, BlockHead, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PreviewCard } from "../../../../components/Component";
import useAccess from '../../../../utils/access';

export default function GroupTab({ id }) {
	const { reset, register, handleSubmit, formState: { errors } } = useForm();
	const [filterSearch, setFilterSearch] = useState('');
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [formMode, setFormMode] = useState('add');
	const { canAccess } = useAccess();
	const [formData, setFormData] = useState({
		name: ''
	});
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})

	const [createGroupApi] = useGroupCreateMutation();
	const [editGroupApi] = useGroupUpdateMutation();
	const [deleteGroupApi] = useGroupDeleteMutation();
	const { data: groups, isLoading, refetch } = useGroupListQuery({ id, filters: { search: filterSearch } });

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
			title: 'Delete Directorat?',
			text: 'Are you sure want to delete this Directorat?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, delete',
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					await deleteGroupApi(id).unwrap();
					setAlert({
						open: true,
						message: 'Directorat has been deleted',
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
			id: row.company_group_id,
			name: row.company_group_name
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
				await editGroupApi({ id: submitData.id, body: submitData }).unwrap();
				messages = 'Directorat has been updated';
			} else {
				await createGroupApi({ id, body: submitData }).unwrap();
				messages = 'Directorat has been created';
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

	return (
		<React.Fragment>
			<BlockBetween className="d-flex align-items-center">
				<BlockHead className="d-flex align-items-center">
					<BlockTitle tag="h5">Directorat Information</BlockTitle>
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
							placeholder="Search Name"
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
						<Col size="5">
							<Card className="card-bordered card">
								<Form className="card-inner" onSubmit={handleSubmit(onSubmit)}>
									<div className="form-group">
										<label className="form-label">Name</label>
										<input
											type="text"
											{...register('name', { required: "This field is required" })}
											value={formData.name}
											placeholder="Enter Directorat Name"
											onChange={(e) => setFormData({ ...formData, name: e.target.value })}
											className="form-control"
										/>
										{errors.name && <span className="invalid">{errors.name.message}</span>}
									</div>
									<ul className="align-center flex-wrap flex-sm-nowrap gx-2">
										<li>
											<Button color="primary" type="submit">
												{isLoadingData ? <Spinner color="light" size={"sm"} /> : formMode == 'edit' ? 'Edit Directorat' : 'Add Directorat'}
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
					<Col size={`${canAccess('company_edit') ? 7 : 12}`}>
						{isLoading ? (
							<div className="d-flex justify-content-center align-items-center mt-5">
								<Spinner />
							</div>
						) : (groups.length > 0) ? (
							<Block>
								<DataTable className="card-stretch">
									<DataTableBody compact>
										<DataTableHead className="nk-tb-item nk-tb-head">
											<DataTableRow>
												<span className="sub-text">Directorat Name</span>
											</DataTableRow>
											<DataTableRow size="md">
												<span className="sub-text">Branch</span>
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
										{groups.map((item) => {
											return (
												<DataTableItem key={item.company_group_id}>
													<DataTableRow>
														<span className='tb-lead'>{item.company_group_name}</span>
													</DataTableRow>
													<DataTableRow>
														<span className='sub-text'>{item.total_branch}</span>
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
																			<li onClick={() => handleDelete(item.company_group_id)}>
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
												<h5>Directorat not available!</h5>
												<p className="text-soft">
													Please add first Directorat for current Company.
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
