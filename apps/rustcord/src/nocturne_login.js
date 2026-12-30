// aspecto de Nocturne sobre la pagina de inicio de sesion de Discord
// solo pone estilos (no lee ni toca los campos) y el codigo QR queda igual
// las clases de Discord terminan en un codigo que cambia y por eso se buscan por el comienzo
(() => {
  if (window !== window.top || location.hostname !== 'discord.com') return
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(`
    /* --w es el ancho del cielo y --x --y el lugar del nucleo de la galaxia */
    [class*="characterBackground__"] {
      --w: max(100vw, 178vh);
      --x: calc(100vw - 0.2 * var(--w));
      --y: calc(0.152 * var(--w));
      background: #06040f url("__FONDO__") top right / var(--w) auto no-repeat !important;
      isolation: isolate;
    }
    /* en ventanas angostas la tarjeta taparia el nucleo y por eso se corre hacia la esquina */
    @media (max-width: 1400px) {
      [class*="characterBackground__"] {
        --w: max(115vw, 205vh);
        --x: calc(0.8 * var(--w));
        --y: calc(0.152 * var(--w) - 11vh);
        background-position: left top -11vh !important;
      }
    }
    /* la galaxia va de frente en la imagen y aqui se inclina y gira sobre su nucleo */
    [class*="characterBackground__"]::before {
      content: "";
      /* fijas para que lo que sobresale no cree barras de desplazamiento */
      position: fixed;
      z-index: -1;
      left: var(--x);
      top: var(--y);
      width: calc(1.1 * var(--w));
      height: calc(1.1 * var(--w));
      background: url("__GALAXIA__") center / contain no-repeat;
      mix-blend-mode: screen;
      pointer-events: none;
      transform: translate(-50%, -50%) rotate(-24deg) scaleY(0.56) rotate(0deg);
      will-change: transform;
      animation: nocturne-giro 240s linear infinite;
    }
    [class*="characterBackground__"]::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      background:
        radial-gradient(1.6px 1.6px at 6% 22%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 13% 71%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 21% 88%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 33% 9%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 58% 93%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 71% 81%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 88% 67%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 94% 89%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 45% 5%, #ffffff 40%, transparent 100%),
        radial-gradient(1.6px 1.6px at 9% 48%, #ffffff 40%, transparent 100%);
      animation: nocturne-titilar 4s ease-in-out infinite alternate;
    }
    @keyframes nocturne-giro {
      to { transform: translate(-50%, -50%) rotate(-24deg) scaleY(0.56) rotate(-360deg); }
    }
    @keyframes nocturne-titilar {
      from { opacity: 0.2; }
      to { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      [class*="characterBackground__"]::before,
      [class*="characterBackground__"]::after { animation: none; }
    }
    [class*="characterBackground__"] > img[class*="artwork__"] { display: none !important; }
    img[class*="logoWithText__"] {
      content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='190' height='40'%3E%3Crect width='40' height='40' rx='9' fill='%23141022'/%3E%3Cpath d='M11.6 29.4V11.7L26 29.4V18' fill='none' stroke='%239d8cff' stroke-width='4.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='27.2' cy='10.8' r='3.3' fill='%23f4f1ff'/%3E%3Ctext x='52' y='28' font-family='Segoe UI,sans-serif' font-size='24' font-weight='700' fill='%23f4f1ff'%3ENocturne%3C/text%3E%3C/svg%3E") !important;
      width: 190px !important;
      height: 40px !important;
    }
    form[class*="authBox"] {
      background: rgba(22, 18, 38, 0.9) !important;
      border: 1px solid rgba(183, 155, 255, 0.2) !important;
      border-radius: 16px !important;
      box-shadow: 0 24px 70px rgba(3, 2, 10, 0.6) !important;
    }
    [class*="mainLoginContainer_"] [class*="header_"]::before {
      content: "";
      display: block;
      width: 56px;
      height: 56px;
      margin: 0 auto 12px;
      background: center / contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='116' fill='%232a2150'/%3E%3Cpath d='M148 376V150L332 376V232' fill='none' stroke='%239d8cff' stroke-width='62' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='348' cy='138' r='42' fill='%23f4f1ff'/%3E%3C/svg%3E");
    }
    form[class*="authBox"] input { caret-color: #b79bff; }
    form[class*="authBox"] [class*="control_"] > * {
      background-color: #100d1d !important;
      border-color: rgba(183, 155, 255, 0.22) !important;
    }
    form[class*="authBox"] [class*="control_"] > *:focus-within { border-color: #8b7bff !important; }
    form[class*="authBox"] button[type="submit"] {
      background: #7360e6 !important;
      border-color: transparent !important;
      color: #ffffff !important;
    }
    form[class*="authBox"] button[type="submit"]:hover { background: #5a47c8 !important; }
    form[class*="authBox"] a,
    form[class*="authBox"] a *,
    form[class*="authBox"] button[class*="textButton_"],
    form[class*="authBox"] button[class*="textButton_"] *,
    form[class*="authBox"] [class*="smallRegisterLink_"] {
      color: #b79bff !important;
    }
  `)
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
})()
