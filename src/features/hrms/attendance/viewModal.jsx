import L from "leaflet";
import moment from "moment";
import { Modal, ModalBody, Row } from "reactstrap";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { ButtonMap, Col, Icon, UserAvatar } from "@components/Component";

import { formatTime } from "../../../utils/helpers";
import { calculateCenterMaps, findUpper } from "../../../utils/utils";

import 'leaflet/dist/leaflet.css';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow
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

const ModalView = ({ open, data, closeModal }) => {

    return (
        <Modal isOpen={open} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
            <ModalBody>
                <a
                    href="#cancel"
                    onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                    }}
                    className="close"
                >
                    <Icon name="cross-sm"></Icon>
                </a>
                <div className="ps-2 pe-2">
                    <h5 className="title text-center">Attendance Summary</h5>
                    <Row className="mt-3">
                        {data.attendance_checkin_latitude && (
                            <>
                                <Col size="7" style={{ position: 'absolute' }}>
                                    <div style={{ height: '100%' }}>
                                        <MapContainer
                                            center={data.attendance_checkout_latitude == null ? { lat: data.attendance_checkin_latitude, lng: data.attendance_checkin_longitude } : calculateCenterMaps(data.attendance_checkin_latitude, data.attendance_checkin_longitude, data.attendance_checkout_latitude, data.attendance_checkout_longitude)}
                                            style={{ height: '500px' }}
                                            zoom={13}
                                            {...interactionOptions}
                                        >
                                            <TileLayer
                                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            />
                                            <ButtonMap
                                                title={"Check In"}
                                                className="btn btn-primary btn-sm w-90 text-center"
                                                marker={[data.attendance_checkin_latitude, data.attendance_checkin_longitude]}
                                                description="This is a custom description!"
                                            />
                                            {data.attendance_checkout_latitude && (
                                                <ButtonMap
                                                    title={"Check Out"}
                                                    className="btn btn-danger w-90 text-center btn-sm"
                                                    marker={[data.attendance_checkout_latitude, data.attendance_checkout_longitude]}
                                                    description="This is a custom description!"
                                                />
                                            )}
                                            <Marker position={[data.attendance_checkin_latitude, data.attendance_checkin_longitude]}>
                                                <Popup>
                                                    <span className="fw-bold">Clock In</span>: {`${data.attendance_checkin_latitude}, ${data.attendance_checkin_longitude}`}
                                                </Popup>
                                            </Marker>
                                            {data.attendance_checkout_latitude && (
                                                <Marker position={[data.attendance_checkout_latitude, data.attendance_checkout_longitude]}>
                                                    <Popup>
                                                        <span className="fw-bold">Clock Out</span>: {`${data.attendance_checkin_latitude}, ${data.attendance_checkin_longitude}`}
                                                    </Popup>
                                                </Marker>
                                            )}
                                        </MapContainer>
                                    </div>
                                </Col>
                                <Col size="5 text-center">
                                    <div className="text-center align-items-center justify-center d-flex">
                                        <UserAvatar
                                            style={{ height: '190px', width: '190px' }}
                                            theme="primary"
                                            className="sq xl"
                                            text={findUpper(data.employee_name)}
                                            image={data.attendance_image}
                                        />
                                    </div>
                                    <div className="mt-3 fw-bold">
                                        {data.employee_name} {`(${data.employee_nip})`}
                                    </div>
                                    <div className="fw-medium">
                                        {data.position_name}
                                    </div>
                                    <div className="project-details border-top mt-4 pt-1 mb-0 pb-0">
                                        <ul className="mb-0 pb-0">
                                            {data.attendance_date_out != null ? (
                                                <>
                                                    <li className="d-flex py-1 justify-between border-bottom">
                                                        <div>
                                                            <span className="me-1"><Icon name="calendar-alt" /></span>
                                                            <span>Attendance Date In</span>
                                                        </div>
                                                        <span>{moment(data.attendance_date, 'Y-MM-DD').format('dddd, DD MMMM Y')}</span>
                                                    </li>
                                                    <li className="d-flex py-1 justify-between border-bottom">
                                                        <div>
                                                            <span className="me-1"><Icon name="calendar-alt" /></span>
                                                            <span>Attendance Date Out</span>
                                                        </div>
                                                        <span>{moment(data.attendance_date_out, 'Y-MM-DD').format('dddd, DD MMMM Y')}</span>
                                                    </li>
                                                </>
                                            ) : (
                                                <li className="d-flex py-1 justify-between border-bottom">
                                                    <div>
                                                        <span className="me-1"><Icon name="calendar-alt" /></span>
                                                        <span>Attendance Date</span>
                                                    </div>
                                                    <span className="fw-bold">{moment(data.attendance_date, 'Y-MM-DD').format('dddd, DD MMMM Y')}</span>
                                                </li>
                                            )}
                                            <li className="d-flex mt-2 justify-between border-bottom pb-1">
                                                <div>
                                                    <span className="me-1"><Icon name="clock" /></span>
                                                    <span>Clock In</span>
                                                </div>
                                                <span className="fw-bold">{moment(data.attendance_in, 'HH:mm').format('hh:mm A')}</span>
                                            </li>
                                            <li className="d-flex mt-2 justify-between border-bottom pb-1">
                                                <div>
                                                    <span className="me-1"><Icon name="clock" /></span>
                                                    <span>Clock Out</span>
                                                </div>
                                                <span className="fw-bold">{data.attendance_out != null ? moment(data.attendance_out, 'HH:mm').format('hh:mm A') : '-'}</span>
                                            </li>
                                            {data.attendance_effective_hours != null && (
                                                <li className="d-flex mt-2 justify-between border-bottom pb-1">
                                                    <div>
                                                        <span className="me-1"><Icon name="clock" /></span>
                                                        <span className="fw-medium">Effective Hours</span>
                                                    </div>
                                                    <span className="fw-bold">{formatTime(data.attendance_effective_hours)}</span>
                                                </li>
                                            )}
                                            <li className="d-flex mt-2 justify-between border-bottom pb-1">
                                                <div>
                                                    <span className="me-1"><Icon name="clock" /></span>
                                                    <span>Late</span>
                                                </div>
                                                <span className="fw-bold">{data.attendance_late > 0 ? formatTime(data.attendance_late) : '-'}</span>
                                            </li>
                                        </ul>
                                    </div>
                                </Col>
                            </>
                        )}
                    </Row>
                </div>
            </ModalBody>
        </Modal >
    );
};
export default ModalView;
