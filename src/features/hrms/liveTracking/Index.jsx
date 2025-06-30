import { useEffect, useMemo, useRef, useState } from "react";

import L from "leaflet";
import moment from "moment";
import { debounce } from 'lodash';
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { FullScreen, useFullScreenHandle } from "react-full-screen";
import Swal from "sweetalert2";
import download from "downloadjs";

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/utils";
import ContentAlt from "../../../layout/content/ContentAlt";
import { Button, Icon, UserAvatar } from "../../../components/Component";
import { useLazyLiveTrackingDetailQuery, useLiveTrackingExportMutation, useLiveTrackingListQuery } from "./liveTrackingApi";

import 'leaflet/dist/leaflet.css';
import './style.css';
import SideBarList from "./SideBarList";
import SidebarView from "./SidebarView";
import TrackingRoute from "./TrackingRoute";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import FilterModal from "./FilterModal";
import { Spinner } from "reactstrap";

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
	const hasFlownRef = useRef(false); // Tambahin ref buat ngecek udah flyTo belum
	const intervalRef = useRef(null); // ini variabel globalnya
	const fullScreen = useFullScreenHandle();

	const createCustomIcon = (photoUrl, employeeCase, initialName) => {
		const backgroundColor = employeeCase ? "red" : "#2A93D5";

		const imageOrInitial = photoUrl
			? `<img src="${photoUrl}" style="width: 100%; height: 100%; object-fit: cover;" />`
			: `<span style="
					color: white;
					font-weight: semi-bold;
					font-size: 16px;
					text-transform: uppercase;
				">${initialName}</span>`;

		return L.divIcon({
			html: `
				<div style="
					position: relative;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
				">
					<div style="
						background: ${backgroundColor};
						width: 40px;
						height: 40px;
						border-radius: 50%;
						overflow: hidden;
						border: 2px solid ${backgroundColor};
						display: flex;
						align-items: center;
						justify-content: center;
					">
						${imageOrInitial}
					</div>
					<div style="
						width: 0;
						height: 0;
						border-left: 8px solid transparent;
						border-right: 8px solid transparent;
						border-top: 10px solid ${backgroundColor};
						margin-top: -1px;
					"></div>
				</div>
			`,
			className: "",
			iconSize: [40, 50],
			iconAnchor: [20, 50],
			popupAnchor: [0, -50]
		});
	};

	const [page, setPage] = useState(1);
	const [listData, setListData] = useState([]);
	const [hasMore, setHasMore] = useState(true);

	const [hideSidebar, setHideSidebar] = useState(false);
	const [modalFilter, setModalFilter] = useState(false);
	const [tracking, setTracking] = useState({});
	const [trackingPath, setTrackingPath] = useState([]);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [isLoadingTracking, setIsLoadingTracking] = useState({
		loading: false,
		employee_id: null,
	});
	const [isFullscreen, setIsFullscreen] = useState(false);
	const [hasViewDetail, setHasViewDetail] = useState(false);
	const [filterSearch, setFilterSearch] = useState('');
	const [date, setDate] = useState(new Date());
	const [filters, setFilters] = useState({
		company: null,
		employeeCase: [],
		status: null,
		group: null,
		branch: [],
		positions: [],
		employee: [],
	});

	const [exportExcelApi] = useLiveTrackingExportMutation();
	const [getLiveTrackingDetail, { isFetchingDetail }] = useLazyLiveTrackingDetailQuery();
	const { data: trackings, isLoading, isFetching, refetch } = useLiveTrackingListQuery({
		page: page,
		date: moment(date).format('YYYY-MM-DD'),
		search: filterSearch,
		company: filters?.company?.value || null,
		group: filters?.group?.value || null,
		branch: filters?.branch?.map((item) => item.value) || null,
		positions: filters?.positions?.map((item) => item.value) || null,
		employee: filters?.employee?.map((item) => item.value) || null,
		status: filters?.status?.value || null,
		employeeCase: filters?.employeeCase?.map((item) => item.value) || null,
	});

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => {
			Object.keys(markersRef.current).forEach(id => {
				if (markersRef.current[id]) {
					markersRef.current[id].closePopup();
				}
			});

			hasFlownRef.current = false;
			setFilterSearch(e.target.value)
		}, 300);
	}, [filterSearch]);

	// On first load or filter change
	useEffect(() => {
		setPage(1);
		setListData([]);
	}, [date, filters, filterSearch]);

	useEffect(() => {
		if (trackings && !hasFlownRef.current) {
			if (mapRef.current) {
				mapRef.current.flyTo(getGeographicCenter(), 6, { duration: 1.5 });
				hasFlownRef.current = true; // Setelah flyTo, set ref nya jadi true
			}
		}

		if (trackings?.listData?.length > 0) {
			setListData((prev) => [...prev, ...trackings?.listData]);

			trackings.listData.length < 20 ? setHasMore(false) : setHasMore(true);
		} else {
			setHasMore(false);
		}

		return () => {
			filterSearchChanges.cancel();
		};
	}, [trackings, mapRef.current]);

	useEffect(() => {
		// Clear previous interval if it exists
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
		}

		if (hasViewDetail && isLoadingTracking.employee_id) {
			intervalRef.current = setInterval(() => {
				handleViewRoute(isLoadingTracking.employee_id);
			}, 1 * 60 * 1000); // 3 minutes
		} else {
			intervalRef.current = setInterval(() => {
				refetch();
			}, 1 * 60 * 1000); // 3 minutes
		}

		// Clean up interval on unmount
		return () => clearInterval(intervalRef.current);
	}, [hasViewDetail]);

	const handleScrollBottom = () => {
		console.log(isFetching, hasMore);
		if (!isFetching && hasMore) setPage((prev) => prev + 1);
	};

	const getGeographicCenter = () => {
		const coords = trackings?.mapData?.filter((c) => c.latitude && c.longitude) || [];
		if (!coords.length) return [-2, 117];
		let minLat = Infinity, maxLat = -Infinity, minLng = Infinity, maxLng = -Infinity;
		coords.forEach(({ latitude: lat, longitude: lng }) => {
			minLat = Math.min(minLat, lat);
			maxLat = Math.max(maxLat, lat);
			minLng = Math.min(minLng, lng);
			maxLng = Math.max(maxLng, lng);
		});
		return [(minLat + maxLat) / 2, (minLng + maxLng) / 2];
	};

	const zoomToMarker = (lat, lng, employeeId) => {
		const employee = trackings?.listData?.find(item => item.employee_id === employeeId);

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
				markersRef.current[employeeId]?.openPopup();
			}
		}, 1500); // Delay 1 detik agar peta sudah bergeser sebelum popup terbuka
	};

	const handleViewRoute = async (employeeId) => {
		setIsLoadingTracking({
			loading: true,
			employee_id: employeeId,
		});

		setTimeout(() => {
			markersRef.current[employeeId]?.openPopup();
		}, 10);

		const { data } = await getLiveTrackingDetail({
			id: employeeId,
			date: moment(date).format('YYYY-MM-DD')
		});

		setTracking(data);

		if (data?.trackings) {
			const path = data.trackings.map(track => ({ lat: track.latitude, lon: track.longitude, image: data.employee_image, case: data.employee_case, initialName: findUpper(data.employee_name) }));
			setTrackingPath(path);
		}

		setIsLoadingTracking({
			loading: false,
			employee_id: employeeId,
		});
		setHasViewDetail(true);
	}

	const handleCloseViewRoute = async () => {
		hasFlownRef.current = false; // Setelah flyTo, set ref nya jadi true
		setHasViewDetail(false);
		setTrackingPath([]);
		setTracking({});

		await refetch();
		mapRef.current.flyTo(getGeographicCenter(), 6, { duration: 1.5 });
	}

	const toggleFullscreen = () => {
		setIsFullscreen(!isFullscreen);
	};

	const handleExport = async () => {
		Swal.fire({
			title: `Export Live Tracking?`,
			text: "Are you sure you want to export this Live Tracking?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Export`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				setIsLoadingExport(true);
				try {
					const { data } = await exportExcelApi({
						date: moment(date).format('YYYY-MM-DD'),
						search: filterSearch,
						company: filters?.company?.value || null,
						group: filters?.group?.value || null,
						branch: filters?.branch?.map((item) => item.value) || null,
						positions: filters?.positions?.map((item) => item.value) || null,
						employee: filters?.employee?.map((item) => item.value) || null,
						status: filters?.status?.value || null,
						employeeCase: filters?.employeeCase?.map((item) => item.value) || null,
					});

					download(data, `live-tracking-${moment(date).format('YYYY-MM-DD')}.xlsx`);
				} catch (err) {
					Swal.fire({
						title: 'Export Failed',
						text: err.message || 'Something went wrong during export.',
						icon: 'error',
					});
				} finally {
					setIsLoadingExport(false);
				}
			}
		});


	}

	return (
		<FullScreen
			handle={fullScreen}
			onChange={toggleFullscreen}
		>
			<Head title="Live Tracking" />
			<ContentAlt>
				<div
					className="nk-chat border-left"
					style={
						fullScreen.active
							? { height: "100vh", maxHeight: "100vh" }
							: {}
					}
				>
					{!hideSidebar && (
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
									onScrollBottom={handleScrollBottom}
									filterSearchChanges={filterSearchChanges}
									filterSearch={filterSearch}
									date={date}
									setDate={(val) => {
										hasFlownRef.current = false;
										setDate(val);
									}}
									trackings={listData}
									isFetching={isFetching}
									zoomToMarker={zoomToMarker}
									filters={filters}
									setFilters={(val) => setFilters(val)}
									setModalFilter={setModalFilter}
									modalFilter={modalFilter}
								/>
							)}
						</div>
					)}

					<div className="nk-chat-toggle" style={hideSidebar ? { left: '10px' } : {}}>
						<Button
							className="btn-icon  btn-primary me-2"
							onClick={() => setHideSidebar(!hideSidebar)}
						>
							{hideSidebar ?
								<Icon name="menu text-white"></Icon>
								:
								<Icon name="cross text-white"></Icon>
							}
						</Button>
					</div>

					<div className="nk-chat-body">
						{isLoading ? (
							<div style={{ height: '100%', width: '100%', backgroundColor: 'grey' }}></div>
						) : (
							<MapContainer
								ref={mapRef}
								center={getGeographicCenter()}
								zoom={6}
								style={{ height: '100%', width: '100%' }}
								fadeAnimation={true}
								zoomControl={false}
								doubleClickZoom={true}
								closePopupOnClick={true}
								dragging={true}
								zoomSnap={true}
								zoomDelta={false}
								trackResize={true}
								touchZoom={true}
								scrollWheelZoom={true}
							>
								<TileLayer
									attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
									url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
								/>
								{trackingPath?.length > 0 && <TrackingRoute trackingPath={trackingPath} geometry={tracking?.geometry} />}
								{!hasViewDetail && trackings?.mapData?.filter(item => item.latitude && item.longitude)?.map((item, index) => (
									<Marker
										icon={createCustomIcon(item.employee_image, item.employee_case, findUpper(item.employee_name))}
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
												{item.employee_case && (
													<div className="mb-2 d-flex align-items-center">
														<Icon name="alert-fill" className="text-danger me-1 fs-4"></Icon>
														<span>Case: {item.employee_case}</span>
													</div>
												)}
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

					<div className="nk-chat-asider">
						{(isFetching || isFetchingDetail) && (
							<div className="spinner-border text-primary me-2" style={{ width: '20px', height: '20px' }} role="status">
								<span className="visually-hidden">Loading...</span>
							</div>
						)}

						{/* Button fullscreen */}
						{!hasViewDetail && (
							<Button
								className="btn-icon  btn-primary me-2"
								onClick={handleExport}
							>
								{isLoadingExport ? <Spinner color="dark" size='sm' /> : <Icon name="download text-white"></Icon>}
							</Button>
						)}

						{/* Button centerize */}
						<Button
							className="btn-icon  btn-primary me-2"
							onClick={() => {
								mapRef.current.flyTo(getGeographicCenter(), 6, { duration: 1.5 });
							}}
						>
							<Icon name="map-pin-fill text-white"></Icon>
						</Button>
						{/* Button fullscreen */}
						<Button
							className="btn-icon  btn-primary me-2"
							onClick={fullScreen.active ? fullScreen.exit : fullScreen.enter}
						>
							{fullScreen.active ?
								<Icon name="shrink text-white"></Icon>
								:
								<Icon name="expand text-white"></Icon>
							}
						</Button>
					</div>
				</div>
				<ToastContainer id="toast-container" />
			</ContentAlt>

			<FilterModal
				modal={modalFilter}
				closeModal={() => setModalFilter(false)}
				filters={filters}
				setFilters={(val) => {
					hasFlownRef.current = false;
					setFilters(val);
					refetch();
				}}
			/>
		</FullScreen>
	);
};

export default Index;
