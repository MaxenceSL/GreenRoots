import "./AboutUs.scss"

function AboutUs() {
	return (
		<div className="about-us-container">
			<header className="about-us-container-header">
				<img className="about-us-container-header-imgUnderline" src="/underlineEngagement.svg" alt="decoration soulignée" />
				<h1 className="about-us-container-header-h1">Notre Engagement</h1>
				<p className="about-us-container-header-p">
					GreenRoots est une initiative écoresponsable qui a pour mission de
					lutter contre la déforestation en facilitant l’accès à la plantation
					d’arbres. À travers une plateforme en ligne intuitive, GreenRoots
					permet à chacun – particuliers, entreprises ou collectivités –
					d’acheter des plants d’arbres prêts à planter, pour reverdir notre
					planète un arbre à la fois.
				</p>
			</header>
			<section className="about-us-section">
				<article className="about-us-section-article">
					<img className="about-us-section-article-imgObjective" src="/leaf_aboutUs.svg" alt="feuille décoration" />
					<h2 className="about-us-section-article-h2">
						<img
							className="about-us-section-article-h2-img"
							src="/globe.svg"
							alt="icon earth"
						/>
						Objectifs du projet
					</h2>
					<ul className="about-us-section-article-ul">
						<img className="about-us-section-article-ul-decoObj" src="/underlineObjectif.svg" alt="decoration underline" />
						<li className="about-us-section-article-ul-li">Reboiser les zones dégradées</li>
						<li className="about-us-section-article-ul-li">Sensibiliser à l’importance de la biodiversité</li>
						<li className="about-us-section-article-ul-li">Encourager des gestes écologiques concrets et accessibles</li>
						<li className="about-us-section-article-ul-li">Offrir des cadeaux utiles, durables et porteurs de sens</li>
					</ul>
				</article>
                <article className="about-us-section-article fonctionnementRight">
				<img className="about-us-section-article-imgFonctionnement" src="/leaf_aboutUs.svg" alt="feuille décoration" />
					<h2 className="about-us-section-article-h2">
						<img
							className="about-us-stat-img"
							src="/cart.svg"
							alt="icon earth"
						/>
						Fonctionnement du site
					</h2>
					<ul className="about-us-section-article-ul">
					<img className="about-us-section-article-ul-decoFctnment" src="/underlineObjectif.svg" alt="decoration underline" />
						<li className="about-us-section-article-ul-li">Une gamme de plants sélectionnés avec soin (chêne, érable, pin, bouleau, etc.)</li>
						<li className="about-us-section-article-ul-li">Des fiches produits détaillées</li>
						<li className="about-us-section-article-ul-li">Un système de panier et de commande simple</li>
						<li className="about-us-section-article-ul-li">Des pages informatives sur nos valeurs, engagements, et mentions légales</li>
					</ul>
				</article>
                <article className="about-us-section-article">
				<img className="about-us-section-article-imgValeurs" src="/leaf_aboutUs.svg" alt="feuille décoration" />
					<h2 className="about-us-section-article-h2">
						<img
							className="about-us-stat-img"
							src="/trophy.svg"
							alt="icon earth"
						/>
						Nos Valeurs
					</h2>
					<ul className="about-us-section-article-ul">
						<li className="about-us-section-article-ul-li">Transparence : chaque arbre compte, chaque geste est traçable</li>
						<li className="about-us-section-article-ul-li">Accessibilité : des prix justes pour permettre à tous de participer</li>
						<li className="about-us-section-article-ul-li">Impact : favoriser la plantation locale et responsable</li>
						<li className="about-us-section-article-ul-li">Éducation : transmettre l’importance des arbres à travers nos contenus</li>
					</ul>
				</article>
			</section>
		</div>
	);
}

export default AboutUs;
