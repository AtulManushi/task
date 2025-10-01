import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct } from '../../features/productsSlice';
import { useNavigate } from 'react-router-dom';

function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading, error } = useSelector((state) => state.products);
console.log(products.image);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  return (
    <div className="container mt-5">
      <h2>Products</h2>
      <button
        className="btn btn-success mb-3"
        onClick={() => navigate('/products/add')}
      >
        Add Product
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>SubCategory</th>
            <th>Price</th>
            <th>Unit</th>
            <th>Subunit</th>
            <th>Images</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && !loading && (
            <tr>
              <td colSpan="8" className="text-center">
                No products found.
              </td>
            </tr>
          )}

          {products.map((product) => (
            <tr key={product._id}>
              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>{product.subCategory}</td>
              <td>{product.price}</td>
              <td>{product.unit}</td>
              <td>{product.subunit}</td>
              <td>
                {product.image && product.image.length > 0 ? (
                  product.image.map((img, i) => (
                    <img
                      key={i}
                      src={`${import.meta.env.VITE_API_BASE_URL}uploads/${img}`} 
                      style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '5px' }}
                    />
                  ))
                ) : (
                  'No images'
                )}
              </td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/products/edit/${product._id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
