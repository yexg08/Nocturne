//! aspecto de Nocturne sobre la pagina de inicio de sesion (solo estilos)
//! va en un archivo aparte para que mezclar los cambios de RustCord sea facil

use base64::Engine;

const SCRIPT: &str = include_str!("nocturne_login.js");
const SKY: &[u8] = include_bytes!("../assets/nocturne/cielo.webp");
const SPIRAL: &[u8] = include_bytes!("../assets/nocturne/espiral.webp");

/// script que pone los estilos con las dos imagenes incluidas
pub fn script() -> String {
    let data = |image: &[u8]| format!("data:image/webp;base64,{}", base64::engine::general_purpose::STANDARD.encode(image));
    SCRIPT.replace("__FONDO__", &data(SKY)).replace("__GALAXIA__", &data(SPIRAL))
}

#[cfg(test)]
mod tests {
    #[test]
    fn both_images_are_built_in() {
        let script = super::script();
        assert!(!script.contains("__FONDO__") && !script.contains("__GALAXIA__"));
        assert!(script.contains("data:image/webp;base64,"));
    }
}
