import moment from "moment";
import { Badge, CardTitle } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

import { findUpper, formatNumber } from "../../../../../utils/utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, UserAvatar } from "../../../../../components/Component";

const PraInvoice = ({ data }) => {
	const navigate = useNavigate();

	return (
		<>
			<div className="card-inner pb-1">
				<div className="mb-2">
					<div className="card-title-group">
						<CardTitle>
							<h6 className="title">
								<span>Recent Pra-Invoice</span>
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
				{data.map((item) => (
					<DataTableItem key={item.invoice_company_id}>
						<DataTableRow size="sm">
							<Link onClick={(e) => {
								e.preventDefault();
								navigate('/payroll/pra-invoice/view', { state: { id: item.invoice_company_id } });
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
							<span className="tb-sub">{moment(item.invoice_company_periode, 'Y-MM-DD').format('MMMM Y')}</span>
						</DataTableRow>
						<DataTableRow size="md">
							<span className="tb-sub">{formatNumber(item?.total_emp ?? 0)}</span>
						</DataTableRow>
						<DataTableRow size="md">
							{item.invoice_company_approved ? <Badge color="success">Approved</Badge> : <Badge color="primary">On Progress</Badge>}
						</DataTableRow>
					</DataTableItem>
				))}
			</DataTableBody>
		</>
	);
};
export default PraInvoice;
