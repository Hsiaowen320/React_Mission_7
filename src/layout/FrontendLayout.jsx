import { Outlet, Link } from "react-router";

function FrontendLayout() {
  return (
    <>
      <header className="mb-4">
        <nav className="nav">
            <Link className="nav-link" to="/">首頁</Link>
            <Link className="nav-link" to="/product">產品列表</Link>
            <Link className="nav-link" to="/cart">購物車</Link>
            <Link className="nav-link" to="/checkout">結帳</Link>
            <Link className="nav-link" to="/login">登入</Link>
        </nav>        
      </header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
}

export default FrontendLayout;
