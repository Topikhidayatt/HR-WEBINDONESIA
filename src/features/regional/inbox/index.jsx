import React, { useState, useEffect } from "react";
import Head from "@layout/head/Head";
import ContentAlt from "@layout/content/ContentAlt";
import InboxAside from "./InboxAside";
import AnnouncementList from "./announcement";
import InboxOvertimeBody from "./overtime";
import InboxLeaveBody from "./leave";
import InboxPermitBody from "./permit";
import InboxRequisitionBody from "./requisition";
import InboxReimbursementBody from "./reimbursement";
import InboxLoanBody from "./loan";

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
					{currentTab === 'InboxOvertime' && (
						<InboxOvertimeBody
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxLeave' && (
						<InboxLeaveBody
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxPermit' && (
						<InboxPermitBody
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxRequisition' && (
						<InboxRequisitionBody
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxReimbursement' && (
						<InboxReimbursementBody
							aside={aside}
							setAside={setAside}
						/>
					)}
					{currentTab === 'InboxLoan' && (
						<InboxLoanBody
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
