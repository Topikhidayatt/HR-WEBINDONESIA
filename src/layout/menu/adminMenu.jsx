const menu = [
  {
    icon: "home",
    privilege: "dashboard_view",
    text: "Dashboard",
    link: "/dashboard",
    groupMenu: "dashboard",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "speed",
        text: "General",
        link: "/dashboard",
      },
      {
        icon: "users",
        text: "Employee",
        link: "/dashboard/employee",
      },
      {
        icon: "building",
        text: "Principals",
        link: "/dashboard/principal",
      },
      {
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      },
      {
        icon: "wallet",
        text: "Payroll",
        link: "/dashboard/payroll",
      },
    ]
  },
  {
    icon: "building",
    user_role: "admin",
    privilege: "company_view",
    text: "Principal",
    link: "/principal/company",
    groupMenu: "principal",
    sidebar: false,
    active: false,
    // subMenu: [
    //   {
    //     icon: "building",
    //     text: "Company",
    //     link: "/principal/company",
    //   },
    //   {
    //     icon: "user-check",
    //     text: "Overtime Management",
    //     link: "/principal/overtime",
    //   },
    //   {
    //     icon: "layout-alt",
    //     text: "Appraisal Template",
    //     link: "/principal/appraisal",
    //   }
    // ]
  },
  {
    icon: "user-add",
    user_role: "admin",
    privilege: "applicant_view",
    text: "Recruitment",
    link: "/recruitment/applicant",
    groupMenu: "recruitment",
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "property-add",
        user_role: "admin",
        privilege: "applicant_view",
        text: "Applicants",
        link: "/recruitment/applicant",
      },
      {
        icon: "user-add",
        privilege: "employee_request_view",
        text: "Request Employee",
        link: "/recruitment/request-employee",
      },
      {
        icon: "user-check",
        privilege: "candidate_view",
        text: "Candidate",
        link: "/recruitment/candidate",
      },
      {
        icon: "user-c",
        privilege: "prapegawai_view",
        text: "Pra-Pegawai",
        link: "/recruitment/pra-pegawai",
      }
    ]
  },
  {
    icon: "users",
    user_role: "admin",
    privilege: "employee_view",
    text: "Human Resources",
    link: "/hr/employee",
    groupMenu: "hr",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        privilege: "employee_view",
        text: "Employee",
        link: "/hr/employee",
      },
      {
        icon: "note-add",
        privilege: "employeecontract_view",
        text: "Employee Contract",
        link: "/hr/contract-employee",
      },
      {
        icon: "user-list",
        privilege: "employeeupdate_view",
        text: "Employee Update",
        link: "/hr/update-employee",
      },
      {
        icon: "map-pin",
        // privilege: "employeechange_view",
        text: "Employee Location",
        link: "/hr/location-employee",
      },
      {
        icon: "account-setting",
        privilege: "employeechange_view",
        text: "Employee Change",
        link: "/hr/change-employee",
      },
      {
        icon: "clock",
        privilege: "overtimerequest_view",
        text: "Overtime Request",
        link: "/hr/overtime",
      },
      {
        icon: "arrow-right-round",
        privilege: "leaverequest_view",
        text: "Leave Request",
        link: "/hr/leave",
      },
      {
        icon: "plus-c",
        privilege: "permitrequest_view",
        text: "Permit Request",
        link: "/hr/permit",
      },
      {
        icon: "invest",
        privilege: "loan_view",
        text: "Loan & Reimburse",
        link: "/hr/loan-reimburse",
      },
      {
        icon: "list-thumb",
        privilege: "appraisal_view",
        text: "Appraisal",
        link: "/hr/appraisal",
      },
      {
        icon: "package",
        privilege: "asset_view",
        text: "Assets",
        link: "/hr/assets",
      },
      {
        icon: "user-cross",
        privilege: "nonactive_view",
        text: "Non-Active",
        link: "/hr/non-active",
      },
      {
        icon: "files",
        privilege: "documents_view",
        text: "Documents",
        link: "/hr/documents",
      },
      {
        icon: "headphone",
        text: "Ticket Support",
        link: "/hr/ticket-support",
      },
      {
        icon: "list-thumb",
        text: "Survey",
        link: "/hr/survey",
      },
    ]
  },
  {
    icon: "layers",
    privilege: "promotion_view",
    text: "Grading",
    link: "/grading/promotion",
    groupMenu: "grading",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "star",
        privilege: "promotion_view",
        text: "Promotion",
        link: "/grading/promotion",
      },
      {
        icon: "repeat",
        privilege: "rotation_view",
        text: "Rotation / Mutation",
        link: "/grading/rotation",
      },
      {
        icon: "arrow-down-round",
        privilege: "demotion_view",
        text: "Demotion",
        link: "/grading/demotion",
      }
    ]
  },
  {
    icon: "wallet",
    user_role: "admin",
    privilege: "attendance_view",
    text: "Payroll",
    link: "/payroll/attendance",
    groupMenu: "payroll",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "calender-date",
        privilege: "attendance_view",
        text: "Attendance",
        link: "/payroll/attendance",
      },
      {
        icon: "clipboad-check",
        privilege: "recapitulation_view",
        text: "Recapitulation",
        link: "/payroll/recapitulation",
      },
      // {
        //   icon: "coins",
        //   text: "Commission & Benefit",
        //   link: "/payroll/commission-benefit",
        // },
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
