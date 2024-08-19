import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import Skeleton from "react-loading-skeleton";
import { useNavigate } from 'react-router-dom';
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import { findUpper } from "@utils/Utils";
import Content from "@layout/content/Content";
import { useCompanyMiscListQuery } from "@utils/miscHrmsApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PaginationComponent, ProjectCard, Row, RSelect, UserAvatar } from "@components/Component";

import AddModal from "./addModal";
import { formatNumber } from "../../../utils/Utils";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { useSurveyCreateMutation, useSurveyListQuery } from "./surveyApi";

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const SurveyList = () => {
	const title = "Survey"
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [filterComp, setFilterComp] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(12);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [modal, setModal] = useState({ add: false, edit: false });
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({
		receiver: '',
		company: '',
		branch: '',
		group: '',
		title: '',
		description: '',
	});

	const [createSurveyApi] = useSurveyCreateMutation();
	const [deleteAppraisalTemplateApi] = useSurveyCreateMutation();
	const { data: companies } = useCompanyMiscListQuery();
	const { data: surveys, isFetching, isLoading, refetch } = useSurveyListQuery({
		company: filterComp?.map((company) => company.value),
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

	const onViewClick = (id) => {
		navigate('/principal/survey/view', { state: { id } });
	}

	const onFilterApply = () => {
		setFilterComp(filterCompTemp);
	}

	const onFilterReset = () => {
		setFilterComp([]);
		setFilterCompTemp([]);
	}

	// function to reset the form
	const resetForm = () => {
		setFormData({
			title: '',
			receiver: '',
			company: '',
			branch: '',
			group: '',
			description: '',
		});
	}
	const handleCloseModal = () => {
		setModal({ add: false })
		resetForm();
	};

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	// submit function to add a new item
	const handleCreate = async (submitData) => {
		try {
			const { title, description, company, group, branch, receiver } = submitData;

			setIsLoadingData(true);
			await createSurveyApi({
				title,
				description,
				receiver: receiver.value,
				company: company.value,
				group: ['branch', 'group'].includes(receiver.value) ? group.value : null,
				branch: receiver.value == 'branch' ? branch.value : null,
			}).unwrap();

			setAlert({
				open: true,
				message: 'Survey Has Been Created',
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

	return canAccess('survey_view') ? (
		<>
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
													options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
													className="w-250px"
													placeholder="Select Company"
													value={filterCompTemp}
													onChange={(val) => setFilterCompTemp(val)}
												/>
											</div>
										</li>
										<li className="nk-block-tools-opt">
											<div className="btn-wrap">
												<span className="d-none d-md-block">
													<Button
														disabled={filterCompTemp.length == 0}
														color="light"
														outline
														className="btn-dim"
														onClick={async () => onFilterApply()}
													>
														Apply
													</Button>
													{filterComp.length > 0 && (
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
										{canAccess('survey_add') && (
											<>
												<li className="btn-toolbar-sep"></li>
												<li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
													<Button color="primary">
														<span>Add</span>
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
								{surveys?.totalData > 0 ? surveys?.docs?.map((item) => (
									<Col sm="6" lg="3" xxl="3" key={item.survey_id}>
										<ProjectCard>
											<div className="project-head">
												<a
													href="#title"
													onClick={(ev) => {
														ev.preventDefault();
														canAccess('survey_detail') && onViewClick(item.survey_id);
													}}
													className={`project-title ${!canAccess('survey_detail') && 'unclickable'}`}
												>
													<UserAvatar className="sq" theme={item.color} text={findUpper(item.survey_title)} />
													<div className="project-info">
														<h6 className="title">{item.survey_title}</h6>
														<span className="sub-text ">
															{item.company_name}
														</span>
													</div>
												</a>
												{canAccess('survey_detail') && (
													<UncontrolledDropdown>
														<DropdownToggle
															tag="a"
															className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
														>
															<Icon name="more-h"></Icon>
														</DropdownToggle>
														<DropdownMenu end>
															<ul className="link-list-opt no-bdr">
																<li>
																	<DropdownItem
																		tag="a"
																		href="#edit"
																		onClick={(ev) => {
																			ev.preventDefault();
																			onViewClick(item.survey_id);
																		}}
																	>
																		<Icon name="eye"></Icon>
																		<span>View</span>
																	</DropdownItem>
																</li>
																{item.appraisal_editable == false && (
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#edit"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleDeleteAppraisal(item.survey_id)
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
												{item.survey_description.length > 90 ? item.survey_description.substring(0, 89) + "... " : item.survey_description}
											</div>
											<div className="project-meta">
												<div className="text-muted">{item.company_group_name}</div>
												<div className="text-muted">{item.branch_name}</div>
											</div>
										</ProjectCard>
									</Col>
								)) : (
									<>
										<Block className="mt-5">
											<div className="justify-center flex-column align-center">
												<div className="nk-block-image w-200px">
													<EmptyIcon />
												</div>
												<BlockContent className="mt-4">
													<div className="nk-block-content-head pb-4 px-lg-4 text-center">
														<h5>Create Survey</h5>
														<p className="text-soft">
															Create Survey First.
														</p>
													</div>
												</BlockContent>
												<BlockContent className="flex-shrink-0">
													<Button color="white" onClick={() => { setModal({ add: true }) }} outline className="btn-outline-primary btn-dim">
														Create Survey
													</Button>
												</BlockContent>
											</div>
										</Block>
									</>
								)}
							</>
						)}
					</Row>
				</Block>
				<div className="d-flex justify-between mt-4">
					{!isLoading && surveys?.totalPage > 1 && (
						<>
							<PaginationComponent
								itemPerPage={surveys.limit}
								totalItems={surveys.totalData}
								paginate={onPageChange}
								currentPage={currentPage}
							/>
							<div>
								<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (surveys?.totalData) ? formatNumber(surveys?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(surveys?.totalData ?? 0) : 0}</span>
								<UncontrolledDropdown>
									<DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
										<Icon name="chevron-down"></Icon>
									</DropdownToggle>
									<DropdownMenu end className="dropdown-menu-xs">
										<ul className="link-check">
											<li>
												<span>Show</span>
											</li>
											<li className={itemPerPage === 12 ? "active" : ""}>
												<DropdownItem
													tag="a"
													href="#dropdownitem"
													onClick={(ev) => {
														ev.preventDefault();
														onLimitChange(12);
													}}
												>
													12
												</DropdownItem>
											</li>
											<li className={itemPerPage === 36 ? "active" : ""}>
												<DropdownItem
													tag="a"
													href="#dropdownitem"
													onClick={(ev) => {
														ev.preventDefault();
														onLimitChange(36);
													}}
												>
													36
												</DropdownItem>
											</li>
										</ul>
									</DropdownMenu>
								</UncontrolledDropdown>
							</div>
						</>
					)}
				</div>

				<AddModal
					modal={modal.add}
					formData={formData}
					setFormData={setFormData}
					closeModal={handleCloseModal}
					onSubmit={handleCreate}
					isLoading={isLoadingData}
				/>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};

export default SurveyList;
