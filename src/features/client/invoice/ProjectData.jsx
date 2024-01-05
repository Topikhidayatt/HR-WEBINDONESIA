import { setDeadline } from "../../../utils/Utils";

export const projectData = [
  {
    id: 1,
    avatarClass: "purple",
    month: "JAN",
    start: "01 Dec 2023",
    end: "31 Dec 2023",
    employee: "123 Employee",
    checked: false,
    deadline: setDeadline(20), // Format ** mm/dd/yyyy
  },
  {
    id: 1,
    avatarClass: "danger",
    month: "FEB",
    start: "01 Jan 2023",
    end: "31 Jan 2023",
    employee: "123 Employee",
    checked: false,
    deadline: setDeadline(2), // Format ** mm/dd/yyyy
  },
  {
    id: 1,
    avatarClass: "warning",
    month: "MAR",
    start: "01 Feb 2023",
    end: "28 Feb 2023",
    employee: "123 Employee",
    checked: false,
    deadline: setDeadline(30), // Format ** mm/dd/yyyy
  },
  {
    id: 1,
    avatarClass: "orange",
    month: "APR",
    start: "01 Mar 2023",
    end: "31 Mar 2023",
    employee: "123 Employee",
    checked: false,
    deadline: setDeadline(60), // Format ** mm/dd/yyyy
  },
  
];

export const teamList = [
  { value: "Abu Bin", label: "Abu Bin", theme: "purple" },
  { value: "Newman John", label: "Newman John", theme: "primary" },
  { value: "Milagros Betts", label: "Milagros Betts", theme: "purple" },
  { value: "Joshua Wilson", label: "Joshua Wilson", theme: "pink" },
  { value: "Ryu Duke", label: "Ryu Duke", theme: "orange" },
  { value: "Aliah Pitts", label: "Aliah Pitts", theme: "blue" },
];
