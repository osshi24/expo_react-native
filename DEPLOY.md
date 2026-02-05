# 📤 Hướng dẫn Deploy App lên Expo

## ⚠️ Lưu ý quan trọng
**Expo Publish (`expo publish`) đã DEPRECATED** từ SDK 46+. Giờ dùng **EAS** thay thế.

## Chuẩn bị

### 1. Tạo tài khoản Expo
- Truy cập: https://expo.dev/signup
- Hoặc chạy: `npx expo register`

### 2. Cập nhật app.json
Mở file `app.json` và thay đổi:
- `name`: Tên app của bạn
- `slug`: URL slug (chỉ chữ thường, gạch ngang, không dấu)
- `ios.bundleIdentifier`: `com.yourcompany.yourappname`
- `android.package`: `com.yourcompany.yourappname`

---

## 🚀 Cách 1: Expo Dev Client (Nhanh nhất - cho Development)

**Ưu điểm:**
- Siêu nhanh, không cần setup gì
- Miễn phí 100%
- Dùng ngay với Expo Go
- Ideal cho testing

**Nhược điểm:**
- Chỉ dùng cho development
- Cần cùng mạng WiFi (hoặc dùng tunnel)

### Các bước:

#### 1. Login
```bash
npx expo login
```

#### 2. Start với tunnel (để share cho người khác)
```bash
npx expo start --tunnel
```

Hoặc không dùng tunnel (chỉ local network):
```bash
npx expo start
```

#### 3. Share QR code
- Quét QR bằng Expo Go app
- Hoặc copy link gửi cho người khác

**Lưu ý:** Với `--tunnel`, bất kỳ ai có QR code đều mở được, không cần cùng WiFi!

---

## 📤 Cách 2: EAS Update (Thay thế Expo Publish)

**Ưu điểm:**
- Share qua link cố định
- Update OTA (Over The Air)
- Dễ quản lý versions
- Miễn phí

**Nhược điểm:**
- Vẫn cần Expo Go app (không submit Store được)
- Setup hơi dài hơn

### Các bước:

#### 1. Cài EAS CLI
```bash
npm install -g eas-cli
```

#### 2. Login
```bash
eas login
```

#### 3. Configure EAS Update
```bash
eas update:configure
```

Lệnh này sẽ update `app.json` và tạo config cần thiết.

#### 4. Publish update
```bash
# Publish lên branch preview
eas update --branch preview --message "First release"

# Hoặc branch production
eas update --branch production --message "Production release"
```

#### 5. Tạo build cho Expo Go
```bash
# Build development version
eas build --profile development --platform android
```

Sau khi build xong, download APK và cài lên điện thoại. App này sẽ tự động nhận updates từ EAS.

#### 6. Share với người dùng
- Gửi link build: `https://expo.dev/accounts/[username]/projects/[projectname]/builds`
- Họ cài app và tự động nhận updates

#### Update sau này
Mỗi khi có thay đổi code:
```bash
eas update --branch preview --message "Bug fixes"
```

User sẽ tự động nhận update mà không cần cài lại app!

---

## 📱 Cách 2: EAS Build (Build app standalone)

**Ưu điểm:**
- Tạo file APK (Android) hoặc IPA (iOS)
- Submit lên App Store/Play Store được
- Chạy độc lập, không cần Expo Go
- Professional

**Nhược điểm:**
- Mất thời gian build (10-20 phút)
- Free plan có giới hạn build/tháng

### Các bước:

#### 1. Cài đặt EAS CLI
```bash
npm install -g eas-cli
```

#### 2. Login
```bash
eas login
```

#### 3. Configure project
```bash
eas build:configure
```

Lệnh này sẽ tạo file `eas.json`

#### 4. Build app

**Build APK cho Android (test):**
```bash
eas build --platform android --profile preview
```

**Build AAB cho Play Store:**
```bash
eas build --platform android --profile production
```

**Build cho iOS:**
```bash
eas build --platform ios --profile preview
```
*Lưu ý: Build iOS cần Apple Developer Account ($99/năm)*

**Build cả 2 platform:**
```bash
eas build --platform all
```

#### 5. Theo dõi build
- Truy cập: https://expo.dev/accounts/[username]/projects/[projectname]/builds
- Hoặc chạy: `eas build:list`

#### 6. Download file
Sau khi build xong (10-20 phút):
- **Android**: Download file APK/AAB
- **iOS**: Download file IPA

#### 7. Cài đặt

**Android:**
- Gửi file APK cho người dùng
- Họ cài trực tiếp (cần bật "Unknown sources")

**iOS:**
- Dùng TestFlight để test
- Hoặc submit lên App Store

---

## 🔄 EAS Update (OTA Updates)

Để push update nhanh mà không cần build lại:

#### 1. Setup
```bash
eas update:configure
```

#### 2. Push update
```bash
eas update --branch production --message "Bug fixes"
```

---

## 📝 So sánh các cách

| Tiêu chí | Expo Publish | EAS Build | EAS Update |
|----------|-------------|-----------|------------|
| Tốc độ | ⚡ Nhanh (vài phút) | 🐌 Chậm (10-20 phút) | ⚡ Nhanh |
| Chi phí | ✅ Free | ✅ Free (có giới hạn) | ✅ Free |
| App Store | ❌ Không | ✅ Có | ✅ Có (cho app đã build) |
| Độc lập | ❌ Cần Expo Go | ✅ Standalone | ✅ Standalone |
| Phù hợp | Testing, Demo | Production | Hot fixes |

---

## 🎯 Khuyến nghị

### Cho Development/Testing:
```bash
npx expo publish
```

### Cho Production (App Store/Play Store):
```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

### Cho Bug fixes nhanh:
```bash
eas update --branch production
```

---

## ⚙️ File eas.json (tự động tạo)

Sau khi chạy `eas build:configure`, file này sẽ được tạo:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

---

## 🆘 Troubleshooting

### Lỗi: "Not logged in"
```bash
eas login
npx expo login
```

### Lỗi: "Project not found"
```bash
eas build:configure
```

### Build bị failed
- Check logs: `eas build:view [build-id]`
- Xem chi tiết tại: expo.dev

### Không có credit để build
- Free plan: 30 builds/tháng
- Upgrade plan hoặc đợi tháng sau

---

## 📚 Tài liệu tham khảo

- Expo Publish: https://docs.expo.dev/archive/classic-updates/publishing/
- EAS Build: https://docs.expo.dev/build/introduction/
- EAS Update: https://docs.expo.dev/eas-update/introduction/
- Submit to stores: https://docs.expo.dev/submit/introduction/

---

**Chúc bạn deploy thành công! 🚀**
