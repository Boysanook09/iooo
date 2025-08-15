# คำแนะนำการติดตั้งและรันโปรเจกต์

## 🚨 ปัญหาที่พบ: ERR_CONNECTION_REFUSED

เกิดข้อผิดพลาดนี้เพราะ **Node.js ยังไม่ได้ติดตั้ง** และ **Development Server ยังไม่ได้เริ่มทำงาน**

## 📋 ขั้นตอนการแก้ไข

### ขั้นตอนที่ 1: ติดตั้ง Node.js
1. ไปที่ [https://nodejs.org](https://nodejs.org)
2. ดาวน์โหลด **LTS Version** (แนะนำ v18 หรือ v20)
3. รันไฟล์ติดตั้งและปฏิบัติตามขั้นตอน
4. เปิด Command Prompt หรือ PowerShell ใหม่
5. ทดสอบด้วยคำสั่ง: `node --version`

### ขั้นตอนที่ 2: ติดตั้ง Dependencies
เปิด Terminal ใน VS Code และรันคำสั่งต่อไปนี้:

```powershell
# ไปยังโฟลเดอร์โปรเจกต์
cd C:\Users\ADMIN\popqqp

# ติดตั้ง dependencies
npm install
```

### ขั้นตอนที่ 3: ตั้งค่าฐานข้อมูล
```powershell
# สร้าง Prisma client
npx prisma generate

# สร้างฐานข้อมูล
npx prisma db push
```

### ขั้นตอนที่ 4: รัน Development Server
```powershell
# เริ่ม development server
npm run dev
```

### ขั้นตอนที่ 5: เปิดเว็บไซต์
- เปิดเบราว์เซอร์ไปที่: `http://localhost:3000`
- รอสักครู่เพื่อให้ Next.js compile

## 🔧 ทางเลือกในการรัน

### ใช้ VS Code Tasks (แนะนำ)
1. กด `Ctrl + Shift + P`
2. พิมพ์ "Tasks: Run Task"
3. เลือก "Install Dependencies & Setup Database"
4. รอให้เสร็จ แล้วเลือก "Development Server"

### รันคำสั่งแบบรวม
```powershell
npm install && npx prisma generate && npx prisma db push && npm run dev
```

## ✅ เมื่อรันสำเร็จ

คุณจะเห็นข้อความใน Terminal แบบนี้:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

## 🐛 การแก้ไขปัญหาที่อาจพบ

### หาก Port 3000 ถูกใช้แล้ว
```powershell
# รันบน port อื่น
npm run dev -- -p 3001
```

### หากมีปัญหา Dependencies
```powershell
# ลบ node_modules และติดตั้งใหม่
rm -rf node_modules
rm package-lock.json
npm install
```

### หากมีปัญหา Prisma
```powershell
# Reset ฐานข้อมูล
npx prisma db push --force-reset
```

## 📞 หากยังมีปัญหา

1. ตรวจสอบ Console ใน Terminal หา error messages
2. ดู file logs ใน `.next` folder
3. ตรวจสอบ Windows Firewall ว่าไม่ได้บล็อก port 3000

## 🎯 เป้าหมาย

เมื่อทำตามขั้นตอนข้างต้นครบถ้วน คุณจะสามารถ:
- เข้าถึงเว็บไซต์ที่ `http://localhost:3000`
- ใช้ระบบจัดการการซ่อมเครื่องใช้ไฟฟ้าได้เต็มรูปแบบ
- เพิ่มข้อมูลการซ่อม ลูกค้า และออกเอกสารต่างๆ ได้
