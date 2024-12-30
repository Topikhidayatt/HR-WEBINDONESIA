import React from "react";
import { Card, Spinner } from "reactstrap";
import { ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "@components/Component";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

import './index.css';

import { useTaxPieceView1721Query } from "./taxPieceApi";

const Pph1721Detail = () => {
    const title = "1721 A1";
    const navigate = useNavigate();
    const location = useLocation();

    const { id } = location.state;
    const { data: document, isFetching } = useTaxPieceView1721Query(id);

    return (
        <>
            <Head title={title} />
            {
                isFetching ? (
                    <div className="d-flex justify-content-center my-5">
                        <Spinner color="dark"></Spinner>
                    </div>
                ) : (
                    <Content>
                        <BlockHead size="sm">
                            <BlockBetween>
                                <BlockHeadContent>
                                    <BlockTitle page>{title}</BlockTitle>
                                </BlockHeadContent>
                                <BlockHeadContent>
                                    <Button color="light" outline className="bg-white d-none d-sm-inline-flex" onClick={() => navigate(-1)}>
                                        <Icon name="arrow-left"></Icon>
                                        <span>Back</span>
                                    </Button>
                                </BlockHeadContent>
                            </BlockBetween>
                        </BlockHead>
                        <Block>
                            <Card className="justify-content-center">
                                <Document
                                    className="w-full"
                                    file={document}
                                    loading={
                                        <div className="react-pdf__Loader">
                                            <Spinner className="text-center" color="dark" />
                                        </div>
                                    }
                                >
                                    <Page
                                        className="rendered"
                                        pageNumber={1}
                                        renderTextLayer={false}
                                        renderAnnotationLayer={false}
                                        scale={2} // Apply zoom level here
                                    />
                                </Document>
                            </Card>
                        </Block>
                    </Content>
                )
            }
            <ToastContainer />
        </>
    );
};
export default Pph1721Detail;