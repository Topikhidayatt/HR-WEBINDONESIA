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
import NotificationRecapitulationList from "./notifications/recapitulation";
import NotificationPraInvoiceList from "./notifications/prainvoice";
import NotificationInvoiceList from "./notifications/invoice";
import NotificationPayslipList from "./notifications/payslip";
import NotificationTalentAcquisitionList from "./notifications/talent_acquisition";
import NotificationSurveyList from "./notifications/survey";
import NotificationTransferList from "./notifications/transfer";
import NotificationTicketSupportList from "./notifications/ticket_support";
import NotificationTaxPieceList from "./notifications/tax_piece";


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

					{currentTab === 'survey' && (
						<NotificationSurveyList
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

					{currentTab === 'recapitulation' && (
						<NotificationRecapitulationList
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

					{currentTab === 'tax-piece' && (
						<NotificationTaxPieceList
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

					{currentTab === 'payslip' && (
						<NotificationPayslipList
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

					{currentTab === 'ticket-support' && (
						<NotificationTicketSupportList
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
