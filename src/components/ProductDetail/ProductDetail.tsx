import { useEffect, useState } from 'react';
import LeafRating from '../Tools/LeafRating';
import './ProductDetail.scss';
import { useParams } from 'react-router-dom';
import type IProducts from '../../@types/products';
import axios from 'axios';
import type ICart from '../../@types/cart';
import { useAuth } from '../../contexts/AuthContext';

interface ProductDetailProps {
  allBookmarks: IProducts[];
  setAllBookmarks: React.Dispatch<React.SetStateAction<IProducts[]>>;
  cart: ICart | null;
  setCart: React.Dispatch<React.SetStateAction<ICart | null>>;
}

function ProductDetail({
  allBookmarks,
  setAllBookmarks,
  cart,
  setCart,
}: ProductDetailProps) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 800);

  const base_url = import.meta.env.VITE_BASE_URL;
  const params = useParams();
  const { isAuthenticated } = useAuth();

  const token = localStorage.getItem('token');
  const decoded = token ? JSON.parse(atob(token.split('.')[1])) : null;
  const userId = decoded?.userId;

  const [addCartCo, setAddCartCo] = useState(false);
  const [oneProduct, setOneProduct] = useState<IProducts | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // State favoris
  const [addBookmark, setAddBookmark] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confirmAddBookmark, setConfirmAddBookmark] = useState(false);

  // State panier
  const [showCartModal, setShowCartModal] = useState(false);
  const [isAlreadyInCart, setIsAlreadyInCart] = useState(false);

  const quantityDefault = 1;

  const closeModal = () => {
    setShowModal(false);
    setShowCartModal(false);
    setAddBookmark(false);
    setAddCartCo(false);
  };

  // Responsive afficher un bloc different entre deux taille d'écran
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 800);
    };

    window.addEventListener('resize', handleResize);

    // Nettoyage à la destruction du composant
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  //récupère un produit par son Id depuis url
  const getOneProduct = async () => {
    setErrorMessage('');
    try {
      const response = await axios.get(`${base_url}/products/${params.id}`);
      setOneProduct(response.data);
    } catch (e) {
      setErrorMessage('Erreur de fetch du plant');
      console.error(e);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    getOneProduct();
  }, []);

  // 💾 Ajout au favoris
  useEffect(() => {
    if (!addBookmark || !userId || !params.id) return;

    const addProductToBookmark = async () => {
      try {
        const response = await axios.post(
          `${base_url}/bookmarks/${userId}/products/${params.id}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          },
        );

        const alreadyExists = allBookmarks.some(
          (product) => product.id_product === Number(response.data.id_product),
        );

        if (!alreadyExists) {
          const bookmarksResponse = await axios.get(
            `${base_url}/bookmarks/${userId}/products`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );
          setAllBookmarks(bookmarksResponse.data);
          setConfirmAddBookmark(true);
        } else {
          setConfirmAddBookmark(false);
        }
      } catch (error) {
        console.error('Erreur ajout favoris :', error);
        setConfirmAddBookmark(false);
      } finally {
        setAddBookmark(false);
        setShowModal(true);
      }
    };

    addProductToBookmark();
  }, [addBookmark, userId, params.id]);

  // 🛒 Fonction d’ajout au panier avec axios
  const handleAddToCart = async () => {
    if (!oneProduct || !userId) return;

    try {
      // Ajoute le produit au panier
      await axios.post(
        `${base_url}/product-carts`,
        {
          id_cart: cart!.id_cart,
          id_product: oneProduct.id_product,
          product_quantity: quantityDefault,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // Récupère les nouveaux produits du panier après l'ajout
      const updatedCart = await axios.get(`${base_url}/product-carts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(updatedCart.data); // Met à jour le panier avec les nouveaux produits
      setIsAlreadyInCart(false); // On réinitialise l'état de la présence dans le panier
    } catch (e) {
      console.error("Erreur lors de l'ajout au panier :", e);
    } finally {
      setShowCartModal(true); // Affiche la modal une fois l'ajout effectué
    }
  };

  return (
    <div className="product-detail">
      {/* Modal  confirmation ajout favoris*/}
      {showModal && (
        <div className="modal-message">
          <div className="modal-message-content">
            <button type="button" className="close-button" onClick={closeModal}>
              x
            </button>
            {confirmAddBookmark ? (
              <>
                <img
                  className="success-icon"
                  src="https://upload.wikimedia.org/wikipedia/commons/f/f6/OOjs_UI_icon_check-constructive.svg"
                  alt=""
                />
                <strong className="succesful">Importation réussie</strong>
                <p className="success-message">
                  Produit {oneProduct?.product_name} ajouté aux favoris
                </p>
				<button
                  type="button"
                  className="button-retry continue"
                  onClick={closeModal}
                >
                  Continuer
                </button>
              </>
            ) : (
              <>
                <img
                  className="error-icon"
                  src="../src/assets/erreur.png"
                  alt=""
                />
                <strong className="error">Oopss ... </strong>
                <p className="error-message">
                  Ce produit est déjà dans vos favoris
                </p>
                <button
                  type="button"
                  className="button-retry"
                  onClick={closeModal}
                >
                  Continuer
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {/* Modal confirmation ajout au panier */}
      {showCartModal && (
        <div className="modal-message">
          <div className="modal-message-content">
            <button type="button" className="close-button" onClick={closeModal}>
              x
            </button>
            {!isAlreadyInCart ? (
              <>
                <img
                  className="success-icon"
                  src="https://upload.wikimedia.org/wikipedia/commons/f/f6/OOjs_UI_icon_check-constructive.svg"
                  alt=""
                />
                <strong className="succesful">Ajouté au panier</strong>
                <p className="success-message">
                  {oneProduct?.product_name} a été ajouté au panier
                </p>
              </>
            ) : (
              <>
                <img
                  className="error-icon"
                  src="../src/assets/erreur.png"
                  alt=""
                />
                <strong className="error">Déjà présent</strong>
                <p className="error-message">
                  Ce produit est déjà dans votre panier
                </p>
              </>
            )}
            <button
              type="button"
              className="button-continue"
              onClick={closeModal}
            >
              Continuer
            </button>
          </div>
        </div>
      )}
      {/* Modal ajout au panier ou favoris alors que user non connecté */}
      {(addBookmark || addCartCo) && !isAuthenticated && (
        <div className="modal-message">
          <div className="modal-message-content">
            <img className="error-icon" src="../src/assets/erreur.png" alt="" />
            <strong className="error">Oopss ... </strong>
            <p className="error-message">Vous devez être connecté</p>
            <button type="button" className="button-retry" onClick={closeModal}>
              ↩️ retour
            </button>
          </div>
        </div>
      )}

      {/* Corps */}
      {errorMessage && <p>{errorMessage}</p>}
      {isLoading && <div className="loader" />}
      {isMobile ? (
        <div className="product-detail-container">
          <img
            className="product-detail-container-img"
            src={`${base_url}/public/${oneProduct?.image_product}`}
            alt={oneProduct?.product_name}
          />
          <div className="product-detail-container-desc">
            <h3 className="product-detail-container-desc-h3">
              {oneProduct?.product_name}
            </h3>
            <p className="product-detail-container-desc-p">
              espèce de la famille des Fabaceae
            </p>
            {/* Facilité de plantation */}
            <LeafRating />
          </div>
        </div>
      ) : (
        <div>
          <hgroup className="product-detail-container-desc-hgroup">
            <h3 className="product-detail-container-desc-h3">
              {oneProduct?.product_name}
            </h3>
            {/* Facilité de plantation */}
            <LeafRating />
          </hgroup>
          <div className="product-detail-container">
            <img
              className="product-detail-container-img"
              src={`${base_url}/public/${oneProduct?.image_product}`}
              alt={oneProduct?.product_name}
            />
          </div>
        </div>
      )}
      <div className="product-detail-cart-container">
        <header className="product-detail-cart">
          <p className="product-detail-cart-price">
            {oneProduct?.product_price} €
          </p>
          <div className="product-detail-cart btnAll">
            <button
              className="product-detail-cart-btnFav"
              type="button"
              onClick={() => setAddBookmark(true)}
            >
              <svg
                width="25px"
                height="23px"
                viewBox="0 0 25 23"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
              >
                <title>heart</title>
                <g
                  id="Page-1"
                  stroke="none"
                  stroke-width="1"
                  fill="none"
                  fill-rule="evenodd"
                >
                  <g
                    id="Full-Color"
                    transform="translate(-300.000000, -101.000000)"
                  >
                    <g id="heart" transform="translate(300.000000, 101.000000)">
                      <path
                        d="M24.5,7 C24.5,3.41 21.59,0.5 18,0.5 C15.681,0.5 13.65,1.719 12.5,3.547 C11.35,1.719 9.319,0.5 7,0.5 C3.41,0.5 0.5,3.41 0.5,7 C0.5,7.169 0.513,7.334 0.525,7.5 L0.5,7.5 C0.5,16.5 11.5,22.5 12.5,22.5 C13.5,22.5 24.5,16.5 24.5,7.5 L24.475,7.5 C24.487,7.334 24.5,7.169 24.5,7"
                        // id="Fill-1"
                        //fill="#30B96E"
                      />
                      <path
                        d="M-0.0002,7.0002 C-0.0002,6.7695512 0.0118609344,6.53610512 0.0351901669,6.29836913 C0.0948520269,5.69038637 0.98454279,5.6997967 1.03133137,6.3089054 C1.30920064,9.92629665 3.42292338,13.3148708 6.73061013,16.2471793 C8.97779027,18.2393346 11.9525171,20.0002 12.4998,20.0002 C13.0470829,20.0002 16.0218097,18.2393346 18.2689899,16.2471793 C21.5766766,13.3148708 23.6903994,9.92629665 23.9682686,6.3089054 C24.0150678,5.69965848 24.9050314,5.69044645 24.9644319,6.2985941 C24.9877475,6.53730178 24.9998,6.77058476 24.9998,7.0002 C24.9998,7.12130537 24.9954041,7.22990126 24.985131,7.37948746 C24.9947145,7.41814554 24.9998,7.45857888 24.9998,7.5002 C24.9998,11.6373125 22.8124471,15.4570184 19.2119347,18.7444427 C16.7287351,21.0117119 13.4145883,23.0002 12.4998,23.0002 C11.5850117,23.0002 8.27086491,21.0117119 5.78766532,18.7444427 C2.18715294,15.4570184 -0.0002,11.6373125 -0.0002,7.5002 C-0.0002,7.4577332 0.00509425482,7.41650294 0.0150587451,7.37713324 C0.00473433441,7.23044282 -0.0002,7.11771542 -0.0002,7.0002 Z"
                        id="Stroke-5"
                        fill="#1C7042"
                        fill-rule="nonzero"
                        opacity="0.239999995"
                      />
                      <path
                        d="M24.5,7 C24.5,3.41 21.59,0.5 18,0.5 C15.681,0.5 13.65,1.719 12.5,3.547 C11.35,1.719 9.319,0.5 7,0.5 C3.41,0.5 0.5,3.41 0.5,7 C0.5,7.169 0.513,7.334 0.525,7.5 L0.5,7.5 C0.5,16.5 11.5,22.5 12.5,22.5 C13.5,22.5 24.5,16.5 24.5,7.5 L24.475,7.5 C24.487,7.334 24.5,7.169 24.5,7 Z"
                        id="Stroke-8"
                        stroke="#1C7042"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </button>
            <button
              className="product-detail-cart-btnCart"
              type="button"
              onClick={() => {
                handleAddToCart();
                setAddCartCo(true);
              }}
            >
              <img className="icon-panier" src="/paner.svg" alt="icon panier" />{' '}
              Ajouter au panier
            </button>
          </div>
        </header>
        <section className="product-detail-desc">
          {/* <h2 className="product-detail-desc-h2">Description</h2> */}
          <p className="product-detail-desc-p">
            {oneProduct?.product_description}
          </p>
          <h2 className="product-detail-desc-h2">Impact environnemental</h2>
          <p className="product-detail-desc-p">
            {oneProduct?.product_localisation}
          </p>
          <p className="product-detail-desc-p">
            Capte du CO₂ Favorise la biodiversité Améliore les sols / lutte
            contre l’érosion Reboisement / coupe-vent / haie naturelle
          </p>
          <h2 className="product-detail-desc-h2">Impact estimé</h2>
          <p className="product-detail-desc-p">X kg de CO₂ captés sur 20 ans</p>
        </section>
      </div>
    </div>
  );
}

export default ProductDetail;
