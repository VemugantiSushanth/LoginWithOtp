import React, { useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import "./auth.css";

function Menu() {
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      navigate("/");
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();

    navigate("/");
  };

  return (
    <div className="menu-container">
      <h1>Restaurant Menu</h1>

      <button onClick={logout}>Logout</button>

      <div className="menu-item">Chicken Biryani - ₹250</div>

      <div className="menu-item">Paneer Curry - ₹200</div>

      <div className="menu-item">Fried Rice - ₹180</div>
    </div>
  );
}

export default Menu;
