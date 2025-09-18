import { NavLink } from 'react-router-dom';
import type ICart from '../../../@types/cart';
import type IProducts from '../../../@types/products';
import './AccountBookmarks.scss';
import axios from 'axios';
import { useEffect, useState } from 'react';
import ModalAddToCart from '../ModalAddToCart/ModalAddToCart';

interface BookmarksProps {
  allBookmarks: IProducts[];
  setAllBookmarks: React.Dispatch<React.SetStateAction<IProducts[]>>;
  cart: ICart | null;
}

function AccountBookmarks({
  allBookmarks,
  setAllBookmarks,
  cart,
}: BookmarksProps) {
  const base_url = import.meta.env.VITE_BASE_URL;

  const token = localStorage.getItem('token');
  let decoded: { userId: number } | null = null;

  const quantityDefault = 1;

  const [addToCartModal, setAddToCartModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState<boolean>(false);
  const [errorMessageCart, setErrorMessageCart] = useState('');

  if (token) {
    try {
      decoded = JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      console.error('Erreur de décodage du token', e);
    }
  }

  // Récupération des favoris de l'utilisateur connecté
  useEffect(() => {
    if (!token || !decoded) return;

    const getBookmarks = async () => {
      try {
        const response = await axios.get(
          `${base_url}/bookmarks/${decoded!.userId}/products`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setAllBookmarks(response.data);
      } catch (e) {
        console.error('Erreur récupération favoris', e);
      }
    };

    getBookmarks();
  }, []);

  // Fonction de suppression d’un produit des favoris
  const handleWithdrawBookmark = async (product: IProducts) => {
    if (!token || !decoded) return;

    try {
      const response = await axios.delete(
        `${base_url}/bookmarks/${decoded.userId}/products/${product.id_product}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      if (response.status === 200) {
        const updatedBookmarks = allBookmarks.filter(
          (p) => p.id_product !== product.id_product,
        );
        setAllBookmarks(updatedBookmarks);
      } else {
        throw new Error('Échec de la suppression');
      }
    } catch (error) {
      console.error('Erreur suppression favori', error);
      alert('Une erreur est survenue lors de la suppression.');
    }
  };

  //ajouter au panier
  const handleAddToCart = async (product: IProducts) => {
    if (!product || !cart?.id_cart) return;

    try {
      await axios.post(
        `${base_url}/product-carts`,
        {
          id_cart: cart.id_cart,
          id_product: product.id_product,
          product_quantity: quantityDefault,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // const updatedCart = await axios.get(`${base_url}/product-carts`, {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // });

      // setCart(updatedCart.data);

      setErrorMessageCart('produit ajouté');
      setSuccessMessage(true);
      setAddToCartModal(true);
    } catch (e) {
      console.error("Erreur lors de l'ajout au panier :", e);
      setErrorMessageCart("Erreur lors de l'ajout au panier");
      setSuccessMessage(false);
    }
  };

  return (
    <div className="products AccountResize">
      <h1 className="products-h1">Favoris</h1>
      {allBookmarks.length === 0 ? (
        <p className="noBookmarks">Aucun favori</p>
      ) : (
        <section className="products-section bookmarks-section">
          {allBookmarks.map((product) => (
            <article
              key={product.id_product}
              className="products-article bookmark"
            >
              <div className="bookmarks-container">
                <NavLink to={`/products/${product.id_product}`}>
                  <div className="products-article-img-container bookmarks-img-container">
                    <img
                      className="products-article-img"
                      src={`${base_url}/public/${product.image_product}`}
                      alt={product.product_name}
                    />
                  </div>
                </NavLink>
                <span className="bookmarks-container-desc products-article-desc">
                  <h2>{product.product_name}</h2>
                  <p className="products-article-desc-p">
                    {product.product_localisation}
                  </p>
                  <p>{product.product_price}€</p>
                </span>
              </div>
              <div>
                <button
                  type="button"
                  className="products-article-btnCart"
                  onClick={() => handleAddToCart(product)}
                >
                  <img
                    className="icon-panier"
                    src="/paner.svg"
                    alt="icon panier"
                  />{' '}
                </button>
                <button
                  type="button"
                  className="products-article-btnCart"
                  onClick={() => handleWithdrawBookmark(product)}
                >
                  <svg
                    width="26"
                    height="23"
                    viewBox="0 0 26 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M25 7C25 3.41 22.09 0.5 18.5 0.5C16.181 0.5 14.15 1.719 13 3.547C11.85 1.719 9.81898 0.5 7.49998 0.5C3.90998 0.5 0.999985 3.41 0.999985 7C0.999985 7.169 1.01298 7.334 1.02498 7.5H0.999985C0.999985 16.5 12 22.5 13 22.5C14 22.5 25 16.5 25 7.5H24.975C24.987 7.334 25 7.169 25 7Z"
                      fill="#FF2C55"
                    />
                    <path
                      opacity="0.24"
                      d="M0.499786 7.0002C0.499786 6.76955 0.511847 6.53611 0.535177 6.29837C0.594838 5.69039 1.48453 5.6998 1.53132 6.30891C1.80919 9.9263 3.92291 13.3149 7.2306 16.2472C9.47778 18.2393 12.4525 20.0002 12.9998 20.0002C13.5471 20.0002 16.5218 18.2393 18.769 16.2472C22.0767 13.3149 24.1904 9.9263 24.4683 6.30891C24.5151 5.69966 25.405 5.69045 25.4644 6.2986C25.4877 6.5373 25.4998 6.77059 25.4998 7.0002C25.4998 7.12131 25.4954 7.2299 25.4851 7.37949C25.4947 7.41815 25.4998 7.45858 25.4998 7.5002C25.4998 11.6373 23.3124 15.457 19.7119 18.7444C17.2287 21.0117 13.9146 23.0002 12.9998 23.0002C12.085 23.0002 8.77085 21.0117 6.28765 18.7444C2.68714 15.457 0.499786 11.6373 0.499786 7.5002C0.499786 7.45773 0.505081 7.4165 0.515045 7.37713C0.504721 7.23044 0.499786 7.11772 0.499786 7.0002Z"
                      fill="black"
                    />
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M25 7C25 3.41 22.09 0.5 18.5 0.5C16.181 0.5 14.15 1.719 13 3.547C11.85 1.719 9.81898 0.5 7.49998 0.5C3.90998 0.5 0.999985 3.41 0.999985 7C0.999985 7.169 1.01298 7.334 1.02498 7.5H0.999985C0.999985 16.5 12 22.5 13 22.5C14 22.5 25 16.5 25 7.5H24.975C24.987 7.334 25 7.169 25 7Z"
                      stroke="black"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M10.5 8.5L12.5 4L15 1.5L14 3.5L12 8.5L14 11.5L12 16L12.5 18.5L11 16L13 11.5L10.5 8.5Z"
                      fill="black"
                    />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
      <div className="bookmarks-btnAdd-container">
        <button className="bookmarks-btnAdd" type="button">
          <em className="bookmarks-btnAdd-em">+</em>Ajouter
        </button>
      </div>
      {/* Affichage de la modale d'édition */}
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

export default AccountBookmarks;
