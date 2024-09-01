import React, { useState } from "react";

import moment from "moment";
import SimpleBar from "simplebar-react";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { Icon } from "@components/Component";

import InboxMessages from "./InboxMessages";
import { useAnnouncementListQuery } from "./announcementApi";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { Block, BlockContent } from "../../../../components/Component";

const InboxBody = () => {
	const [messageView, setMessageView] = useState(false);

	const [mailData, setMailData] = useState(1);
	const { data: announcements, isFetching } = useAnnouncementListQuery();

	const toggleMessageView = () => {
		setMessageView(!messageView);
	};

	const onListClick = (ev, item) => {
		ev.preventDefault();
		toggleMessageView();
		setMailData(item);
	};

	return (
		<div className="nk-ibx-body bg-white">
			{messageView ? (
				<InboxMessages
					mailData={mailData}
					setMailData={setMailData}
					toggleMessageView={toggleMessageView}
				/>
			) : (
				<React.Fragment>
					<div className="nk-ibx-head">
						<div className="nk-ibx-head-actions">
							<h5 className="mb-0">Announcement</h5>
						</div>
					</div>

					<React.Fragment>
						<SimpleBar className="nk-ibx-list">
							{isFetching ? (
								<div className="d-flex flex-row justify-content-center align-items-center mt-5">
									<Spinner size="lg" type="grow" color="primary"></Spinner>
								</div>
							) : announcements?.length > 0 ? (
								announcements.map((item) => {
									return (
										<div className={`nk-ibx-item is-unread`} key={item.announce_id}>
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
													<div className="user-name">
														<div className="lead-text fw-bold">{item.announce_title}</div>
													</div>
												</div>
											</div>
											<div className="nk-ibx-item-elem nk-ibx-item-fluid">
												<div className="nk-ibx-context-group">
													<div className="nk-ibx-context">
														<span className="nk-ibx-context-text">
															<span className="heading">
																{item.announce_description_text}
															</span>{" "}
														</span>
													</div>
												</div>
											</div>
											<div className="nk-ibx-item-elem">
												<div className="sub-text">{moment(item.announce_created).format('DD MMM Y hh:mm A')}</div>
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
																					toggleMessageView();
																					setMailData(item);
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
												<h5>No Announcement Found!</h5>
												<p className="text-soft">
													We don't have any new announcements to share at this time. Please check back later for updates and important information.
												</p>
											</div>
										</BlockContent>
									</div>
								</Block>
							)}
						</SimpleBar>
					</React.Fragment>
				</React.Fragment>
			)}
		</div>
	);
};

export default InboxBody;
