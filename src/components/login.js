import React, { useState, useEffect } from "react";
import "./auth.css";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("email"); // email or phone
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    setEmail("");
    setPassword("");
    setPhone("");
    setOtp("");
    setOtpSent(false);
  }, []);

  // Email login
  const handleLogin = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Login successful");
      navigate("/menu");
    }
  };

  // Send OTP
  const sendOtp = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithOtp({
      phone: phone,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("OTP sent successfully");
      setOtpSent(true);
    }
  };

  // Verify OTP
  const verifyOtp = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.verifyOtp({
      phone: phone,
      token: otp,
      type: "sms",
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Login successful");
      navigate("/menu");
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={
          mode === "email" ? handleLogin : otpSent ? verifyOtp : sendOtp
        }
        autoComplete="off"
      >
        <h2>{mode === "email" ? "Login" : "Login with Phone"}</h2>

        {mode === "email" ? (
          <>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              autoComplete="off"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </>
        ) : (
          <>
            <input
              type="tel"
              placeholder="Enter phone number (+91XXXXXXXXXX)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            {otpSent && (
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            )}
          </>
        )}

        <button type="submit">
          {mode === "email" ? "Login" : otpSent ? "Verify OTP" : "Send OTP"}
        </button>

        {mode === "email" ? (
          <>
            <p className="auth-link">
              Don't have account? <Link to="/signup">Signup</Link>
            </p>

            <p className="auth-link">
              Or{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setMode("phone")}
              >
                Signup with Phone Number
              </span>
            </p>
          </>
        ) : (
          <p className="auth-link">
            Back to{" "}
            <span
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setMode("email")}
            >
              Email Login
            </span>
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
