/* ===============================================
   KPMPNGN — Full App Logic (FINAL FIXED VERSION)
   =============================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     1. NAVIGATION
     ========================================================= */
  const pages = document.querySelectorAll(".page");
  const navBtns = document.querySelectorAll(".nav-btn");
  const homeCards = document.querySelectorAll(".home-card");

  function showPage(page) {
    pages.forEach(p => p.classList.remove("active"));
    const el = document.getElementById(page);
    if (el) el.classList.add("active");

    navBtns.forEach(btn => btn.classList.remove("active"));
    const btn = document.querySelector(`.nav-btn[data-page="${page}"]`);
    if (btn) btn.classList.add("active");

    const screen = document.querySelector('.screen');
    screen.scrollTop = 0;
  }

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => showPage(btn.dataset.page));
  });

  homeCards.forEach(card => {
    card.addEventListener("click", () => showPage(card.dataset.page));
  });

  /* =========================================================
     2. LOGIN / REGISTER / FORGOT PASSWORD
     ========================================================= */
  
  function switchForm(type) {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("forgotForm").style.display = "none";

    document.getElementById(type + "Form").style.display = "block";
  }

  const overlay = document.getElementById('loginOverlay');
  const phoneShell = document.querySelector('.phone-shell');
  sessionStorage.clear();

  overlay.style.display = "flex";
  

  // REGISTRATION
  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById('regUser').value.trim();
    const pass = document.getElementById('regPass').value.trim();

    if (user === "" || pass === "") return alert("Please fill in all fields.");

    if (localStorage.getItem('user_' + user)) {
      return alert("Username already taken!");
    }

    localStorage.setItem('user_' + user, pass);
    alert("Registration successful! Please log in.");
    switchForm("login");
  });

  // LOGIN
  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    const storedPass = localStorage.getItem('user_' + user);

    if (storedPass === pass) {
      overlay.style.display = "none";
    } else {
      alert("Invalid username or password.");
    }
  });

  // FORGOT PASSWORD
  document.getElementById("forgotForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById('forgotUser').value.trim();
    const storedPass = localStorage.getItem('user_' + user);
    if (storedPass) alert("Your password is: " + storedPass);
    else alert("Username not found.");
    switchForm("login");
  });

  /* =========================================================
     3. MODAL (DETAILS)
     ========================================================= */
  const detailModal = document.getElementById("detailModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMap = document.getElementById("modalMap");

  document.getElementById("closeModal").addEventListener("click", () => {
    detailModal.classList.remove("open");
  });

  detailModal.addEventListener("click", e => {
    if (e.target === detailModal) detailModal.classList.remove("open");
  });

  function openDetail(item) {
    modalTitle.textContent = item.name;
    modalImg.src = item.image || "";
    modalMap.src = item.mapEmbed || "";

    let desc = item.description || "";
    if (item.address) desc += `<br><br><strong>📍 Address:</strong> ${item.address}`;
    if (item.hours)   desc += `<br><strong>⏰ Hours:</strong> ${item.hours}`;
    if (item.phone)   desc += `<br><strong>📞 Phone:</strong> ${item.phone}`;
    if (item.email)   desc += `<br><strong>📧 Email:</strong> ${item.email}`;

    modalDesc.innerHTML = desc;
    detailModal.classList.add("open");
  }

  /* =========================================================
     4. DATA IMPORTS (UNCHANGED FOR YOUR APP)
     ========================================================= */

  /* You keep ALL your municipalities, food, lodging, attractions,
     and routes arrays here exactly as they are. */

  /* =========================================================
     5. RENDER FUNCTIONS
     ========================================================= */

  function renderList(container, list) {
    container.innerHTML = "";
    list.forEach(item => {
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = `
        <div class="thumb" style="background-image:url('${item.image}')"></div>
        <div class="meta">
          <h3>${item.name}</h3>
          <p>${item.city || item.address || ""}</p>
        </div>
      `;
      el.addEventListener("click", () => openDetail(item));
      container.appendChild(el);
    });
  }

  /* =========================================================
     6. ***** FIXED NEWS SECTION (BIG CARDS) *****
     ========================================================= */

  const newsList = document.getElementById("news-list");

  const newsData = [
    {
      title: "Masantol villages under water",
      desc: "Flooding due to high tide affects 39 villages.",
      img: "https://media.philstar.com/photos/2024/07/21/flood_2024-07-21_11-12-59.jpg"
    },
    {
      title: "Mayor suspended for 90 days",
      desc: "San Simon Mayor suspended over charges.",
      img: "https://newsinfo.inquirer.net/files/2024/08/sansimonmayor.jpg"
    },
    {
      title: "No casualties in Pampanga",
      desc: "Zero casualties reported after typhoon.",
      img: "https://mb.com.ph/wp-content/uploads/2024/07/pampanga-update.jpg"
    },
    {
      title: "Classes suspended",
      desc: "Governor suspends classes due to storm.",
      img: "https://images.gmanews.tv/webpics/2023/09/stormnews.jpg"
    },
    {
      title: "Teen dies after group clash",
      desc: "Tragic incident in Floridablanca.",
      img: "https://globalnation.inquirer.net/files/2023/12/floridablanca_incident.jpg"
    },
    {
      title: "New Tech City in Pampanga",
      desc: "Converge to build ₱100B technology hub.",
      img: "https://business.inquirer.net/files/2024/06/converge-hub.jpg"
    },
    {
      title: "Rockwell launches The Aurelio",
      desc: "New luxury condo in Nepo Center.",
      img: "https://propertyreport.ph/wp-content/uploads/2024/05/rockwell-aurelio.jpg"
    }
  ];

  function loadNews() {
    newsList.innerHTML = "";
    newsData.forEach(n => {
      newsList.innerHTML += `
        <div class="big-news-card">
          <div class="big-news-thumb" style="background-image:url('${n.img}')"></div>
          <div class="big-news-body">
            <h3 class="big-news-title">${n.title}</h3>
            <p class="big-news-desc">${n.desc}</p>
          </div>
        </div>
      `;
    });
  }

  /* =========================================================
     7. FUN FACT SYSTEM
     ========================================================= */

  const funFacts = [
    "For two years, Pampanga was once the capital of the Philippines (1762–1764).",
    "Sisig originated in Angeles City.",
    "Mt. Pinatubo cooled global temperatures after its eruption.",
    "San Fernando is the Christmas Capital of the Philippines.",
    "Pampanga is the first province created by the Spaniards (1571)."
  ];

  function showRandomFunFact() {
    const rand = Math.floor(Math.random() * funFacts.length);
    document.getElementById("funFactText").textContent = funFacts[rand];
  }

  /* =========================================================
     8. INITIALIZATION
     ========================================================= */

  loadNews();
  showRandomFunFact();

  // Call your existing loaders:
  // loadMunicipalities();
  // loadAttractions();
  // loadFoods();
  // loadLodging();
  // loadRoutes();

  showPage("home");
});


 // =======================================================
    //  AUTHENTICATION LOGIC
    // =======================================================
    
    function switchForm(type) {
      const loginForm = document.getElementById('loginForm');
      const regForm   = document.getElementById('registerForm');
      const forgotForm= document.getElementById('forgotForm');

      loginForm.style.display = 'none';
      regForm.style.display   = 'none';
      forgotForm.style.display= 'none';

      if(type === 'login') loginForm.style.display = 'block';
      if(type === 'register') regForm.style.display = 'block';
      if(type === 'forgot') forgotForm.style.display = 'block';
    }

    document.addEventListener("DOMContentLoaded", () => {
      sessionStorage.clear();
      
      const overlay = document.getElementById('loginOverlay');
      const phoneShell = document.querySelector('.phone-shell');

      if(overlay) overlay.style.display = 'flex';
    

      // --- REGISTER ---
      const regForm = document.getElementById('registerForm');
      regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('regUser').value.trim();
        const pass = document.getElementById('regPass').value.trim();

        if(user === "" || pass === "") {
          alert("Please fill in all fields.");
          return;
        }
        if(localStorage.getItem('user_' + user)) {
          alert("Username already taken!");
          return;
        }
        localStorage.setItem('user_' + user, pass);
        alert("Registration Successful! Please Log In.");
        document.getElementById('regUser').value = "";
        document.getElementById('regPass').value = "";
        switchForm('login');
      });

      // --- LOGIN ---
      const loginForm = document.getElementById('loginForm');
      loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('loginUser').value.trim();
        const pass = document.getElementById('loginPass').value.trim();
        const storedPass = localStorage.getItem('user_' + user);

        if(storedPass === pass) {
          overlay.style.display = 'none';
          
          alert("Welcome back, " + user + "!");
        } else {
          alert("Invalid Username or Password.");
        }
      });

      // --- FORGOT PASSWORD ---
      const forgotForm = document.getElementById('forgotForm');
      forgotForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('forgotUser').value.trim();
        const storedPass = localStorage.getItem('user_' + user);

        if(storedPass) {
          alert("Your password is: " + storedPass);
          switchForm('login');
        } else {
          alert("Username not found.");
        }
      });

      // MISSION MODAL
      const menuBtn = document.getElementById('menuBtn');
      const missionModal = document.getElementById('missionModal');
      const closeMission = document.getElementById('closeMission');

      menuBtn.addEventListener('click', () => missionModal.classList.add('open'));
      closeMission.addEventListener('click', () => missionModal.classList.remove('open'));
      missionModal.addEventListener('click', (e) => {
        if (e.target === missionModal) missionModal.classList.remove('open');
      });

      // FUN FACT
      const funFacts = [
        "For two years, Pampanga was once the capital of the Philippines. (1762-1764)",
        "Sisig originated in Angeles City, Pampanga.",
        "San Fernando hosts the Giant Lantern Festival every December.",
        "Mt. Pinatubo's 1991 eruption cooled global temperatures.",
        "Pampanga was the first Spanish province created in Luzon (1571).",
        "The word 'Kapampangan' comes from 'pampang' meaning riverbank.",
        "Clark was once one of the largest US Air Bases in the world."
      ];
      function showRandomFunFact() {
        const rand = Math.floor(Math.random() * funFacts.length);
        const element = document.getElementById("funFactText");
        if (element) element.textContent = funFacts[rand];
      }
      showRandomFunFact();
    });

    // =======================================================
    //  FORCE "BIG PICTURE" LAYOUT FOR NEWS
    // =======================================================
    // We use window.onload to ensure we override any other script execution
    window.onload = function() {
      
      // 1. Target the news container
      const newsContainer = document.getElementById("news-list");
      
      // 2. Verify if we have news data
      if(typeof news !== 'undefined' && newsContainer) {
        
        // 3. Clear whatever script.js put there
        newsContainer.innerHTML = "";
        
        // 4. Render the BIG CARDS (Image Top, Text Bottom)
        news.forEach(item => {
          const card = document.createElement("div");
          card.className = "big-news-card"; // Uses the new CSS class
          
          card.innerHTML = `
            <div class="big-news-thumb" style="background-image:url('${item.image}')"></div>
            <div class="big-news-body">
              <h3 class="big-news-title">${item.name}</h3>
              <p class="big-news-desc">${item.description}</p>
            </div>
          `;
          
          // Add Click Event
          card.addEventListener("click", () => {
            if(typeof openDetail === 'function') openDetail(item);
          });
          
          newsContainer.appendChild(card);
        });
        console.log("Big News Layout applied successfully.");
      }
    };