// aspecto de Nocturne sobre la pagina de inicio de sesion de Discord
// solo pone estilos (no lee ni toca los campos) y el codigo QR queda igual
// las clases de Discord terminan en un codigo que cambia y por eso se buscan por el comienzo
(() => {
  if (window !== window.top || location.hostname !== 'discord.com') return
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(`
    [class*="characterBackground__"] {
      background: #06040f url("__FONDO__") top right / cover no-repeat !important;
    }
    /* en ventanas angostas la tarjeta taparia el nucleo y por eso se corre hacia la esquina */
    @media (max-width: 1400px) {
      [class*="characterBackground__"] {
        background-position: left top -11vh !important;
        background-size: max(115%, 205vh) auto !important;
      }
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
