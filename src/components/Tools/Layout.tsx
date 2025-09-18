import Footer from "../Footer/Footer";
import Header from "../Header/Header";

import "./Layout.scss"
import MenuSmartphone from "./MenuSmartphone";

interface LayoutProps{ 
	children: React.ReactNode;
	titre: string;
	slogan: string;
 }


function Layout({ children, titre, slogan }: LayoutProps) {
	return (
		<div className="page-wrapper cart-wrapper">
			<Header titre={titre} slogan={slogan}/>
			<main>{children}</main>
			<Footer />
			<MenuSmartphone />
		</div>
	);
}

export default Layout;