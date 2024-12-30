import 'chart.js/auto';
import { Doughnut } from "react-chartjs-2";
import { formatNumber } from "../../../../../utils/utils";

const PresentChart = ({ data }) => (
	<>
		<div className="card-title-group">
			<div className="card-title card-title-sm">
				<h6 className="title">Today Attendance</h6>
			</div>
		</div>
		<div className="traffic-channel">
			<div className="traffic-channel-doughnut-ck">
				<Doughnut
					data={{
						labels: ["Present", "Day Off", "Permit", "Leave"],
						dataUnit: "People",
						legend: false,
						datasets: [
							{
								borderColor: "#fff",
								backgroundColor: ["#798bff", "#b8acff", "#ffa9ce", "#f9db7b"],
								data: [data?.total, data?.dayoff, data?.permit, data?.leave],
							},
						],
					}}
					options={{
						plugins: {
							legend: {
								display: false,
							},
							tooltip: {
								enabled: true,
								displayColors: false,
								backgroundColor: "#eff6ff",
								titleFont: {
									size: '13px',
								},
								titleColor: "#6783b8",
								titleMarginBottom: 6,
								bodyColor: "#9eaecf",
								bodyFont: {
									size: '12px',
								},
								bodySpacing: 4,
								padding: 10,
								footerMarginTop: 0,
							},
						},
						rotation: -1.5,
						cutoutPercentage: 70,
						maintainAspectRatio: false,
					}}
				></Doughnut>
			</div>
			<div className="traffic-channel-group g-2">
				<div className="traffic-channel-data">
					<div className="title">
						<span className="dot dot-lg sq" style={{ background: "#798bff" }}></span>
						<span>Present</span>
					</div>
					<div className="amount">
						{formatNumber(data?.total ?? '0')} <small>{Math.ceil((data.total / parseInt(data.grandTotal)) * 100)}%</small>
					</div>
				</div>
				<div className="traffic-channel-data">
					<div className="title">
						<span className="dot dot-lg sq" style={{ background: "#b8acff" }}></span>
						<span>Dayoff</span>
					</div>
					<div className="amount">
						{formatNumber(data?.dayoff ?? '0')} <small>{Math.ceil((data.dayoff / parseInt(data.grandTotal)) * 100)}%</small>
					</div>
				</div>
				<div className="traffic-channel-data">
					<div className="title">
						<span className="dot dot-lg sq" style={{ background: "#ffa9ce" }}></span>
						<span>Permit</span>
					</div>
					<div className="amount">
						{formatNumber(data?.permit ?? '0')} <small>{Math.ceil((data.permit / parseInt(data.grandTotal)) * 100)}%</small>
					</div>
				</div>
				<div className="traffic-channel-data">
					<div className="title">
						<span className="dot dot-lg sq" style={{ background: "#f9db7b" }}></span>
						<span>Leave</span>
					</div>
					<div className="amount">
						{formatNumber(data?.leave ?? '0')} <small>{Math.ceil((data.leave / parseInt(data.grandTotal)) * 100)}%</small>
					</div>
				</div>
			</div>
		</div>
	</>
);
export default PresentChart;
