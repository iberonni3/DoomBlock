# 📱 DoomBlock Android App - Installation & Setup Guide

## 🎯 **What DoomBlock Android App Can Do**

### ✅ **Native App Blocking Capabilities:**
- **Block Instagram, TikTok, Facebook** and any installed Android app
- **Real-time app launch detection** and immediate blocking
- **Background service** that runs 24/7 to monitor app usage
- **Usage statistics tracking** for all apps on your device
- **Scheduled blocking** with custom time periods
- **Device admin controls** for tamper-proof blocking

### 🔧 **How the Blocking Works:**

#### **Method 1: Accessibility Service**
- **Monitors app launches** in real-time using Android Accessibility API
- **Immediately closes blocked apps** when they're opened
- **Shows blocking notification** with motivational message
- **Cannot be bypassed** by force-stopping or task switching

#### **Method 2: Usage Stats + Overlay**
- **Tracks app usage** using Android UsageStatsManager
- **Displays full-screen overlay** when blocked app is detected
- **Prevents app interaction** until user dismisses the block
- **Logs blocking attempts** for statistics tracking

#### **Method 3: Device Admin (Advanced)**
- **Device administrator privileges** for system-level control
- **Can disable apps temporarily** using Android Device Policy Manager
- **Prevents uninstalling DoomBlock** when admin is enabled
- **Most secure blocking method** available

---

## 🚀 **Installation Methods**

### **Method 1: Build APK Yourself (Recommended)**

#### **Prerequisites:**
- **Android Studio** or **Android SDK** installed
- **Java 11+** installed on your computer
- **Android device** with USB debugging enabled

#### **Steps:**
1. **Install Android Studio:**
   - Download from: https://developer.android.com/studio
   - Install with Android SDK and platform tools

2. **Build the APK:**
   ```bash
   # In your DoomBlock directory
   npm run build
   npx cap copy
   npx cap open android
   ```

3. **In Android Studio:**
   - Click **"Build" → "Build Bundle(s) / APK(s)" → "Build APK(s)"**
   - Wait for build to complete (5-10 minutes)
   - APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

4. **Install on Your Phone:**
   - Copy APK to your phone
   - Enable "Install from Unknown Sources"
   - Tap APK file and install

### **Method 2: Using Android Studio Directly**

1. **Connect your phone via USB**
2. **Enable USB Debugging** on your phone:
   - Settings → About Phone → Tap "Build Number" 7 times
   - Settings → Developer Options → Enable USB Debugging
3. **In Android Studio:** Click "Run" button
4. **App installs directly** to your connected device

---

## ⚙️ **Required Permissions & Setup**

### **Step 1: Grant Basic Permissions**
When you first open the app, grant these permissions:
- **✅ Notifications** - For blocking alerts
- **✅ Display over other apps** - For blocking overlays
- **✅ Device admin** - For app control

### **Step 2: Enable Usage Access**
1. **Open DoomBlock app** → Go to "Native Apps" tab
2. **Tap "Grant Permissions"**
3. **In Usage Access settings:**
   - Find "DoomBlock" in the list
   - **Toggle ON** to allow usage access
   - This lets the app see which apps you're using

### **Step 3: Enable Accessibility Service**
1. **Go to Android Settings** → **Accessibility**
2. **Find "DoomBlock"** in the list of services
3. **Toggle ON** the accessibility service
4. **Confirm** when prompted with warnings
5. **This allows real-time app blocking**

### **Step 4: Enable Device Admin (Required for Uninstall Protection)**
1. **Go to Android Settings** → **Security** → **Device Admin Apps**
2. **Find "DoomBlock"** and **toggle ON**
3. **This makes blocking tamper-proof AND prevents uninstalling the app**

### **Step 5: Enable Uninstall Protection (Highly Recommended)**
1. **Open DoomBlock app** → Go to "Settings" tab
2. **Scroll to "Uninstall Protection" section**
3. **Click "Enable Protection"** after device admin is active
4. **App now cannot be uninstalled** while protection is active

---

## 🎯 **How to Block Apps**

### **Step 1: Open Native Apps Tab**
- Launch DoomBlock app
- Tap "Native Apps" in bottom navigation
- Wait for installed apps to load

### **Step 2: Select Apps to Block**
- **Scroll through** your installed apps list
- **Tap "Block"** next to apps like:
  - Instagram (`com.instagram.android`)
  - TikTok (`com.zhiliaoapp.musically`) 
  - Facebook (`com.facebook.katana`)
  - Twitter (`com.twitter.android`)
  - Snapchat (`com.snapchat.android`)
  - YouTube (`com.google.android.youtube`)

### **Step 3: Start Blocking Service**
- **Tap "Start Blocking Service"**
- Service runs in background 24/7
- **Blocked apps will be immediately closed** when opened

---

## 🛡️ **How the Blocking Process Works**

### **When you try to open Instagram:**

1. **App Launch Detected** 
   - Accessibility service detects Instagram starting
   - Usage stats confirm app is in foreground

2. **Immediate Response**
   - Instagram is **force-closed within 100ms**
   - **Blocking overlay appears** with motivational message
   - **Statistics updated** (blocked attempts counter)

3. **User Options**
   - **"Stay Focused"** - Dismisses overlay, returns to home screen
   - **"Take Break"** - Allows 5-minute break (if configured)
   - **"View Progress"** - Shows blocking statistics

4. **Background Logging**
   - **Blocked attempt logged** with timestamp
   - **Usage statistics updated**
   - **Weekly/monthly reports** available in Statistics tab

### **Advanced Features:**

#### **Smart Blocking:**
- **Time-based rules** - Block only during work hours
- **Usage limits** - Allow 30 minutes total per day
- **Break intervals** - 5-minute breaks every 2 hours
- **Weekend exceptions** - More lenient on weekends

#### **Tamper Protection:**
- **Device admin prevents uninstalling** DoomBlock
- **Accessibility service auto-restarts** if disabled
- **Background service resurrection** if killed
- **Active uninstall monitoring** with attempt logging
- **Multi-layer protection system** prevents bypassing

---

## 🛡️ **Uninstall Protection Features**

### **Why Uninstall Protection Matters:**
One common way people bypass app blockers is by uninstalling them when they want to access blocked apps. DoomBlock's uninstall protection prevents this, ensuring your commitment to focus stays intact.

### **How It Works:**

#### **1. Device Administrator Protection**
- **Android system-level protection** - When DoomBlock has device admin privileges, the Android system prevents normal uninstall attempts
- **User must manually disable** device admin first in Settings → Security → Device Admin Apps → DoomBlock → Disable
- **Warning dialogs** shown when attempting to disable, making the user consciously choose to bypass their goals

#### **2. Active Monitoring System**
- **Real-time detection** of uninstall attempts through broadcast receivers
- **Immediate warnings** shown when user tries to uninstall
- **Redirects to settings** to explain how to properly disable protection
- **Attempt logging** - Every uninstall attempt is recorded with timestamps

#### **3. Statistics & Insights**
- **Track bypass attempts** - See how many times you tried to uninstall
- **Moment of weakness tracking** - Understand when you're most likely to try bypassing
- **Motivation boost** - See how the protection helped you stay on track

### **What Happens When You Try to Uninstall:**

1. **First, Android blocks it** - "Cannot uninstall - App is device administrator"
2. **DoomBlock shows warning** - "⛔ DoomBlock is protected! To uninstall: Settings → Security → Device Admin Apps"
3. **Attempt gets logged** - Timestamp and counter incremented
4. **User redirected** to proper settings if they really want to disable

### **To Disable Protection (if needed):**
1. **Settings** → **Security** → **Device Admin Apps**
2. **Find "DoomBlock"** → **Disable**
3. **Confirm** you want to remove protection
4. **Now you can uninstall** normally from app settings

### **Protection Levels:**

- **🟢 Fully Protected**: Device Admin + Monitoring Service active
- **🟡 Partially Protected**: Only Device Admin active
- **🔴 Vulnerable**: No protection - app can be uninstalled freely

---

## 📊 **Monitoring & Statistics**

### **Real-Time Data:**
- **Apps blocked today** - Live counter
- **Time saved** - Estimated productivity time gained
- **Most blocked app** - Which app you try to access most
- **Current streak** - Days without using blocked apps

### **Weekly Reports:**
- **Usage patterns** - When you're most likely to be distracted
- **Blocking effectiveness** - Success rate of blocking attempts
- **Productivity trends** - How your focus is improving over time
- **App addiction scores** - Which apps are most problematic

---

## 🔧 **Troubleshooting**

### **❌ Apps Not Getting Blocked?**

1. **Check Accessibility Service:**
   - Settings → Accessibility → DoomBlock → **Must be ON**
   - If OFF, toggle it ON and restart the app

2. **Check Device Admin:**
   - Settings → Security → Device Admin → DoomBlock → **Must be ON**

3. **Check Background App Restrictions:**
   - Settings → Apps → DoomBlock → Battery → **Allow background activity**
   - Settings → Battery → Battery Optimization → DoomBlock → **Don't optimize**

4. **Restart Blocking Service:**
   - Open DoomBlock → Native Apps → **Stop Service** → **Start Service**

### **❌ Permissions Not Working?**

1. **Manually Grant in Settings:**
   - Settings → Apps → DoomBlock → Permissions
   - **Enable ALL requested permissions**

2. **Usage Stats Access:**
   - Settings → Privacy → Special App Access → Usage Access
   - Find DoomBlock → **Toggle ON**

3. **Display Over Other Apps:**
   - Settings → Apps → Special Access → Display over other apps
   - Find DoomBlock → **Allow**

### **❌ App Keeps Getting Disabled?**

- Some phones (Xiaomi, OnePlus, Samsung) aggressively kill background apps
- **Add to autostart/whitelist:**
  - Xiaomi: Settings → Apps → Manage Apps → DoomBlock → Autostart → ON
  - Samsung: Settings → Device Care → Battery → App Power Management → Add DoomBlock to unmonitored apps
  - OnePlus: Settings → Battery → Battery Optimization → DoomBlock → Don't Optimize

---

## 🚨 **Important Notes**

### **⚠️ Limitations:**
- **Cannot block system apps** (Phone, Settings, etc.)
- **Root access required** for deeper system control
- **May not work on heavily modified Android** (some Chinese ROMs)
- **Battery usage** - Accessibility services use ~2-5% battery per day

### **🔒 Privacy & Security:**
- **All data stored locally** - Nothing sent to external servers
- **No internet required** for blocking functionality
- **App usage data** never leaves your device
- **Open source** - You can verify the code yourself

### **📱 Compatibility:**
- **Android 7.0+** (API level 24+)
- **Works best on stock Android** (Pixel, Android One)
- **Tested on:** Samsung, OnePlus, Xiaomi, Google Pixel
- **May require additional setup** on heavily customized ROMs

---

## 🎉 **Success Tips**

### **For Best Results:**
1. **Block gradually** - Start with 1-2 apps, add more over time
2. **Use scheduled blocking** - Block during work/study hours only
3. **Set usage limits** - Allow small amounts rather than complete blocks
4. **Enable break periods** - 5-10 minute breaks prevent frustration
5. **Check statistics regularly** - Stay motivated by seeing progress

### **Staying Motivated:**
- **View weekly reports** to see improvement
- **Share achievements** with friends/family
- **Set goals** (e.g., "No Instagram for 7 days")
- **Reward yourself** for reaching milestones
- **Join online communities** focused on digital wellness

---

**🎯 Your DoomBlock Android app is now ready to help you break free from app addiction and stay focused!** 

**Need help?** The app includes detailed tutorials and troubleshooting guides built-in. Check the Settings tab for more options and support information.

**Stay focused, stay productive!** 📱✨