const clientMenu = [
    {
      icon: "home",
      text: "Dashboard",
      link: "/dashboard",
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
      link: "/messages",
      theme: "bg-orange-dim",
    },
    {
      icon: "user-add",
      text: "Recruitment",
      link: "/dashboard",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "user-add",
          text: "Request Employee",
          link: "/dashboard",
        },
        {
          icon: "user-check",
          text: "Candidate",
          link: "/dashboard/agent",
        }
      ]
    },
    {
      icon: "users",
      text: "Human Resources",
      link: "/messages",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "users",
          text: "Employee",
          link: "/dashboard/agent",
        },
        {
          icon: "files",
          text: "Documents",
          link: "/dashboard/customer",
        },
        {
          icon: "list-thumb",
          text: "Appraisal",
          link: "/dashboard/customer",
        },
        {
          icon: "package",
          text: "Assets",
          link: "/dashboard/customer",
        }
      ]
    },
    {
      icon: "layers",
      text: "Grading",
      link: "/messages",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "star",
          text: "Promotion",
          link: "/dashboard",
        },
        {
          icon: "repeat",
          text: "Rotation / Mutation",
          link: "/dashboard/agent",
        },
        {
          icon: "arrow-down-round",
          text: "Demotion",
          link: "/dashboard/agent",
        }
      ]
    },
    {
      icon: "wallet",
      text: "Payroll",
      link: "/messages",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "coins",
          text: "Commission & Benefit",
          link: "/dashboard",
        },
        {
          icon: "report-profit",
          text: "Pra-Invoice",
          link: "/dashboard/agent",
        },
        {
          icon: "reports-alt",
          text: "Invoice",
          link: "/dashboard/agent",
        }
      ]
    },
    {
      icon: "growth",
      text: "Reports",
      link: "/messages",
      dashboard: true,
      sidebar: true,
      active: false,
      subMenu: [
        {
          icon: "user-add",
          text: "Recruitment",
          link: "/dashboard",
        },
        {
          icon: "users",
          text: "Employee",
          link: "/dashboard/agent",
        },
        {
          icon: "wallet",
          text: "Payroll",
          link: "/dashboard/agent",
        }
      ]
    }
  ];
  export default clientMenu;
  