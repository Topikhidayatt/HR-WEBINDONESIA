import React from "react";
import { Route } from "react-router-dom";
// Dashboard
import Homepage from "../features/client/dashboard/Homepage";
import DashboardEmployee from "../features/client/dashboard/Employee";
// Appraisal Template
import AppraisalTemplate from "../features/client/appraisalTemplate";
// Recruitment
import RequestEmployee from "../features/client/requestEmployee";
import CandidateList from "../features/client/candidate";
// Human Resource
import EmployeeList from "../features/client/employee";
import EmployeeView from "../features/client/employee/view";
import DocumentList from "../features/client/document";
import AppraisalList from "../features/client/appraisal";
import AssetslList from "../features/client/assets";
// Grading
import PromotionList from "../features/client/promotion";
import RotationList from "../features/client/rotation";
import DemotionList from "../features/client/demotion";

// Payroll
import CommissionBenefit from "../features/client/benefit";
import PrainvoiceList from "../features/client/prainvoice";
import PrainvoiceView from '../features/client/prainvoice/view';
import InvoiceList from "../features/client/invoice";
import InvoiceView from "../features/client/invoice/view";

// Report
import RecruitmentReport from "../features/client/report/recruitment";
import EmployeeReport from "../features/client/report/employee";
import PayrollReport from "../features/client/report/payroll";

import Layout from "../layout/Index";

const ClientRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard" element={<Homepage />}></Route>
            <Route path="dashboard">
                <Route path="employee" element={<DashboardEmployee />}></Route>
            </Route>

            <Route path="appraisal-template" element={<AppraisalTemplate />}></Route>

            <Route path="recruitment">
                <Route path="request-employee" element={<RequestEmployee />}></Route>
                <Route path="candidate" element={<CandidateList />}></Route>
            </Route>
            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />}></Route>
                    <Route path="view" element={<EmployeeView />}></Route>
                </Route>
                <Route path="documents" element={<DocumentList />}></Route>
                <Route path="appraisal" element={<AppraisalList />}></Route>
                <Route path="assets" element={<AssetslList />}></Route>
            </Route>

            <Route path="grading">
                <Route path="promotion" element={<PromotionList />}></Route>
                <Route path="rotation" element={<RotationList />}></Route>
                <Route path="demotion" element={<DemotionList />}></Route>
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
                <Route path="recruitment" element={<RecruitmentReport />}></Route>
                <Route path="employee" element={<EmployeeReport />}></Route>
                <Route path="payroll" element={<PayrollReport />}></Route>
            </Route>
        </Route>
    );
}

export default ClientRoute;