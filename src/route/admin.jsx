import React, { lazy } from "react";

import { Route } from "react-router-dom";

import { LoadablePage } from "../components/Component";

const Layout = LoadablePage(lazy(() => import("../layout/Index")));

// Dashboard
const Homepage = LoadablePage(lazy(() => import("../features/hrms/dashboard/Homepage")));
const DashboardAttendance = LoadablePage(lazy(() => import("../features/hrms/dashboard/Attendance")));
const DashboardPayroll = LoadablePage(lazy(() => import("../features/hrms/dashboard/Payroll")));

// Principal
const CompanyList = LoadablePage(lazy(() => import("../features/hrms/company")));
const CompanyView = LoadablePage(lazy(() => import("../features/hrms/company/view")));
const OvertimeManagement = LoadablePage(lazy(() => import("../features/hrms/overtimeManagement")));
const AppraisalTemplate = LoadablePage(lazy(() => import("../features/hrms/appraisalTemplate")));
const AppraisalTemplateView = LoadablePage(lazy(() => import("../features/hrms/appraisalTemplate/view")));
const AssetsList = LoadablePage(lazy(() => import("../features/hrms/assets")));
const DocumentList = LoadablePage(lazy(() => import("../features/hrms/document")));
const DocumentView = LoadablePage(lazy(() => import("../features/hrms/document/document/view")));
const TicketSupport = LoadablePage(lazy(() => import("../features/hrms/ticketSupport")));
const TicketSupportView = LoadablePage(lazy(() => import("../features/hrms/ticketSupport/view")));
const SurveyList = LoadablePage(lazy(() => import("../features/hrms/survey")));
const SurveyView = LoadablePage(lazy(() => import("../features/hrms/survey/view")));

// Recruitment
const TalentAcquisition = LoadablePage(lazy(() => import("../features/hrms/talentAcquisition")));
const TalentAcquisitionView = LoadablePage(lazy(() => import("../features/hrms/talentAcquisition/view")));
const TalentPool = LoadablePage(lazy(() => import("../features/hrms/talentPool")));
const Onboarding = LoadablePage(lazy(() => import("../features/hrms/onboarding")));
const OnboardingView = LoadablePage(lazy(() => import("../features/hrms/onboarding/view")));
const ApplicantList = LoadablePage(lazy(() => import("../features/hrms/applicant")));
const ApplicantEmployee = LoadablePage(lazy(() => import("../features/hrms/applicant/employee")));

// Human Resource
const EmployeeList = LoadablePage(lazy(() => import("../features/hrms/employee")));
const EmployeeActiveView = LoadablePage(lazy(() => import("../features/hrms/employee/active/view")));
const EmployeeNonActiveView = LoadablePage(lazy(() => import("../features/hrms/employee/nonactive/view")));
const EssList = LoadablePage(lazy(() => import("../features/hrms/ess/index")));
const TransferList = LoadablePage(lazy(() => import("../features/hrms/transfer")));
const TransferView = LoadablePage(lazy(() => import("../features/hrms/transfer/view")));
const AppraisalList = LoadablePage(lazy(() => import("../features/hrms/appraisal")));
const AppraisalView = LoadablePage(lazy(() => import("../features/hrms/appraisal/view")));
const AppraisalAdd = LoadablePage(lazy(() => import("../features/hrms/appraisal/add")));
const AnnounceList = LoadablePage(lazy(() => import("../features/hrms/announce")));
const AnnounceAdd = LoadablePage(lazy(() => import("../features/hrms/announce/create")));
const AnnounceEdit = LoadablePage(lazy(() => import("../features/hrms/announce/edit")));

// Time Management
const OvertimeRequest = LoadablePage(lazy(() => import("../features/hrms/overtime")));
const LeaveList = LoadablePage(lazy(() => import("../features/hrms/leave")));
const PermitList = LoadablePage(lazy(() => import("../features/hrms/permit")));

// Finance
const LoanList = LoadablePage(lazy(() => import("../features/hrms/loan")));
const ReimburseList = LoadablePage(lazy(() => import("../features/hrms/reimburse")));

// Payroll
const AttendanceList = LoadablePage(lazy(() => import("../features/hrms/attendance")));
const RecapList = LoadablePage(lazy(() => import("../features/hrms/recapitulation")));
const RecapView = LoadablePage(lazy(() => import("../features/hrms/recapitulation/view")));
const RecapDetail = LoadablePage(lazy(() => import("../features/hrms/recapitulation/detail")));
const CommissionBenefit = LoadablePage(lazy(() => import("../features/hrms/benefit")));
const PrainvoiceList = LoadablePage(lazy(() => import("../features/hrms/prainvoice")));
const PrainvoiceView = LoadablePage(lazy(() => import("../features/hrms/prainvoice/view")));
const InvoiceList = LoadablePage(lazy(() => import("../features/hrms/invoice")));
const InvoiceView = LoadablePage(lazy(() => import("../features/hrms/invoice/view")));
const PayslipList = LoadablePage(lazy(() => import("../features/hrms/payslip")));
const PayslipSummary = LoadablePage(lazy(() => import("../features/hrms/payslip/summary")));
const PayslipView = LoadablePage(lazy(() => import("../features/hrms/payslip/view")));
const PayslipBenefit = LoadablePage(lazy(() => import("../features/hrms/payslip/benefit")));
const PphList = LoadablePage(lazy(() => import("../features/hrms/pph21")));
const PphSummary = LoadablePage(lazy(() => import("../features/hrms/pph21/summary")));
const TaxPieceList = LoadablePage(lazy(() => import("../features/hrms/taxPiece")));
const TaxPieceView = LoadablePage(lazy(() => import("../features/hrms/taxPiece/summary")));
const TaxPieceDetail = LoadablePage(lazy(() => import("../features/hrms/taxPiece/detail")));

// Form Management
const FormList = LoadablePage(lazy(() => import("../features/hrms/forms")));
const FormEntries = LoadablePage(lazy(() => import("../features/hrms/forms/Entries")));
const FormView = LoadablePage(lazy(() => import("../features/hrms/forms/view")));
const FormTemplateList = LoadablePage(lazy(() => import('../features/hrms/formTemplate/index')));
const FormTemplateView = LoadablePage(lazy(() => import('../features/hrms/formTemplate/view')));

// Task Management
const TaskManagement = LoadablePage(lazy(() => import("../features/hrms/taskManagement")));
const TaskManagementAdd = LoadablePage(lazy(() => import("../features/hrms/taskManagement/Add")));
const TaskManagementView = LoadablePage(lazy(() => import("../features/hrms/taskManagement/View")));
const TaskManagementViewSubtask = LoadablePage(lazy(() => import("../features/hrms/taskManagement/ViewSubtask")));

// Live Tracking
const LiveTracking = LoadablePage(lazy(() => import("../features/hrms/liveTracking/Index")));
const Timesheet = LoadablePage(lazy(() => import("../features/hrms/timesheet")));

// Report
const RecruitmentReport = LoadablePage(lazy(() => import("../features/hrms/report/recruitment")));
const EmployeeReport = LoadablePage(lazy(() => import("../features/hrms/report/employee")));
const PayrollReport = LoadablePage(lazy(() => import("../features/hrms/report/payroll")));
const TaxReport = LoadablePage(lazy(() => import("../features/hrms/report/tax")));
const ReportAttendance = LoadablePage(lazy(() => import("../features/hrms/report/attendance")));
const ReportDocument = LoadablePage(lazy(() => import("../features/hrms/report/document")));

// Settings
const UserPrivileges = LoadablePage(lazy(() => import("../features/hrms/settings/userprivileges")));
const UsersList = LoadablePage(lazy(() => import("../features/hrms/settings/users")));
const UserPrivilegesView = LoadablePage(lazy(() => import("../features/hrms/settings/userprivileges/view")));
const MaritalStatusList = LoadablePage(lazy(() => import("../features/hrms/settings/statusPtkp")));
const BankList = LoadablePage(lazy(() => import("../features/hrms/settings/bank")));
const HolidayList = LoadablePage(lazy(() => import("../features/hrms/settings/holiday")));
const HolidayView = LoadablePage(lazy(() => import("../features/hrms/settings/holiday/view")));
const AttendanceImage = LoadablePage(lazy(() => import("../features/hrms/settings/attendanceImages")));
const Inbox = LoadablePage(lazy(() => import("../features/hrms/inbox")));

// ITBS
const LiveTrackingITBS = LoadablePage(lazy(() => import("../features/hrms/itbs/trackingPosition")));
const ActualPositionITBS = LoadablePage(lazy(() => import("../features/hrms/itbs/actualPosition")));

const HrmsRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />} />
                <Route path="attendance" element={<DashboardAttendance />} />
                <Route path="payroll" element={<DashboardPayroll />} />
            </Route>

            <Route path="inbox" element={<Inbox />} />

            <Route path="principal">
                <Route path="company">
                    <Route index element={<CompanyList />} />
                    <Route path="view" element={<CompanyView />} />
                </Route>
                <Route path="assets" element={<AssetsList />} />
                <Route path="ticket-support">
                    <Route index element={<TicketSupport />} />
                    <Route path="view" element={<TicketSupportView />} />
                </Route>
                <Route path="survey">
                    <Route index element={<SurveyList />} />
                    <Route path="view" element={<SurveyView />} />
                </Route>
                {/* Pending */}
                <Route path="overtime" element={<OvertimeManagement />} />
                <Route path="appraisal-template">
                    <Route index element={<AppraisalTemplate />} />
                    <Route path="view" element={<AppraisalTemplateView />} />
                </Route>
            </Route>

            <Route path="recruitment">
                {/* Form Management */}
                <Route path="forms">
                    <Route index element={<FormList />} />
                    <Route path="view" element={<FormView />} />
                    <Route path="entries" element={<FormEntries />} />
                    <Route path="templates">
                        <Route index element={<FormTemplateList />} />
                        <Route path="view" element={<FormTemplateView />} />
                    </Route>
                </Route>
                <Route path="talent-acquisition">
                    <Route index element={<TalentAcquisition />} />
                    <Route path=":id" element={<TalentAcquisitionView />} />
                </Route>
                <Route path="talent-pool" element={<TalentPool />} />
                <Route path="onboarding">
                    <Route index element={<Onboarding />} />
                    <Route path=":id" element={<OnboardingView />} />
                </Route>
                <Route path="applicant" element={<ApplicantList />} />
                <Route path="applicant-employee" element={<ApplicantEmployee />} />
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />} />
                    <Route path="activeview" element={<EmployeeActiveView />} />
                    <Route path="nonactiveview" element={<EmployeeNonActiveView />} />
                </Route>
                <Route path="ess" element={<EssList />} />
                <Route path="transfer">
                    <Route index element={<TransferList />} />
                    <Route path="view" element={<TransferView />} />
                </Route>
                <Route path="documents">
                    <Route index element={<DocumentList />} />
                    <Route path=":id" element={<DocumentView />} />
                </Route>
                <Route path="appraisal">
                    <Route index element={<AppraisalList />} />
                    <Route path="add" element={<AppraisalAdd />} />
                    <Route path="view" element={<AppraisalView />} />
                </Route>
                <Route path="announce">
                    <Route index element={<AnnounceList />} />
                    <Route path="add" element={<AnnounceAdd />} />
                    <Route path="edit" element={<AnnounceEdit />} />
                </Route>
            </Route>

            <Route path="time">
                <Route path="attendance">
                    <Route index element={<AttendanceList />} />
                </Route>
                <Route path="overtime" element={<OvertimeRequest />} />
                <Route path="leave" element={<LeaveList />} />
                <Route path="permit" element={<PermitList />} />
            </Route>

            <Route path="finance">
                <Route path="reimbursement" element={<ReimburseList />} />
                <Route path="loan" element={<LoanList />} />
            </Route>

            <Route path="payroll">
                <Route path="recapitulation">
                    <Route index element={<RecapList />} />
                    <Route path="view" element={<RecapView />} />
                    <Route path="detail" element={<RecapDetail />} />
                </Route>
                <Route path="commission-benefit" element={<CommissionBenefit />} />
                <Route path="pra-invoice">
                    <Route index element={<PrainvoiceList />} />
                    <Route path="view" element={<PrainvoiceView />} />
                </Route>
                <Route path="invoice">
                    <Route index element={<InvoiceList />} />
                    <Route path="view" element={<InvoiceView />} />
                </Route>
                <Route path="payslip">
                    <Route index element={<PayslipList />} />
                    <Route path="summary" element={<PayslipSummary />} />
                    <Route path="detail" element={<PayslipView />} />
                    <Route path="benefit" element={<PayslipBenefit />} />
                </Route>
                <Route path="pph21">
                    <Route index element={<PphList />} />
                    <Route path="summary" element={<PphSummary />} />
                </Route>
                <Route path="tax-piece">
                    <Route index element={<TaxPieceList />} />
                    <Route path="view" element={<TaxPieceView />} />
                    <Route path="detail" element={<TaxPieceDetail />} />
                </Route>
            </Route>

            <Route path="extensions">
                {/* Task Management */}
                <Route path="task-management">
                    <Route index element={<TaskManagement />} />
                    <Route path="add" element={<TaskManagementAdd />} />
                    <Route path=":id" element={<TaskManagementView />} />
                    <Route path=":id/subtask" element={<TaskManagementViewSubtask />} />
                </Route>

                {/* ITBS Embed */}
                <Route path="itbs">
                    <Route path="live-tracking" element={<LiveTrackingITBS />} />
                    <Route path="actual-position" element={<ActualPositionITBS />} />
                </Route>

                {/* Live Tracking */}
                <Route path="live-tracking" element={<LiveTracking />} />
            </Route>

            {/* <Route path="task-management">
                <Route index element={<TaskManagement />} />
                <Route path="add" element={<TaskManagementAdd />} />
                <Route path=":id" element={<TaskManagementView />} />
                <Route path=":id/subtask" element={<TaskManagementViewSubtask />} />
            </Route>

            <Route path="live-tracking" element={<LiveTracking />} /> */}

            <Route path="report">

                <Route path="recruitment" element={<RecruitmentReport />} />
                <Route path="employee" element={<EmployeeReport />} />
                <Route path="document" element={<ReportDocument />} />
                <Route path="attendance" element={<ReportAttendance />} />
                <Route path="payroll" element={<PayrollReport />} />
                <Route path="tax-piece" element={<TaxReport />} />
            </Route>

            <Route path="setting">
                <Route path="users" element={<UsersList />} />
                <Route path="user-privileges">
                    <Route index element={<UserPrivileges />} />
                    <Route path="view" element={<UserPrivilegesView />} />
                </Route>
                <Route path="attendance-images" element={<AttendanceImage />} />
                <Route path="status-ptkp" element={<MaritalStatusList />} />
                <Route path="banks" element={<BankList />} />
                <Route path="holidays">
                    <Route index element={<HolidayList />} />
                    <Route path="view" element={<HolidayView />} />
                </Route>
            </Route>
        </Route>
    );
}

export default HrmsRoute;