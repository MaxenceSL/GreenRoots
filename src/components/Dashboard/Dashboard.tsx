import DashboardBtnPopularPrdct from "./DashboardTools/DashboardBtnPopularPrdct";
import "./Dashboard.scss";

function Dashboard() {
	return (
		<div className="dashboard-container">
			<section className="dashboard-container-stat">
				<div className="dashboard-container-stat-cart firstCart">
					<p className="dashboard-container-stat-cart-p">Total des revenus</p>
					<h1 className="dashboard-container-stat-cart-h1">€81 000</h1>
					<strong className="dashboard-container-stat-cart-strong up">
						<svg
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							focusable="false"
						>
							<path
								d="M3.55291 15.4191L6.38134 10.5201L11.2803 13.3485L15.523 6.00007"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-miterlimit="5.759"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								d="M12.625 6.77661L15.5228 6.00015L16.2992 8.89793"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						10,6%
						<em className="dashboard-container-stat-cart-strong-em">
							depuis la semaine dernière
						</em>
					</strong>
				</div>
				<div className="dashboard-container-stat-cart secondCart">
					<p className="dashboard-container-stat-cart-p">Nombre de clients</p>
					<h1 className="dashboard-container-stat-cart-h1">5 000</h1>
					<strong className="dashboard-container-stat-cart-strong up">
						<svg
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							focusable="false"
						>
							<path
								d="M3.55291 15.4191L6.38134 10.5201L11.2803 13.3485L15.523 6.00007"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-miterlimit="5.759"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								d="M12.625 6.77661L15.5228 6.00015L16.2992 8.89793"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						1,5%
						<em className="dashboard-container-stat-cart-strong-em">
							depuis la semaine dernière
						</em>
					</strong>
				</div>
				<div className="dashboard-container-stat-cart thirdCart">
					<p className="dashboard-container-stat-cart-p">
						Nombre de transactions
					</p>
					<h1 className="dashboard-container-stat-cart-h1">12 000</h1>
					<strong className="dashboard-container-stat-cart-strong down">
						<svg
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							focusable="false"
						>
							<path
								d="M3.41602 4.42603L6.42297 9.2175L11.2144 6.21054L15.7249 13.3977"
								stroke="#E52B67"
								stroke-width="1.4"
								stroke-miterlimit="5.759"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								d="M12.8 12.7284L15.7245 13.3976L16.3936 10.4731"
								stroke="#FF0000"
								stroke-width="1.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						3,6%
						<em className="dashboard-container-stat-cart-strong-em">
							depuis la semaine dernière
						</em>
					</strong>
				</div>
				<div className="dashboard-container-stat-cart fourthCart">
					<p className="dashboard-container-stat-cart-p">Nombre de produits</p>
					<h1 className="dashboard-container-stat-cart-h1">5 000</h1>
					<strong className="dashboard-container-stat-cart-strong up">
						<svg
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							focusable="false"
						>
							<path
								d="M3.55291 15.4191L6.38134 10.5201L11.2803 13.3485L15.523 6.00007"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-miterlimit="5.759"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								d="M12.625 6.77661L15.5228 6.00015L16.2992 8.89793"
								stroke="#04910C"
								stroke-width="1.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						1,5%
						<em className="dashboard-container-stat-cart-strong-em">
							depuis la semaine dernière
						</em>
					</strong>
				</div>
			</section>
			<section className="dashboard-container-transactions">
				<table className="dashboard-container-transactions-table">
					<caption className="dashboard-container-transactions-table-caption">
						Dernières transactions
					</caption>
					<thead className="dashboard-container-transactions-table-thead">
						<tr>
							<th scope="col">Client</th>
							<th scope="col">Date</th>
							<th scope="col">Montant</th>
						</tr>
					</thead>
					<tbody>
						<tr className="dashboard-container-transactions-table-thead-trbody">
							<th scope="row">Buzzcocks</th>
							<td>24.05.1976</td>
							<td>€9,00</td>
						</tr>
						<tr className="dashboard-container-transactions-table-thead-trbody">
							<th scope="row">The Clash</th>
							<td>22.01.1976</td>
							<td>€6,00</td>
						</tr>

						<tr className="dashboard-container-transactions-table-thead-trbody">
							<th scope="row">The Stranglers</th>
							<td>08.12.1974</td>
							<td>€17,00</td>
						</tr>
					</tbody>
					<tfoot>
						<tr>
							<th scope="row" colSpan={2}>
								Nombre total de commandes
							</th>
							<td colSpan={1}>€77,00</td>
						</tr>
					</tfoot>
				</table>
			</section>
			<section className="dashboard-container-products">
				<h1 className="dashboard-container-products-h1">Produits Populaire</h1>
				<div className="dashboard-container-products-div">
					<h2 className="dashboard-container-products-div-h2">Produits</h2>
					<nav className="dashboard-container-products-div-nav">
						<DashboardBtnPopularPrdct />
						<DashboardBtnPopularPrdct />
						<DashboardBtnPopularPrdct />
						<DashboardBtnPopularPrdct />
						<DashboardBtnPopularPrdct />
					</nav>
				</div>
			</section>
		</div>
	);
}

export default Dashboard;
