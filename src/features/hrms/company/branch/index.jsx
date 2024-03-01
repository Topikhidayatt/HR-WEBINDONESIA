import React, { useEffect, useState } from 'react';

import Skeleton from 'react-loading-skeleton';
import { Card, CardTitle, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import EditModal from './editModal';
import { findUpper } from '../../../../utils/Utils';
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useBranchCreateMutation, useBranchDeleteMutation, useBranchListQuery, useBranchUpdateMutation } from './branchApi';
import { Block, BlockBetween, BlockContent, BlockHead, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, PreviewCard, UserAvatar } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';
import Swal from 'sweetalert2';

export default function BranchTab({ id }) {
	const [filterSearch, setFilterSearch] = useState('');
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(6);
	const [selectedId, setSelectedId] = useState();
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
			page: currentPage,
			limit: itemPerPage,
			search: filterSearch
		}
	});

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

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
				message: 'Contact has been created',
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

	const closeModal = () => {
		setModal({ add: false, edit: false });
		resetForm();
	}

	return (
		<React.Fragment>
			{isLoading ? (
				<Skeleton className="w-600px" height={330} />
			) : (branches?.docs?.length > 0) ? (
				<Block>
					<Row>
						{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>}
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
											<div className="card-tools me-n1">
												<Button className="btn btn-outline-primary" onClick={() => setModal({ add: true, edit: false })}>Add Branch</Button>
											</div>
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
									{!isFetching && branches?.docs?.map((item, idx) => {
										return (
											<div className={`card-inner user-list-item ${selectedId === item.branch_id ? "current" : ""}`} key={idx} onClick={(e) => setSelectedId(item.branch_id)}>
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
													<div className="user-action">
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger me-n1">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li>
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
																		<li onClick={() => handleDelete(item.branch_id)}>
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
												</div>
											</div>
										);
									})}
									<div className="card-inner justify-content-center d-flex">

										<div className="d-flex justify-between">
											{!isLoading && branches.docs.length > 0 && (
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
								<Block>
									<BlockBetween>
										<BlockHead>
											<BlockTitle tag="h5">Sub-Branch</BlockTitle>
											<p>Total Sub-Branch 123.</p>
										</BlockHead>
										<BlockContent>
											<Button className="btn btn-outline-light">Add Sub-Branch</Button>
										</BlockContent>
									</BlockBetween>
									<Block>
										<DataTable className="card-stretch">
											<DataTableBody compact>
												<DataTableHead className="nk-tb-item nk-tb-head">
													<DataTableRow size="md">
														<span className="sub-text">ID</span>
													</DataTableRow>
													<DataTableRow>
														<span className="sub-text">Name</span>
													</DataTableRow>
													<DataTableRow size="md">
														<span className="sub-text">Employee</span>
													</DataTableRow>
													<DataTableRow size="md">
														<span className="sub-text text-end">Action</span>
													</DataTableRow>
												</DataTableHead>
												<DataTableItem>
													<DataTableRow>
														<span className='tb-lead'>#111</span>
													</DataTableRow>
													<DataTableRow>
														<span className='tb-lead'>Jakarta Timur II</span>
													</DataTableRow>
													<DataTableRow>
														<span className='sub-text'>12</span>
													</DataTableRow>
													<DataTableRow className="text-end">
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li>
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

																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</DataTableRow>
												</DataTableItem>
											</DataTableBody>

										</DataTable>
									</Block>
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
				onSubmit={onCreateSubmit}
				isLoading={isLoadingData}
			/>
		</React.Fragment >
	)
}
