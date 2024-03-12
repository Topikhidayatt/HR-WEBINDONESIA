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
        text: "General",
        link: "/dashboard",
      },
      {
        icon: "users",
        privilege: "dashboard_view",
        text: "Employee",
        link: "/dashboard/employee",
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
        privilege: "employee_request_view",
        text: "Request Employee",
        link: "/recruitment/request-employee",
      },
      {
        icon: "user-check",
        privilege: "candidate_detail",
        text: "Candidate",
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
      }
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
