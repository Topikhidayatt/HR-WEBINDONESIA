import React, { useState } from "react";
import { Progress, CardTitle } from "reactstrap";
// import {Icon} from "../../../../../components/Component";
import { investData } from "./InvestData";

const TopPayroll = () => {
  const [coinOrder, setOrder] = useState("");
  const [data, setData] = useState(investData);
  return (
    <React.Fragment>
      <div className="card-title-group align-start mb-2">
        <CardTitle className="card-title">
          <h6 className="title">Top 5 Company</h6>
          <p>
            Detail Top 5 Company by Total Invoice.
          </p>
        </CardTitle>
        <div className="card-tools mt-n1 me-n1">
          
        </div>
      </div>
      <div className="progress-list gy-4">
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
