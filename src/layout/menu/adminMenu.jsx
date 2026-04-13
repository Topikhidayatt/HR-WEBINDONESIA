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
        privilege: "dashboard_attendance_view",
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      },
      {
        privilege: "dashboard_payroll_view",
        icon: "wallet",
        text: "Payroll",
        link: "/dashboard/payroll",
      }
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
        privilege: "overtime_management_view",
        text: "Overtime Management",
        link: "/principal/overtime",
      },
      {
        icon: "article",
        privilege: "appraisal_template_view",
        text: "Appraisal Template",
        link: "/principal/appraisal-template",
      },
      {
        privilege: "asset_view",
        icon: "package",
        text: "Asset",
        link: "/principal/assets",
      },
      {
        privilege: "ticket_support_view",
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
    icon: "user-add ",
    text: "Recruitment",
    link: "/recruitment/forms",
    groupMenu: "recruitment",
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        privilege: "form_view",
        text: "Form Management",
        link: "/recruitment/forms",
      },
      {
        privilege: "applicant_view",
        user_role: "admin",
        icon: "property-add",
        text: "Applicants",
        link: "/recruitment/applicant",
      },
      {
        privilege: "talent_pool_view",
        icon: "user-c",
        text: "Talent Pool",
        link: "/recruitment/talent-pool",
      },
      {
        privilege: "talent_acquisition_view",
        icon: "user-add",
        text: "Talent Acquisition",
        link: "/recruitment/talent-acquisition",
      },
      {
        privilege: "onboarding_view",
        icon: "user-check",
        text: "Onboarding",
        link: "/recruitment/onboarding",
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
        privilege: "ess_view", // ess_view
        icon: "mobile",
        text: "ESS",
        link: "/hr/ess",
      },
      {
        icon: "repeat",
        privilege: "transfer_view",
        text: "Transfer",
        link: "/hr/transfer",
      },
      {
        privilege: "document_view",
        icon: "files",
        text: "Document",
        link: "/hr/documents",
      },
      {
        privilege: "appraisal_view",
        icon: "list-thumb",
        text: "Appraisal",
        link: "/hr/appraisal",
      },
      {
        privilege: "announce_view",
        icon: "inbox",
        text: "Announce",
        link: "/hr/announce",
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
        icon: "clock",
        privilege: "overtime_view",
        text: "Overtime",
        link: "/time/overtime",
      },
      {
        icon: "arrow-right-round",
        privilege: "leave_view",
        text: "Leave",
        link: "/time/leave",
      },
      {
        icon: "plus-c",
        privilege: "permit_view",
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
        privilege: "reimburse_view",
        text: "Reimbursement",
        link: "/finance/reimbursement",
      },
      {
        icon: "coins",
        privilege: "loan_view",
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
        icon: "notes-alt",
        privilege: "pra_invoice_view",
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
      },
      {
        icon: "coin-alt",
        privilege: "taxpiece_view",
        text: "Tax Piece",
        link: "/payroll/tax-piece",
      }
    ]
  },
  {
    icon: "grid-add-c",
    privilege: "Form Management",
    text: "Extensions",
    link: "/extensions/task-management",
    groupMenu: "extensions",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "clipboad-check",
        privilege: "task_management_view",
        text: "Task Management",
        link: "/extensions/task-management",
      },
      {
        icon: "map-pin",
        privilege: "live_tracking_view",
        text: "Live Tracking",
        link: "/extensions/live-tracking",
      },
      // {
      //   icon: "navigate",
      //   privilege: "tracking_position_itbs_view",
      //   text: "Tracking Position ITBS",
      //   link: "/extensions/itbs/live-tracking",
      // },
      // {
      //   icon: "navigate-up",
      //   privilege: "actual_position_itbs_view",
      //   text: "Actual Position ITBS",
      //   link: "/extensions/itbs/actual-position",
      // },
    ]
  },
  {
    icon: "growth",
    privilege: "report_employee_view",
    text: "Reports",
    link: "/report/employee",
    groupMenu: "report",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        privilege: "report_employee_view",
        text: "Employee",
        link: "/report/employee",
      },
      {
        icon: "files",
        privilege: "report_document_view",
        text: "Document",
        link: "/report/document",
      },
      {
        icon: "calendar",
        privilege: "report_attendance_view",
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
        icon: "coin-alt",
        privilege: "report_tax_piece_view",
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
      },
      {
        icon: "folder-list",
        user_role: "admin",
        text: "Attendance Images",
        link: "/setting/attendance-images",
      },
      {
        icon: "wallet",
        user_role: "admin",
        text: "Banks",
        link: "/setting/banks",
      },
      {
        icon: "calendar",
        user_role: "admin",
        text: "Holidays",
        link: "/setting/holidays",
      },
      {
        icon: "swap-alt",
        user_role: "admin",
        text: "Status PTKP",
        link: "/setting/status-ptkp",
      }
    ]
  }
];
export default menu;
