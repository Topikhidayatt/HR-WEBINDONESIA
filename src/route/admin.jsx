import React from "react";
import { Route } from "react-router-dom";

// Dashboard
import Homepage from "../features/hrms/dashboard/Homepage";
import DashboardPrincipal from "../features/hrms/dashboard/Principal";
import DashboardEmployee from "../features/hrms/dashboard/Employee";
import DashboardAttendance from "../features/hrms/dashboard/Attendance";
import DashboardPayroll from "../features/hrms/dashboard/Payroll";
import DashboardBirthday from "../features/hrms/dashboard/Birthday";

// Principal
import CompanyList from "../features/hrms/company";
import CompanyView from "../features/hrms/company/view";
import OvertimeManagement from "../features/hrms/overtimeManagement";
import AppraisalTemplate from "../features/hrms/appraisalTemplate";
import AssetslList from "../features/hrms/assets";
import DocumentList from "../features/hrms/document";
import DocumentView from "../features/hrms/document/view";
import TicketSupport from "../features/hrms/ticket";
import SurveyList from "../features/hrms/survey";

// Recruitment
import RequestEmployee from "../features/hrms/employeeRequisition";
import Candidate from "../features/hrms/candidate";
import PrapegawaiList from "../features/hrms/prapegawai";
import ApplicantList from "../features/hrms/applicant";
import ApplicantEmployee from "../features/hrms/applicant/employee";

// Human Resource
import EmployeeList from "../features/hrms/employee";
import EmployeeView from "../features/hrms/employee/view";
import EmployeeContract from "../features/hrms/employeeContract/index";
import EmployeeContractView from "../features/hrms/employeeContract/view";
import EmployeeUpdate from "../features/hrms/employeeUpdate/index";
import EmployeeUpdateView from "../features/hrms/employeeUpdate/view";
import EmployeeLocation from "../features/hrms/employeeLocation/index";
import EmployeeChange from "../features/hrms/employeeChange/index";
import EmployeeChangeView from "../features/hrms/employeeChange/view";
import MovementList from "../features/hrms/movement";
import MovementView from "../features/hrms/movement/view";
import AppraisalList from "../features/hrms/appraisal";
import AnnounceList from "../features/hrms/announce";
import NonactiveEmployee from "../features/hrms/nonactive/index";

// Time Management
import OvertimeRequest from "../features/hrms/overtime";
import LeaveList from "../features/hrms/leave";
import PermitList from "../features/hrms/permit";

// Finance
import LoanList from "../features/hrms/loan";
import ReimburseList from "../features/hrms/reimburse";
import ReimburseView from "../features/hrms/reimburse/view";
import CashAdvance from "../features/hrms/cashAdvance";

// Payroll
import AttendanceList from "../features/hrms/attendance";
import AttendanceView from "../features/hrms/attendance/view";
import RecapList from "../features/hrms/recapitulation";
import RecapView from "../features/hrms/recapitulation/view";
import RecapDetail from "../features/hrms/recapitulation/detail";
import CommissionBenefit from "../features/hrms/benefit";
import PrainvoiceList from "../features/hrms/prainvoice";
import PrainvoiceView from "../features/hrms/prainvoice/view";
import InvoiceList from "../features/hrms/invoice";
import InvoiceView from "../features/hrms/invoice/view";
import PayslipList from "../features/hrms/payslip";
import PayslipSummary from "../features/hrms/payslip/summary";
import PayslipView from "../features/hrms/payslip/view";
import PayslipBenefit from "../features/hrms/payslip/benefit";
import PphList from "../features/hrms/pph21";
import PphSummary from "../features/hrms/pph21/summary";

// Form Management
import FormList from "../features/hrms/forms";
import FormEntries from "../features/hrms/forms/entries";
import FormView from "../features/hrms/forms/view";
import FormTemplateList from '../features/hrms/formTemplate/index'
import FormTemplateView from '../features/hrms/formTemplate/view'

// Report
import RecruitmentReport from "../features/hrms/report/recruitment";
import EmployeeReport from "../features/hrms/report/employee";
import PayrollReport from "../features/hrms/report/payroll";
import PphReport from "../features/hrms/report/pph";
import TaxReport from "../features/hrms/report/tax";
import Layout from "../layout/Index";

// Settings
import UserPrivileges from "../features/hrms/settings/userprivileges";
import UsersList from "../features/hrms/settings/users";
import UserPrivilegesView from "../features/hrms/settings/userprivileges/view";

const HrmsRoute = () => {
    return (
        <Route path="/" element={<Layout />}>
            {/* Dashboard */}
            <Route path="dashboard">
                <Route index element={<Homepage />}></Route>
                <Route path="employee" element={<DashboardEmployee />}></Route>
                <Route path="principal" element={<DashboardPrincipal />}></Route>
                <Route path="attendance" element={<DashboardAttendance />}></Route>
                <Route path="payroll" element={<DashboardPayroll />}></Route>
                <Route path="birthday" element={<DashboardBirthday />}></Route>
            </Route>

            <Route path="principal">
                <Route path="company">
                    <Route index element={<CompanyList />}></Route>
                    <Route path="view" element={<CompanyView />}></Route>
                </Route>
                <Route path="documents">
                    <Route index element={<DocumentList />}></Route>
                    <Route path="view" element={<DocumentView />}></Route>
                </Route>
                <Route path="assets" element={<AssetslList />}></Route>
                <Route path="ticket-support" element={<TicketSupport />}></Route>
                <Route path="survey" element={<SurveyList />}></Route>
                {/* Pending */}
                <Route path="overtime" element={<OvertimeManagement />}></Route>
                <Route path="appraisal" element={<AppraisalTemplate />}></Route>
            </Route>

            <Route path="recruitment">
                <Route path="request-employee" element={<RequestEmployee />}></Route>
                <Route path="candidate" element={<Candidate />}></Route>
                <Route path="pra-pegawai" element={<PrapegawaiList />}></Route>
                <Route path="applicant" element={<ApplicantList />}></Route>
                <Route path="applicant-employee" element={<ApplicantEmployee />}></Route>
            </Route>

            <Route path="hr">
                <Route path="employee">
                    <Route index element={<EmployeeList />}></Route>
                    <Route path="view" element={<EmployeeView />}></Route>
                </Route>
                <Route path="contract-employee">
                    <Route index element={<EmployeeContract />}></Route>
                    <Route path="view" element={<EmployeeContractView />}></Route>
                </Route>
                <Route path="update-employee">
                    <Route index element={<EmployeeUpdate />}></Route>
                    <Route path="view" element={<EmployeeUpdateView />}></Route>
                </Route>
                <Route path="movement">
                    <Route index element={<MovementList />}></Route>
                    <Route path="view" element={<MovementView />}></Route>
                </Route>
                <Route path="location-employee" element={<EmployeeLocation />}></Route>
                <Route path="change-employee">
                    <Route index element={<EmployeeChange />}></Route>
                    <Route path="view" element={<EmployeeChangeView />}></Route>
                </Route>
                <Route path="appraisal" element={<AppraisalList />}></Route>
                <Route path="non-active">
                    <Route index element={<NonactiveEmployee />}></Route>
                    <Route path="view" element={<EmployeeView />}></Route>
                </Route>
            </Route>

            <Route path="time">
                <Route path="attendance">
                    <Route index element={<AttendanceList />} />
                    <Route path="view" element={<AttendanceView />} />
                </Route>
                <Route path="overtime" element={<OvertimeRequest />}></Route>
                <Route path="leave" element={<LeaveList />}></Route>
                <Route path="permit" element={<PermitList />}></Route>
            </Route>

            <Route path="finance">
                <Route path="reimbursement">
                    <Route index element={<ReimburseList />} />
                    <Route path="view" element={<ReimburseView />} />
                </Route>
                <Route path="loan" element={<LoanList />}></Route>
                <Route path="cash-advance" element={<CashAdvance />}></Route>
            </Route>

            <Route path="payroll">
                <Route path="recapitulation">
                    <Route index element={<RecapList />} />
                    <Route path="view" element={<RecapView />} />
                    <Route path="detail" element={<RecapDetail />} />
                </Route>
                <Route path="commission-benefit" element={<CommissionBenefit />}></Route>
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
                    <Route path="detail" element={<PayslipView />}></Route>
                    <Route path="benefit" element={<PayslipBenefit />}></Route>
                </Route>
                <Route path="pph21">
                    <Route index element={<PphList />} />
                    <Route path="summary" element={<PphSummary />} />
                </Route>
            </Route>

            <Route path="forms">
                <Route index element={<FormList />}></Route>
                <Route path="view" element={<FormView />}></Route>
                <Route path="entries" element={<FormEntries />}></Route>
                <Route path="templates" >
                    <Route index element={<FormTemplateList />} />
                    <Route path="view" element={<FormTemplateView />} />
                </Route>
            </Route>

            <Route path="report">
                <Route path="recruitment" element={<RecruitmentReport />}></Route>
                <Route path="employee" element={<EmployeeReport />}></Route>
                <Route path="payroll" element={<PayrollReport />}></Route>
                <Route path="pph21" element={<PphReport />}></Route>
                <Route path="tax-piece" element={<TaxReport />}></Route>
            </Route>

            <Route path="announce" element={<AnnounceList />}></Route>

            <Route path="setting">
                <Route path="users" element={<UsersList />}></Route>
                <Route path="user-privileges">
                    <Route index element={<UserPrivileges />}></Route>
                    <Route path="view" element={<UserPrivilegesView />}></Route>
                </Route>
            </Route>
        </Route>
    );
}

export default HrmsRoute;