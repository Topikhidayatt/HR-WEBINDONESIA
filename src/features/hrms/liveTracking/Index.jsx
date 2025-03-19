import React, { useEffect, useMemo, useRef, useState } from "react";

import L from "leaflet";
import moment from "moment";
import { debounce } from 'lodash';
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/utils";
import ContentAlt from "../../../layout/content/ContentAlt";
import { useLazyLiveTrackingDetailQuery, useLiveTrackingListQuery } from "./liveTrackingApi";
import { Icon, UserAvatar } from "../../../components/Component";

import 'leaflet/dist/leaflet.css';
import './style.css';
import SideBarList from "./SideBarList";
import SidebarView from "./SidebarView";
import TrackingRoute from "./TrackingRoute";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";

let DefaultIcon = L.icon({
	iconUrl: icon,
	shadowUrl: iconShadow,
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Index = () => {
	const mapRef = useRef(null);
	const markersRef = useRef({}); // Objek untuk menyimpan referensi ke setiap marker

	const [tracking, setTracking] = useState({});
	const [trackingPath, setTrackingPath] = useState([]);
	const [isLoadingTracking, setIsLoadingTracking] = useState({
		loading: false,
		employee_id: null,
	});
	const [hasViewDetail, setHasViewDetail] = useState(false);
	const [filterSearch, setFilterSearch] = useState('');
	const [date, setDate] = useState(new Date());
	const [filters, setFilters] = useState({
		company: null,
		group: null,
		branch: [],
		positions: [],
		employee: [],
	});

	const [getLiveTrackingDetail] = useLazyLiveTrackingDetailQuery();
	const { data: trackings, isLoading, isFetching, refetch } = useLiveTrackingListQuery({
		date: moment(date).format('YYYY-MM-DD'),
		search: filterSearch,
		company: filters?.company?.value || null,
		group: filters?.group?.value || null,
		branch: filters?.branch?.map((item) => item.value) || null,
		positions: filters?.positions?.map((item) => item.value) || null,
		employee: filters?.employee?.map((item) => item.value) || null,
	});

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => {
			Object.keys(markersRef.current).forEach(id => {
				if (markersRef.current[id]) {
					markersRef.current[id].closePopup();
				}
			});

			setFilterSearch(e.target.value)
		}, 300);
	}, [filterSearch]);

	useEffect(() => {
		if (trackings?.length > 0) {
			if (mapRef.current) {
				mapRef.current.flyTo(getCenterOfLocation(), 6, { duration: 1.5 });
			}
		}

		return () => {
			filterSearchChanges.cancel();
		};
	}, [trackings]);

	const getCenterOfLocation = () => {
		const validCoords = trackings.filter(coord => coord.latitude && coord.longitude);
		const count = validCoords.length;

		return count ? [
			validCoords.reduce((sum, { latitude }) => sum + latitude, 0) / count,
			validCoords.reduce((sum, { longitude }) => sum + longitude, 0) / count
		] : [-6.224550786426873, 106.8403068997641];
	};

	const zoomToMarker = (lat, lng, employeeId) => {
		const employee = trackings.find(item => item.employee_id === employeeId);

		if (!lat || !lng) {
			toast.error(`The employee’s tracking data for ${employee?.employee_name || 'this employee'} is not available yet. Please try again later.`, {
				position: 'top-right',
				autoClose: true,
				hideProgressBar: true,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: false,
				closeButton: (
					<span className="btn-trigger toast-close-button" role="button">
						<Icon name="cross"></Icon>
					</span>
				),
				style: { top: '75px' } // Manually set the top position
			});
		};

		if (mapRef.current) {
			// Remove previous marker popup if it exists
			Object.keys(markersRef.current).forEach(id => {
				if (markersRef.current[id]) {
					markersRef.current[id].closePopup();
				}
			});
			mapRef.current.flyTo([lat, lng], 15, { duration: 2 }); // 1.5 detik animasi
		}

		setTimeout(() => {
			if (markersRef.current[employeeId]) {
				markersRef.current[employeeId].openPopup();
			}
		}, 1500); // Delay 1 detik agar peta sudah bergeser sebelum popup terbuka
	};

	const handleViewRoute = async (employeeId) => {
		setIsLoadingTracking({
			loading: true,
			employee_id: employeeId,
		});

		setTimeout(() => {
			markersRef.current[employeeId].openPopup();
		}, 10);

		const { data } = await getLiveTrackingDetail({
			id: employeeId,
			date: moment(date).format('YYYY-MM-DD')
		});



		setTracking(data);

		if (data?.trackings) {
			const path = data.trackings.map(track => [track.latitude, track.longitude]);
			setTrackingPath(path);
		}

		setHasViewDetail(true);
		setIsLoadingTracking({
			loading: false,
			employee_id: null,
		});
	}

	const handleCloseViewRoute = async () => {
		setHasViewDetail(false);
		setTrackingPath([]);
		setTracking({});

		await refetch();
		mapRef.current.flyTo(getCenterOfLocation(), 6, { duration: 1.5 });
	}

	return (
		<React.Fragment>
			<Head title="Live Tracking" />
			<ContentAlt>
				<div className="nk-chat border-left">
					<div className="nk-chat-aside">
						{hasViewDetail ? (
							<SidebarView
								setHasViewDetail={setHasViewDetail}
								handleCloseViewRoute={handleCloseViewRoute}
								tracking={tracking}
								trackingPath={trackingPath}
							/>
						) : (
							<SideBarList
								filterSearchChanges={filterSearchChanges}
								filterSearch={filterSearch}
								date={date}
								setDate={setDate}
								trackings={trackings}
								isFetching={isFetching}
								zoomToMarker={zoomToMarker}
								filters={filters}
								setFilters={(val) => setFilters(val)}
							/>
						)}
					</div>

					<div className="nk-chat-body">
						{isLoading ? (
							<div style={{ height: '100%', width: '100%', backgroundColor: 'grey' }}></div>
						) : (
							<MapContainer
								ref={mapRef}
								center={getCenterOfLocation()}
								zoom={6}
								style={{ height: '100%', width: '100%' }}
								fadeAnimation={true}
								zoomControl={false}
								doubleClickZoom={true}
								closePopupOnClick={true}
								dragging={true}
								zoomSnap={true}
								zoomDelta={false}
								trackResize={false}
								touchZoom={true}
								scrollWheelZoom={true}
							>
								<TileLayer
									attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
									url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
								/>
								{trackingPath?.length > 0 && <TrackingRoute trackingPath={trackingPath} geometry={tracking?.geometry} />}
								{!hasViewDetail && trackings?.filter(item => item.latitude && item.longitude)?.map((item, index) => (
									<Marker
										key={index}
										position={[item.latitude, item.longitude]}
										ref={(el) => (markersRef.current[item.employee_id] = el)} // Simpan referensi marker
									>
										<Popup minWidth={200}>
											<div className="d-flex flex-row gap-2">
												<UserAvatar theme={""} text={findUpper(item.employee_name)} image={item.employee_image} className="chat-media sq" />
												<div className="d-flex flex-column">
													<h6 className="">{item.employee_name}</h6>
													<div className="text-muted">{item.employee_nip}</div>
												</div>
											</div>
											<div className="mt-5">
												<div className="mb-2 d-flex align-items-center">
													<Icon name="map-pin" className="text-danger me-1 fs-5"></Icon>
													<span>Location: {item.latitude}, {item.longitude}</span>
												</div>
												<div className="mb-2 d-flex align-items-center">
													<Icon name="clock" className="text-primary me-1 fs-5"></Icon>
													<span>Time: {moment(item.created_at).format('hh:mm A')}</span>
												</div>
												<div className="mb-2 d-flex align-items-center">
													<Icon name="calendar" className="text-success me-1 fs-5"></Icon>
													<span>Date: {moment(item.created_at).format('DD MMMM YYYY')}</span>
												</div>
												<button className="btn btn-primary mt-2 w-100 d-flex justify-content-center" onClick={() => handleViewRoute(item.employee_id)}>
													{isLoadingTracking.loading && isLoadingTracking.employee_id === item.employee_id ? (
														<div className="spinner-border text-white" style={{ width: '18px', height: '18px' }} role="status">
															<span className="visually-hidden">Loading...</span>
														</div>
													) : (
														<span>View Route</span>
													)}
												</button>
											</div>
										</Popup>
									</Marker>
								))}
							</MapContainer>
						)}
					</div>
				</div>
				<ToastContainer id="toast-container" />
			</ContentAlt>
		</React.Fragment>
	);
};

export default Index;
