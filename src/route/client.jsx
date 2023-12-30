import React, { useLayoutEffect } from "react";
import { Route } from "react-router-dom";
import Homepage from "../features/hrms/dashboard/Homepage";
import DashboardEmployee from "../features/hrms/dashboard/Employee";

import AppraisalTemplate from "../features/regional/appraisalTemplate";
import ProjectListPage from "../features/regional/appraisalTemplate";
// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";
import EmployeeList from "../features/hrms/employee";
import ScheduleList from "../features/data-list/ScheduleList";
import OvertimeList from "../features/hrms/overtime";
import PermitList from "../features/data-list/PermitList";

import Layout from "../layout/Index";

const ClientRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard" element={<Homepage />}></Route>
            <Route path="dashboard">
                <Route path="employee" element={<DashboardEmployee />}></Route>
            </Route>

            <Route path="appraisal-template" element={<ProjectCardPage />}></Route>

            <Route path="recruitment">
                <Route path="request-employee" element={<AppraisalTemplate />}></Route>
                <Route path="candidate" element={<AppraisalTemplate />}></Route>
            </Route>
            <Route path="hr">
                <Route path="employee" element={<EmployeeList />}></Route>
                <Route path="documents" element={<AppraisalTemplate />}></Route>
                <Route path="appraisal" element={<AppraisalTemplate />}></Route>
                <Route path="assets" element={<PermitList />}></Route>
            </Route>

            <Route path="grading">
                <Route path="promotion" element={<EmployeeList />}></Route>
                <Route path="rotation" element={<ScheduleList />}></Route>
                <Route path="demotion" element={<OvertimeList />}></Route>
            </Route>

            <Route path="payroll">
                <Route path="commission-benefit" element={<EmployeeList />}></Route>
                <Route path="pra-invoice" element={<EmployeeList />}></Route>
                <Route path="invoice" element={<EmployeeList />}></Route>
            </Route>

            <Route path="report">
                <Route path="recruitment" element={<EmployeeList />}></Route>
                <Route path="employee" element={<ScheduleList />}></Route>
                <Route path="payroll" element={<OvertimeList />}></Route>
            </Route>
        </Route>
    );
}

export default ClientRoute;