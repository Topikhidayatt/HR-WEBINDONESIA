import React, { useState } from "react";

import Skeleton from "react-loading-skeleton";
import { Card, CardTitle, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Birthday from "./widgets/birthday/Birthday";
import { formatNumber } from "../../../utils/utils";
import Content from "../../../layout/content/Content";
import NewEmployee from "./widgets/employee/Employee";
import Reprimand from "./widgets/reprimand/Reprimand";
import GendeAge from "./widgets/gender-age/GenderAge";
import EndContract from "./widgets/endcontract/Employee";
import { useDashboardDataQuery } from "./widgets/dashboardApi";
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PreviewCard, Row, TooltipComponent } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const HomePage = () => {
	const [sm, updateSm] = useState(false);

	const { data: dashboard, isFetching } = useDashboardDataQuery('general');

	return (
		<React.Fragment>
			<Head title="Overview Dashboard" />
			<Content>
				<BlockHead size="sm">
					<div className="nk-block-between">
						<BlockHeadContent>
							<BlockTitle page tag="h3">
								Overview
							</BlockTitle>
							<BlockDes className="text-soft">
								<p>Dashboard overview detail.</p>
							</BlockDes>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="more-v"></Icon>
								</Button>
								<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
									<ul className="nk-block-tools g-3">
										<li className="nk-block-tools-opt">
											<UncontrolledDropdown>
												<DropdownToggle tag="a" className="dropdown-toggle btn btn-primary">
													<span>Reports</span>
													<Icon className="dd-indc" name="chevron-right"></Icon>
												</DropdownToggle>
												<DropdownMenu>
													<ul className="link-list-opt no-bdr">
														<li>
															<DropdownItem
																href="#dropdownitem"
																onClick={(ev) => {
																	ev.preventDefault();
																}}
															>
																Employee
															</DropdownItem>
														</li>
														<li>
															<DropdownItem
																href="#dropdownitem"
																onClick={(ev) => {
																	ev.preventDefault();
																}}
															>
																Attendance
															</DropdownItem>
														</li>
														<li>
															<DropdownItem
																href="#dropdownitem"
																onClick={(ev) => {
																	ev.preventDefault();
																}}
															>
																Payroll
															</DropdownItem>
														</li>
													</ul>
												</DropdownMenu>
											</UncontrolledDropdown>
										</li>
									</ul>
								</div>
							</div>
						</BlockHeadContent>
					</div>
				</BlockHead>
				<Block>
					<Row className="g-gs">
						<Col lg="7">
							{isFetching ? (
								<Skeleton height={335} />
							) : (
								<PreviewCard>
									<GendeAge data={dashboard?.ages ?? {}} />
								</PreviewCard>
							)}
						</Col>
						<Col lg="5">
							<Row className="g-gs">
								<Col lg="6">
									{isFetching ? (
										<Skeleton height={154} />
									) : (
										<PreviewCard>
											<div className="card-title-group align-start mb-2">
												<CardTitle>
													<h6 className="title">Active Employee</h6>
												</CardTitle>
												<div className="card-tools">
													<TooltipComponent
														icon="help-fill"
														iconClass="card-hint"
														direction="left"
														id="Tooltip-2"
														text="Total active employee"
													/>
												</div>
											</div>
											<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
												<div className="nk-sale-data">
													<span className="amount">{formatNumber(dashboard.activeEmployee)}</span>
													<span className="sub-title">
														Since this month
													</span>
												</div>
											</div>
										</PreviewCard>
									)}
								</Col>
								<Col lg="6">
									{isFetching ? (
										<Skeleton height={154} />
									) : (
										<PreviewCard>
											<div className="card-title-group align-start mb-2">
												<CardTitle>
													<h6 className="title">Non-Active Employee</h6>
												</CardTitle>
												<div className="card-tools">
													<TooltipComponent
														icon="help-fill"
														iconClass="card-hint"
														direction="left"
														id="Tooltip-2"
														text="Total available talent"
													/>
												</div>
											</div>
											<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
												<div className="nk-sale-data">
													<span className="amount">{formatNumber(dashboard.nonActiveEmployee)}</span>
													<span className="sub-title">
														Total employee non-active
													</span>
												</div>
											</div>
										</PreviewCard>
									)}
								</Col>
								<Col lg="6">
									{isFetching ? (
										<Skeleton height={154} />
									) : (
										<PreviewCard>
											<div className="card-title-group align-start mb-2">
												<CardTitle>
													<h6 className="title">Active Company</h6>
												</CardTitle>
												<div className="card-tools">
													<TooltipComponent
														icon="help-fill"
														iconClass="card-hint"
														direction="left"
														id="Tooltip-2"
														text="Total assets"
													/>
												</div>
											</div>
											<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
												<div className="nk-sale-data">
													<span className="amount">{formatNumber(dashboard.companyTotal)}</span>
													<span className="sub-title">
														All company
													</span>
												</div>
											</div>
										</PreviewCard>
									)}
								</Col>
								<Col lg="6">
									{isFetching ? (
										<Skeleton height={154} />
									) : (
										<PreviewCard>
											<div className="card-title-group align-start mb-2">
												<CardTitle>
													<h6 className="title">Total Assets</h6>
												</CardTitle>
												<div className="card-tools">
													<TooltipComponent
														icon="help-fill"
														iconClass="card-hint"
														direction="left"
														id="Tooltip-2"
														text="Total employee birthday"
													/>
												</div>
											</div>
											<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
												<div className="nk-sale-data">
													<span className="amount">{formatNumber(dashboard.assetTotal)}</span>
													<span className="sub-title">
														All Items
													</span>
												</div>
											</div>
										</PreviewCard>
									)}
								</Col>
							</Row>
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={342} />
							) : (
								<Card className="card-bordered card-full">
									<NewEmployee data={dashboard.newEmployee} />
								</Card>
							)}
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={342} />
							) : (
								<Card className="card-bordered card-full">
									<EndContract data={dashboard.endContractEmployee} />
								</Card>
							)}

						</Col>
						<Col lg="6">
							<Card className="card-bordered card-full">
								<Reprimand />
							</Card>
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={342} />
							) : (
								<Card className="card-bordered card-full">
									<Birthday data={dashboard.birthdayEmployee} />
								</Card>
							)}
						</Col>
					</Row>
				</Block>
			</Content>
		</React.Fragment>
	);
};

export default HomePage;
