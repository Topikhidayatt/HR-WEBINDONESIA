import React, { lazy } from "react";

import { Route } from "react-router-dom";

import { LoadablePage } from "../components/Component";

// Dashboard
const Homepage = LoadablePage(lazy(() => import("../features/regional/dashboard/Homepage")));
const DashboardAttendance = LoadablePage(lazy(() => import("../features/regional/dashboard/Attendance")));

// Management
const DocumentList = LoadablePage(lazy(() => import("../features/regional/document")));
const DocumentView = LoadablePage(lazy(() => import("../features/regional/document/document/view")));
const AssetsList = LoadablePage(lazy(() => import("../features/regional/assets")));

// Recruitment
const TalentAcquisition = LoadablePage(lazy(() => import("../features/regional/talentAcquisition")));
const TalentAcquisitionView = LoadablePage(lazy(() => import('../features/regional/talentAcquisition/view')));

// Human Resource
const EmployeeList = LoadablePage(lazy(() => import("../features/regional/employee")));
const EmployeeActiveView = LoadablePage(lazy(() => import("../features/regional/employee/active/view")));
const EmployeeNonActiveView = LoadablePage(lazy(() => import("../features/regional/employee/nonactive/view")));
const TransferList = LoadablePage(lazy(() => import("../features/regional/transfer")));
const TransferView = LoadablePage(lazy(() => import("../features/regional/transfer/view")));

// Time Management
const ScheduleList = LoadablePage(lazy(() => import("../features/regional/schedule")));
const AttendanceList = LoadablePage(lazy(() => import("../features/regional/attendance")));
const OvertimeList = LoadablePage(lazy(() => import("../features/regional/overtime")));
const LeaveList = LoadablePage(lazy(() => import("../features/regional/leave")));
const PermitList = LoadablePage(lazy(() => import("../features/regional/permit")));

// Payroll
const RecapList = LoadablePage(lazy(() => import("../features/regional/recapitulation")));
const RecapView = LoadablePage(lazy(() => import("../features/regional/recapitulation/view")));
const PayslipList = LoadablePage(lazy(() => import("../features/regional/payslip")));
const PayslipView = LoadablePage(lazy(() => import("../features/regional/payslip/view")));
const PayslipDetail = LoadablePage(lazy(() => import("../features/regional/payslip/payslip")));
const PayslipBenefit = LoadablePage(lazy(() => import("../features/regional/payslip/benefit")));

// Live Tracking
const LiveTracking = LoadablePage(lazy(() => import("../features/regional/liveTracking/Index")));

// Task Management
const TaskManagement = LoadablePage(lazy(() => import("../features/regional/taskManagement")));
const TaskManagementAdd = LoadablePage(lazy(() => import("../features/regional/taskManagement/Add")));
const TaskManagementView = LoadablePage(lazy(() => import("../features/regional/taskManagement/View")));
const TaskManagementViewSubtask = LoadablePage(lazy(() => import("../features/regional/taskManagement/ViewSubtask")));

// Reports
const EmployeeReport = LoadablePage(lazy(() => import("../features/regional/report/employee")));
const AttendanceReport = LoadablePage(lazy(() => import("../features/regional/report/attendance")));
const Inbox = LoadablePage(lazy(() => import("../features/regional/inbox")));

const Layout = LoadablePage(lazy(() => import("../layout/Index")));

const BranchRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />}></Route>
                <Route path="attendance" element={<DashboardAttendance />} />
            </Route>

            <Route path="inbox" element={<Inbox />} />

            <Route path="management">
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
                    <Route path="nonactiveview" element={<EmployeeNonActiveView />}></Route>
                </Route>
                <Route path="transfer">
                    <Route index element={<TransferList />} />
                    <Route path="view" element={<TransferView />} />
                </Route>
                <Route path="documents">
                    <Route index element={<DocumentList />} />
                    <Route path="view" element={<DocumentView />} />
                </Route>
            </Route>

            <Route path="time">
                <Route path="attendance" element={<AttendanceList />} />
                <Route path="schedule" element={<ScheduleList />} />
                <Route path="overtime" element={<OvertimeList />} />
                <Route path="leave" element={<LeaveList />} />
                <Route path="permit" element={<PermitList />} />
            </Route>

            <Route path="extensions">
                {/* Task Management*/}
                <Route path="task-management">
                    <Route index element={<TaskManagement />} />
                    <Route path="add" element={<TaskManagementAdd />} />
                    <Route path=":id" element={<TaskManagementView />} />
                    <Route path=":id/subtask" element={<TaskManagementViewSubtask />} />
                </Route>

                {/* Live Tracking */}
                <Route path="live-tracking" element={<LiveTracking />} />
            </Route>

            <Route path="payroll">
                <Route path="recapitulation" element={<RecapList />} />
                <Route path="recapitulation/view" element={<RecapView />} />
                <Route path="payslip" element={<PayslipList />} />
                <Route path="payslip/view" element={<PayslipView />} />
                <Route path="payslip/detail" element={<PayslipDetail />} />
                <Route path="payslip/benefit" element={<PayslipBenefit />} />
            </Route>

            <Route path="report">
                <Route path="employee" element={<EmployeeReport />} />
                <Route path="attendance" element={<AttendanceReport />} />
            </Route>
        </Route>
    );
}

export default BranchRoute;