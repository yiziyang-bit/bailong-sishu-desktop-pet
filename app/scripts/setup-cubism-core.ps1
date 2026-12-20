param(
  [Parameter(Mandatory = $false)]
  [string]$SourcePath = ""
)

$ErrorActionPreference = "Stop"
$OfficialUrl = "https://www.live2d.com/en/sdk/download/web/"
$TargetDir = Join-Path $env:APPDATA "BailongSishuDesktopPet\live2d"
$TargetFile = Join-Path $TargetDir "live2dcubismcore.min.js"

function Test-CoreBytes([byte[]]$Bytes) {
  if ($null -eq $Bytes -or $Bytes.Length -lt 1024 -or $Bytes.Length -gt 10MB) {
    return $false
  }
  $text = [System.Text.Encoding]::UTF8.GetString($Bytes)
  return $text.Contains("Live2DCubismCore")
}

if ([string]::IsNullOrWhiteSpace($SourcePath)) {
  Write-Host "未指定本地文件路径。请前往 Live2D 官方页面下载 Cubism SDK for Web："
  Write-Host "  $OfficialUrl"
  Write-Host ""
  Write-Host "下载后可重新运行本脚本自动安装："
  Write-Host "  .\app\scripts\setup-cubism-core.ps1 -SourcePath `"C:\path\to\CubismSdkForWeb-5-r.x.zip`""
  Write-Host "  或者直接传入 live2dcubismcore.min.js 路径。"
  Start-Process $OfficialUrl
  exit 0
}

if (-not (Test-Path -LiteralPath $SourcePath)) {
  throw "找不到指定文件：$SourcePath"
}

$resolved = (Resolve-Path -LiteralPath $SourcePath).Path
$ext = [System.IO.Path]::GetExtension($resolved).ToLowerInvariant()
[byte[]]$coreBytes = $null

if ($ext -eq ".js") {
  $coreBytes = [System.IO.File]::ReadAllBytes($resolved)
  if (-not (Test-CoreBytes $coreBytes)) {
    throw "所选 JS 文件未通过校验（不包含 Live2DCubismCore 或体积异常）。"
  }
} elseif ($ext -eq ".zip") {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $zip = [System.IO.Compression.ZipFile]::OpenRead($resolved)
  try {
    $entry = $zip.Entries |
      Where-Object { $_.FullName -replace '\\','/' -match '(^|/)live2dcubismcore\.min\.js$' -and $_.FullName -notmatch '\.\.' } |
      Sort-Object @{ Expression = { if (($_.FullName -replace '\\','/') -match '/Core/live2dcubismcore\.min\.js$') { 0 } else { 1 } } }, @{ Expression = { $_.FullName.Length } } |
      Select-Object -First 1
    if ($null -eq $entry) {
      throw "ZIP 压缩包内未找到 live2dcubismcore.min.js。"
    }
    $stream = $entry.Open()
    $ms = New-Object System.IO.MemoryStream
    try {
      $stream.CopyTo($ms)
      $coreBytes = $ms.ToArray()
    } finally {
      $stream.Dispose()
      $ms.Dispose()
    }
    if (-not (Test-CoreBytes $coreBytes)) {
      throw "从 ZIP 提取的 live2dcubismcore.min.js 未通过校验。"
    }
  } finally {
    $zip.Dispose()
  }
} else {
  throw "仅支持官方 Cubism SDK .zip 或 live2dcubismcore.min.js 文件。"
}

New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
$tmp = "$TargetFile.tmp.$PID"
[System.IO.File]::WriteAllBytes($tmp, $coreBytes)
Move-Item -Force -Path $tmp -Destination $TargetFile
Write-Host "已安装 live2dcubismcore.min.js 到：$TargetFile"
Write-Host "重新启动或打开「白龙司书桌宠」即可默认启用 Live2D 白龙司书！"
