import React from 'react';

import moment from 'moment';
import { Spinner } from 'reactstrap';
import { useLocation, useNavigate } from "react-router-dom";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useAttendanceViewQuery } from './attendanceApi';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "../../../components/Component";

export default function AttendanceView() {
  const location = useLocation();
  const navigate = useNavigate();

  const { data: attendances, isFetching } = useAttendanceViewQuery({
    id: location.state.data.employee_id,
    month: moment(location.state.period).format('MM'),
    year: moment(location.state.period).year(),
  });
  return (
    <React.Fragment>
      <Head title="Attendance Detail"></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle>
                Attendance <strong className="text-primary small">#{location.state.data.employee_nip}</strong>
              </BlockTitle>
              <BlockDes className="text-soft">
                <ul className="list-inline">
                  <li>
                    <span className="fw-bold text-dark">{location.state.data.employee_name}</span>
                  </li>
                  <li>
                    {location.state.data.position_name}
                  </li>
                </ul>
              </BlockDes>
            </BlockHeadContent>
            <BlockHeadContent>
              <Button
                color="light"
                outline
                className="bg-white d-none d-sm-inline-flex"
                onClick={() => navigate(-1)}
              >
                <Icon name="arrow-left"></Icon>
                <span>Back</span>
              </Button>
              <a
                href="#back"
                onClick={(ev) => {
                  ev.preventDefault();
                  navigate(-1);
                }}
                className="btn btn-icon btn-outline-light bg-white d-inline-flex d-sm-none"
              >
                <Icon name="arrow-left"></Icon>
              </a>
            </BlockHeadContent>

          </BlockBetween>
        </BlockHead>

        <Block>
          <table className="table table-bordered table-responsive">
            <thead>
              <tr>
                <th rowspan="2">Date</th>
                <th colspan="2" className='text-center'>Office Hours</th>
                <th colspan="3" className='text-center'>Attendance</th>
                <th rowspan="2">Present</th>
                <th rowspan="2">Holiday</th>
                <th rowspan="2">Permit</th>
                <th rowspan="2">Overtime</th>
                <th rowspan="2">Leave</th>
                <th rowspan="2">Absent</th>
              </tr>
              <tr className='text-center'>
                <th>In</th>
                <th>Out</th>
                <th>In</th>
                <th>Out</th>
                <th>Late</th>
              </tr>
            </thead>
            <tbody>
              {isFetching ? <tr>
                <td colspan="12" className='text-center' ><Spinner color="dark" /></td>
              </tr> :
                attendances?.length > 0 ? attendances?.map((item, idx) => {
                  return (
                    <tr key={item.attendance_id}>
                      <td>{moment(item.attendance_date, 'YYYY-MM-DD').format('DD MMMM YYYY')}</td>
                      <td>{item.attendance_start}</td>
                      <td>{item.attendance_end}</td>
                      <td>{item.attendance_in}</td>
                      <td>{item.attendance_out}</td>
                      <td>{item.attendance_late}</td>
                      <td>{item.attendance_present == 1 ? <a>&#10003;</a> : ''}</td>
                      <td>{item.attendance_holiday == 1 ? <a>&#10003;</a> : ''}</td>
                      <td>{item.attendance_permit == 1 ? <a>&#10003;</a> : ''}</td>
                      <td>{item.attendance_overtime == 1 ? <a>&#10003;</a> : ''}</td>
                      <td>{item.attendance_leave == 1 ? <a>&#10003;</a> : ''}</td>
                      <td>{item.attendance_absent == 1 ? item.attendance_note : ''}</td>
                    </tr>
                  );
                }) : <tr>
                  <td colspan="12" className='text-center'>Data Not Found</td>
                </tr>
              }
            </tbody>
          </table>
        </Block>
      </Content>
    </React.Fragment>
  )
}
