

import React from "react";
import "../../styles/home.css";
import Navbar from "../../components/navbar";


const Home = () => {
	return (
		<div className="home-container">
			<Navbar />
			{/* Nội dung Home */}
			<div className="home-content">
				<h1 className="home-title">Chào mừng bạn đến với trang Home</h1>
				<p className="home-desc">Đây là giao diện người dùng với thanh điều hướng hiện đại.</p>
			</div>
		</div>
	);
};

export default Home;
