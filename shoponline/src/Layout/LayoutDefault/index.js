import { Link, NavLink, Outlet } from "react-router-dom";
import "./LayoutDefault.scss";
import CartMini from "../../Components/CartMini";
function LayoutDefault() {
  return (
    <div className="layout-default">
      <header className="layout-default_header">
        <div className="layout-default_logo">
          <Link to='/'>Logo</Link>
        </div>
        <div className="layout-default_cart">
          <CartMini/>
        </div>
      </header>
      <main className="layout-default_main">
        <Outlet />
      </main>
      <footer className="layout-default_footer">Copy by entidi</footer>
    </div>
  );
}
export default LayoutDefault;
