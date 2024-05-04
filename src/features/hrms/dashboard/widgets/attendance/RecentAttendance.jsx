import React from "react";
import { notificationData } from "./NotificationData";
import { Icon } from "../../../../../components/Component";
import { CardTitle, Badge } from "reactstrap";
import { Link } from "react-router-dom";
import moment from "moment";

const RecentAttendance = ({ data }) => {
  return (
    <React.Fragment>
      <div className="card-inner border-bottom pt-3 pb-3">
        <div className="card-title-group">
          <CardTitle>
            <h6 className="title">Recent Attendances (Check-in)</h6>
          </CardTitle>
          <div>{moment().format('DD MMMM Y')}</div>
        </div>
      </div>
      {data.length > 0 ? (
        <div className="card-inner">
          <div className="timeline">
            <ul className="timeline-list">
              {data.map((item) => {
                return (
                  <li className="timeline-item" key={item.id}>
                    <div className={`timeline-status ${item.fill} ${item.outline ? "is-outline" : ""}`}></div>
                    <div className="timeline-date">
                      {item.attendance_in} <Icon name="alarm-alt"></Icon>
                    </div>
                    <div className="timeline-data">
                      <h6 className="timeline-title">{item.employee_name} <span className="text-gray fw-normal">{item.employee_nip}</span></h6>
                      <div className="timeline-des">
                        <Badge color="light">{item.shift_name} ({moment(item.shift_in, 'HH:mm:ss').format('HH:mm')} - {moment(item.shift_out, 'HH:mm:ss').format('HH:mm')})</Badge>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <div className="fw-bold" style={{ margin: 0, position: 'absolute', top: '50%', left: '50%', WebkitTransform: 'translate(-50%, -50%)', MsTransform: 'translate(-50%, -50%)', transform: 'translate(-50%, -50%)' }}>
            No Attendance's found today
        </div>

      )}
    </React.Fragment>
  );
};
export default RecentAttendance;
