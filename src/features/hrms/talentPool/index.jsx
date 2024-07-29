import React, { useEffect, useState } from "react";

import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Badge, UncontrolledAlert } from "reactstrap";

import Head from "@layout/head/Head";
import useAccess from "@utils/access";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/Utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PaginationComponent, ProjectCard, Row, UserAvatar } from "@components/Component";

import ModalAdd from "./ModalAdd";
import ModalMoveToOnboarding from "./ModalMoveToOnboarding";
import { useTalentPoolCreateMutation, useTalentPoolListQuery, useTalentPoolMoveToOnboardingMutation } from "./talentPoolApi";

import 'react-loading-skeleton/dist/skeleton.css';

export const TalentList = () => {
	const title = "Talent Pool";
	const { isGranted } = useAccess();

	const [sm, updateSm] = useState(false);
	const [talentChecked, setTalentChecked] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [filterSearch, setFilterSearch] = useState("");
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [itemPerPage, setItemPerPage] = useState(12);
	const [showMore, setShowMore] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [isLoadingData, setIsLoadingData] = useState({ moveToOnboarding: false, add: false });
	const [modal, setModal] = useState({ moveToOnboarding: false, add: false, });
	const [formData, setFormData] = useState({
		company: null,
		group: null,
		branch: null,
		position: null,
	});

	const [createTalentPoolCreateApi] = useTalentPoolCreateMutation();
	const [moveTalentPoolToOnboardingApi] = useTalentPoolMoveToOnboardingMutation();
	const { data: talents, isLoading, refetch } = useTalentPoolListQuery({
		page: currentPage,
		limit: itemPerPage,
		company: filterComp?.map((comp) => comp.value) ?? null,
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

	const toggleShowMore = () => {
		setShowMore(!showMore);
	};

	const onFilterDropdownApply = () => {
		setFilterComp(filterCompTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterComp([]);
		setFilterCompTemp([]);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const handleMoveToOnboarding = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, moveToOnboarding: true });

			await moveTalentPoolToOnboardingApi({
				talents: talentChecked,
				company: sData.company.value,
				group: sData.group.value,
				branch: sData.branch.value,
				position: sData.position.value,
			}).unwrap();

			setAlert({
				open: true,
				message: `Talent Moved To Onboarding`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			resetForm();
			await refetch();
		}
	}

	const onCheckedBoxSingle = (value) => {
		const isChecked = talentChecked.includes(value);
		const updatedCheckboxes = isChecked
			? talentChecked.filter((id) => id !== value)
			: [...talentChecked, value];

		setTalentChecked(updatedCheckboxes);
	}

	const MoreList = ({ jsonString }) => {
		// Parse the JSON string if necessary
		const item = JSON.parse(jsonString);

		return (
			<>
				{item && Object.keys(item).map((key) => (
					<li className="d-flex align-items-start border-bottom py-1" key={key}>
						<span className="me-1">
							<Icon name="circle" />
						</span>
						<span className="badge bg-light text-dark me-1">{key}: </span>
						<span>{item[key] ?? '-'}</span>
					</li>
				))}
			</>
		);
	};

	const handleCreateTalent = async (sData) => {
		try {
			setIsLoadingData({ ...isLoadingData, add: true });

			await createTalentPoolCreateApi({
				name: sData.name,
				email: sData.email,
				address: sData.address,
				phone: sData.phone,
				birthplace: sData.birthplace,
				birthday: moment(sData.birthday).format('Y-MM-DD'),
				study: sData.study.value,
				ktp: sData.ktp,
				roles: sData.roles,
			}).unwrap();

			setAlert({
				open: true,
				message: `Talent Has Been Created`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			resetForm();
			await refetch();
		}
	}

	const resetForm = () => {
		setTalentChecked([]);
		setFormData({
			company: null,
			group: null,
			branch: null,
			position: null,
		});
		setModal({ moveToOnboarding: false, add: false });
		setIsLoadingData({ moveToOnboarding: false, add: false });
	}

	return isGranted('candidate_view') ? (
		<React.Fragment>
			<Head title={title}></Head>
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
										{talentChecked.length > 0 && (
											<>
												<li>
													<Button color="primary" onClick={() => setModal({ moveToOnboarding: true })} disabled={isLoadingData.moveToOnboarding}>Add to Onboarding</Button>
												</li>
											</>
										)}
										<li>
											<div className="form-control-wrap">
												<div className="form-icon form-icon-right">
													<Icon name="search"></Icon>
												</div>
												<input
													type="text"
													className="form-control"
													id="default-04"
													value={filterSearch}
													placeholder="Search Talent Name"
													onChange={(e) => setFilterSearch(e.target.value)}
												/>
											</div>
										</li>
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterCompTemp.length == 0}
															outline
															className="btn btn-light"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterComp.length > 0) && <Button
															color="danger"
															outline
															className="btn ms-1"
															onClick={() => onFilterDropdownReset()}
														>
															Reset
														</Button>}
													</span>
												</div>

											</div>
										</li>
										<li className="btn-toolbar-sep"></li>
										<li>
											<div className="btn-wrap">
												<span className="d-none d-md-block">
													<Button
														outline
														className="btn btn-primary"
														onClick={() => setModal({ ...modal, add: true })}
													>
														Add Talent
													</Button>
												</span>
											</div>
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
					<Row className="g-gs">
						{isLoading ? (
							<>
								{Array.from({ length: 8 }).fill(0).map((_, index) => (
									<Col sm="6" lg="4" xxl="3" key={index}>
										<Skeleton height={422} />
									</Col>
								))}
							</>
						) : (
							<>
								{talents?.docs?.map((item) => (
									<Col sm="6" lg="4" xxl="3" key={item.id}>
										<ProjectCard>
											<div className="project-head">
												<div className="project-title">
													{item?.userImage != null ? (
														<UserAvatar className="md sq" theme={item.avatarClass} image={`https://is3.cloudhost.id/hrmsfiles/${item?.userImage}`} />
													) : (
														<UserAvatar className="md sq" theme={item.avatarClass} text={findUpper(item.fullname)} />
													)}

													<div className="project-info">
														<h6 className="title">{item.fullname}</h6>
														<span className="sub-text mt-1">
															{item.roles.split(',').map((item) => (
																<Badge color="outline-primary me-1">{item}</Badge>
															))}
														</span>
													</div>
												</div>
												<div className="custom-control custom-checkbox" style={{ marginRight: '-15px' }}>
													<input
														type="checkbox" className="custom-control-input"
														id={`talent_${item.id}`}
														checked={talentChecked.includes(item.id)}
														onChange={() => onCheckedBoxSingle(item.id)}
													/>
													<label className="custom-control-label" htmlFor={`talent_${item.id}`}></label>
												</div>
											</div>

											<div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
												<ul className="mb-0 pb-0">
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="cc-alt"></Icon></span>
														<span>{item.ktp ?? '-'}</span>
													</li>
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="mobile"></Icon></span>
														<span>{item.phone ?? '-'}</span>
													</li>
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="calender-date"></Icon></span>
														<span>{item.birthday ? moment(item.birthday).format('DD MMM Y') : '-'}</span>
													</li>
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="mail"></Icon></span>
														<span>{item.email ?? '-'}</span>
													</li>
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="map-pin"></Icon></span>
														<span>{item.address ?? '-'}</span>
													</li>
													<li className="d-flex border-bottom py-1">
														<span className="me-1"><Icon name="award"></Icon></span>
														<span>{item.study ?? '-'}</span>
													</li>
													{/* {showMore && <MoreList jsonString={item?.others} />}
													<li className="d-flex justify-content-center py-2">
														<Button color="light" className="btn-sm" onClick={toggleShowMore}>
															{showMore ? 'Show Less' : 'Show More'}
														</Button>
													</li> */}
												</ul>
											</div>
										</ProjectCard>
									</Col>
								))}
							</>
						)}

					</Row>
					<div className="mt-3">
						{!isLoading && talents?.totalPage > 1 && (
							<>
								<PaginationComponent
									itemPerPage={talents.limit}
									totalItems={talents.totalData}
									paginate={onPageChange}
									currentPage={currentPage}
								/>
								<div>
									<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (talents?.totalData) ? formatNumber(talents?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(talents?.totalData ?? 0) : 0}</span>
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
				</Block>
				<ModalMoveToOnboarding
					modal={modal.moveToOnboarding}
					isLoading={isLoadingData.moveToOnboarding}
					closeModal={resetForm}
					formData={formData}
					setFormData={setFormData}
					onSubmit={handleMoveToOnboarding}
				/>
				<ModalAdd
					modal={modal.add}
					onSubmit={handleCreateTalent}
					closeModal={() => setModal({ ...modal, add: false })}
					isLoading={isLoadingData.add}
				/>
			</Content>
		</React.Fragment>
	) : (
		<React.Fragment>
			<Head title="Access Denied"></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle page>Access Denied</BlockTitle>
						</BlockHeadContent>
					</BlockBetween>
				</BlockHead>
			</Content>
		</React.Fragment>
	);
};

export default TalentList;
