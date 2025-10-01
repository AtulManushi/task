import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProduct, updateProduct } from '../../features/productsSlice';
import { useNavigate, useParams } from 'react-router-dom';

function ProductForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const products = useSelector((state) => state.products.products);
  const existingProduct = products.find((p) => p._id === id);

  const unitOptions = ['weight', 'volume', 'height'];

  const subunitOptionsMap = {
    weight: ['kg', 'g', 'mg'],
    volume: ['ml', 'l', 'cl'],
    height: ['cm', 'm', 'mm'],
  };

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    subCategory: '',
    price: '',
    unit: '',
    subunit: '',
  });

  const [images, setImages] = useState([]); 

  useEffect(() => {
    if (existingProduct) {
      setFormData({
        title: existingProduct.title || '',
        category: existingProduct.category || '',
        subCategory: existingProduct.subCategory || '',
        price: existingProduct.price || '',
        unit: existingProduct.unit || '',
        subunit: existingProduct.subunit || '',
      });
    }
  }, [existingProduct]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    for (const key in formData) {
      payload.append(key, formData[key]);
    }
    
    for (let i = 0; i < images.length; i++) {
      payload.append('image', images[i]); 
    }

    if (id) {
      await dispatch(updateProduct({ id, productData: payload }));
    } else {
      await dispatch(createProduct(payload));
    }

    navigate('/products');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h3>{id ? 'Edit Product' : 'Add Product'}</h3>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-3">
          <label>Title</label>
          <input
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Product title"
          />
        </div>

        <div className="mb-3">
          <label>Category</label>
          <input
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
            placeholder="Category"
          />
        </div>

        <div className="mb-3">
          <label>Sub Category</label>
          <input
            name="subCategory"
            className="form-control"
            value={formData.subCategory}
            onChange={handleChange}
            placeholder="Sub category"
          />
        </div>

        <div className="mb-3">
          <label>Price</label>
          <input
            name="price"
            type="number"
            className="form-control"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Price"
            min={0}
            step="0.01"
          />
        </div>

        <div className="mb-3">
          <label>Unit</label>
          <select
            name="unit"
            className="form-control"
            value={formData.unit}
            onChange={(e) => {
              setFormData((prev) => ({
                ...prev,
                unit: e.target.value,
                subunit: '', 
              }));
            }}
            required
          >
            <option value="" disabled>
              Select unit
            </option>
            {unitOptions.map((unit) => (
              <option key={unit} value={unit}>
                {unit.charAt(0).toUpperCase() + unit.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Subunit</label>
          <select
            name="subunit"
            className="form-control"
            value={formData.subunit}
            onChange={handleChange}
            required
            disabled={!formData.unit}
          >
            <option value="" disabled>
              {formData.unit ? 'Select subunit' : 'Select unit first'}
            </option>
            {formData.unit &&
              subunitOptionsMap[formData.unit].map((subunit) => (
                <option key={subunit} value={subunit}>
                  {subunit.toUpperCase()}
                </option>
              ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Images (multiple allowed)</label>
          <input
            type="file"
            className="form-control"
            multiple
            onChange={handleImageChange}
            accept="image/*"
          />
        </div>

        <button className="btn btn-primary w-100" type="submit">
          {id ? 'Update' : 'Create'}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
