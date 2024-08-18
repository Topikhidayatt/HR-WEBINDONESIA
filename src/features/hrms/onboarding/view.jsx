import { useEffect, useState } from 'react'

import _ from 'lodash';
import moment from 'moment';
import Swal from 'sweetalert2';
import { useNavigate, useParams } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row } from "@components/Component";

import ModalJob from './ModalJob';
import ModalEdit from './ModalEdit';
import ModalDocument from './ModalDocument';
import PDF from "../../../images/icons/file-pdf.svg";
import { useOnboardingApprovalMutation, useOnboardingCreateDocumentMutation, useOnboardingCreateJobMutation, useOnboardingDeleteDocumentMutation, useOnboardingDeleteJobMutation, useOnboardingEditJobMutation, useOnboardingEditMutation, useOnboardingMoveToEmployeeMutation, useOnboardingViewQuery } from './onboardingApi';

import 'react-loading-skeleton/dist/skeleton.css'

import './style.css';
import { useSelector } from 'react-redux';
import { memoizedUserSelector } from '../../../store/reducers/authSlice';
import ModalMoveToEmployee from './ModalMoveToEmployee';
import useAccess from '../../../utils/access';
import AccessDenied from '../../error/AccessDenied';

const OnboardingView = () => {
	const title = 'Onboarding Detail';
	const { id } = useParams();
	const user = useSelector(memoizedUserSelector);
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [selectedJob, setSelectedJob] = useState({});
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [modal, setModal] = useState({ document: false, edit: false, job: false, moveEmployee: false });
	const [formData, setFormData] = useState({
		ktp: null,
		company: null,
		group: null,
		branch: null,
		position: null,
		name: null,
		email: null,
		address: null,
		phone: null,
		birthplace: null,
		birthday: null,
		study: null,
		referal: null
	});

	const [isLoadingData, setIsLoadingData] = useState({
		document: { type: '' },
		edit: false,
		job: false,
		publish: false,
		approve: false,
		moveEmployee: false,
	});

	const [moveOnboardingToEmployeeApi] = useOnboardingMoveToEmployeeMutation();
	const [createOnboardingJobApi] = useOnboardingCreateJobMutation();
	const [editOnboardingJobApi] = useOnboardingEditJobMutation();
	const [deleteOnboardingJobApi] = useOnboardingDeleteJobMutation();
	const [editOnboardingApi] = useOnboardingEditMutation();
	const [createDocumentOnboardingApi] = useOnboardingCreateDocumentMutation();
	const [deleteDocumentOnboardingApi] = useOnboardingDeleteDocumentMutation();
	const [approvalOnboardingApi] = useOnboardingApprovalMutation();
	const { data: onboarding, isLoading, refetch } = useOnboardingViewQuery(id);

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

	useEffect(() => {
		if (onboarding) {
			setFormData({
				ktp: onboarding.onboarding_ktp,
				company: { label: onboarding.company_name, value: onboarding.company_id },
				group: { label: onboarding.company_group_name, value: onboarding.company_group_id },
				branch: { label: onboarding.branch_name, value: onboarding.branch_id },
				position: { label: onboarding.position_name, value: onboarding.position_id },
				name: onboarding.onboarding_fullname,
				email: onboarding.onboarding_email,
				address: onboarding.onboarding_address,
				phone: onboarding.onboarding_phone,
				birthplace: onboarding.onboarding_birthplace,
				birthday: moment(onboarding.onboarding_birthday, 'Y-MM-DD').add(1, 'days').toDate(),
				study: { label: onboarding.onboarding_study.toUpperCase(), value: onboarding.onboarding_study.toUpperCase() },
				referal: onboarding.onboarding_referal ?? null,
			});
		}
	}, [onboarding]);

	const handlePublish = () => {
		Swal.fire({
			title: `Publish Onboarding Candidate?`,
			text: "Are you sure want to publish this Onboarding Candidate?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, publish: true });
					await approvalOnboardingApi({ id, type: 'publish' }).unwrap();

					setAlert({
						open: true,
						message: `Onboarding Candidate Has Been Published`,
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
					setIsLoadingData({ ...isLoadingData, publish: false });
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Onboarding Candidate?`,
			text: "Are you sure want to approve this Onboarding Candidate?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, approve: true });
					await approvalOnboardingApi({ id, type: 'approve' }).unwrap();

					setAlert({
						open: true,
						message: `Onboarding Candidate Has Been Approved`,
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
					setIsLoadingData({ ...isLoadingData, approve: false });
				}
			}
		});
	}

	const handleDocumentRequiredUpload = (name, e) => {
		Swal.fire({
			title: `Upload ${name}?`,
			text: `Are you sure want to upload this ${name}?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Upload`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, document: { type: name } });

					const formData = new FormData();

					formData.append('file', e.target.files[0]);
					formData.append('name', name);

					await createDocumentOnboardingApi({
						id,
						body: formData
					}).unwrap();

					setAlert({
						open: true,
						message: 'Document has been uploaded',
						type: 'success',
					})
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					await refetch();
					setIsLoadingData({ ...isLoadingData, document: { type: '' } });
				}
			}
		});
	}

	const handleDocumentAdditionalUpload = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, document: { type: 'DCadditional' } });

			const formData = new FormData();

			formData.append('file', sData.document[0]);
			formData.append('name', sData.name);

			await createDocumentOnboardingApi({
				id,
				body: formData
			}).unwrap();

			setAlert({
				open: true,
				message: 'Document has been uploaded',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setModal({ ...modal, document: false });
			await refetch();
			setIsLoadingData({ ...isLoadingData, document: { type: '' } });
		}
	}

	const handleDeleteDocument = (name, docId) => {
		Swal.fire({
			title: `Delete Document ${name}?`,
			text: `Are you sure want to delete this ${name}?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, document: { type: docId } });

					await deleteDocumentOnboardingApi(docId).unwrap();

					setAlert({
						open: true,
						message: 'Document has been Deleted',
						type: 'success',
					})
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					await refetch();
					setIsLoadingData({ ...isLoadingData, document: { type: '' } });
				}
			}
		});
	}

	const handleEditOnboarding = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, edit: true });

			await editOnboardingApi({
				id,
				body: {
					ktp: sData.ktp,
					company: sData.company.value,
					group: sData.group.value,
					branch: sData.branch.value,
					position: sData.position.value,
					fullname: sData.name,
					email: sData.email,
					address: sData.address,
					phone: sData.phone,
					birthplace: sData.birthplace,
					birthday: moment(sData.birthday).format('Y-MM-DD'),
					study: sData.study.value,
					referal: sData.referal,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: 'Candidate Has Been Updated',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			resetForm();
			await refetch();
		}
	}

	const handleJobSubmit = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, job: true });

			if (sData.id != null) {
				await editOnboardingJobApi({
					id: sData.id,
					body: {
						company: sData.company,
						position: sData.position,
						description: sData.description,
						start: moment(sData.start).add(1, 'day').format('Y-MM-DD'),
						end: moment(sData.end).add(1, 'days').format('Y-MM-DD'),
					}
				}).unwrap();
			} else {
				await createOnboardingJobApi({
					id: id,
					body: {
						company: sData.company,
						position: sData.position,
						description: sData.description,
						start: moment(sData.start).format('Y-MM-DD'),
						end: moment(sData.end).format('Y-MM-DD')
					},
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Job History has been ${sData.id != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			await refetch();
			setIsLoadingData({ ...isLoadingData, job: false });
			setModal({ ...modal, job: false });
			setSelectedJob({});
		}
	}

	const handleJobDelete = (jobId) => {
		Swal.fire({
			title: `Delete Candidate Job History?`,
			text: `Are you sure want to delete this Job History?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData({ ...isLoadingData, job: true });

					await deleteOnboardingJobApi(jobId).unwrap();

					setAlert({
						open: true,
						message: 'Job History has been Deleted',
						type: 'success',
					})
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message || 'Internal Server Error',
						type: 'danger',
					});
				} finally {
					await refetch();
					setIsLoadingData({ ...isLoadingData, job: false });
				}
			}
		});
	}

	const handleMoveEmployeeToOnboarding = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, moveEmployee: true });

			const data = await moveOnboardingToEmployeeApi({
				id,
				body: {
					join: moment(sData.joinDate).format('Y-MM-DD'),
					start: moment(sData.startDate).format('Y-MM-DD'),
					end: moment(sData.endDate).format('Y-MM-DD'),
					basic: sData.basic,
					ump: sData.ump,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: `Candidate Has Been Moved To Employee`,
				type: 'success',
			});
			setTimeout(() => {
				navigate('/hr/employee/activeview', { start: { id: data } });
			}, 1000);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			await refetch();
			setIsLoadingData({ ...isLoadingData, moveEmployee: false });
			setModal({ ...modal, job: false });
		}
	}

	const resetForm = () => {
		setModal({ ...modal, edit: false });
		setIsLoadingData({ ...isLoadingData, edit: false });
	}

	return canAccess('onboarding_detail') ? (
		<>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h5" page>
								{title}
							</BlockTitle>
							<div>
								<span>
									<Badge color={(onboarding && onboarding?.onboarding_status > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Publish</Badge>
									<Badge color={(onboarding && onboarding?.onboarding_status > 1) ? 'primary' : 'light'} className="me-1">2 Manager Approved</Badge>
								</span>
							</div>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<div className="toggle-expand-content" >
									<ul className="nk-block-tools g-3">
										{
											onboarding &&
											onboarding.onboarding_status == 0 &&
											['KTP', 'Interview Result', 'Psychotest Result'].every(doc => onboarding.documents[doc] != undefined) &&
											user.user_role === 'supervisor' &&
											canAccess('onboarding_publish') &&
											(
												<li>
													<Button color="primary" onClick={handlePublish} disabled={isLoadingData.publish}>
														{isLoadingData.publish ? <Spinner color="light" size="sm" /> : "Publish"}
													</Button>
												</li>
											)
										}
										{
											onboarding &&
											onboarding.onboarding_status == 1 &&
											user.user_role === 'manager' &&
											canAccess('onboarding_approve') &&
											(
												<li>
													<Button color="primary" onClick={handleApprove} disabled={isLoadingData.approve}>
														{isLoadingData.approve ? <Spinner color="light" size="sm" /> : "Approve"}
													</Button>
												</li>
											)
										}
										{onboarding && onboarding.onboarding_status == 2 && onboarding.selected_to_employee == 0 && canAccess('employee_add') && (
											<>
												<li>
													<Button color="primary" onClick={() => setModal({ ...modal, moveEmployee: true })} disabled={isLoadingData.moveEmployee}>
														{isLoadingData.moveEmployee ? <Spinner color="light" size="sm" /> : "Move To Employee"}
													</Button>
												</li>
											</>
										)}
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
					<Row className="g-2">
						{isLoading ? (
							<>
								<Col md="3">
									<Skeleton height={466} />
								</Col>
								<Col md="9">
									<Skeleton height={466} />
								</Col>
							</>
						) : (
							<>
								<Col md="3">
									<Card className='border shadow mb-2'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Detail Candidate</h6>
											{onboarding?.onboarding_status == 0 && canAccess('onboarding_edit') && (
												<div>
													<Button color="primary" size="sm" onClick={() => setModal({ ...modal, edit: true })}>Edit</Button>
												</div>
											)}
										</CardHeader>
										<CardBody>
											<div className='mb-3'>
												<div className='text-gray'>Company</div>
												<div className="text-black"><strong>{onboarding?.company_name}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Group</div>
												<div className="text-black"><strong>{onboarding?.company_group_name}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Branch</div>
												<div className="text-black"><strong>{onboarding?.branch_name}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Position</div>
												<div className="text-black"><strong>{onboarding?.position_name}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Name</div>
												<div className="text-black"><strong>{onboarding?.onboarding_fullname}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Birthplace</div>
												<div className="text-black"><strong>{onboarding?.onboarding_birthplace ?? '-'}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Birthdate</div>
												<div className="text-black"><strong>{onboarding?.onboarding_birthday ? moment(onboarding.onboarding_birthday).format('DD MMMM Y') : '-'}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Email</div>
												<div className="text-black"><strong>{onboarding?.onboarding_email}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>No KTP</div>
												<div className="text-black"><strong>{onboarding?.onboarding_ktp ?? '-'}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Last Study</div>
												<div className="text-black"><strong>{onboarding?.onboarding_study ?? '-'}</strong></div>
											</div>
											<div className='mb-3'>
												<div className='text-gray'>Address</div>
												<div className="text-black"><strong>{onboarding?.onboarding_address}</strong></div>
											</div>
										</CardBody>
									</Card>
								</Col>
								<Col md="9">
									<Card className='border shadow mb-1'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Documents <span className="fw-normal text-muted">(Image / PDF / Docx, Maks. 5MB)</span></h6>
											{onboarding.onboarding_status == 0 && canAccess('onboarding_edit') && (
												<Button color="primary" size="sm" onClick={() => setModal({ ...modal, document: true })}>Add Document</Button>
											)}
										</CardHeader>
										<CardBody>
											<Row className="g-4">
												<Col md="2">
													<div className='mb-3'>
														<div className='text-gray text-center'>KTP <span className="text-danger">*</span></div>
														<div className="text-black border border-2 border-light w-100 position-relative" style={{ aspectRatio: '5/6' }}>
															{isLoadingData.document.type == 'KTP' ? (
																<div className='w-100 h-100 d-flex justify-content-center align-items-center'>
																	<Spinner size="md" color='secondary'></Spinner>
																</div>
															) : (
																<>
																	{onboarding?.documents.KTP ? (
																		<div className="onboarding-document">
																			{/\.(jpg|jpeg|png)$/i.test(onboarding.documents['KTP'].onboarding_document_file) ? (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['KTP'].onboarding_document_file}`} target='_blank'>
																					<img src={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['KTP'].onboarding_document_file}`} className='w-100 h-100 image-cover' alt='KTP Document' />
																				</a>
																			) : (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['KTP'].onboarding_document_file}`} target='_blank'>
																					<img src={PDF} className='w-100 h-100' alt='KTP PDF' />
																				</a>
																			)}
																			{canAccess('onboarding_edit') && (
																				<Badge
																					color="danger"
																					className="onboarding-document__delete "
																					onClick={() => handleDeleteDocument('KTP', 'KTP')}
																				>
																					<Icon name="trash" />
																				</Badge>
																			)}
																		</div>
																	) : (
																		<>
																			<input
																				type="file"
																				accept=".jpg, .jpeg, .png, .pdf"
																				className="position-absolute w-100 h-100 clickable"
																				id="customMultipleFiles"
																				style={{ opacity: 0, zIndex: 1 }}
																				onChange={(e) => handleDocumentRequiredUpload('KTP', e)}
																			/>
																			{canAccess('onboarding_edit') && (
																				<button className="position-absolute border-0 w-100 h-100 bg-transparent fw-bold d-flex align-items-center justify-content-center" style={{ zIndex: 0 }}>Upload</button>
																			)}
																		</>
																	)}
																</>
															)}
														</div>
													</div>
												</Col>
												<Col md="2">
													<div className='mb-3'>
														<div className='text-gray text-center'>Psychotest Result <span className="text-danger">*</span></div>
														<div className="text-black border border-2 border-light w-100 position-relative" style={{ aspectRatio: '5/6' }}>
															{isLoadingData.document.type == 'Psychotest Result' ? (
																<div className='w-100 h-100 d-flex justify-content-center align-items-center'>
																	<Spinner size="md" color='secondary'></Spinner>
																</div>
															) : (
																<>
																	{onboarding?.documents['Psychotest Result'] ? (
																		<div className="onboarding-document">
																			{/\.(jpg|jpeg|png)$/i.test(onboarding.documents['Psychotest Result'].onboarding_document_file) ? (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Psychotest Result'].onboarding_document_file}`} target='_blank'>
																					<img src={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Psychotest Result'].onboarding_document_file}`} className='w-100 h-100 image-cover' alt='KTP Document' />
																				</a>
																			) : (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Psychotest Result'].onboarding_document_file}`} target='_blank'>
																					<img src={PDF} className='w-100 h-100' alt='KTP PDF' />
																				</a>
																			)}
																			{canAccess('onboarding_edit') && (
																				<Badge
																					color="danger"
																					className="onboarding-document__delete "
																					onClick={() => handleDeleteDocument('Psychotest Result', 'Psychotest Result')}
																				>
																					<Icon name="trash" />
																				</Badge>
																			)}
																		</div>
																	) : (
																		<>
																			<input
																				type="file"
																				accept=".jpg, .jpeg, .png, .pdf"
																				className="position-absolute w-100 h-100 clickable"
																				id="customMultipleFiles"
																				style={{ opacity: 0, zIndex: 1 }}
																				onChange={(e) => handleDocumentRequiredUpload('Psychotest Result', e)}
																			/>
																			<button className="position-absolute border-0 w-100 h-100 bg-transparent fw-bold d-flex align-items-center justify-content-center" style={{ zIndex: 0 }}>Upload</button>
																		</>
																	)}
																</>
															)}
														</div>
													</div>
												</Col>
												<Col md="2">
													<div className='mb-3'>
														<div className='text-gray text-center'>Interview Result <span className="text-danger">*</span></div>
														<div className="text-black border border-2 border-light w-100 position-relative" style={{ aspectRatio: '5/6' }}>
															{isLoadingData.document.type == 'Psychotest Result' ? (
																<div className='w-100 h-100 d-flex justify-content-center align-items-center'>
																	<Spinner size="md" color='secondary'></Spinner>
																</div>
															) : (
																<>
																	{onboarding?.documents['Interview Result'] ? (
																		<div className="onboarding-document">
																			{/\.(jpg|jpeg|png)$/i.test(onboarding.documents['Interview Result'].onboarding_document_file) ? (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Interview Result'].onboarding_document_file}`} target='_blank'>
																					<img src={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Interview Result'].onboarding_document_file}`} className='w-100 h-100 image-cover' alt='KTP Document' />
																				</a>
																			) : (
																				<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${onboarding.documents['Interview Result'].onboarding_document_file}`} target='_blank'>
																					<img src={PDF} className='w-100 h-100' alt='KTP PDF' />
																				</a>
																			)}
																			{canAccess('onboarding_edit') && (
																				<Badge
																					color="danger"
																					className="onboarding-document__delete "
																					onClick={() => handleDeleteDocument('Interview Result', 'Interview Result')}
																				>
																					<Icon name="trash" />
																				</Badge>
																			)}
																		</div>
																	) : (
																		<>
																			<input
																				type="file"
																				accept=".jpg, .jpeg, .png, .pdf"
																				className="position-absolute w-100 h-100 clickable"
																				id="customMultipleFiles"
																				style={{ opacity: 0, zIndex: 1 }}
																				onChange={(e) => handleDocumentRequiredUpload('Interview Result', e)}
																			/>
																			<button className="position-absolute border-0 w-100 h-100 bg-transparent fw-bold d-flex align-items-center justify-content-center" style={{ zIndex: 0 }}>Upload</button>
																		</>
																	)}
																</>
															)}
														</div>
													</div>
												</Col>
												{onboarding?.documents?.others.map((item) => (
													<Col md="2" key={item.onboarding_document_id} className="onboarding-document__item">
														<div className='mb-3'>
															<div className='text-gray text-center'>
																{item.onboarding_document_name}
															</div>
															<div className="text-black border border-2 border-light w-100 position-relative" style={{ aspectRatio: '5/6' }}>
																{isLoadingData.document.type === item.onboarding_document_id ? (
																	<div className='w-100 h-100 d-flex justify-content-center align-items-center'>
																		<Spinner size="md" color='secondary'></Spinner>
																	</div>
																) : (
																	<div className="onboarding-document">
																		{/\.(jpg|jpeg|png)$/i.test(item.onboarding_document_file) ? (
																			<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${item.onboarding_document_file}`} target='_blank' rel="noopener noreferrer">
																				<img src={`https://is3.cloudhost.id/hrmsfiles/onboarding/${item.onboarding_document_file}`} className='w-100 h-100 image-cover' alt='Document' />
																			</a>
																		) : (
																			<a href={`https://is3.cloudhost.id/hrmsfiles/onboarding/${item.onboarding_document_file}`} target="_blank" rel="noopener noreferrer">
																				<img src={PDF} className="w-100 h-100" alt='Document' />
																			</a>
																		)}
																		{canAccess('onboarding_edit') && (
																			<Badge
																				color="danger"
																				className="onboarding-document__delete "
																				onClick={() => handleDeleteDocument(item.onboarding_document_name, item.onboarding_document_id)}
																			>
																				<Icon name="trash" />
																			</Badge>
																		)}
																	</div>
																)}
															</div>
														</div>
													</Col>
												))}
											</Row>
										</CardBody>
									</Card>
									<Card className='border shadow mt-2 mb-1'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Job History</h6>
											{onboarding?.onboarding_status == 0 && canAccess('onboarding_edit') && (
												<Button color="primary" size="sm" onClick={() => setModal({ ...modal, job: true })} disabled={isLoadingData.job}>
													{isLoadingData.job ? <Spinner size="sm" color='light' /> : 'Add Job History'}
												</Button>
											)}
										</CardHeader>
										<CardBody className='p-0'>
											<DataTable className="border-0">
												<DataTableBody compact>
													<DataTableHead className="nk-tb-item nk-tb-head">
														<DataTableRow size="lg">
															<span className="sub-text">Company</span>
														</DataTableRow>
														<DataTableRow>
															<span className="sub-text">Start Date</span>
														</DataTableRow>
														<DataTableRow>
															<span className="sub-text">End Date</span>
														</DataTableRow>
														<DataTableRow>
															<span className="sub-text">Description</span>
														</DataTableRow>
														{onboarding?.onboarding_status == 0 && canAccess('onboarding_edit') && (
															<DataTableRow className="text-end">
																<span className="sub-text">Action</span>
															</DataTableRow>
														)}
													</DataTableHead>
													{onboarding.jobs.onboardingJobs.length > 0 && onboarding.jobs.onboardingJobs.map((item) => (
														<DataTableItem key={item.onboarding_job_id}>
															<DataTableRow>
																<span className="project-title">
																	<div className="project-info">
																		<h6 className="title">{item.onboarding_job_company}</h6>
																		<div className="text-gray">{item.onboarding_job_position}</div>
																	</div>
																</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">{moment(item.onboarding_job_start, 'Y-MM-DD').format('DD MMMM Y')}</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">{moment(item.onboarding_job_end, 'Y-MM-DD').format('DD MMMM Y')}</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">{item.onboarding_job_description}</span>
															</DataTableRow>
															<DataTableRow className="nk-tb-col-tools text-end">
																{onboarding?.onboarding_status == 0 && canAccess('onboarding_edit') && (
																	<ul className="nk-tb-actions gx-1">
																		<li>
																			<UncontrolledDropdown>
																				<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																					<Icon name="more-h"></Icon>
																				</DropdownToggle>
																				<DropdownMenu end>
																					<ul className="link-list-opt">
																						<li>
																							<DropdownItem
																								tag="a"
																								href="#edit"
																								onClick={(ev) => {
																									ev.preventDefault();
																									setSelectedJob(item);
																									setModal({ ...modal, job: true });
																								}}
																							>
																								<Icon name="edit" />
																								<span>
																									Edit
																								</span>
																							</DropdownItem>
																						</li>
																						<li>
																							<DropdownItem
																								tag="a"
																								href="#edit"
																								onClick={(ev) => {
																									ev.preventDefault();
																									handleJobDelete(item.onboarding_job_id);
																								}}
																							>
																								<Icon name="trash" />
																								<span>
																									Delete
																								</span>
																							</DropdownItem>
																						</li>
																					</ul>
																				</DropdownMenu>
																			</UncontrolledDropdown>
																		</li>
																	</ul>
																)}
															</DataTableRow>
														</DataTableItem>
													))}
													{onboarding.jobs.employeeJobs.length > 0 && onboarding.jobs.employeeJobs.map((item) => (
														<DataTableItem key={item.company_id}>
															<DataTableRow>
																<span className="project-title">
																	<div className="project-info">
																		<h6 className="title">{item.company_name} <Badge color="danger">Existing Employee</Badge></h6>
																		<div className="text-gray">{item.position_name}</div>
																	</div>
																</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">{moment(item.employee_start_join, 'Y-MM-DD').format('DD MMMM Y')}</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">{moment(item.employee_end_contract, 'Y-MM-DD').format('DD MMMM Y')}</span>
															</DataTableRow>
															<DataTableRow>
																<span className="tb-lead">-</span>
															</DataTableRow>
															<DataTableRow className="nk-tb-col-tools text-end">
															</DataTableRow>
														</DataTableItem>
													))}
												</DataTableBody>
												{(onboarding.jobs.employeeJobs.length == 0 && onboarding.jobs.onboardingJobs.length == 0) && (
													<div className="card-inner">
														<div className="text-center">
															<span className="text-silent">Candidate has no have employment history</span>
														</div>
													</div>
												)}
											</DataTable>
										</CardBody>
									</Card>
									<Card className='border border-2 border-danger shadow mt-2'>
										<CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
											<h6 className='mb-0 pb-0'>Reprimand</h6>
										</CardHeader>
										<CardBody className='p-0'>
											<DataTable className="border-0">
												<DataTableBody compact>
													<DataTableHead className="nk-tb-item nk-tb-head">
														<DataTableRow size="lg">
															<span className="sub-text">Name</span>
														</DataTableRow>
														<DataTableRow>
															<span className="sub-text">Date</span>
														</DataTableRow>
														<DataTableRow size="sm">
															<span className="sub-text">File</span>
														</DataTableRow>
														<DataTableRow size="sm">
															<span className="sub-text">Note</span>
														</DataTableRow>
													</DataTableHead>
													{onboarding.reprimands.length > 0 && onboarding.reprimands.map((item) => (
														<DataTableItem key={item.reprimand_id}>
															<DataTableRow>
																<span className='tb-lead'>{item.company_reprimand_name}</span>
															</DataTableRow>
															<DataTableRow>
																<span className='tb-lead'>{moment(item.reprimand_date).format('DD MMMM Y')}</span>
															</DataTableRow>
															<DataTableRow>
																{item.reprimand_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/reprimand/${item.reprimand_file}`} target="_blank" download>
																	<Badge color="light">Download</Badge>
																</a> : <Badge color="light">File not Exist</Badge>}
															</DataTableRow>
															<DataTableRow>
																<span className='tb-lead'>{item.reprimand_note}</span>
															</DataTableRow>
														</DataTableItem>
													))}
												</DataTableBody>
												{onboarding.reprimands.length == 0 && (
													<div className="card-inner">
														<div className="text-center">
															<span className="text-silent">Candidate has no have reprimand history</span>
														</div>
													</div>
												)}
											</DataTable>
										</CardBody>
									</Card>
								</Col>
							</>
						)}
					</Row>
				</Block>

				<ModalJob
					modal={modal.job}
					defaultValue={selectedJob}
					onSubmit={handleJobSubmit}
					isLoading={isLoadingData.job}
					closeModal={() => setModal({ ...modal, job: false })}
				/>
				<ModalEdit
					modal={modal.edit}
					closeModal={resetForm}
					isLoading={isLoadingData.edit}
					formData={formData}
					setFormData={setFormData}
					onSubmit={handleEditOnboarding}
				/>
				<ModalMoveToEmployee
					modal={modal.moveEmployee}
					isLoading={isLoadingData.moveEmployee}
					onSubmit={handleMoveEmployeeToOnboarding}
					closeModal={() => setModal({ ...modal, moveEmployee: false })}
				/>
				<ModalDocument
					modal={modal.document}
					closeModal={() => setModal({ ...modal, document: false })}
					isLoading={isLoadingData.document?.name == 'DCadditional'}
					onSubmit={handleDocumentAdditionalUpload}
				/>
			</Content >
		</>
	) : (
		<AccessDenied />
	)
}

export default OnboardingView;