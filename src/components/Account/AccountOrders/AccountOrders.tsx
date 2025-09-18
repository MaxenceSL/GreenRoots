import { useEffect, useState } from 'react';
import type IOrders from '../../../@types/orders';
import { useAuth } from '../../../contexts/AuthContext';
import axios from 'axios';

interface ordersProps {
  orders: IOrders[];
  setOrders: React.Dispatch<React.SetStateAction<IOrders[]>>;
}

function AccountOrders({ orders, setOrders }: ordersProps) {
  const user = useAuth();
  const base_url = import.meta.env.VITE_BASE_URL;
  const token = localStorage.getItem('token');

  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          `${base_url}/users/${user.user?.id}/orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setOrders(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des commandes :', error);
      }
    };
    fetchOrders();
  }, [base_url, token, setOrders]);

  const totalAmount = orders
    .reduce((acc, order) => acc + Number(order.order_total), 0)
    .toFixed(2);

  return (
    <div className="products AccountOrderResize">
      <h1 className="products-h1">Historique de vos commandes</h1>
      {orders.length === 0 ? (
        <p>Aucune commande trouvée.</p>
      ) : (
        orders.slice(0, visibleCount).map((order) => (
          <section key={order.id_order} className="products-section">
            <article className="products-article top-article">
              <div className="cart-desc">
                <div className="products-article-img-container img-cart">
                  <img
                    className="products-article-img"
                    src="https://journalmetro.com/wp-content/uploads/2022/04/arbres.jpg?w=1051"
                    alt=""
                  />
                </div>
                <span className="products-article-desc">
                  <h2>Commande n°</h2>
                  <p className="products-article-desc-p">
                    GR2025-0{order.id_order}
                  </p>
                </span>
              </div>
              <strong>{Number(order.order_total).toFixed(2)} €</strong>
            </article>
            {visibleCount < orders.length && (
              <div className="account-buttonContainer">
                <button
                  type="button"
                  className="button-more"
                  onClick={() => setVisibleCount((prev) => prev + 5)}
                >
                  Voir +
                </button>
              </div>
            )}
          </section>
        ))
      )}
      <article className="cart-article-summary">
        <p>
          Montant total de vos commandes :{' '}
          <em className="cart-article-summary-em">{totalAmount} €</em>
        </p>
      </article>
    </div>
  );
}

export default AccountOrders;
