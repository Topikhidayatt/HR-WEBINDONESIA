import React, { useEffect, useRef } from "react";
import SimpleBar from "simplebar-react";
import { Icon } from "@components/Component";

const NotificationDocumentView = ({
  mailData,
  toggleMessageView,
}) => {
  useEffect(() => { }, [mailData]);

  const messagesEndRef = useRef(null);

  return (
    <React.Fragment>
      {mailData && (
        <React.Fragment>
          <div className="nk-ibx-head">
            <div className="nk-ibx-head-actions">
              <ul className="nk-ibx-head-tools g-1">
                <li className="ms-n2" onClick={() => toggleMessageView()}>
                  <a href="#item" onClick={(ev) => ev.preventDefault()} className="btn btn-icon btn-trigger nk-ibx-hide">
                    <Icon name="arrow-left"></Icon>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <SimpleBar className="nk-ibx-reply nk-reply announcement-body" scrollableNodeProps={{ ref: messagesEndRef }}>
            <div className="nk-ibx-reply-head">
              <div style={{ width: '100%' }}>
                <h4 className="title text-center">{mailData?.notification_title}</h4>
                <span className='mt-5' dangerouslySetInnerHTML={{ __html: mailData.notification_description }}></span>
              </div>
            </div>
            <div className="nk-ibx-reply-group">
            </div>
          </SimpleBar>
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

export default NotificationDocumentView;
