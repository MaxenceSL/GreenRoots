import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Counter from "../Tools/Counter";
import Goal_label from "../Tools/Goal_label";

import "./Landing.scss";
import { useEffect, useState } from "react";
import type IProducts from "../../@types/products";
import { NavLink } from "react-router-dom";
import handleScrollToTop from "../Tools/scrollToTop";
import axios from "axios";
import { useAuth } from "../../contexts/AuthContext";
import type ICart from "../../@types/cart";

interface ProductsProps {
	allProducts: IProducts[];
	setCart: React.Dispatch<React.SetStateAction<ICart | null>>;
}

function Landing({ allProducts, setCart }: ProductsProps) {
	const [isMobile, setIsMobile] = useState(window.innerWidth < 800);

	const base_url = import.meta.env.VITE_BASE_URL;
	const token = localStorage.getItem('token');
	const { isAuthenticated } = useAuth();
	console.log('Utilisateur authentifié :', isAuthenticated);

	const lastThreeProducts = allProducts.slice(-3);


	// Responsive afficher un bloc different entre deux taille d'écran
	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 800);
		};

		window.addEventListener("resize", handleResize);

		// Nettoyage à la destruction du composant
		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	//settings pour le slider
	const settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
	};

	const fetchCart = async () => {
		try {
		  console.log("Appel à l'API pour récupérer le panier...");
		  const response = await axios.get(`${base_url}/carts`, {
			headers: {
			  Authorization: `Bearer ${token}`,
			  'Content-Type': 'application/json',
			},
		  });
		  console.log("Réponse de l'API panier :", response.data);
		  setCart(response.data);
		  console.log('Panier mis dans le state :', response.data);
		} catch (e) {
		  console.error('Erreur API panier :', e);
		}
	  };
	
	  useEffect(() => {
		if (isAuthenticated) {
		  console.log('Appel de fetchCart');
		  fetchCart();
		}
	  }, [isAuthenticated]);

	return (
		<div>
			<header className="landing-header">
				<div className="landing-header-container">
					<h1 className="landing-header-h1">
						Plantez aujourd'hui, respirez demain
					</h1>
					<p className="landing-header-p">
						GreenRoots est un site engagé pour l’environnement. Nous vendons des
						plants d’arbres pour contribuer ensemble à la reforestation.
					</p>
					<div className="landing-header-container-btnPrdct">
						<button className="landing-header-btnPrdct" type="button">
							Découvrir nos plants
						</button>
					</div>
				</div>
			</header>

			<section className="about-us">
				<h2 className="about-us-h2">En savoir plus</h2>
				<h3 className="about-us-h3">🌱 Présentation du projet GreenRoots</h3>
				<p className="about-us-p">
					GreenRoots est une initiative écoresponsable qui a pour mission de
					lutter contre la déforestation en facilitant l’accès à la plantation
					d’arbres. À travers une plateforme en ligne intuitive, GreenRoots
					permet à chacun – particuliers, entreprises ou collectivités –
					d’acheter des plants d’arbres prêts à planter, pour reverdir notre
					planète un arbre à la fois.
				</p>
				<div className="about-us-stat">
					<aside className="about-us-stat-aside bottom">
						<em className="about-us-stat-em">
							<img
								className="about-us-stat-img"
								src="/seeding.svg"
								alt="icon plant"
							/>
							<Counter targetNumber={560991} duration={2000} />
						</em>
						<p className="about-us-stat-p">arbres plantés par GreenRoots</p>
					</aside>
					<aside className="about-us-stat-aside">
						<em className="about-us-stat-em">
							<img
								className="about-us-stat-img"
								src="/earth.svg"
								alt="icon earth"
							/>{" "}
							<Counter targetNumber={533982} duration={2000} /> €
						</em>
						<p className="about-us-stat-p">consacrés à l'action climatique</p>
					</aside>
				</div>
			</section>

			<section className="main-goals">
				<h2 className="about-us-h2">Objectifs</h2>
				<h3 className="about-us-h3">🌱 Pourquoi planter ?</h3>
				<article className="main-goals-container">
					<div className="main-goals-obj">
						<div className="leaf">
							<img
								className="main-goals-icon"
								src="/panet-icon.svg"
								alt="icon planet"
							/>
						</div>
						<h4 className="main-goals-obj-h4">Lutter</h4>
						<p className="main-goals-obj-p">
							Trouver des solutions contre le réchauffement climatique et
							reverdir notre planète
						</p>
					</div>
					<div className="main-goals-obj">
						<div className="leaf">
							<img
								className="main-goals-icon"
								src="/bee-icon.svg"
								alt="icon planet"
							/>
						</div>
						<h4 className="main-goals-obj-h4">Préserver</h4>
						<p className="main-goals-obj-p">
							Marquer l’importance de la biodiversité et le reboisement des
							zones dégradées
						</p>
					</div>
					<div className="main-goals-obj">
						<div className="leaf">
							<img
								className="main-goals-icon"
								src="/water-icon.svg"
								alt="icon planet"
							/>
						</div>
						<h4 className="main-goals-obj-h4">Protéger</h4>
						<p className="main-goals-obj-p">
							Encourager des gestes écologiques concrets et accessibles pour la
							protection des sols et de l'eau
						</p>
					</div>
					<div className="main-goals-obj">
						<div className="leaf">
							<img
								className="main-goals-icon"
								src="/graduate-icon.svg"
								alt="icon planet"
							/>
						</div>
						<h4 className="main-goals-obj-h4">Eduquer</h4>
						<p className="main-goals-obj-p">
							Sensibiliser à l’importance de la biodiversité
						</p>
					</div>
				</article>
				<article className="main-goals-article">
					<Goal_label
						tree={"tree-red"}
						ring={"ring-red"}
						number={"8+"}
						desc={"Lorem ipsum dolor"}
					/>
					<Goal_label
						tree={"tree-green"}
						ring={"ring-green"}
						number={"40+"}
						desc={"Lorem ipsum dolor sit amet"}
					/>
					<Goal_label
						tree={"tree-yellow"}
						ring={"ring-yellow"}
						number={"100+"}
						desc={"Lorem ipsum dolor sit"}
					/>
					<Goal_label
						tree={"tree-brown"}
						ring={"ring-brown"}
						number={"10 000"}
						desc={"Lorem ipsum dolor"}
					/>
				</article>
			</section>

			<section className="last-plants">
				<h2 className="about-us-h2">Catalogue</h2>
				<h3 className="about-us-h3">🌱 Nos plants d'arbres</h3>
				{isMobile ? (
					<Slider {...settings}>
						<div>
							<article className="last-plants-card plants-yellow">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[0].image_product}`}
										alt={lastThreeProducts[0].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#F7BC00"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[0].product_name}
									</h2>
									<p>{lastThreeProducts[0].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[0].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
						<div>
							<article className="last-plants-card plants-red">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[1].image_product}`}
										alt={lastThreeProducts[1].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#FFAF87"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[1].product_name}
									</h2>
									<p>{lastThreeProducts[1].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[1].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
						<div>
							<article className="last-plants-card plants-green">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[2].image_product}`}
										alt={lastThreeProducts[2].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#A4D24F"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[2].product_name}
									</h2>
									<p>{lastThreeProducts[2].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[2].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
					</Slider>
				) : (
					<section className="last-plants-container">
						<div className="last-plants-container-div">
							<article className="last-plants-card plants-yellow">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[0].image_product}`}
										alt={lastThreeProducts[0].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#F7BC00"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[0].product_name}
									</h2>
									<p>{lastThreeProducts[0].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[2].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
						<div className="last-plants-container-div">
							<article className="last-plants-card plants-red">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[1].image_product}`}
										alt={lastThreeProducts[1].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#FFAF87"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[1].product_name}
									</h2>
									<p>{lastThreeProducts[1].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[2].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
						<div className="last-plants-container-div">
							<article className="last-plants-card plants-green">
								<div className="last-plants-card-img-container">
									<img
										className="card-img"
										src={`${base_url}/public/${lastThreeProducts[2].image_product}`}
										alt={lastThreeProducts[2].product_name}
									/>
									<svg
										className="card-svg"
										width="100%"
										height="38"
										viewBox="0 0 552 38"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>forme ondulée déco</title>
										<path
											d="M0 35.5C6 35.5 14.8333 33.1667 18.5 32L33.5 27.5L49.5 24L59 21.5L75.5 20.5L87.5 21.5L100.5 24L113 27.5L129 32L144 33L158.5 32L175 27.5L191.5 19.5L208 16H229L254.5 19.5L278.5 24L307 27.5H330.5L351.5 24L364.5 19.5L387.5 7L406 2L422 0H439L455 4.5L469.5 12L483.5 19.5L495 27.5L511 34.5L527 37.5H542L552 32V37.5H542H527H10H0V35.5Z"
											fill="#A4D24F"
										/>
									</svg>
								</div>
								<div className="last-plants-content">
									<h2 className="last-plants-content-h2">
										{lastThreeProducts[2].product_name}
									</h2>
									<p>{lastThreeProducts[2].product_description}</p>
								</div>
								<NavLink
									to={`/products/${lastThreeProducts[2].id_product}`}
									onClick={handleScrollToTop}
								>
									<button type="button" className="last-plants-btn">
										<p className="last-plants-btn-p">En savoir plus</p>
										<div className="last-plants-btn-img-container">
											<img
												className="last-plants-btn-img"
												src="/large-arrow-right.svg"
												alt="fleche vers détails"
											/>
										</div>
									</button>
								</NavLink>
							</article>
						</div>
					</section>
				)}
			</section>
		</div>
	);
}

export default Landing;
