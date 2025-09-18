import { NavLink } from 'react-router-dom';
import './DashboardMenu.scss';

function DashboardMenu() {
  return (
    <nav className="accountMenu-nav">
      <NavLink className="accountMenu-nav-a" to="/dashboard" end>
        {' '}
        {/*L’attribut "end" signifie “Active ce lien seulement si la route est exactement /account, pas /account/*”*/}
        <div>
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.32873 0.515701C9.3873 0.567763 9.44276 0.623222 9.49482 0.681792L15.4948 7.43179C15.8202 7.79789 16 8.27069 16 8.76052V16.0001C16 17.1047 15.1046 18.0001 14 18.0001H10.002C10.0013 18.0001 10.0007 18.0001 10 18.0001H6C5.99934 18.0001 5.99868 18.0001 5.99803 18.0001H2C0.89543 18.0001 0 17.1047 0 16.0001V8.76052C0 8.27069 0.179757 7.79789 0.505181 7.43179L6.50518 0.681792C7.23902 -0.143774 8.50316 -0.218135 9.32873 0.515701ZM7 16.0001H9V12.0001H7V16.0001ZM11 16.0001V11.0001C11 10.4478 10.5523 10.0001 10 10.0001H6C5.44772 10.0001 5 10.4478 5 11.0001V16.0001H2V8.76052L8 2.01052L14 8.76052V16.0001H11Z"
              fill="black"
            />
          </svg>
          <span className="accountMenu-nav-a-span dashboard-span">
            Dashboard
          </span>
        </div>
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

      <NavLink className="accountMenu-nav-a" to="/dashboard/products">
        <div>
          <svg
            width="16"
            height="10"
            viewBox="0 0 16 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M2 8V10H0V8H2ZM15 8C15.5523 8 16 8.44771 16 9C16 9.55229 15.5523 10 15 10H5C4.44772 10 4 9.55229 4 9C4 8.44771 4.44772 8 5 8H15ZM2 4V6H0V4H2ZM15 4C15.5523 4 16 4.44772 16 5C16 5.55228 15.5523 6 15 6H5C4.44772 6 4 5.55228 4 5C4 4.44772 4.44772 4 5 4H15ZM2 0V2H0V0H2ZM15 0C15.5523 0 16 0.447715 16 1C16 1.55228 15.5523 2 15 2H5C4.44772 2 4 1.55228 4 1C4 0.447715 4.44772 0 5 0H15Z"
              fill="#0E0E0E"
            />
          </svg>
          <span className="accountMenu-nav-a-span dashboard-span">
            Produits
          </span>
        </div>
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

      <NavLink className="accountMenu-nav-a " to="/dashboard/ordres">
        <div>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M11.5459 3.57029C11.9641 3.15205 12.5498 2.9466 13.1377 3.01192L21 3L20.9881 10.8623C21.0534 11.4502 20.848 12.0359 20.4297 12.4541L11.4541 21.4297C10.6937 22.1901 9.46093 22.1901 8.70056 21.4297L2.57027 15.2994C1.80991 14.5391 1.80991 13.3063 2.57027 12.5459L11.5459 3.57029ZM13 5L3.94704 13.9227L10.0773 20.053L19 11V5H13ZM14 8L16 10L14 12L12 10L14 8Z"
              fill="black"
            />
          </svg>
          <span className="accountMenu-nav-a-span dashboard-span">
            Commandes
          </span>
        </div>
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

export default DashboardMenu;
