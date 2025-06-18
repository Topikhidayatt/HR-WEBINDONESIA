import { useEffect, useRef, useState } from "react";

import axios from "axios";
import moment from "moment";
import { Icon } from "leaflet";
import DatePicker from "react-datepicker";
import { FeatureGroup, MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { Button, Card, CardBody, CardHeader, Col, Form, FormGroup, Row } from "reactstrap";

import iconconnect from "./../activgps.png";
import TrackingRoute from "../TrackingRoute";
import Head from "../../../../layout/head/Head"
import iconstart from "./../person-walking.png";
import useAccess from "../../../../utils/access";
import AccessDenied from "../../../error/AccessDenied";
import Content from "../../../../layout/content/Content";
import SearchableDropdown from "../components/SearchableDropdown"
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle } from "../../../../components/Component";

import '../itbs.css';
import "leaflet/dist/leaflet.css";

const Index = (args) => {
    const { canAccess } = useAccess();

    const [dataPeg, setData] = useState([]);
    const [pegawai, setPegawai] = useState([]);
    const [currentGMTTime, setCurrentGMTTime] = useState('');

    const [loading, setLoading] = useState(false);
    const mapRef = useRef();

    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setendDate] = useState(new Date());
    const [value, setValue] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [show, setShow] = useState(true);
    const handleClose = () => setShow(false);
    const persStart = new Icon({
        iconUrl: iconstart,
        iconSize: [30, 30]
    });

    const myIcon = new Icon({
        iconUrl: iconconnect,
        iconSize: [32, 32]
    });


    // Fungsi untuk mendapatkan alamat berdasarkan latitude dan longitude
    const getAddressFromLatLng = async (lat, lng) => {
        const apiKey = '31fea392ac27478bb24c52c9de1f1d0f'; // Ganti dengan API Key Anda
        const url = `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${apiKey}`;

        try {
            const response = await axios.get(url);
            if (response.data.results.length > 0) {
                return response.data.results[0].formatted;
            }
            return 'Alamat tidak ditemukan';
        } catch (error) {
            console.error('Error fetching address:', error);
            return 'Gagal mendapatkan alamat';
        }
    };

    const convertToIndonesianTime = (isoString) => {
        // Membuat objek Date dari string ISO
        const date = new Date(isoString);

        // Mengonversi ke Waktu Indonesia Barat (WIB, UTC+7)
        const options = {
            timeZone: 'Asia/Jakarta',  // Jakarta (WIB)
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: false, // 24 jam format
        };

        // Format tanggal dan waktu sesuai dengan zona waktu Indonesia
        const indonesiaTime = new Intl.DateTimeFormat('id-ID', options).format(date);

        return indonesiaTime;
    };

    const fetchData = async () => {
        // setLoading(true);
        const myHeaders = new Headers();
        myHeaders.append("Accept", "application/json");
        myHeaders.append("token", "Bearer O8ou8qjPxYzXDLN2NZMXKA1pGyXeMpdb4JI6xKXmgpKQyTzC1LgxVAGDPV2rEZP");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow"
        };

        var startDateFormated = moment(startDate).format("yyyy-MM-DD");
        var endDateFormated = moment(endDate).format("yyyy-MM-DD");


        await fetch("https://api.ugbm.co.id/api/v1/tracking/coordinate/" + value?.id + "?startDate=" + endDateFormated + "&endDate=" + startDateFormated, requestOptions)
            .then((response) => response.text())
            .then((result) => {
                setData(JSON.parse(result).data.trackings)
            })
            .catch((error) => console.error(error));
        setLoading(false);
    };


    const fetchPegawai = async () => {
        // setLoading(true);
        const myHeaders = new Headers();
        myHeaders.append("Accept", "application/json");
        myHeaders.append("token", "Bearer O8ou8qjPxYzXDLN2NZMXKA1pGyXeMpdb4JI6xKXmgpKQyTzC1LgxVAGDPV2rEZP");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow"
        };

        await fetch("https://api.ugbm.co.id/api/v1/tracking/coordinate?&limit=500", requestOptions)
            .then((response) => response.text())
            .then((result) => {
                var respons = JSON.parse(result)
                setPegawai(respons.data.items)
            }

            )
            .catch((error) => console.error(error));
        // setLoading(false);
    };

    const ambilNamaJalan = async () => {
        setLoading(true);
        const addressPromises = dataPeg.filter(item => item.latitude).map(async (coord) => {
            const address = await getAddressFromLatLng(coord.latitude, coord.longitude);
            return { ...coord, address };
        });

        const addressResults = await Promise.all(addressPromises);
        setAddresses(addressResults);
        setLoading(false);

    };


    useEffect(() => {
        ambilNamaJalan();

        if (dataPeg.length === 0) {
            fetchPegawai();
        } else {
            const interval = setInterval(() => {
                fetchData();
            }, 50000);
            return () => clearInterval(interval);
        }

        const interval = setInterval(() => {
            const gmtTime = new Intl.DateTimeFormat('id-ID', {
                timeZone: 'Asia/Jakarta',  // Menggunakan UTC sebagai zona waktu
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,  // Menampilkan waktu 24 jam
            }).format(new Date()); // Menggunakan waktu saat ini dalam UTC


            setCurrentGMTTime(gmtTime);
        }, 1000); // Memperbarui setiap detik

        return () => clearInterval(interval);



    }, [dataPeg.length]);

    const handleClick = () => {
        fetchData(); setLoading(true);

    };

    const uniqueKeys = new Set();
    const filteredData = addresses.filter(item => {
        if (uniqueKeys.has(item.latitude)) {
            return false;  // Jika key sudah ada, jangan render item ini
        }
        uniqueKeys.add(item.latitude);
        return true;
    });

    return canAccess('tracking_position_itbs_view') ? (
        <>
            <Head title="Tracking Position ITBS" />
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h3" page>{'Tracking Position ITBS'}</BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>

                <Block id="itbs">
                    <div className="header-body">
                        <Row>
                            <div className="col-2">
                                <span className="">Which Employee?</span>
                                <SearchableDropdown
                                    required
                                    options={pegawai}
                                    label="name"
                                    className="customInput"
                                    isSearchable={pegawai.length !== 0}
                                    id="id"
                                    selectedVal={pegawai.length !== 0 ? value?.name : 'loading...'}
                                    handleChange={(val) => setValue(val)}
                                />
                            </div>

                            <div className="col-md-2">
                                <span className="">From Date :</span>
                                {/* <FormGroup controlId="duedate"> */}
                                <DatePicker className="customInput" style={{ width: '100%' }} dateFormat="MM/dd/yyyy" selected={startDate} onChange={(date) => setStartDate(date)} />
                                {/* </FormGroup> */}
                            </div>

                            <Col className="col-md-2">
                                <span className="">Until Date :</span>
                                <Form>
                                    <FormGroup controlId="duedate">
                                        <DatePicker className="customInput" style={{ width: '100%' }} dateFormat="MM/dd/yyyy" selected={endDate} onChange={(date) => setendDate(date)} />
                                    </FormGroup>
                                </Form>
                            </Col>

                            <div className="col-4 mb-3 mt-3">
                                <Button
                                    color="warning"
                                    onClick={!loading ? handleClick : null}
                                >
                                    {loading ? 'Loading…' : 'Tampilkan'}
                                </Button>
                            </div>
                        </Row>
                    </div>

                    <Row className="mt-3" id="itbs">
                        <div className="col">
                            <Card className="shadow border-0" >
                                <Row>
                                    <Col className="mb-5 mb-xl-0" xl="8">
                                        <Card className="bg-gradient-default shadow">
                                            <CardHeader className="bg-transparent">
                                                <Row className="align-items-center">
                                                    <div className="col">
                                                        <h6 className="text-uppercase text-light ls-1 mb-1">
                                                            Overview
                                                        </h6>
                                                        <h2 className="text-white mb-0">Indonesia, {currentGMTTime}</h2>
                                                    </div>
                                                </Row>
                                            </CardHeader>
                                            <CardBody className="nk-chat-body mt-0 bg-transparent">
                                                {/* Chart */}
                                                <MapContainer
                                                    style={{ height: "65vh", width: "100%" }}
                                                    zoom={14}
                                                    center={
                                                        dataPeg[0]?.latitude ?
                                                            [dataPeg[0].latitude, dataPeg[0].longitude] : [-6.224550786426873, 106.8403068997641]
                                                    }
                                                    ref={mapRef}
                                                    scrollWheelZoom={true}
                                                >

                                                    <TileLayer url="http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                                    <FeatureGroup>

                                                        {dataPeg.filter(item => item.latitude).map((mark, i, n) => {
                                                            if (i === 0) {
                                                                return <Marker key={i} position={[mark?.latitude, mark?.longitude]} icon={persStart}>
                                                                    <Tooltip direction="top" offset={[0, -18]} opacity={1} permanent>
                                                                        Posisi Awal
                                                                    </Tooltip>
                                                                </Marker>
                                                            }
                                                            if (i === dataPeg.filter(item => item.latitude).length - 1) {
                                                                return <Marker key={i} position={[mark?.latitude, mark?.longitude]} icon={myIcon}>
                                                                    <Tooltip direction="top" offset={[0, -18]} opacity={1} permanent>
                                                                        Posisi Akhir
                                                                    </Tooltip>
                                                                </Marker>
                                                            }
                                                        })}
                                                        {dataPeg.filter(item => item.latitude).length > 0 ? (<TrackingRoute trackingPath={dataPeg.filter(item => item.latitude)} />) : (<></>)}
                                                    </FeatureGroup>
                                                </MapContainer>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                    <Col xl="4">
                                        <Card className="shadow">
                                            <CardHeader className="bg-transparent">
                                                <Row className="align-items-center">
                                                    <div className="col">
                                                        <h6 className="text-uppercase  text-muted ls-1 mb-1">
                                                            Performance
                                                        </h6>
                                                        <h4 className="mb-0">Histori Perjalanan</h4>
                                                    </div>
                                                </Row>
                                            </CardHeader>
                                            <CardBody>
                                                {/* Chart */}
                                                {/* {loading && <LoadingScreen />} */}

                                                <ul style={{
                                                    maxHeight: '620px',
                                                    overflowY: 'auto',     // Tampilkan scrollbar vertikal jika konten meluap
                                                    listStyleType: 'none', // Hilangkan bullet points
                                                    padding: 0,            // Hilangkan padding default
                                                    border: '1px solid #ccc', // Opsional, memberikan border untuk memperjelas area scrollable
                                                }}>
                                                    {filteredData?.map((user) => (
                                                        <li
                                                            key={user.latitude}
                                                            style={{
                                                                // backgroundColor: user.isDuplicate ? 'orange' : 'white',  // Highlight duplikat dengan warna kuning
                                                                padding: '5px',
                                                                marginBottom: '5px'
                                                            }}
                                                        >
                                                            <span>{convertToIndonesianTime(user.created_at)}</span><br />
                                                            {/* {getAddressFromLatLng(user.latitude, user.longitude)} */}
                                                            {user.address}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                </Row>
                            </Card>
                        </div>
                    </Row>
                </Block>
            </Content>
        </>
    ) : <AccessDenied />;
}

export default Index