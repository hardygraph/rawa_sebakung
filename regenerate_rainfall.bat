@echo off
echo 🌧️ Regenerating Rainfall IDW Overlays...
echo =====================================

cd /d "%~dp0python"

python rainfall_idw.py

echo.
echo ✅ Rainfall overlays regenerated!
echo 🌐 Refresh your browser to see updates
pause