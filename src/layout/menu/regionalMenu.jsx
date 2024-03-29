const regionalMenu = [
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
        text: "Overview",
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
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      },
      {
        privilege: "dashboard_view",
        icon: "calender-date",
        text: "Birthday",
        link: "/dashboard/birthday",
      }
    ]
  },
  {
    privilege: "asset_view",
    icon: "building",
    text: "Management",
    link: "/management/appraisal-template",
    groupMenu: "management",
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "asset_view",
        icon: "article",
        text: "Appraisal Template",
        link: "/management/appraisal-template",
      },
      {
        privilege: "asset_view",
        icon: "files",
        text: "Documents",
        link: "/management/documents",
      },
      {
        privilege: "asset_view",
        icon: "package",
        text: "Assets",
        link: "/management/assets",
      }
    ]
  },
  {
    privilege: "employee_request_view",
    icon: "grid-add-c",
    text: "Recruitment",
    link: "/recruitment/talent-acquisition",
    groupMenu: "recruitment",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "employee_request_view",
        icon: "user-add",
        text: "Talent Acquisition",
        link: "/recruitment/talent-acquisition",
      },
      {
        privilege: "candidate_view",
        icon: "user-check",
        text: "Talent Pool",
        link: "/recruitment/candidate",
      }
    ]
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
        privilege: "asset_view",
        icon: "list-thumb",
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
    icon: "wallet",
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
      }
    ]
  }
];
export default regionalMenu;
