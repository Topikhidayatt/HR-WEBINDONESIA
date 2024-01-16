import React, { useEffect, useState } from 'react';
import Content from "../../../layout/content/Content";
import { useLocation, useNavigate } from "react-router-dom";
import Head from "../../../layout/head/Head";
import { Card } from "reactstrap";
import {
    Button,
    Block,
    BlockBetween,
    BlockDes,
    BlockHead,
    BlockHeadContent,
    BlockTitle,
    Icon
  } from "../../../components/Component";

export default function AttendanceView() {
    const location = useLocation();
    const navigate = useNavigate();
    const [dates, setDates] = useState([]);

    const currentDate = location.state.period;
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    // Get the first day of the current month
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);

    // Get the last day of the current month
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);

    useEffect(() => {
        // Loop through each date from the first to the last day of the month
        let loopDate = [];
        for (let day = firstDayOfMonth.getDate(); day <= lastDayOfMonth.getDate(); day++) {
            const date = new Date(currentYear, currentMonth, day);
            // const readDate = date.toDateString();
            loopDate = [...loopDate, date];
        }
        setDates(loopDate);
        // console.log(loopDate);
    },[])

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
                    {
                        dates?.length > 0 && dates?.map((item, idx) => {
                            const itemDate = item.toDateString();
                            return (
                                <tr key={idx}>
                                    <td>{itemDate}</td>
                                    <td>Office In</td>
                                    <td>Office Out</td>
                                    <td>Check-In</td>
                                    <td>Check-Out</td>
                                    <td>Late</td>
                                    <td>Present</td>
                                    <td>Holiday</td>
                                    <td>Permit</td>
                                    <td>Overtime</td>
                                    <td>Leave</td>
                                    <td>Absent</td>
                                </tr>
                            );
                        })
                    }                    
                </tbody>
            </table>
        </Block>
      </Content>
    </React.Fragment>
  )
}
