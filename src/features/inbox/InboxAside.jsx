import React, { useEffect, useState } from "react";
import SimpleBar from "simplebar-react";
import InboxForm from "./InboxForm";
import { Icon } from "../../components/Component";
import {
  Badge
} from "reactstrap";
import { useSelector } from "react-redux";
import { memoizedUserSelector } from '../../store/reducers/authSlice';

const InboxAside = ({
  navData,
  currentTab,
  aside,
  setAside,
  setCurrentTab,
  unreadData,
}) => {
  const [composeModal, setComposeModal] = useState(false);
  const [composeMail, setComposeMail] = useState("");

  const user = useSelector(memoizedUserSelector);

  const getTabDataNum = (tab) => {
    // if (tab !== "All Mails" && tab !== "Trash" && tab !== "Archive" && tab !== "Draft") {
    //   let defaultData = data.filter(
    //     (item) =>
    //       item.message.meta[tab.toLowerCase()] === true &&
    //       item.message.meta.trash !== true &&
    //       item.message.meta.archive !== true &&
    //       item.message.meta.unread !== true
    //   );
    //   return defaultData.length;
    // } else if (tab === "Draft") {
    //   let defaultData = data.filter(
    //     (item) =>
    //       item.message.meta.draft === true && item.message.meta.trash !== true && item.message.meta.archive !== true
    //   );
    //   return defaultData.length;
    // } else if (tab === "Archive") {
    //   let defaultData = data.filter((item) => item.message.meta.archive === true);
    //   return defaultData.length;
    // } else if (tab === "Trash") {
    //   let defaultData = data.filter((item) => item.message.meta.trash === true);
    //   return defaultData.length;
    // } else {
      // return data.length;
    // }
  };

  return (
    <div className={`nk-ibx-aside toggle-screen-lg ${aside ? "content-active" : ""}`}>
      <div className="nk-ibx-head">
        <h5 className="mb-0">Messages</h5>
        <a
          href="#toggle"
          onClick={(ev) => {
            ev.preventDefault();
            setComposeMail("");
            setComposeModal(true);
          }}
          className="link link-primary"
        >
          <Icon name="plus"></Icon> <span>Create</span>
        </a>
      </div>
      <SimpleBar className="nk-ibx-nav">
        <React.Fragment>
          <ul className="nk-ibx-menu">
            {/* {navData.map((item) => (item?.privilege == null || user?.privileges.includes(item?.privilege)) && ( */}
            {navData.map((item) => (
              <li className={currentTab === item.component ? "active" : ""} key={item.component}>
                <a
                  className="nk-ibx-menu-item"
                  href="#menu-item"
                  onClick={(ev) => {
                    ev.preventDefault();
                    setCurrentTab(item.component);
                    setAside(false);
                  }}
                >
                  <Icon name={item?.icon}></Icon>
                  <span className="nk-ibx-menu-text">{item?.name}</span>
                  {item?.unread > 0 && (
                    <Badge color={item?.badge?.theme} pill>{item?.unread}</Badge>
                  )}
                </a>
              </li>
            ))}
          </ul>
          {/* <div className="nk-ibx-nav-head">
            <h6 className="title">Label</h6>
            <a
              className="link"
              href="#add"
              onClick={(ev) => {
                ev.preventDefault();
                setLabelModal({...labelModal, add:true});
              }}
            >
              <Icon name="plus-c"></Icon>
            </a>
          </div>
          <ul className="nk-ibx-label">
            {labels.map((item) => (
              <li key={item.id}>
                <a
                  href="#select"
                  onClick={(ev) => {
                    ev.preventDefault();
                    setFilterLabel(item.text);
                  }}
                >
                  <span className={`nk-ibx-label-dot dot dot-xl dot-label bg-${item.color}`}></span>
                  <span className="nk-ibx-label-text">{item.text}</span>
                </a>
                <UncontrolledDropdown>
                  <DropdownToggle
                    tag="a"
                    href="#item"
                    onClick={(ev) => ev.preventDefault()}
                    className="dropdown-toggle"
                  >
                    <Icon name="more-v"></Icon>
                  </DropdownToggle>
                  <DropdownMenu end className="dropdown-menu-sm">
                    <ul className="link-list-opt no-bdr">
                      <li>
                        <DropdownItem
                          tag="a"
                          href="#item"
                          onClick={(ev) => {
                            ev.preventDefault();
                            onLabelEditClick(item.id);
                          }}
                        >
                          <span>Edit Label</span>
                        </DropdownItem>
                      </li>
                      <li>
                        <DropdownItem
                          tag="a"
                          href="#item"
                          onClick={(ev) => {
                            ev.preventDefault();
                            deleteLabel(item.id);
                          }}
                        >
                          <span>Remove Label</span>
                        </DropdownItem>
                      </li>
                      <li className="divider"></li>
                    </ul>
                    <ul className="link-check">
                      <li>
                        <DropdownItem tag="a" href="#item" onClick={(ev) => ev.preventDefault()}>
                          Show if unread
                        </DropdownItem>
                      </li>
                      <li className="active">
                        <DropdownItem tag="a" href="#item" onClick={(ev) => ev.preventDefault()}>
                          Show
                        </DropdownItem>
                      </li>
                      <li>
                        <DropdownItem tag="a" href="#item" onClick={(ev) => ev.preventDefault()}>
                          Hide
                        </DropdownItem>
                      </li>
                    </ul>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </li>
            ))}
          </ul> */}
        </React.Fragment>
      </SimpleBar>
      <InboxForm
        toggleModal={setComposeModal}
        composeMail={composeMail}
        composeState={composeModal}
        draftData={{ subject: "", message: "" }}
      />
      {/* <LabelFormModal modal={labelModal.add} modalAction="add" formData={labelFormData} setFormData={setLabelFormData} closeModal={onLabelFormCancel} onSubmit={onLabelFormSubmit} />
      <LabelFormModal modal={labelModal.edit} modalAction="edit" formData={editLabelFormData} setFormData={setEditLabelFormData} closeModal={onLabelFormCancel} onSubmit={onLabelEditFormSubmit} /> */}
      
    </div>
  );
};

export default InboxAside;
