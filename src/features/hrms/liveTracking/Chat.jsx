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
  iconUrl: icon,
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
        <div className="nk-chat border-left">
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
                  <h4 className="mb-3">Abu bin Ishtiak</h4>
                  <div className="mb-1">Latitude: -6.2088</div>
                  <div className="mb-1">Longitude: 106.8456</div>
                  <div className="mb-1">Address: Jl. Raya Kediri No. 1, Kediri, Jawa Timur</div>
                  <div className="mb-1">Time: 10:00 AM</div>
                  <div className="mb-1">Date: 2025-01-30</div>
                  <div className="mb-1">Temperature: 25°C</div>
                  <div className="mb-1">Humidity: 60%</div>
                  <div className="mb-1">Pressure: 1013 hPa</div>
                  <div className="mb-1">Wind Speed: 5 m/s</div>
                  <div className="mb-1">Wind Direction: 180°</div>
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

