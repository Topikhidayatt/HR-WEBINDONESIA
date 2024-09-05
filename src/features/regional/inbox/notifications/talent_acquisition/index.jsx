import React from "react";

import moment from "moment";
import SimpleBar from "simplebar-react";
import { useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { Icon } from "@components/Component";

import { findUpper } from "../../../../../utils/Utils";
import EmptyIcon from '../../../../../assets/svgs/empty.svg?react';
import { Block, BlockContent, UserAvatar } from '../../../../../components/Component';
import { useNotificationListQuery, useNotificationReadMutation } from "../notificationApi";

const NotificationTalentAcquisitionList = () => {
	const navigate = useNavigate();

	const { data: notifications, isFetching } = useNotificationListQuery('talent-acquisition');
	const [notificationReadApi] = useNotificationReadMutation();

	const onListClick = async (ev, item) => {
		ev.preventDefault();
		await notificationReadApi(item.notification_id).unwrap();

		// Redirect to document
		navigate(`/recruitment/talent-acquisition/${item.notification_value_decripted}`);
	};

	return (
		<div className="nk-ibx-body bg-white">
			<React.Fragment>
				<div className="nk-ibx-head">
					<div className="nk-ibx-head-actions">
						<h5 className="mb-0">Talent Acquisition Notification</h5>
					</div>
				</div>

				<React.Fragment>
					<SimpleBar className="nk-ibx-list">
						{isFetching ? (
							<div className="d-flex flex-row justify-content-center align-items-center mt-5">
								<Spinner size="lg" type="grow" color="primary"></Spinner>
							</div>
						) : notifications?.length > 0 ? (
							notifications?.map((item) => {
								return (
									<div className="nk-ibx-item is-unread" key={item.notification_id}>
										<a
											href="#item"
											onClick={(ev) => {
												onListClick(ev, item);
											}}
											className="nk-ibx-link current"
										>
											<span></span>
										</a>
										<div className="nk-ibx-item-elem nk-ibx-item-user">
											<div className="user-card">
												<UserAvatar text={findUpper(item.sender_name)} image={item.sender_image} className="sq" theme="primary" />
												<div className="user-name">
													<div className="lead-text fw-bold mb-1">{item.sender_name}</div>
													<span className="text-muted fw-normal">{item.notification_title}</span>
												</div>
											</div>
										</div>
										<div className="nk-ibx-item-elem nk-ibx-item-fluid">
											<div className="nk-ibx-context-group">
												<div className="nk-ibx-context-badges">
													<Badge color="secondary">Unread </Badge>
												</div>
												<div className="nk-ibx-context">
													<span className="nk-ibx-context-text">
														<span className="heading">
															{item.notification_description}
														</span>{" "}
													</span>
												</div>
											</div>
										</div>
										<div className="nk-ibx-item-elem">
											<div className="sub-text">{moment(item.notification_created).format('DD MMM Y hh:mm A')}</div>
										</div>
										<div className="nk-ibx-item-elem nk-ibx-item-tools">
											<div className="ibx-actions">
												<ul className="ibx-actions-visible gx-2">
													<li>
														<UncontrolledDropdown>
															<DropdownToggle
																tag={"a"}
																href="#item"
																onClick={(ev) => ev.preventDefault()}
																className="dropdown-toggle btn btn-sm btn-icon btn-trigger"
															>
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#item"
																			onClick={(ev) => {
																				ev.preventDefault();
																			}}
																		>
																			<Icon name="eye"></Icon>
																			<span>View</span>
																		</DropdownItem>
																	</li>
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</li>
												</ul>
											</div>
										</div>
									</div>
								);
							})
						) : (
							<Block className="mt-5 pb-5">
								<div className="justify-center flex-column align-center">
									<div className="nk-block-image w-200px">
										<EmptyIcon />
									</div>
									<BlockContent>
										<div className="nk-block-content-head pb-4 px-lg-4 text-center mt-5">
											<h5>No Notification Talent Acquisition Found!</h5>
											<p className="text-soft">
												We don't have any new notification Talent Acquisition to share at this time. <br /> Please check back later for updates and important information.
											</p>
										</div>
									</BlockContent>
								</div>
							</Block>
						)}
					</SimpleBar>
				</React.Fragment>
			</React.Fragment>
		</div>
	);
};

export default NotificationTalentAcquisitionList;
