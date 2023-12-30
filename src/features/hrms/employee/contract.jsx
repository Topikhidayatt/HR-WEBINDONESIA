import React, { useState, useEffect } from "react";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/Utils";
import { userData, filterRole, filterStatus } from "../../../store/UserData";
import {
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
  DropdownItem,
} from "reactstrap";
import {
  Block,
  BlockBetween,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Icon,
  Row,
  Col,
  UserAvatar,
  PaginationComponent,
  DataTable,
  DataTableBody,
  DataTableHead,
  DataTableRow,
  DataTableItem,
  Button,
  RSelect,
  TooltipComponent,
} from "../../../components/Component";
import { Link } from "react-router-dom";
// import AddModal from "./AddModal";
import { bulkActionOptions } from "../../../utils/Utils";
import { useSelector, useDispatch } from "react-redux";
import { selectEmployee, setEmployee } from "../../../store/reducers/employee";
import DataList from "../../data-list";

const EmployeeContract = () => {
  return(
    <React.Fragment>
      <DataList/>
    </React.Fragment>
  );
};
export default EmployeeContract;
