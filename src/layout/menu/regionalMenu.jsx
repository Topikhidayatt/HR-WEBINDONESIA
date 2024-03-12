const regionalMenu = [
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
        privilege: "dashboard_view",
      },
      {
        icon: "users",
        text: "Employee",
        link: "/dashboard/employee",
        privilege: "dashboard_view",
      },
      {
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
        privilege: "dashboard_view",
      },
    ]
  },
  {
    icon: "layout-alt",
    privilege: "appraisaltemplate_view",
    text: "Appraisal Template",
    link: "/appraisal-template",
    theme: "bg-orange-dim",
  },
  {
    icon: "user-add",
    privilege: "employee_request_view",
    text: "Recruitment",
    link: "/recruitment/request-employee",
    groupMenu: "recruitment",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "user-add",
        text: "Request Employee",
        link: "/recruitment/request-employee",
        privilege: "employee_request_view",
      },
      {
        icon: "user-check",
        text: "Candidate",
        link: "/recruitment/candidate",
        privilege: "candidate_view",
      }
    ]
  },
  {
    icon: "calendar-check",
    privilege: "schedule_view",
    text: "Schedule",
    link: "/schedule",
    theme: "bg-orange-dim",
  },
  {
    icon: "users",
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
        icon: "files",
        privilege: "document_view",
        text: "Documents",
        link: "/hr/documents",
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
      // {
      //   icon: "vol",
      //   text: "Announce",
      //   link: "/hr/announce",
      // },
      // {
      //   icon: "check-round",
      //   text: "Todo",
      //   link: "/hr/todo",
      // },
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
      {
        icon: "report-profit",
        privilege: "payslip_view",
        text: "Pay Slip",
        link: "/payroll/payslip",
      }
    ]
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
      }
    ]
  }
];
export default regionalMenu;
