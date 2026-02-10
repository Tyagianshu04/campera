# PowerShell script to create desktop shortcut for Campera

# Get Desktop path
$DesktopPath = [Environment]::GetFolderPath("Desktop")

# Create WScript Shell object
$WshShell = New-Object -ComObject WScript.Shell

# Create shortcut
$Shortcut = $WshShell.CreateShortcut("$DesktopPath\Campera App.lnk")

# Set shortcut properties
$Shortcut.TargetPath = "D:\ideathon\start-campera.bat"
$Shortcut.WorkingDirectory = "D:\ideathon"
$Shortcut.Description = "Launch Campera - Student Campus Portal (Frontend + Backend)"
$Shortcut.IconLocation = "D:\ideathon\campera-icon.ico"

# Save the shortcut
$Shortcut.Save()

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Desktop Shortcut Created!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Shortcut Name: Campera App" -ForegroundColor Yellow
Write-Host "Location: $DesktopPath" -ForegroundColor Yellow
Write-Host ""
Write-Host "Double-click the icon on your desktop to start:" -ForegroundColor White
Write-Host "  - MongoDB Database" -ForegroundColor Cyan
Write-Host "  - Backend Server (Port 5000)" -ForegroundColor Cyan
Write-Host "  - Frontend App (Port 3000)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
