# RJ WARDROBE.EXE · Base Web

## index.html

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RJ Wardrobe</title>

    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&display=swap" rel="stylesheet">
</head>
<body>

    <div class="noise"></div>

    <section class="hero">

        <div class="top-bar">
            <div class="logo">RJ</div>
            <div class="status">WARDROBE.EXE</div>
        </div>

        <div class="background-glow"></div>

        <div class="wardrobe-container">

            <button class="nav-btn left" id="prevBtn">←</button>

            <div class="hoodie-viewer">

                <div class="hoodie-card" id="hoodieCard">
                    <img id="hoodieImage" src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop" alt="Hoodie">
                </div>

            </div>

            <button class="nav-btn right" id="nextBtn">→</button>

        </div>

        <div class="hoodie-info">

            <p class="collection-label">RJ COLLECTION</p>

            <h1 id="hoodieName">VOID HOODIE</h1>

            <p class="hoodie-description" id="hoodieDescription">
                Diseño urbano minimalista inspirado en interfaces futuristas.
            </p>

            <div class="hoodie-meta">
                <span id="hoodiePrice">$35</span>
                <span>BLACK EDITION</span>
            </div>

            <div class="actions">
                <a href="#" class="primary-btn">PEDIR AHORA</a>
                <a href="#" class="secondary-btn">INSTAGRAM</a>
            </div>

        </div>

        <div class="bottom-ui">
            <div class="indicator active"></div>
            <div class="indicator"></div>
            <div class="indicator"></div>
        </div>

    </section>

    <script src="app.js"></script>
</body>
</html>
```

---

# style.css

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #0A0A0A;
    color: #F5F5F5;
    font-family: 'Inter', sans-serif;
    overflow: hidden;
}

.hero {
    width: 100%;
    height: 100vh;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background:
        radial-gradient(circle at center, rgba(91, 231, 255, 0.10), transparent 35%),
        linear-gradient(to bottom, #0A0A0A, #151515);
}

.noise {
    position: fixed;
    inset: 0;
    background-image:
        url('https://www.transparenttextures.com/patterns/asfalt-dark.png');
    opacity: 0.15;
    pointer-events: none;
    z-index: 999;
}

.top-bar {
    position: absolute;
    top: 30px;
    width: 90%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 2rem;
    font-weight: 900;
    letter-spacing: 5px;
}

.status {
    font-size: 0.8rem;
    color: #5BE7FF;
    letter-spacing: 2px;
}

.background-glow {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: rgba(91, 231, 255, 0.08);
    filter: blur(120px);
}

.wardrobe-container {
    display: flex;
    align-items: center;
    gap: 40px;
    z-index: 2;
}

.hoodie-viewer {
    perspective: 1200px;
}

.hoodie-card {
    width: 400px;
    transition: 0.5s ease;
    animation: floatCard 4s ease-in-out infinite;
}

.hoodie-card img {
    width: 100%;
    object-fit: contain;
    filter:
        drop-shadow(0 0 40px rgba(91, 231, 255, 0.15));
}

.hoodie-card:hover {
    transform:
        rotateY(10deg)
        rotateX(5deg)
        scale(1.03);
}

@keyframes floatCard {
    0% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-12px);
    }

    100% {
        transform: translateY(0px);
    }
}

.nav-btn {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.04);
    color: white;
    font-size: 1.4rem;
    cursor: pointer;
    transition: 0.3s ease;
    backdrop-filter: blur(10px);
}

.nav-btn:hover {
    background: rgba(91, 231, 255, 0.15);
    border-color: #5BE7FF;
    transform: scale(1.08);
}

.hoodie-info {
    position: absolute;
    bottom: 70px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 2;
}

.collection-label {
    color: #5BE7FF;
    font-size: 0.8rem;
    letter-spacing: 4px;
    margin-bottom: 15px;
}

.hoodie-info h1 {
    font-size: 4rem;
    font-weight: 900;
    letter-spacing: 5px;
    margin-bottom: 20px;
}

.hoodie-description {
    color: #8A8A8A;
    max-width: 600px;
    line-height: 1.6;
    margin-bottom: 25px;
}

.hoodie-meta {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-bottom: 30px;
    font-size: 0.9rem;
    letter-spacing: 2px;
}

#hoodiePrice {
    color: #5BE7FF;
    font-weight: bold;
}

.actions {
    display: flex;
    gap: 15px;
    justify-content: center;
}

.primary-btn,
.secondary-btn {
    padding: 14px 28px;
    border-radius: 50px;
    text-decoration: none;
    font-size: 0.85rem;
    letter-spacing: 2px;
    transition: 0.3s ease;
}

.primary-btn {
    background: #5BE7FF;
    color: black;
    font-weight: 700;
}

.primary-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 25px rgba(91, 231, 255, 0.35);
}

.secondary-btn {
    border: 1px solid rgba(255,255,255,0.1);
    color: white;
}

.secondary-btn:hover {
    border-color: #5BE7FF;
    background: rgba(91, 231, 255, 0.08);
}

.bottom-ui {
    position: absolute;
    bottom: 30px;
    display: flex;
    gap: 10px;
}

.indicator {
    width: 50px;
    height: 3px;
    background: rgba(255,255,255,0.15);
}

.indicator.active {
    background: #5BE7FF;
    box-shadow: 0 0 12px rgba(91, 231, 255, 0.6);
}

@media(max-width: 900px) {

    .hoodie-card {
        width: 260px;
    }

    .hoodie-info h1 {
        font-size: 2rem;
    }

    .hoodie-description {
        width: 90%;
        margin: auto;
        margin-bottom: 20px;
    }

    .actions {
        flex-direction: column;
    }

    .wardrobe-container {
        gap: 15px;
    }

    .nav-btn {
        width: 45px;
        height: 45px;
    }
}
```

---

# app.js

```javascript
const hoodies = [
    {
        name: "VOID HOODIE",
        description: "Diseño urbano minimalista inspirado en interfaces futuristas.",
        price: "$35",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "NIGHT SIGNAL",
        description: "Hoodie negro oversized con presencia streetwear moderna.",
        price: "$42",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200&auto=format&fit=crop"
    },

    {
        name: "ECLIPSE DROP",
        description: "Colección inspirada en estética sci-fi y moda digital.",
        price: "$39",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
    }
];

let current = 0;

const hoodieImage = document.getElementById("hoodieImage");
const hoodieName = document.getElementById("hoodieName");
const hoodieDescription = document.getElementById("hoodieDescription");
const hoodiePrice = document.getElementById("hoodiePrice");

const indicators = document.querySelectorAll(".indicator");

function updateHoodie(index) {

    hoodieImage.style.opacity = 0;

    setTimeout(() => {

        hoodieImage.src = hoodies[index].image;
        hoodieName.textContent = hoodies[index].name;
        hoodieDescription.textContent = hoodies[index].description;
        hoodiePrice.textContent = hoodies[index].price;

        hoodieImage.style.opacity = 1;

        indicators.forEach(indicator => {
            indicator.classList.remove("active");
        });

        indicators[index].classList.add("active");

    }, 200);
}

function nextHoodie() {

    current++;

    if(current >= hoodies.length) {
        current = 0;
    }

    updateHoodie(current);
}

function prevHoodie() {

    current--;

    if(current < 0) {
        current = hoodies.length - 1;
    }

    updateHoodie(current);
}

document.getElementById("nextBtn")
.addEventListener("click", nextHoodie);


document.getElementById("prevBtn")
.addEventListener("click", prevHoodie);

setInterval(nextHoodie, 7000);
```
