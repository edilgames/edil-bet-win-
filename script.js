// ==================== 1. YOUR EXACT 12 FUNCTIONAL GAMES ====================
// Exact folder names for VS Code: Keno, Aviator, Bingo, Cards, Chicken, MegaBlock, AviaMaster, Hit, RabbitRoad, Mines, FishRoad, Penalty
// Place game1.jpg ... game12.jpg directly in the root folder (same level as index.html, style.css, script.js)
const activeGames = [
    { name: "Keno", folder: "Keno", sub: "100X LUCKY BALLS", c1: "#1976d2", c2: "#051938", theme: "keno", img: "game1.jpg" },
    { name: "Aviator", folder: "Aviator", sub: "187X CRASH FLY", c1: "#1565c0", c2: "#061530", theme: "aviator", img: "game2.jpg" },
    { name: "Bingo", folder: "Bingo", sub: "MEGA JACKPOT", c1: "#1e88e5", c2: "#051938", theme: "bingo", img: "game3.jpg" },
    { name: "Cards", folder: "Cards", sub: "HIGH LOW VIP", c1: "#0d47a1", c2: "#04122b", theme: "cards", img: "game4.jpg" },
    { name: "Chick Road", folder: "Chicken", sub: "CROSS & WIN 50X", c1: "#2979ff", c2: "#061838", theme: "chicken", img: "game5.jpg" },
    { name: "Mega Block", folder: "MegaBlock", sub: "SUPER MULTIPLIER", c1: "#2196f3", c2: "#071d42", theme: "blocks", img: "game6.jpg" },
    { name: "Avia Master", folder: "AviaMaster", sub: "SKY ACE 250X", c1: "#00b0ff", c2: "#041c38", theme: "aviamaster", img: "game7.jpg" },
    { name: "Hit", folder: "Hit", sub: "INSTANT STRIKE", c1: "#1e88e5", c2: "#051836", theme: "hit", img: "game8.jpg" },
    { name: "Rabbit Road", folder: "RabbitRoad", sub: "MEGAWAYS 500X", c1: "#1565c0", c2: "#05142e", theme: "rabbit", img: "game9.jpg" },
    { name: "Mines", folder: "Mines", sub: "DIAMONDS & BOMBS", c1: "#2962ff", c2: "#051233", theme: "mines", img: "game10.jpg" },
    { name: "Fish Road", folder: "FishRoad", sub: "WILD OCEAN WIN", c1: "#0288d1", c2: "#011d38", theme: "fish", img: "game11.jpg" },
    { name: "Penalty", folder: "Penalty", sub: "SHOOTOUT PRO", c1: "#0091ea", c2: "#02203b", theme: "penalty", img: "game12.jpg" }
];

// ==================== 2. THE 30 COMING SOON GAMES ====================
const comingSoonGames = [
    { name: "Multi Hot 5", c1: "#1565c0", c2: "#051530", theme: "slots" },
    { name: "777 Deluxe", c1: "#1e88e5", c2: "#061838", theme: "slots" },
    { name: "Roulette VIP", c1: "#0d47a1", c2: "#04122b", theme: "keno" },
    { name: "Sweet Bonanza", c1: "#2979ff", c2: "#061736", theme: "slots" },
    { name: "Gates of Olympus", c1: "#1976d2", c2: "#051736", theme: "olympus" },
    { name: "Dice Duel", c1: "#0288d1", c2: "#031830", theme: "mines" },
    { name: "Plinko X", c1: "#1565c0", c2: "#041833", theme: "bingo" },
    { name: "Dragon Tiger", c1: "#2962ff", c2: "#051233", theme: "cards" },
    { name: "JetX Rocket", c1: "#00b0ff", c2: "#041c38", theme: "aviator" },
    { name: "Golden Wheel", c1: "#1e88e5", c2: "#051938", theme: "keno" },
    { name: "Blackjack Pro", c1: "#0d47a1", c2: "#04122b", theme: "cards" },
    { name: "Baccarat Live", c1: "#2196f3", c2: "#071d42", theme: "cards" },
    { name: "Spaceman", c1: "#2979ff", c2: "#061838", theme: "aviator" },
    { name: "Book of Dead", c1: "#1565c0", c2: "#05142e", theme: "pharaoh" },
    { name: "Fruit Party", c1: "#0091ea", c2: "#02203b", theme: "slots" },
    { name: "Zeppelin", c1: "#00b0ff", c2: "#041c38", theme: "aviamaster" },
    { name: "Poker Hold'em", c1: "#1976d2", c2: "#051938", theme: "cards" },
    { name: "Hi-Lo Club", c1: "#2962ff", c2: "#051233", theme: "cards" },
    { name: "Goal Crash", c1: "#0288d1", c2: "#011d38", theme: "penalty" },
    { name: "Lightning Dice", c1: "#1e88e5", c2: "#051836", theme: "olympus" },
    { name: "Mega Ball", c1: "#1565c0", c2: "#051530", theme: "bingo" },
    { name: "Crazy Time", c1: "#2979ff", c2: "#061736", theme: "slots" },
    { name: "Crystal Gems", c1: "#00b0ff", c2: "#041c38", theme: "mines" },
    { name: "Turbo Mines", c1: "#2962ff", c2: "#051233", theme: "mines" },
    { name: "Hot Chilli", c1: "#1e88e5", c2: "#061838", theme: "slots" },
    { name: "3 Fortune", c1: "#0d47a1", c2: "#04122b", theme: "pharaoh" },
    { name: "Lucky Fish", c1: "#0288d1", c2: "#012536", theme: "fish" },
    { name: "White Rabbit", c1: "#2196f3", c2: "#071d42", theme: "rabbit" },
    { name: "Crash Rocket", c1: "#1976d2", c2: "#051736", theme: "hit" },
    { name: "Diamond Rush", c1: "#0091ea", c2: "#021e24", theme: "mines" }
];

const imageCache = {};

function loadGameImage(src, onReady) {
    if (imageCache[src]) {
        if (imageCache[src].complete && imageCache[src].naturalWidth > 0) {
            onReady(imageCache[src]);
        } else {
            imageCache[src].addEventListener("load", () => onReady(imageCache[src]), { once: true });
        }
        return imageCache[src];
    }
    const img = new Image();
    img.src = src;
    imageCache[src] = img;
    img.onload = () => onReady(img);
    return img;
}

// ==================== UNIQUE THEME EMBLEMS FOR COMING SOON ====================
function drawUniqueThemeArtwork(ctx, game, w, h) {
    const t = game.theme;

    if (t === "keno" || t === "bingo") {
        drawLotteryBall(ctx, w * 0.34, h * 0.32, 30, "#40c4ff", "#051838", "12");
        drawLotteryBall(ctx, w * 0.66, h * 0.32, 30, "#2979ff", "#ffffff", "28");
        drawLotteryBall(ctx, w * 0.5, h * 0.45, 34, "#00e5ff", "#051838", "64");
    } else if (t === "fish") {
        ctx.fillStyle = "#40c4ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w * 0.47, h * 0.37, 56, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1565c0";
        ctx.beginPath();
        ctx.moveTo(w * 0.64, h * 0.37);
        ctx.lineTo(w * 0.84, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.52);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(w * 0.35, h * 0.33, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#04122b";
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.33, 4, 0, Math.PI * 2);
        ctx.fill();
    } else if (t === "penalty") {
        ctx.strokeStyle = "#e1f5fe";
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.22, h * 0.16, w * 0.56, h * 0.34);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.37, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0d47a1";
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.37, 11, 0, Math.PI * 2);
        ctx.fill();
    } else if (t === "aviator" || t === "aviamaster") {
        ctx.strokeStyle = "#80d8ff";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.2, h * 0.52);
        ctx.quadraticCurveTo(w * 0.5, h * 0.45, w * 0.78, h * 0.22);
        ctx.stroke();

        ctx.save();
        ctx.translate(w * 0.56, h * 0.34);
        ctx.rotate(-0.35);
        ctx.fillStyle = "#40c4ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 46, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    } else if (t === "cards") {
        drawPlayingCard(ctx, w * 0.38, h * 0.36, -0.2, "A", "♠", "#0d47a1");
        drawPlayingCard(ctx, w * 0.58, h * 0.36, 0.18, "Q", "♦", "#0288d1");
    } else if (t === "mines") {
        ctx.fillStyle = "#00e5ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.17);
        ctx.lineTo(w * 0.67, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.55);
        ctx.lineTo(w * 0.33, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (t === "rabbit") {
        ctx.fillStyle = "#e3f2fd";
        ctx.strokeStyle = "#40c4ff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w * 0.43, h * 0.2, 9, 26, -0.2, 0, Math.PI * 2);
        ctx.ellipse(w * 0.57, h * 0.2, 9, 26, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.39, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else if (t === "chicken") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#40c4ff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.37, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#2979ff";
        ctx.beginPath();
        ctx.moveTo(w * 0.46, h * 0.4);
        ctx.lineTo(w * 0.54, h * 0.4);
        ctx.lineTo(w * 0.5, h * 0.47);
        ctx.closePath();
        ctx.fill();
    } else if (t === "blocks" || t === "hit") {
        ctx.fillStyle = "#40c4ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.fillRect(w * 0.32, h * 0.22, 44, 44);
        ctx.strokeRect(w * 0.32, h * 0.22, 44, 44);

        ctx.fillStyle = "#00e5ff";
        ctx.fillRect(w * 0.52, h * 0.29, 44, 44);
        ctx.strokeRect(w * 0.52, h * 0.29, 44, 44);
    } else if (t === "olympus" || t === "pharaoh") {
        ctx.fillStyle = "#80d8ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.67, h * 0.37);
        ctx.lineTo(w * 0.5, h * 0.56);
        ctx.lineTo(w * 0.33, h * 0.37);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else {
        drawBlueCoin(ctx, w * 0.38, h * 0.35, 28);
        drawBlueCoin(ctx, w * 0.62, h * 0.35, 28);
        drawBlueCoin(ctx, w * 0.5, h * 0.45, 32);
    }
}

// ==================== HIGH-RESOLUTION BLUE POSTER PAINTER ====================
function paintGamePoster(canvas, game, isSoon = false) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.5, w * 0.85);
    bgGrad.addColorStop(0, game.c1);
    bgGrad.addColorStop(1, game.c2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h * 0.38);
    ctx.fillStyle = "rgba(128, 216, 255, 0.08)";
    for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-18, -220);
        ctx.lineTo(18, -220);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();

    if (!isSoon && game.img) {
        const drawWithPhoto = (photo) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);

            const scale = Math.max(w / photo.width, h / photo.height);
            const dw = photo.width * scale;
            const dh = photo.height * scale;
            const dx = (w - dw) / 2;
            const dy = (h - dh) / 2;
            ctx.drawImage(photo, dx, dy, dw, dh);

            const blueTint = ctx.createLinearGradient(0, 0, 0, h);
            blueTint.addColorStop(0, "rgba(13, 71, 161, 0.10)");
            blueTint.addColorStop(0.55, "rgba(5, 24, 56, 0.22)");
            blueTint.addColorStop(1, "rgba(4, 16, 40, 0.92)");
            ctx.fillStyle = blueTint;
            ctx.fillRect(0, 0, w, h);

            drawPosterFooter(ctx, game, w, h, isSoon);
        };

        const loaded = loadGameImage(game.img, drawWithPhoto);
        if (loaded.complete && loaded.naturalWidth > 0) {
            drawWithPhoto(loaded);
            return;
        }
    }

    const halo = ctx.createRadialGradient(w * 0.5, h * 0.38, 5, w * 0.5, h * 0.38, 110);
    halo.addColorStop(0, "rgba(64, 196, 255, 0.45)");
    halo.addColorStop(1, "rgba(64, 196, 255, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    drawBlueCoin(ctx, 48, 52, 15);
    drawBlueCoin(ctx, w - 46, 62, 17);

    ctx.save();
    drawUniqueThemeArtwork(ctx, game, w, h);
    ctx.restore();

    drawPosterFooter(ctx, game, w, h, isSoon);
}

function drawPosterFooter(ctx, game, w, h, isSoon) {
    const botGrad = ctx.createLinearGradient(0, h * 0.56, 0, h);
    botGrad.addColorStop(0, "rgba(4, 18, 46, 0)");
    botGrad.addColorStop(0.45, "rgba(5, 22, 56, 0.88)");
    botGrad.addColorStop(1, "rgba(3, 12, 32, 0.98)");
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h * 0.56, w, h * 0.44);

    const titleText = game.name.toUpperCase();
    const fontSize = titleText.length > 11 ? 28 : 34;
    ctx.font = `900 ${fontSize}px "Montserrat", "Arial Black", sans-serif`;
    ctx.textAlign = "center";

    ctx.lineWidth = 8;
    ctx.strokeStyle = "#031029";
    ctx.strokeText(titleText, w * 0.5, h - 54);

    const txtGrad = ctx.createLinearGradient(0, h - 85, 0, h - 45);
    txtGrad.addColorStop(0, "#ffffff");
    txtGrad.addColorStop(0.5, "#80d8ff");
    txtGrad.addColorStop(1, "#2979ff");
    ctx.fillStyle = txtGrad;
    ctx.fillText(titleText, w * 0.5, h - 54);

    const pillText = isSoon ? "COMING SOON" : game.sub;
    ctx.fillStyle = isSoon ? "rgba(64, 196, 255, 0.22)" : "rgba(21, 101, 192, 0.55)";
    ctx.strokeStyle = isSoon ? "#40c4ff" : "#80d8ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.16, h - 38, w * 0.68, 24, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSoon ? "#80d8ff" : "#e1f5fe";
    ctx.font = "800 13px Arial, sans-serif";
    ctx.fillText(pillText, w * 0.5, h - 21);
}

function drawBlueCoin(ctx, x, y, r) {
    ctx.save();
    ctx.fillStyle = "#40c4ff";
    ctx.strokeStyle = "#e1f5fe";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#051838";
    ctx.font = `900 ${r}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText("E", x, y + r * 0.35);
    ctx.restore();
}

function drawLotteryBall(ctx, x, y, r, bg, fg, num) {
    ctx.save();
    ctx.fillStyle = bg;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r * 0.56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = `900 ${Math.floor(r * 0.62)}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText(num, x, y + r * 0.2);
    ctx.restore();
}

function drawPlayingCard(ctx, x, y, angle, rank, suit, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#40c4ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-28, -40, 56, 80, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "900 22px Arial";
    ctx.textAlign = "center";
    ctx.fillText(rank, 0, -6);
    ctx.fillText(suit, 0, 22);
    ctx.restore();
}

// ==================== PAINT 4 ROYAL BLUE BANNERS ====================
function paintBanners() {
    const banners = [
        {
            id: "bannerCanvas0",
            c1: "#1565c0", c2: "#051430",
            badge: "ዕድል ቢት • CRASH",
            title: "AVIATOR 187X",
            sub: "FLY HIGH & CASH OUT BEFORE CRASH!",
            foot: "ዕድል ቢት • Instant Telebirr Payouts",
            img: "game2.jpg"
        },
        {
            id: "bannerCanvas1",
            c1: "#0d47a1", c2: "#04122b",
            badge: "ዕድል ቢት • LIVE",
            title: "RABBIT ROAD",
            sub: "MEGAWAYS ACTION & BIG WINS.",
            foot: "ዕድል ቢት Official",
            img: "game9.jpg"
        },
        {
            id: "bannerCanvas2",
            c1: "#1976d2", c2: "#051938",
            badge: "WELCOME OFFER • 25 ETB",
            title: "25 ETB BONUS",
            sub: "REGISTER & PLAY ALL 12 LIVE GAMES!",
            foot: "ዕድል ቢት • Fast Deposit via Telebirr",
            img: "game7.jpg"
        },
        {
            id: "bannerCanvas3",
            c1: "#2962ff", c2: "#051233",
            badge: "ዕድል ቢት • MINES & BINGO",
            title: "MINES & BINGO",
            sub: "MULTIPLY YOUR BET UP TO 500X!",
            foot: "ዕድል ቢት • 24/7 Live Action",
            img: "game10.jpg"
        }
    ];

    banners.forEach((b) => {
        const canvas = document.getElementById(b.id);
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;

        const renderBanner = (photo) => {
            const grad = ctx.createRadialGradient(w * 0.78, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.8);
            grad.addColorStop(0, b.c1);
            grad.addColorStop(1, b.c2);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            if (photo) {
                const pw = 230;
                const ph = 230;
                const px = w - pw - 28;
                const py = (h - ph) / 2;
                ctx.save();
                ctx.beginPath();
                ctx.roundRect(px, py, pw, ph, 18);
                ctx.clip();
                const scale = Math.max(pw / photo.width, ph / photo.height);
                ctx.drawImage(photo, px + (pw - photo.width * scale) / 2, py + (ph - photo.height * scale) / 2, photo.width * scale, photo.height * scale);
                ctx.restore();

                ctx.strokeStyle = "#40c4ff";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(px, py, pw, ph, 18);
                ctx.stroke();
            } else {
                drawBlueCoin(ctx, w - 120, 95, 36);
                drawBlueCoin(ctx, w - 70, 175, 28);
            }

            ctx.fillStyle = "#80d8ff";
            ctx.font = "800 20px Arial, sans-serif";
            ctx.textAlign = "left";
            ctx.fillText(b.badge, 32, 52);

            ctx.fillStyle = "#ffffff";
            ctx.font = "900 50px 'Montserrat', Arial Black, sans-serif";
            ctx.fillText(b.title, 32, 136);

            ctx.fillStyle = "#b3e5fc";
            ctx.font = "italic 800 21px Arial, sans-serif";
            ctx.fillText(b.sub, 32, 180);

            ctx.fillStyle = "rgba(225, 245, 254, 0.82)";
            ctx.font = "600 18px Arial, sans-serif";
            ctx.fillText(b.foot, 32, 255);
        };

        renderBanner(null);
        if (b.img) {
            const loaded = loadGameImage(b.img, (photo) => renderBanner(photo));
            if (loaded.complete && loaded.naturalWidth > 0) renderBanner(loaded);
        }
    });
}

// ==================== STATE & INITIALIZATION ====================
let currentUser = JSON.parse(localStorage.getItem("edilbit_user")) || JSON.parse(localStorage.getItem("luckybit_user")) || null;
let currentSlide = 0;

document.addEventListener("DOMContentLoaded", () => {
    paintBanners();
    populateQuickBarAndProviders();
    renderActiveGames(activeGames);
    renderComingSoonGames();
    updateAuthUI();
    startBannerAutoSlide();
});

function populateQuickBarAndProviders() {
    const quickBar = document.getElementById("quickGamesBar");
    const providerSelect = document.getElementById("providerSelect");

    quickBar.innerHTML = "";
    activeGames.forEach(game => {
        const pill = document.createElement("button");
        pill.className = "quick-pill";
        pill.innerHTML = `<i class="fa-solid fa-bolt" style="color:#40c4ff;"></i> <span>${game.name}</span>`;
        pill.onclick = () => launchGame(game);
        quickBar.appendChild(pill);

        const opt = document.createElement("option");
        opt.value = game.name;
        opt.textContent = game.name;
        providerSelect.appendChild(opt);
    });
}

function renderActiveGames(gamesList) {
    const grid = document.getElementById("activeGamesGrid");
    grid.innerHTML = "";

    gamesList.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";
        card.onclick = () => launchGame(game);

        const canvas = document.createElement("canvas");
        canvas.width = 360;
        canvas.height = 330;
        paintGamePoster(canvas, game, false);

        card.appendChild(canvas);
        grid.appendChild(card);
    });
}

function renderComingSoonGames() {
    const grid = document.getElementById("comingSoonGrid");
    grid.innerHTML = "";

    comingSoonGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card coming-soon";

        const badge = document.createElement("span");
        badge.className = "coming-soon-ribbon";
        badge.textContent = "COMING SOON";

        const canvas = document.createElement("canvas");
        canvas.width = 360;
        canvas.height = 330;
        paintGamePoster(canvas, game, true);

        card.appendChild(badge);
        card.appendChild(canvas);
        grid.appendChild(card);
    });
}

function filterGames() {
    const selectedProvider = document.getElementById("providerSelect").value;
    const searchQuery = document.getElementById("gameSearchInput").value.toLowerCase().trim();

    const filtered = activeGames.filter(game => {
        const matchesProvider = selectedProvider === "ALL" || game.name === selectedProvider;
        const matchesSearch = game.name.toLowerCase().includes(searchQuery);
        return matchesProvider && matchesSearch;
    });

    renderActiveGames(filtered);
}

function launchGame(game) {
    if (!currentUser) {
        showToast("እባክዎ መጀመሪያ ይመዝገቡ ወይም ይግቡ!");
        openAuthModal("login");
        return;
    }
    showToast(`Opening ${game.name}...`);
    setTimeout(() => {
        window.location.href = `${game.folder}/index.html`;
    }, 350);
}

// ==================== 4-BANNER ROTATOR ====================
function goToSlide(index) {
    currentSlide = index;
    const wrapper = document.getElementById("bannerSlides");
    wrapper.style.transform = `translateX(-${index * 25}%)`;

    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function startBannerAutoSlide() {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 4;
        goToSlide(currentSlide);
    }, 3800);
}

// ==================== NAVIGATION & TABS ====================
function switchTab(tabName) {
    document.querySelectorAll(".page-view").forEach(view => view.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));

    const targetView = document.getElementById(`view-${tabName}`);
    const targetNav = document.getElementById(`nav-${tabName}`);

    if (targetView) targetView.classList.add("active");
    if (targetNav) targetNav.classList.add("active");
}

function handleProfileNav() {
    if (!currentUser) {
        openAuthModal("login");
    } else {
        switchTab("profile");
    }
}

// ==================== REGISTER, LOGIN & PROFILE ====================
function openAuthModal(mode) {
    document.getElementById("authModal").classList.remove("hidden");
    switchAuthMode(mode);
}

function closeAuthModal() {
    document.getElementById("authModal").classList.add("hidden");
}

function switchAuthMode(mode) {
    if (mode === "register") {
        document.getElementById("registerForm").classList.remove("hidden");
        document.getElementById("loginForm").classList.add("hidden");
    } else {
        document.getElementById("registerForm").classList.add("hidden");
        document.getElementById("loginForm").classList.remove("hidden");
    }
}

function togglePass(inputId) {
    const inp = document.getElementById(inputId);
    inp.type = inp.type === "password" ? "text" : "password";
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const pass = document.getElementById("regPass").value;
    const passConfirm = document.getElementById("regPassConfirm").value;

    if (pass !== passConfirm) {
        showToast("የይለፍ ቃሉ አይመሳሰልም!");
        return;
    }

    currentUser = {
        name: name,
        phone: phone,
        password: pass,
        balance: 0
    };

    localStorage.setItem("edilbit_user", JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    showToast("በተሳካ ሁኔታ ወደ ዕድል ቢት ተመዝግበዋል!");
}

function handleLogin(e) {
    e.preventDefault();
    const phone = document.getElementById("loginPhone").value.trim();
    const pass = document.getElementById("loginPass").value;

    const savedUser = JSON.parse(localStorage.getItem("edilbit_user")) || JSON.parse(localStorage.getItem("luckybit_user"));

    if (savedUser && savedUser.phone === phone && savedUser.password === pass) {
        currentUser = savedUser;
        updateAuthUI();
        closeAuthModal();
        showToast(`Welcome back ${currentUser.name}!`);
    } else if (!savedUser) {
        currentUser = { name: "ዕድል ቢት Player", phone: phone, password: pass, balance: 0 };
        localStorage.setItem("edilbit_user", JSON.stringify(currentUser));
        updateAuthUI();
        closeAuthModal();
        showToast("Logged in successfully!");
    } else {
        showToast("ስልክ ቁጥር ወይም የይለፍ ቃል ተሳስቷል!");
    }
}

function logoutUser() {
    currentUser = null;
    updateAuthUI();
    switchTab("games");
    showToast("Logged out successfully");
}

function updateAuthUI() {
    const loggedOutHeader = document.getElementById("loggedOutHeader");
    const loggedInHeader = document.getElementById("loggedInHeader");
    const navProfileIcon = document.getElementById("navProfileIcon");
    const navProfileText = document.getElementById("navProfileText");

    if (currentUser) {
        loggedOutHeader.classList.add("hidden");
        loggedInHeader.classList.remove("hidden");

        document.getElementById("headerBalance").textContent = currentUser.balance;
        document.getElementById("profileBalance").textContent = currentUser.balance.toFixed(2);
        document.getElementById("profileUserName").textContent = currentUser.name;
        document.getElementById("profileUserPhone").textContent = currentUser.phone;

        navProfileIcon.className = "fa-regular fa-user";
        navProfileText.textContent = "Profile";
    } else {
        loggedOutHeader.classList.remove("hidden");
        loggedInHeader.classList.add("hidden");

        navProfileIcon.className = "fa-solid fa-right-to-bracket";
        navProfileText.textContent = "Login";
    }
}

// ==================== DEPOSIT & WITHDRAW (PENDING AGENT CONFIRMATION) ====================
function openDepositModal(tab = "deposit") {
    if (!currentUser) {
        showToast("Please login or register first!");
        openAuthModal("login");
        return;
    }
    document.getElementById("depositModal").classList.remove("hidden");
    document.getElementById("depositStep1").classList.remove("hidden");
    document.getElementById("depositStep2").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.add("hidden");
    setDwTab(tab);
}

function closeDepositModal() {
    document.getElementById("depositModal").classList.add("hidden");
}

function setDwTab(tab) {
    const depTab = document.getElementById("tabDepositBtn");
    const witTab = document.getElementById("tabWithdrawBtn");
    const depPanel = document.getElementById("depositPanel");
    const witPanel = document.getElementById("withdrawPanel");
    const title = document.getElementById("depModalTitle");

    if (tab === "deposit") {
        depTab.classList.add("active");
        witTab.classList.remove("active");
        depPanel.classList.remove("hidden");
        witPanel.classList.add("hidden");
        title.textContent = "Deposit";
    } else {
        witTab.classList.add("active");
        depTab.classList.remove("active");
        witPanel.classList.remove("hidden");
        depPanel.classList.add("hidden");
        title.textContent = "Withdraw";
    }
}

function selectAmount(amount, btnElement) {
    document.getElementById("depositAmountInput").value = amount;
    document.querySelectorAll(".amt-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");
}

function proceedToTransfer() {
    const amount = parseFloat(document.getElementById("depositAmountInput").value);
    if (isNaN(amount) || amount < 500) {
        showToast("Minimum deposit amount is 500 ETB!");
        return;
    }

    document.getElementById("confirmAmountDisplay").textContent = amount;
    document.getElementById("warnAmountDisplay").textContent = amount;

    document.getElementById("depositStep1").classList.add("hidden");
    document.getElementById("depositStep2").classList.remove("hidden");
}

function copyAgentPhone() {
    const phone = "0997791266";
    navigator.clipboard.writeText(phone).then(() => {
        showToast("Copied: 0997791266");
    });
}

function confirmFinalDeposit() {
    const refText = document.getElementById("transactionRefInput").value.trim();
    const amount = parseFloat(document.getElementById("depositAmountInput").value);

    if (refText.length < 4) {
        showToast("Please enter your Transaction ID or SMS confirmation!");
        return;
    }

    document.getElementById("transactionRefInput").value = "";
    document.getElementById("depositStep2").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.remove("hidden");

    document.getElementById("pendingTitle").textContent = "Please wait until the agent confirms your transaction.";
    document.getElementById("pendingSubtext").textContent = "Your deposit request has been submitted. Please wait while our Telebirr agent verifies and confirms your transaction.";
    document.getElementById("pendingTypeVal").textContent = "Deposit (Telebirr)";
    document.getElementById("pendingAmountVal").textContent = `${amount} ETB`;
}

function submitWithdraw() {
    const amount = parseFloat(document.getElementById("withdrawAmountInput").value);
    const phone = document.getElementById("withdrawPhoneInput").value.trim();

    if (isNaN(amount) || amount < 500) {
        showToast("Minimum withdrawal amount is 500 ETB!");
        return;
    }
    if (phone.length < 10) {
        showToast("Please enter a valid Telebirr phone number!");
        return;
    }

    document.getElementById("depositStep1").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.remove("hidden");

    document.getElementById("pendingTitle").textContent = "Please wait until the agent confirms your transaction.";
    document.getElementById("pendingSubtext").textContent = `Your withdrawal request to ${phone} has been submitted. Please wait until the agent confirms your transaction.`;
    document.getElementById("pendingTypeVal").textContent = "Withdraw (Telebirr)";
    document.getElementById("pendingAmountVal").textContent = `${amount} ETB`;
}

// ==================== INVITE & PROMO HELPERS ====================
function copyReferralLink() {
    const link = document.getElementById("referralLinkInput").value;
    navigator.clipboard.writeText(link).then(() => {
        showToast("Referral link copied!");
    });
}

function shareInvite() {
    copyReferralLink();
}

function togglePromoInput() {
    document.getElementById("promoInputArea").classList.toggle("hidden");
}

function redeemPromoCode() {
    const code = document.getElementById("promoCodeField").value.trim();
    if (!code) {
        showToast("Please enter a promo code!");
        return;
    }
    showToast("Promo code verified!");
    document.getElementById("promoCodeField").value = "";
}

// ==================== TOAST ALERT ====================
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}