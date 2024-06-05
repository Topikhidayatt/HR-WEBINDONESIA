import React, { useEffect, useMemo, useState } from "react";

import _, { debounce } from 'lodash';
import Skeleton from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
import { Card, CardBody, CardText, CardTitle, Col, Row, UncontrolledAlert } from "reactstrap";

import Head from "../../../../layout/head/Head";
import { useHolidayListQuery } from "./holidayApi";
import Content from "../../../../layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const HolidayList = () => {
	const title = 'Holidays';
	const navigate = useNavigate();

	const [sm, updateSm] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const { data: holidays, isFetching } = useHolidayListQuery();

	useEffect(() => {
		if (alert.open) {
			setTimeout(() => {
				setAlert({
					type: '',
					message: '',
					open: false,
				})
			}, 5000);
		}
	}, [alert]);

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
		};
	});
	return (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="menu-alt-r"></Icon>
								</Button>
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>

				<Block>
					<Row className="g-gs">
						{isFetching ? (
							<>
								{[...Array(8)].map((_, index) => (
									<Col key={index} sm="6" lg="4" xxl="3">
										<Skeleton height={189.7} />
									</Col>
								))}
							</>
						) : (
							<>
								{holidays.map((item) => (
									<Col sm="6" lg="4" xxl="3" key={item.holiday_year}>
										<Card className="card-bordered clickable" onClick={() => navigate('/setting/holidays/view', { state: { year: item.holiday_year } })} inverse color="primary" style={{ borderRadius: '5px' }}>
											<CardBody className="card-inner">
												<CardTitle tag="p" className="text-center">Year</CardTitle>
												<CardText className="fw-bold text-center" tag="h5">
													{item.holiday_year}
												</CardText>
											</CardBody>
										</Card>
									</Col>
								))}
							</>
						)}
					</Row>
				</Block>
			</Content>
		</React.Fragment>
	);
};
export default HolidayList;
