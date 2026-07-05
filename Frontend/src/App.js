import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Import your decoupled page components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Menu from "./components/Menu";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDash";
import Footer from "./components/Footer";

function App() {
  const [view, setView] = useState("home");
  const [teaList, setTeaList] = useState([]);
  const [cart, setCart] = useState([]);

  // Auth Context States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");

  // CRUD Management States
  const [isEditing, setIsEditing] = useState(false);
  const [currentTeaId, setCurrentTeaId] = useState(null);
  const [teaForm, setTeaForm] = useState({ teaType: "", teaCost: "" });

  const fetchTeas = () => {
    axios
      .get("http://localhost:8080/breakfast/getAllTeas")
      .then((response) => setTeaList(response.data))
      .catch((error) => console.log("Error fetching data:", error));
  };

  useEffect(() => {
    fetchTeas();
  }, []);

  // Cart Operations
  const addToCart = (tea) => {
    const existingItem = cart.find((item) => item.teaId === tea.teaId);
    if (existingItem) {
      setCart(cart.map((item) => item.teaId === tea.teaId ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...tea, quantity: 1 }]);
    }
  };

  const removeFromCart = (teaId) => {
    setCart(cart.filter((item) => item.teaId !== teaId));
  };

  // Secure API Login System
  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/breakfast/admin/login", { username, password })
      .then((response) => {
        if (response.data.status === "success") {
          setIsAdminAuthenticated(true);
          setView("admin-dashboard");
          setLoginError("");
        }
      })
      .catch((error) => {
        setLoginError(error.response?.data?.message || "Authentication rejected");
      });
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setUsername("");
    setPassword("");
    setView("home");
  };

  // ==========================================================================
// CORRECTED CRUD FUNCTIONS FOR APP.JS (PORTECTED & SYNCED)
// ==========================================================================

const handleFormSubmit = (e) => {
  e.preventDefault();
  
  if (isEditing) {
    // --- UPDATE EXISTING ITEM ---
    axios
      .put(`http://localhost:8080/breakfast/admin/updateTea/${currentTeaId}`, teaForm)
      .then((response) => {
        console.log("Update success:", response.data);
        fetchTeas(); // Instantly pulls clean, synced data from MySQL
        resetForm(); // Clears input text areas completely
      })
      .catch((err) => console.error("Error updating item:", err));
  } else {
    // --- ADD BRAND NEW ITEM ---
    axios
      .post("http://localhost:8080/breakfast/admin/addTea", teaForm)
      .then((response) => {
        console.log("Server saved item successfully:", response.data);
        
        // CRITICAL SYNC FIX: 
        // We force React to call fetchTeas() immediately after a successful save.
        // This ensures the new row in your table instantly gets its real MySQL auto-increment ID instead of 0!
        fetchTeas(); 
        resetForm(); // Resets form values to empty
      })
      .catch((err) => console.error("Error adding item:", err));
  }
};

const handleDeleteTea = (id) => {
  // If the item ID is 0, warn the developer/user that sync was broken
  if (id === 0 || !id) {
    alert("Cannot delete an unsynced item with ID 0. Refreshing table...");
    fetchTeas();
    return;
  }

  if (window.confirm(`Are you sure you want to delete product ID: ${id}?`)) {
    axios
      .delete(`http://localhost:8080/breakfast/admin/deleteTea/${id}`)
      .then((response) => {
        console.log("Delete success:", response.data);
        fetchTeas(); // Instantly updates your UI table rows to reflect the database deletion
      })
      .catch((err) => console.error("Error deleting item:", err));
  }
};
const handleEditClick = (tea) => {
  setIsEditing(true);
  setCurrentTeaId(tea.teaId); // Explicitly capture the database primary key ID
  setTeaForm({ teaType: tea.teaType, teaCost: tea.teaCost });
};

const resetForm = () => {
  setIsEditing(false);
  setCurrentTeaId(null);
  setTeaForm({ teaType: "", teaCost: "" }); // Clean out inputs so they don't hold old data
};


  return (
    <div className="app-container">
      <Navbar view={view} setView={setView} isAdminAuthenticated={isAdminAuthenticated} />

      <main className="main-content">
        {view === "home" && <Home setView={setView} />}
        
        {view === "menu" && (
          <Menu 
            teaList={teaList} 
            cart={cart} 
            addToCart={addToCart} 
            removeFromCart={removeFromCart} 
          />
        )}
        
        {view === "admin-login" && (
          <AdminLogin 
            username={username} setUsername={setUsername} 
            password={password} setPassword={setPassword} 
            loginError={loginError} handleLogin={handleLogin} 
          />
        )}
        
        {view === "admin-dashboard" && (
          <AdminDashboard 
            handleLogout={handleLogout} teaList={teaList} 
            handleFormSubmit={handleFormSubmit} isEditing={isEditing} 
            teaForm={teaForm} setTeaForm={setTeaForm} 
            resetForm={resetForm} handleEditClick={handleEditClick} 
            handleDeleteTea={handleDeleteTea} 
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;