import React from 'react'
import  { useLocation } from 'react-router-dom';
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

const EmployeeView = () => {
    const title = 'Detail Employee';
    const location = useLocation();
    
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
            Employee View
        </Block>
        </Content>
    </React.Fragment>
    )
}

export default EmployeeView;