import React, { lazy } from "react";

import { Route } from "react-router-dom";

import { LoadablePage } from "../components/Component";

// Dashboard
const Homepage = LoadablePage(lazy(() => import("../features/client/dashboard/Homepage")));
const DashboardAttendance = LoadablePage(lazy(() => import("../features/client/dashboard/Attendance")));

// Management
const AppraisalTemplate = LoadablePage(lazy(() => import("../features/client/appraisalTemplate")));
const DocumentList = LoadablePage(lazy(() => import("../features/client/document")));
const AssetsList = LoadablePage(lazy(() => import("../features/client/assets")));
const AppraisalList = LoadablePage(lazy(() => import("../features/client/appraisal/Index")));
const AppraisalView = LoadablePage(lazy(() => import("../features/client/appraisal/View")));

// Recruitment
const TalentAcquisition = LoadablePage(lazy(() => import("../features/client/talentAcquisition")));
const TalentAcquisitionView = LoadablePage(lazy(() => import("../features/client/talentAcquisition/view")));

// Human Resource
const EmployeeList = LoadablePage(lazy(() => import("../features/client/employee")));
const EmployeeActiveView = LoadablePage(lazy(() => import("../features/client/employee/active/view")));
const EmployeeNonActiveView = LoadablePage(lazy(() => import("../features/client/employee/nonactive/view")));
const TransferList = LoadablePage(lazy(() => import("../features/client/transfer")));
const TransferView = LoadablePage(lazy(() => import("../features/client/transfer/view")));

// Payroll
const CommissionBenefit = LoadablePage(lazy(() => import("../features/client/benefit")));
const PrainvoiceList = LoadablePage(lazy(() => import("../features/client/prainvoice")));
const PrainvoiceView = LoadablePage(lazy(() => import("../features/client/prainvoice/view")));
const InvoiceList = LoadablePage(lazy(() => import("../features/client/invoice")));
const InvoiceView = LoadablePage(lazy(() => import("../features/client/invoice/view")));

// Report
const EmployeeReport = LoadablePage(lazy(() => import("../features/client/report/employee")));
const PayrollReport = LoadablePage(lazy(() => import("../features/client/report/payroll")));

// Layout
const Layout = LoadablePage(lazy(() => import("../layout/Index")));
const Inbox = LoadablePage(lazy(() => import("../features/client/inbox")));

const ClientRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />}></Route>
                <Route path="attendance" element={<DashboardAttendance />} />
            </Route>

            <Route path="inbox" element={<Inbox />} />

            <Route path="management">
                <Route path="appraisal-template">
                    <Route index element={<AppraisalTemplate />} />
                    <Route path="view" element={<AppraisalView />} />
                </Route>
                <Route path="assets" element={<AssetsList />} />
            </Route>

            <Route path="recruitment">
                <Route path="talent-acquisition">
                    <Route index element={<TalentAcquisition />} />
                    <Route path=":id" element={<TalentAcquisitionView />} />
                </Route>
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />} />
                    <Route path="activeview" element={<EmployeeActiveView />} />
                    <Route path="nonactiveview" element={<EmployeeNonActiveView />} />
                </Route>
                <Route path="transfer">
                    <Route index element={<TransferList />} />
                    <Route path="view" element={<TransferView />} />
                </Route>
                <Route path="documents" element={<DocumentList />} />
                <Route path="appraisal">
                    <Route index element={<AppraisalList />} />
                    <Route path="view" element={<AppraisalView />} />
                </Route>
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