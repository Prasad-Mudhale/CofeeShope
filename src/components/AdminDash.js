import React from "react";

function AdminDashboard({ 
  handleLogout, teaList, handleFormSubmit, isEditing, 
  teaForm, setTeaForm, resetForm, handleEditClick, handleDeleteTea 
}) {
  return (
    <section className="dashboard-wrapper">
      <div className="dashboard-header">
        <h2>System Management Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      </div>

      {/* FORM FOR ADD / EDIT */}
      <div className="table-container" style={{ marginBottom: "30px" }}>
        <h3>{isEditing ? "Modify Inventory Item" : "Add New Inventory Entry"}</h3>
        <form onSubmit={handleFormSubmit} style={{ display: "flex", gap: "15px", alignItems: "flex-end" }}>
          <div className="form-group" style={{ margin: 0, flex: 2 }}>
            <label>Product Designation (Name)</label>
            <input 
              type="text" 
              value={teaForm.teaType} 
              onChange={(e) => setTeaForm({ ...teaForm, teaType: e.target.value })} 
              placeholder="e.g., Masala Chai" 
              required 
              style={{ padding: "10px" }} 
            />
          </div>
          <div className="form-group" style={{ margin: 0, flex: 1 }}>
            <label>Standard Cost (₹)</label>
            <input 
              type="number" 
              value={teaForm.teaCost} 
              onChange={(e) => setTeaForm({ ...teaForm, teaCost: e.target.value })} 
              placeholder="Price" 
              required 
              style={{ padding: "10px" }} 
            />
          </div>
          <button type="submit" className="login-btn" style={{ width: "auto", padding: "12px 25px", background: "#2e7d32" }}>
            {isEditing ? "Update Item" : "Save Item"}
          </button>
          {isEditing && <button type="button" onClick={resetForm} style={{ padding: "12px 15px", borderRadius: "8px", border: "1px solid #ccc", cursor: "pointer" }}>Cancel</button>}
        </form>
      </div>

      {/* INVENTORY DATABASE TABLE */}
      <div className="table-container">
        <h3>Live Item Inventory Database</h3>
        <table className="custom-table">
          <thead>
            <tr>
              <th>Item ID</th>
              <th>Product Designation</th>
              <th>Standard Cost</th>
              <th style={{ textAlign: "right" }}>Control Actions</th>
            </tr>
          </thead>
          <tbody>
            {teaList.map((tea) => (
              <tr key={tea.teaId}>
                <td>{tea.teaId}</td>
                <td className="tea-name">{tea.teaType}</td>
                <td className="tea-cost">₹{tea.teaCost}</td>
                <td style={{ textAlign: "right" }}>
                  <button onClick={() => handleEditClick(tea)} style={{ marginRight: "10px", padding: "6px 12px", background: "#0288d1", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
                  <button onClick={() => handleDeleteTea(tea.teaId)} style={{ padding: "6px 12px", background: "#d32f2f", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminDashboard;