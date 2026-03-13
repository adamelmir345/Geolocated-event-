import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import "./Login.css";
import { userAPI } from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";

interface LoginProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Login({ isOpen = true, onClose }: LoginProps) {
  if (!isOpen) return null;
  
  const navigate = useNavigate();
  const { login, setShowAuthLoader } = useAuth();
  
  const [isTyping, setIsTyping] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    const cloudElement = document.querySelector('.signin-cloud-face-container');
    if (cloudElement) {
      const rect = cloudElement.getBoundingClientRect();
      const cloudCenterX = rect.left + rect.width / 2;
      const cloudCenterY = rect.top + rect.height / 2;
      const deltaX = cursor.x - cloudCenterX;
      const deltaY = cursor.y - cloudCenterY;
      const maxOffset = 8;
      const offsetX = Math.max(-maxOffset, Math.min(maxOffset, deltaX * 0.1));
      const offsetY = Math.max(-maxOffset, Math.min(maxOffset, deltaY * 0.1));
      setEyePos({ x: offsetX, y: offsetY });
    } else {
      const offsetX = ((cursor.x / window.innerWidth) - 0.5) * 16;
      const offsetY = ((cursor.y / window.innerHeight) - 0.5) * 8;
      setEyePos({ x: offsetX, y: offsetY });
    }
  }, [cursor]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const emailInput = document.getElementById("signin-email") as HTMLInputElement;
    const passwordInput = document.getElementById("signin-password") as HTMLInputElement;
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    try {
      const response = await userAPI.login(email, password);
      if (response.token && response.user) {
        login(response.user, response.token);
      }
      emailInput.value = "";
      passwordInput.value = "";
      onClose?.();
      setShowAuthLoader(true);
      setTimeout(() => {
        setShowAuthLoader(false);
        navigate('/dashboard');
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue lors de la connexion");
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content sign-in-modal" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </span>
        
        <div className="sign-in-container">
          <div className="signin-cloud-face-container">
            <svg className="cloud-svg" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="signinCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E0F2FE" stopOpacity="1" />
                  <stop offset="50%" stopColor="#BAE6FD" stopOpacity="1" />
                  <stop offset="100%" stopColor="#93C5FD" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path
                d="M 50 60 Q 30 40 50 30 Q 60 10 80 20 Q 100 5 120 20 Q 140 10 160 25 Q 180 20 190 40 Q 200 50 190 60 Q 200 70 190 80 Q 180 100 160 90 Q 140 110 120 95 Q 100 110 80 100 Q 60 110 50 90 Q 30 100 20 80 Q 10 70 20 60 Q 10 50 20 40 Q 30 20 50 30 Z"
                fill="url(#signinCloudGradient)"
                stroke="#BAE6FD"
                strokeWidth="1"
                opacity="0.9"
              />
            </svg>
            
            {["left", "right"].map((side, idx) => (
              <div
                key={side}
                className="eye-container-cartoon"
                style={{
                  top: "45%",
                  left: idx === 0 ? "35%" : "60%",
                  width: 40,
                  height: isTyping ? 4 : blink ? 6 : 30,
                  borderRadius: isTyping || blink ? "2px" : "50%",
                  backgroundColor: isTyping ? "black" : "white",
                  transition: "all 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
                {!isTyping && (
                  <div
                    className="eye-pupil-cartoon"
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: "black",
                      transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
                      transition: "transform 0.05s ease-out",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <form className="sign-in-form" onSubmit={handleSubmit}>
            {error && (
              <div style={{ color: "#ef4444", marginBottom: "1rem", fontSize: "0.875rem" }}>
                {error}
              </div>
            )}
            <div className="form-group">
              <label className="form-label" htmlFor="signin-email">Email</label>
              <input type="email" id="signin-email" className="form-input" placeholder="Votre email" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="signin-password">Mot de passe</label>
              <input
                type="password"
                id="signin-password"
                className="form-input"
                placeholder="Mot de passe"
                required
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
              />
            </div>
            <button type="submit" className="form-submit-btn" disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
