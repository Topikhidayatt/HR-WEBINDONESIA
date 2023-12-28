const menu = [
  // {
  //   heading: "Dashboards",
  // },
  {
    icon: "speed",
    text: "Dashboard / Reports",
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
        text: "Agent Performance",
        link: "/dashboard/agent",
      },
      {
        icon: "chat",
        text: "Messages",
        link: "/dashboard/messages",
      },
      {
        icon: "vol",
        text: "Broadcast",
        link: "/dashboard/broadcast",
      },
      {
        icon: "contact",
        text: "Contact",
        link: "/dashboard/contact",
      },
      {
        icon: "inbox",
        text: "Leads",
        link: "/dashboard/leads",
      },
      {
        icon: "user-c",
        text: "Customer",
        link: "/dashboard/customer",
      },
    ]
  },
  {
    icon: "chat",
    text: "Messages",
    link: "/messages",
    theme: "bg-orange-dim",
    omnichannel: true,
  },
  {
    icon: "vol",
    text: "Broadcast",
    title: "Campaign",
    link: "/broadcast",
    theme: "bg-orange-dim",
    omnichannel: true,
    sidebar: true,
    subMenu: [
      {
        icon: "vol",
        text: "Campaign",
        link: "/broadcast",
      },
      {
        icon: "layout-alt",
        text: "Template",
        link: "/broadcast/template",
      },
    ]
  },
  {
    icon: "contact",
    text: "Contacts",
    link: "/contacts",
    theme: "bg-orange-dim",
    crm: true,
    divider: true,
  },
  {
    icon: "inbox",
    text: "Leads",
    link: "/leads",
    theme: "bg-orange-dim",
    crm: true,
  },
  {
    icon: "user-c",
    text: "Customers",
    link: "/customers",
    theme: "bg-orange-dim",
    crm: true,
  },
  {
    icon: "check-round-cut",
    text: "Task",
    link: "/task",
    theme: "bg-orange-dim",
    crm: true,
  },
  {
    icon: "bag",
    text: "Products & Services",
    link: "/products-services",
    theme: "bg-purple-dim",
    crm: true,
  },
  {
    icon: "view-panel-sq",
    text: "Forms",
    link: "/forms",
    theme: "bg-orange-dim",
    setting: true,
    crm: true,
  },
  // {
  //   icon: "layers",
  //   text: "Extensions",
  //   link: "/app-chat",
  //   theme: "bg-orange-dim",
  //   setting: true,
  //   subMenu: [
      
  //   ]
  // },
  {
    icon: "list-thumb",
    text: "Properties",
    link: "/properties",
    theme: "bg-orange-dim",
    sidebar: true,
    setting: true,
    divider: true,
    subMenu: [
      {
        icon: "col-3s",
        text: "Pipeline",
        link: "/properties/pipeline",
      },
      {
        icon: "clipboad-check",
        text: "Lead Source",
        link: "/properties/lead-source",
      },
      {
        icon: "bag",
        text: "Products & Services",
        link: "/properties/products-services",
      },
    ]
  },
  {
    icon: "setting",
    text: "Settings",
    link: "/settings",
    theme: "bg-primary-dim",
    sidebar: true,
    setting: true,
    subMenu: [
      {
        icon: "user",
        text: "User Management",
        link: "/settings/user",
      },
      {
        icon: "users",
        text: "Agent Management",
        link: "/settings/agent",
      },
      {
        icon: "chat",
        text: "Messages",
        link: "/settings/messages",
      },
      {
        icon: "inbox",
        text: "Leads",
        link: "/settings/leads",
      },
      {
        icon: "bag",
        text: "Products & Services",
        link: "/settings/products-services",
      },
      {
        icon: "comments",
        text: "Channel Integration",
        link: "/settings/channel",
      },
      {
        icon: "setting",
        text: "API Token",
        link: "/settings/api",
      },
    ]
  },
  // {
  //   icon: "speed",
  //   text: "Sales Dashboard",
  //   link: "/sales",
  //   dashboard: true,
  // },
  // {
  //   icon: "bitcoin-cash",
  //   text: "Crypto Dashboard",
  //   link: "/crypto",
  //   dashboard: true,
  // },
  // {
  //   icon: "coins",
  //   text: "Invest Dashboard",
  //   link: "/invest",
  //   dashboard: true,
  // },
  // {
  //   heading: "Pre-built Pages",
  // },
  // {
  //   icon: "tile-thumb",
  //   text: "Projects",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Project Cards",
  //       link: "/project-card",
  //     },
  //     {
  //       text: "Project List",
  //       link: "/project-list",
  //     },
  //   ],
  // },
  // {
  //   icon: "users",
  //   text: "User Manage",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "User List - Regular",
  //       link: "/user-list-regular",
  //     },
  //     {
  //       text: "User List - Compact",
  //       link: "/user-list-compact",
  //     },
  //     {
  //       text: "User Details - Regular",
  //       link: "/user-details-regular/1",
  //     },
  //     {
  //       text: "User Profile - Regular",
  //       link: "/user-profile-regular",
  //     },
  //     {
  //       text: "User Contact - Card",
  //       link: "/user-contact-card",
  //     },
  //   ],
  // },
  // {
  //   icon: "file-docs",
  //   text: "AML / KYCs",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "KYC List - Regular",
  //       link: "/kyc-list-regular",
  //     },
  //     {
  //       text: "KYC Details - Regular",
  //       link: "/kyc-details-regular/UD01544",
  //     },
  //   ],
  // },
  // {
  //   icon: "tranx",
  //   text: "Transaction",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Trans List - Basic",
  //       link: "/transaction-basic",
  //     },
  //     {
  //       text: "Trans List - Crypto",
  //       link: "/transaction-crypto",
  //     },
  //   ],
  // },
  // {
  //   icon: "grid-alt",
  //   text: "Applications",
  //   active: false,
  //   subMenu: [
  //     {
  //       icon: "layers",
  //       text: "Properties",
  //       link: "/app-chat",
  //       theme: "bg-orange-dim",
  //     },
  //     {
  //       icon: "setting",
  //       text: "Settings",
  //       link: "/app-inbox",
  //       theme: "bg-primary-dim",
  //     },
  //     {
  //       text: "Calendar",
  //       link: "/app-calender",
  //       icon: "calendar",
  //       theme: "bg-success-dim",
  //     },
  //     {
  //       text: "Kanban",
  //       link: "/app-kanban",
  //       icon: "template",
  //       theme: "bg-info-dim",
  //     },
  //     {
  //       text: "File Manager",
  //       link: "/app-file-manager",
  //       icon: "folder",
  //       theme: "bg-orange-dim",
  //     },
  //   ],
  // },
  // {
  //   icon: "card-view",
  //   text: "Products",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Product List",
  //       link: "/product-list",
  //     },
  //     {
  //       text: "Product Card",
  //       link: "/product-card",
  //     },
  //     {
  //       text: "Product Details",
  //       link: "/product-details/0",
  //     },
  //   ],
  // },
  // {
  //   icon: "file-docs",
  //   text: "Invoice",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Invoice List",
  //       link: "/invoice-list",
  //     },
  //     {
  //       text: "Invoice Details",
  //       link: "/invoice-details/1",
  //     },
  //   ],
  // },
  // {
  //   icon: "view-col",
  //   text: "Pricing Table",
  //   link: "/pricing-table",
  // },
  // {
  //   icon: "img",
  //   text: "Image Gallery",
  //   link: "/image-gallery",
  // },
  // {
  //   heading: "Misc Pages",
  // },
  // {
  //   icon: "signin",
  //   text: "Auth Pages",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Login / Signin",
  //       link: "/auth-login",
  //       newTab: true,
  //     },
  //     {
  //       text: "Register / Signup",
  //       link: "/auth-register",
  //       newTab: true,
  //     },
  //     {
  //       text: "Forgot Password",
  //       link: "/auth-reset",
  //       newTab: true,
  //     },
  //     {
  //       text: "Success / Confirm",
  //       link: "/auth-success",
  //       newTab: true,
  //     },
  //   ],
  // },
  // {
  //   icon: "files",
  //   text: "Error Pages",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "404 Classic",
  //       link: "/errors/404-classic",
  //       newTab: true,
  //     },
  //     {
  //       text: "504 Classic",
  //       link: "/errors/504-classic",
  //       newTab: true,
  //     },
  //     {
  //       text: "404 Modern",
  //       link: "/errors/404-modern",
  //       newTab: true,
  //     },
  //     {
  //       text: "504 Modern",
  //       link: "/errors/504-modern",
  //       newTab: true,
  //     },
  //   ],
  // },
  // {
  //   icon: "files",
  //   text: "Other Pages",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Blank / Startup",
  //       link: "/_blank",
  //     },
  //     {
  //       text: "Faqs / Help",
  //       link: "/pages/faq",
  //     },
  //     {
  //       text: "Terms / Policy",
  //       link: "/pages/terms-policy",
  //     },
  //     {
  //       text: "Regular Page - v1",
  //       link: "/pages/regular-v1",
  //     },
  //     {
  //       text: "Regular Page - v2",
  //       link: "/pages/regular-v2",
  //     },
  //   ],
  // },
  // {
  //   heading: "Components",
  // },
  // {
  //   icon: "layers",
  //   text: "Ui Elements",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Alerts",
  //       link: "/components/alerts",
  //     },
  //     {
  //       text: "Accordions",
  //       link: "/components/accordions",
  //     },
  //     {
  //       text: "Avatar",
  //       link: "/components/avatar",
  //     },
  //     {
  //       text: "Badges",
  //       link: "/components/badges",
  //     },
  //     {
  //       text: "Buttons",
  //       link: "/components/buttons",
  //     },
  //     {
  //       text: "Button Group",
  //       link: "/components/button-group",
  //     },
  //     {
  //       text: "Breadcrumbs",
  //       link: "/components/breadcrumbs",
  //     },
  //     {
  //       text: "Cards",
  //       link: "/components/cards",
  //     },
  //     {
  //       text: "Carousel",
  //       link: "/components/carousel",
  //     },
  //     {
  //       text: "Dropdowns",
  //       link: "/components/dropdowns",
  //     },
  //     {
  //       text: "Modals",
  //       link: "/components/modals",
  //     },
  //     {
  //       text: "Pagination",
  //       link: "/components/pagination",
  //     },
  //     {
  //       text: "Popovers",
  //       link: "/components/popovers",
  //     },
  //     {
  //       text: "Progress",
  //       link: "/components/progress",
  //     },
  //     {
  //       text: "Spinner",
  //       link: "/components/spinner",
  //     },
  //     {
  //       text: "Tabs",
  //       link: "/components/tabs",
  //     },
  //     {
  //       text: "Toast",
  //       link: "/components/toast",
  //     },
  //     {
  //       text: "Typography",
  //       link: "/components/typography",
  //     },
  //     {
  //       text: "Tooltips",
  //       link: "/components/tooltips",
  //     },
  //     {
  //       text: "Utilities",
  //       active: false,
  //       subMenu: [
  //         {
  //           text: "Borders",
  //           link: "/components/util-border",
  //         },
  //         {
  //           text: "Colors",
  //           link: "/components/util-colors",
  //         },
  //         {
  //           text: "Display",
  //           link: "/components/util-display",
  //         },
  //         {
  //           text: "Embeded",
  //           link: "/components/util-embeded",
  //         },
  //         {
  //           text: "Flex",
  //           link: "/components/util-flex",
  //         },
  //         {
  //           text: "Text",
  //           link: "/components/util-text",
  //         },
  //         {
  //           text: "Sizing",
  //           link: "/components/util-sizing",
  //         },
  //         {
  //           text: "Spacing",
  //           link: "/components/util-spacing",
  //         },
  //         {
  //           text: "Others",
  //           link: "/components/util-others",
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   icon: "dot-box",
  //   text: "Crafted Icons",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "SVG Icon-Exclusive",
  //       link: "/svg-icons",
  //     },
  //     {
  //       text: "Nioicon - HandCrafted",
  //       link: "/nioicon",
  //     },
  //   ],
  // },
  // {
  //   icon: "table-view",
  //   text: "Tables",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Basic Tables",
  //       link: "/table-basic",
  //     },
  //     {
  //       text: "Special Tables",
  //       link: "/table-special",
  //     },
  //     {
  //       text: "DataTables",
  //       link: "/table-datatable",
  //     },
  //   ],
  // },
  // {
  //   icon: "card-view",
  //   text: "Forms",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Form Elements",
  //       link: "/components/form-elements",
  //     },
  //     {
  //       text: "Checkbox Radio",
  //       link: "/components/checkbox-radio",
  //     },
  //     {
  //       text: "Advanced Controls",
  //       link: "/components/advanced-control",
  //     },
  //     {
  //       text: "Input Group",
  //       link: "/components/input-group",
  //     },
  //     {
  //       text: "Form Upload",
  //       link: "/components/form-upload",
  //     },
  //     {
  //       text: "Form Layouts",
  //       link: "/components/form-layouts",
  //     },
  //     {
  //       text: "Form Validation",
  //       link: "/components/form-validation",
  //     },
  //     {
  //       text: "Date Time Picker",
  //       link: "/components/datetime-picker",
  //     },
  //     {
  //       text: "Number Spinner",
  //       link: "/components/number-spinner",
  //     },
  //     {
  //       text: "noUiSlider",
  //       link: "/components/nouislider",
  //     },
  //     {
  //       text: "Wizard Basic",
  //       link: "/components/wizard-basic",
  //     },
  //     {
  //       text: "Rich Editor",
  //       active: false,
  //       subMenu: [
  //         {
  //           text: "Quill",
  //           link: "/components/quill",
  //         },
  //         {
  //           text: "Tinymce",
  //           link: "/components/tinymce",
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   icon: "pie",
  //   text: "Charts",
  //   active: false,
  //   subMenu: [
  //     {
  //       text: "Chart Js",
  //       link: "/charts/chartjs",
  //     },
  //     {
  //       text: "Knobs",
  //       link: "/charts/knobs",
  //     },
  //   ],
  // },
  // {
  //   icon: "puzzle",
  //   text: "Widgets",
  //   subMenu: [
  //     {
  //       text: "Card Widgets",
  //       link: "/components/widgets/cards",
  //     },
  //     {
  //       text: "Chart Widgets",
  //       link: "/components/widgets/charts",
  //     },
  //     {
  //       text: "Rating Widgets",
  //       link: "/components/widgets/rating",
  //     },
  //   ],
  // },
  // {
  //   icon: "block-over",
  //   text: "Miscellaneous",
  //   subMenu: [
  //     {
  //       text: "Slick Sliders",
  //       link: "/components/misc/slick-slider",
  //     },
  //     {
  //       text: "JsTree",
  //       link: "/components/misc/jsTree",
  //     },
  //     {
  //       text: "React Toastify",
  //       link: "/components/misc/toastify",
  //     },
  //     {
  //       text: "Sweet Alert",
  //       link: "/components/misc/sweet-alert",
  //     },
  //     {
  //       text: "React DualListBox",
  //       link: "/components/misc/dual-list",
  //     },
  //     {
  //       text: "React Beautiful Dnd",
  //       link: "/components/misc/beautiful-dnd",
  //     },
  //     {
  //       text: "Google Map",
  //       link: "/components/misc/map",
  //     },
  //   ],
  // },
  // {
  //   icon: "text-rich",
  //   text: "Email Template",
  //   link: "/email-template",
  //   active: "false",
  // },
];
export default menu;
