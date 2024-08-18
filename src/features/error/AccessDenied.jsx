import Head from "../../layout/head/Head"
import Content from "../../layout/content/Content"
import { BlockBetween, BlockHead, BlockHeadContent, BlockTitle } from "../../components/Component"

const AccessDenied = () => {
    return (
        <>
            <Head title="Access Denied" />
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle page>Access Denied</BlockTitle>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>
            </Content>
        </>
    )
}

export default AccessDenied;