import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

const TrackingRoute = ({ trackingPath }) => {
    const map = useMap(); // Dapatkan objek peta
    let polyline; // Declare polyline variable
    let markers = []; // Declare markers array

    useEffect(() => {
        if (trackingPath?.length > 0) {
            polyline = L.polyline(trackingPath, { color: 'blue', weight: 2 }).addTo(map); // Add Polyline to the map
            map.fitBounds(polyline.getBounds()); // Zoom agar semua titik terlihat

            // Add markers for each point in the tracking path
            trackingPath.forEach((point, index) => {
                const marker = L.marker(point).addTo(map);
                marker.bindPopup(`Point ${index + 1}: [${point[0]}, ${point[1]}]`);
                markers.push(marker); // Store marker in the array
            });
        }

        return () => {
            if (polyline) {
                map.removeLayer(polyline); // Remove polyline on unmount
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