import React, { useEffect, useState } from "react";
import { transactionData } from "./EmployeeData";
import { CardTitle, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Badge } from "reactstrap";
import {Icon, UserAvatar, DataTableBody, DataTableHead, DataTableItem, DataTableRow} from "../../../../../components/Component";
import { Link } from "react-router-dom";

const PraInvoice = () => {
  const [data, setData] = useState(transactionData);
  const [trans, setTrans] = useState("");
  useEffect(() => {
    let filteredData;
    if (trans === "Due") {
      filteredData = transactionData.filter((item) => item.status === "Due");
    } else if (trans === "Paid") {
      filteredData = transactionData.filter((item) => item.status === "Paid");
    } else {
      filteredData = transactionData;
    }
    setData(filteredData);
  }, [trans]);

  const DropdownTrans = () => {
    return (
      <UncontrolledDropdown>
        <DropdownToggle tag="a" className="text-soft dropdown-toggle btn btn-icon btn-trigger">
          <Icon name="more-h"></Icon>
        </DropdownToggle>
        <DropdownMenu end>
          <ul className="link-list-plain">
            <li>
              <DropdownItem
                tag="a"
                href="#view"
                onClick={(ev) => {
                  ev.preventDefault();
                }}
              >
                View
              </DropdownItem>
            </li>
            <li>
              <DropdownItem
                tag="a"
                href="#invoice"
                onClick={(ev) => {
                  ev.preventDefault();
                }}
              >
                Invoice
              </DropdownItem>
            </li>
            <li>
              <DropdownItem
                tag="a"
                href="#print"
                onClick={(ev) => {
                  ev.preventDefault();
                }}
              >
                Print
              </DropdownItem>
            </li>
          </ul>
        </DropdownMenu>
      </UncontrolledDropdown>
    );
  };
  return (
    <React.Fragment>
      <div className="card-inner pb-1">
        <div className="mb-2">
          <div className="card-title-group">
            <CardTitle>
              <h6 className="title">
                <span>Recent Pra-Invoice</span>
              </h6>
            </CardTitle>          
          </div>
        </div>
      </div>
      <DataTableBody compact className="border-top">
        <DataTableHead>
          <DataTableRow size="sm">
            <span>Name</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Period</span>
          </DataTableRow>
          <DataTableRow>
            <span>Created At</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Created By</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Status</span>
          </DataTableRow>
        </DataTableHead>
        {data.map((item, idx) => {
          return (
            <DataTableItem key={idx}>
              <DataTableRow size="sm">
                <Link onClick={(e) => console.log(item)}>
                <div className="user-card">
                  <UserAvatar size="xs" className="size xs" theme={item.theme} text={item.initial} image={item.img}></UserAvatar>
                  <div className="user-name">
                    <span className="tb-lead">PT UG Mandiri</span>
                    <span className="tb-sub text-gray fw-normal">#123</span>
                  </div>
                </div>
                </Link>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">Mar 2024</span>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">21 Mar 2024</span>
              </DataTableRow>
              <DataTableRow size="lg">
                <span className="tb-sub">Alma</span>
              </DataTableRow>
              <DataTableRow size="md">
                <Badge
                  className="badge-dot badge-dot-xs"
                  color={
                    item.status === "Paid" ? "success" : item.status === "Due" ? "warning" : "danger"
                  }
                >
                  {item.status}
                </Badge>
              </DataTableRow>
            </DataTableItem>
          );
        })}
      </DataTableBody>
    </React.Fragment>
  );
};
export default PraInvoice;
