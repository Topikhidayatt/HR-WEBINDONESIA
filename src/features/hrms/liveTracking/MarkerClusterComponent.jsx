// MarkerClusterComponent.jsx
import { useEffect } from "react";
import L from "leaflet";
import { useMap } from "react-leaflet";
import { renderToString } from "react-dom/server";
import moment from "moment";
import { UserAvatar, Icon } from "../../../components/Component";

const MarkerClusterComponent = ({
    data,
    createCustomIcon,
    findUpper,
    handleViewRoute,
    isLoadingTracking,
    markersRef
}) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !data?.length) return;

        const markerClusterGroup = L.markerClusterGroup({
            maxClusterRadius: 50,
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: false,
            iconCreateFunction: function (cluster) {
                const count = cluster.getChildCount();

                let size = "small";
                if (count >= 100) {
                    size = "large";
                } else if (count >= 50) {
                    size = "medium";
                }

                return L.divIcon({
                    html: `<div class="custom-cluster ${size}">${count}</div>`,
                    className: "custom-cluster-wrapper",
                    iconSize: L.point(40, 40, true),
                });
            },
        });

        data.forEach((item) => {
            if (!item.latitude || !item.longitude) return;

            const marker = L.marker([item.latitude, item.longitude], {
                icon: createCustomIcon(item.employee_image, item.employee_case, findUpper(item.employee_name)),
            });

            marker.bindPopup(renderToString(
                <div className="d-flex flex-column">
                    <div className="d-flex flex-row">
                        <UserAvatar
                            theme={""}
                            text={findUpper(item.employee_name)}
                            image={item.employee_image}
                            className="chat-media sq"
                        />
                        <div className="d-flex flex-column ms-2">
                            <h6 className="">{item.employee_name}</h6>
                            <div className="text-muted">{item.employee_nip}</div>
                        </div>
                    </div>

                    <div className="mt-2">
                        <div className="mb-1 d-flex align-items-center">
                            <Icon name="map-pin" className="text-danger me-1 fs-5"></Icon>
                            <span>Location: {item.latitude}, {item.longitude}</span>
                        </div>
                        <div className="mb-1 d-flex align-items-center">
                            <Icon name="clock" className="text-primary me-1 fs-5"></Icon>
                            <span>Time: {moment(item.created_at).format('hh:mm A')}</span>
                        </div>
                        <div className="mb-1 d-flex align-items-center">
                            <Icon name="calendar" className="text-success me-1 fs-5"></Icon>
                            <span>Date: {moment(item.created_at).format('DD MMMM YYYY')}</span>
                        </div>
                        {item.employee_case && (
                            <div className="mb-2 d-flex align-items-center">
                                <Icon name="alert-fill" className="text-danger me-1 fs-4"></Icon>
                                <span>Case: {item.employee_case}</span>
                            </div>
                        )}
                        <button
                            className="btn btn-primary mt-2 w-100 d-flex justify-content-center"
                            id={`btn-route-${item.employee_id}`}
                            onClick={() => handleViewRoute(item.employee_id)}
                            type="button"
                        >
                            {isLoadingTracking.loading && isLoadingTracking.employee_id === item.employee_id ? (
                                <div className="spinner-border text-white" style={{ width: '18px', height: '18px' }} role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            ) : (
                                <span>View Route</span>
                            )}
                        </button>
                    </div>
                </div>
            ));

            marker.on('popupopen', () => {
                const button = document.getElementById(`btn-route-${item.employee_id}`);
                if (button) {
                    button.addEventListener('click', async (e) => {
                        e.stopPropagation(); // cegah popup close kalau click dianggap keluar

                        handleViewRoute(item.employee_id);
                    });
                }
            });

            markerClusterGroup.addLayer(marker);
            markersRef.current[item.employee_id] = marker;
        });

        map.addLayer(markerClusterGroup);

        return () => {
            map.removeLayer(markerClusterGroup);
        };
    }, [map, data]);

    return null;
};

export default MarkerClusterComponent;