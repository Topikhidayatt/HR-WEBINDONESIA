import React, { useContext, useEffect, useState } from "react";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import { Card, Modal, ModalBody, Badge, Nav, NavItem, NavLink, TabContent, TabPane, UncontrolledDropdown, DropdownMenu, DropdownItem, DropdownToggle } from "reactstrap";
import {
  Button,
  Block,
  BlockBetween,
  BlockDes,
  BlockHead,
  BlockContent,
  BlockHeadContent,
  BlockTitle,
  Icon,
  Col,
  Row,
  OverlineTitle,
  Sidebar,
  UserAvatar,
  PreviewCard
} from "../../../components/Component";
import { useNavigate, useLocation } from "react-router-dom";
import { findUpper, todaysDate, monthNames, currentTime } from "../../../utils/Utils";
import { notes, userData } from "./UserData";
import classnames from "classnames";
import ContactTab from "./ContactTab";
import BranchTab from "./BranchTab";
import NavTabs from "./NavTabs";
import GroupTab from "./GroupTab";
import PositionTab from "./PositionTab";
import PayrollTab from "./PayrollTab";
import LeaveTab from "./LeaveTab";
import ContractTab from "./ContractTab";
import ScheduleTab from "./ScheduleTab";

const CompanyView = ({ match }) => {
  const data = userData;
  const location = useLocation();
  const [activeTab , setActiveTab] = useState("tab-contact");

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const [sm, updateSm] = useState(false);
  const [sideBar, setSidebar] = useState(false);
  const [user, setUser] = useState();
  const [noteData, setNoteData] = useState(notes);
  const [addNoteModal, setAddNoteModal] = useState(false);
  const [addNoteText, setAddNoteText] = useState("");
  const navigate = useNavigate();

  let userId = location.state.id;
  let companyName = location.state.name;

  // grabs the id of the url and loads the corresponding data
  useEffect(() => {
    const id = userId;
    console.log(companyName)
    if (id !== undefined || null || "") {
      let spUser = data.find((item) => item.id === Number(id));
      setUser(spUser);
    } else {
      setUser(data[0]);
    }
  }, [userId, data]);

  // function to toggle sidebar
  const toggle = () => {
    setSidebar(!sideBar);
  };

  // delete a note
  const deleteNote = (id) => {
    let defaultNote = noteData;
    defaultNote = defaultNote.filter((item) => item.id !== id);
    setNoteData(defaultNote);
  };

  const submitNote = () => {
    let submitData = {
      id: Math.random(),
      text: addNoteText,
      date: `${monthNames[todaysDate.getMonth()]} ${todaysDate.getDate()}, ${todaysDate.getFullYear()}`,
      time: `${currentTime()}`,
      company: "Softnio",
    };
    setNoteData([...noteData, submitData]);
    setAddNoteModal(false);
    setAddNoteText("");
  };

  return (
    <React.Fragment>
      <Head title="Company Detail"></Head>
      {user && (
        <Content>
          <BlockHead size="sm">
            <Block>
              <BlockHeadContent>
                <Button
                color="light"
                outline
                className="bg-white d-none d-sm-inline-flex"
                onClick={() => navigate(-1)}
                >
                <Icon name="arrow-left"></Icon>
                <span>Back</span>
                </Button>
                <a
                href="#back"
                onClick={(ev) => {
                    ev.preventDefault();
                    navigate(-1);
                }}
                className="btn btn-icon btn-outline-light bg-white d-inline-flex d-sm-none"
                >
                <Icon name="arrow-left"></Icon>
                </a>                
              </BlockHeadContent>
              
            </Block>
          </BlockHead>

          <Block>
            <Row className="gx-2">
            <Col sm="12" md="3" className="mb-sm-2">
                <Card className="card-bordered">
                <div className="card-inner">
                    <div className="user-card align-items-start">
                        <UserAvatar className="sq md" theme="primary" text={findUpper(user.name)} />
                        <div className="user-info">
                        <h5>{companyName}</h5>
                        <span className="sub-text text-black">ID: COM022</span>
                        </div>
                        <div className="user-action">
                        <UncontrolledDropdown>
                        <DropdownToggle
                            tag="a"
                            className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                        >
                            <Icon name="more-h"></Icon>
                        </DropdownToggle>
                        <DropdownMenu end>
                            <ul className="link-list-opt no-bdr">
                            <li onClick={() => onEditClick(item.id)}>
                                <DropdownItem
                                tag="a"
                                href="#edit"
                                onClick={(ev) => {
                                    ev.preventDefault();
                                }}
                                >
                                <Icon name="edit"></Icon>
                                <span>Edit</span>
                                </DropdownItem>
                            </li>
                            {true && (
                                <li onClick={() => completeProject(item.id)}>
                                <DropdownItem
                                    tag="a"
                                    href="#markasdone"
                                    onClick={(ev) => {
                                    ev.preventDefault();
                                    }}
                                >
                                    <Icon name="cross-round"></Icon>
                                    <span>Delete</span>
                                </DropdownItem>
                                </li>
                            )}
                            </ul>
                        </DropdownMenu>
                        </UncontrolledDropdown>
                        </div>
                    </div>
                </div>
            
                <div className="card-inner border-top">
                    <Row className="g-3">
                        <Col sm="6">
                        <span className="sub-text">Email:</span>
                        <span className="fw-bold">{user.email}</span>
                        </Col>
                        <Col sm="6">
                        <span className="sub-text">Phone:</span>
                        <span className="fw-bold">021 123232323</span>
                        </Col>
                        <Col sm="6">
                        <span className="sub-text">Mobile:</span>
                        <span className="fw-bold">0811 1111 1111</span>
                        </Col>
                        <Col sm="6">
                        <span className="sub-text">Fax:</span>
                        <span className="fw-bold">021 123123123</span>
                        </Col>
                        <Col sm="6">
                        <span className="sub-text">City:</span>
                        <span className="fw-bold">Jakarta Timur</span>
                        </Col>
                        <Col sm="6">
                        <span className="sub-text">Province:</span>
                        <span className="fw-bold">DKI Jakarta</span>
                        </Col>
                        <Col size="12">
                            <span className="sub-text">Address:</span>
                            <span className="fw-bold">Wisma Staco Lt. 2, Jalan Raya Casablanca, Rt.4/rw.12, Menteng Dalam, South Jakarta City, Jakarta, Indonesia</span>
                        </Col>
                    </Row>
                </div>
                </Card>
            </Col>
            <Col sm="12" md="9">
            <Card className="card-bordered">
              <div className="card-aside-wrap" id="user-detail-block">
                <div className="card-content">
                
                <NavTabs activeTab={activeTab} toggleTab={toggleTab} />

                  <div className="card-inner">
                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="tab-contact">
                            <ContactTab />
                        </TabPane>
                        <TabPane tabId="tab-branch">
                            <BranchTab />
                        </TabPane>
                        <TabPane tabId="tab-group">
                            <GroupTab />
                        </TabPane>
                        <TabPane tabId="tab-position">
                            <PositionTab />
                        </TabPane>
                        <TabPane tabId="tab-payroll">
                            <PayrollTab />
                        </TabPane>
                        <TabPane tabId="tab-leave">
                            <LeaveTab />
                        </TabPane>
                        <TabPane tabId="tab-contract">
                            <ContractTab />
                        </TabPane>
                        <TabPane tabId="tab-schedule">
                            <ScheduleTab />
                        </TabPane>
                    </TabContent>
                  </div>
                </div>

                <Modal
                  isOpen={addNoteModal}
                  toggle={() => setAddNoteModal(false)}
                  className="modal-dialog-centered"
                  size="lg"
                >
                  <ModalBody>
                    <a
                      href="#cancel"
                      onClick={(ev) => {
                        ev.preventDefault();
                        setAddNoteModal(false);
                        setAddNoteText("");
                      }}
                      className="close"
                    >
                      <Icon name="cross-sm"></Icon>
                    </a>
                    <div className="p-2">
                      <h5 className="title">Add Admin Note</h5>
                      <div className="mt-4 mb-4">
                        <textarea
                          defaultValue={addNoteText}
                          className="form-control no-resize"
                          onChange={(e) => setAddNoteText(e.target.value)}
                        />
                      </div>
                      <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                        <li>
                          <Button color="primary" size="md" type="submit" onClick={submitNote}>
                            Add Note
                          </Button>
                        </li>
                        <li>
                          <Button onClick={() => setAddNoteModal(false)} className="link link-light">
                            Cancel
                          </Button>
                        </li>
                      </ul>
                    </div>
                  </ModalBody>
                </Modal>
              </div>
            </Card>
          </Col>
          </Row>
          </Block>
        </Content>
      )}
    </React.Fragment>
  );
};
export default CompanyView;
