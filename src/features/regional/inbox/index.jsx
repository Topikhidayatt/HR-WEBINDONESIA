import React, { useState, useEffect } from "react";
import Head from "@layout/head/Head";
import ContentAlt from "@layout/content/ContentAlt";
import InboxAside from "./InboxAside";

import AnnouncementList from "./announcement";

import NotificationTalentAcquisitionList from "./notifications/talent_acquisition";
import NotificationTransferList from "./notifications/transfer";
import NotificationOvertimeList from "./notifications/overtime";
import NotificationLeaveList from "./notifications/leave";
import NotificationPermitList from "./notifications/permit";
import NotificationRecapitulationList from "./notifications/recapitulation";

const Inbox = () => {
	const [currentTab, setCurrentTab] = useState("Announcement");
	const [aside, setAside] = useState(false);

	// Resizes
	useEffect(() => {
		resizeFunc();
		window.addEventListener("resize", resizeFunc);
		return () => {
			window.removeEventListener("resize", resizeFunc);
		};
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

					{currentTab === 'Announcement' && (
						<AnnouncementList
							aside={aside}
							setAside={setAside}
						/>
					)}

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

					{currentTab === 'overtime' && (
						<NotificationOvertimeList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'leave' && (
						<NotificationLeaveList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'permit' && (
						<NotificationPermitList
							aside={aside}
							setAside={setAside}
						/>
					)}

					{currentTab === 'recapitulation' && (
						<NotificationRecapitulationList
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
