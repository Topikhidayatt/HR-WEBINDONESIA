import React, { lazy, useEffect, useState } from 'react';

import Swal from 'sweetalert2';
import Skeleton from 'react-loading-skeleton';
import { Card, CardTitle, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import EditModal from './EditModal';
import Loadable from '../components/Loadable';
import { findUpper } from '../../../../utils/utils';
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useBranchCreateMutation, useBranchDeleteMutation, useBranchListQuery, useBranchUpdateMutation } from './branchApi';
import { Block, BlockContent, Button, Icon, PaginationComponent, PreviewCard, UserAvatar } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';
import useAccess from '../../../../utils/access';

const SubBranchList = Loadable(lazy(() => import('./subbranch')));

const BranchTab = ({ id }) => {
	const { canAccess } = useAccess();

	const [filterSearch, setFilterSearch] = useState('');
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [selectedId, setSelectedId] = useState(0);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [modal, setModal] = useState({
		add: false,
		edit: false,
	})
	const [formData, setFormData] = useState({
		name: '',
		group: '',
		phone: '',
		email: '',
		address: '',
		latitude: '',
		longitude: '',
		distance: '',
		manager: ''
	});

	const [createBranchApi] = useBranchCreateMutation();
	const [deleteBranchApi] = useBranchDeleteMutation();
	const [editBranchApi] = useBranchUpdateMutation();
	const { data: branches, isLoading, isFetching, refetch } = useBranchListQuery({
		id,
		filters: {
			limit: 5,
			page: currentPage,
			search: filterSearch
		}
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

	const onCreateSubmit = async (submitData) => {
		try {
			setIsLoadingData(true);
			await createBranchApi({
				id,
				body: {
					...submitData,
					group: submitData.group.value,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Branch has been created',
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
			closeModal();
			await refetch();
		}
	}

	const onEditSubmit = async (submitData) => {
		try {
			setIsLoadingData(true);
			await editBranchApi({
				id: submitData.id,
				body: {
					...submitData,
					group: submitData.group.value,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Branch has been updated',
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
			closeModal();
			await refetch();
		}
	}

	const onPageChange = (pageNumber) => {
		setSelectedId(null);
		setCurrentPage(pageNumber);
		refetch();
	};

	const handleDelete = (id) => {
		Swal.fire({
			title: 'Delete Branch?',
			text: 'Are you sure want to delete this branch?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, delete',
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					await deleteBranchApi(id).unwrap();
					setAlert({
						open: true,
						message: 'Branch has been deleted',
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
				}
			}
		});
	}

	const handleEdit = (row) => {
		setFormData({
			id: row.branch_id,
			name: row.branch_name,
			group: { label: row.company_group_name, value: row.company_group_id },
			phone: row.branch_phone,
			email: row.branch_email,
			address: row.branch_address,
			latitude: row.branch_latitude,
			longitude: row.branch_longitude,
			distance: row.branch_distance,
			manager: row.branch_manager
		});
		setModal({ edit: true });
	}

	const resetForm = () => {
		setFormData({
			name: '',
			group: '',
			phone: '',
			email: '',
			address: '',
			latitude: '',
			longitude: '',
			distance: '',
			manager: ''
		});
	}

	const closeModal = () => {
		setSelectedId(null);
		setModal({ add: false, edit: false });
		resetForm();
	}

	return (
		<React.Fragment>
			{isLoading ? (
				<Skeleton className="w-600px" height={330} />
			) : (branches?.docs?.length > 0 || branches.totalData > 0) ? (
				<Block>
					<Row>
						<Col lg="12" >
							{alert.open && <UncontrolledAlert className="alert-icon mt-1 mb-3" alert-dismis color={alert.type} fade={true}>
								<Icon name="check-circle" />
								{alert.message}
							</UncontrolledAlert>}
						</Col>
					</Row>
					<Row>
						<Col lg="5">
							<Card className="card-bordered card-full">
								<div className="card-inner-group">
									<div className="card-inner card-inner-md">
										<div className="card-title-group">
											<CardTitle>
												<h6 className="title">Branch</h6>
												<div>Total Branch {branches.totalData}</div>
											</CardTitle>
											{canAccess('company_add') && (
												<div className="card-tools me-n1">
													<Button className="btn btn-outline-primary" onClick={() => setModal({ add: true, edit: false })}>Add Branch</Button>
												</div>
											)}
										</div>
									</div>
									<div className="card-inner card-inner-md">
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
									</div>
									{!isFetching && branches?.docs?.map((item) => (
										<div className={`card-inner user-list-item ${selectedId === item.branch_id ? "current" : ""}`} key={item.branch_id} onClick={() => setSelectedId(item.branch_id)}>
											<div className="user-card align-items-start">
												<UserAvatar className="sq" theme={item.avatarClass} text={findUpper(item.branch_name)} />
												<div className="user-info">
													<div className="lead-text">{item.branch_name}</div>
													<div><Icon name="link-group" /> {item.company_group_name}</div>
													{selectedId === item.branch_id && (
														<div>
															<div><Icon name="call" /> {item.branch_phone}</div>
															<div><Icon name="mail" /> {item.branch_email}</div>
															<div><Icon name="users" /> {item.total_employee} Employee</div>
														</div>
													)}
												</div>
												{canAccess('company_edit') && (
													<div className="user-action">
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger me-n1" onClick={(e) => e.stopPropagation()}>
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li onClick={(e) => {
																		e.stopPropagation();
																		handleEdit(item)
																	}}>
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
																	{item.total_employee == 0 && (
																		<li onClick={(e) => {
																			e.stopPropagation();
																			handleDelete(item.branch_id);
																		}}>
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
													</div>
												)}
											</div>
										</div>
									))}
									<div className="card-inner justify-content-center d-flex">
										<div className="d-flex justify-between">
											{!isLoading && branches?.docs?.length > 0 && (
												<PaginationComponent
													itemPerPage={branches.limit}
													totalItems={branches.totalData}
													paginate={onPageChange}
													currentPage={currentPage}
												/>
											)}
										</div>

									</div>
								</div>
							</Card>
						</Col>
						<Col lg="7">
							{selectedId ? (
								<SubBranchList id={selectedId} />
							) : (
								<Block className="w-600px">
									<PreviewCard>
										<div className="align-center flex-wrap flex-md-nowrap g-4">
											<div className="nk-block-image w-120px flex-shrink-0">
												<EmptyIcon />
											</div>
											<BlockContent>
												<div className="nk-block-content-head px-lg-4">
													<h5>Sub-Branch not available!</h5>
													<p className="text-soft">
														Please select branch to view detail Sub-Branch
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
			) : (
				<Block className="w-600px">
					<PreviewCard>
						<div className="align-center flex-wrap flex-md-nowrap g-4">
							<div className="nk-block-image w-120px flex-shrink-0">
								<EmptyIcon />
							</div>
							<BlockContent>
								<div className="nk-block-content-head px-lg-4">
									<h5>Branch not already exist!</h5>
									<p className="text-soft">
										Please add branch for this Company
									</p>
								</div>
							</BlockContent>
							<BlockContent className="flex-shrink-0">
								<Button color="white" outline onClick={() => setModal({ add: true, edit: false })} className="btn-outline-primary btn-dim">
									Add Branch
								</Button>
							</BlockContent>
						</div>
					</PreviewCard>
				</Block>
			)}
			<AddModal
				id={id}
				modal={modal.add}
				formData={formData}
				setFormData={setFormData}
				closeModal={closeModal}
				onSubmit={onCreateSubmit}
				isLoading={isLoadingData}
			/>
			<EditModal
				id={id}
				modal={modal.edit}
				formData={formData}
				setFormData={setFormData}
				closeModal={closeModal}
				onSubmit={onEditSubmit}
				isLoading={isLoadingData}
			/>
		</React.Fragment>
	)
}

export default BranchTab;
