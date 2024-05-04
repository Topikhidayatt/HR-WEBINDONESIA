import { Badge, CardTitle } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, UserAvatar } from "../../../../../components/Component";
import { findUpper, formatNumber } from "../../../../../utils/Utils";
import moment from "moment";

const Payslip = ({ data }) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="card-inner pb-1">
        <div className="mb-2">
          <div className="card-title-group">
            <CardTitle>
              <h6 className="title">
                <span>Recent Payslip</span>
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
            <span>Total Employee</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Status</span>
          </DataTableRow>
        </DataTableHead>
        {data.map((item) => {
          return (
            <DataTableItem key={item.salary_company_id}>
              <DataTableRow size="sm">
                <Link onClick={(e) => {
                  e.preventDefault();
                  navigate('/payroll/payslip/summary', { state: { id: item.salary_company_id } });
                }}>
                  <div className="user-card">
                    <UserAvatar
                      className="sq"
                      theme="transparent"
                      text={findUpper(item.company_name)}
                      image={item.company_image} />
                    <div className="user-name">
                      <span className="tb-lead">{item.company_name}</span>
                    </div>
                  </div>
                </Link>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">{moment(`${item.salary_company_month}-${item.salary_company_year}`, 'MM-YYYY').format('MMMM YYYY')}</span>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">{formatNumber(item.salary_company_total_employee)}</span>
              </DataTableRow>
              <DataTableRow size="md">
                {item.salary_company_published ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
              </DataTableRow>
            </DataTableItem>
          );
        })}
      </DataTableBody>
    </>
  );
};
export default Payslip;
