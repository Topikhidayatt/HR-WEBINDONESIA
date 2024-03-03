const menu = [
  {
    icon: "home",
    // privilege: "dashboard_view",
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
    user_type: "admin",
    privilege: "principal",
    text: "Principal",
    link: "/principal/company",
    groupMenu: "principal",
    sidebar: false,
    active: false,
    subMenu: [
      {
        icon: "building",
        text: "Company",
        link: "/principal/company",
      },
      {
        icon: "user-check",
        text: "Overtime Management",
        link: "/principal/overtime",
      },
      {
        icon: "layout-alt",
        text: "Appraisal Template",
        link: "/principal/appraisal",
      }
    ]
  },
  {
    icon: "user-add",
    user_type: "admin",
    privilege: "applicant_view",
    text: "Recruitment",
    link: "/recruitment/applicant",
    groupMenu: "recruitment",
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "property-add",
        user_type: "admin",
        privilege: "applicant_view",
        text: "Applicants",
        link: "/recruitment/applicant",
      },
      {
        icon: "user-add",
        privilege: "request_employee_view",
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
    user_type: "admin",
    privilege: "human-resources",
    text: "Human Resources",
    link: "/hr/employee",
    groupMenu: "hr",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        text: "Employee",
        link: "/hr/employee",
      },
      {
        icon: "note-add",
        text: "Employee Contract",
        link: "/hr/contract-employee",
      },
      {
        icon: "user-list",
        text: "Employee Update",
        link: "/hr/update-employee",
      },
      {
        icon: "map-pin",
        text: "Employee Location",
        link: "/hr/location-employee",
      },
      {
        icon: "account-setting",
        text: "Employee Change",
        link: "/hr/change-employee",
      },
      {
        icon: "clock",
        text: "Overtime Request",
        link: "/hr/overtime",
      },
      {
        icon: "arrow-right-round",
        text: "Leave Request",
        link: "/hr/leave",
      },
      {
        icon: "plus-c",
        text: "Permit Request",
        link: "/hr/permit",
      },
      {
        icon: "invest",
        text: "Loan & Reimburse",
        link: "/hr/loan-reimburse",
      },
      {
        icon: "list-thumb",
        text: "Appraisal",
        link: "/hr/appraisal",
      },
      {
        icon: "package",
        text: "Assets",
        link: "/hr/assets",
      },
      {
        icon: "user-cross",
        text: "Non-Active",
        link: "/hr/non-active",
      },
      {
        icon: "files",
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
    privilege: "grading",
    text: "Grading",
    link: "/grading/promotion",
    groupMenu: "grading",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "star",
        text: "Promotion",
        link: "/grading/promotion",
      },
      {
        icon: "repeat",
        text: "Rotation / Mutation",
        link: "/grading/rotation",
      },
      {
        icon: "arrow-down-round",
        text: "Demotion",
        link: "/grading/demotion",
      }
    ]
  },
  {
    icon: "wallet",
    user_type: "admin",
    privilege: "payroll",
    text: "Payroll",
    link: "/payroll/attendance",
    groupMenu: "payroll",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "calender-date",
        text: "Attendance",
        link: "/payroll/attendance",
      },
      {
        icon: "clipboad-check",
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
        text: "Pra-Invoice",
        link: "/payroll/pra-invoice",
      },
      {
        icon: "reports-alt",
        text: "Invoice",
        link: "/payroll/invoice",
      },
      {
        icon: "report-profit",
        text: "Pay Slip",
        link: "/payroll/payslip",
      },
      {
        icon: "article",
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
    privilege: "reports",
    text: "Reports",
    link: "/report/recruitment",
    groupMenu: "report",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "user-add",
        text: "Recruitment",
        link: "/report/recruitment",
      },
      {
        icon: "users",
        text: "Employee",
        link: "/report/employee",
      },
      {
        icon: "wallet",
        text: "Payroll",
        link: "/report/payroll",
      },
      {
        icon: "article",
        text: "Pph 21",
        link: "/report/pph21",
      },
      {
        icon: "coin-alt",
        text: "Tax Piece",
        link: "/report/tax-piece",
      }
    ]
  },
  {
    icon: "setting",
    user_type: "admin",
    text: "Settings",
    link: "/setting/users",
    groupMenu: "setting",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "users",
        text: "Users",
        link: "/setting/users",
      },
      {
        icon: "account-setting",
        text: "User Privileges",
        link: "/setting/user-privileges",
      }
    ]
  }
];
export default menu;
