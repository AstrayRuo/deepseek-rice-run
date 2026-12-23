@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
title DeepSeek Rice Run v1.21
pushd "%~dp0" || goto failed
if not exist "tools\play.mjs" goto unpack
if not exist "play\index.html" goto unpack
if not exist "public\models\whale-maid.glb" goto unpack
if not exist "public\models\xiaofeiyu-v8.glb" goto unpack
if not exist "shared\character-shop.mjs" goto unpack
set "GAME_NODE=%CD%\runtime\node.exe"
if exist "%GAME_NODE%" goto launch
where.exe node.exe >nul 2>&1
if errorlevel 1 goto prepare
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 20 ? 0 : 1)" >nul 2>&1
if errorlevel 1 goto prepare
set "GAME_NODE=node.exe"
goto launch

:prepare
set "GAME_NODE=%LOCALAPPDATA%\deepseek-rice-run\runtime\v24.19.0\node.exe"
echo 正在检查本机运行环境，首次缺少组件时会从 Node.js 官网下载。
powershell.exe -NoLogo -NoProfile -NonInteractive -Command ^
  "$ErrorActionPreference='Stop'; $dest=$env:GAME_NODE;" ^
  "$sha='3602F2BB1A10F2CBAB4C36886218A33C1AB3DB87290E73B033C46C77147D0237';" ^
  "function Test-GameRuntime($file) {" ^
  "  if(-not [IO.File]::Exists($file)){return $false};" ^
  "  $stream=[IO.File]::OpenRead($file); $hasher=[Security.Cryptography.SHA256]::Create();" ^
  "  try {return ([BitConverter]::ToString($hasher.ComputeHash($stream)).Replace('-','') -eq $sha)}" ^
  "  finally {$stream.Dispose(); $hasher.Dispose()}" ^
  "};" ^
  "if(Test-GameRuntime $dest){exit 0};" ^
  "if(-not [Environment]::Is64BitOperatingSystem){throw '64-bit Windows required'};" ^
  "$dir=[IO.Path]::GetDirectoryName($dest); [void][IO.Directory]::CreateDirectory($dir);" ^
  "$temp=[IO.Path]::Combine($dir,[IO.Path]::GetRandomFileName());" ^
  "$web=New-Object System.Net.WebClient;" ^
  "try {" ^
  "  [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12;" ^
  "  $web.DownloadFile('https://nodejs.org/dist/v24.19.0/win-x64/node.exe',$temp);" ^
  "  if(-not (Test-GameRuntime $temp)){throw 'Node.js checksum mismatch'};" ^
  "  if([IO.File]::Exists($dest)){[IO.File]::Replace($temp,$dest,$null)}else{[IO.File]::Move($temp,$dest)}" ^
  "} finally {$web.Dispose(); if([IO.File]::Exists($temp)){Remove-Item -LiteralPath $temp -Force}}"
if errorlevel 1 goto network

:launch
echo 正在启动大肥鱼快跑…
"%GAME_NODE%" "tools\play.mjs"
if errorlevel 1 goto failed
popd
exit /b 0

:unpack
echo 请把整个压缩包解压到同一个文件夹，再双击“启动游戏.cmd”。
goto failed

:network
echo 运行环境下载或校验失败。请联网重试，或使用自带运行环境的 win-x64 包。
:failed
echo 启动失败，请查看上方提示。
pause
exit /b 1
