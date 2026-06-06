import { useState, useEffect } from "react";

const BASE = "https://products-backend-y8ek.onrender.com/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  // GET
  const loadProducts = () =>
    fetch(BASE).then((r) => r.json()).then(setProducts);
  useEffect(() => { loadProducts(); }, []);

  // POST
  const addProduct = async () => {
    if (!name.trim()) return;
    await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), price: Number(price) || 0 }),
    });
    setName(""); setPrice(""); loadProducts();
  };

  // PUT
  const startEdit = (p) => {
    setEditingId(p.id); setEditName(p.name); setEditPrice(String(p.price));
  };
  const saveEdit = async (id) => {
    await fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName.trim(), price: Number(editPrice) || 0 }),
    });
    setEditingId(null); loadProducts();
  };

  // DELETE
  const deleteProduct = async (id) => {
    await fetch(`${BASE}/${id}`, { method: "DELETE" });
    loadProducts();
  };

  return (
    <div style={{ maxWidth: 640, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Products</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr><th>Name</th><th>Price</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              {editingId === p.id ? (
                <>
                  <td><input value={editName} onChange={(e) => setEditName(e.target.value)} /></td>
                  <td><input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} /></td>
                  <td>
                    <button onClick={() => saveEdit(p.id)}>Save (PUT)</button>{" "}
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>
                    <button onClick={() => startEdit(p)}>Edit</button>{" "}
                    <button onClick={() => deleteProduct(p.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add a product (POST)</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />{" "}
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" />{" "}
      <button onClick={addProduct}>Add</button>
    </div>
  );
}