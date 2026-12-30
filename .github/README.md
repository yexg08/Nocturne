<div align="center">

<img src="../branding/nocturne.svg" width="128" alt="Logo de Nocturne, una letra N con la luna como punto">

# Nocturne

Cliente de Discord nativo, escrito en Rust con egui.

</div>

Nocturne es mi versión personalizada de [RustCord](https://github.com/VRonGitHub/RustCord),
de VRonGitHub. Es un proyecto independiente, sin relación con Discord ni con el autor de
RustCord.

> [!WARNING]
> **Discord puede suspender tu cuenta por usar Nocturne.** Los clientes de terceros van
> contra sus Términos de Servicio. No inicies sesión con una cuenta que no puedas perder.

## Estado

Nocturne está empezando. Por ahora funciona igual que RustCord, con estos cambios:

- Nombre e iconos propios.
- Tiene su propia compilación de Windows (x64) en GitHub Actions.
- No busca versiones ni mensajes del autor de RustCord.
- El instalador usa el morado del logo.
- El repo revisa cada día si RustCord sacó una versión nueva y abre un aviso.

Algunos textos dentro de la app todavía dicen RustCord. Aún no hay releases ni
actualización automática.

## Probarlo

1. Entra a [las compilaciones](https://github.com/yexg08/Nocturne/actions/workflows/nocturne.yml)
   con tu cuenta de GitHub.
2. Abre una que haya terminado bien y descarga `nocturne-windows-x64`.
3. Ejecuta el instalador. Windows puede avisar que no conoce al autor, porque no está firmado
   con un certificado: **Más información → Ejecutar de todas formas**.

Nocturne se instala en su propia carpeta, pero comparte los ajustes y la sesión guardada con
RustCord. No uses los dos en el mismo equipo.

## Compilarlo tú

Hace falta Windows, Rust 1.98 o posterior, CMake, LLVM, NASM y las Build Tools de Visual
Studio. El paso a paso está en el [README de RustCord](../README.md#%EF%B8%8F-quick-start-build-from-source).

```powershell
.\build-installer.cmd
```

## Licencia

[PolyForm Noncommercial 1.0.0](../LICENSE), la misma de RustCord: se puede usar, cambiar y
compartir sin fines comerciales, conservando este aviso.

```
Required Notice: Copyright (c) 2026 VRonGitHub (https://github.com/VRonGitHub/RustCord)
```

`crates/voice` y el código de terceros mantienen sus propias licencias, detalladas en
[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). El nombre, el logo, el arte y las fuentes
de Discord pertenecen a Discord Inc.
