import React, { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

function Location(props) {
    const helpDivRef = useRef(null);
    const map = useMap();

    useEffect(() => {
        const MapHelp = L.Control.extend({
            onAdd: (map) => {
                const helpDiv = L.DomUtil.create("button", "");
                helpDivRef.current = helpDiv;
                helpDiv.innerHTML = props.title;
                helpDiv.className = props.className;

                helpDiv.addEventListener("click", () => {
                    map.setView(props.marker, 20);
                });

                return helpDiv;
            }
        });

        const control = new MapHelp({ position: "topright" });

        control.addTo(map);

        return () => {
            helpDivRef.current.remove();
        };
    }, [map, props]);

    return null;
}

export default Location;
