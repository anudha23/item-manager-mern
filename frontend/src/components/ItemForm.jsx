import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const defaultValues = {
    name: "",
    category: "",
    materialType: "",
    price: "",
    description: "",
    imageUrl: "",
    discountPercentage: "",
  };

  const [formData, setFormData] = useState(
    initialValues ? { ...defaultValues, ...initialValues } : defaultValues
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      discountPercentage: Number(formData.discountPercentage),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <div className="form-group">
        <label>Item Name</label>
        <input name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Category</label>
        <input name="category" value={formData.category} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Material Type</label>
        <input name="materialType" value={formData.materialType} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Price ($)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>Discount Percentage (%)</label>
        <input
          type="number"
          name="discountPercentage"
          value={formData.discountPercentage}
          onChange={handleChange}
          min="0"
          max="100"
          step="0.1"
          placeholder="0"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Image URL</label>
        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />
      </div>

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;