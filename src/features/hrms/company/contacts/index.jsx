import React, { useEffect, useState } from 'react';

import Swal from 'sweetalert2';
import Skeleton from 'react-loading-skeleton';
import { Col, DropdownItem, DropdownMenu, DropdownToggle, Row, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import EditModal from './editModal';
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useContactCreateMutation, useContactDeleteMutation, useContactListQuery, useContactUpdateMutation } from './contactApi';
import { Block, BlockContent, BlockHead, BlockTitle, Button, Icon, PreviewCard, ProjectCard } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from '../../../../utils/access';

const ContactTab = ({ id }) => {
	const { canAccess } = useAccess();

	const [isLoadingData, setIsLoadingData] = useState(false);
	const [modal, setModal] = useState({
		add: false,
		edit: false,
	});
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})
	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		email: ''
	});

	const [deleteContactApi] = useContactDeleteMutation();
	const [createContactApi] = useContactCreateMutation();
	const [editContactApi] = useContactUpdateMutation();
	const { data: contacts, isLoading, refetch } = useContactListQuery(id);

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
			await createContactApi({ id, body: submitData }).unwrap();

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

	const onEditSubmit = async (submitData) => {
		try {
			setIsLoadingData(true);
			await editContactApi({ id: submitData.id, body: submitData }).unwrap();

			setAlert({
				open: true,
				message: 'Contact has been updated',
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

	const closeModal = () => {
		setModal({ add: false, edit: false });
		resetForm();
	};

	const handleDelete = (id) => {
		Swal.fire({
			title: 'Delete Contact?',
			text: 'Are you sure want to delete this contact?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, delete',
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					await deleteContactApi(id).unwrap();
					setAlert({
						open: true,
						message: 'Contact has been deleted',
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
			id: row.contact_id,
			name: row.contact_name,
			email: row.contact_email,
			phone: row.contact_phone,
		});
		setModal({ edit: true });
	}

	const resetForm = () => {
		setFormData({
			name: '',
			email: '',
			phone: '',
		});
	};

	return (
		<React.Fragment>
			<Block>
				<BlockHead>
					<BlockTitle tag="h5">Contact Information</BlockTitle>
					<p>Contact info, like contact name and address of current company.</p>
				</BlockHead>
				{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
					<Icon name="check-circle" />
					{alert.message}
				</UncontrolledAlert>}
			</Block>
			<Block>
				{isLoading ? (
					<Row className="g-gs">
						<Col sm="6" lg="4">
							<Skeleton height={203} />
						</Col>
					</Row>
				) : (contacts.length > 0) ? (
					<Row className="g-gs">
						{contacts.map((item) => (
							<Col sm="6" lg="4" key={item.contact_id}>
								<ProjectCard>
									<div className="project-head d-flex align-items-center">
										<a
											href="#title"
											onClick={(ev) => {
												ev.preventDefault();
											}}
											className="project-title"
										>
											<div className="project-info">
												<h6 className="title">{item.contact_name}</h6>
											</div>
										</a>
										{canAccess('company_edit') && (
											<UncontrolledDropdown>
												<DropdownToggle
													tag="a"
													className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
												>
													<Icon name="more-h"></Icon>
												</DropdownToggle>
												<DropdownMenu end>
													<ul className="link-list-opt no-bdr">
														<li onClick={() => handleEdit(item)}>
															<DropdownItem
																tag="a"
																href="#edit"
																onClick={(ev) => {
																	ev.preventDefault();
																}}
															>
																<Icon name="edit"></Icon>
																<span>Edit</span>
															</DropdownItem>
														</li>
														{true && (
															<li onClick={() => handleDelete(item.contact_id)}>
																<DropdownItem
																	tag="a"
																	href="#markasdone"
																	onClick={(ev) => {
																		ev.preventDefault();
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
										)}
									</div>
									<div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
										<ul className="mb-0 pb-0">
											<li className="d-flex border-bottom pb-1">
												<span className="me-1"><Icon name="mobile"></Icon></span>
												<span>{item.contact_phone}</span>
											</li>
											<li className="d-flex border-bottom py-1">
												<span className="me-1"><Icon name="mail"></Icon></span>
												<span>{item.contact_email}</span>
											</li>
										</ul>
									</div>
								</ProjectCard>
							</Col>
						))}
						{canAccess('company_edit') && (
							<Col sm="6" lg="4">
								<div className="d-flex align-item-center h-100 w-100">
									<Button color="default" onClick={() => setModal({ add: true })} className="d-block btn-outline-light w-100">Add Contact</Button>
								</div>
							</Col>
						)}
					</Row>
				) : (
					<Block className="w-600px">
						<PreviewCard>
							<div className="align-center flex-wrap flex-md-nowrap g-4">
								<div className="nk-block-image w-120px flex-shrink-0">
									<EmptyIcon />
								</div>
								<BlockContent>
									<div className="nk-block-content-head px-lg-4">
										<h5>Contact not already exist!</h5>
										<p className="text-soft">
											Please add contact for this Company
										</p>
									</div>
								</BlockContent>
								{canAccess('company_edit') && (
									<BlockContent className="flex-shrink-0">
										<Button color="white" onClick={() => setModal({ add: true })} outline className="btn-outline-primary btn-dim">
											Add Contact
										</Button>
									</BlockContent>
								)}
							</div>
						</PreviewCard>
					</Block>
				)}
			</Block>
			<AddModal
				modal={modal.add}
				formData={formData}
				setFormData={setFormData}
				closeModal={closeModal}
				onSubmit={onCreateSubmit}
				isLoading={isLoadingData}
			/>
			<EditModal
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

export default ContactTab;