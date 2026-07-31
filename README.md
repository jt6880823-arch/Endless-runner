# 🏃 Endless Runner

Ek modular endless runner game — HTML, CSS aur JavaScript (ES modules) mein bana hua. Koi build step ya external dependency nahi.

## Kaise khelein
- **Jump:** Space / Up Arrow (desktop) ya tap/click (mobile)
- Cactus (ground) aur bird (flying) obstacles se bacho
- Jitni door bhagoge utna score badhega, game dheere dheere tez hota jata hai
- Best score automatically save hota hai (browser local storage)

## Files aur unka kaam
- `index.html` — page structure, canvas aur UI screens
- `style.css` — styling aur layout
- `main.js` — entry point, Game class ko start/restart buttons se jorta hai
- `game.js` — main Game class: game loop, state (idle/playing/over), sab modules ko coordinate karta hai
- `Player.js` — player ki jump physics aur drawing
- `Obstacle.js` — cactus/bird obstacles ka spawn, movement, collision detection
- `Ground.js` — scrolling ground strip
- `Background.js` — parallax hills aur clouds
- `Input.js` — keyboard + touch/click input handling
- `Score.js` — score calculation, display, high-score persistence
- `Audio.js` — jump/hit sound effects (Web Audio API se generate hote hain, koi audio file nahi chahiye)

## ⚠️ Zaroori: Local pe test karne ka tareeka

Ye game **ES modules** (`import`/`export`) use karta hai, is liye seedha `index.html` ko double-click karke kholna kaam nahi karega (browser CORS error dega). Local pe test karne ke liye ek simple local server chalao, jaise:

```bash
# Python
python3 -m http.server 8000

# ya Node.js (npx)
npx serve
```

Phir browser mein `http://localhost:8000` khol lo.

## GitHub Pages pe chalane ka tareeka

1. Saari files (`index.html`, `style.css`, aur baaki sab `.js` files) apne GitHub repo mein upload/push karo.
2. Repo ke **Settings → Pages** mein jao.
3. **Source** mein apni branch (usually `main`) select karo aur folder `/ (root)` rakho, phir **Save** karo.
4. Kuch minute mein aapka game is URL pe live ho jayega (GitHub Pages https serve karta hai, is liye ES modules waha bina kisi issue ke chalte hain):
   ```
   https://<aapka-username>.github.io/<repo-name>/
   ```
