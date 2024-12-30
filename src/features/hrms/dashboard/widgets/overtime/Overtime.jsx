import { CardTitle, Badge } from "reactstrap";
import { Icon, UserAvatar, DataTableBody, DataTableHead, DataTableItem, DataTableRow } from "../../../../../components/Component";
import { Link } from "react-router-dom";
import { findUpper } from "../../../../../utils/utils";
import moment from "moment";

const Overtime = ({ data }) => {

  return (
    <>
      <div className="card-inner pb-1">
        <div className="mb-2">
          <div className="card-title-group">
            <CardTitle>
              <h6 className="title">
                <span>Recent Overtime</span>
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
            <span>Overtime Time</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Status</span>
          </DataTableRow>
        </DataTableHead>
        {data.map((item, idx) => {
          return (
            <DataTableItem key={idx}>
              <DataTableRow size="sm">
                <div className="user-card">
                  <UserAvatar className="sq sm" theme={'primary'} text={findUpper(item.employee_name)} image={item.employee_image} />
                  <div className="user-name">
                    <span className="tb-lead">{item.employee_name}</span>
                    <span className="tb-sub text-gray fw-normal">{item.employee_nip}</span>
                  </div>
                </div>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-lead">{moment(item.overtime_request_start, 'HH:mm:ss').format('HH:mm')} - {moment(item.overtime_request_end, 'HH:mm:ss').format('HH:mm')}</span>
                <span className="tb-sub">{moment(item.overtime_request_date, 'Y-MM-DD').format('DD MMM Y')}</span>
              </DataTableRow>
              <DataTableRow size="md">
                {item.overtime_request_status == 0 && <Badge color="primary">New Request</Badge>}
                {item.overtime_request_status == 1 && <Badge color="info">Checked</Badge>}
                {item.overtime_request_status == 2 && <Badge color="success">Approved</Badge>}
              </DataTableRow>
            </DataTableItem>
          );
        })}
      </DataTableBody>
    </>
  );
};
export default Overtime;
