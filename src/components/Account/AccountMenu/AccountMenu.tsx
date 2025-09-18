import { NavLink } from "react-router-dom";
import "./AccountMenu.scss";

function AccountMenu() {
	return (
		<nav className="accountMenu-nav">
			<NavLink className="accountMenu-nav-a" to="/account" end> {/*L’attribut "end" signifie “Active ce lien seulement si la route est exactement /account, pas /account/*”*/}
				<span className="accountMenu-nav-a-span" >Mes Informations personnelles</span>
				<svg
					width="18"
					height="18"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 44 44"
                    className="accountMenu-nav-a-svg"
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
			</NavLink>

			<NavLink className="accountMenu-nav-a" to="/account/orders">
				<span className="accountMenu-nav-a-span">Mes Commandes</span>
                <svg
					width="18"
					height="18"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 44 44"
                    className="accountMenu-nav-a-svg"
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
			</NavLink>

			<NavLink className="accountMenu-nav-a" to="/account/bookmarks">
				<span className="accountMenu-nav-a-span">Mes Favoris</span>
                <svg
					width="18"
					height="18"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 44 44"
                    className="accountMenu-nav-a-svg"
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
			</NavLink>
		</nav>
	);
}

export default AccountMenu;
