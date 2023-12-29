const menu = [
  {
    icon: "home",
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
    icon: "briefcase",
    text: "Principal",
    link: "/principal/company",
    groupMenu: "principal",
    sidebar: true,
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
    text: "Recruitment",
    link: "/recruitment/request-employee",
    groupMenu: "recruitment",
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "user-add",
        text: "Request Employee",
        link: "/recruitment/request-employee",
      },
      {
        icon: "user-check",
        text: "Candidate",
        link: "/recruitment/candidate",
      },
      {
        icon: "user-c",
        text: "Pra-Pegawai",
        link: "/recruitment/pra-pegawai",
      }
    ]
  },
  {
    icon: "users",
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
        link: "/hr/employee-contract",
      },
      {
        icon: "user-list",
        text: "Employee Update",
        link: "/hr/employee-update",
      },
      {
        icon: "map-pin",
        text: "Employee Location",
        link: "/hr/employee-location",
      },
      {
        icon: "account-setting",
        text: "Employee Change",
        link: "/hr/employee-change",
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
        text: "Loan &amp; Reimburse",
        link: "/hr/loan-reimburse",
      },
      {
        icon: "list-thumb",
        text: "Appraisal",
        link: "/hr/appraisal",
      },
      {
        icon: "vol",
        text: "Announce",
        link: "/hr/announce",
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
      {
        icon: "coins",
        text: "Commission & Benefit",
        link: "/payroll/commission-benefit",
      },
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
    icon: "files",
    text: "Job Applications",
    link: "/job/applicants",
    groupMenu: "job",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "file-check",
        text: "Job Applicants",
        link: "/job/applicants",
      },
      {
        icon: "file-plus",
        text: "Job Vacancy",
        link: "/job/vacancy",
      }
    ]
  },
  {
    icon: "growth",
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
  }
];
export default menu;
