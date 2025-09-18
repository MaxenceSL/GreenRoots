import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function DashboardBtnListPrdct() {
  const [isOpen, setIsOpen] = useState(false);

  const showDetails1 = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        type="button"
        onClick={showDetails1}
        className="dashboard-container-products-div-nav-button"
      >
        <article className="dashboard-container-products-div-nav-button-article">
          <div className="products-article-img-container picture-container">
            <img
              className="dashboard-container-products-div-nav-button-picture"
              src="https://journalmetro.com/wp-content/uploads/2022/04/arbres.jpg?w=1051"
              alt=""
            />
          </div>
          <span className="dashboard-container-products-div-nav-button-article-span">
            <h2 className="order-number">British Columbia</h2>
            <h3>Body copy description</h3>
          </span>
        </article>
        <svg
          width="18"
          height="18"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 44 44"
          className={
            !isOpen
              ? 'accountMenu-nav-a-svg'
              : 'accountMenu-nav-a-svg rotate180deg'
          }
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
      </button>
      {isOpen && (
        <hgroup className="dashboard-container-products-div-nav-button-details listproducts-details">
          <h4 className="details-carac">Prix </h4>
          <em className="details-carac-p">€32,50</em>
          <h4 className="details-carac">Stock </h4>
          <em className="details-carac-p">250 p</em>
          <h4 className="details-carac">Statut </h4>
          <em className="tagSuccess">Disponible</em>
          <h4 className="details-carac">Date </h4>
          <em className="details-carac-p">17.04.2025</em>
          <h4 className="details-carac">Action</h4>
          <em className="details-carac-p">
            <button type="button" className="listproducts-details-btnEdit">
              <svg
                width="24"
                height="18"
                viewBox="0 0 24 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z"
                  stroke="#1A1A1A"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z"
                  stroke="#1A1A1A"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <NavLink
              className="listproducts-details-linkEdit"
              to="/dashboard/edit-product/1"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M20 14.66V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0391 2 20.5304 2 20V6C2 5.46957 2.21071 4.96086 2.58579 4.58579C2.96086 4.21071 3.46957 4 4 4H9.34M18 2L22 6L12 16H8V12L18 2Z"
                  stroke="#1A1A1A"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </NavLink>
            <button type="button" className="listproducts-details-btnEdit">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
                  stroke="#E52B67"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </em>
        </hgroup>
      )}
    </>
  );
}

export default DashboardBtnListPrdct;
