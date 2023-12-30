import React, { useLayoutEffect } from "react";
import { Route } from "react-router-dom";
import Homepage from "../features/hrms/dashboard/Homepage";
import DashboardPrincipal from "../features/hrms/dashboard/Principal";
import DashboardEmployee from "../features/hrms/dashboard/Employee";
import DashboardAttendance from "../features/hrms/dashboard/Attendance";
import DashboardPayroll from "../features/hrms/dashboard/Payroll";

import AppraisalTemplate from "../features/regional/appraisalTemplate";
import RequestEmployee from "../features/regional/requestEmployee";
// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";
import EmployeeList from "../features/hrms/employee";
import EmployeeContract from "../features/hrms/employee/contract";
import EmployeeUpdate from "../features/hrms/employee/update";
import ScheduleList from "../features/data-list/ScheduleList";
import OvertimeList from "../features/hrms/overtime";
import LeaveList from "../features/hrms/leave";
import PermitList from "../features/data-list/PermitList";

import Layout from "../layout/Index";

const HrmsRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard" element={<Homepage />}></Route>
            <Route path="dashboard">
                <Route path="employee" element={<DashboardEmployee />}></Route>
                <Route path="principal" element={<DashboardPrincipal />}></Route>
                <Route path="attendance" element={<DashboardAttendance />}></Route>
                <Route path="payroll" element={<DashboardPayroll />}></Route>
            </Route>

            <Route path="principal">
                <Route path="company" element={<RequestEmployee />}></Route>
                <Route path="overtime" element={<RequestEmployee />}></Route>
                <Route path="appraisal" element={<AppraisalTemplate />}></Route>
            </Route>


            <Route path="recruitment">
                <Route path="request-employee" element={<RequestEmployee />}></Route>
                <Route path="candidate" element={<RequestEmployee />}></Route>
                <Route path="pra-pegawai" element={<RequestEmployee />}></Route>
            </Route>

            <Route path="hr">
                <Route path="employee" element={<EmployeeList />}></Route>
                <Route path="employee-contract" element={<EmployeeContract />}></Route>
                <Route path="employee-update" element={<EmployeeUpdate />}></Route>
                <Route path="employee-location" element={<EmployeeList />}></Route>
                <Route path="employee-change" element={<EmployeeList />}></Route>
                <Route path="loan-reimburse" element={<EmployeeList />}></Route>
                <Route path="schedule" element={<ScheduleList />}></Route>
                <Route path="overtime" element={<OvertimeList />}></Route>
                <Route path="leave" element={<LeaveList />}></Route>
                <Route path="permit" element={<PermitList />}></Route>
                <Route path="documents" element={<RequestEmployee />}></Route>
                <Route path="appraisal" element={<RequestEmployee />}></Route>
                <Route path="assets" element={<PermitList />}></Route>
                <Route path="announce" element={<PermitList />}></Route>
                <Route path="todo" element={<PermitList />}></Route>
                <Route path="ticket-support" element={<PermitList />}></Route>
                <Route path="survey" element={<PermitList />}></Route>
                <Route path="non-active" element={<PermitList />}></Route>
            </Route>

            <Route path="grading">
                <Route path="promotion" element={<EmployeeList />}></Route>
                <Route path="rotation" element={<ScheduleList />}></Route>
                <Route path="demotion" element={<OvertimeList />}></Route>
            </Route>

            <Route path="payroll">
                <Route path="commission-benefit" element={<EmployeeList />}></Route>
                <Route path="attendance" element={<EmployeeList />}></Route>
                <Route path="pra-invoice" element={<EmployeeList />}></Route>
                <Route path="invoice" element={<EmployeeList />}></Route>
                <Route path="recapitulation" element={<ScheduleList />}></Route>
                <Route path="payslip" element={<OvertimeList />}></Route>
                <Route path="pph21" element={<OvertimeList />}></Route>
            </Route>

            <Route path="job">
                <Route path="applicants" element={<EmployeeList />}></Route>
                <Route path="vacancy" element={<ScheduleList />}></Route>
            </Route>

            <Route path="report">
                <Route path="recruitment" element={<EmployeeList />}></Route>
                <Route path="employee" element={<ScheduleList />}></Route>
                <Route path="payroll" element={<OvertimeList />}></Route>
                <Route path="pph21" element={<OvertimeList />}></Route>
                <Route path="tax-piece" element={<OvertimeList />}></Route>
            </Route>
        </Route>
    );
}

export default HrmsRoute;