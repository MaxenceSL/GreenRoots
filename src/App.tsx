import { Route, Routes } from 'react-router-dom';
import ProductDetail from './components/ProductDetail/ProductDetail';
import Landing from './components/Landing/Landing';
import Products from './components/Products/Products';
import Cart from './components/CartAll/Cart/Cart';
import AccountBookmarks from './components/Account/AccountBookmarks/AccountBookmarks';
import AccountOrders from './components/Account/AccountOrders/AccountOrders';
import Layout from './components/Tools/Layout';
import AccountModify from './components/Account/AccountModify/AccountModify';
import AboutUs from './components/Services/AboutUs/AboutUs';
import AccountMenu from './components/Account/AccountMenu/AccountMenu';
import ServicesMenu from './components/Services/ServicesMenu';
import Noticies from './components/Services/Noticies/Noticies';
import Policy from './components/Services/Policy/Policy';
import Error404 from './components/Error404/Error404';
import DashboardMenu from './components/Dashboard/DashboardMenu/DashboardMenu';
import Dashboard from './components/Dashboard/Dashboard';
import DashboardProducts from './components/Dashboard/DashboardProducts/DashboardProducts';
import { useEffect, useState } from 'react';
import type IProducts from './@types/products';
import axios from 'axios';
import ServicesHeader from './components/Services/ServicesHeader';
import { AuthProvider } from './contexts/AuthContext';
import { Login } from './components/auth/Login';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import type ICart from './@types/cart';
import type IOrders from './@types/orders';

function App() {
  const base_url = import.meta.env.VITE_BASE_URL;

  const [allProducts, setAllProducts] = useState<IProducts[]>([]);
  const [orders, setOrders] = useState<IOrders[]>([]);
  const [allBookmarks, setAllBookmarks] = useState<IProducts[]>([]);
  const [cart, setCart] = useState<ICart | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios.defaults.baseURL = base_url;
  }, []);

  const getProducts = async () => {
    setErrorMessage('');
    try {
      const response = await axios.get('/products');
      setAllProducts(response.data);
      console.log('test', response.data);
    } catch (e) {
      setErrorMessage('Erreur de chargement des produits');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <AuthProvider>
        <Routes>
          {/* Authentification */}
          <Route
            path="/login"
            element={<Login onSuccess={() => window.location.replace('/')} />}
          />

          {/* Routes publiques */}
          <Route
            path="/"
            element={
              <Layout
                titre={'Greenroots'}
                slogan={'Contribuer à la reforestation'}
              >
                {isLoading ? (
                  <p>Chargement des produits...</p>
                ) : (
                  <Landing allProducts={allProducts} setCart={setCart} />
                )}
              </Layout>
            }
          />
          <Route
            path="/products"
            element={
              <Layout
                titre={'Catalogue'}
                slogan={'Choisissez les arbres que vous souhaitez voir grandir'}
              >
                <Products allProducts={allProducts} cart={cart} />
              </Layout>
            }
          />
          <Route
            path="/products/:id"
            element={
              <Layout
                titre={'Nom du plant'}
                slogan={'Chaque plant a une histoire à faire pousser'}
              >
                <ProductDetail
                  allBookmarks={allBookmarks}
                  setAllBookmarks={setAllBookmarks}
                  cart={cart}
                  setCart={setCart}
                />
              </Layout>
            }
          />

          <Route
            path="/aboutUs"
            element={
              <Layout
                titre={'Réglementations'}
                slogan={'Une histoire de racines et d’engagement'}
              >
                <div className="services-page">
                  <ServicesHeader />
                  <div className="services-body">
                    <ServicesMenu />
                    <AboutUs />
                  </div>
                </div>
              </Layout>
            }
          />

          <Route
            path="/noticies"
            element={
              <Layout
                titre={'Réglementations'}
                slogan={'Une histoire de racines et d’engagement'}
              >
                <div className="services-page">
                  <ServicesHeader />
                  <div className="services-body">
                    <ServicesMenu />
                    <Noticies />
                  </div>
                </div>
              </Layout>
            }
          />

          <Route
            path="/policy"
            element={
              <Layout
                titre={'Réglementations'}
                slogan={'Une histoire de racines et d’engagement'}
              >
                <div className="services-page">
                  <ServicesHeader />
                  <div className="services-body">
                    <ServicesMenu />
                    <Policy />
                  </div>
                </div>
              </Layout>
            }
          />

          {/* Routes protégées - utilisateur connecté */}
          <Route
            element={
              <ProtectedRoute roles={['customer', 'manager', 'admin']} />
            }
          >
            <Route
              path="/account"
              element={
                <Layout
                  titre={'Mon Compte'}
                  slogan={'Votre forêt, vos actions, votre impact'}
                >
                  <AccountMenu />
                  <AccountModify />
                </Layout>
              }
            />

            <Route
              path="/account/bookmarks"
              element={
                <Layout
                  titre={'Mon Compte'}
                  slogan={'Les graines de vos envies vous attendent'}
                >
                  <AccountMenu />
                  <AccountBookmarks
                    allBookmarks={allBookmarks}
                    setAllBookmarks={setAllBookmarks}
                    cart={cart}
                  />
                </Layout>
              }
            />

            <Route
              path="/account/orders"
              element={
                <Layout
                  titre={'Mon Compte'}
                  slogan={' Suivez les traces de votre engagement écologique'}
                >
                  <AccountMenu />
                  <AccountOrders orders={orders} setOrders={setOrders} />
                </Layout>
              }
            />
            {/* <Route
							path="/account/orders/detail"
							element={<AccountOrderDetail />}
						/> */}

            <Route
              path="/cart"
              element={
                <Layout
                  titre={'Mon Panier'}
                  slogan={' Prêt à faire germer votre engagement ?'}
                >
                  <Cart
                    cart={cart}
                    setCart={setCart}
                    isLoading={isLoading}
                    setIsLoading={setIsLoading}
                  />
                </Layout>
              }
            />

            <Route
              path="/dashboard"
              element={
                <Layout
                  titre={'Dashboard'}
                  slogan={' Suivez les traces de votre engagement écologique'}
                >
                  <DashboardMenu />
                  <Dashboard />
                </Layout>
              }
            />
          </Route>

          {/* Routes admin et manager */}
          <Route element={<ProtectedRoute roles={['admin', 'manager']} />}>
            <Route
              path="/dashboard/products"
              element={
                <Layout
                  titre={'Dashboard'}
                  slogan={' Suivez les traces de votre engagement écologique'}
                >
                  <DashboardMenu />
                  <DashboardProducts
                    allProducts={allProducts}
                    setAllProducts={setAllProducts}
                  />
                </Layout>
              }
            />

            <Route
              path="/products/edit-product/:id"
              element={
                <Layout
                  titre={'Nom du plant'}
                  slogan={'Chaque plant a une histoire à faire pousser'}
                >
                  <DashboardMenu />
                </Layout>
              }
            />
          </Route>

          {/* Redirection */}
          <Route path="*" element={<Error404 />} />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
