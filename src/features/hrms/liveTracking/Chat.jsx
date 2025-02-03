import React, { useContext, useEffect, useState } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Popover, PopoverHeader, PopoverBody } from "reactstrap";

import { chatData } from "./ChatData";
import { ChatContext } from "./ChatContext";
import Head from "../../../layout/head/Head";
import { ChatAsideBody } from "./ChatAsideBody";
import ContentAlt from "../../../layout/content/ContentAlt";

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

let DefaultIcon = L.icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwNjZGRiIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgM2MxLjY2IDAgMyAxLjM0IDMgM3MtMS4zNCAzLTMgMy0zLTEuMzQtMy0zIDEuMzQtMyAzLTN6bTAgMTQuMmMtMi41IDAtNC43MS0xLjI4LTYtMy4yMi4wMy0xLjk5IDQtMy4wOCA2LTMuMDggMS45OSAwIDUuOTcgMS4wOSA2IDMuMDgtMS4yOSAxLjk0LTMuNSAzLjIyLTYgMy4yMnoiLz48L3N2Zz4=',
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const interactionOptions = {
  zoomControl: false,
  doubleClickZoom: true,
  closePopupOnClick: true,
  dragging: true,
  zoomSnap: true,
  zoomDelta: false,
  trackResize: false,
  touchZoom: true,
  scrollWheelZoom: true,
};

const Chat = () => {
  const [mainTab, setMainTab] = useState("Chats");
  const [selectedId, setSelectedId] = useState(1);
  const [filterTab, setFilterTab] = useState("messages");
  const [filteredChatList, setFilteredChatList] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [favState, setFavState] = useState(false);
  const [favFilter, setFavFilter] = useState([]);
  const [favFilterText, setFavFilterText] = useState("");
  const [mobileView, setMobileView] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [markerRef, setMarkerRef] = useState(null);

  const { chatState, fav } = useContext(ChatContext);

  const [chat, setChat] = chatState;
  const [favData] = fav;

  // Filtering users by search
  useEffect(() => {
    if (filterText !== "") {
      const filteredObject = chatData.filter((item) => {
        return item.name.toLowerCase().includes(filterText.toLowerCase());
      });
      setFilteredChatList([...filteredObject]);
    } else {
      setFilteredChatList([...chatData]);
    }
  }, [filterText, setFilteredChatList]);

  // Filtering favourite users by search
  useEffect(() => {
    if (favFilterText !== "") {
      const filteredObject = favData.filter((item) => {
        return item.name.toLowerCase().includes(favFilterText.toLowerCase()) && item.fav === false;
      });
      setFavFilter([...filteredObject]);
    } else {
      setFavFilter([]);
    }
  }, [favFilterText, favData]);

  const onInputChange = (e) => {
    setFilterText(e.target.value);
  };

  const favInputSearchChange = (e) => {
    setFavFilterText(e.target.value);
  };

  const chatItemClick = (id) => {
    let data = chat;
    const index = data.findIndex((item) => item.id === id);
    const dataSet = data.find((item) => item.id === id);
    if (dataSet.unread === true) {
      data[index].unread = false;
      setChat([...data]);
    }
    setSelectedId(id);
    if (window.innerWidth < 860) {
      setMobileView(true);
    }
  };

  const handleMarkerClick = (location) => {
    setSelectedLocation(location);
    setPopoverOpen(!popoverOpen);
  };

  return (
    <React.Fragment>
      <Head title="Chat / Messenger"></Head>
      <ContentAlt>
        <div className="nk-chat">
          <div className={`nk-chat-aside ${mobileView ? "has-aside" : ""}`}>
            <div className="nk-chat-aside-head">
            </div>
            <ChatAsideBody
              onInputChange={onInputChange}
              filteredChatList={filteredChatList}
              favState={favState}
              favFilter={favFilter}
              setFavFilter={setFavFilter}
              setFavState={setFavState}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              favInputSearchChange={favInputSearchChange}
              favFilterText={favFilterText}
              chatItemClick={chatItemClick}
              filterTab={filterTab}
            />
          </div>
          <div className="nk-chat-body">
            <MapContainer
              center={[-6.2088, 106.8456]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
              {...interactionOptions}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                position={[-6.2088, 106.8456]}
                ref={setMarkerRef}
                eventHandlers={{
                  click: () => handleMarkerClick([-6.2088, 106.8456]),
                }}
              >
                <Popup>
                  <h3>Current Location</h3>
                  <p>Latitude: -6.2088</p>
                  <p>Longitude: 106.8456</p>
                  <p>Address: Jl. Raya Kediri No. 1, Kediri, Jawa Timur</p>
                  <p>Time: 10:00 AM</p>
                  <p>Date: 2025-01-30</p>
                  <p>Temperature: 25°C</p>
                  <p>Humidity: 60%</p>
                  <p>Pressure: 1013 hPa</p>
                  <p>Wind Speed: 5 m/s</p>
                  <p>Wind Direction: 180°</p>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </ContentAlt>
    </React.Fragment>
  );
};

export default Chat;

