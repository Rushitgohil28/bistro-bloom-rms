# Bistro Bloom — Smart QR & 3D Restaurant Management System

A real-time, light-themed Restaurant Management System with:
- **Table QR & NFC Tap Detection** (`/?table=1` .. `/?table=10`)
- **Interactive 3D Dish Preview** (Three.js 360° rotatable dishes that update live as you toggle toppings)
- **Reception Desk with Live Alarm** (Web Audio bell + flashing alert with Table No., items & toppings)
- **Cooking Department (Kitchen Display)** (`Approve` → `Baking Food` → `Delivered` synced live to customer's phone)
- **Post-Meal Online Payment & Direct Guest Rating**

## Run Locally
```bash
npm install
npm --prefix client install
npm run build
npm start
```
Open `http://localhost:3000` (or `http://<your-local-ip>:3000` from phones on the same Wi-Fi).

## Deploy Live (Render / Railway / VPS)
1. Push this folder to GitHub.
2. Connect the repo to **Render.com** (auto-detected via `render.yaml`) or **Railway**.
3. Once live, open `/tables` to print QR codes or copy NFC tap URLs for your live domain!
