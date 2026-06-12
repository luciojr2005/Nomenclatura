@echo off
setlocal

cd /d "%~dp0"

set "APP_URL=http://127.0.0.1:4173"
set "BUNDLED_NODE=C:\Users\admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if exist "%BUNDLED_NODE%" (
  set "NODE_EXE=%BUNDLED_NODE%"
) else (
  where node >nul 2>nul
  if errorlevel 1 (
    echo Node.js nao encontrado.
    echo Instale o Node.js ou execute este projeto em um ambiente que tenha Node disponivel.
    pause
    exit /b 1
  )
  set "NODE_EXE=node"
)

start "Nomenclatura DNIT - Servidor" /min "%NODE_EXE%" server.js
timeout /t 2 /nobreak >nul
start "" "%APP_URL%"

echo Aplicacao iniciada em %APP_URL%
echo Pode fechar esta janela. Para encerrar o servidor, feche a janela "Nomenclatura DNIT - Servidor".
timeout /t 4 /nobreak >nul

