import { useState } from "react";

function DashboardBtnPopularPrdct() {
	const [isOpen, setIsOpen] = useState(false);

	const showDetails1 = () => {
		setIsOpen(!isOpen);
	};

	return (
		<>
			<button
				type="button"
				onClick={showDetails1}
				className="dashboard-container-products-div-nav-button"
			>
				<article className="dashboard-container-products-div-nav-button-article">
					<div className="products-article-img-container picture-container">
						<img
							className="dashboard-container-products-div-nav-button-picture"
							src="https://journalmetro.com/wp-content/uploads/2022/04/arbres.jpg?w=1051"
							alt=""
						/>
					</div>
					<span className="dashboard-container-products-div-nav-button-article-span">
						<h2 className="order-number">British Columbia</h2>
						<h3>Body copy description</h3>
					</span>
				</article>
				<svg
					width="18"
					height="18"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 44 44"
					className={
						!isOpen
							? "accountMenu-nav-a-svg"
							: "accountMenu-nav-a-svg rotate180deg"
					}
				>
					<title>chevron-circle-down@1x</title>
					<g id="Layer_2" data-name="Layer 2">
						<g id="Arrows">
							<g id="Down_Arrow_3_2x.png" data-name="Down Arrow 3@2x.png">
								<path d="M33,18a1,1,0,0,0-.71.29L22,27.65,11.71,18.29a1,1,0,1,0-1.41,1.41l11,10a1,1,0,0,0,1.41,0l11-10A1,1,0,0,0,33,18ZM22,0A22,22,0,1,0,44,22,22,22,0,0,0,22,0Zm0,42A20,20,0,1,1,42,22,20,20,0,0,1,22,42Z" />
							</g>
						</g>
					</g>
				</svg>
			</button>
			{isOpen && (
				<hgroup className="dashboard-container-products-div-nav-button-details">
					<h4 className="details-carac">Prix :</h4>
					<em>€32,50</em>
					<h4 className="details-carac">Stock :</h4>
					<em>250</em>
					<h4 className="details-carac">Statut :</h4>
					<em className="tagSuccess">succès</em>
				</hgroup>
			)}
		</>
	);
}

export default DashboardBtnPopularPrdct;
