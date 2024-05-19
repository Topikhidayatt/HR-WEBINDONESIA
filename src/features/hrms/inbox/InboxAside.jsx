
import { Badge } from "reactstrap";
import SimpleBar from "simplebar-react";

import { Icon } from "@components/Component";
import { navData, navNotif, navRequest } from "./InboxData";

const InboxAside = ({ currentTab, aside, setAside, setCurrentTab, unreadData }) => {

	return (
		<div className={`nk-ibx-aside toggle-screen-lg ${aside ? "content-active" : ""}`}>
			<div className="nk-ibx-head">
				<h5 className="mb-0">Inbox</h5>
			</div>
			<SimpleBar className="nk-ibx-nav">
				<>
					<ul className="nk-ibx-menu">
						{/* {navData.map((item) => (item?.privilege == null || user?.privileges.includes(item?.privilege)) && ( */}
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
						{navRequest.map((item) => (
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
				</>
			</SimpleBar>

		</div>
	);
};

export default InboxAside;
