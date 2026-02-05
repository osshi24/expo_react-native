# 🚀 Quick Start Guide

## Chạy app ngay (3 bước đơn giản)

### Bước 1: Cài Expo Go trên điện thoại
- **iPhone**: Mở App Store → Tìm "Expo Go" → Cài đặt
- **Android**: Mở Play Store → Tìm "Expo Go" → Cài đặt

### Bước 2: Chạy lệnh
Mở terminal/cmd tại thư mục project và chạy:
```bash
npm start
```

### Bước 3: Quét QR code
- **iPhone**: Mở Camera → Quét QR code hiện trên terminal
- **Android**: Mở app Expo Go → Nhấn "Scan QR code" → Quét

**Done! App sẽ chạy trên điện thoại của bạn! 🎉**

---

## Các lệnh hữu ích

```bash
npm start          # Khởi động server (dùng cho Expo Go)
npm run android    # Chạy trên Android emulator
npm run ios        # Chạy trên iOS simulator (chỉ macOS)
```

## Lỗi thường gặp

### "Cannot find expo"
```bash
npm install
```

### Port đã được sử dụng
```bash
npx expo start --port 8082
```

### App không load
- Đảm bảo điện thoại và máy tính cùng mạng WiFi
- Thử tắt firewall tạm thời
- Chạy lại: `npm start --clear`

---

**Xem README.md để biết thêm chi tiết!**
