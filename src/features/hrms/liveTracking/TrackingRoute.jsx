import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import polyline from "@mapbox/polyline";


const TrackingRoute = ({ trackingPath, geometry }) => {
    const map = useMap(); // Dapatkan objek peta
    let polylines; // Declare polyline variable
    let markers = []; // Declare markers array

    useEffect(() => {
        if (trackingPath?.length > 0) {
            polylines = L.polyline(trackingPath, { color: 'blue', weight: 2 }).addTo(map); // Add Polyline to the map
            map.fitBounds(polylines.getBounds()); // Zoom agar semua titik terlihat

            // Add markers for each point in the tracking path
            // trackingPath.forEach((point, index) => {
            //     const marker = L.marker(point).addTo(map);
            //     marker.bindPopup(`Point ${index + 1}: [${point[0]}, ${point[1]}]`);
            //     markers.push(marker); // Store marker in the array
            // });
        }

        if (geometry?.length > 0) {
            const decodedPolyline = polyline.decode(geometry);
            polylines = L.polyline(decodedPolyline, { color: 'red', weight: 2 }).addTo(map);
            map.fitBounds(polylines.getBounds());
        }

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