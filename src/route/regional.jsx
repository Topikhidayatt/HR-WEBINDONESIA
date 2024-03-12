import React, { useLayoutEffect } from "react";
import { Route } from "react-router-dom";
// Dashboard
import Homepage from "../features/regional/dashboard/Homepage";
import DashboardEmployee from "../features/regional/dashboard/Employee";
import DashboardAttendance from "../features/regional/dashboard/Attendance";
// Appraisal
import AppraisalTemplate from "../features/regional/appraisalTemplate";
// Recruitment
import RequestEmployee from "../features/regional/requestEmployee";
import Candidate from "../features/regional/candidate";
// Schedule
import ScheduleList from "../features/regional/schedule";
// Human Resource
import EmployeeList from "../features/regional/employee";
import EmployeeView from "../features/regional/employee/view";
import OvertimeList from "../features/regional/overtime";
import LeaveList from "../features/regional/leave";
import PermitList from "../features/regional/permit";
import DocumentList from "../features/regional/document";
import AppraisalList from "../features/regional/appraisal";
import AssetslList from "../features/regional/assets";
import AnnouncelList from "../features/regional/announce";
import TodoList from "../features/regional/todo";
import PromotionList from "../features/regional/promotion";
import RotationList from "../features/regional/rotation";
import DemotionList from "../features/regional/demotion";
// Payroll
import AttendanceList from "../features/regional/attendance";
import AttendanceView from "../features/regional/attendance/view";
import RecapList from "../features/regional/recapitulation";
import RecapView from "../features/regional/recapitulation/view";
import PayslipList from "../features/regional/payslip";
import PayslipView from "../features/regional/payslip/view";
import PayslipDetail from "../features/regional/payslip/payslip";
import PayslipBenefit from "../features/regional/payslip/benefit";
// Reports
import RecruitmentReport from "../features/regional/report/recruitment";
import EmployeeReport from "../features/regional/report/employee";
import PayrollReport from "../features/regional/report/payroll";

// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";

import Layout from "../layout/Index";
import PromotionView from "../features/regional/promotion/view";
import RotationView from "../features/regional/rotation/view";
import DemotionView from "../features/regional/demotion/view";

const BranchRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard" element={<Homepage />}></Route>
            <Route path="dashboard">
                <Route path="employee" element={<DashboardEmployee />}></Route>
                <Route path="attendance" element={<DashboardAttendance />}></Route>
            </Route>

            <Route path="appraisal-template" element={<AppraisalTemplate />}></Route>

            <Route path="recruitment">
                <Route path="request-employee" element={<RequestEmployee />}></Route>
                <Route path="candidate" element={<Candidate />}></Route>
            </Route>
            <Route path="schedule" element={<ScheduleList />}></Route>
            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />}></Route>
                    <Route path="view" element={<EmployeeView />}></Route>
                </Route>
                <Route path="overtime" element={<OvertimeList />}></Route>
                <Route path="leave" element={<LeaveList />}></Route>
                <Route path="permit" element={<PermitList />}></Route>
                <Route path="documents" element={<DocumentList />}></Route>
                <Route path="appraisal" element={<AppraisalList />}></Route>
                <Route path="assets" element={<AssetslList />}></Route>
                <Route path="announce" element={<AnnouncelList />}></Route>
                <Route path="todo" element={<TodoList />}></Route>
            </Route>

            <Route path="grading">
                <Route path="promotion">
                    <Route index element={<PromotionList />}></Route>
                    <Route path="view" element={<PromotionView />}></Route>
                </Route>
                <Route path="rotation">
                    <Route index element={<RotationList />}></Route>
                    <Route path="view" element={<RotationView />}></Route>
                </Route>
                <Route path="demotion">
                    <Route index element={<DemotionList />}></Route>
                    <Route path="view" element={<DemotionView />}></Route>
                </Route>
            </Route>

            <Route path="payroll">
                <Route path="attendance" element={<AttendanceList />}></Route>
                <Route path="attendance/view" element={<AttendanceView />}></Route>
                <Route path="recapitulation" element={<RecapList />}></Route>
                <Route path="recapitulation/view" element={<RecapView />}></Route>
                <Route path="payslip" element={<PayslipList />}></Route>
                <Route path="payslip/view" element={<PayslipView />}></Route>
                <Route path="payslip/detail" element={<PayslipDetail />}></Route>
                <Route path="payslip/benefit" element={<PayslipBenefit />}></Route>
            </Route>

            <Route path="report">
                <Route path="recruitment" element={<RecruitmentReport />}></Route>
                <Route path="employee" element={<EmployeeReport />}></Route>
                <Route path="payroll" element={<PayrollReport />}></Route>
            </Route>
        </Route>
    );
}

export default BranchRoute;