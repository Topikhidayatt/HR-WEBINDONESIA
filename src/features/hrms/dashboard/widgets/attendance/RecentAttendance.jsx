import React from "react";
import { notificationData } from "./NotificationData";
import {Icon} from "../../../../../components/Component";
import { CardTitle, Badge } from "reactstrap";
import { Link } from "react-router-dom";

const RecentAttendance = () => {
  return (
    <React.Fragment>
      <div className="card-inner border-bottom pt-3 pb-3">
        <div className="card-title-group">
          <CardTitle>
            <h6 className="title">Recent Attendance (Check-in)</h6>
          </CardTitle>
          <div className="card-tools">
            <Link
              className="link"
              onClick={(ev) => {
                ev.preventDefault();
                // Go to time management > attendance page
              }}
            >
              View All
            </Link>
          </div>
        </div>
      </div>
      <div className="card-inner">
        <div className="timeline">
          <h6 className="timeline-head">22 April 2024</h6>
          <ul className="timeline-list">
            {notificationData.map((item) => {
              return (
                <li className="timeline-item" key={item.id}>
                  <div className={`timeline-status ${item.fill} ${item.outline ? "is-outline" : ""}`}></div>
                  <div className="timeline-date">
                    07.45 <Icon name="alarm-alt"></Icon>
                  </div>
                  <div className="timeline-data">
                    <h6 className="timeline-title">Nama Pegawai <span className="text-gray fw-normal">#123123123</span></h6>
                    <div className="timeline-des">
                      <p>Android - Redmi Note 10</p>
                      <Badge color="light">Shift Operator 1 (08.00 - 16.00)</Badge>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </React.Fragment>
  );
};
export default RecentAttendance;
