import { Outlet, Link } from "react-router";

function AdminLayout() {
  return (
    <>
      <header className="mb-4">
        <nav className="nav">
            <Link className="nav-link" to="/admin/product">後台產品列表</Link>
            <Link className="nav-link" to="/admin/order">後台訂單列表</Link>
        </nav>        
      </header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
}

export default AdminLayout;
