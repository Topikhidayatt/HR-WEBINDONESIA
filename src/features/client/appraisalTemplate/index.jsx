import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { useNavigate } from 'react-router-dom';
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import { findUpper } from "@utils/Utils";
import Content from "@layout/content/Content";
import { usePositionListQuery } from "@utils/miscCompanyApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, ProjectCard, Row, RSelect, UserAvatar } from "@components/Component";

import AddModal from "./AddModal";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { useAppraisalTemplateCreateMutation, useAppraisalTemplateDeleteMutation, useAppraisalTemplateListQuery } from "./appraisalTemplateApi";

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const AppraisalTemplate = () => {
	const title = "Appraisal Template"
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [filterPos, setFilterPos] = useState([]);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [modal, setModal] = useState({ add: false, edit: false });
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({ title: '', assessment: 0, description: '', company: '', group: '', position: '' });

	const [createAppraisalTemplateApi] = useAppraisalTemplateCreateMutation();
	const [deleteAppraisalTemplateApi] = useAppraisalTemplateDeleteMutation();
	const { data: positions } = usePositionListQuery();
	const { data: appraisals, isFetching, refetch } = useAppraisalTemplateListQuery({
		position: filterPos?.map((company) => company.value),
	});

	const navigate = useNavigate();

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

	const onViewClick = (id) => {
		navigate('/management/appraisal-template/view', { state: { id } });
	}

	const onFilterApply = () => {
		setFilterPos(filterPosTemp);
	}

	const onFilterReset = () => {
		setFilterPos([]);
		setFilterPosTemp([]);
	}

	// function to reset the form
	const resetForm = () => {
		setFormData({
			title: '',
			assessment: '',
			description: '',
			company: '',
			group: '',
			position: '',
		});
	};

	const handleCloseModal = () => {
		setModal({ add: false })
		resetForm();
	};

	// submit function to add a new item
	const handleCreate = async (submitData) => {
		try {
			const { title, description, company, group, position, assessment } = submitData;

			setIsLoadingData(true);
			await createAppraisalTemplateApi({
				title,
				assessment,
				description,
				company: company.value,
				group: group.value != 0 ? group.value : null,
				position: position.value != 0 ? position.value : null,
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
			await refetch();
		}
	};

	const handleDeleteAppraisal = async (appraisalId) => {
		Swal.fire({
			title: `Delete Appraisal?`,
			text: "Are you sure want to delete this Appraisal?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData(true);
					await deleteAppraisalTemplateApi(appraisalId).unwrap();

					setAlert({
						open: true,
						message: `Appraisal has been Deleted`,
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


	return canAccess('appraisal_template_view') ? (
		<React.Fragment>
			<Head title={title} />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle page>{title}</BlockTitle>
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
											<div className="form-wrap">
												<RSelect
													isMulti
													options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
													className="w-250px"
													placeholder="Select Position"
													value={filterPosTemp}
													onChange={(val) => setFilterPosTemp(val)}
												/>
											</div>
										</li>
										<li className="nk-block-tools-opt">
											<div className="btn-wrap">
												<span className="d-none d-md-block">
													<Button
														disabled={filterPosTemp.length == 0}
														color="light"
														outline
														className="btn-dim"
														onClick={async () => onFilterApply()}
													>
														Apply
													</Button>
													{filterPos.length > 0 && (
														<Button
															color="danger"
															outline
															className="btn-dim ms-2"
															onClick={() => onFilterReset()}
														>
															Reset
														</Button>
													)}
												</span>
											</div>
										</li>
										{canAccess('appraisal_template_add') && (
											<>
												<li className="btn-toolbar-sep"></li>
												<li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
													<Button color="primary">
														<span>Add Appraisal Template</span>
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
					<Row className="g-gs">
						{isFetching ? (
							<>
								{[...Array(8)].map((_, index) => (
									<Col key={index} sm="6" lg="4" xxl="3">
										<Skeleton height={189.7} />
									</Col>
								))}
							</>
						) : (
							<>
								{appraisals.length > 0 ? appraisals?.map((item) => (
									<Col sm="6" lg="4" xxl="3" key={item.appraisal_id}>
										<ProjectCard>
											<div className="project-head">
												<a
													href="#title"
													onClick={(ev) => {
														ev.preventDefault();
														canAccess('appraisal_template_detail') && onViewClick(item.appraisal_id);
													}}
													className={`project-title ${!canAccess('appraisal_template_detail') && 'unclickable'}`}
												>
													<UserAvatar className="sq" theme={item.color} text={findUpper(item.appraisal_name)} />
													<div className="project-info">
														<h6 className="title">{item.appraisal_name}</h6>
														<span className="sub-text ">
															{item.company_name}
														</span>
													</div>
												</a>
												{canAccess(['appraisal_template_detail', 'appraisal_template_delete']) && (
													<UncontrolledDropdown>
														<DropdownToggle
															tag="a"
															className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
														>
															<Icon name="more-h"></Icon>
														</DropdownToggle>
														<DropdownMenu end>
															<ul className="link-list-opt no-bdr">
																{canAccess('appraisal_template_detail') && (
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#edit"
																			onClick={(ev) => {
																				ev.preventDefault();
																				onViewClick(item.appraisal_id);
																			}}
																		>
																			<Icon name="eye"></Icon>
																			<span>View</span>
																		</DropdownItem>
																	</li>
																)}
																{item.appraisal_editable == false && canAccess('appraisal_template_delete') && (
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#edit"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleDeleteAppraisal(item.appraisal_id)
																			}}
																		>
																			{isLoadingData.createCriteria ? <Spinner color="light" size={"sm"} /> : (
																				<>
																					<Icon name="trash"></Icon>
																					<span>Delete</span>
																				</>
																			)}
																		</DropdownItem>
																	</li>
																)}
															</ul>
														</DropdownMenu>
													</UncontrolledDropdown>
												)}
											</div>
											<div className="project-details">
												{item.appraisal_description.length > 90 ? item.appraisal_description.substring(0, 89) + "... " : item.appraisal_description}
											</div>
											<div className="project-meta">
												<div className="text-muted">{item.company_group_name}</div>

												<div className="text-muted">{item.position_name}</div>
											</div>
										</ProjectCard>
									</Col>
								)) : (
									<>
										<Block className="mt-5 pb-5">
											<div className="justify-center flex-column align-center">
												<div className="nk-block-image w-200px">
													<EmptyIcon />
												</div>
												<BlockContent className="mt-4">
													<div className="nk-block-content-head pb-4 px-lg-4 text-center">
														<h5>Create Appraisal Template</h5>
														<p className="text-soft">
															Create Appraisal Template First.
														</p>
													</div>
												</BlockContent>
												{canAccess('appraisal_template_add') && (
													<BlockContent className="flex-shrink-0">
														<Button color="white" onClick={() => { setModal({ add: true }) }} outline className="btn-outline-primary btn-dim">
															Create Appraisal Template
														</Button>
													</BlockContent>
												)}
											</div>
										</Block>
									</>
								)}
							</>
						)}
					</Row>
				</Block>

				<AddModal
					modal={modal.add}
					formData={formData}
					setFormData={setFormData}
					closeModal={handleCloseModal}
					onSubmit={handleCreate}
					isLoading={isLoadingData}
				/>
			</Content>
		</React.Fragment >
	) : (
		<AccessDenied />
	);
};

export default AppraisalTemplate;
