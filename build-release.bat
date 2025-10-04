@echo off
echo ========================================
echo Building DoomBlock Android APK
echo ========================================

echo Step 1: Building React app...
call npm run build
if %errorlevel% neq 0 (
    echo Error: Failed to build React app
    exit /b 1
)

echo Step 2: Copying to Android...
call npx cap copy android
if %errorlevel% neq 0 (
    echo Error: Failed to copy to Android
    exit /b 1
)

echo Step 3: Building APK...
cd android
call gradlew.bat assembleDebug
if %errorlevel% neq 0 (
    echo Error: Failed to build APK
    exit /b 1
)

echo ========================================
echo SUCCESS! APK built at:
echo android\app\build\outputs\apk\debug\app-debug.apk
echo ========================================

echo Opening APK location...
start "" "app\build\outputs\apk\debug"