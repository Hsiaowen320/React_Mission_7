import axios from "axios";
import { useLocation } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  const location = useLocation();
  const product = location.state?.productData;

  const addCart = async (id, productName, qty=1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      const response = await axios.post(
        `${API_BASE}/api/${API_PATH}/cart`, {
        data,
    });
      alert(`已將 ${productName} 加入購物車`)
    } catch (error) {
      console.log(error.response);
    }
  };
  return !product ? (
    <h2>查無此產品資訊</h2>
  ) : (
    <div className="container mt-3">
      <div className="col-md-4 mb-4" key={product.id}>
        <div className="card h-100">
          <img
            src={product.imageUrl}
            className="card-img-top"
            alt={product.title}
            style={{ height: "250px", objectFit: "cover" }}
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title fw-bold">{product.title}</h5>
            <p className="card-text">{product.description}</p>
            <p className="card-text mt-auto">
              售價：
              <span className="text-decoration-line-through text-muted me-2">
                ${product.origin_price}
              </span>
              <span className="fw-bold text-danger">${product.price}</span>
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addCart(product.id, product.title)}
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
