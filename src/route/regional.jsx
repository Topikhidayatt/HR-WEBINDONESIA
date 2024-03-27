import React from "react";
import { Route } from "react-router-dom";
// Dashboard
import Homepage from "../features/regional/dashboard/Homepage";
import DashboardEmployee from "../features/regional/dashboard/Employee";
import DashboardAttendance from "../features/regional/dashboard/Attendance";
import DashboardBirthday from "../features/regional/dashboard/Birthday";
// Management
import AppraisalTemplate from "../features/regional/appraisalTemplate";
import AppraisalList from "../features/regional/appraisal";
import DocumentList from "../features/regional/document";
import DocumentView from "../features/regional/document/document/view";
import AssetslList from "../features/regional/assets";
// Recruitment
import RequestEmployee from "../features/regional/employeeRequisition";
import Candidate from "../features/regional/candidate";
// Human Resource
import EmployeeList from "../features/regional/employee/active";
import EmployeeView from "../features/regional/employee/active/view";
import MovementList from "../features/regional/movement";
import MovementView from "../features/regional/movement/view";
// Time Management
import ScheduleList from "../features/regional/schedule";
import AttendanceList from "../features/regional/attendance";
import AttendanceView from "../features/regional/attendance/view";
import OvertimeList from "../features/regional/overtime";
import LeaveList from "../features/regional/leave";
import PermitList from "../features/regional/permit";
// Payroll
import RecapList from "../features/regional/recapitulation";
import RecapView from "../features/regional/recapitulation/view";
import PayslipList from "../features/regional/payslip";
import PayslipView from "../features/regional/payslip/view";
import PayslipDetail from "../features/regional/payslip/payslip";
import PayslipBenefit from "../features/regional/payslip/benefit";
// Reports
import RecruitmentReport from "../features/regional/report/recruitment";
import EmployeeReport from "../features/regional/report/employee";
import AttendanceReport from "../features/regional/report/attendance";
import PayrollReport from "../features/regional/report/payroll";

// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";

import Layout from "../layout/Index";

const BranchRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />}></Route>
                <Route path="employee" element={<DashboardEmployee />}></Route>
                <Route path="attendance" element={<DashboardAttendance />}></Route>
                <Route path="birthday" element={<DashboardBirthday />}></Route>
            </Route>

            <Route path="management">
                <Route path="appraisal-template" element={<AppraisalTemplate />}></Route>
                <Route path="documents">
                    <Route index element={<DocumentList />} />
                    <Route path="view" element={<DocumentView />} />
                </Route>
                <Route path="assets" element={<AssetslList />}></Route>
            </Route>

            <Route path="recruitment">
                <Route path="request-employee" element={<RequestEmployee />}></Route>
                <Route path="candidate" element={<Candidate />}></Route>
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />}></Route>
                    <Route path="view" element={<EmployeeView />}></Route>
                </Route>
                <Route path="movement">
                    <Route index element={<MovementList />}></Route>
                    <Route path="view" element={<MovementView />}></Route>
                </Route>
                <Route path="appraisal" element={<AppraisalList />}></Route>
            </Route>

            <Route path="time">
                <Route path="attendance" element={<AttendanceList />}></Route>
                <Route path="attendance/view" element={<AttendanceView />}></Route>
                <Route path="schedule" element={<ScheduleList />}></Route>
                <Route path="overtime" element={<OvertimeList />}></Route>
                <Route path="leave" element={<LeaveList />}></Route>
                <Route path="permit" element={<PermitList />}></Route>
            </Route>

            <Route path="payroll">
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
                <Route path="attendance" element={<AttendanceReport />}></Route>
                <Route path="payroll" element={<PayrollReport />}></Route>
            </Route>
        </Route>
    );
}

export default BranchRoute;