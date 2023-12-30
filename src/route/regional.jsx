import React, { useLayoutEffect } from "react";
import { Route } from "react-router-dom";
import Homepage from "../features/regional/dashboard/Homepage";
import DashboardEmployee from "../features/regional/dashboard/Employee";
import DashboardAttendance from "../features/regional/dashboard/Attendance";

import AppraisalTemplate from "../features/regional/appraisalTemplate";
import RequestEmployee from "../features/regional/requestEmployee";
import Candidate from "../features/regional/candidate";
// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";
import EmployeeList from "../features/regional/employee";
import ScheduleList from "../features/regional/schedule";
import OvertimeList from "../features/regional/overtime";
import LeaveList from "../features/regional/leave";
import PermitList from "../features/data-list/PermitList";

import Layout from "../layout/Index";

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
                <Route path="employee" element={<EmployeeList />}></Route>
                <Route path="overtime" element={<OvertimeList />}></Route>
                <Route path="leave" element={<LeaveList />}></Route>
                <Route path="permit" element={<PermitList />}></Route>
                <Route path="documents" element={<Candidate />}></Route>
                <Route path="appraisal" element={<Candidate />}></Route>
                <Route path="assets" element={<PermitList />}></Route>
                <Route path="announce" element={<PermitList />}></Route>
                <Route path="todo" element={<PermitList />}></Route>
            </Route>

            <Route path="grading">
                <Route path="promotion" element={<EmployeeList />}></Route>
                <Route path="rotation" element={<ScheduleList />}></Route>
                <Route path="demotion" element={<OvertimeList />}></Route>
            </Route>

            <Route path="payroll">
                <Route path="attendance" element={<EmployeeList />}></Route>
                <Route path="recapitulation" element={<ScheduleList />}></Route>
                <Route path="payslip" element={<OvertimeList />}></Route>
            </Route>

            <Route path="job">
                <Route path="applicants" element={<EmployeeList />}></Route>
                <Route path="vacancy" element={<ScheduleList />}></Route>
            </Route>

            <Route path="report">
                <Route path="recruitment" element={<EmployeeList />}></Route>
                <Route path="employee" element={<ScheduleList />}></Route>
                <Route path="payroll" element={<OvertimeList />}></Route>
            </Route>
        </Route>
    );
}

export default BranchRoute;