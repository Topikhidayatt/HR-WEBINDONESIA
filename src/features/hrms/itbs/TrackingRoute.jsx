import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

const TrackingRoute = ({ trackingPath }) => {
    const map = useMap(); // Dapatkan objek peta
    let polylines; // Declare polyline variable
    let markers = []; // Declare markers array

    useEffect(() => {
        if (trackingPath?.length > 0) {
            polylines = L.polyline(trackingPath.map(t => [t.latitude, t.longitude]), { color: 'red', weight: 3 }).addTo(map); // Add Polyline to the map
            map.fitBounds(polylines.getBounds()); // Zoom agar semua titik terlihat


            // Coba atur height SVG utama setelah render
            setTimeout(() => {
                const svg = document.querySelector('.leaflet-overlay-pane svg');

                if (svg) {
                    const svgAttrHeight = svg.getAttribute('height'); // Ambil atribut height dari SVG
                    if (svgAttrHeight) {
                        svg.style.height = `${svgAttrHeight}px`;
                    }
                }
            }, 100); // Delay kecil agar SVG sempat dirender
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