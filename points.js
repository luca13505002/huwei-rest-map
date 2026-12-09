/*
 * 示意據點資料（Demo data）
 * - 地點名稱與座標：取自 OpenStreetMap（© OpenStreetMap contributors），2026-12-09 查詢。
 * - seat / toilet / water（借坐／借廁／溫水）與開放時段：全部為「示意」，尚未實地確認，
 *   正式上架前必須實地拜訪、取得授權並拍攝門面照（依專案 DoD）。
 * - 公車站 shelter（有無遮雨）：取自 OSM 標記，未標記者為 null（待確認）。
 */
window.POINTS = [
  // ── 友善歇腳點（rest）──
  { id: 1,  type: "rest", name: "淡水福佑宮",         kind: "宮廟",   lat: 25.170330, lng: 121.439968, seat: true,  toilet: true,  water: true  },
  { id: 2,  type: "rest", name: "淡水清水巖",         kind: "宮廟",   lat: 25.170318, lng: 121.440958, seat: true,  toilet: true,  water: false },
  { id: 3,  type: "rest", name: "淡水龍山寺",         kind: "宮廟",   lat: 25.170074, lng: 121.442060, seat: true,  toilet: false, water: true  },
  { id: 4,  type: "rest", name: "淡水金色水岸公園",   kind: "公園",   lat: 25.168270, lng: 121.442479, seat: true,  toilet: true,  water: false },
  { id: 5,  type: "rest", name: "馬偕三角銅像公園",   kind: "公園",   lat: 25.171384, lng: 121.438722, seat: true,  toilet: false, water: false },
  { id: 6,  type: "rest", name: "木下靜涯紀念公園",   kind: "公園",   lat: 25.171416, lng: 121.439155, seat: true,  toilet: false, water: false },
  { id: 7,  type: "rest", name: "淡水禮拜堂",         kind: "教堂",   lat: 25.172018, lng: 121.438503, seat: true,  toilet: false, water: false },
  { id: 8,  type: "rest", name: "新北市圖書館淡水分館", kind: "公共空間", lat: 25.172716, lng: 121.437961, seat: true, toilet: true, water: true },
  { id: 9,  type: "rest", name: "淡水衛生所",         kind: "公共空間", lat: 25.172741, lng: 121.440942, seat: true, toilet: true,  water: true  },
  { id: 10, type: "rest", name: "衛教公園",           kind: "公園",   lat: 25.172493, lng: 121.440982, seat: true,  toilet: false, water: false },
  { id: 11, type: "rest", name: "協元口袋公園",       kind: "公園",   lat: 25.173529, lng: 121.439601, seat: true,  toilet: false, water: false },
  { id: 12, type: "rest", name: "中興口袋公園",       kind: "公園",   lat: 25.172750, lng: 121.442320, seat: true,  toilet: false, water: false },

  // ── 免爬坡候車點（bus）──
  { id: 13, type: "bus", name: "重建街口 公車站",          kind: "公車站", lat: 25.172452, lng: 121.439664, shelter: true },
  { id: 14, type: "bus", name: "福佑宮 公車站",            kind: "公車站", lat: 25.169968, lng: 121.439987, shelter: null },
  { id: 15, type: "bus", name: "永樂巷口（中山市場）公車站", kind: "公車站", lat: 25.170456, lng: 121.442545, shelter: true },
  { id: 16, type: "bus", name: "衛生所 公車站",            kind: "公車站", lat: 25.172713, lng: 121.440670, shelter: null },
  { id: 17, type: "bus", name: "馬偕花園 公車站",          kind: "公車站", lat: 25.170916, lng: 121.438864, shelter: null },
  { id: 18, type: "bus", name: "捷運淡水站 公車站",        kind: "公車站", lat: 25.168446, lng: 121.445879, shelter: true }
];
