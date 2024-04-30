import React from "react";
import { Route } from "react-router-dom";
// Dashboard
import Homepage from "../features/client/dashboard/Homepage";
import DashboardAttendance from "../features/client/dashboard/Attendance";
// import PayrollHomepage from "../features/client/dashboard/Payroll";
// Management
import AppraisalTemplate from "../features/client/appraisalTemplate";
import DocumentList from "../features/client/document";
import AppraisalList from "../features/client/appraisal";
import AssetslList from "../features/client/assets";
// Recruitment
import TalentAcquisition from "../features/client/talentAcquisition";
import CandidateList from "../features/client/candidate";
// Human Resource
import EmployeeList from "../features/client/employee";
import EmployeeActiveView from "../features/client/employee/active/view";
import EmployeeActiveNonActiveView from "../features/client/employee/nonactive/view";
import MovementList from "../features/client/movement";

// Payroll
import CommissionBenefit from "../features/client/benefit";
import PrainvoiceList from "../features/client/prainvoice";
import PrainvoiceView from '../features/client/prainvoice/view';
import InvoiceList from "../features/client/invoice";
import InvoiceView from "../features/client/invoice/view";

// Report
// import RecruitmentReport from "../features/client/report/recruitment";
import EmployeeReport from "../features/client/report/employee";
import PayrollReport from "../features/client/report/payroll";

import Layout from "../layout/Index";
import AppraisalView from "../features/client/appraisalTemplate/view";

const ClientRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />}></Route>
                <Route path="attendance" element={<DashboardAttendance />} />
                {/* <Route path="payroll" element={<PayrollHomepage />} /> */}
            </Route>

            <Route path="management">
                <Route path="appraisal-template">
                    <Route index element={<AppraisalTemplate />} />
                    <Route path="view" element={<AppraisalView />} />
                </Route>
                <Route path="assets" element={<AssetslList />} />
            </Route>

            <Route path="recruitment">
                <Route path="talent-acquisition" element={<TalentAcquisition />} />
                <Route path="candidate" element={<CandidateList />} />
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />} />
                    <Route path="activeview" element={<EmployeeActiveView />} />
                    <Route path="nonactiveview" element={<EmployeeActiveNonActiveView />} />
                </Route>
                <Route path="movement" element={<MovementList />} />
                <Route path="documents" element={<DocumentList />} />
                <Route path="appraisal" element={<AppraisalList />} />
            </Route>

            <Route path="payroll">
                <Route path="commission-benefit" element={<CommissionBenefit />}></Route>
                <Route path="pra-invoice">
                    <Route index element={<PrainvoiceList />} />
                    <Route path="view" element={<PrainvoiceView />} />
                </Route>
                <Route path="invoice">
                    <Route index element={<InvoiceList />} />
                    <Route path="view" element={<InvoiceView />} />
                </Route>
            </Route>

            <Route path="report">
                {/* <Route path="recruitment" element={<RecruitmentReport />} /> */}
                <Route path="employee" element={<EmployeeReport />} />
                <Route path="payroll" element={<PayrollReport />} />
            </Route>
        </Route>
    );
}

export default ClientRoute;