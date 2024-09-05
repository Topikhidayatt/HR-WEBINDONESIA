import React, { useEffect, useState } from "react";

import Head from "@layout/head/Head";
import ContentAlt from "@layout/content/ContentAlt";

import InboxAside from "./InboxAside";
import useAccess from "../../../utils/access";
import { navNotifications } from "./InboxData";
import NotificationTransferList from "./notifications/transfer";
import NotificationTalentAcquisitionList from "./notifications/talent_acquisition";
import NotificationPraInvoiceList from "./notifications/prainvoice";
import NotificationInvoiceList from "./notifications/invoice";

const Inbox = () => {
	const [currentTab, setCurrentTab] = useState("Announcement");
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

					{currentTab === 'talent-acquisition' && (
						<NotificationTalentAcquisitionList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'transfer' && (
						<NotificationTransferList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'prainvoice' && (
						<NotificationPraInvoiceList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'invoice' && (
						<NotificationInvoiceList
							aside={aside}
							setAside={setAside}
						/>
					)}
				</div>
			</ContentAlt>
		</React.Fragment>
	);
};

export default Inbox;
