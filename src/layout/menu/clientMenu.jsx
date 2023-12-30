const clientMenu = [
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
        }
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
      link: "/payroll/commission-benefit",
      groupMenu: "payroll",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "coins",
          text: "Commission & Benefit",
          link: "/payroll/commission-benefit",
        },
        {
          icon: "report-profit",
          text: "Pra-Invoice",
          link: "/payroll/pra-invoice",
        },
        {
          icon: "reports-alt",
          text: "Invoice",
          link: "/payroll/invoice",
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
  export default clientMenu;
  