import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import polyline from "@mapbox/polyline";


const TrackingRoute = ({ trackingPath, geometry }) => {
    const map = useMap(); // Dapatkan objek peta
    let polylines; // Declare polyline variable
    let markers = []; // Declare markers array

    const createCustomIcon = (photoUrl, employeeCase, initialName, start = false, end = false) => {
        const backgroundColor = employeeCase ? "red" : "#2A93D5";

        const imageOrInitial = !photoUrl.includes('profile/null')
            ? `<img src="${photoUrl}" style="width: 100%; height: 100%; object-fit: cover;" />`
            : `<span style="
            color: white;
            font-weight: bold;
            font-size: 16px;
            text-transform: uppercase;
        ">${initialName}</span>`;

        const label = start ? "Start" : end ? "End" : "";
        const labelColor = start ? "#28a745" : end ? "#dc3545" : "transparent";

        return L.divIcon({
            html: `
        <div style="
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        ">
            ${label ? `
                <div style="
                    background-color: ${labelColor};
                    color: white;
                    font-size: 12px;
                    font-weight: bold;
                    padding: 2px 6px;
                    border-radius: 4px;
                    margin-bottom: 4px;
                ">
                    ${label}
                </div>
            ` : ""}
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
            iconSize: [40, 60], // Tambah tinggi karena ada label
            iconAnchor: [20, 60],
            popupAnchor: [0, -60]
        });
    };

    useEffect(() => {
        if (trackingPath?.length > 0) {
            polylines = L.polyline(trackingPath.map(t => [t.lat, t.lon]), { color: 'blue', weight: 2 }).addTo(map); // Add Polyline to the map
            map.fitBounds(polylines.getBounds()); // Zoom agar semua titik terlihat

            // Add markers for each point in the tracking path
            trackingPath.forEach((point, index) => {
                const isStart = index === 0;
                const isEnd = index === trackingPath.length - 1;

                const marker = L.marker([point.lat, point.lon], {
                    icon: createCustomIcon(point.image, point.case, point.initialName, isStart, isEnd)
                }).addTo(map);

                const googleMapsLink = `https://www.google.com/maps?q=${point.lat},${point.lon}`;

                marker.bindPopup(`
                    <div>
                        <strong>Point ${index + 1}</strong><br/>
                        [${point.lat}, ${point.lon}]<br/>
                        <a href="${googleMapsLink}" target="_blank" rel="noopener noreferrer">View on Google Maps</a>
                    </div>
                `);

                markers.push(marker); // Store marker in the array
            });
        }

        // if (geometry?.length > 0) {
        //     const decodedPolyline = polyline.decode(geometry);
        //     polylines = L.polyline(decodedPolyline, { color: 'red', weight: 2 }).addTo(map);
        //     map.fitBounds(polylines.getBounds());
        // }

        return () => {
            if (polylines) {
                map.removeLayer(polylines); // Remove polyline on unmount
            }
            // Remove markers on unmount
            markers.forEach(marker => {
                map.removeLayer(marker);
            });
        };
    }, [trackingPath, map]);

    return null;
};

export default TrackingRoute;