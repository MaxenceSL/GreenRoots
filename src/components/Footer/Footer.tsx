import { NavLink } from "react-router-dom";
import "./Footer.scss";
import handleScrollToTop from "../Tools/scrollToTop";
import { useEffect, useState } from "react";

function Footer() {
	const [isMobile, setIsMobile] = useState(window.innerWidth < 800);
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

	return (
		<div className="footer-container">
			{isMobile ? (
				<>
					<header className="footer-container-header">
						<h1 className="footer-container-header-left-h1">Services</h1>
						<img
							className="footer-container-header-right-img"
							src="/flower.svg"
							alt="logo-greenroots"
						/>
					</header>
					<section className="footer-container-section">
						<aside className="footer-container-section-left">
							<NavLink
								className="footer-container-section-left-a"
								to="/aboutUs"
								onClick={handleScrollToTop}
							>
								<h2 className="footer-container-section-left-h2">A Propos</h2>
							</NavLink>
							<NavLink
								className="footer-container-section-left-a"
								to="/noticies"
								onClick={handleScrollToTop}
							>
								<h2 className="footer-container-section-left-h2">
									Mentions légales
								</h2>
							</NavLink>
							<NavLink
								className="footer-container-section-left-a"
								to="/policy"
								onClick={handleScrollToTop}
							>
								<h2 className="footer-container-section-left-h2">
									Confidentialités
								</h2>
							</NavLink>
						</aside>
						<aside className="footer-container-section-right">
							<p className="footer-container-section-right-p">
								Abonnez-vous pour recevoir les dernières nouvelles, histoires et
								mises à jour sur la manière dont nous pouvons créer le plus
								grand impact positif, ensemble.
							</p>
							<button
								className="footer-container-section-right-btn"
								type="button"
							>
								S'abonner
							</button>
						</aside>
					</section>
				</>
			) : (
				<div className="footer-container-body">
					<div className="footer-container-body-contact">
						<img
							className="header-container-logo"
							src="/logo_greenroots-removebg-preview.png"
							alt="logo GreeRoots"
						/>
						<article className="footer-container-body-contact-article">
							<p className="footer-container-body-contact-article-p">
								<strong>Adresse : </strong> Sur la route de Memphis
							</p>
							<p className="footer-container-body-contact-article-p">
								<strong>E-mail : </strong>contact@green-roots.com
							</p>
							<p className="footer-container-body-contact-article-p">
								<strong>Téléphone : </strong>E.T.
							</p>
						</article>
					</div>
					<div className="footer-container-body-links">
						<section className="footer-container-body-links-section">
							<h2 className="footer-container-body-links-section-h2">
								Shopping
							</h2>
							<li className="footer-container-body-links-section-li">Plants</li>
							<li className="footer-container-body-links-section-li">Plant</li>
						</section>
						<section className="footer-container-body-links-section">
							<h2 className="footer-container-body-links-section-h2">
								Liens Utiles
							</h2>
							<li className="footer-container-body-links-section-li">
								A Propos
							</li>
							<li className="footer-container-body-links-section-li">
								Mentions Légales
							</li>
							<li className="footer-container-body-links-section-li">
								Réglementations
							</li>
						</section>
						<section className="footer-container-body-links-section">
							<h2 className="footer-container-body-links-section-h2">Aides</h2>
							<li className="footer-container-body-links-section-li">
								Nous contacter
							</li>
							<li className="footer-container-body-links-section-li">FAQ's</li>
						</section>
						<section className="footer-container-body-newsletter">
							<img
								className="footer-container-header-right-img"
								src="/flower.svg"
								alt="logo-greenroots"
							/>
							<aside className="footer-container-section-right">
								<p className="footer-container-section-right-p">
									Abonnez-vous pour recevoir les dernières nouvelles, histoires
									et mises à jour sur la manière dont nous pouvons créer le plus
									grand impact positif, ensemble.
								</p>
								<button
									className="footer-container-section-right-btn"
									type="button"
								>
									S'abonner
								</button>
							</aside>
						</section>
					</div>
				</div>
			)}
			<p className="footer-container-footer">
				Au service de la planète depuis 2025
			</p>
		</div>
	);
}

export default Footer;
