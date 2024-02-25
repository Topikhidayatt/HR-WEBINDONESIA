import React from 'react'
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle } from "../../../../components/Component";
import { useLocation } from 'react-router-dom';

const UserPrivilegesView = () => {
    const title = 'View Privileges';
    const location = useLocation();
    const item = location.state;

    return (
    <React.Fragment>
        <Head title={title}></Head>
        <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
                {title}
              </BlockTitle>
            </BlockHeadContent>
            <BlockHeadContent>

            </BlockHeadContent>
        </BlockBetween>
        </BlockHead>

        <Block>
            View Privileges
        </Block>
        </Content>
    </React.Fragment>
    );
}

export default UserPrivilegesView;