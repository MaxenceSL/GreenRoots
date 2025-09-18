import { NavLink } from "react-router-dom";
import type IProducts from "../../@types/products";
import LeafRating from "../Tools/LeafRating";
import "./Products.scss";
import { useEffect, useState } from "react";
import type ICart from "../../@types/cart";
import axios from "axios";
import ModalAddToCart from "../CartAll/ModalAddToCart/ModalAddToCart";
import { useAuth } from "../../contexts/AuthContext";

interface ProductsProps {
	allProducts: IProducts[];
	cart: ICart | null;
}

function Products({ allProducts, cart }: ProductsProps) {
	const base_url = import.meta.env.VITE_BASE_URL;
	const quantityDefault = 1;
	//récupération de l'id du user connecté (on récupere le token de le local storage puis on le décode pour acceder à l'id ('decoded.userId'))
	const token = localStorage.getItem("token");
	const { isAuthenticated } = useAuth();

	const [addCart, setAddCart] = useState(false);
	const [productToAdd, setProductToAdd] = useState<IProducts | null>(null);
	const [successMessage, setSuccessMessage] = useState<boolean>(false);
	const [errorMessageCart, setErrorMessageCart] = useState("");
	const [addToCartModal, setAddToCartModal] = useState(false);
	
	const closeModal = () => {
		setAddCart(false);
	};

	useEffect(() => {
		if (!addCart || !productToAdd || !cart?.id_cart) return;

		const addProductToCart = async () => {
			try {
				const res = await axios.post(
					`${base_url}/product-carts`,
					{
						id_cart: cart.id_cart,
						id_product: productToAdd.id_product,
						product_quantity: quantityDefault,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					},
				);

				console.log("produit ajouté au panier:", res.data);
				setErrorMessageCart(`${res.data}`);
				setSuccessMessage(true);
			} catch (e) {
				console.error("Erreur lors de l'ajout au panier :", e);
				setErrorMessageCart("Erreur lors de l'ajout au panier");
				setSuccessMessage(false);
			} finally {
				setAddCart(false);
				setProductToAdd(null);
				setAddToCartModal(true);
			}
		};

		addProductToCart();
	}, [addCart, productToAdd, cart?.id_cart]);

	return (
		<div className="products">
			<h1 className="products-h1">Nos arbres à planter</h1>
			<section className="products-section">
				{allProducts.map((product) => (
					<article className="products-article" key={product.id_product}>
						<NavLink to={`/products/${product.id_product}`}>
							<div className="products-article-img-container">
								<img
									className="products-article-img"
									src={`${base_url}/public/${product.image_product}`}
									alt={product.product_name}
								/>
							</div>
						</NavLink>
						<span className="products-article-desc">
							<aside className="products-article-desc-asideL">
								<h2>{product.product_name}</h2>
								<p className="products-article-desc-p">
									{product.product_description.split(" ").length > 8
										? product.product_description
												.split(" ")
												.slice(0, 8)
												.join(" ") + "..."
										: product.product_description}
								</p>
							</aside>
							<aside className="products-article-desc-rating">
								<LeafRating />
								<a href="/">voir commentaires</a>
							</aside>
						</span>
						<div className="products-article-callToAction">
							<NavLink to={`/products/${product.id_product}`}>
								<button
									className="products-article-callToAction-btnDetails"
									type="button"
								>
									Plus de détails ...
								</button>
							</NavLink>
							<div className="products-article-callToAction-btnAddCart">
								<button
									type="button"
									className="products-article-btnCart"
									onClick={() => {
										setAddCart(true);
										setProductToAdd(product);
									}}
								>
									<img
										className="icon-panier"
										src="/paner.svg"
										alt="icon panier"
									/>{" "}
								</button>
								<strong>9,99 €</strong>
							</div>
						</div>
					</article>
				))}
			</section>
			{/* modal message erreursi user non connecté et ajouter au panier */}
			{addCart && !isAuthenticated && (
				<div className="modal-message">
					<div className="modal-message-content">
						<img className="error-icon" src="/erreur.png" alt="icon croix erreure" />
						<strong className="error">Oopss ... </strong>
						<p className="error-message">Vous devez être connecté</p>
						<button type="button" className="button-retry" onClick={closeModal}>
							↩️ retour
						</button>
					</div>
				</div>
			)}
			{/* Affichage de la modale ajouter au panier */}
			{addToCartModal && (
				<ModalAddToCart
					successMessage={successMessage}
					errorMessageCart={errorMessageCart}
					setErrorMessageCart={setErrorMessageCart}
					setAddToCartModal={setAddToCartModal}
				/>
			)}
		</div>
	);
}

export default Products;
