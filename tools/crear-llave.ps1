# crea la llave que firma las versiones de Nocturne y la guarda como secreto en GitHub
# se ejecuta una sola vez y la llave privada nunca se muestra en pantalla
$ErrorActionPreference = 'Stop'

$openssl = "$env:ProgramFiles\Git\mingw64\bin\openssl.exe"
if (-not (Test-Path $openssl)) { throw "No encontre openssl en $openssl" }

$dir = "$env:USERPROFILE\.nocturne-release"
$key = "$dir\update-key.der"
New-Item -ItemType Directory -Force $dir | Out-Null

# si ya existe se reutiliza (una llave nueva dejaria sin actualizaciones a lo instalado)
if (-not (Test-Path $key)) {
    & $openssl genpkey -algorithm ed25519 -outform DER -out $key
    if ($LASTEXITCODE -ne 0) { throw 'openssl no pudo crear la llave' }
}

$bytes = [IO.File]::ReadAllBytes($key)
if ($bytes.Length -ne 48) { throw 'El archivo de la llave no tiene el formato esperado' }
-join ($bytes[16..47] | ForEach-Object { $_.ToString('x2') }) | gh secret set NOCTURNE_UPDATE_KEY --repo yexg08/Nocturne
if ($LASTEXITCODE -ne 0) { throw 'No se pudo guardar el secreto en GitHub (revisa gh auth status)' }

$publicFile = "$dir\update-key.pub.der"
& $openssl pkey -inform DER -in $key -pubout -outform DER -out $publicFile
if ($LASTEXITCODE -ne 0) { throw 'openssl no pudo sacar la llave publica' }
$public = [IO.File]::ReadAllBytes($publicFile)
$hex = -join ($public[($public.Length - 32)..($public.Length - 1)] | ForEach-Object { $_.ToString('x2') })
Set-Content -Encoding ascii "$dir\update-key.pub" $hex
Remove-Item $publicFile

Write-Output ''
Write-Output 'Listo. El secreto quedo guardado en GitHub.'
Write-Output "Llave publica (se puede compartir): $hex"
Write-Output "Guarda una copia de $key en un lugar seguro (por ejemplo como adjunto en Bitwarden)."
