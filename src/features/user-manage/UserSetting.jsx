import React, { useEffect, useState } from "react";

import { Card, UncontrolledAlert } from "reactstrap";

import Head from "../../layout/head/Head";
import UserProfileAside from "./UserProfileAside";
import Content from "../../layout/content/Content";
import ChangePasswordModal from "./ChangePasswordModal";
import { useUserChangePasswordMutation } from "../hrms/settings/users/userApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "../../components/Component";

const UserProfileSettingPage = () => {
  const [sm, updateSm] = useState(false);
  const [mobileView, setMobileView] = useState(false);
  const [modal, setModal] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);

  const [changePasswordApi] = useUserChangePasswordMutation();
  const [alert, setAlert] = useState({ type: '', message: '', open: false });

  // function to change the design view under 990 px
  const viewChange = () => {
    if (window.innerWidth < 990) {
      setMobileView(true);
    } else {
      setMobileView(false);
      updateSm(false);
    }
  };

  const handleSubmit = async (sData) => {
    try {
      setIsLoadingData(true);

      await changePasswordApi({
        password: sData.password,
      }).unwrap();

      setAlert({
        open: true,
        message: 'Password Has Been Changed',
        type: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error?.data?.message || error.message || 'Internal Server Error',
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      setModal(false);
    }
  }

  useEffect(() => {
    viewChange();
    window.addEventListener("load", viewChange);
    window.addEventListener("resize", viewChange);
    document.getElementsByClassName("nk-header")[0].addEventListener("click", function () {
      updateSm(false);
    });
    return () => {
      window.removeEventListener("resize", viewChange);
      window.removeEventListener("load", viewChange);
    };
  }, []);

  return (
    <React.Fragment>
      <Head title="User List - Profile"></Head>
      <Content>
        {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
          <Icon name="check-circle" />
          {alert.message}
        </UncontrolledAlert>}
        <Card className="card-bordered">
          <div className="card-aside-wrap">
            <div
              className={`card-aside card-aside-left user-aside toggle-slide toggle-slide-left toggle-break-lg ${sm ? "content-active" : ""
                }`}
            >
              <UserProfileAside updateSm={updateSm} sm={sm} />
            </div>
            <div className="card-inner card-inner-lg">
              {sm && mobileView && <div className="toggle-overlay" onClick={() => updateSm(!sm)}></div>}
              <BlockHead size="lg">
                <BlockBetween>
                  <BlockHeadContent>
                    <BlockTitle tag="h4">Security Settings</BlockTitle>
                    <BlockDes>
                      <p>These settings will help you to keep your account secure.</p>
                    </BlockDes>
                  </BlockHeadContent>
                  <BlockHeadContent className="align-self-start d-lg-none">
                    <Button
                      className={`toggle btn btn-icon btn-trigger mt-n1 ${sm ? "active" : ""}`}
                      onClick={() => updateSm(!sm)}
                    >
                      <Icon name="menu-alt-r"></Icon>
                    </Button>
                  </BlockHeadContent>
                </BlockBetween>
              </BlockHead>

              <Block>
                <Card className="card-bordered">
                  <div className="card-inner-group">
                    <div className="card-inner">
                      <div className="between-center flex-wrap g-3">
                        <div className="nk-block-text">
                          <h6>Change Password</h6>
                          <p>Set a unique password to protect your account.</p>
                        </div>
                        <div className="nk-block-actions flex-shrink-sm-0">
                          <ul className="align-center flex-wrap flex-sm-nowrap gx-3 gy-2">
                            <li className="order-md-last">
                              <Button color="primary" onClick={() => setModal(true)}>Change Password</Button>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Block>
            </div>
          </div>
        </Card>

        <ChangePasswordModal modal={modal} closeModal={() => setModal(false)} isLoading={isLoadingData} onSubmit={handleSubmit} />
      </Content>
    </React.Fragment>
  );
};

export default UserProfileSettingPage;
