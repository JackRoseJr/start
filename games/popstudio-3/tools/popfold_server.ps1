<#
  PopStudio03 Storybooks - tiny local web server (Windows PowerShell 5+, no install, no admin).
  Serves the web\ folder on http://localhost:<port>/ and opens it, then quits by itself a few
  minutes after the book window is closed.

  powershell -ExecutionPolicy Bypass -File popfold_server.ps1 [-Root <web folder>] [-Kiosk] [-NoBrowser]
#>
param(
  [string]$Root = (Join-Path $PSScriptRoot ".."),
  [switch]$Kiosk,
  [switch]$NoBrowser,
  [int]$IdleMinutes = 3
)
$ErrorActionPreference = "Stop"
$Root = (Resolve-Path $Root).Path
if (-not (Test-Path (Join-Path $Root "index.html"))) { Write-Host "index.html not found in $Root"; exit 1 }

$mime = @{
  ".html" = "text/html; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"; ".mjs" = "text/javascript; charset=utf-8"
  ".css" = "text/css; charset=utf-8"; ".json" = "application/json; charset=utf-8"; ".png" = "image/png"
  ".jpg" = "image/jpeg"; ".svg" = "image/svg+xml"; ".ico" = "image/x-icon"; ".webmanifest" = "application/manifest+json"
  ".wav" = "audio/wav"; ".mp3" = "audio/mpeg"; ".txt" = "text/plain; charset=utf-8"
}

# find a free port
$port = 0
foreach ($p in 8765..8800) {
  $l = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $p)
  try { $l.Start(); $l.Stop(); $port = $p; break } catch { }
}
if ($port -eq 0) { Write-Host "No free port between 8765 and 8800."; exit 1 }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
$url = "http://localhost:$port/index.html"
Write-Host ""
Write-Host "  PopStudio03 Storybooks is running at $url"
Write-Host "  Close the book window when you're done; this window closes by itself."
Write-Host ""

if (-not $NoBrowser) {
  $edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
            "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  $chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
              "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  $browser = if ($edge) { $edge } elseif ($chrome) { $chrome } else { $null }
  if ($browser) {
    $prof = Join-Path $env:LOCALAPPDATA "PopStudio03Storybooks\browser-profile"
    $bargs = @("--app=$url", "--user-data-dir=`"$prof`"", "--no-first-run", "--autoplay-policy=no-user-gesture-required")
    if ($Kiosk) { $bargs += "--start-fullscreen" }
    Start-Process -FilePath $browser -ArgumentList $bargs
  } else {
    Start-Process $url
  }
}

$last = Get-Date
$task = $listener.GetContextAsync()
while ($true) {
  if (-not $task.Wait(1000)) {
    if (((Get-Date) - $last).TotalMinutes -ge $IdleMinutes) { break }
    continue
  }
  $ctx = $task.Result
  $task = $listener.GetContextAsync()
  $last = Get-Date
  try {
    $path = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart("/"))
    if ($path -eq "__ping") { $ctx.Response.StatusCode = 204; $ctx.Response.Close(); continue }
    if ($path -eq "") { $path = "index.html" }
    $file = [System.IO.Path]::GetFullPath((Join-Path $Root $path))
    if (-not $file.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $file -PathType Leaf)) {
      $ctx.Response.StatusCode = 404; $ctx.Response.Close(); continue
    }
    $ext = [System.IO.Path]::GetExtension($file).ToLower()
    $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
    $ctx.Response.Headers.Add("Cache-Control", "no-cache")
    $bytes = [System.IO.File]::ReadAllBytes($file)
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $ctx.Response.Close()
  } catch {
    try { $ctx.Response.StatusCode = 500; $ctx.Response.Close() } catch { }
  }
}
$listener.Stop()
