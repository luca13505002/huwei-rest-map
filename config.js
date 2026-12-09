/* 可修改的設定：改完存檔、重新整理即可 */
window.CONFIG = {
  // 一鍵撥號
  phones: {
    care:   { label: "長照專線",   number: "1966",  note: "衛福部長照專線" },
    taxi:   { label: "叫計程車",   number: "55688", note: "手機直撥叫車" },
    // 演示前請填入組員手機（例如 "0912xxxxxx"）；空白時按鈕會提示尚未設定
    family: { label: "打給家人",   number: "",      note: "演示用：組員手機" }
  },

  // 上線後的網址（QR Code 會用這個；空白就用目前開啟的網址）
  siteUrl: "https://luca13505002.github.io/huwei-rest-map/",

  // 若之後建好 Google My Maps，可填分享網址，地圖頁會多一顆「開 Google 地圖版」按鈕
  myMapsUrl: "",

  // 使用者不在淡水老街附近時（例如在教室演示），「離我最近」改以此點示範
  demoCenter: { name: "重建街口", lat: 25.172452, lng: 121.439664 }
};
