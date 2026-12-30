//! aspecto de Nocturne sobre la pagina de inicio de sesion (solo estilos)
//! va en un archivo aparte para que mezclar los cambios de RustCord sea facil

use base64::Engine;

const SCRIPT: &str = include_str!("nocturne_login.js");
const GALAXY: &[u8] = include_bytes!("../assets/nocturne/galaxy.webp");

/// script que pone los estilos con el fondo incluido
pub fn script() -> String {
    let galaxy = base64::engine::general_purpose::STANDARD.encode(GALAXY);
    SCRIPT.replace("__FONDO__", &format!("data:image/webp;base64,{galaxy}"))
}

#[cfg(test)]
mod tests {
    #[test]
    fn the_background_is_built_in() {
        let script = super::script();
        assert!(!script.contains("__FONDO__"));
        assert!(script.contains("data:image/webp;base64,"));
    }
}
