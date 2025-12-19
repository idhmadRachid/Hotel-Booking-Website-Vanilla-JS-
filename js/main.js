/* ==========================================================
   main.js (COMPLET) — Vanilla JS Hotel Booking Website
   Pages supported:
   - index.html (optional hero/banner hooks)
   - rooms.html (list + filters)
   - room-details.html (gallery + plans + extras + summary)
   - booking.html (6-step booking wizard + login/register demo)
   - contact.html (contact form)
   - gallery.html (image modal preview)
   ========================================================== */

/* =========================
   Images (Web URLs)
   ========================= */
const IMG = {
  HERO:   "https://images.unsplash.com/photo-1501117716987-c8e1ecb2100b?auto=format&fit=crop&w=2400&q=80",
  ROOM1:  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=80",
  ROOM2:  "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=2000&q=80",
  ROOM3:  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=2000&q=80",
  LOBBY:  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80",
  POOL:   "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2400&q=80",
  SPA:    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2000&q=80",
  FOOD:   "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80",
  BEACH:  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2400&q=80",
};

const EXTRA_IMAGES = {
  airport: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1600&q=80",
  spa:     "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80",
  late:    "https://images.unsplash.com/photo-1444201716572-c60ec66d0494?auto=format&fit=crop&w=1600&q=80",
  laundry: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1600&q=80",
};

/* =========================
   Rooms / Plans / Extras Data
   ========================= */
const ROOMS = [
  {
    id: 1,
    name: "Chambre Deluxe",
    type: "Deluxe",
    desc: "Élégance et confort avec une atmosphère lumineuse et des détails premium.",
    price: 120,
    capacityAdults: 2,
    capacityChildren: 1,
    images: [IMG.ROOM1, IMG.ROOM2, IMG.LOBBY],
    amenities: ["Wi-Fi", "Climatisation", "TV", "Room service", "Coffre-fort"]
  },
  {
    id: 2,
    name: "Chambre Standard",
    type: "Standard",
    desc: "Un choix parfait pour un séjour agréable avec tout le nécessaire.",
    price: 80,
    capacityAdults: 2,
    capacityChildren: 2,
    images: [IMG.ROOM2, IMG.ROOM3, IMG.LOBBY],
    amenities: ["Wi-Fi", "Climatisation", "TV", "Service de ménage"]
  },
  {
    id: 3,
    name: "Suite Supérieure",
    type: "Suite",
    desc: "Plus d’espace, plus de sérénité — idéale pour couples et familles.",
    price: 200,
    capacityAdults: 4,
    capacityChildren: 3,
    images: [IMG.ROOM3, IMG.ROOM1, IMG.POOL],
    amenities: ["Wi-Fi", "Climatisation", "TV", "Espace salon", "Service premium"]
  }
];

// delta = add-on per night to base room price
const PLANS = [
  { id:"room_only", title:"Chambre seule", bullets:["Aucun repas inclus"], delta:0 },
  { id:"bb",        title:"Chambre avec petit-déjeuner", bullets:["Petit-déjeuner offert"], delta:15 },
  { id:"bb_lunch",  title:"Petit-déjeuner + déjeuner", bullets:["Petit-déjeuner offert","Déjeuner offert"], delta:35 },
  { id:"bb_dinner", title:"Petit-déjeuner + dîner", bullets:["Petit-déjeuner offert","Dîner offert"], delta:35 },
  { id:"fb",        title:"Petit-déjeuner + déjeuner + dîner", bullets:["Petit-déjeuner offert","Déjeuner offert","Dîner offert"], delta:55 },
];

// price = add-on per night
const EXTRAS = [
  { id:"airport", name:"Transfert aéroport", desc:"Navette privée (aller/retour).", price:20 },
  { id:"spa",     name:"Accès spa",          desc:"Accès spa + hammam (1h).",     price:18 },
  { id:"late",    name:"Late check-out",     desc:"Départ tardif selon dispo.",   price:12 },
  { id:"laundry", name:"Laundry",            desc:"Service de blanchisserie.",    price:10 },
];

/* =========================
   Helpers
   ========================= */
const $  = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function money(n){
  // If you want DH: return `${Number(n).toFixed(0)} DH`;
  return `${Number(n).toFixed(0)} €`;
}
function nightsBetween(ci, co){
  const a = new Date(ci), b = new Date(co);
  if (isNaN(a) || isNaN(b)) return 0;
  const d = (b - a) / (1000*60*60*24);
  return d > 0 ? Math.round(d) : 0;
}
function getPlanById(id){
  return PLANS.find(p=>p.id===id) || PLANS[0];
}
function extrasTotalFromIds(ids){
  let sum = 0;
  for(const id of ids){
    const ex = EXTRAS.find(e=>e.id===id);
    if(ex) sum += ex.price;
  }
  return sum;
}

/* =========================
   Active nav + Mobile menu
   ========================= */
function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  $$("nav a").forEach(a=>{
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
}
function initNav(){
  const btn = $("#menuToggle");
  const nav = $("#mainNav");
  if(!btn || !nav) return;
  btn.addEventListener("click", ()=> nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a=> a.addEventListener("click", ()=> nav.classList.remove("open")));
}

/* =========================
   Modal (global)
   ========================= */
function initModal(){
  const modal = $("#modal");
  if(!modal) return;
  modal.addEventListener("click", (e)=>{ if(e.target===modal) closeModal(); });
  $("#modalClose")?.addEventListener("click", closeModal);
}
function openModal(title, html){
  $("#modalTitle") && ($("#modalTitle").innerHTML = title);
  $("#modalBody")  && ($("#modalBody").innerHTML  = html);
  $("#modal")?.classList.add("open");
}
function closeModal(){ $("#modal")?.classList.remove("open"); }

/* =========================
   Hero / banner hooks (optional)
   ========================= */
function initHero(){
  const hero = $("#heroImage");
  if(hero) hero.style.backgroundImage = `url("${IMG.HERO}")`;
}
function initBanners(){
  const b = $("#bannerImage");
  if(b) b.style.backgroundImage = `url("${IMG.BEACH}")`;
}

/* =========================
   rooms.html: list + filters
   ========================= */
function renderRooms(list){
  const grid = $("#roomsGrid");
  const count = $("#roomsCount");
  if(!grid) return;

  grid.innerHTML = list.map(r=>`
    <article class="card">
      <div class="thumb"><img src="${r.images[0]}" alt="${r.name}" loading="lazy"></div>
      <div class="card-body">
        <span class="badge">★ ${r.type}</span>
        <h3>${r.name}</h3>
        <div class="meta">Capacité: ${r.capacityAdults} adultes • ${r.capacityChildren} enfants</div>
        <div class="meta" style="margin-top:8px">${r.desc}</div>
        <div class="price">${money(r.price)} <span class="meta">/ nuit</span></div>
        <div class="actions">
          <a class="btn ghost" href="room-details.html?id=${r.id}">Détails</a>
          <a class="btn primary" href="booking.html?roomId=${r.id}">Réserver</a>
        </div>
      </div>
    </article>
  `).join("");

  if(count) count.textContent = `${list.length} résultats`;
}

function initRooms(){
  if(!$("#roomsGrid")) return;

  const q = $("#q");
  const type = $("#type");
  const persons = $("#persons");
  const maxPrice = $("#maxPrice");
  const reset = $("#resetFilters");

  function apply(){
    const query = (q?.value||"").trim().toLowerCase();
    const t = type?.value || "all";
    const p = Number(persons?.value || 0);
    const mp = Number(maxPrice?.value || 0);

    let filtered = [...ROOMS];
    if(query) filtered = filtered.filter(r =>
      r.name.toLowerCase().includes(query) || r.desc.toLowerCase().includes(query)
    );
    if(t !== "all") filtered = filtered.filter(r => r.type === t);
    if(p > 0) filtered = filtered.filter(r => (r.capacityAdults + r.capacityChildren) >= p);
    if(mp > 0) filtered = filtered.filter(r => r.price <= mp);

    renderRooms(filtered);
  }

  [q,type,persons,maxPrice].forEach(el=>{
    if(!el) return;
    el.addEventListener("input", apply);
    el.addEventListener("change", apply);
  });

  reset?.addEventListener("click", ()=>{
    if(q) q.value="";
    if(type) type.value="all";
    if(persons) persons.value="";
    if(maxPrice) maxPrice.value="";
    renderRooms(ROOMS);
  });

  renderRooms(ROOMS);
}

/* =========================
   room-details.html:
   gallery + plans + extras + summary
   ========================= */
function initRoomDetails(){
  const mainImg = $("#galleryMainImg");
  const thumbsWrap = $("#galleryThumbs");
  if(!mainImg || !thumbsWrap) return;

  const params = new URLSearchParams(location.search);
  const id = Number(params.get("id") || 1);
  const room = ROOMS.find(r=>r.id===id) || ROOMS[0];

  // Basic info
  $("#roomTitle") && ($("#roomTitle").textContent = room.name);
  $("#roomMeta")  && ($("#roomMeta").textContent  = `${room.capacityAdults} adultes • ${room.capacityChildren} enfants`);
  $("#roomDesc")  && ($("#roomDesc").textContent  = room.desc);

  // Amenities
  const amenitiesEl = $("#amenities");
  if(amenitiesEl){
    amenitiesEl.innerHTML = room.amenities.map(a=>`<li>${a}</li>`).join("");
  }

  // Sidebar KPIs (if present)
  $("#roomPrice") && ($("#roomPrice").textContent = money(room.price));
  $("#capKpi")    && ($("#capKpi").textContent    = `${room.capacityAdults + room.capacityChildren} pers.`);
  $("#typeKpi")   && ($("#typeKpi").textContent   = room.type);
  $("#bookThisRoom") && ($("#bookThisRoom").href  = `booking.html?roomId=${room.id}`);

  // Gallery thumbs
  let idx = 0;
  function renderGallery(){
    mainImg.src = room.images[idx];
    mainImg.alt = room.name;

    thumbsWrap.innerHTML = room.images.map((src,i)=>`
      <button class="thumb-btn ${i===idx ? "active":""}" type="button" data-i="${i}">
        <img src="${src}" alt="thumb ${i+1}" loading="lazy">
      </button>
    `).join("");

    thumbsWrap.querySelectorAll(".thumb-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        idx = Number(btn.dataset.i);
        renderGallery();
      });
    });
  }
  renderGallery();

  // Plans + Extras blocks (optional section)
  const plansGrid = $("#plansGrid");
  const extrasList = $("#extrasList");

  const selectedPlanName = $("#selectedPlanName");
  const summaryRoomPrice = $("#summaryRoomPrice");
  const summaryPlanDelta = $("#summaryPlanDelta");
  const summaryExtras    = $("#summaryExtras");
  const summaryTotalNight= $("#summaryTotalNight");
  const bookWithOptions  = $("#bookWithOptions");

  let selectedPlanId = "room_only";
  let selectedExtras = new Set();

  function calcExtrasTotal(){
    return extrasTotalFromIds(Array.from(selectedExtras));
  }
  function updateSummary(){
    const plan = getPlanById(selectedPlanId);
    const extrasTotal = calcExtrasTotal();
    const totalNight = room.price + plan.delta + extrasTotal;

    selectedPlanName && (selectedPlanName.textContent = plan.title);
    summaryRoomPrice && (summaryRoomPrice.textContent = money(room.price));
    summaryPlanDelta && (summaryPlanDelta.textContent = plan.delta ? `+ ${money(plan.delta)}` : money(0));
    summaryExtras    && (summaryExtras.textContent    = extrasTotal ? `+ ${money(extrasTotal)}` : money(0));
    summaryTotalNight&& (summaryTotalNight.textContent= money(totalNight));

    if(bookWithOptions){
      const extrasParam = Array.from(selectedExtras).join(",");
      bookWithOptions.href = `booking.html?roomId=${room.id}&plan=${encodeURIComponent(plan.id)}&extras=${encodeURIComponent(extrasParam)}`;
    }
  }

  function renderPlans(){
    if(!plansGrid) return;
    plansGrid.innerHTML = PLANS.map(p=>`
      <div class="plan-card ${p.id===selectedPlanId ? "active":""}" data-plan="${p.id}">
        <div class="plan-title">${p.title}</div>
        <div class="plan-bullets">
          ${p.bullets.map(b=>`<span>✓ ${b}</span>`).join("")}
        </div>
        <div class="plan-footer">
          <div class="plan-price">${money(room.price + p.delta)} <span class="small">/ nuit</span></div>
          <button class="plan-btn" type="button">Choisir</button>
        </div>
      </div>
    `).join("");

    plansGrid.querySelectorAll(".plan-card").forEach(card=>{
      card.addEventListener("click", ()=>{
        selectedPlanId = card.dataset.plan;
        renderPlans();
        updateSummary();
      });
    });
  }

  function renderExtras(){
    if(!extrasList) return;
    // text-only extras in room details (booking page has image-cards)
    extrasList.innerHTML = EXTRAS.map(ex=>`
      <label class="extra-item">
        <div class="extra-left">
          <input type="checkbox" value="${ex.id}" ${selectedExtras.has(ex.id) ? "checked":""}>
          <div>
            <div class="extra-name">${ex.name}</div>
            <div class="extra-desc">${ex.desc}</div>
          </div>
        </div>
        <div class="extra-price">+ ${money(ex.price)}</div>
      </label>
    `).join("");

    extrasList.querySelectorAll("input[type='checkbox']").forEach(chk=>{
      chk.addEventListener("change", ()=>{
        const id = chk.value;
        if(chk.checked) selectedExtras.add(id);
        else selectedExtras.delete(id);
        updateSummary();
      });
    });
  }

  if(plansGrid) renderPlans();
  if(extrasList) renderExtras();
  updateSummary();

  // Policies accordion (if present)
  $$(".policy-card .head").forEach(h=>{
    h.addEventListener("click", ()=> h.parentElement.classList.toggle("open"));
  });
}

/* =========================
   Auth Demo (LocalStorage)
   ========================= */
function getAuth(){
  try { return JSON.parse(localStorage.getItem("authUser") || "null"); }
  catch { return null; }
}
function setAuth(user){
  localStorage.setItem("authUser", JSON.stringify(user));
}
function findUserByEmail(email){
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  return users.find(u => u.email === email) || null;
}
function saveUser(user){
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

/* =========================
   booking.html: 6-step Wizard
   (room -> dates -> plan -> extras(images) -> auth -> confirm)
   ========================= */
function initBookingWizard(){
  const wizard = $("#wizard");
  if(!wizard) return;

  const steps = [
    { id:1, label:"Chambre" },
    { id:2, label:"Dates" },
    { id:3, label:"Formule" },
    { id:4, label:"Extras" },
    { id:5, label:"Compte" },
    { id:6, label:"Confirmation" },
  ];

  // Step UI
  const stepsWrap = $("#wizardSteps");
  const panels = wizard.querySelectorAll(".w-step-panel");
  const btnPrev = $("#btnPrev");
  const btnNext = $("#btnNext");

  // Inputs
  const wRoom = $("#wRoom");
  const wCheckin = $("#wCheckin");
  const wCheckout = $("#wCheckout");
  const wAdults = $("#wAdults");
  const wChildren = $("#wChildren");
  const wNights = $("#wNights");

  const wPlans = $("#wPlans");
  const wExtras = $("#wExtras");

  // Auth elements
  const loginEmail = $("#loginEmail");
  const loginPass = $("#loginPass");
  const regName = $("#regName");
  const regEmail = $("#regEmail");
  const regPass = $("#regPass");
  const btnLogin = $("#btnLogin");
  const btnRegister = $("#btnRegister");
  const loginError = $("#loginError");
  const regError = $("#regError");
  const authStatus = $("#authStatus");

  // Confirm
  const wPhone = $("#wPhone");
  const wNote = $("#wNote");
  const btnConfirm = $("#btnConfirm");
  const confirmError = $("#confirmError");

  // Summary
  const sumUser = $("#sumUser");
  const sumRoom = $("#sumRoom");
  const sumDates = $("#sumDates");
  const sumNights = $("#sumNights");
  const sumPlan = $("#sumPlan");
  const sumExtras = $("#sumExtras");
  const sumNight = $("#sumNight");
  const sumTotal = $("#sumTotal");

  // State
  const url = new URLSearchParams(location.search);
  const state = {
    step: 1,
    roomId: Number(url.get("roomId") || 0),
    checkin: "",
    checkout: "",
    adults: 2,
    children: 0,
    planId: url.get("plan") || "room_only",
    extras: new Set((url.get("extras") || "").split(",").filter(Boolean)),
    phone: "",
    note: ""
  };

  // Populate rooms
  if(wRoom){
    wRoom.innerHTML =
      `<option value="">Choisir une chambre</option>` +
      ROOMS.map(r=>`<option value="${r.id}">${r.name} (${money(r.price)}/nuit)</option>`).join("");
    if(state.roomId) wRoom.value = String(state.roomId);
  }

  function getRoom(){
    return ROOMS.find(r=>r.id===state.roomId) || null;
  }
  function getPlan(){
    return getPlanById(state.planId);
  }
  function nights(){
    return nightsBetween(state.checkin, state.checkout);
  }
  function extrasArr(){
    return Array.from(state.extras);
  }
  function extrasTotal(){
    return extrasTotalFromIds(extrasArr());
  }
  function totalNight(){
    const room = getRoom();
    if(!room) return 0;
    return room.price + getPlan().delta + extrasTotal();
  }
  function totalStay(){
    const n = nights();
    return n > 0 ? totalNight() * n : 0;
  }

  function renderSteps(){
    if(!stepsWrap) return;
    stepsWrap.innerHTML = steps.map(s=>`
      <div class="w-step ${state.step===s.id ? "active":""} ${state.step>s.id ? "done":""}">
        <div class="n">${s.id}</div>
        <div>
          <div style="font-weight:800">${s.label}</div>
          <small>${state.step===s.id ? "En cours" : (state.step>s.id ? "Terminé" : "À faire")}</small>
        </div>
      </div>
    `).join("");
  }

  function showStep(n){
    state.step = n;
    panels.forEach(p=>{
      p.classList.toggle("hidden", Number(p.dataset.step) !== n);
    });
    if(btnPrev) btnPrev.disabled = (n===1);
    if(btnNext) btnNext.classList.toggle("hidden", n===6);
    renderSteps();
    syncAuthUI();
    updateSummary();
  }

  function renderPlans(){
    if(!wPlans) return;
    const room = getRoom();
    const base = room ? room.price : 0;

    wPlans.innerHTML = PLANS.map(p=>`
      <div class="plan-card ${p.id===state.planId ? "active":""}" data-plan="${p.id}">
        <div class="plan-title">${p.title}</div>
        <div class="plan-bullets">${p.bullets.map(b=>`<span>✓ ${b}</span>`).join("")}</div>
        <div class="plan-footer">
          <div class="plan-price">${money(base + p.delta)} <span class="small">/ nuit</span></div>
          <button class="plan-btn" type="button">Choisir</button>
        </div>
      </div>
    `).join("");

    wPlans.querySelectorAll(".plan-card").forEach(card=>{
      card.addEventListener("click", ()=>{
        state.planId = card.dataset.plan;
        renderPlans();
        updateSummary();
      });
    });
  }

  function renderExtras(){
    if(!wExtras) return;
    wExtras.innerHTML = EXTRAS.map(ex=>`
      <div class="extra-card ${state.extras.has(ex.id) ? "active":""}" data-extra="${ex.id}">
        <div class="img">
          <img src="${EXTRA_IMAGES[ex.id] || IMG.ROOM1}" alt="${ex.name}" loading="lazy">
        </div>
        <div class="body">
          <div class="name">${ex.name}</div>
          <div class="desc">${ex.desc}</div>
          <div class="price">+ ${money(ex.price)} <span class="small">/ nuit</span></div>
        </div>
      </div>
    `).join("");

    wExtras.querySelectorAll(".extra-card").forEach(card=>{
      card.addEventListener("click", ()=>{
        const id = card.dataset.extra;
        if(state.extras.has(id)) state.extras.delete(id);
        else state.extras.add(id);
        renderExtras();
        updateSummary();
      });
    });
  }

  function syncAuthUI(){
    const u = getAuth();
    if(authStatus) authStatus.textContent = u ? `Connecté: ${u.name}` : "Non connecté";
    if(sumUser) sumUser.textContent = `Utilisateur : ${u ? u.name : "—"}`;
  }

  function updateSummary(){
    const room = getRoom();
    const plan = getPlan();
    const n = nights();

    sumRoom && (sumRoom.textContent = room ? room.name : "—");
    sumDates && (sumDates.textContent = (state.checkin && state.checkout) ? `${state.checkin} → ${state.checkout}` : "—");
    sumNights && (sumNights.textContent = String(n>0?n:0));
    sumPlan && (sumPlan.textContent = plan ? plan.title : "—");

    const extrasNames = extrasArr().map(id=>{
      const ex = EXTRAS.find(e=>e.id===id);
      return ex ? ex.name : id;
    });
    sumExtras && (sumExtras.textContent = extrasNames.length ? extrasNames.join(", ") : "Aucun");

    sumNight && (sumNight.textContent = money(totalNight()));
    sumTotal && (sumTotal.textContent = money(totalStay()));

    wNights && (wNights.textContent = String(n>0?n:0));
  }

  function validateStep(step){
    if(step===1){
      state.roomId = Number(wRoom?.value || 0);
      if(!state.roomId){
        openModal("Erreur", "Veuillez choisir une chambre.");
        return false;
      }
      renderPlans();
      updateSummary();
      return true;
    }
    if(step===2){
      state.checkin = wCheckin?.value || "";
      state.checkout = wCheckout?.value || "";
      state.adults = Number(wAdults?.value || 1);
      state.children = Number(wChildren?.value || 0);

      if(!state.checkin || !state.checkout){
        openModal("Erreur", "Veuillez choisir les dates d’arrivée et de départ.");
        return false;
      }
      const nt = nights();
      if(nt<=0){
        openModal("Erreur", "La date de départ doit être après l’arrivée.");
        return false;
      }
      const room = getRoom();
      if(room){
        const cap = room.capacityAdults + room.capacityChildren;
        if((state.adults + state.children) > cap){
          openModal("Capacité dépassée", `Cette chambre accepte jusqu’à ${cap} personnes.`);
          return false;
        }
      }
      updateSummary();
      return true;
    }
    if(step===3){
      if(!state.planId){
        openModal("Erreur", "Veuillez choisir une formule.");
        return false;
      }
      updateSummary();
      return true;
    }
    if(step===4){
      updateSummary();
      return true;
    }
    if(step===5){
      return !!getAuth();
    }
    return true;
  }

  function requireAuth(){
    if(getAuth()) return true;
    showStep(5);
    openModal("Connexion requise", "Veuillez vous connecter ou créer un compte pour continuer.");
    return false;
  }

  // Events
  btnPrev && btnPrev.addEventListener("click", ()=> showStep(Math.max(1, state.step-1)));

  btnNext && btnNext.addEventListener("click", ()=>{
    if(!validateStep(state.step)) return;

    if(state.step===4){
      if(!requireAuth()) return; // moves to step 5
    }
    if(state.step===5 && !getAuth()){
      openModal("Connexion requise", "Veuillez vous connecter ou créer un compte.");
      return;
    }
    showStep(Math.min(6, state.step+1));
  });

  // Inputs sync
  wRoom && wRoom.addEventListener("change", ()=>{
    state.roomId = Number(wRoom.value||0);
    renderPlans();
    updateSummary();
  });

  [wCheckin, wCheckout, wAdults, wChildren].forEach(el=>{
    el && el.addEventListener("change", ()=>{
      state.checkin = wCheckin?.value || "";
      state.checkout = wCheckout?.value || "";
      state.adults = Number(wAdults?.value || 1);
      state.children = Number(wChildren?.value || 0);
      updateSummary();
    });
  });

  // Auth actions
  btnLogin && btnLogin.addEventListener("click", ()=>{
    loginError && (loginError.textContent = "");
    const email = (loginEmail?.value || "").trim().toLowerCase();
    const pass  = (loginPass?.value  || "").trim();

    if(!email || !pass){
      loginError && (loginError.textContent = "Veuillez remplir email et mot de passe.");
      return;
    }
    const u = findUserByEmail(email);
    if(!u || u.password !== pass){
      loginError && (loginError.textContent = "Email ou mot de passe incorrect.");
      return;
    }
    setAuth({ name: u.name, email: u.email });
    syncAuthUI();
    openModal("Connexion OK ✅", `Bienvenue <b>${u.name}</b> !`);
    showStep(6);
  });

  btnRegister && btnRegister.addEventListener("click", ()=>{
    regError && (regError.textContent = "");
    const name = (regName?.value || "").trim();
    const email = (regEmail?.value || "").trim().toLowerCase();
    const pass = (regPass?.value || "").trim();

    if(!name || !email || !pass){
      regError && (regError.textContent = "Veuillez remplir tous les champs.");
      return;
    }
    if(findUserByEmail(email)){
      regError && (regError.textContent = "Cet email existe déjà.");
      return;
    }
    saveUser({ name, email, password: pass });
    setAuth({ name, email });
    syncAuthUI();
    openModal("Compte créé ✅", `Bienvenue <b>${name}</b> !`);
    showStep(6);
  });

  // Confirm booking
  btnConfirm && btnConfirm.addEventListener("click", ()=>{
    confirmError && (confirmError.textContent = "");

    // Validate all steps logically
    if(!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) return;

    const u = getAuth();
    if(!u){
      confirmError && (confirmError.textContent = "Vous devez être connecté.");
      showStep(5);
      return;
    }
    const phone = (wPhone?.value || "").trim();
    if(!phone){
      confirmError && (confirmError.textContent = "Veuillez saisir votre téléphone.");
      return;
    }

    const room = getRoom();
    const plan = getPlan();
    const n = nights();
    const extrasIds = extrasArr();
    const booking = {
      user: u,
      roomId: room.id,
      roomName: room.name,
      checkIn: state.checkin,
      checkOut: state.checkout,
      nights: n,
      adults: state.adults,
      children: state.children,
      planId: plan.id,
      planTitle: plan.title,
      extras: extrasIds,
      phone,
      note: (wNote?.value || "").trim(),
      totalNight: totalNight(),
      total: totalStay(),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem("latestBooking", JSON.stringify(booking));

    const extrasNames = extrasIds.map(id=>{
      const ex = EXTRAS.find(e=>e.id===id);
      return ex ? ex.name : id;
    });

    openModal("Réservation confirmée ✅", `
      Merci <b>${u.name}</b> !<br><br>
      Chambre : <b>${room.name}</b><br>
      Dates : ${booking.checkIn} → ${booking.checkOut} (${booking.nights} nuits)<br>
      Formule : <b>${plan.title}</b><br>
      Extras : <b>${extrasNames.length ? extrasNames.join(", ") : "Aucun"}</b><br>
      Total : <b>${money(booking.total)}</b>
    `);
  });

  // Initial render
  renderSteps();
  renderPlans();
  renderExtras();
  syncAuthUI();
  updateSummary();

  // Start step (if coming from room-details)
  if(state.roomId) showStep(2);
  else showStep(1);
}

/* =========================
   contact.html
   ========================= */
function initContact(){
  const form = $("#contactForm");
  if(!form) return;
  const err = $("#contactError");

  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    err && (err.textContent = "");
    const name = ($("#cname")?.value || "").trim();
    const email = ($("#cemail")?.value || "").trim();
    const msg = ($("#cmessage")?.value || "").trim();
    if(!name || !email || !msg){
      err && (err.textContent = "Veuillez remplir tous les champs.");
      return;
    }
    openModal("Message envoyé ✅", `Merci <b>${name}</b> ! Nous vous répondrons rapidement.`);
    form.reset();
  });
}

/* =========================
   gallery.html (click preview)
   ========================= */
function initGallery(){
  const imgs = $$(".gallery img");
  if(!imgs.length) return;
  imgs.forEach(im=>{
    im.addEventListener("click", ()=>{
      openModal("Aperçu", `<img src="${im.src}" style="width:100%;border-radius:16px" alt="preview">`);
    });
  });
}

/* =========================
   Boot
   ========================= */
document.addEventListener("DOMContentLoaded", ()=>{
  setActiveNav();
  initNav();
  initModal();
  initHero();
  initBanners();

  initRooms();
  initRoomDetails();
  initBookingWizard();
  initContact();
  initGallery();
});
