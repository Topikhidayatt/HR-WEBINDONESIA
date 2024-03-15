import React, { useEffect, useState } from "react";

import $ from 'jquery';
import _ from 'lodash';
import { Document, Page, pdfjs } from "react-pdf";
import { Button, Card, CardHeader, Modal, ModalBody, Row, Spinner } from "reactstrap";

import { Col, Icon, RSelect } from "../../../components/Component";

pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'

import '../../../utils/image-area-select';


const CoordinateModal = ({ modal, closeModal, document, coordinates, isLoading, onSubmit }) => {
    const [coordinate, setCoordinate] = useState({
        company: { x1: 0, x2: 0, y1: 0, y2: 0, llx: 0, lly: 0, urx: 0, ury: 0, page: 1 },
        employee: { x1: 0, x2: 0, y1: 0, y2: 0, llx: 0, lly: 0, urx: 0, ury: 0, page: 1 }
    });
    const [totalPage, setTotalPage] = useState(0);
    const [type, setType] = useState('company');

    const resetData = () => {
        setCoordinate({
            company: { x1: 0, x2: 0, y1: 0, y2: 0, llx: 0, lly: 0, urx: 0, ury: 0, page: 1 },
            employee: { x1: 0, x2: 0, y1: 0, y2: 0, llx: 0, lly: 0, urx: 0, ury: 0, page: 1 }
        });
    }

    useEffect(() => {
        if (modal) {
            if (!_.isEmpty(coordinates)) {
                function getCoordinates(entity) {
                    const entityCoordinates = coordinates?.[entity];

                    return {
                        x1: parseFloat(entityCoordinates?.visLLX) || 0,
                        x2: parseFloat(entityCoordinates?.visLLY) || 0,
                        y1: parseFloat(entityCoordinates?.visURX) || 0,
                        y2: parseFloat(entityCoordinates?.visURY) || 0,
                        llx: parseFloat(entityCoordinates?.lower_left_x) || 0,
                        lly: parseFloat(entityCoordinates?.lower_left_y) || 0,
                        urx: parseFloat(entityCoordinates?.upper_right_x) || 0,
                        ury: parseFloat(entityCoordinates?.upper_right_y) || 0,
                        page: parseInt(entityCoordinates?.page) || 0,
                    };
                }

                const company = getCoordinates('company');
                const employee = getCoordinates('employee');

                setCoordinate({ company, employee });

                setType('employee');
                setType('company');
            }
        } else {
            resetData();
        }
    }, [modal]);

    const loadSignImage = (pdfInfo) => {
        const existingSelect = $('#modal-body-pdf > div');
        if (existingSelect.eq(1).length != 0) {
            existingSelect.eq(1).remove();
            existingSelect.eq(2).remove();
        }

        const imageSign = new Image();

        imageSign.onload = () => {
            const signheight = imageSign.height;
            const signwidth = imageSign.width;

            $('.rendered canvas').imgAreaSelect({
                aspectRatio: signwidth + ':' + signheight,
                handles: true,
                show: true,
                parent: $('#modal-body-pdf'),
                zIndex: -2,
                borderWidth: 4,
                onSelectEnd: (_, selection) => {
                    let height = pdfInfo.height;
                    let width = pdfInfo.width;
                    let scale = width / (pdfInfo.originalWidth - 1);

                    let lowerLeftX = selection.x1 * scale;
                    let lowerLeftY = height - (selection.y2 * scale);
                    let upperRightX = selection.x2 * scale
                    let upperRightY = height - (selection.y1 * scale);
                    let diffX = Math.abs(lowerLeftX - upperRightX);
                    let diffY = Math.abs(lowerLeftY - upperRightY);

                    if (diffX < 1 && diffY < 1) {
                        $('.rendered canvas').imgAreaSelect({
                            x1: coordinate[type].x1,
                            y1: coordinate[type].y1,
                            x2: coordinate[type].x2,
                            y2: coordinate[type].y2,
                        });
                    } else {
                        setCoordinate({
                            ...coordinate,
                            [type]: {
                                x1: selection.x1,
                                x2: selection.x2,
                                y1: selection.y1,
                                y2: selection.y2,
                                llx: lowerLeftX,
                                lly: lowerLeftY,
                                urx: upperRightX,
                                ury: upperRightY,
                                page: coordinate[type].page
                            }
                        })
                    }
                }
            });

            let height = pdfInfo.height;
            let width = pdfInfo.width;
            let scale = width / (pdfInfo.originalWidth - 1);

            let x1 = 10;
            let x2 = 10 + 50;
            let y1 = pdfInfo.height - ((signheight * 50) / signwidth) - 10;
            let y2 = pdfInfo.height - 10;
            let lowerLeftX = x1 * scale;
            let lowerLeftY = height - (y2 * scale);
            let upperRightX = x2 * scale;
            let upperRightY = height - (y1 * scale);

            if (coordinate[type].x1 == 0 && coordinate[type].x2 == 0) {
                setCoordinate({
                    ...coordinate,
                    [type]: { x1, x2, y1, y2, llx: lowerLeftX, lly: lowerLeftY, urx: upperRightX, ury: upperRightY, page: 1 }
                });
            } else {
                x1 = coordinate[type].x1;
                x2 = coordinate[type].x2;
                y1 = coordinate[type].y1;
                y2 = coordinate[type].y2;

                lowerLeftX = x1 * scale;
                lowerLeftY = height - (y2 * scale);
                upperRightX = x2 * scale;
                upperRightY = height - (y1 * scale);

                setCoordinate({
                    ...coordinate,
                    [type]: {
                        x1, x2, y1, y2,
                        llx: lowerLeftX,
                        lly: lowerLeftY,
                        urx: upperRightX,
                        ury: upperRightY,
                        page: coordinate[type].page
                    },
                });
            }

            $('.rendered canvas').imgAreaSelect({ x1, x2, y1, y2 });

            var url = imageSign.src;
            $('.imgareaselect-selection').css({
                'background': 'url(' + url + ') center/100% 100% no-repeat'
            })
        }

        imageSign.src = 'http://localhost:8000/themes/default/img/meterai.png'
    }

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} id="modal-pdf" className="modal-dialog-centered" size="xl">
            <ModalBody id="modal-body-pdf">
                <a
                    href="#cancel"
                    onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                    }}
                    className="close"
                >
                    <Icon name="cross-sm"></Icon>
                </a>
                <div className="p-2">
                    <h5 className="subject">Document Stamp Coordinate</h5>
                    <Row className="mt-5">
                        <Col md="4">
                            <div className="form-group">
                                <label className="form-label">Stamp Type <sup className="text-danger fw-italic">*</sup></label>
                                <div className="form-control-wrap">
                                    <RSelect
                                        options={[
                                            { label: 'Company', value: 'company' },
                                            { label: 'Employee', value: 'employee' },
                                        ]}
                                        value={type == 'company' ? { label: 'Company', value: 'company' } : { label: 'Employee', value: 'employee' }}
                                        onChange={(val) => {
                                            const existingSelect = $('#modal-body-pdf > div');
                                            if (existingSelect.eq(1).length != 0) {
                                                existingSelect.eq(1).remove();
                                                existingSelect.eq(2).remove();
                                            }
                                            setType(val.value);
                                        }}
                                    />
                                </div>
                            </div>
                            <hr />
                            <div className="form-group">
                                <label className="form-label">Lower Left X</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    disabled={true}
                                    value={coordinate[type].llx}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Lower Left Y</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    disabled={true}
                                    value={coordinate[type].lly}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Upper Right Y</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    disabled={true}
                                    value={coordinate[type].ury}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Upper Right X</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    disabled={true}
                                    value={coordinate[type].urx}
                                />
                            </div>
                            <Button color="primary" className="btn-block" disabled={isLoading} onClick={() => onSubmit(coordinate)}>

                                {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                            </Button>
                        </Col>
                        <Col md="8">
                            <Card className='border shadow' id="img-selector">
                                <CardHeader>
                                    <div className="d-flex justify-between align-center">
                                        <div className="">
                                            <Button color="primary" className="btn-sm" disabled={coordinate[type].page == 1} onClick={() => setCoordinate({ ...coordinate, [type]: { ...coordinate[type], page: coordinate[type].page - 1 } })}>Previous</Button>
                                            <Button color="primary" className="btn-sm ms-2" disabled={coordinate[type].page == totalPage} onClick={() => setCoordinate({ ...coordinate, [type]: { ...coordinate[type], page: coordinate[type].page + 1 } })}>Next</Button>
                                        </div>
                                        <div>
                                            <span className="fw-bold">Page {coordinate[type].page}</span>
                                            <span className="fw-bold"> of {totalPage}</span>
                                        </div>
                                    </div>
                                </CardHeader>
                                <Document
                                    key={type}
                                    file={document}
                                    loading={
                                        <div className="react-pdf__Loader">
                                            <Spinner className="text-center" color="dark" />
                                        </div>
                                    }
                                    onLoadSuccess={(val) => setTotalPage(val.numPages)}
                                >
                                    <Page
                                        className="rendered"
                                        pageNumber={coordinate[type].page}
                                        renderTextLayer={false}
                                        renderAnnotationLayer={false}
                                        onLoadSuccess={loadSignImage}
                                    />
                                </Document>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </ModalBody>
        </Modal>
    );
};


export default CoordinateModal;
