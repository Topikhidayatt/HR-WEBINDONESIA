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
import TalentAcquisition from "../features/regional/talentAcquisition";
import Candidate from "../features/regional/candidate";
// Human Resource
import EmployeeList from "../features/regional/employee";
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
                <Route path="employee" element={<DashboardEmployee />} />
                <Route path="attendance" element={<DashboardAttendance />} />
                <Route path="birthday" element={<DashboardBirthday />} />
            </Route>

            <Route path="management">
                <Route path="appraisal-template" element={<AppraisalTemplate />}></Route>
                <Route path="documents">
                    <Route index element={<DocumentList />} />
                    <Route path="view" element={<DocumentView />} />
                </Route>
                <Route path="assets" element={<AssetslList />} />
            </Route>

            <Route path="recruitment">
                <Route path="talent-acquisition" element={<TalentAcquisition />} />
                <Route path="candidate" element={<Candidate />} />
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />} />
                    <Route path="view" element={<EmployeeView />} />
                </Route>
                <Route path="movement">
                    <Route index element={<MovementList />} />
                    <Route path="view" element={<MovementView />} />
                </Route>
                <Route path="appraisal" element={<AppraisalList />} />
            </Route>

            <Route path="time">
                <Route path="attendance" element={<AttendanceList />} />
                <Route path="attendance/view" element={<AttendanceView />} />
                <Route path="schedule" element={<ScheduleList />} />
                <Route path="overtime" element={<OvertimeList />} />
                <Route path="leave" element={<LeaveList />} />
                <Route path="permit" element={<PermitList />} />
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
                <Route path="recruitment" element={<RecruitmentReport />} />
                <Route path="employee" element={<EmployeeReport />} />
                <Route path="attendance" element={<AttendanceReport />} />
                <Route path="payroll" element={<PayrollReport />} />
            </Route>
        </Route>
    );
}

export default BranchRoute;