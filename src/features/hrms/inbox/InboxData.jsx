import User from  "../../../images/avatar/a-sm.jpg";
import User1 from "../../../images/avatar/b-sm.jpg";
import User2 from "../../../images/avatar/c-sm.jpg";
import User3 from "../../../images/avatar/d-sm.jpg";

export const draftList = [
  {
    id: 1,
    meta: {
      time: "05:45 PM",
      subject: "Decline a job offer",
      message: "I have been facing trouble since yesterday to open my account",
      tags: ["Business"],
      checked: false,
    },
  },
  {
    id: 2,
    meta: {
      time: "07:45 PM",
      subject: "Grateful Reply",
      message: "Thank you for taking our time to mailing your issue, we will go though the problem",
      tags: ["Management"],
      checked: false,
    },
  },
  {
    id: 3,
    meta: {
      time: "10:10 PM",
      subject: "Approach a customer",
      message: "Is it possible to talk for a few minutes",
      tags: [""],
      checked: false,
    },
  },
  {
    id: 4,
    meta: {
      time: "01:32 AM",
      subject: "Decline a job offer",
      message: "I would like to decline an offer made",
      tags: ["Mail"],
      checked: false,
    },
  },
];

export const navData = [
  {
    name: "Announcement",
    component: "InboxMessages",
    icon: "inbox",
    unread: 12,
    badge: {
      text: function () {
        let defaultData = inboxList.filter((item) => item.message.meta.inbox === true);
        return defaultData.length;
      },
      theme: "primary",
    },
  },
]

export const navNotif = [
  {
    privilege: "notification_overtime",
    name: "Overtime ",
    component: "InboxOvertime",
    icon: "clock",
    unread: 4,
    badge: {
      text: function () {
        let defaultData = inboxList.filter((item) => item.message.meta.draft === true);
        return defaultData.length;
      },
      theme: "light",
    },
  },
  {
    privilege: "notification_leave",
    name: "Leave ",
    component: "InboxLeave",
    icon: "arrow-right-round",
  },
  {
    privilege: "notification_permit",
    name: "Permit ",
    component: "InboxPermit",
    icon: "plus-c",
  },
  {
    privilege: "notification_employee_requisition",
    name: "Employee Requisition",
    component: "InboxRequisition",
    icon: "user-add",
  },
  {
    privilege: "notification_reimbursement",
    icon: "report-profit",
    component: "InboxReimbursement",
    name: "Reimbursement",
  },
  {
    privilege: "notification_loan",
    icon: "coins",
    name: "Loan",
    component: "InboxLoan",
  },
]
export const navRequest = [
  {
    privilege: "notification_employee_new",
    name: "Employee Create",
    component: "InboxEmployeeNew",
    icon: "user-add",
  },
  {
    privilege: "notification_edit_profile",
    name: "Employee Change Information",
    component: "InboxEditProfile",
    icon: "account-setting",
  },
  {
    privilege: "notification_employee_update",
    name: "Employee Update",
    component: "InboxEmployeeUpdate",
    icon: "users",
  },
  {
    privilege: "notification_deactivate",
    name: "Employee Deactivate",
    component: "InboxDeactivate",
    icon: "user-remove",
    badge: {
      text: function () {
        let defaultData = inboxList.filter((item) => item.message.meta.trash === true);
        return defaultData.length;
      },
      theme: "danger badge-dim",
    },
  },
  {
    privilege: "notification_reactivate",
    name: "Employee Reactivate",
    component: "InboxReactivate",
    icon: "user-check",
    badge: {
      text: function () {
        let defaultData = inboxList.filter((item) => item.message.meta.trash === true);
        return defaultData.length;
      },
      theme: "danger badge-dim",
    },
  },
];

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
