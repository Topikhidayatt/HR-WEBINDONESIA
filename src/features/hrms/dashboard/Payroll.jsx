import { Card } from "reactstrap";
import Payslip from "./widgets/payslip";
import Head from "../../../layout/head/Head";
import PraInvoice from "./widgets/prainvoice";
import TopPayroll from "./widgets/top-payroll";
import PayrollOverview from "./widgets/payroll";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, PreviewAltCard, Row } from "../../../components/Component";

import Skeleton from "react-loading-skeleton";

import 'react-loading-skeleton/dist/skeleton.css'
import { useDashboardDataQuery } from "./widgets/dashboardApi";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const PayrollHomePage = () => {
	const { data: dashboard, isFetching } = useDashboardDataQuery('payroll');
	const { canAccess } = useAccess();

	return canAccess('dashboard_payroll_view') ? (
		<>
			<Head title="Payroll Dashboard" />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle page>Payroll</BlockTitle>
							<BlockDes className="text-soft">
								<p>Detail Payroll Dashboard Overview</p>
							</BlockDes>
						</BlockHeadContent>
						<BlockHeadContent>
							<Button color="primary">Payroll Report</Button>
						</BlockHeadContent>
					</BlockBetween>
				</BlockHead>
				<Block>
					<Row className="g-gs">
						<Col lg="8">
							{isFetching ? (
								<Skeleton height={387.5} />
							) : (
								<PreviewAltCard className="h-100 card-bordered">
									<PayrollOverview data={dashboard.invoiceOverview} />
								</PreviewAltCard>
							)}
						</Col>
						<Col lg="4">
							{isFetching ? (
								<Skeleton height={387.5} />
							) : (
								<PreviewAltCard className="h-100 card-bordered">
									<TopPayroll data={dashboard.topInvoices} />
								</PreviewAltCard>
							)}
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={341.5} />
							) : (
								<Card className="card-bordered card-full">
									<PraInvoice data={dashboard.prainvoices} />
								</Card>
							)}
						</Col>
						<Col lg="6">
							{isFetching ? (
								<Skeleton height={341.5} />
							) : (
								<Card className="card-bordered card-full">
									<Payslip data={dashboard.salaries} />
								</Card>
							)}
						</Col>
					</Row>
				</Block>
			</Content >
		</>
	) : (
		<AccessDenied />
	);
};

export default PayrollHomePage;
