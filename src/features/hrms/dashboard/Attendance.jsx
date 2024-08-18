import React, { useState } from "react";

import Skeleton from "react-loading-skeleton";
import { Card, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import Leave from "./widgets/leave/Leave";
import Head from "../../../layout/head/Head";
import Permit from "./widgets/permit/Permit";
import Overtime from "./widgets/overtime/Overtime";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import PresentChart from "./widgets/present/PresentChart";
import { useDashboardDataQuery } from "./widgets/dashboardApi";
import RecentAttendance from "./widgets/attendance/RecentAttendance";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, PreviewAltCard, PreviewCard, Row } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const Attendance = () => {
	const [sm, updateSm] = useState(false);
	const { canAccess } = useAccess();

	const { data: dashboard, isFetching } = useDashboardDataQuery('attendance');

	return canAccess('dashboard_attendance_view') ? (
		<>
			<Head title="Attendance Dashboard"></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle page tag="h3">
								Attendance Overview
							</BlockTitle>
							<BlockDes className="text-soft">
								<p>Dashboard for attendance performance</p>
							</BlockDes>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="more-v" />
								</Button>
								<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
									<ul className="nk-block-tools g-3">
										<li className="nk-block-tools-opt">
											<Button color="primary">
												<Icon name="reports" />
												<span>Reports</span>
											</Button>
										</li>
									</ul>
								</div>
							</div>
						</BlockHeadContent>
					</BlockBetween>
				</BlockHead>
				<Block>
					<Row className="g-gs">
						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.total ?? '0')}</span>
											<span className="sub-title">
												Today Attendance
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>

						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.late ?? '0')}</span>
											<span className="sub-title">
												Today Late
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>
						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.dayoff ?? '0')}</span>
											<span className="sub-title">
												Today Day Off
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>
						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.overtime ?? '0')}</span>
											<span className="sub-title">
												Today Overtime
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>
						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.permit ?? '0')}</span>
											<span className="sub-title">
												Today Permit
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>
						<Col lg="2">
							{isFetching ? (
								<Skeleton height={117.28} />
							) : (
								<PreviewCard>
									<div className="align-end flex-sm-wrap g-4 flex-md-nowrap">
										<div className="nk-sale-data">
											<span className="amount fw-bold">{formatNumber(dashboard?.summary?.leave ?? '0')}</span>
											<span className="sub-title">
												Today Leave
											</span>
										</div>
									</div>
								</PreviewCard>
							)}
						</Col>

						<Col lg="4">
							{isFetching ? (
								<Skeleton height={390.5} />
							) : (
								<Card className="card-full card-bordered">
									<RecentAttendance data={dashboard.attendances} />
								</Card>
							)}
						</Col>
						<Col lg="4">
							{isFetching ? (
								<Skeleton height={390.5} />
							) : (
								<PreviewAltCard className="h-100 card-bordered">
									<PresentChart data={dashboard.summary} />
								</PreviewAltCard>
							)}
						</Col>
						<Col lg="4">
							{isFetching ? (
								<Skeleton height={390} />
							) : (
								<Card className="card-bordered card-full">
									<Overtime data={dashboard.overtimes} />
								</Card>
							)}
						</Col>

						<Col lg="6">
							{isFetching ? (
								<Skeleton height={341} />
							) : (
								<Card className="card-bordered card-full">
									<Leave data={dashboard.leaves} />
								</Card>
							)}
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={341} />
							) : (
								<Card className="card-bordered card-full">
									<Permit data={dashboard.permits} />
								</Card>
							)}
						</Col>
					</Row>
				</Block>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};
export default Attendance;
