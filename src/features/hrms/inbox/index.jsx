import React, { Suspense, useEffect, useState } from "react";

import { Spinner } from "reactstrap";

import Head from "@layout/head/Head";
import ContentAlt from "@layout/content/ContentAlt";
import { navNotifications } from "./InboxData";

import InboxAside from "./InboxAside";

import NotificationDocument from "./notifications/document";
import NotificationLoanList from "./notifications/loan";
import NotificationReimburseList from "./notifications/reimburse";

import RequestEmployeeNew from "./requests/employeenew";
import RequestDeactivate from "./requests/deactivate";
import RequestReactivate from "./requests/reactivate";
import RequestUpdate from "./requests/employeechange";
import RequestEmployeeUpdate from "./requests/employeeupdate";

import useAccess from "../../../utils/access";


const Inbox = () => {
	const [currentTab, setCurrentTab] = useState("InboxOvertime");
	const [aside, setAside] = useState(false);
	const { canAccess } = useAccess();

	// Resizes
	useEffect(() => {
		resizeFunc();
		window.addEventListener("resize", resizeFunc);
		return () => {
			window.removeEventListener("resize", resizeFunc);
		};
	}, []);

	useEffect(() => {
		// Get First Menu CanAccess By Permissions
		const firstMenu = navNotifications.find((item) => canAccess(item.permission));

		if (firstMenu) {
			setCurrentTab(firstMenu.component);
		}
	}, []);

	const resizeFunc = () => {
		setAside(false);
	};

	return (
		<React.Fragment>
			<Head title="Inbox"></Head>
			<ContentAlt>
				<div className="nk-ibx">
					<InboxAside
						aside={aside}
						setAside={setAside}
						currentTab={currentTab}
						setCurrentTab={setCurrentTab}
					/>
					{aside && <div className="toggle-overlay" onClick={() => setAside(!aside)}></div>}

					{currentTab === 'document' && (
						<NotificationDocument
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'loan' && (
						<NotificationLoanList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'reimburse' && (
						<NotificationReimburseList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'InboxEditProfile' && (
						<RequestUpdate
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxEmployeeNew' && (
						<RequestEmployeeNew
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxEmployeeUpdate' && (
						<RequestEmployeeUpdate
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxDeactivate' && (
						<RequestDeactivate
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxReactivate' && (
						<Suspense fallback={(
							<div className="text-center align-cente">
								<Spinner />
							</div>
						)}>
							<RequestReactivate
								aside={aside}
								setAside={setAside}
							/>
						</Suspense>
					)}

				</div>
			</ContentAlt>
		</React.Fragment>
	);
};

export default Inbox;
