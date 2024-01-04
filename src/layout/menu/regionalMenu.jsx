const regionalMenu = [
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
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      },
    ]
  },
  {
    icon: "layout-alt",
    text: "Appraisal Template",
    link: "/appraisal-template",
    theme: "bg-orange-dim",
  },
  {
    icon: "user-add",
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
      },
      {
        icon: "user-check",
        text: "Candidate",
        link: "/recruitment/candidate",
      }
    ]
  },
  {
    icon: "calendar-check",
    text: "Schedule",
    link: "/schedule",
    theme: "bg-orange-dim",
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
        icon: "files",
        text: "Documents",
        link: "/hr/documents",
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
        icon: "report-profit",
        text: "Pay Slip",
        link: "/payroll/payslip",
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
      }
    ]
  }
];
export default regionalMenu;
