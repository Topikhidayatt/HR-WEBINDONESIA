import { useEffect, useState } from "react";

import { Icon } from "leaflet";
import DataTable from 'react-data-table-component';
import { MapContainer, Marker, Popup, TileLayer, Tooltip, useMap, useMapEvent } from 'react-leaflet'
import { Button, Card, CardBody, CardTitle, Col, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap";

import iconconnect from "./../activgps.png";
import Head from "../../../../layout/head/Head"
import Content from "../../../../layout/content/Content";
import SearchableDropdown from "../components/SearchableDropdown"
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle } from "../../../../components/Component";
import useAccess from "../../../../utils/access";
import AccessDenied from "../../../error/AccessDenied";

import '../itbs.css';
import "leaflet/dist/leaflet.css";

const Index = (args) => {
    const { canAccess } = useAccess();
    const [cordinatePeg, setData] = useState([]);
    const [valuePeg, setValuepeg] = useState([]);
    const [valueCit, setValuecit] = useState([]);
    const [valuePro, setValuepro] = useState([]);
    const [Zoom, setZoom] = useState(9);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const kota = [
        { "name": "Jakarta Selatan" },
        { "name": "Semarang" },
        { "name": "Cirebon" },
        { "name": "Malang" },


    ]
    const county = [
        { "name": "DKI Jakarta" },
        { "name": "Jawa Barat" },
        { "name": "Jawa Tengah" },
        { "name": "Jawa Timur" },

    ]
    const pegawai = [
        {
            "id": 4581,
            "nip": "208000004",
            "name": "SAYID PURWO HANDOKO",
            "email": null,
            "phone": null,
            "image": null,
            "company_group": "Business 3",
            "branch": "PIC Dedicate",
            "subbranch": null,
            "position": "Customers Employee Relation Staff"
        },
        {
            "id": 4881,
            "nip": "208100011",
            "name": "AMRAN SULARSO",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/Profile-4881-1705757937.jpg",
            "company_group": "Business 3",
            "branch": "Div. Business 3",
            "subbranch": null,
            "position": "Business Manager"
        },
        {
            "id": 5022,
            "nip": "219700004",
            "name": "YUKHA KAMILA",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/Profile-5022-1685031809.jpg",
            "company_group": "Finance & Tax",
            "branch": "Div. Finance & Tax",
            "subbranch": null,
            "position": "Finance Staff"
        },
        {
            "id": 5080,
            "nip": "208400015",
            "name": "ADITYA MIKLIMAR",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/8rs9lh6m5r7_1720152351984.jpg",
            "company_group": "Business Office Service",
            "branch": "Div. Office Service",
            "subbranch": null,
            "position": "Manpower Supply Manager"
        },
        {
            "id": 5084,
            "nip": "189600001",
            "name": "FAJAR DWI HARYANTO",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/photo_433ade2eb6f8a4cf747d00b74e7ac953.jpeg",
            "company_group": "Business Office Service",
            "branch": "Div. Office Service",
            "subbranch": null,
            "position": "Employee Contraction Permit Staff"
        },
        {
            "id": 5088,
            "nip": "209200048",
            "name": "AGUNG KURNIAWAN",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/bgodgd490q_1719533592569.JPG",
            "company_group": "Business 3",
            "branch": "PIC Dedicate",
            "subbranch": null,
            "position": "Customers Employee Relation Officer"
        },
        {
            "id": 5089,
            "nip": "209500066",
            "name": "M. RISANG ADHITYAPUTRA",
            "email": "risadhiya@gmail.com",
            "phone": "08998257850",
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/Profile-5089-1667438248.jpg",
            "company_group": "Business Office Service",
            "branch": "Div. Office Service",
            "subbranch": null,
            "position": "Manpower Supply Supervisor"
        },
        {
            "id": 5113,
            "nip": "218000001",
            "name": "DJONI TRIONO",
            "email": "korptehnik@gmail.com",
            "phone": "08121327126",
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/Profile-5113-1694478190.png",
            "company_group": "BKO",
            "branch": "Div. BKO",
            "subbranch": null,
            "position": "Koordinator Security"
        },
        {
            "id": 7094,
            "nip": "219800103",
            "name": "ALMADITHA HENRITA",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/dbelx6ptzmr_1724992555231.jpg",
            "company_group": "Business 3",
            "branch": "Div. Business 3",
            "subbranch": null,
            "position": "Manpower Supply Supervisor"
        },
        {
            "id": 7801,
            "nip": "219500145",
            "name": "DELLA MUTIA SARI",
            "email": null,
            "phone": null,
            "image": "https://is3.cloudhost.id/hrmsfiles/profile/yffkyrapqws_1719978302468.JPG",
            "company_group": "Business 3",
            "branch": "Div. Business 3",
            "subbranch": null,
            "position": "Manpower Supply Supervisor"
        }
    ]
    const columns = [
        {
            name: 'Nama Pegawai',
            selector: row => row.name,
            sortable: true,
        },
        {
            name: 'NIP',
            selector: row => row.nip,
        },
        {
            name: 'No Telepon',
            selector: row => row.phone,
            sortable: true,
        },
        {
            name: 'Email',
            selector: row => row.email,
            sortable: true,
        },

    ];

    const myIcon = new Icon({
        iconUrl: iconconnect,
        iconSize: [32, 32]
    });

    const MyComponent = () => {
        const map = useMapEvent({
            zoomend() { // zoom event (when zoom animation ended)
                const zoom = map.getZoom(); // get current Zoom of map
                setZoom(zoom);
            },
        });
        return false
    }


    const fetchData = () => {
        const myHeaders = new Headers();
        myHeaders.append("Accept", "application/json");
        myHeaders.append("token", "Bearer O8ou8qjPxYzXDLN2NZMXKA1pGyXeMpdb4JI6xKXmgpKQyTzC1LgxVAGDPV2rEZP");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow"
        };

        fetch("https://api.ugbm.co.id/api/v1/tracking/coordinate?&limit=500", requestOptions)
            .then((response) => response.text())
            .then((result) => {
                setData(JSON.parse(result).data.items);
            }

            )
            .catch((error) => console.error(error));


    };

    useEffect(() => {
        if (cordinatePeg.length === 0) {
            fetchData();

        } else {

            const interval = setInterval(() => {
                fetchData();

            }, 15000);

            return () => clearInterval(interval);
        }

    }, []);


    const MultipleMarkers = () => {
        const map = useMap();
        return cordinatePeg.map((coordinata, index) => {
            var lat = coordinata.trackings[coordinata.trackings.length - 1]?.latitude;
            var lng = coordinata.trackings[coordinata.trackings.length - 1]?.longitude;

            return <Marker eventHandlers={{
                click: () => {
                    map.setView(
                        [
                            lat,
                            lng
                        ],
                        15
                    );
                }
            }} key={index} position={
                [lat == undefined ? 0 : lat, lng == undefined ? 0 : lng]
            } icon={myIcon}>
                <Popup>
                    <div><img src={coordinata.image} width={100} height={100} /></div>
                    Cabang : {coordinata.branch}<br />
                    Jabatan : {coordinata.position}<br />
                    Email : {coordinata.email}<br />
                    Hp : {coordinata.phone}<br />

                </Popup>
                <MyComponent />
                {Zoom >= 10 ?
                    <Tooltip direction="top" offset={[0, -18]} opacity={1} permanent>
                        {coordinata.nip}
                    </Tooltip>
                    : null}
            </Marker>;
        });

    }

    let counter = 0;
    for (let i = 0; i < cordinatePeg.length; i++) {
        if (cordinatePeg[i].trackings.length == 0) {
            counter++;
        }
    }

    let counterAktif = 0;
    for (let i = 0; i < cordinatePeg.length; i++) {
        if (cordinatePeg[i].trackings.length != 0) {
            counterAktif++;
        }
    }

    return canAccess('actual_position_itbs_view') ? (
        <>
            <Head title="Actual Position ITBS" />
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h3" page>{'Actual Position ITBS'}</BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>

                <Block id="itbs">

                    <Modal size="lg" isOpen={show} toggle={handleClose} {...args}>
                        <ModalHeader toggle={handleClose}>Data Pegawai</ModalHeader>
                        <ModalBody>
                            <DataTable
                                columns={columns}
                                data={cordinatePeg}
                                pagination
                                highlightOnHover
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button color="primary" onClick={handleClose}>
                                Ok
                            </Button>{' '}
                            <Button color="secondary" onClick={handleClose}>
                                Cancel
                            </Button>
                        </ModalFooter>
                    </Modal>


                    <div className="header bg-gradient-info pb-8" id="itbs">
                        <>
                            <div className="header-body">
                                <Row className="mb-4">
                                    <Col lg="6" xl="3">
                                        <Card className="card-stats mb-4 mb-xl-0" onClick={handleShow}>
                                            <CardBody>
                                                <Row>
                                                    <div className="col">
                                                        <CardTitle tag="h5" className="text-uppercase text-muted mb-0" >
                                                            Total Pegawai (ESS)
                                                        </CardTitle>
                                                        <span className="h2 font-weight-bold mb-0">
                                                            <b>{Object.keys(cordinatePeg).length}</b> Orang
                                                        </span>
                                                    </div>
                                                    <Col className="col-auto">
                                                        <div className="icon icon-shape bg-primary text-white rounded-circle shadow">
                                                            <i className="fas fa-users" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <p className="mt-3 mb-0 text-muted text-sm">
                                                    <span className="text-success mr-2">
                                                        <i class="fas fa-sync-alt"></i>
                                                    </span>{" "}
                                                    <span className="text-nowrap">Update Now</span>
                                                </p>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                    <Col lg="6" xl="3">
                                        <Card className="card-stats mb-4 mb-xl-0">
                                            <CardBody>
                                                <Row>
                                                    <div className="col">
                                                        <CardTitle
                                                            tag="h5"
                                                            className="text-uppercase text-muted mb-0"
                                                        >
                                                            Pegawai ON GPS                                                </CardTitle>
                                                        <span className="h2 font-weight-bold mb-0"><b>{counterAktif}</b> Orang</span>
                                                    </div>
                                                    <Col className="col-auto">
                                                        <div className="icon icon-shape bg-green text-white rounded-circle shadow">
                                                            <i className="fas fa-users" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <p className="mt-3 mb-0 text-muted text-sm">
                                                    <span className="text-success mr-2">
                                                        <i class="fas fa-sync-alt"></i>
                                                    </span>{" "}
                                                    <span className="text-nowrap">Update Now</span>
                                                </p>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                    <Col lg="6" xl="3">
                                        <Card className="card-stats mb-4 mb-xl-0">
                                            <CardBody>
                                                <Row>
                                                    <div className="col">
                                                        <CardTitle
                                                            tag="h5"
                                                            className="text-uppercase text-muted mb-0"
                                                        >
                                                            Pegawai OFF GPS
                                                        </CardTitle>
                                                        <span className="h2 font-weight-bold mb-0"><b>{counter}</b> Orang</span>
                                                    </div>
                                                    <Col className="col-auto">
                                                        <div className="icon icon-shape bg-orange text-white rounded-circle shadow">
                                                            <i className="fas fa-users" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <p className="mt-3 mb-0 text-muted text-sm">
                                                    <span className="text-success mr-2">
                                                        <i class="fas fa-sync-alt"></i>
                                                    </span>{" "}
                                                    <span className="text-nowrap">Update Now</span>
                                                </p>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                    <Col lg="6" xl="3">
                                        <Card className="card-stats mb-4 mb-xl-0">
                                            <CardBody>
                                                <Row>
                                                    <div className="col">
                                                        <CardTitle
                                                            tag="h5"
                                                            className="text-uppercase text-muted mb-0"
                                                        >
                                                            Pegawai On Leave
                                                        </CardTitle>
                                                        <span className="h2 font-weight-bold mb-0">0 Orang</span>
                                                    </div>
                                                    <Col className="col-auto">
                                                        <div className="icon icon-shape bg-red text-white rounded-circle shadow">
                                                            <i className="fas fa-users" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <p className="mt-3 mb-0 text-muted text-sm">
                                                    <span className="text-success mr-2">
                                                        <i class="fas fa-sync-alt"></i>
                                                    </span>{" "}
                                                    <span className="text-nowrap">Update Now</span>
                                                </p>
                                            </CardBody>
                                        </Card>
                                    </Col>

                                    <Row className="mt-3">
                                        <div className="col-md-2 mb-3">
                                            <span className="">Filter By :</span>
                                            <SearchableDropdown
                                                options={pegawai}
                                                label="branch"
                                                className="customInput"
                                                isSearchable={pegawai.length != 0}
                                                id="id"
                                                selectedVal={valuePeg.length != 0 ? valuePeg?.branch : "Pilih Cabang..."}
                                                handleChange={(val) => setValuepeg(val)}
                                            /></div>

                                        <div className="col-md-2 mb-3">
                                            <span className="">Filter By :</span>

                                            <SearchableDropdown
                                                options={kota}
                                                label="name"
                                                className="customInput"
                                                isSearchable={kota.length != 0}
                                                id="id"
                                                selectedVal={valueCit.length != 0 ? valueCit?.name : "Pilih Kota..."}
                                                handleChange={(val) => setValuecit(val)}
                                            /></div>

                                        <div className="col-md-2 mb-3">
                                            <span className="">Filter By :</span>

                                            <SearchableDropdown
                                                options={county}
                                                label="name"
                                                className="customInput"
                                                isSearchable={county.length != 0}
                                                id="id"
                                                selectedVal={valuePro.length != 0 ? valuePro?.name : "Pilih Provinsi..."}
                                                handleChange={(val) => setValuepro(val)}
                                            />
                                        </div>
                                    </Row>
                                </Row>
                            </div>
                        </>
                    </div>

                    <Row>
                        <div className="col">
                            <Card className="shadow border-0">
                                <MapContainer style={{ width: "100%", height: "80vh" }}
                                    zoom={5}
                                    center={[-1.8469819783654087, 116.67756925700716]}
                                    scrollWheelZoom={false}
                                    fadeAnimation={true}
                                    markerZoomAnimation={true}>
                                    <TileLayer
                                        attribution='&copy;'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    <MultipleMarkers />
                                    {/* <Rectangle bounds={rectangle} pathOptions={blackOptions} /> */}

                                </MapContainer>
                            </Card>
                        </div>
                    </Row>
                </Block>
            </Content>
        </>
    ) : <AccessDenied />
}

export default Index