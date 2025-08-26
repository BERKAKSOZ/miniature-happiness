/* Arka plan resmi */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  color: #333;
  background: url("../img/kanarya.jpg") no-repeat center center fixed;
  background-size: cover;   /* Görsel ekran boyutuna göre kırpılır */
  position: relative;
  min-height: 100vh;
  z-index: 0;
}

/* Arka planın üstüne saydam renk katmanı */
body::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  /* Sarı-lacivert degrade */
  background: linear-gradient(
    rgba(255, 255, 0, 0.25),   /* yarı saydam sarı */
    rgba(0, 0, 128, 0.35)      /* yarı saydam lacivert */
  );
  
  z-index: -1; /* İçerik üstte, bu altta kalsın */
}