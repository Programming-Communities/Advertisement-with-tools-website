@echo off
echo Setting up Centers.pk Tools Website...
echo.

REM Create directories
echo Creating directory structure...
mkdir app\tools\image-tools\image-resizer
mkdir app\tools\image-tools\image-compressor
mkdir app\tools\pdf-tools\pdf-merger
mkdir app\tools\code-tools\json-formatter
mkdir app\tools\conversion-tools\unit-converter
mkdir app\tools\utility-tools\text-tools
mkdir components\responsive
mkdir components\shared
mkdir components\ui
mkdir hooks
mkdir lib
mkdir types
mkdir styles\components
mkdir workers
mkdir scripts

echo Directory structure created successfully!
echo.

REM Install additional dependencies
echo Installing additional dependencies...
npm install lucide-react
echo Dependencies installed!
echo.

echo Project setup completed!
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Visit: http://localhost:3000/tools
echo.
pause