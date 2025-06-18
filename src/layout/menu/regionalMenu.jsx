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
        text: "General",
        link: "/dashboard",
      },
      {
        privilege: "dashboard_attendance_view",
        icon: "calender-date",
        text: "Attendance",
        link: "/dashboard/attendance",
      }
    ]
  },
  {
    privilege: "asset_view",
    icon: "building",
    text: "Management",
    link: "/management/assets",
    groupMenu: "management",
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "asset_view",
        icon: "package",
        text: "Assets",
        link: "/management/assets",
      }
    ]
  },
  {
    privilege: "talent_acquisition_view",
    icon: "grid-add-c",
    text: "Recruitment",
    link: "/recruitment/talent-acquisition",
    groupMenu: "recruitment",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        privilege: "talent_acquisition_view",
        icon: "user-add",
        text: "Talent Acquisition",
        link: "/recruitment/talent-acquisition",
      },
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
        icon: "repeat",
        privilege: "transfer_view",
        text: "Transfer",
        link: "/hr/transfer",
      },
      {
        privilege: "document_view",
        icon: "files",
        text: "Documents",
        link: "/hr/documents",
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
        icon: "calendar",
        privilege: "report_attendance_view",
        text: "Attendance",
        link: "/report/attendance",
      }
    ]
  }
];
export default regionalMenu;
