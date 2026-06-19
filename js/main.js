

const products = [
    {
        id: 1,
        name: "Barbie Dreamhouse",
        brand: "MATTEL",
        age: "5-8",
        summary: "3-story dollhouse with 10+ accessories",
        featureFile: "barbie.txt",
        image: "images/barbie.jpg"
    },
    {
        id: 2,
        name: "Hot Wheels Track Set",
        brand: "MATTEL",
        age: "5-8",
        summary: "Loop racing track with 2 cars",
        featureFile: "hotwheels.txt",
        image: "images/hotwheel.jpg"
    },
    {
        id: 3,
        name: "LEGO DUPLO Farm",
        brand: "LEGO",
        age: "2-4",
        summary: "28 big blocks, animal figures included",
        featureFile: "lego_duplo.txt",
        image: "images/lego duplo farm.jpg"
    },
    {
        id: 4,
        name: "LEGO Pirate Ship",
        brand: "LEGO",
        age: "9-12",
        summary: "Buildable pirate ship with 350+ pieces",
        featureFile: "lego_pirate.txt",
        image: "images/lego pirate ship.jpg"
    },
    {
        id: 5,
        name: "NERF Elite Blaster",
        brand: "Hasbro",
        age: "5-8",
        summary: "15-dart clip, 90ft range",
        featureFile: "nerf.txt",
        image: "images/nerf blaster.jpg"
    },
    {
        id: 6,
        name: "Play-Doh Kitchen Set",
        brand: "Hasbro",
        age: "2-4",
        summary: "10 colors + molds for creative play",
        featureFile: "playdoh.txt",
        image: "images/playdoh.jpg"
    },
    {
        id: 7,
        name: "Fisher-Price Laugh & Learn",
        brand: "Fisher-Price",
        age: "2-4",
        summary: "Smart learning toy with songs",
        featureFile: "fp_laugh.txt",
        image: "images/fisher.jpg"
    },
    {
        id: 8,
        name: "Superheroes Figures",
        brand: "Hasbro",
        age: "9-12",
        summary: "Mavel action figures",
        featureFile: "MAf.txt",
        image: "images/Mavel collection.jpg"
    },
    {
        id: 9,
        name: "Fisher-Price Dino Adventure",
        brand: "Fisher-Price",
        age: "5-8",
        summary: "Walking dinosaur with lights",
        featureFile: "fp_dino.txt",
        image: "images/fisher price dino adventure.jpg"
    },
     {
        id: 10,
        name: "Seasme Street set",
        brand: "Hasbro",
        age: "2-4",
        summary: "Seasme Street From The TV Show",
        featureFile: "SS_ST.txt",
        image: "images/seasme.jpg"
    },
    {
        id: 11,
        name: "Wooden toy set",
        brand: "Fisher-Price",
        age: "2-4",
        summary: "WOODEN TOY SET",
        featureFile: "wt_SET.txt",
        image: "images/wooden toy set.jpg"
    },
    {
        id: 12,
        name: "iron hulk",
        brand: "Hasbro",
        age: "9-12",
        summary: "iron hulk from age of ultron",
        featureFile: "ih_af.txt",
        image: "images/Iron hulk.jpg"
    },
     {
        id: 13,
        name: "captain america",
        brand: "Hasbro",
        age: "5-8",
        summary: "captain america the first avenger",
        featureFile: "ca_tfa.txt",
        image: "images/captain america.jpg"
    },
    {
        id: 14,
        name: "Darth Vader",
        brand: "Hasbro",
        age: "9-12",
        summary: "Darth Vader.jpg",
        featureFile: "fp_dino.txt",
        image: "images/DARTH-VADERjpg.jpg"
    },
    
    {
        id: 15,
        name: "lego sports bike",
        brand: "LEGO",
        age: "5-8",
        summary: "lego sports bike",
        featureFile: "lego_sb.txt",
        image: "images/lego sports bike .jpg"
    },
     {
        id: 16,
        name: "lego star wars set",
        brand: "LEGO",
        age: "9-12",
        summary: "star wars set",
        featureFile: "lego_stw.txt",
        image: "images/lego star wars.jpg"
    },
     {
        id: 17,
        name: "batmobile lego set",
        brand: "LEGO",
        age: "9-12",
        summary: "lego batmobile",
        featureFile: "lego_bm.txt",
        image: "images/batman.jpg"
    },
     {
        id: 18,
        name: "Lego construction set",
        brand: "LEGO",
        age: "5-8",
        summary: "Construction toys",
        featureFile: "CT_Lego.txt",
        image: "images/construction toys lego.jpg"
    },
      {
        id: 19,
        name: "Avatar set",
        brand: "LEGO",
        age: "9-12",
        summary: "AVATAR LEGO SETT",
        featureFile: "AS_Lego.txt",
        image: "images/lego avatar.jpg"
    },
    {
        id: 20,
        name: "Lego Buggati set",
        brand:"LEGO",
        age: "9-12",
        summary: "buggati sports car",
        featureFile: "bt.txt",
        image: "images/buggati.jpg"
    },
    {
        id: 21,
        name: "ninjago lego set",
        brand: "LEGO",
        age: "5-8",
        summary: "ninnjago lego set",
        featureFile: "ninjago.txt",
        image: "images/ninjago.jpg"
    },
    {
        id: 22,
        name: "miniature figues",
        brand: "LEGO",
        age: "2-4",
        summary: "miniature figures",
        featureFile: "me_figures.txt",
        image: "images/miniature figs lego .jpg"
    },
    {
        id: 23,
        name: "harryporter lego set",
        brand: "LEGO",
        age: "9-12",
        summary: "harry porter lego set",
        featureFile: "hp.txt",
        image: "images/harry porters.jpg"
    },
    
    {
        id: 25,
        name: "lego soldier figures",
        brand: "Fisher-Price",
        age: "9-12",
        summary: "lego soldiers",
        featureFile: "SS_Lego.txt",
        image: "images/soldies lego.jpg"
    },
     {
        id: 26,
        name: "hot wheels truck set",
        brand: "MATTEL",
        age: "5-8",
        summary: "hot wheels monster trucks collection",
        featureFile: "ht.txt",
        image: "images/truck hot wheels set.jpg"
    },
     {
        id: 27,
        name: "WWE action figure",
        brand: "MATTEL",
        age: "9-12",
        summary: "WWE roman ings figure",
        featureFile: "WWE.txt",
        image: "images/wwe oman reings.jpg"
    },
    {
        id: 28,
        name: "WWE Merchendise",
        brand: "MATTEL",
        age: "9-12",
        summary: "wwe merchendise action figure",
        featureFile: "WWE_2.txt",
        image: "images/wwe merchendise.jpg"
    },
    {
        id: 29,
        name: "Toy stoy set",
        brand: "MATTEL",
        age: "5-8",
        summary: "Toy story set from disney movie",
        featureFile: "ts.txt",
        image: "images/toy story set.jpg"
    },
     {
        id: 30,
        name: "Magic doll",
        brand: "MATTEL",
        age: "5-8",
        summary: "magic doll",
        featureFile: "magic doll.txt",
        image: "images/magic doll .jpg"
    },
    {
        id: 31,
        name: "Kpop demon hunters",
        brand: "MATTEL",
        age: "5-8",
        summary: "kpop demon hunter figures",
        featureFile: "kpop.txt",
        image: "images/k pop demon hunters.jpg"
    },
    {
        id: 32,
        name: "DC set",
        brand:  "MATTEL",
        age: "5-8",
        summary: "DC mattel set",
        featureFile: "DC.txt",
        image: "images/dc mattel set.jpg"
    },
    {
        id: 33,
        name: "DC core set",
        brand: "MATTEL",
        age: "5-8",
        summary: "DC core",
        featureFile: "dc_core.txt",
        image: "images/dc core.jpg"
    },
    {
        id: 34,
        name: "angry bird toy set",
        brand: "MATTEL",
        age: "2-4",
        summary: "angry bird toy set",
        featureFile: "ag.txt",
        image: "images/angrybird.jpg"
    },
    {
        id: 35,
        name: "Barbie doll house ",
        brand: "MATTEL",
        age: "9-12",
        summary: "Barbie doll house",
        featureFile: "barbie.txt",
        image: "images/barbie.jpg"
    },
    {
        id: 36,
        name: "uno cards",
        brand: "MATTEL",
        age: "9-12",
        summary: "UNO Card game",
        featureFile: "uno.txt",
        image: "images/UNO.jpg"
    },
    {
        id: 37,
        name: "Avatar action figure",
        brand: "MATTEL",
        age: "5-8",
        summary: "Avatar action figue",
        featureFile: "Avatar.txt",
        image: "images/toy line.jpg"
    },
    {
        id: 38,
        name: "sleeping beauty doll",
        brand: "MATTEL",
        age: "5-8",
        summary: "sleeping beauty barbie figure",
        featureFile: "sp.txt",
        image: "images/sleeping beauty.jpg"
    },
    {
        id: 39,
        name: "Matchbox truck",
        brand: "MATTEL",
        age: "9-12",
        summary: "match box truck hot wheels",
        featureFile: "matchbox.txt",
        image: "images/match box truck set.jpg"
    },
    {
        id: 40,
        name: "jurassic world set",
        brand: "MATTEL",
        age: "9-12",
        summary: "dinosaurs set from the famous movie",
        featureFile: "dino.txt",
        image: "images/jurasssic world set.jpg"
    },
    {
        id: 41,
        name: "Monopoly",
        brand: "Fisher-Price",
        age: "9-12",
        summary: "board game",
        featureFile: "monopoly.txt",
        image: "images/monoply.jpg"
    },
    {
        id: 42,
        name: "rampage blaster nerf",
        brand: "Hasbro",
        age: "9-12",
        summary: "rampage blaster",
        featureFile: "rampage.txt",
        image: "images/rampage.jpg"
    },
    {
        id: 43,
        name: "M16 blaster jpg",
        brand: "Hasbro",
        age: "9-12",
        summary: "M16 blaster fires soft nerf bullets",
        featureFile: "M16_blaster.txt",
        image: "images/m16 blaster.jpg"
    },
    {
        id: 44,
        name: "soft rattle for kids",
        brand: "Hasbro",
        age: "2-4",
        summary: "Walking dinosaur with lights",
        featureFile: "rattle.txt",
        image: "images/soft rattle.jpg"
    },
     {
        id: 46,
        name: "plushie pair",
        brand: "Hasbro",
        age: "2-4",
        summary: "plushie pair",
        featureFile: "pair.txt",
        image: "images/plushie pair.jpg"
    },

    {
        id: 46,
        name: "plushie pack four ",
        brand: "Hasbro",
        age: "2-4",
        summary: "soft toys collection",
        featureFile: "pack.txt",
        image: "images/four pack plushie.jpg"
    },
    {
        id: 47,
        name: "unicorn plushie",
        brand: "Hasbro",
        age: "2-4",
        summary: "cute unicorn plushie",
        featureFile: "unicon.txt",
        image: "images/unicorn plushie.jpg"
    },
    {
        id: 48,
        name: "spiderman plushie",
        brand: "Hasbro",
        age: "2-4",
        summary: "spiderman plushie",
        featureFile: "spidey.txt",
        image: "images/spiderman plushie.jpg"
    },
    {
        id: 49,
        name: "penguin plushie cute",
        brand: "Hasbro",
        age: "2-4",
        summary: "cute penguin plushie",
        featureFile: "penguin.txt",
        image: "images/penguin plushie.jpg"
    },
    {
        id: 50,
        name: "teddy plushie",
        brand: "Hasbro",
        age: "2-4",
        summary: "cute teddy plushie plushie",
        featureFile: "teddy.txt",
        image: "images/plushi teddy.jpg"
    },
   {
        id: 51,
        name: "panda plushie",
        brand: "Hasbro",
        age: "2-4",
        summary: "adorable panda plushie",
        featureFile: "panda.txt",
        image: "images/panda plushie.jpg"
    },
];

let currentBrand = "all";
let currentAge = "all";
let compareList = [];


let currentSlide = 0;
let slideInterval;
let slides = [];
let dots = [];

function initSlider() {
    slides = document.querySelectorAll('.slide');
    dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    showSlide(0);
    startAutoSlide();
    
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            changeSlide(-1);
            resetAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            changeSlide(1);
            resetAutoSlide();
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetAutoSlide();
        });
    });
}

function showSlide(index) {
    if (!slides.length) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[index]) slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
    
    currentSlide = index;
}

function changeSlide(direction) {
    if (!slides.length) return;
    let newSlide = currentSlide + direction;
    
    if (newSlide < 0) {
        newSlide = slides.length - 1;
    } else if (newSlide >= slides.length) {
        newSlide = 0;
    }
    
    showSlide(newSlide);
}

function startAutoSlide() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}


function loadHomePreview() {
    const previewGrid = document.getElementById("homePreview");
    if (!previewGrid) return;
    
    const previewProducts = products.slice(0, 4);
    previewGrid.innerHTML = previewProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
            </div>
            <div class="product-info">
                <span class="brand-badge">${product.brand}</span>
                <h3>${product.name}</h3>
                <p>${product.summary}</p>
                <a href="products.html" class="cta-button primary" style="font-size:0.8rem; padding:8px 16px;">View Details →</a>
            </div>
        </div>
    `).join("");
}


function renderProducts() {
    const grid = document.getElementById("productGrid");
    const resultSpan = document.getElementById("filterResultCount");

    if (!grid) return;

    const filteredProducts = products.filter(function (product) {
        const brandMatch = currentBrand === "all" || product.brand === currentBrand;
        const ageMatch = currentAge === "all" || product.age === currentAge;
        return brandMatch && ageMatch;
    });

    if (resultSpan) {
        resultSpan.innerText = `(${filteredProducts.length} found)`;
    }

    if (filteredProducts.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem;">No toys found. Try different filters.</div>`;
        return;
    }

    grid.innerHTML = filteredProducts.map(function (product) {
        const isSelected = compareList.includes(product.id);

        return `
            <div class="product-card ${isSelected ? "selected" : ""}" data-brand="${product.brand}" data-age="${product.age}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                </div>
                <div class="product-info">
                    <span class="brand-badge">${product.brand}</span>
                    <h3>${product.name}</h3>
                    <div class="age-badge">👶 Age: ${product.age} years</div>
                    <p>🧾 ${product.summary}</p>
                    <div class="product-actions">
                        <button class="spec-btn" data-file="${product.featureFile}">📄 Download Specs</button>
                        <button class="compare-btn" data-id="${product.id}">${isSelected ? "✓ Selected" : "⚖️ Compare"}</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    setupProductButtons();
}


function setupProductButtons() {
    document.querySelectorAll(".spec-btn").forEach(function (button) {
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            const file = button.getAttribute("data-file");
            alert(`📄 Downloading specs for: ${file}`);
        });
    });

    document.querySelectorAll(".compare-btn").forEach(function (button) {
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            const productId = Number(button.getAttribute("data-id"));

            if (compareList.includes(productId)) {
                compareList = compareList.filter(function (id) { return id !== productId; });
            } else {
                if (compareList.length >= 4) {
                    alert("You can compare maximum 4 products.");
                    return;
                }
                compareList.push(productId);
            }

            renderProducts();
            updateCompareUI();
        });
    });
}


function setupFilters() {
    document.querySelectorAll(".filter-btn[data-brand]").forEach(function (button) {
        button.addEventListener("click", function () {
            currentBrand = button.getAttribute("data-brand");
            updateActiveFilters();
            renderProducts();
        });
    });

    document.querySelectorAll(".filter-btn[data-age]").forEach(function (button) {
        button.addEventListener("click", function () {
            currentAge = button.getAttribute("data-age");
            updateActiveFilters();
            renderProducts();
        });
    });

    const resetBtn = document.getElementById("resetFilters");
    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            currentBrand = "all";
            currentAge = "all";
            updateActiveFilters();
            renderProducts();
        });
    }

    updateActiveFilters();
}

function updateActiveFilters() {
    document.querySelectorAll(".filter-btn[data-brand]").forEach(function (button) {
        button.classList.toggle("active", button.getAttribute("data-brand") === currentBrand);
    });

    document.querySelectorAll(".filter-btn[data-age]").forEach(function (button) {
        button.classList.toggle("active", button.getAttribute("data-age") === currentAge);
    });
}


function setupCompareButtons() {
    const viewCompareBtn = document.getElementById("viewCompareBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");

    if (viewCompareBtn) {
        viewCompareBtn.addEventListener("click", showCompareModal);
    }

    if (clearCompareBtn) {
        clearCompareBtn.addEventListener("click", function () {
            compareList = [];
            renderProducts();
            updateCompareUI();
        });
    }
}

function updateCompareUI() {
    const compareCount = document.getElementById("compareCount");
    const compareBar = document.getElementById("compareBar");

    if (compareCount) {
        compareCount.innerText = compareList.length;
    }

    if (compareBar) {
        compareBar.style.display = compareList.length > 0 ? "flex" : "none";
    }
}

function showCompareModal() {
    if (compareList.length < 2) {
        alert("Please select at least 2 products to compare.");
        return;
    }

    const selectedProducts = products.filter(function (product) {
        return compareList.includes(product.id);
    });

    const modalHtml = `
        <div id="modalOverlay" style="position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:9999;"></div>
        <div id="compareModal" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:90%; max-width:1200px; max-height:85vh; background:white; border-radius:20px; padding:24px; z-index:10000; overflow:auto;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h2 style="color:#ff6b1a;">🔍 Compare Products</h2>
                <button id="closeModal" style="background:#ff6b1a; color:white; border:none; padding:10px 20px; border-radius:50px; cursor:pointer;">✕ Close</button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px,1fr)); gap:20px;">
                ${selectedProducts.map(product => `
                    <div style="border:1px solid #ffd4b5; border-radius:16px; padding:15px;">
                        <img src="${product.image}" alt="${product.name}" style="width:100%; height:160px; object-fit:cover; border-radius:12px; margin-bottom:12px;" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                        <h3 style="margin:0 0 8px;">${product.name}</h3>
                        <p><strong>Brand:</strong> ${product.brand}</p>
                        <p><strong>Age:</strong> ${product.age} years</p>
                        <p>${product.summary}</p>
                        <button class="spec-btn" data-file="${product.featureFile}" style="margin-top:10px; width:100%;">📄 Download Full Specs</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);

    document.getElementById("closeModal").addEventListener("click", closeCompareModal);
    document.getElementById("modalOverlay").addEventListener("click", closeCompareModal);
    
    document.querySelectorAll("#compareModal .spec-btn").forEach(btn => {
        btn.addEventListener("click", () => alert("📄 Downloading specifications..."));
    });
}

function closeCompareModal() {
    document.getElementById("compareModal")?.remove();
    document.getElementById("modalOverlay")?.remove();
}


function setupMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("mainNav");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("show");
        });
    }
}


function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        
        clearErrors();
        
        if (!validateForm()) {
            return;
        }
        
        const submitBtn = document.getElementById("submitBtn");
        const statusDiv = document.getElementById("formStatus");
        
        submitBtn.disabled = true;
        submitBtn.textContent = "⏳ Sending...";
        statusDiv.className = "form-status loading";
        statusDiv.textContent = "📤 Sending your message...";
        
        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                statusDiv.className = "form-status success";
                statusDiv.textContent = "✅ Thank you! We'll contact you soon.";
                form.reset();
            } else {
                throw new Error("Form submission failed");
            }
        } catch (error) {
            statusDiv.className = "form-status error";
            statusDiv.textContent = "❌ Error sending message. Please try again or email us directly.";
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "✉️ Send Message";
            
            setTimeout(() => {
                if (statusDiv.className !== "form-status error") {
                    statusDiv.textContent = "";
                    statusDiv.className = "form-status";
                }
            }, 5000);
        }
    });
}

function validateForm() {
    let isValid = true;
    
    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const subject = document.getElementById("subject")?.value;
    const message = document.getElementById("message")?.value.trim();
    
    if (!name || name === "") {
        showError("nameError", "⚠️ Please enter your full name");
        document.getElementById("name")?.classList.add("error");
        isValid = false;
    } else if (name.length < 2) {
        showError("nameError", "⚠️ Name must be at least 2 characters");
        document.getElementById("name")?.classList.add("error");
        isValid = false;
    } else {
        document.getElementById("name")?.classList.remove("error");
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email === "") {
        showError("emailError", "⚠️ Please enter your email address");
        document.getElementById("email")?.classList.add("error");
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError("emailError", "⚠️ Please enter a valid email address");
        document.getElementById("email")?.classList.add("error");
        isValid = false;
    } else {
        document.getElementById("email")?.classList.remove("error");
    }
    
    if (!subject || subject === "") {
        showError("subjectError", "⚠️ Please select a subject");
        document.getElementById("subject")?.classList.add("error");
        isValid = false;
    } else {
        document.getElementById("subject")?.classList.remove("error");
    }
    
    if (!message || message === "") {
        showError("messageError", "⚠️ Please enter your message");
        document.getElementById("message")?.classList.add("error");
        isValid = false;
    } else if (message.length < 10) {
        showError("messageError", "⚠️ Message must be at least 10 characters");
        document.getElementById("message")?.classList.add("error");
        isValid = false;
    } else {
        document.getElementById("message")?.classList.remove("error");
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorSpan = document.getElementById(elementId);
    if (errorSpan) errorSpan.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error-message").forEach(error => error.textContent = "");
    document.querySelectorAll(".form-group input.error, .form-group select.error, .form-group textarea.error").forEach(input => input.classList.remove("error"));
}


function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            if (stat.getAttribute('data-count') === '4.8') {
                stat.innerText = current.toFixed(1);
            } else if (target >= 1000) {
                stat.innerText = Math.floor(current).toLocaleString();
            } else {
                stat.innerText = Math.floor(current);
            }
        }, 30);
    });
}


function setupNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const messageDiv = document.getElementById('newsletterMessage');
        
        if (email) {
            messageDiv.style.color = '#4caf50';
            messageDiv.innerHTML = '✅ Thank you for subscribing! Check your email for 10% off coupon.';
            this.reset();
            
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        }
    });
}


function setupCategories() {
    const categories = document.querySelectorAll('.category-card');
    categories.forEach(category => {
        category.addEventListener('click', function() {
            const categoryName = this.querySelector('h4').innerText;
            window.location.href = `products.html?category=${encodeURIComponent(categoryName)}`;
        });
    });
}


document.addEventListener("DOMContentLoaded", function () {
    renderProducts();
    setupFilters();
    setupCompareButtons();
    setupMobileMenu();
    setupContactForm();
    updateCompareUI();
    loadHomePreview();
    animateNumbers();
    setupNewsletter();
    setupCategories();
    initSlider();
});