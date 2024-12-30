import { CardTitle, Progress } from "reactstrap";

import { formatNumber } from "../../../../../utils/utils";
import moment from "moment";

const TopPayroll = ({ data }) => {

  return (
    <>
      <div className="card-title-group align-start mb-2">
        <CardTitle className="card-title">
          <h6 className="title">Top 5 Company {moment().year()}</h6>
          <p>
            Detail Top 5 Company by Total Invoice.
          </p>
        </CardTitle>
        <div className="card-tools mt-n1 me-n1">
        </div>
      </div>
      <div className="progress-list gy-4">
        {data?.lists?.map((item, idx) => {
          return (
            <div className="progress-wrap" key={idx}>
              <div className="progress-text">
                <div className="progress-label">{item.company_name}</div>
                <div className="progress-amount">Rp. {formatNumber(item.invoice_total ?? '0')}</div>
              </div>
              <Progress color={item.color} className="progress-md" value={Math.ceil((item.invoice_total / parseInt(data.indicator)) * 100)} />
            </div>
          );
        })}
      </div>
    </>
  );
};
export default TopPayroll;
