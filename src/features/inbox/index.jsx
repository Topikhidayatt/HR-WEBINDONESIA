import React, { useState, useEffect } from "react";
import Head from "@layout/head/Head";
import ContentAlt from "@layout/content/ContentAlt";
import InboxAside from "./InboxAside";
import InboxMessagesBody from "./messages";
import InboxOvertimeBody from "./overtime";
import InboxLeaveBody from "./leave";
import InboxPermitBody from "./permit";
import InboxEditProfileBody from "./editprofile";
import InboxEmployeeUpdateBody from "./employeeupdate";
import InboxRequisitionBody from "./requisition";
import InboxEmployeeNew from "./employeenew";
import InboxDeactivateBody from "./deactivate";
import InboxReactivateBody from "./reactivate";
import InboxReimbursementBody from "./reimbursement";
import InboxLoanBody from "./loan";

const Inbox = () => {
  const [currentTab, setCurrentTab] = useState("InboxMessages");
  const [aside, setAside] = useState(false);

  useEffect(() => {}, [currentTab]); // eslint-disable-line react-hooks/exhaustive-deps

  // Resizes
  useEffect(() => {
    resizeFunc();
    window.addEventListener("resize", resizeFunc);
    return () => {
      window.removeEventListener("resize", resizeFunc);
    };
  }, []);

  const resizeFunc = () => {
    setAside(false);
  };

  return (
    <React.Fragment>
      <Head title="Inbox"></Head>
      <ContentAlt>
        <div className="nk-ibx">
          <InboxAside
            aside={aside}
            setAside={setAside}
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
          />
          {aside && <div className="toggle-overlay" onClick={() => setAside(!aside)}></div>}
          {currentTab === 'InboxMessages' && (
            <InboxMessagesBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxOvertime' && (
            <InboxOvertimeBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxLeave' && (
            <InboxLeaveBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxPermit' && (
            <InboxPermitBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxEditProfile' && (
            <InboxEditProfileBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxEmployeeNew' && (
            <InboxEmployeeNew
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxEmployeeUpdate' && (
            <InboxEmployeeUpdateBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxRequisition' && (
            <InboxRequisitionBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxDeactivate' && (
            <InboxDeactivateBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxReactivate' && (
            <InboxReactivateBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxReimbursement' && (
            <InboxReimbursementBody
              aside={aside}
              setAside={setAside}
            />
          )}
          {currentTab === 'InboxLoan' && (
            <InboxLoanBody
              aside={aside}
              setAside={setAside}
            />
          )}
        </div>
      </ContentAlt>
    </React.Fragment>
  );
};

export default Inbox;
