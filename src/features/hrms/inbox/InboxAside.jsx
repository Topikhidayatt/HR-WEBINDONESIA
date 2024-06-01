import { Badge } from "reactstrap";
import SimpleBar from "simplebar-react";

import { Icon } from "@components/Component";

import { navData, navNotif } from "./InboxData";
import { useInboxCountsQuery } from "./inboxApi";
import { useEffect } from "react";

const InboxAside = ({ currentTab, aside, setAside, setCurrentTab }) => {
	const { data: counts, refetch } = useInboxCountsQuery();

	useEffect(() => {
		refetch();
	}, [currentTab]);


	return (
		<div className={`nk-ibx-aside toggle-screen-lg ${aside ? "content-active" : ""}`}>
			<div className="nk-ibx-head">
				<h5 className="mb-0">Inbox</h5>
			</div>
			<SimpleBar className="nk-ibx-nav">
				<>
					<ul className="nk-ibx-menu">
						{navData.map((item) => (
							<li className={currentTab === item.component ? "active" : ""} key={item.component}>
								<a
									className="nk-ibx-menu-item"
									href="#menu-item"
									onClick={(ev) => {
										ev.preventDefault();
										setCurrentTab(item.component);
										setAside(false);
									}}
								>
									<Icon name={item?.icon}></Icon>
									<span className="nk-ibx-menu-text">{item?.name}</span>
									{item?.unread > 0 && (
										<Badge color={item?.badge?.theme} pill>{item?.unread}</Badge>
									)}
								</a>
							</li>
						))}
					</ul>
					<div className="nk-ibx-nav-head">
						<h6 className="title">Notifications</h6>
					</div>
					<ul className="nk-ibx-menu">
						{navNotif.map((item) => (
							<li className={currentTab === item.component ? "active" : ""} key={item.component}>
								<a
									className="nk-ibx-menu-item"
									href="#menu-item"
									onClick={(ev) => {
										ev.preventDefault();
										setCurrentTab(item.component);
										setAside(false);
									}}
								>
									<Icon name={item?.icon}></Icon>
									<span className="nk-ibx-menu-text">{item?.name}</span>
									{item?.unread > 0 && (
										<Badge color={item?.badge?.theme} pill>{item?.unread}</Badge>
									)}
								</a>
							</li>
						))}
					</ul>
					<div className="nk-ibx-nav-head">
						<h6 className="title">Requests</h6>
					</div>
					<ul className="nk-ibx-menu">
						<li className={currentTab === 'InboxEmployeeNew' ? "active" : ""} key={'InboxEmployeeNew'}>
							<a
								className="nk-ibx-menu-item"
								href="#menu-item"
								onClick={(ev) => {
									ev.preventDefault();
									setCurrentTab('InboxEmployeeNew');
									setAside(false);
								}}
							>
								<Icon name={'user-add'}></Icon>
								<span className="nk-ibx-menu-text">{'Create'}</span>
								{counts && counts?.requests?.total_create > 0 && (
									<Badge color="danger" pill>{counts?.requests?.total_create > 99 ? '99+' : counts?.requests?.total_create}</Badge>
								)}
							</a>
						</li>
						<li className={currentTab === 'InboxEditProfile' ? "active" : ""} key={'InboxEditProfile'}>
							<a
								className="nk-ibx-menu-item"
								href="#menu-item"
								onClick={(ev) => {
									ev.preventDefault();
									setCurrentTab('InboxEditProfile');
									setAside(false);
								}}
							>
								<Icon name={'account-setting'}></Icon>
								<span className="nk-ibx-menu-text">{'Change Profile'}</span>
								{/* TODO */}
								{counts && counts?.requests?.total_change > 0 && (
									<Badge color="danger" pill>{counts?.requests?.total_change > 99 ? '99+' : counts?.requests?.total_change}</Badge>
								)}
							</a>
						</li>
						<li className={currentTab === 'InboxEmployeeUpdate' ? "active" : ""} key={'InboxEmployeeUpdate'}>
							<a
								className="nk-ibx-menu-item"
								href="#menu-item"
								onClick={(ev) => {
									ev.preventDefault();
									setCurrentTab('InboxEmployeeUpdate');
									setAside(false);
								}}
							>
								<Icon name={'users'}></Icon>
								<span className="nk-ibx-menu-text">{'Update'}</span>
								{counts && counts?.requests?.total_update > 0 && (
									<Badge color="danger" pill>{counts?.requests?.total_update > 99 ? '99+' : counts?.requests?.total_update}</Badge>
								)}
							</a>
						</li>
						<li className={currentTab === 'InboxDeactivate' ? "active" : ""} key={'InboxDeactivate'}>
							<a
								className="nk-ibx-menu-item"
								href="#menu-item"
								onClick={(ev) => {
									ev.preventDefault();
									setCurrentTab('InboxDeactivate');
									setAside(false);
								}}
							>
								<Icon name={'user-remove'}></Icon>
								<span className="nk-ibx-menu-text">{'Deativate'}</span>
								{counts && counts?.requests?.total_deactivate > 0 && (
									<Badge color="danger" pill>{counts?.requests?.total_deactivate > 99 ? '99+' : counts?.requests?.total_deactivate}</Badge>
								)}
							</a>
						</li>
						<li className={currentTab === 'InboxReactivate' ? "active" : ""} key={'InboxReactivate'}>
							<a
								className="nk-ibx-menu-item"
								href="#menu-item"
								onClick={(ev) => {
									ev.preventDefault();
									setCurrentTab('InboxReactivate');
									setAside(false);
								}}
							>
								<Icon name={'user-check'}></Icon>
								<span className="nk-ibx-menu-text">{'Reactivate'}</span>
								{counts && counts?.requests?.total_reactivate > 0 && (
									<Badge color="danger" pill>{counts?.requests?.total_reactivate > 99 ? '99+' : counts?.requests?.total_reactivate}</Badge>
								)}
							</a>
						</li>
					</ul>
				</>
			</SimpleBar>
		</div>
	);
};

export default InboxAside;
