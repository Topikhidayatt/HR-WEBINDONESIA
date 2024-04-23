import React, { useState } from "react";
import { UncontrolledDropdown, CardTitle, DropdownMenu, DropdownItem, DropdownToggle } from "reactstrap";
import {Icon, Progress} from "../../../../../components/Component";
import { investData } from "./InvestData";

const TopPayroll = () => {
  const [coinOrder, setOrder] = useState("");
  const [data, setData] = useState(investData);
  return (
    <React.Fragment>
      <div className="card-title-group align-start mb-2">
        <CardTitle className="card-title">
          <h6 className="title">Top 10 Company</h6>
          <p>
            Detail top 10 company total invoice.
          </p>
        </CardTitle>
        <div className="card-tools mt-n1 me-n1">
          
        </div>
      </div>
      <div className="progress-list gy-3">
        {data.map((item, idx) => {
          return (
            <div className="progress-wrap" key={idx}>
              <div className="progress-text">
                <div className="progress-label">{item.pack}</div>
                <div className="progress-amount">Rp. {item.amount}</div>
              </div>
              <Progress color={item.color} className="progress-md" value={item.percent} />
            </div>
          );
        })}
      </div>
    </React.Fragment>
  );
};
export default TopPayroll;
