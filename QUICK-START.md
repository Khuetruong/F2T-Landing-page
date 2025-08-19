# 🚀 FARMS 2 TABLES - QUICK START GUIDE

## 📦 **PACKAGE OVERVIEW**

Bạn đã tải về package hoàn chỉnh của hệ thống Farms 2 Tables!

**Package này bao gồm:**
- ✅ Backend API (Flask + Python)
- ✅ Admin Panel (React)
- ✅ Landing Page (React)
- ✅ Scripts tự động setup
- ✅ Configuration files
- ✅ Documentation đầy đủ

---

## ⚡ **QUICK START (5 PHÚT)**

### **Bước 1: Giải nén package**
```bash
unzip farms2tables-deploy-package.zip
cd farms2tables-deploy-package
```

### **Bước 2: Chạy setup tự động**
```bash
# Cấp quyền thực thi
chmod +x scripts/*.sh

# Chạy setup (sẽ tự động cài đặt mọi thứ)
./scripts/setup.sh
```

### **Bước 3: Build frontend**
```bash
# Build admin panel và landing page
./scripts/build.sh
```

### **Bước 4: Khởi động hệ thống**
```bash
# Khởi động development server
cd src
python3 main.py
```

### **Bước 5: Truy cập hệ thống**
- **Landing Page**: http://localhost:5000/
- **Admin Panel**: http://localhost:5000/admin
- **Login**: admin / farms2tables2024

---

## 🎯 **DEMO URLS (ĐANG HOẠT ĐỘNG)**

Nếu bạn muốn xem demo trước khi setup:

### **🌐 Landing Page Demo:**
- **URL**: https://w5hni7clqkve.manus.space/
- **Tính năng**: Form đăng ký thông minh với tính năng nhà đầu tư

### **🛡️ Admin Panel Demo:**
- **URL**: https://e5h6i7cd9lj1.manus.space/admin
- **Login**: admin / farms2tables2024
- **Tính năng**: Quản lý đầy đủ với 8 tabs

---

## 📋 **YÊU CẦU HỆ THỐNG**

### **Minimum Requirements:**
- **Python**: 3.8+
- **Node.js**: 16+ (cho frontend build)
- **RAM**: 1GB+
- **Storage**: 2GB free space

### **Recommended:**
- **Python**: 3.9+
- **Node.js**: 18+
- **RAM**: 2GB+
- **Storage**: 5GB free space

---

## 🔧 **INSTALLATION COMMANDS**

### **Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv nodejs npm git
```

### **CentOS/RHEL:**
```bash
sudo yum install python3 python3-pip nodejs npm git
```

### **macOS:**
```bash
brew install python node git
```

### **Windows:**
1. Tải Python từ https://python.org
2. Tải Node.js từ https://nodejs.org
3. Tải Git từ https://git-scm.com

---

## 🚀 **DEPLOYMENT OPTIONS**

### **1. 🏠 Shared Hosting (Dễ nhất)**
```bash
./scripts/deploy.sh
# Chọn option 1: Shared Hosting
# Upload files được tạo lên hosting
```

### **2. ☁️ VPS/Cloud Server**
```bash
./scripts/deploy.sh
# Chọn option 2: VPS Setup
# Script sẽ tự động setup production
```

### **3. 🚀 Heroku (1-click deploy)**
```bash
./scripts/deploy.sh
# Chọn option 3: Heroku
# Tự động deploy lên Heroku
```

### **4. 🐳 Docker**
```bash
./scripts/deploy.sh
# Chọn option 5: Docker
# Tạo Docker containers
```

---

## 📚 **DOCUMENTATION**

### **📖 Chi tiết:**
- **README.md** - Tổng quan hệ thống
- **SETUP-GUIDE.md** - Hướng dẫn setup chi tiết
- **DEPLOYMENT-GUIDE.md** - Hướng dẫn deploy lên web

### **📁 Thư mục documentation:**
- API documentation
- User guides
- Troubleshooting
- System reports

---

## 🎉 **TÍNH NĂNG NỔI BẬT**

### **🌐 Landing Page:**
- ✅ **Form đăng ký thông minh** với 4 loại người dùng
- ✅ **Tính năng nhà đầu tư** - Ẩn dropdown gói, hiển thị thông báo cảm ơn
- ✅ **63 tỉnh/thành phố** Việt Nam
- ✅ **Dropdown gói động** theo loại người dùng
- ✅ **Responsive design** hoàn hảo
- ✅ **9 checkboxes quan tâm** (IoT, AI, Blockchain, etc.)

### **🛡️ Admin Panel:**
- ✅ **Dashboard** với thống kê tổng quan
- ✅ **8 tabs quản lý** đầy đủ
- ✅ **Quản lý danh sách đăng ký** với phân loại
- ✅ **Xuất Excel** theo loại người dùng
- ✅ **Xóa tài khoản** đăng ký
- ✅ **Quản lý nội dung** real-time

### **🔧 Backend API:**
- ✅ **Flask REST API** hoàn chỉnh
- ✅ **SQLite database** tích hợp
- ✅ **CORS enabled** cho frontend
- ✅ **Authentication system**
- ✅ **File upload** và quản lý

---

## 🆘 **TROUBLESHOOTING**

### **Lỗi Python không tìm thấy:**
```bash
# Ubuntu/Debian
sudo apt install python3

# CentOS/RHEL  
sudo yum install python3

# macOS
brew install python
```

### **Lỗi Node.js không tìm thấy:**
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# macOS
brew install node
```

### **Lỗi permission denied:**
```bash
chmod +x scripts/*.sh
```

### **Port 5000 đã được sử dụng:**
```bash
# Kill process sử dụng port 5000
sudo lsof -t -i tcp:5000 | xargs kill -9

# Hoặc thay đổi port trong src/main.py
```

---

## 📞 **HỖ TRỢ**

### **🔗 Demo URLs:**
- Landing: https://w5hni7clqkve.manus.space/
- Admin: https://e5h6i7cd9lj1.manus.space/admin

### **📧 Contact:**
- Email: info@farms2tables.vn
- Phone: 1900 1234

### **📚 Documentation:**
- Xem thư mục `documentation/` cho chi tiết
- Đọc `SETUP-GUIDE.md` cho hướng dẫn đầy đủ
- Đọc `DEPLOYMENT-GUIDE.md` cho deployment

---

## 🎯 **NEXT STEPS**

1. **✅ Setup local** - Chạy `./scripts/setup.sh`
2. **✅ Test local** - Truy cập http://localhost:5000
3. **✅ Customize** - Chỉnh sửa nội dung theo nhu cầu
4. **✅ Deploy** - Chạy `./scripts/deploy.sh`
5. **✅ Go live** - Hệ thống sẵn sàng vận hành!

---

**🌱 Chúc bạn thành công với Farms 2 Tables!**

**Hệ thống này đã được test kỹ và sẵn sàng cho production. Bắt đầu ngay thôi! 🚀**

