import React, { useEffect, useState } from "react";

import _ from 'lodash';
import moment from "moment";
import download from "downloadjs";
import Skeleton from "react-loading-skeleton";
import { useSearchParams } from "react-router-dom";
import { Breadcrumb, BreadcrumbItem, Spinner, UncontrolledAlert } from "reactstrap";

import File from "./File";
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { useAttendanceImageDownloadSingleMutation, useAttendanceImageListQuery } from "./attendanceImageApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const UsersList = () => {
	const title = 'Attendance Images';
	const [searchParams, setSearchParams] = useSearchParams();
	const [showMessageWait, setShowMessageWait] = useState(false);
	const [progress, setProgress] = useState(0);
	const [isLoadingData, setIsLoadingData] = useState({
		downloadSingle: false,
	});

	const [breadcrumb, setBreadcrumb] = useState(null);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [downloadAttendanceImageSingleApi] = useAttendanceImageDownloadSingleMutation();
	const { data: files, isFetching } = useAttendanceImageListQuery({ prefix: searchParams.get('folders') });

	useEffect(() => {
		if (searchParams.get('folders') != null) {
			let params = searchParams.get('folders').split('/');

			if (Array.isArray(params) && params[params.length - 1] == '') {
				params.pop();
			}

			if (Array.isArray(params) && params.length > 0 && params[0] != 'Attendance Images') {
				params.unshift('Attendance Images');
			}

			params = params.map((item, index) => {
				let obj = {};

				switch (index) {
					case 1:
						obj.label = item;
						obj.value = `${item}/`;
						break;
					case 2:
						obj.label = moment(`${item}-${params[0]}`, 'MM-YYYY').format('MMMM Y');
						obj.value = `${params[1]}/${item}/`;
						break;
					case 3:
						const dateString = params.join('/').replace('Attendance Images/', '')
						obj.label = moment(dateString, 'Y-MM-DD').format('DD MMMM Y');
						obj.value = `${dateString}/`;
						break;
					default:
						obj.label = item;
						obj.value = '';
						break;
				}

				return obj;
			});


			setBreadcrumb(params);
		}
	}, [searchParams.get('folders')])

	useEffect(() => {
		let timer;
		if (isLoadingData.downloadSingle) {
			timer = setTimeout(() => {
				setShowMessageWait(true);
			}, 5000);
		} else {
			clearTimeout(timer);
			setShowMessageWait(false);
		}
		return () => clearTimeout(timer);
	}, [isLoadingData.downloadSingle]);

	useEffect(() => {
		if (alert.open) {
			setTimeout(() => {
				setAlert({
					type: '',
					message: '',
					open: false,
				})
			}, 5000);
		}
	}, [alert]);

	const handleDownload = async (prefix, label) => {
		try {
			setIsLoadingData({ ...isLoadingData, downloadSingle: true });
			const data = await downloadAttendanceImageSingleApi({ prefix, label }).unwrap();

			download(data, `${label}.zip`);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setIsLoadingData({ ...isLoadingData, downloadSingle: false });
			await refetch();
		}
	};

	const handleClicked = (prefix) => {
		setSearchParams(`?${new URLSearchParams({ folders: prefix })}`)
	}

	return (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent className="d-flex align-items-center">
							<BlockTitle tag="h3" page className="me-2">
								{title}
							</BlockTitle>
							{isLoadingData.downloadSingle && (
								<>
									<Spinner size="sm" color="info" className="me-2 fw-normal"></Spinner>
									{showMessageWait && (
										<span>
											<span className="fw-bold">downloading</span>,
											<span className="ff-italic"> please await & don't refresh the page!</span>
										</span>
									)}
								</>
							)}
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								{breadcrumb != null && (
									<Breadcrumb className="breadcrumb-arrow d-flex align-items-center">
										{breadcrumb.map((item, index) => {
											return (
												<BreadcrumbItem className="fs-16px" active={index == (breadcrumb.length - 1)} style={{ textTransform: 'none' }} key={index}>
													{index != (breadcrumb.length - 1) ? (
														<a
															href="javascript:void(0)"
															onClick={(e) => {
																e.preventDefault();
																if (index != (breadcrumb.length - 1)) {
																	handleClicked(item.value);
																}
															}}>
															{item.label}
														</a>
													) : (
														item.label
													)}
												</BreadcrumbItem>
											);
										})}
									</Breadcrumb>
								)}
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>
				<Block>
					{isFetching ? (
						<Row>
							{Array(12).fill(0).map((_, index) => {
								return (
									<Col size="2" className="mb-2" key={index}>
										<Skeleton height={200} />
									</Col>
								)
							})}
						</Row>
					) : (
						<div className="nk-files">
							<div className="nk-files nk-files-view-grid">
								<div className="nk-files-list">
									{files.docs?.map((item, index) => {
										return (
											<File
												item={item}
												key={index}
												isLevelMonth={breadcrumb?.length >= 2}
												isLoading={isLoadingData.downloadSingle}
												onDownload={handleDownload}
												onClick={handleClicked}
											/>
										);
									})}
								</div>
							</div>
						</div>
					)}
				</Block>
			</Content>
		</React.Fragment>
	);
};
export default UsersList;
