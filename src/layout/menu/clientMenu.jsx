const clientMenu = [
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
        privilege: "dashboard_view",
        text: "Overview",
        link: "/dashboard",
      },
      {
        icon: "users",
        privilege: "dashboard_view",
        text: "Employee",
        link: "/dashboard/employee",
      },
      {
        icon: "wallet",
        privilege: "dashboard_view",
        text: "Payroll",
        link: "/dashboard/payroll",
      },
    ]
  },
  {
    icon: "building",
    privilege: "appraisaltemplate_view",
    text: "Management",
    link: "/management/appraisal-template",
    groupMenu: "management",
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "article",
        privilege: "appraisaltemplate_view",
        text: "Appraisal Template",
        link: "/management/appraisal-template",
      },
      {
        icon: "files",
        privilege: "appraisaltemplate_view",
        text: "Documents",
        link: "/management/documents",
      },
      {
        icon: "package",
        privilege: "asset_view",
        text: "Assets",
        link: "/management/assets",
      }
    ]
  },
  {
    icon: "grid-add-c",
    privilege: "employee_request_view",
    text: "Recruitment",
    link: "/recruitment/talent-acquisition",
    groupMenu: "recruitment",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "user-add",
        privilege: "employee_request_view",
        text: "Talent Acquisition",
        link: "/recruitment/talent-acquisition",
      },
      {
        icon: "user-check",
        privilege: "candidate_detail",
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
        icon: "users",
        privilege: "employee_view",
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
        icon: "list-thumb",
        privilege: "appraisal_view",
        text: "Appraisal",
        link: "/hr/appraisal",
      }
    ]
  },
  {
    icon: "wallet",
    text: "Payroll",
    link: "/payroll/pra-invoice",
    privilege: "prainvoice_view",
    groupMenu: "payroll",
    dashboard: true,
    sidebar: true,
    active: false,
    subMenu: [
      {
        icon: "report-profit",
        text: "Pra-Invoice",
        link: "/payroll/pra-invoice",
        privilege: "prainvoice_view",
      },
      {
        icon: "reports-alt",
        text: "Invoice",
        link: "/payroll/invoice",
        privilege: "invoice_view",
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
export default clientMenu;
