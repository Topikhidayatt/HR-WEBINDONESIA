import moment from "moment";
import { Badge, CardTitle } from "reactstrap";

import { findUpper } from "../../../../../utils/Utils";
import { DataTableBody, DataTableHead, DataTableItem, DataTableRow, UserAvatar } from "../../../../../components/Component";

const Leave = ({ data }) => {
	return (
		<>
			<div className="card-inner pb-1">
				<div className="mb-2">
					<div className="card-title-group">
						<CardTitle>
							<h6 className="title">
								<span>Recent Leave</span>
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
						<span>Leave Date</span>
					</DataTableRow>
					<DataTableRow>
						<span>Reason</span>
					</DataTableRow>
					<DataTableRow size="lg">
						<span>Status</span>
					</DataTableRow>
				</DataTableHead>
				{data.map((item) => (
					<DataTableItem key={item.leave_id}>
						<DataTableRow size="sm">
							<div className="user-card">
								<UserAvatar className="sq sm" theme={item.theme} text={findUpper(item.employee_name)} image={item.employee_image} />
								<div className="user-name">
									<span className="tb-lead">{item.employee_name}</span>
									<span className="tb-sub text-gray fw-normal">{item.employee_nip}</span>
								</div>
							</div>
						</DataTableRow>
						<DataTableRow size="md no-wrap">
							<span className="tb-sub">{moment(item.leave_start, 'Y-MM-DD').format('DD MMM Y')} - {moment(item.leave_end, 'Y-MM-DD').format('DD MMM Y')}</span>
						</DataTableRow>
						<DataTableRow size="lg">
							<span className="tb-sub">{item.leave_note}</span>
						</DataTableRow>
						<DataTableRow size="md">
							{item.leave_status == 0 && <Badge color="primary">New Request</Badge>}
							{item.leave_status == 1 && <Badge color="info">Checked</Badge>}
							{item.leave_status == 2 && <Badge color="success">Approved</Badge>}
						</DataTableRow>
					</DataTableItem>
				))}
			</DataTableBody>
		</>
	);
};
export default Leave;
