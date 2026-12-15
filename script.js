const coursesData = [
    {
        id: 1,
        number: "01",
        title: "ENGLISH",
        subtitle: "General & Speaking",
        category: "language",
        duration: "6 oy",
        schedule: "Haftasiga 3 kun",
        price: 550000,
        icon: "ri-translate-2",
        featured: false,
        mentor: "Jasur Alimov",
        syllabus: [
            "Beginner dan Upper-Intermediate gacha tizimli dastur",
            "Har shanba Speaking Club va real suhbatlar",
            "Grammar va talaffuz bo'yicha haftalik nazorat"
        ]
    },
    {
        id: 2,
        number: "02",
        title: "MATEMATIKA",
        subtitle: "DTM & Olimpiada",
        category: "math",
        duration: "8 oy",
        schedule: "Haftasiga 3 kun",
        price: 520000,
        icon: "ri-calculator-line",
        featured: false,
        mentor: "Dilshod Rahimov",
        syllabus: [
            "Algebra va geometriya 0 dan murakkab masalalargacha",
            "DTM va Milliy Sertifikat standartidagi testlar",
            "Har oy blok test va xatolar tahlili"
        ]
    },
    {
        id: 3,
        number: "03",
        title: "IT & CODING",
        subtitle: "Frontend & Python",
        category: "it",
        duration: "9 oy",
        schedule: "Real loyihalar",
        price: 890000,
        icon: "ri-code-s-slash-line",
        featured: true,
        mentor: "Azizbek Karimov",
        syllabus: [
            "HTML5, CSS3, JavaScript va zamonaviy UI arxitektura",
            "Python asoslari, Telegram botlar va API integratsiya",
            "GitHub portfolio va 6 ta real amaliy loyiha"
        ]
    },
    {
        id: 4,
        number: "04",
        title: "IELTS",
        subtitle: "7.0+ Maqsadli kurs",
        category: "exam",
        duration: "4 oy",
        schedule: "Mock testlar",
        price: 720000,
        icon: "ri-award-line",
        featured: false,
        mentor: "Malika Tursunova",
        syllabus: [
            "Writing Task 1 va Task 2 bo'yicha individual tahlil",
            "Listening va Reading strategiyalari hamda vaqt boshqaruvi",
            "Har haftada rasmiy formatdagi to'liq Mock imtihon"
        ]
    },
    {
        id: 5,
        number: "05",
        title: "CEFR MULTILEVEL",
        subtitle: "B2 / C1 Intensiv",
        category: "exam",
        duration: "4 oy",
        schedule: "Haftasiga 4 kun",
        price: 650000,
        icon: "ri-medal-line",
        featured: false,
        mentor: "Malika Tursunova",
        syllabus: [
            "Milliy sertifikatning barcha 4 bo'limi bo'yicha chuqur tayyorgarlik",
            "Speaking savollar banki va yuqori ball mezonlari",
            "12 ta to'liq sinov imtihoni"
        ]
    },
    {
        id: 6,
        number: "06",
        title: "PYTHON PRO",
        subtitle: "Backend & Bots",
        category: "it",
        duration: "7 oy",
        schedule: "Amaliy kodlash",
        price: 850000,
        icon: "ri-terminal-box-line",
        featured: false,
        mentor: "Azizbek Karimov",
        syllabus: [
            "Python algoritmlar, ma'lumotlar bazasi va REST API",
            "Telegram botlar va avtomatlashtirish tizimlari",
            "Serverga joylashtirish va kod sifatini tekshirish"
        ]
    },
    {
        id: 7,
        number: "07",
        title: "SAT MATH",
        subtitle: "Xalqaro universitetlar",
        category: "math",
        duration: "5 oy",
        schedule: "Ingliz tilida",
        price: 780000,
        icon: "ri-functions",
        featured: false,
        mentor: "Dilshod Rahimov",
        syllabus: [
            "Digital SAT Math barcha bo'limlari va Desmos strategiyasi",
            "750+ ballga mo'ljallangan murakkab misollar",
            "Rasmiy Bluebook testlar tahlili"
        ]
    },
    {
        id: 8,
        number: "08",
        title: "ARAB TILI",
        subtitle: "Grammatika va nutq",
        category: "language",
        duration: "6 oy",
        schedule: "Haftasiga 3 kun",
        price: 540000,
        icon: "ri-book-read-line",
        featured: false,
        mentor: "Jasur Alimov",
        syllabus: [
            "O'qish, yozish va erkin gapirish ko'nikmalari",
            "Sarf va Nahv asoslari sodda misollarda",
            "Matn tahlili va CEFR darajasiga tayyorlov"
        ]
    }
];

const mentorsData = [
    {
        name: "Azizbek Karimov",
        role: "Senior Frontend & Python Mentor",
        badge: "6 yil tajriba",
        rating: "4.9",
        students: "840+ o'quvchi",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Malika Tursunova",
        role: "IELTS 8.5 & CEFR Ekspert",
        badge: "IELTS 8.5",
        rating: "5.0",
        students: "1 200+ o'quvchi",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Dilshod Rahimov",
        role: "Matematika & SAT Yo'nalishi",
        badge: "Olimpiada ustozi",
        rating: "4.9",
        students: "950+ o'quvchi",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Jasur Alimov",
        role: "General English & Speaking",
        badge: "CELTA Sertifikat",
        rating: "4.8",
        students: "1 100+ o'quvchi",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
    }
];

let reviewsData = [
    {
        name: "Sardorbek Olimov",
        course: "IELTS Intensiv",
        score: "IELTS 7.5",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
        text: "To'rt oy ichida 5.5 darajadan 7.5 ballga chiqdim. Har haftalik mock imtihonlar va writing tahlillari juda katta foyda berdi."
    },
    {
        name: "Madina Xolmatova",
        course: "IT & Coding",
        score: "Frontend Dev",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
        text: "Noldan HTML, CSS va JavaScript o'rganib, kurs oxirida 5 ta tayyor loyiha bilan birinchi buyurtmamni oldim."
    },
    {
        name: "Bekzod Rustamov",
        course: "Matematika DTM",
        score: "Grant 100%",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
        text: "Mavzular tartibli tushuntiriladi, tushunmagan misollarni mentor bilan darsdan tashqari ham ko'rib chiqish mumkin."
    },
    {
        name: "Ziyoda Abdullayeva",
        course: "CEFR Multilevel",
        score: "C1 Sertifikat",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
        text: "Speaking klublar tufayli ingliz tilida erkin gapirish qo'rquvi butunlay yo'qoldi va C1 natijani qo'lga kiritdim."
    },
    {
        name: "Javohir Tursunov",
        course: "Python Pro",
        score: "Backend Junior",
        photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=240&q=80",
        text: "Nazariyadan ko'ra real vazifalar ko'p. Har darsda kod yozib, xatolarni birga tuzatish amaliy bilim berdi."
    },
    {
        name: "Nilufar Qodirova",
        course: "SAT Math",
        score: "760 / 800",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
        text: "Qisqa muddatda ingliz tilidagi matematika atamalari va tezkor yechish usullarini to'liq o'zlashtirdim."
    }
];

const pricingPlans = [
    {
        id: "standart",
        name: "STANDART",
        subtitle: "Guruhda tizimli ta'lim",
        monthly: 550000,
        featured: false,
        features: [
            "Haftasiga 3 kun asosiy darslar",
            "O'quv qo'llanmalar va materiallar",
            "Haftalik test va progress nazorati",
            "Bepul Speaking va Coding klublar"
        ]
    },
    {
        id: "intensiv",
        name: "INTENSIV PRO",
        subtitle: "Tezkor va kafolatli natija",
        monthly: 890000,
        featured: true,
        features: [
            "Haftasiga 5 kun intensiv darslar",
            "Shaxsiy mentor va uy vazifa tahlili",
            "Har hafta rasmiy formatdagi Mock test",
            "Portfolio va universitet maslahati"
        ]
    },
    {
        id: "individual",
        name: "INDIVIDUAL 1-ON-1",
        subtitle: "Faqat sizga mos jadval",
        monthly: 1450000,
        featured: false,
        features: [
            "Ustoz bilan yakkama-yakka mashg'ulot",
            "Moslashuvchan dars jadvali",
            "Shaxsiy o'quv dasturi va tezlik",
            "24/7 ustoz bilan onlayn aloqa"
        ]
    }
];

let activeCategory = "all";
let searchQuery = "";
let activeBilling = "monthly";
let reviewOffset = 0;
let countersAnimated = false;
let flipPageElements = [];
let flipPageSides = [];
let savedCourseIds = loadFromStorage("nova_saved_courses", []);
let savedApplications = loadFromStorage("nova_applications", []);

function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) {
            return fallback;
        }
        return JSON.parse(raw);
    } catch (error) {
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.log("Saqlashda xatolik:", error.message);
    }
}

const formatPrice = (amount) => {
    const str = String(Math.round(amount));
    let formatted = "";
    let count = 0;
    for (let i = str.length - 1; i >= 0; i--) {
        formatted = str[i] + formatted;
        count++;
        if (count % 3 === 0 && i !== 0) {
            formatted = " " + formatted;
        }
    }
    return `${formatted} so'm`;
};

const delay = (ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
});

const calculateBundleTotal = (...prices) => {
    return prices.reduce((sum, current) => sum + current, 0);
};

const showToast = (message, iconClass = "ri-checkbox-circle-fill") => {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="${iconClass}"></i><span>${message}</span>`;
    container.appendChild(toast);

    delay(3200).then(() => {
        toast.remove();
    });
};

async function runPreloader() {
    const preloader = document.getElementById("preloader");
    const percentEl = document.getElementById("loaderPercent");
    const barEl = document.getElementById("loaderBar");
    const statusEl = document.querySelector("#loaderStatus span");

    document.body.classList.add("loading-lock");

    let progress = 0;
    while (progress < 100) {
        progress += progress < 70 ? 7 : 5;
        if (progress > 100) {
            progress = 100;
        }
        percentEl.textContent = progress;
        barEl.style.width = `${progress}%`;

        if (progress < 40) {
            statusEl.textContent = "Platforma yuklanmoqda...";
        } else if (progress < 85) {
            statusEl.textContent = "Kurslar va natijalar tayyorlanmoqda...";
        } else {
            statusEl.textContent = "NOVA EDUCATION tayyor!";
        }
        await delay(40);
    }

    await delay(220);
    preloader.classList.add("is-hidden");
    document.body.classList.remove("loading-lock");
    document.body.classList.add("is-ready");
    handleScrollEffects();
}

function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("nova_theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.innerHTML = `<i class="ri-sun-line"></i>`;
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        localStorage.setItem("nova_theme", isDark ? "dark" : "light");
        themeToggle.innerHTML = isDark
            ? `<i class="ri-sun-line"></i>`
            : `<i class="ri-moon-line"></i>`;
        showToast(isDark ? "Tungi rejim yoqildi" : "Kunduzgi rejim yoqildi", "ri-contrast-2-line");
    });
}

function initBookPages() {
    const pages = document.querySelectorAll(".flip-page");
    flipPageElements = [];
    flipPageSides = [];

    for (let i = 1; i <= pages.length; i++) {
        const page = document.querySelector(`.flip-page[data-page="${i}"]`);
        if (page) {
            flipPageElements.push(page);
            flipPageSides.push("right");
        }
    }
}

function updateBookPages(progress) {
    const totalPages = flipPageElements.length;
    if (totalPages === 0) {
        return;
    }

    const leftGroup = document.getElementById("flippedLeftGroup");
    const rightGroup = document.getElementById("unflippedRightGroup");
    const indicator = document.getElementById("bookPageIndicator");
    const segment = 1 / totalPages;
    let sideChanged = false;
    let flippedCount = 0;

    for (let i = 0; i < totalPages; i++) {
        let localT = (progress - i * segment) / segment;
        if (localT < 0) {
            localT = 0;
        }
        if (localT > 1) {
            localT = 1;
        }

        const eased = localT * localT * (3 - 2 * localT);
        const angle = eased * Math.PI;
        let scaleX = Math.cos(angle);
        if (Math.abs(scaleX) < 0.02) {
            scaleX = scaleX >= 0 ? 0.02 : -0.02;
        }

        const liftY = -Math.sin(angle) * 26;
        const skewY = -Math.sin(angle) * 10;
        const brightness = 1 - Math.sin(angle) * 0.09;
        const pageEl = flipPageElements[i];

        pageEl.setAttribute(
            "transform",
            `translate(452, ${(320 + liftY).toFixed(2)}) scale(${scaleX.toFixed(4)}, 1) skewY(${skewY.toFixed(2)}) translate(-452, -320)`
        );
        pageEl.style.filter = `brightness(${brightness.toFixed(3)})`;

        const nextSide = eased >= 0.5 ? "left" : "right";
        if (nextSide === "left") {
            flippedCount++;
        }
        if (nextSide !== flipPageSides[i]) {
            flipPageSides[i] = nextSide;
            sideChanged = true;
        }
    }

    if (sideChanged && leftGroup && rightGroup) {
        for (let i = 0; i < totalPages; i++) {
            if (flipPageSides[i] === "left") {
                leftGroup.appendChild(flipPageElements[i]);
            }
        }
        for (let i = totalPages - 1; i >= 0; i--) {
            if (flipPageSides[i] === "right") {
                rightGroup.appendChild(flipPageElements[i]);
            }
        }
    }

    if (indicator) {
        indicator.textContent = `Varaq ${flippedCount} / ${totalPages}`;
    }
}

function updateHeroStage(progress) {
    const heroSvgWrap = document.getElementById("heroSvgWrap");
    const heroHeadline = document.getElementById("heroHeadline");
    const heroLeft = document.querySelector(".hero-left");
    const heroStatBox = document.querySelector(".hero-stat-box");

    const zoomEnd = 0.28;
    let zoomT = progress / zoomEnd;
    if (zoomT < 0) {
        zoomT = 0;
    }
    if (zoomT > 1) {
        zoomT = 1;
    }

    const zoomEased = zoomT * zoomT * (3 - 2 * zoomT);
    const bookScale = 1 + zoomEased * 0.28;
    const bookLiftY = -zoomEased * 34;

    if (heroSvgWrap) {
        heroSvgWrap.style.transform = `translateY(${bookLiftY.toFixed(2)}px) scale(${bookScale.toFixed(4)})`;
    }

    if (heroHeadline) {
        heroHeadline.style.opacity = (1 - zoomEased * 0.85).toFixed(3);
        heroHeadline.style.transform = `translateY(${(-zoomEased * 26).toFixed(2)}px) scale(${(1 - zoomEased * 0.06).toFixed(4)})`;
    }

    if (heroLeft) {
        heroLeft.style.opacity = (1 - zoomEased * 0.8).toFixed(3);
        heroLeft.style.transform = `translateX(${(-zoomEased * 24).toFixed(2)}px)`;
    }

    if (heroStatBox) {
        heroStatBox.style.opacity = (1 - zoomEased * 0.8).toFixed(3);
        heroStatBox.style.transform = `translateX(${(zoomEased * 24).toFixed(2)}px)`;
    }

    let pageProgress = (progress - zoomEnd) / (1 - zoomEnd);
    if (pageProgress < 0) {
        pageProgress = 0;
    }
    if (pageProgress > 1) {
        pageProgress = 1;
    }

    updateBookPages(pageProgress);
}

function renderCourses() {
    const grid = document.getElementById("coursesGrid");
    const emptyState = document.getElementById("coursesEmpty");
    const cleanQuery = searchQuery.trim().toLowerCase();

    const filtered = coursesData.filter((course) => {
        const matchesCategory = activeCategory === "all" || course.category === activeCategory;
        const searchable = `${course.title} ${course.subtitle} ${course.mentor}`.toLowerCase();
        const matchesSearch = cleanQuery === "" || searchable.includes(cleanQuery);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    grid.innerHTML = filtered.map((course) => {
        const { id, number, title, subtitle, duration, schedule, price, icon, featured } = course;
        const isSaved = savedCourseIds.includes(id);
        return `
            <article class="course-card ${featured ? "featured" : ""}">
                <div>
                    <div class="course-top">
                        <span class="course-num">${number}</span>
                        <button class="bookmark-btn ${isSaved ? "saved" : ""}" type="button" data-save-id="${id}" aria-label="Saqlash">
                            <i class="${isSaved ? "ri-bookmark-fill" : "ri-bookmark-line"}"></i>
                        </button>
                    </div>
                    <div class="course-icon-line"><i class="${icon}"></i></div>
                    <h3 class="course-title">${title}</h3>
                    <p class="course-subtitle">${subtitle}</p>
                    <div class="course-meta">
                        <span><i class="ri-time-line"></i> ${duration}</span>
                        <span>·</span>
                        <span><i class="ri-calendar-check-line"></i> ${schedule}</span>
                    </div>
                </div>
                <div class="course-actions">
                    <span class="course-price">${formatPrice(price)}</span>
                    <button class="detail-btn" type="button" data-detail-id="${id}">
                        <span>Batafsil</span>
                        <i class="ri-arrow-right-line"></i>
                    </button>
                </div>
            </article>
        `;
    }).join("");

    bindCourseCardEvents();
}

function bindCourseCardEvents() {
    document.querySelectorAll("[data-save-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-save-id"));
            toggleSavedCourse(id);
        });
    });

    document.querySelectorAll("[data-detail-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-detail-id"));
            openCourseModal(id);
        });
    });
}

function toggleSavedCourse(id) {
    if (savedCourseIds.includes(id)) {
        savedCourseIds = savedCourseIds.filter((item) => item !== id);
        showToast("Kurs saqlanganlardan olib tashlandi", "ri-bookmark-line");
    } else {
        savedCourseIds = [...savedCourseIds, id];
        showToast("Kurs saqlanganlarga qo'shildi", "ri-bookmark-fill");
    }
    saveToStorage("nova_saved_courses", savedCourseIds);
    updateSavedBadge();
    renderCourses();
}

function updateSavedBadge() {
    document.getElementById("savedCount").textContent = savedCourseIds.length;
}

function openCourseModal(id) {
    const course = coursesData.find((item) => item.id === id);
    if (!course) {
        return;
    }

    const { title, subtitle, duration, schedule, price, mentor, icon, syllabus } = course;
    const modal = document.getElementById("courseModal");
    const body = document.getElementById("modalBody");

    const syllabusItems = syllabus
        .map((point) => `<li><i class="ri-checkbox-circle-line"></i><span>${point}</span></li>`)
        .join("");

    body.innerHTML = `
        <span class="section-tag"><i class="${icon}"></i> KURS TAFSILOTLARI</span>
        <h3 class="course-title">${title}</h3>
        <p class="course-subtitle">${subtitle}</p>
        <div class="course-meta">
            <span><i class="ri-user-star-line"></i> Ustoz: ${mentor}</span>
            <span>·</span>
            <span><i class="ri-time-line"></i> ${duration}</span>
            <span>·</span>
            <span><i class="ri-calendar-line"></i> ${schedule}</span>
        </div>
        <ul class="modal-syllabus">${syllabusItems}</ul>
        <div class="saved-footer">
            <div>
                <span class="saved-total-label">Oylik to'lov:</span>
                <strong>${formatPrice(price)}</strong>
            </div>
            <button id="modalEnrollBtn" class="btn btn-primary" type="button">
                <span>Yozilish</span>
                <i class="ri-arrow-right-line"></i>
            </button>
        </div>
    `;

    modal.classList.remove("hidden");

    document.getElementById("modalEnrollBtn").addEventListener("click", () => {
        modal.classList.add("hidden");
        document.getElementById("studentCourse").value = title;
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
        showToast(`${title} yo'nalishi tanlandi`, "ri-check-line");
    });
}

function renderSavedModal() {
    const listEl = document.getElementById("savedList");
    const totalEl = document.getElementById("savedTotalPrice");
    const selected = coursesData.filter((course) => savedCourseIds.includes(course.id));

    if (selected.length === 0) {
        listEl.innerHTML = `<div class="empty-state"><i class="ri-bookmark-3-line"></i><p>Hozircha saqlangan kurslar yo'q.</p></div>`;
        totalEl.textContent = "0 so'm";
        return;
    }

    const prices = selected.map((course) => course.price);
    const total = calculateBundleTotal(...prices);

    listEl.innerHTML = selected.map(({ id, title, subtitle, price }) => `
        <div class="saved-row">
            <div>
                <strong>${title}</strong>
                <div class="course-meta">${subtitle} · ${formatPrice(price)}</div>
            </div>
            <button class="icon-btn" type="button" data-remove-saved="${id}" aria-label="O'chirish">
                <i class="ri-close-line"></i>
            </button>
        </div>
    `).join("");

    totalEl.textContent = formatPrice(total);

    document.querySelectorAll("[data-remove-saved]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-remove-saved"));
            toggleSavedCourse(id);
            renderSavedModal();
        });
    });
}

function renderMentors() {
    const grid = document.getElementById("mentorsGrid");
    grid.innerHTML = mentorsData.map(({ name, role, badge, rating, students, photo }) => `
        <article class="mentor-card">
            <div class="mentor-photo-wrap">
                <img src="${photo}" alt="${name}" loading="lazy">
                <span class="mentor-badge">
                    <i class="ri-verified-badge-fill"></i>
                    ${badge}
                </span>
            </div>
            <div class="mentor-body">
                <h3 class="mentor-name">${name}</h3>
                <p class="mentor-role">${role}</p>
                <div class="mentor-stats">
                    <span><i class="ri-star-fill"></i> ${rating}</span>
                    <span><i class="ri-group-line"></i> ${students}</span>
                </div>
            </div>
        </article>
    `).join("");
}

function updateMethodology(stepNumber) {
    let badge = "";
    let title = "";
    let desc = "";
    let points = [];
    let width = "25%";

    switch (stepNumber) {
        case 1:
            badge = "BOSQICH 01";
            title = "Boshlang'ich darajani aniq baholash";
            desc = "O'qishni boshlashdan avval yozma va og'zaki test orqali kuchli va rivojlantirish kerak bo'lgan jihatlaringiz aniqlanadi.";
            points = [
                "Bepul diagnostika testi va suhbat",
                "Darajangizga mos kichik guruh tanlash",
                "Shaxsiy 6 oylik maqsad xaritasi"
            ];
            width = "25%";
            break;
        case 2:
            badge = "BOSQICH 02";
            title = "70% amaliyotga asoslangan jonli darslar";
            desc = "Quruq nazariya o'rniga har bir mavzu real misollar, jonli muloqot va amaliy topshiriqlar bilan mustahkamlanadi.";
            points = [
                "Interaktiv guruh mashg'ulotlari",
                "Har darsdan keyin tekshiriladigan vazifalar",
                "Qo'shimcha akademik yordam darslari"
            ];
            width = "50%";
            break;
        case 3:
            badge = "BOSQICH 03";
            title = "Haftalik Mock va progress tahlili";
            desc = "Har hafta yakunida o'zlashtirish ko'rsatkichlari o'lchanadi va har bir xato mentor bilan alohida ishlanadi.";
            points = [
                "Rasmiy imtihon muhitida sinov testlari",
                "Shaxsiy o'sish statistikasi hisoboti",
                "Ota-onalar va talaba uchun ochiq natijalar"
            ];
            width = "75%";
            break;
        case 4:
            badge = "BOSQICH 04";
            title = "Sertifikat, portfolio va keyingi qadam";
            desc = "Kurs yakunida o'quvchilar xalqaro imtihonlarga to'liq tayyor bo'ladi yoki tayyor IT loyihalari bilan ish topishga o'tadi.";
            points = [
                "Rasmiy bitiruv sertifikati va tavsiyanoma",
                "IELTS, CEFR va OTM hujjatlarida ko'mak",
                "IT bitiruvchilari uchun suhbatga tayyorlov"
            ];
            width = "100%";
            break;
        default:
            badge = "BOSQICH 01";
            title = "Tizimli ta'lim";
            desc = "Aniq reja asosida o'qish.";
            points = ["Sifatli nazorat"];
            width = "25%";
    }

    document.getElementById("methodDetailBadge").textContent = badge;
    document.getElementById("methodDetailTitle").textContent = title;
    document.getElementById("methodDetailDesc").textContent = desc;
    document.getElementById("methodProgressFill").style.width = width;
    document.getElementById("methodDetailList").innerHTML = points
        .map((item) => `<li><i class="ri-check-double-line"></i><span>${item}</span></li>`)
        .join("");

    document.querySelectorAll(".method-step").forEach((btn) => {
        const currentStep = Number(btn.getAttribute("data-step"));
        btn.classList.toggle("active", currentStep === stepNumber);
    });
}

function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    const visible = [];

    for (let i = 0; i < 3; i++) {
        const index = (reviewOffset + i) % reviewsData.length;
        visible.push(reviewsData[index]);
    }

    grid.innerHTML = visible.map(({ name, course, score, photo, text }) => `
        <article class="review-card">
            <div>
                <div class="review-stars">
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                </div>
                <p class="review-text">"${text}"</p>
            </div>
            <div class="review-author">
                <div class="review-meta">
                    <img class="review-avatar-img" src="${photo}" alt="${name}" loading="lazy">
                    <div>
                        <strong>${name}</strong>
                        <span>${course}</span>
                    </div>
                </div>
                <span class="review-score">${score}</span>
            </div>
        </article>
    `).join("");
}

async function fetchCommunityReviews() {
    const statusEl = document.getElementById("reviewStatus");
    const btn = document.getElementById("loadApiReviewsBtn");

    statusEl.classList.remove("hidden");
    statusEl.textContent = "Serverdan qo'shimcha o'quvchi fikrlari yuklanmoqda...";
    btn.disabled = true;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
        if (!response.ok) {
            throw new Error("Server javob bermadi");
        }
        const apiComments = await response.json();
        const extraNames = ["Muhammadali Saidov", "Sevara Ismoilova", "Dostonbek Hakimov"];
        const extraCourses = ["English Speaking", "IT & Coding", "IELTS 7.5+"];
        const extraScores = ["B2 Daraja", "3 ta loyiha", "IELTS 7.5"];
        const extraPhotos = [
            "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=240&q=80",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&q=80",
            "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=240&q=80"
        ];

        const mapped = apiComments.map((item, idx) => ({
            name: extraNames[idx] || item.email.split("@")[0],
            course: extraCourses[idx] || "NOVA Kursi",
            score: extraScores[idx] || "A'lo natija",
            photo: extraPhotos[idx] || extraPhotos[0],
            text: `NOVA EDUCATION jamoasiga rahmat! Amaliy topshiriqlar va mentor nazorati tufayli qisqa vaqtda natijaga erishdim (#${item.id}).`
        }));

        reviewsData = [...mapped, ...reviewsData];
        reviewOffset = 0;
        renderReviews();
        statusEl.textContent = "3 ta yangi o'quvchi fikri muvaffaqiyatli yuklandi.";
        showToast("Yangi fikrlar yuklandi", "ri-chat-check-line");
    } catch (error) {
        statusEl.textContent = `Tarmoq xatoligi: ${error.message}. Mahalliy fikrlar ko'rsatilmoqda.`;
        showToast("Internet aloqasini tekshiring", "ri-wifi-off-line");
    } finally {
        btn.disabled = false;
    }
}

function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    const noteEl = document.getElementById("pricingSavingsNote");

    let multiplier = 1;
    let periodLabel = "oyiga to'lov";
    let noteText = "O'zingizga qulay o'qish formatini tanlang. Birinchi sinov darsi barcha tariflarda bepul.";

    switch (activeBilling) {
        case "quarterly":
            multiplier = 0.85;
            periodLabel = "oyiga (3 oylik to'lovda -15%)";
            noteText = "3 oylik paketda har oy uchun 15% chegirma amal qiladi.";
            break;
        case "full":
            multiplier = 0.75;
            periodLabel = "oyiga (to'liq kursda -25%)";
            noteText = "To'liq kurs to'lovida maksimal 25% chegirma va bepul mock testlar taqdim etiladi.";
            break;
        default:
            multiplier = 1;
    }

    noteEl.textContent = noteText;

    grid.innerHTML = pricingPlans.map(({ name, subtitle, monthly, featured, features }) => {
        const finalPrice = monthly * multiplier;
        const listMarkup = features
            .map((feat) => `<li><i class="ri-checkbox-circle-fill"></i><span>${feat}</span></li>`)
            .join("");

        return `
            <article class="pricing-card ${featured ? "featured" : ""}">
                <div>
                    <h3 class="pricing-name">${name}</h3>
                    <p class="pricing-subtitle">${subtitle}</p>
                    <div class="pricing-amount">${formatPrice(finalPrice)}</div>
                    <span class="pricing-period">${periodLabel}</span>
                </div>
                <ul class="pricing-features">${listMarkup}</ul>
                <button class="btn btn-primary btn-full" type="button" data-plan-select="${name}">
                    <span>Tarifni tanlash</span>
                    <i class="ri-arrow-right-line"></i>
                </button>
            </article>
        `;
    }).join("");

    document.querySelectorAll("[data-plan-select]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const planName = btn.getAttribute("data-plan-select");
            document.getElementById("studentGoal").value = `Tanlangan tarif: ${planName} (${activeBilling})`;
            document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
            showToast(`${planName} tarifi tanlandi`, "ri-price-tag-3-fill");
        });
    });
}

function renderRecentApplications() {
    const box = document.getElementById("recentAppsBox");
    const list = document.getElementById("recentAppsList");

    if (savedApplications.length === 0) {
        box.classList.add("hidden");
        return;
    }

    box.classList.remove("hidden");
    list.innerHTML = savedApplications.slice(0, 3).map(({ name, course, phone }) => `
        <li>
            <span><strong>${name}</strong> — ${course}</span>
            <span>${phone}</span>
        </li>
    `).join("");
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const ageValue = document.getElementById("studentAge").value.trim();
    const course = document.getElementById("studentCourse").value;
    const goal = document.getElementById("studentGoal").value.trim();
    const msgEl = document.getElementById("formMessage");
    const submitBtn = document.getElementById("submitBtn");

    msgEl.className = "form-message";
    msgEl.textContent = "";

    try {
        if (name.length < 3) {
            throw new Error("Iltimos, to'liq ismingizni kiriting (kamida 3 ta harf).");
        }

        const cleanPhone = phone.replaceAll(" ", "").replaceAll("-", "");
        if (cleanPhone.length < 9) {
            throw new Error("Telefon raqamingizni to'g'ri kiriting (masalan: +998 90 123 45 67).");
        }

        const age = Number(ageValue);
        if (ageValue === "" || age < 8 || age > 65) {
            throw new Error("Yosh 8 dan 65 gacha bo'lishi kerak.");
        }

        if (course === "") {
            throw new Error("Iltimos, o'qimoqchi bo'lgan yo'nalishingizni tanlang.");
        }

        submitBtn.disabled = true;
        msgEl.textContent = "Arizangiz yuborilmoqda...";

        const payload = { name, phone, age, course, goal };

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error("Serverda vaqtinchalik xatolik");
            }
            await response.json();
        } catch (networkError) {
            console.log("Offline saqlash rejimi:", networkError.message);
        }

        savedApplications = [payload, ...savedApplications];
        saveToStorage("nova_applications", savedApplications);
        renderRecentApplications();

        msgEl.classList.add("success");
        msgEl.textContent = `Rahmat, ${name}! ${course} yo'nalishida bepul sinov darsiga ro'yxatdan o'tdingiz.`;
        showToast("Arizangiz muvaffaqiyatli qabul qilindi!", "ri-checkbox-circle-fill");
        document.getElementById("trialForm").reset();
    } catch (error) {
        msgEl.classList.add("error");
        msgEl.textContent = error.message;
        showToast(error.message, "ri-error-warning-line");
    } finally {
        submitBtn.disabled = false;
    }
}

async function animateStatCounters() {
    if (countersAnimated) {
        return;
    }
    countersAnimated = true;

    const counters = document.querySelectorAll(".stat-number");
    const steps = 32;

    for (let step = 1; step <= steps; step++) {
        counters.forEach((el) => {
            const target = Number(el.getAttribute("data-target"));
            const isDecimal = el.getAttribute("data-decimal") === "true";
            const current = (target / steps) * step;

            if (isDecimal) {
                el.textContent = current.toFixed(1);
            } else if (target >= 1000) {
                const rounded = Math.round(current);
                const remainder = rounded % 1000;
                const padded = remainder < 10
                    ? `00${remainder}`
                    : remainder < 100
                        ? `0${remainder}`
                        : String(remainder);
                el.textContent = rounded >= 1000
                    ? `${Math.floor(rounded / 1000)} ${padded}`
                    : String(rounded);
            } else {
                el.textContent = Math.round(current);
            }
        });
        await delay(28);
    }
}

function handleScrollEffects() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    document.getElementById("scrollProgress").style.width = `${progress}%`;
    document.getElementById("navbar").classList.toggle("scrolled", scrollY > 24);
    document.getElementById("backToTop").classList.toggle("visible", scrollY > 450);

    const heroZone = document.getElementById("home");
    if (heroZone) {
        const zoneTravel = heroZone.offsetHeight - window.innerHeight;
        let heroProgress = 0;
        if (zoneTravel > 0) {
            heroProgress = scrollY / zoneTravel;
            if (heroProgress < 0) {
                heroProgress = 0;
            }
            if (heroProgress > 1) {
                heroProgress = 1;
            }
        }
        updateHeroStage(heroProgress);
    }

    document.querySelectorAll(".reveal").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.88) {
            el.classList.add("is-visible");
        }
    });

    const resultsSection = document.getElementById("results");
    if (resultsSection && resultsSection.getBoundingClientRect().top < window.innerHeight * 0.78) {
        animateStatCounters();
    }

    const sections = document.querySelectorAll("main section[id]");
    let currentSectionId = "home";
    sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) {
            currentSectionId = sec.getAttribute("id");
        }
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentSectionId}`);
    });
}

function bindEvents() {
    window.addEventListener("scroll", handleScrollEffects);
    window.addEventListener("resize", handleScrollEffects);

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
        });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderCourses();
        });
    });

    document.getElementById("courseSearch").addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderCourses();
    });

    document.getElementById("showAllCoursesBtn").addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        document.getElementById("courseSearch").value = "";
        document.querySelectorAll(".filter-btn").forEach((item) => {
            item.classList.toggle("active", item.getAttribute("data-category") === "all");
        });
        renderCourses();
    });

    document.querySelectorAll(".method-step").forEach((btn) => {
        btn.addEventListener("click", () => {
            const step = Number(btn.getAttribute("data-step"));
            updateMethodology(step);
        });
    });

    document.getElementById("prevReviewBtn").addEventListener("click", () => {
        reviewOffset = (reviewOffset - 1 + reviewsData.length) % reviewsData.length;
        renderReviews();
    });

    document.getElementById("nextReviewBtn").addEventListener("click", () => {
        reviewOffset = (reviewOffset + 1) % reviewsData.length;
        renderReviews();
    });

    document.getElementById("loadApiReviewsBtn").addEventListener("click", fetchCommunityReviews);

    document.querySelectorAll(".billing-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".billing-btn").forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");
            activeBilling = btn.getAttribute("data-plan");
            renderPricing();
        });
    });

    document.getElementById("trialForm").addEventListener("submit", handleFormSubmit);

    document.getElementById("clearAppsBtn").addEventListener("click", () => {
        savedApplications = [];
        localStorage.removeItem("nova_applications");
        renderRecentApplications();
        showToast("Ariza tarixi tozalandi", "ri-delete-bin-line");
    });

    const courseModal = document.getElementById("courseModal");
    const savedModal = document.getElementById("savedModal");

    document.getElementById("closeCourseModal").addEventListener("click", () => {
        courseModal.classList.add("hidden");
    });

    document.getElementById("savedBtn").addEventListener("click", () => {
        renderSavedModal();
        savedModal.classList.remove("hidden");
    });

    document.getElementById("closeSavedModal").addEventListener("click", () => {
        savedModal.classList.add("hidden");
    });

    document.getElementById("clearSavedBtn").addEventListener("click", () => {
        savedCourseIds = [];
        localStorage.removeItem("nova_saved_courses");
        updateSavedBadge();
        renderCourses();
        renderSavedModal();
        showToast("Saqlangan kurslar tozalandi", "ri-delete-bin-line");
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
        backdrop.addEventListener("click", () => {
            courseModal.classList.add("hidden");
            savedModal.classList.add("hidden");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            courseModal.classList.add("hidden");
            savedModal.classList.add("hidden");
            navMenu.classList.remove("open");
        }
    });

    document.getElementById("backToTop").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initBookPages();
    updateSavedBadge();
    renderCourses();
    renderMentors();
    updateMethodology(1);
    renderReviews();
    renderPricing();
    renderRecentApplications();
    bindEvents();
    runPreloader();
});