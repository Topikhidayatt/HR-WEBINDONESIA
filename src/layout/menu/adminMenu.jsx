const menu = [
  {
    privilege: "dashboard_view",
    icon: "home",
    text: "Dashboard",
    link: "/dashboard",
    groupMenu: "dashboard",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "dashboard_view",
        icon: "speed",
        text: "General",
        link: "/dashboard",
      },
      {
        privilege: "dashboard_view",
        icon: "users",
        text: "Employee",
        link: "/dashboard/employee",
      },
      {
        privilege: "dashboard_view",
        icon: "building",
        text: "Principals",
        link: "/dashboard/principal",
      },
      {
        privilege: "dashboard_view",
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      },
      {
        privilege: "dashboard_view",
        icon: "wallet",
        text: "Payroll",
        link: "/dashboard/payroll",
      },
      {
        privilege: "dashboard_view",
        icon: "calendar",
        text: "Birthday",
        link: "/dashboard/birthday",
      },
    ]
  },
  {
    privilege: "company_view",
    user_role: "admin",
    icon: "building",
    text: "Principal",
    link: "/principal/company",
    groupMenu: "principal",
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "company_view",
        icon: "building",
        text: "Company",
        link: "/principal/company",
      },
      {
        icon: "clock",
        privilege: "appraisaltemplate_view",
        text: "Overtime Management",
        link: "/principal/appraisal-template",
      },
      {
        icon: "article",
        privilege: "appraisaltemplate_view",
        text: "Appraisal Template",
        link: "/principal/appraisal-template",
      },
      {
        privilege: "documents_view",
        icon: "files",
        text: "Documents",
        link: "/principal/documents",
      },
      {
        privilege: "asset_view",
        icon: "package",
        text: "Assets",
        link: "/principal/assets",
      },
      {
        privilege: "ticketsupport_view",
        icon: "headphone",
        text: "Ticket Support",
        link: "/principal/ticket-support",
      },
      {
        privilege: "survey_view",
        icon: "list-thumb",
        text: "Survey",
        link: "/principal/survey",
      },
    ]
  },
  {
    privilege: "employee_request_view",
    user_role: "admin",
    icon: "grid-add-c",
    text: "Recruitment",
    link: "/recruitment/applicant",
    groupMenu: "recruitment",
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "employee_request_view",
        user_role: "admin",
        icon: "property-add",
        text: "Applicants",
        link: "/recruitment/applicant",
      },
      {
        privilege: "employee_request_view",
        icon: "user-add",
        text: "Talent Acquisition",
        link: "/recruitment/request-employee",
      },
      {
        privilege: "candidate_view",
        icon: "user-check",
        text: "Talent Pool",
        link: "/recruitment/candidate",
      },
      {
        privilege: "prapegawai_view",
        icon: "user-c",
        text: "Onboarding",
        link: "/recruitment/pra-pegawai",
      }
    ]
  },
  {
    privilege: "employee_view",
    user_role: "admin",
    icon: "users",
    text: "Human Resources",
    link: "/hr/employee",
    groupMenu: "hr",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "employee_view",
        icon: "users",
        text: "Employee",
        link: "/hr/employee",
      },
      {
        privilege: "employeecontract_view",
        icon: "note-add",
        text: "Contract",
        link: "/hr/contract-employee",
      },
      // {
      //   icon: "map-pin",
      //   privilege: "employeelocation_view",
      //   text: "Employee Location",
      //   link: "/hr/location-employee",
      // },
      {
        icon: "repeat",
        privilege: "promotion_view",
        text: "Transfer",
        link: "/hr/movement",
      },
      {
        icon: "alert",
        privilege: "appraisal_view",
        text: "Reprimand",
        link: "/hr/appraisal",
      },
      {
        icon: "list-thumb",
        privilege: "appraisal_view",
        text: "Appraisal",
        link: "/hr/appraisal",
      },
    ]
  },
  {
    icon: "clock",
    privilege: "attendance_view",
    text: "Time Management",
    link: "/time/attendance",
    groupMenu: "time",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "calender-date",
        privilege: "attendance_view",
        text: "Attendance",
        link: "/time/attendance",
      },
      {
        icon: "calendar-check",
        privilege: "schedule_view",
        text: "Schedule",
        link: "/time/schedule",
        theme: "bg-orange-dim",
      },
      {
        icon: "clock",
        privilege: "overtimerequest_view",
        text: "Overtime",
        link: "/time/overtime",
      },
      {
        icon: "arrow-right-round",
        privilege: "leaverequest_view",
        text: "Leave",
        link: "/time/leave",
      },
      {
        icon: "plus-c",
        privilege: "permitrequest_view",
        text: "Permit",
        link: "/time/permit",
      }
    ]
  },
  {
    icon: "money",
    privilege: "attendance_view",
    text: "Finance",
    link: "/finance/reimbursement",
    groupMenu: "finance",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "report-profit",
        privilege: "attendance_view",
        text: "Reimbursement",
        link: "/finance/reimbursement",
      },
      {
        icon: "coins",
        privilege: "attendance_view",
        text: "Loan",
        link: "/finance/loan",
      },
    ]
  },
  {
    icon: "wallet",
    user_role: "admin",
    privilege: "recapitulation_view",
    text: "Payroll",
    link: "/payroll/recapitulation",
    groupMenu: "payroll",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "clipboad-check",
        privilege: "recapitulation_view",
        text: "Recapitulation",
        link: "/payroll/recapitulation",
      },
      {
        icon: "report-profit",
        privilege: "recapitulation_view",
        text: "Commission & Benefit",
        link: "/payroll/commission-benefit",
      },
      {
        icon: "notes-alt",
        privilege: "prainvoice_view",
        text: "Pra-Invoice",
        link: "/payroll/pra-invoice",
      },
      {
        icon: "reports-alt",
        privilege: "invoice_view",
        text: "Invoice",
        link: "/payroll/invoice",
      },
      {
        icon: "report-profit",
        privilege: "payslip_view",
        text: "Pay Slip",
        link: "/payroll/payslip",
      },
      {
        icon: "article",
        privilege: "pph21_view",
        text: "Pph 21",
        link: "/payroll/pph21",
      }
    ]
  },
  {
    icon: "layout-alt",
    privilege: "form_view",
    text: "Form Management",
    link: "/forms",
    groupMenu: "forms",
    sidebar: false,
    active: false
  },
  {
    icon: "growth",
    privilege: "report_recruitment_view",
    text: "Reports",
    link: "/report/recruitment",
    groupMenu: "report",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "user-add",
        privilege: "report_recruitment_view",
        text: "Recruitment",
        link: "/report/recruitment",
      },
      {
        icon: "users",
        privilege: "report_employee_view",
        text: "Employee",
        link: "/report/employee",
      },
      {
        icon: "calendar",
        privilege: "report_employee_view",
        text: "Attendance",
        link: "/report/attendance",
      },
      {
        icon: "wallet",
        privilege: "report_payroll_view",
        text: "Payroll",
        link: "/report/payroll",
      },
      {
        icon: "article",
        privilege: "report_pph21_view",
        text: "Pph 21",
        link: "/report/pph21",
      },
      {
        icon: "coin-alt",
        privilege: "report_taxpph21_view",
        text: "Tax Piece",
        link: "/report/tax-piece",
      }
    ]
  },
  {
    icon: "setting",
    user_role: "admin",
    text: "Settings",
    link: "/setting/users",
    groupMenu: "setting",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        user_role: "admin",
        text: "Users",
        link: "/setting/users",
      },
      {
        icon: "account-setting",
        user_role: "admin",
        text: "User Privileges",
        link: "/setting/user-privileges",
      }
    ]
  }
];
export default menu;
