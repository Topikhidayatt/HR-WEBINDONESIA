import React, { useEffect, useState } from "react";

import { Card } from "reactstrap";

import Head from "../../layout/head/Head";
import UserProfileAside from "./UserProfileAside";
import Content from "../../layout/content/Content";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Icon } from "../../components/Component";
import { useSelector } from "react-redux";
import { memoizedUserSelector } from "../../store/reducers/authSlice";

const UserProfileRegularPage = () => {
	const [sm, updateSm] = useState(false);
	const [mobileView, setMobileView] = useState(false);
	const user = useSelector(memoizedUserSelector);

	const [modal, setModal] = useState(false);

	// function to change the design view under 990 px
	const viewChange = () => {
		if (window.innerWidth < 990) {
			setMobileView(true);
		} else {
			setMobileView(false);
			updateSm(false);
		}
	};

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
										<BlockTitle tag="h4">Personal Information</BlockTitle>
										<BlockDes>
											<p>Basic info, like your name and address, that you use on Nio Platform.</p>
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
								<div className="nk-data data-list">
									<div className="data-head">
										<h6 className="overline-title">Basics</h6>
									</div>
									<div className="data-item" onClick={() => setModal(true)}>
										<div className="data-col">
											<span className="data-label">Full Name</span>
											<span className="data-value">{user?.user_name}</span>
										</div>
										<div className="data-col data-col-end">
											<span className="data-more">
												<Icon name="forward-ios"></Icon>
											</span>
										</div>
									</div>
									<div className="data-item" onClick={() => setModal(true)}>
										<div className="data-col">
											<span className="data-label">Username</span>
											<span className="data-value">{user?.user_account}</span>
										</div>
										<div className="data-col data-col-end">
											<span className="data-more disable">
												<Icon name="lock-alt"></Icon>
											</span>
										</div>
									</div>
									<div className="data-item">
										<div className="data-col">
											<span className="data-label">Role</span>
											<span className="data-value">{user?.user_role}</span>
										</div>
										<div className="data-col data-col-end">
											<span className="data-more disable">
												<Icon name="lock-alt"></Icon>
											</span>
										</div>
									</div>
									{user?.privilege_name != undefined && (
										<div className="data-item">
											<div className="data-col">
												<span className="data-label">Privilege</span>
												<span className="data-value">{user?.privilege_name}</span>
											</div>
											<div className="data-col data-col-end">
												<span className="data-more disable">
													<Icon name="lock-alt"></Icon>
												</span>
											</div>
										</div>
									)}
								</div>
							</Block>
						</div>
					</div>
				</Card>
			</Content>
		</React.Fragment>
	);
};

export default UserProfileRegularPage;
