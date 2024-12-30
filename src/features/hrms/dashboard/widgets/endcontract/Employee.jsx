import moment from "moment";
import { CardTitle } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

import { findUpper } from "../../../../../utils/utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, UserAvatar } from "../../../../../components/Component";

const NewEmployee = ({ data }) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="card-inner pb-1">
        <div className="mb-2">
          <div className="card-title-group">
            <CardTitle>
              <h6 className="title">
                <span>Employee End-Contract</span>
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
          <DataTableRow size="md">
            <span>NIP</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Position</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>Join Date</span>
          </DataTableRow>
          <DataTableRow size="lg">
            <span>End Date</span>
          </DataTableRow>
        </DataTableHead>
        {data.map((item, idx) => {
          return (
            <DataTableItem key={idx}>
              <DataTableRow size="sm">
                <Link onClick={(e) => {
                  e.preventDefault();
                  navigate('/hr/employee/nonactiveview', { state: { id: item.employee_id } });
                }}>
                  <div className="user-card">
                    <UserAvatar size="xs" className="sq sm" text={findUpper(item.employee_name)} image={item.employee_image} />
                    <div className="user-name">
                      <span className="tb-lead">{item.employee_name}</span>
                      <span className="tb-sub text-gray fw-normal">{item.employee_gender}</span>
                    </div>
                  </div>
                </Link>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">{item.employee_nip}</span>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub">{item.position_name}</span>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub no-wrap">{moment(item.employee_start_join, 'Y-MM-DD').format('DD MMMM Y')}</span>
              </DataTableRow>
              <DataTableRow size="md">
                <span className="tb-sub no-wrap text-danger">{moment(item.employee_end_contract, 'Y-MM-DD').format('DD MMMM Y')}</span>
              </DataTableRow>
            </DataTableItem>
          );
        })}
      </DataTableBody>
    </>
  );
};
export default NewEmployee;
