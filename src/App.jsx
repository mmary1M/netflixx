import React from "react";
import "./App.module.css";



export default function App() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">NETFLIX</h1>

        <h2>Entrar</h2>

        <form>
          <input 
            type="email" 
            placeholder="Email ou número de telefone"
            required 
          />

          <input 
            type="password" 
            placeholder="Senha"
            required 
          />

          <button className="login-btn">Entrar</button>

          <div className="remember">
            <label>
              <input type="checkbox" />
              Lembre-se de mim
            </label>
          </div>
        </form>

        <p className="signup">
          Novo na Netflix? <a href="#">Assine agora</a>
        </p>
      </div>
    </div>
  );
}