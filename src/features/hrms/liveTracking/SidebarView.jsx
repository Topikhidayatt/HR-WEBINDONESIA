import { Badge, Button } from "reactstrap";
import SimpleBar from "simplebar-react";
import { Icon, UserAvatar } from "../../../components/Component";
import moment from "moment";
import { findUpper } from "../../../utils/utils";

const SidebarView = ({ tracking, handleCloseViewRoute }) => {

    return (
        <SimpleBar className="nk-chat-aside-body border-right border-left">
            <div className="nk-chat-aside-head d-flex flex-column justify-content-start align-items-start">
                <div className="nk-chat-aside-head-title">
                    <Button
                        color="light"
                        outline
                        className="bg-white d-none d-sm-inline-flex"
                        onClick={() => handleCloseViewRoute()}
                    >
                        <Icon name="arrow-left"></Icon>
                        <span>Back</span>
                    </Button>
                </div>

                <div className="mt-4 w-100">
                    <div className="project-head d-flex justify-between align-item-start">
                        <div className="project-title">
                            <UserAvatar
                                className="sq md"
                                theme="primary"
                                image={!tracking?.employee_image.includes('profile/null') ? tracking?.employee_image : null}
                                text={findUpper(tracking?.employee_name)}
                            />
                            <div className="project-info">
                                <h6 className="title">{tracking?.employee_name}</h6>
                                <span className="sub-text">NIP: {tracking?.employee_nip}</span>
                                <div>
                                    <Badge className="badge-dim me-1" color="primary">
                                        <span>{tracking?.position?.position_name}</span>
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                        <ul className="mb-0 pb-0">
                            <li className="d-flex border-bottom pb-1">
                                <span className="me-2"><Icon name="mobile"></Icon></span>
                                <span>{tracking?.employee_phone ?? '-'}</span>
                            </li>
                            <li className="d-flex  py-1">
                                <span className="me-2"><Icon name="mail"></Icon></span>
                                <span>{tracking?.employee_email ?? '-'}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="divider" style={{ marginTop: '10px' }}></div>

            <div className="nk-chat-list">
                <div className="timeline mb-5">
                    <h6 className="timeline-head mb-3">Tracked Location</h6>
                    <ul className="timeline-list">
                        {tracking?.trackings?.map((tracking, index) => (
                            <li className="timeline-item" key={index}>
                                <div className="timeline-status bg-primary"></div>
                                <div className="timeline-date">
                                    <div>
                                        <div>{moment(tracking?.created_at).format('HH:mm')}</div>
                                        <div className="mt-1 fw-bold" style={{ fontWeight: 'bold !important;' }}>Point {index + 1}</div>
                                    </div>
                                    <Icon name="alarm-alt"></Icon>
                                </div>
                                <div className="timeline-data">
                                    <h6 className="timeline-title">Location Update</h6>
                                    <div className="timeline-des">
                                        <p>Lat: {tracking?.latitude}, Long: {tracking?.longitude}</p>
                                        <span className="time">{moment(tracking?.created_at).fromNow()}</span>
                                    </div>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${tracking?.latitude},${tracking?.longitude}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        view on google maps
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </SimpleBar>
    )
}

export default SidebarView;