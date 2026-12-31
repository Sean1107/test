# Grid Boss — F1 車隊領隊模擬器

一個可直接部署到 GitHub Pages 的單頁瀏覽器遊戲。玩家可以接管 2025 賽季的其中一支 F1 車隊，管理預算、車輛研發、車隊士氣和董事會關係，並在每個比賽週末作出賽車設定、排位及比賽策略決定。

## 遊戲內容

- 10 支 2025 賽季車隊與 20 位車手資料
- 24 站賽季行程，包含 Sprint 週末標記
- 車輛研發：氣動、動力、可靠性、進站執行、模擬器與材料實驗室
- 賽前設定、排位模擬、四段比賽策略決策
- 車隊與車手積分榜、預算、士氣、聲望及董事會事件
- 使用瀏覽器 `localStorage` 儲存進度，不需要後端
- 原生 HTML、CSS、JavaScript，不需建置工具或依賴套件

## 本地執行

直接用瀏覽器開啟 `index.html` 即可。若瀏覽器限制本地儲存或模組行為，可以用任何靜態伺服器，例如：

```bash
python3 -m http.server 8000
```

然後開啟 <http://localhost:8000>。

## GitHub Pages

把 `index.html`、`styles.css` 和 `app.js` 放在 repository 的根目錄，於 GitHub 的 **Settings → Pages** 選擇 `Deploy from a branch`、`main` 和 `/ (root)`，儲存後即可取得公開網址。

本作品是非官方粉絲作品，沒有使用 F1 官方標誌或圖片。車隊及車手名稱按 FIA 2025 公開參賽名單整理。
