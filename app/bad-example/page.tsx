import Link from "next/link"

// EJEMPLO MALO - Múltiples problemas intencionales
export default function BadExample() {
  return (
    <div
      style={{
        background: "linear-gradient(45deg, #ff00ff, #00ffff, #ffff00, #ff0000)",
        minHeight: "100vh",
        fontFamily: "Comic Sans MS, cursive",
      }}
    >
      {/* Header con problemas de contraste y accesibilidad */}
      <div
        style={{
          background: "#ff69b4",
          padding: "5px",
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <div style={{ color: "#ff1493", fontSize: "14px" }}>LOGO</div>
        <div style={{ color: "#ff1493", fontSize: "12px" }}>Home</div>
        <div style={{ color: "#ff1493", fontSize: "12px" }}>About</div>
        <div style={{ color: "#ff1493", fontSize: "12px" }}>Contact</div>
      </div>

      {/* Contenido principal sin estructura semántica */}
      <div style={{ padding: "20px" }}>
        <div
          style={{
            color: "#ffff00",
            fontSize: "48px",
            textAlign: "center",
            textShadow: "3px 3px #ff00ff, 6px 6px #00ffff",
            marginTop: "50px",
          }}
        >
          🚀 BIENVENIDO A MI SITIO WEB INCREIBLE!!! 🎉
        </div>

        <div
          style={{
            background: "rgba(255, 0, 255, 0.7)",
            padding: "30px",
            margin: "20px",
            transform: "rotate(-2deg)",
            border: "5px dashed #ffff00",
          }}
        >
          <p style={{ color: "#00ff00", fontSize: "18px", lineHeight: "1.2" }}>
            Este es un ejemplo de como NO hacer un sitio web. Tiene problemas de diseño, accesibilidad, y codigo. Los
            colores no tienen contraste suficiente, la tipografia es dificil de leer, no hay espaciado consistente, y el
            codigo esta todo inline sin estructura.
          </p>
        </div>

        {/* Botones sin accesibilidad */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <div
            style={{
              background: "#ff0000",
              color: "#ff69b4",
              padding: "10px",
              display: "inline-block",
              cursor: "pointer",
              fontSize: "24px",
              transform: "skew(-5deg)",
            }}
          >
            CLICK AQUI!!!
          </div>
          <div
            style={{
              background: "#00ff00",
              color: "#ffff00",
              padding: "15px 8px",
              display: "inline-block",
              cursor: "pointer",
              fontSize: "16px",
              marginLeft: "10px",
            }}
          >
            O AQUI
          </div>
        </div>

        {/* Sección de características sin estructura */}
        <div style={{ marginTop: "40px" }}>
          <div style={{ color: "#ff00ff", fontSize: "36px", textAlign: "center" }}>CARACTERISTICAS</div>
          <div style={{ display: "flex", marginTop: "20px" }}>
            <div
              style={{
                background: "rgba(255, 255, 0, 0.8)",
                padding: "20px",
                width: "200px",
                color: "#ff0000",
              }}
            >
              <div style={{ fontSize: "20px" }}>Caracteristica 1</div>
              <div style={{ fontSize: "14px" }}>Texto pequeño sin espaciado</div>
            </div>
            <div
              style={{
                background: "rgba(0, 255, 255, 0.8)",
                padding: "20px",
                width: "200px",
                color: "#0000ff",
              }}
            >
              <div style={{ fontSize: "20px" }}>Caracteristica 2</div>
              <div style={{ fontSize: "14px" }}>Mas texto sin legibilidad</div>
            </div>
          </div>
        </div>

        {/* Imágenes sin alt text */}
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <img src="/placeholder.svg?height=200&width=200" style={{ width: "200px" }} />
          <img src="/placeholder.svg?height=150&width=300" style={{ width: "300px", marginLeft: "10px" }} />
        </div>

        {/* Footer sin contraste */}
        <div
          style={{
            background: "#ffff00",
            color: "#ffffff",
            padding: "10px",
            textAlign: "center",
            marginTop: "50px",
            fontSize: "10px",
          }}
        >
          Copyright 2024 - Todos los derechos reservados
        </div>
      </div>

      {/* Link de regreso */}
      <div style={{ position: "fixed", top: "10px", right: "10px" }}>
        <Link
          href="/"
          style={{
            background: "#000000",
            color: "#ffffff",
            padding: "10px 20px",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          ← Volver
        </Link>
      </div>
    </div>
  )
}
