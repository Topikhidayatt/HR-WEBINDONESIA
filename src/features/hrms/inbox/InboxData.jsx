import User from "../../../images/avatar/a-sm.jpg";
import User1 from "../../../images/avatar/b-sm.jpg";
import User2 from "../../../images/avatar/c-sm.jpg";
import User3 from "../../../images/avatar/d-sm.jpg";

export const navNotifications = [
  {
    permission: "survey_view",
    name: "Survey",
    component: "survey",
    icon: "list-thumb",
  },
  {
    permission: "talent_acquisition_view",
    name: "Talent Acquisition",
    component: "talent-acquisition",
    icon: "user-add",
  },
  {
    permission: "document_view",
    name: "Document",
    component: "document",
    icon: "files",
  },
  {
    permission: "loan_view",
    name: "Loan",
    component: "loan",
    icon: "coins",
  },
  {
    permission: "reimburse_view",
    name: "Reimburse",
    component: "reimburse",
    icon: "report-profit",
  },
  {
    permission: "recapitulation_view",
    name: "Recapitulation",
    component: "recapitulation",
    icon: "wallet",
  },
  {
    permission: "pra_invoice_view",
    name: "Pra-Invoice",
    component: "prainvoice",
    icon: "notes-alt",
  },
  {
    permission: "invoice_view",
    name: "Invoice",
    component: "invoice",
    icon: "reports-alt",
  },
  {
    permission: "payslip_view",
    name: "Payslip",
    component: "payslip",
    icon: "report-profit",
  },
]

export const contacts = [
  {
    id: 1,
    name: "Abu Bin Ishtiyak",
    img: User,
    theme: "primary",
    designation: "CEO of Softnio",
    mail: "info@softnio.com",
  },
  {
    id: 2,
    name: "Dora Schmidt",
    img: User1,
    theme: "primary",
    designation: "VP Product Imagelab",
    mail: "dora@softnio.com",
  },
  {
    id: 3,
    name: "Jessica Fowler",
    img: User2,
    theme: "primary",
    designation: "Developer at Softnio",
    mail: "jess@softnio.com",
  },
  {
    id: 4,
    name: "Eula Flowers",
    img: User3,
    theme: "primary",
    designation: "Co-Founder of Vitzo",
    mail: "flowers@vitzo.com",
  },
  {
    id: 5,
    name: "Ricardo Salazar",
    img: User1,
    theme: "primary",
    designation: "",
    mail: "salazar@softnio.com",
  },
  {
    id: 6,
    name: "Larry Hughes",
    theme: "primary",
    designation: "",
    mail: "larry@softnio.com",
  },
  {
    id: 7,
    name: "Laura Mathews",
    theme: "primary",
    img: User3,
    designation: "",
    mail: "mathews@softnio.com",
  },
  {
    id: 8,
    name: "Mildred Delgado",
    theme: "blue",
    img: User2,
    designation: "",
    mail: "mildred@softnio.com",
  },
];
