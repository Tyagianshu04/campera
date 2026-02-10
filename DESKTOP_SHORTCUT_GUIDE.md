# 🎓 Campera Desktop Shortcut Setup

## Quick Setup Guide

### Step 1: Create Desktop Shortcut

Run this command in PowerShell (Right-click PowerShell → Run as Administrator):

```powershell
cd D:\ideathon
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\create-desktop-shortcut.ps1
```

OR simply run:
```powershell
D:\ideathon\create-desktop-shortcut.ps1
```

### Step 2: Double-Click the Icon

After running the script, you'll see **"Campera App"** icon on your desktop.

**One Click = Everything Starts!** 🚀

---

## What Happens When You Click

1. ✅ **MongoDB** starts (if not already running)
2. ✅ **Backend Server** starts on `http://localhost:5000`
3. ✅ **Frontend App** starts on `http://localhost:3000`
4. ✅ **Browser** automatically opens to the app

---

## Manual Setup (Alternative)

If the PowerShell script doesn't work, follow these steps:

### Method 1: Create Shortcut Manually

1. **Right-click** on your Desktop → **New** → **Shortcut**
2. **Browse** to: `D:\ideathon\start-campera.bat`
3. **Name it**: `Campera App`
4. **Right-click** the shortcut → **Properties**
5. Click **Change Icon** button
6. Browse to: `%SystemRoot%\System32\imageres.dll`
7. Choose any icon you like (education/computer icons)
8. Click **OK** → **Apply** → **OK**

### Method 2: Pin to Taskbar

1. Create the shortcut on Desktop (using Method 1)
2. **Right-click** the shortcut
3. Select **Pin to Taskbar**
4. Now you have it on your taskbar for even quicker access!

---

## Customizing the Icon

### Option 1: Use System Icons
The shortcut will use a default icon. To change:
1. Right-click shortcut → Properties → Change Icon
2. Browse: `C:\Windows\System32\imageres.dll`
3. Pick your favorite icon

### Option 2: Download Custom Icon
1. Download a `.ico` file (search "student portal icon" or "campus icon")
2. Save it as `D:\ideathon\campera-icon.ico`
3. Right-click shortcut → Properties → Change Icon
4. Browse to `D:\ideathon\campera-icon.ico`

### Option 3: Create Your Own
1. Use an online ICO converter (search "PNG to ICO")
2. Upload your image
3. Download as `.ico` file
4. Save to `D:\ideathon\campera-icon.ico`

---

## What Each File Does

- **`start-campera.bat`** - Main startup script (starts everything)
- **`start-campera-silent.vbs`** - Silent launcher (no command window flash)
- **`create-desktop-shortcut.ps1`** - Creates desktop shortcut automatically

---

## Troubleshooting

### PowerShell Execution Policy Error

If you get an error about execution policy:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then try again.

### Shortcut Not Working

1. Right-click the shortcut → **Run as Administrator**
2. Check if the path is correct: `D:\ideathon\start-campera.bat`
3. Make sure MongoDB is installed

### Servers Not Starting

1. Check if ports 3000 and 5000 are free
2. Close any running Node.js processes
3. Run the batch file directly: `D:\ideathon\start-campera.bat`

---

## Alternative: Quick Launch

### Create a Hotkey

1. Right-click the desktop shortcut → **Properties**
2. Click in **Shortcut key** field
3. Press your desired key combo (e.g., `Ctrl + Alt + C`)
4. Click **OK**
5. Now press `Ctrl + Alt + C` anywhere to launch!

---

## Startup on Boot (Optional)

To start Campera automatically when Windows starts:

1. Press `Win + R`
2. Type: `shell:startup`
3. Press Enter
4. Copy your **Campera App** shortcut to this folder

Now Campera starts every time you boot your computer!

---

## Files in This Project

```
D:\ideathon\
├── start-campera.bat              ← Main launcher
├── start-campera-silent.vbs       ← Silent launcher
├── create-desktop-shortcut.ps1    ← Shortcut creator
├── DESKTOP_SHORTCUT_GUIDE.md      ← This file
└── campera-icon.ico              ← Icon (optional)
```

---

## Quick Commands

### Start Everything
```batch
D:\ideathon\start-campera.bat
```

### Start Backend Only
```batch
D:\ideathon\start-backend.bat
```

### Create Desktop Shortcut
```powershell
D:\ideathon\create-desktop-shortcut.ps1
```

---

## Icon Suggestions

Good icon names to search for in `imageres.dll`:
- 📚 Books/Education (Icons 109, 111, 112)
- 💻 Computer/Monitor (Icons 109, 110)
- 🎓 Graduation Cap (Icon 265)
- 🏫 School Building (Icon 195)
- 📊 Dashboard (Icon 185)

---

## Summary

**Single Click Setup:**
```powershell
cd D:\ideathon
.\create-desktop-shortcut.ps1
```

**Then just double-click "Campera App" on your desktop!** 🎉

---

**Need Help?** Check the troubleshooting section or run the batch file manually to see error messages.
