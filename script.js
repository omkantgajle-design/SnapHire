const photographerData = [
  { id: 1, name: "Arjun Mehta", city: "Mumbai", rating: 4.9, exp: 10, price: 85000, specialty: "Wedding", availability: "Available", image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Riya Kapoor", city: "Delhi", rating: 4.8, exp: 8, price: 62000, specialty: "Fashion", availability: "Available", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Devansh Rao", city: "Bangalore", rating: 4.7, exp: 7, price: 38000, specialty: "Corporate", availability: "Busy", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Nisha Verma", city: "Pune", rating: 4.9, exp: 9, price: 70000, specialty: "Pre Wedding", availability: "Available", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Karan Sood", city: "Hyderabad", rating: 4.6, exp: 6, price: 29000, specialty: "Product", availability: "Available", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Sanya Iyer", city: "Chennai", rating: 4.8, exp: 8, price: 51000, specialty: "Baby Shoot", availability: "Available", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80" },
  { id: 7, name: "Aman Grover", city: "Kolkata", rating: 4.5, exp: 5, price: 24000, specialty: "Event", availability: "Busy", image: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=900&q=80" },
  { id: 8, name: "Priya Narang", city: "Jaipur", rating: 4.9, exp: 11, price: 92000, specialty: "Cinematic Videography", availability: "Available", image: "https://images.unsplash.com/photo-1542204625-de293a66d7f2?auto=format&fit=crop&w=900&q=80" },
  { id: 9, name: "Rohan Pillai", city: "Ahmedabad", rating: 4.7, exp: 7, price: 36000, specialty: "Travel", availability: "Available", image: "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=80" },
  { id: 10, name: "Maya Joshi", city: "Goa", rating: 4.8, exp: 8, price: 57000, specialty: "Drone", availability: "Available", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80" },
  { id: 11, name: "Tanya Bhat", city: "Mumbai", rating: 4.6, exp: 6, price: 30000, specialty: "Birthday Events", availability: "Available", image: "https://images.unsplash.com/photo-1619895862022-09114b41f16f?auto=format&fit=crop&w=900&q=80" },
  { id: 12, name: "Harshad Kulkarni", city: "Pune", rating: 4.4, exp: 4, price: 19000, specialty: "Product", availability: "Busy", image: "https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=900&q=80" },
  { id: 13, name: "Ishita Malhotra", city: "Delhi", rating: 4.8, exp: 8, price: 66000, specialty: "Wedding", availability: "Available", image: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=900&q=80" },
  { id: 14, name: "Aditya Nair", city: "Bangalore", rating: 4.7, exp: 9, price: 60000, specialty: "Cinematic Videography", availability: "Available", image: "https://images.unsplash.com/photo-1542178243-bc20204b769f?auto=format&fit=crop&w=900&q=80" },
  { id: 15, name: "Neha Chawla", city: "Hyderabad", rating: 4.5, exp: 5, price: 27000, specialty: "Pre Wedding", availability: "Available", image: "https://images.unsplash.com/photo-1541216970279-affbfdd55aa4?auto=format&fit=crop&w=900&q=80" },
  { id: 16, name: "Bhavesh Shah", city: "Ahmedabad", rating: 4.9, exp: 12, price: 99000, specialty: "Wedding", availability: "Available", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=900&q=80" },
  { id: 17, name: "Sneha Reddy", city: "Chennai", rating: 4.6, exp: 6, price: 32000, specialty: "Fashion", availability: "Busy", image: "https://images.unsplash.com/photo-1594824388853-e8f30d9bdb5e?auto=format&fit=crop&w=900&q=80" },
  { id: 18, name: "Kabir Anand", city: "Goa", rating: 4.8, exp: 9, price: 54000, specialty: "Travel", availability: "Available", image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=900&q=80" },
  { id: 19, name: "Lavanya Sen", city: "Kolkata", rating: 4.7, exp: 7, price: 41000, specialty: "Baby Shoot", availability: "Available", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80" },
  { id: 20, name: "Yash Rajput", city: "Jaipur", rating: 4.4, exp: 4, price: 22000, specialty: "Event", availability: "Available", image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=900&q=80" }
];

const services = ["Wedding Photography", "Pre Wedding Shoot", "Fashion Photography", "Birthday Events", "Baby Shoot", "Corporate Events", "Drone Photography", "Product Photography", "Travel Photography", "Cinematic Videography"];
const cities = ["Mumbai", "Pune", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Jaipur", "Ahmedabad", "Goa"];
const galleryCategories = ["All", "Wedding", "Fashion", "Nature", "Events", "Baby Shoot", "Travel"];
const testimonials = [
  { name: "Aditi Sharma", rating: 5, text: "Booked a wedding photographer in Mumbai in 10 minutes. Amazing quality!", image: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Rahul Jain", rating: 5, text: "Smooth booking and very professional team in Jaipur.", image: "https://randomuser.me/api/portraits/men/46.jpg" },
  { name: "Sneha Das", rating: 4, text: "Loved the baby shoot photos. Highly recommended.", image: "https://randomuser.me/api/portraits/women/55.jpg" },
  { name: "Prateek S.", rating: 5, text: "Corporate event coverage was clean and timely.", image: "https://randomuser.me/api/portraits/men/18.jpg" },
  { name: "Ira Nair", rating: 5, text: "Pre-wedding shoot in Goa was dreamy!", image: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Vikram V", rating: 4, text: "Good pricing and great photographer options.", image: "https://randomuser.me/api/portraits/men/35.jpg" },
  { name: "Mitali Gupta", rating: 5, text: "Cinematic video quality exceeded expectations.", image: "https://randomuser.me/api/portraits/women/23.jpg" },
  { name: "Anurag P", rating: 5, text: "Quick support and transparent pricing.", image: "https://randomuser.me/api/portraits/men/61.jpg" },
  { name: "Richa K", rating: 4, text: "Found a top fashion photographer in Delhi.", image: "https://randomuser.me/api/portraits/women/15.jpg" },
  { name: "Akshay M", rating: 5, text: "Super easy platform. Will book again.", image: "https://randomuser.me/api/portraits/men/52.jpg" }
];

const galleryItems = Array.from({ length: 20 }, (_, i) => {
  const cats = ["Wedding", "Fashion", "Nature", "Events", "Baby Shoot", "Travel"];
  const cat = cats[i % cats.length];
  return {
    id: i + 1,
    category: cat,
    src: `https://images.unsplash.com/photo-${1500000000000 + i * 12345}?auto=format&fit=crop&w=900&q=80`
  };
});

const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);
const getLS = (k, d) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
const setLS = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let filtered = [...photographerData];
let compareList = getLS("compareList", []);
let testimonialIndex = 0;
let bookingStep = 1;
let activeBookingPhotographer = null;

function showToast(message) {
  const toast = qs("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function initTheme() {
  const dark = getLS("darkMode", false);
  if (dark) document.body.classList.add("dark");
  const accent = localStorage.getItem("accentColor");
  if (accent) document.documentElement.style.setProperty("--accent", accent);
}

function typeEffect() {
  const words = ["Wedding Shoots", "Fashion Campaigns", "Drone Coverage", "Baby Portraits", "Cinematic Films"];
  let i = 0, j = 0, forward = true;
  setInterval(() => {
    const word = words[i];
    qs("#typedText").textContent = word.slice(0, j);
    if (forward) j += 1; else j -= 1;
    if (j > word.length + 2) forward = false;
    if (j < 0) { forward = true; i = (i + 1) % words.length; j = 0; }
  }, 110);
}

function setupNavbar() {
  qs("#hamburger").addEventListener("click", () => qs("#navMenu").classList.toggle("show"));
  window.addEventListener("scroll", () => {
    qs("#navbar").classList.toggle("scrolled", window.scrollY > 20);
    qs("#backTop").style.display = window.scrollY > 600 ? "grid" : "none";
  });
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      let c = 0;
      const step = target / 60;
      const int = setInterval(() => {
        c += step;
        if (c >= target) {
          clearInterval(int);
          el.textContent = target === 4.9 ? "4.9" : `${Math.floor(target).toLocaleString()}+`;
        } else {
          el.textContent = target === 4.9 ? c.toFixed(1) : Math.floor(c).toLocaleString();
        }
      }, 18);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });
  qsa(".stat-card h3").forEach((h) => observer.observe(h));
}

function renderSelectOptions() {
  const cityFilter = qs("#cityFilter");
  const eventFilter = qs("#eventFilter");
  [...new Set(photographerData.map((p) => p.city))].forEach((city) => cityFilter.insertAdjacentHTML("beforeend", `<option value="${city}">${city}</option>`));
  [...new Set(photographerData.map((p) => p.specialty))].forEach((sp) => eventFilter.insertAdjacentHTML("beforeend", `<option value="${sp}">${sp}</option>`));
}

function renderPhotographers(data = filtered) {
  const grid = qs("#photographerGrid");
  if (!data.length) {
    grid.innerHTML = `<p>No photographers found. Try another filter.</p>`;
    return;
  }
  grid.innerHTML = data.map((p) => `
    <article class="glass photographer-card reveal">
      <img src="${p.image}" alt="${p.name}" loading="lazy" />
      <div class="card-top">
        <h3>${p.name}</h3>
        <span class="badge avail">${p.availability}</span>
      </div>
      <p>${p.city} • ⭐ ${p.rating} • ${p.exp} yrs</p>
      <p>${p.specialty} • <strong>₹${p.price.toLocaleString()}</strong></p>
      <div class="card-actions">
        <button class="btn btn-ghost" onclick="toggleWishlist(${p.id})">♡ Wishlist</button>
        <button class="btn btn-ghost" onclick="toggleCompare(${p.id})">⇄ Compare</button>
        <button class="btn btn-secondary" onclick="openProfile(${p.id})">View Profile</button>
        <button class="btn btn-primary" onclick="openBooking(${p.id})">Hire Now</button>
      </div>
    </article>
  `).join("");
  revealOnScroll();
}

function applyFilters() {
  const city = qs("#cityFilter").value;
  const budget = qs("#budgetFilter").value;
  const rating = parseFloat(qs("#ratingFilter").value || 0);
  const eventType = qs("#eventFilter").value;
  const keyword = qs("#globalSearch").value.toLowerCase();
  const sortBy = qs("#sortBy").value;

  filtered = photographerData.filter((p) => {
    const budgetMatch = budget === "" || (budget === "low" && p.price < 25000) || (budget === "mid" && p.price >= 25000 && p.price <= 60000) || (budget === "high" && p.price > 60000);
    return (!city || p.city === city) && budgetMatch && (!rating || p.rating >= rating) && (!eventType || p.specialty === eventType) &&
      (!keyword || `${p.name} ${p.city} ${p.specialty}`.toLowerCase().includes(keyword));
  });

  if (sortBy === "priceAsc") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "priceDesc") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "ratingDesc") filtered.sort((a, b) => b.rating - a.rating);
  if (sortBy === "expDesc") filtered.sort((a, b) => b.exp - a.exp);

  renderPhotographers(filtered);
}

function setupSuggestions() {
  const input = qs("#globalSearch");
  const sug = qs("#searchSuggestions");
  input.addEventListener("input", () => {
    const v = input.value.trim().toLowerCase();
    if (!v) { sug.innerHTML = ""; return; }
    const list = photographerData.filter((p) => `${p.name} ${p.city} ${p.specialty}`.toLowerCase().includes(v)).slice(0, 6);
    sug.innerHTML = list.map((p) => `<div>${p.name} • ${p.city}</div>`).join("");
    [...sug.children].forEach((el) => el.addEventListener("click", () => {
      input.value = el.textContent.split(" • ")[0];
      sug.innerHTML = "";
      applyFilters();
      addRecentSearch(input.value);
    }));
    applyFilters();
  });
}

function toggleWishlist(id) {
  const saved = getLS("wishlist", []);
  const idx = saved.indexOf(id);
  if (idx > -1) saved.splice(idx, 1); else saved.push(id);
  setLS("wishlist", saved);
  showToast(idx > -1 ? "Removed from wishlist" : "Added to wishlist");
  renderDashboard();
}
window.toggleWishlist = toggleWishlist;

function toggleCompare(id) {
  const i = compareList.indexOf(id);
  if (i > -1) compareList.splice(i, 1);
  else if (compareList.length < 3) compareList.push(id);
  else showToast("You can compare up to 3 photographers.");
  setLS("compareList", compareList);
  renderCompareBar();
}
window.toggleCompare = toggleCompare;

function renderCompareBar() {
  const bar = qs("#compareBar");
  if (!compareList.length) { bar.classList.add("hidden"); return; }
  const selected = photographerData.filter((p) => compareList.includes(p.id));
  bar.classList.remove("hidden");
  bar.className = "compare-bar glass";
  bar.innerHTML = `
    <strong>Compare:</strong> ${selected.map((s) => `${s.name} (₹${s.price.toLocaleString()}, ⭐${s.rating})`).join(" | ")}
    <button class="btn btn-ghost" id="clearCompare">Clear</button>
  `;
  qs("#clearCompare").addEventListener("click", () => {
    compareList = [];
    setLS("compareList", []);
    renderCompareBar();
  });
}

function openProfile(id) {
  const p = photographerData.find((x) => x.id === id);
  const modal = qs("#profileModal");
  const content = qs("#profileContent");
  const gallery = [1, 2, 3, 4].map((n) => `${p.image}&sig=${id}${n}`);
  content.innerHTML = `
    <button class="btn btn-ghost close-modal">Close</button>
    <div class="profile-modal-grid">
      <div><img src="${p.image}" alt="${p.name}" style="width:100%;border-radius:12px;height:270px;object-fit:cover;" /></div>
      <div>
        <h2>${p.name}</h2>
        <p>${p.city} • ⭐ ${p.rating} • ${p.exp} years • ${p.specialty}</p>
        <p>Creative photographer focused on storytelling, candid emotion and polished editing for premium clients across India.</p>
        <p><strong>Skills:</strong> Color Grading, Lighting, Drone, Direction, Retouching</p>
        <p><strong>Packages:</strong> Basic ₹${Math.max(15000, p.price - 18000).toLocaleString()} | Premium ₹${p.price.toLocaleString()} | Luxury ₹${(p.price + 30000).toLocaleString()}</p>
        <p><strong>Reviews:</strong> "Exceptional delivery and communication", "Loved every frame", "Very professional team".</p>
        <p><strong>Social:</strong> 📸 Instagram • ▶ YouTube • in LinkedIn</p>
        <div class="profile-gallery">${gallery.map((g) => `<img src="${g}" alt="portfolio" />`).join("")}</div>
      </div>
    </div>
  `;
  addRecentViewed(id);
  modal.classList.remove("hidden");
  content.querySelector(".close-modal").addEventListener("click", () => modal.classList.add("hidden"));
}
window.openProfile = openProfile;

function openBooking(id) {
  activeBookingPhotographer = photographerData.find((x) => x.id === id);
  bookingStep = 1;
  renderBookingStep();
  qs("#bookingModal").classList.remove("hidden");
}
window.openBooking = openBooking;

function renderBookingStep() {
  const c = qs("#bookingContent");
  const formData = getLS("bookingDraft", {});
  c.innerHTML = `
    <button class="btn btn-ghost close-booking">Close</button>
    <h3>Book ${activeBookingPhotographer.name}</h3>
    <div class="booking-progress"><span class="${bookingStep >= 1 ? "active" : ""}"></span><span class="${bookingStep >= 2 ? "active" : ""}"></span><span class="${bookingStep >= 3 ? "active" : ""}"></span></div>
    ${bookingStep === 1 ? `
      <div class="booking-step">
        <input id="bfName" placeholder="Full Name" value="${formData.name || ""}" />
        <input id="bfEmail" type="email" placeholder="Email" value="${formData.email || ""}" />
        <input id="bfPhone" placeholder="Phone Number" value="${formData.phone || ""}" />
      </div>
    ` : bookingStep === 2 ? `
      <div class="booking-step">
        <select id="bfType">${services.map((s) => `<option ${formData.type === s ? "selected" : ""}>${s}</option>`).join("")}</select>
        <input id="bfDate" type="date" value="${formData.date || ""}" />
        <input id="bfLocation" placeholder="Event Location" value="${formData.location || ""}" />
        <input id="bfBudget" placeholder="Budget in INR" value="${formData.budget || ""}" />
        <textarea id="bfMessage" placeholder="Additional Message">${formData.message || ""}</textarea>
      </div>
    ` : `
      <div class="booking-step glass" style="padding:.8rem">
        <h4>Summary</h4>
        <p>Photographer: ${activeBookingPhotographer.name}</p>
        <p>Name: ${formData.name || "-"}</p>
        <p>Email: ${formData.email || "-"}</p>
        <p>Phone: ${formData.phone || "-"}</p>
        <p>Event: ${formData.type || "-"}</p>
        <p>Date: ${formData.date || "-"}</p>
        <p>Location: ${formData.location || "-"}</p>
        <p>Budget: ₹${(formData.budget || "0")}</p>
      </div>
    `}
    <div style="display:flex;gap:.5rem;margin-top:.8rem">
      ${bookingStep > 1 ? `<button class="btn btn-ghost" id="prevStep">Back</button>` : ""}
      <button class="btn btn-primary" id="nextStep">${bookingStep === 3 ? "Confirm Booking" : "Next"}</button>
    </div>
  `;
  qs(".close-booking").addEventListener("click", () => qs("#bookingModal").classList.add("hidden"));
  if (bookingStep > 1) qs("#prevStep").addEventListener("click", () => { bookingStep -= 1; renderBookingStep(); });
  qs("#nextStep").addEventListener("click", bookingNext);
}

function bookingNext() {
  const draft = getLS("bookingDraft", {});
  if (bookingStep === 1) {
    draft.name = qs("#bfName").value.trim();
    draft.email = qs("#bfEmail").value.trim();
    draft.phone = qs("#bfPhone").value.trim();
    if (!draft.name || !draft.email.includes("@") || draft.phone.length < 10) return showToast("Please enter valid personal details.");
  } else if (bookingStep === 2) {
    draft.type = qs("#bfType").value;
    draft.date = qs("#bfDate").value;
    draft.location = qs("#bfLocation").value.trim();
    draft.budget = qs("#bfBudget").value.trim();
    draft.message = qs("#bfMessage").value.trim();
    if (!draft.date || !draft.location || !draft.budget) return showToast("Please complete event details.");
  } else {
    const allBookings = getLS("bookings", []);
    allBookings.push({ ...draft, photographerId: activeBookingPhotographer.id, photographerName: activeBookingPhotographer.name, createdAt: new Date().toISOString() });
    setLS("bookings", allBookings);
    localStorage.removeItem("bookingDraft");
    qs("#bookingModal").classList.add("hidden");
    showToast("Booking successful! Confirmation sent.");
    renderDashboard();
    return;
  }
  setLS("bookingDraft", draft);
  bookingStep += 1;
  renderBookingStep();
}

function renderServices() {
  qs("#servicesGrid").innerHTML = services.map((s) => `<article class="glass service-card reveal"><h3>${s}</h3><p>Premium experts with curated packages.</p></article>`).join("");
}

function renderCities() {
  qs("#citiesGrid").innerHTML = cities.map((c, i) => `
    <article class="glass city-card reveal">
      <img src="https://images.unsplash.com/photo-${1503000000000 + i * 33456}?auto=format&fit=crop&w=900&q=80" alt="${c}" loading="lazy"/>
      <h3>${c}</h3>
      <p>${140 + i * 17} photographers</p>
      <button class="btn btn-secondary city-explore" data-city="${c}">Explore</button>
    </article>
  `).join("");
  qsa(".city-explore").forEach((b) => b.addEventListener("click", () => {
    qs("#cityFilter").value = b.dataset.city;
    applyFilters();
    location.hash = "#photographers";
  }));
}

function renderTrending() {
  const top = [...photographerData].sort((a, b) => b.rating - a.rating).slice(0, 4);
  qs("#trendingGrid").innerHTML = top.map((p) => `
    <article class="glass trend-card reveal">
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3><p>${p.city} • ⭐ ${p.rating}</p>
    </article>
  `).join("");
  const week = top[0];
  qs("#photographerWeek").innerHTML = `<img src="${week.image}" alt="${week.name}" /><div><h3>${week.name}</h3><p>${week.city} • ${week.specialty} • ⭐ ${week.rating}</p><p>Booked 74 times this month.</p></div>`;
}

function renderGallery(category = "All") {
  qs("#galleryFilters").innerHTML = galleryCategories.map((c) => `<button class="btn ${category === c ? "btn-primary" : "btn-ghost"} gallery-filter" data-cat="${c}">${c}</button>`).join("");
  const list = category === "All" ? galleryItems : galleryItems.filter((g) => g.category === category);
  qs("#galleryGrid").innerHTML = list.map((g) => `<article class="gallery-item reveal"><img data-src="${g.src}" alt="${g.category}" loading="lazy"/></article>`).join("");
  qsa(".gallery-filter").forEach((btn) => btn.addEventListener("click", () => renderGallery(btn.dataset.cat)));
  qsa("#galleryGrid img").forEach((img) => {
    img.src = img.dataset.src;
    img.addEventListener("click", () => {
      qs("#lightboxImage").src = img.src;
      qs("#lightboxModal").classList.remove("hidden");
    });
  });
  revealOnScroll();
}

function renderTestimonials() {
  const t = testimonials[testimonialIndex];
  qs("#testimonialSlider").innerHTML = `
    <article class="testimonial-card">
      <img src="${t.image}" alt="${t.name}" />
      <h3>${t.name}</h3>
      <p>${"⭐".repeat(t.rating)}</p>
      <p>"${t.text}"</p>
    </article>
  `;
}

function renderPricing() {
  const plans = [
    { name: "Basic", price: "₹19,999", features: ["4 Hours Coverage", "100 Edited Photos", "Single Photographer"] },
    { name: "Premium", price: "₹49,999", features: ["8 Hours Coverage", "400 Edited Photos", "Drone + Cinematic Reel"], highlight: true },
    { name: "Luxury", price: "₹89,999", features: ["2 Day Coverage", "800 Edited Photos", "Team + Album + Film"] }
  ];
  qs("#pricingGrid").innerHTML = plans.map((p) => `
    <article class="glass price-card ${p.highlight ? "highlight" : ""} reveal">
      <h3>${p.name}</h3>
      <h2>${p.price}</h2>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      <button class="btn btn-primary" onclick="openBooking(${photographerData[0].id})">Book Plan</button>
    </article>
  `).join("");
}

function renderFaq() {
  const faqs = [
    ["How do I book?", "Select photographer, click Hire Now, fill details and confirm booking."],
    ["Can I compare photographers?", "Yes, use Compare button on cards and review sticky compare bar."],
    ["Do you support all cities?", "We currently support 100+ Indian cities and expanding monthly."],
    ["Is payment online?", "This demo is frontend-only. Real payment gateway can be integrated later."]
  ];
  qs("#faqList").innerHTML = faqs.map((f) => `
    <article class="faq-item">
      <button class="faq-question">${f[0]}</button>
      <div class="faq-answer">${f[1]}</div>
    </article>
  `).join("");
  qsa(".faq-question").forEach((q) => q.addEventListener("click", () => q.parentElement.classList.toggle("open")));
}

function setupAuth() {
  const openAuth = (type) => {
    qs("#authContent").innerHTML = `
      <button class="btn btn-ghost close-auth">Close</button>
      <h3>${type === "login" ? "Login" : "Register"}</h3>
      <form id="authForm" class="auth-form">
        ${type === "register" ? `<input id="authName" placeholder="Full Name" /><input id="authPhone" placeholder="Phone Number" />` : ""}
        <input id="authEmail" type="email" placeholder="Email" />
        <input id="authPassword" type="password" placeholder="Password" />
        ${type === "register" ? `<input id="authConfirm" type="password" placeholder="Confirm Password" />` : ""}
        <label><input type="checkbox" id="showPass"/> Show password</label>
        <button class="btn btn-primary" type="submit">${type === "login" ? "Login" : "Create Account"}</button>
      </form>
    `;
    qs("#authModal").classList.remove("hidden");
    qs(".close-auth").addEventListener("click", () => qs("#authModal").classList.add("hidden"));
    qs("#showPass").addEventListener("change", (e) => qsa("#authPassword, #authConfirm").forEach((i) => { if (i) i.type = e.target.checked ? "text" : "password"; }));
    qs("#authForm").addEventListener("submit", (e) => handleAuth(e, type));
  };
  qs("#loginOpenBtn").addEventListener("click", () => openAuth("login"));
  qs("#registerOpenBtn").addEventListener("click", () => openAuth("register"));
}

function handleAuth(e, type) {
  e.preventDefault();
  const email = qs("#authEmail").value.trim();
  const password = qs("#authPassword").value.trim();
  if (!email.includes("@") || password.length < 6) return showToast("Enter valid credentials.");
  if (type === "register") {
    const name = qs("#authName").value.trim();
    const phone = qs("#authPhone").value.trim();
    const confirm = qs("#authConfirm").value.trim();
    if (!name || phone.length < 10 || password !== confirm) return showToast("Please verify registration details.");
    const users = getLS("users", []);
    users.push({ name, phone, email, password });
    setLS("users", users);
    setLS("loggedInUser", { name, phone, email });
    showToast("Registration successful.");
  } else {
    const users = getLS("users", []);
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return showToast("Invalid login. Register first.");
    setLS("loggedInUser", { name: user.name, phone: user.phone, email: user.email });
    showToast("Logged in successfully.");
  }
  qs("#authModal").classList.add("hidden");
  renderDashboard();
}

function addRecentViewed(id) {
  const arr = getLS("recentViewed", []);
  const next = [id, ...arr.filter((x) => x !== id)].slice(0, 6);
  setLS("recentViewed", next);
  renderDashboard();
}

function addRecentSearch(keyword) {
  const arr = getLS("recentSearches", []);
  const next = [keyword, ...arr.filter((x) => x !== keyword)].slice(0, 8);
  setLS("recentSearches", next);
}

function renderDashboard() {
  const bookings = getLS("bookings", []);
  const wishlist = getLS("wishlist", []);
  const viewed = getLS("recentViewed", []);
  const recentSearches = getLS("recentSearches", []);
  const user = getLS("loggedInUser", null);

  qs("#myBookings").innerHTML = bookings.length ? bookings.slice(-5).reverse().map((b) => `<li>${b.photographerName} • ${b.date} • ₹${b.budget}</li>`).join("") : "<li>No bookings yet.</li>";
  qs("#savedPhotographers").innerHTML = wishlist.length ? wishlist.map((id) => `<li>${photographerData.find((p) => p.id === id)?.name || "Photographer"}</li>`).join("") : "<li>No saved photographers.</li>";
  qs("#recentlyViewed").innerHTML = viewed.length ? viewed.map((id) => `<li>${photographerData.find((p) => p.id === id)?.name || "Photographer"}</li>`).join("") : "<li>Nothing viewed yet.</li>";
  qs("#recentSearches").innerHTML = recentSearches.length ? recentSearches.map((s) => `<li>${s}</li>`).join("") : "<li>No recent searches.</li>";
  qs("#profileSettings").innerHTML = user ? `<p><strong>${user.name}</strong></p><p>${user.email}</p><p>${user.phone}</p>` : "<p>Please login to view profile details.</p>";
}

function setupCountdown() {
  const end = new Date();
  end.setDate(end.getDate() + 18);
  setInterval(() => {
    const d = end - new Date();
    const days = Math.max(0, Math.floor(d / 86400000));
    const hours = Math.max(0, Math.floor((d % 86400000) / 3600000));
    const mins = Math.max(0, Math.floor((d % 3600000) / 60000));
    const secs = Math.max(0, Math.floor((d % 60000) / 1000));
    qs("#countdown").innerHTML = `
      <div class="unit"><h3>${days}</h3><p>Days</p></div>
      <div class="unit"><h3>${hours}</h3><p>Hours</p></div>
      <div class="unit"><h3>${mins}</h3><p>Mins</p></div>
      <div class="unit"><h3>${secs}</h3><p>Secs</p></div>
    `;
  }, 1000);
}

function setupForms() {
  qs("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Subscribed to newsletter.");
    e.target.reset();
  });
  qs("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent successfully.");
    e.target.reset();
  });
}

function setupThemeControls() {
  qs("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    setLS("darkMode", document.body.classList.contains("dark"));
  });
  qs("#themePaletteToggle").addEventListener("click", () => qs("#themePalette").classList.toggle("show"));
  qsa(".swatch").forEach((sw) => sw.addEventListener("click", () => {
    document.documentElement.style.setProperty("--accent", sw.dataset.color);
    localStorage.setItem("accentColor", sw.dataset.color);
    showToast("Theme accent updated.");
  }));
}

function setupAiBox() {
  qs("#aiSuggestBtn").addEventListener("click", () => {
    const prompt = qs("#aiPrompt").value.toLowerCase();
    if (!prompt) return showToast("Describe your event first.");
    let recs = photographerData.filter((p) => prompt.includes(p.specialty.toLowerCase().split(" ")[0]));
    if (!recs.length) recs = [...photographerData].sort((a, b) => b.rating - a.rating).slice(0, 3);
    qs("#aiOutput").textContent = `Recommended: ${recs.slice(0, 3).map((r) => `${r.name} (${r.specialty})`).join(", ")}.`;
  });
}

function revealOnScroll() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.18 });
  qsa(".reveal").forEach((el) => obs.observe(el));
}

function setupGlobalEvents() {
  qsa("#cityFilter, #budgetFilter, #ratingFilter, #eventFilter, #sortBy").forEach((el) => el.addEventListener("change", applyFilters));
  qs("#heroSearchBtn").addEventListener("click", () => {
    qs("#cityFilter").value = qs("#citySearch").value.trim();
    qs("#eventFilter").value = qs("#eventSearch").value.trim();
    applyFilters();
    location.hash = "#photographers";
  });
  qs("#backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  qs("#lightboxModal").addEventListener("click", (e) => { if (e.target.id === "lightboxModal") e.currentTarget.classList.add("hidden"); });
  qsa("#profileModal, #bookingModal, #authModal").forEach((m) => m.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) m.classList.add("hidden");
  }));
  qs("#globalSearch").addEventListener("change", (e) => addRecentSearch(e.target.value));
}

function runTestimonialsAuto() {
  qs("#nextTestimonial").addEventListener("click", () => { testimonialIndex = (testimonialIndex + 1) % testimonials.length; renderTestimonials(); });
  qs("#prevTestimonial").addEventListener("click", () => { testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length; renderTestimonials(); });
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonials();
  }, 4200);
}

function init() {
  initTheme();
  typeEffect();
  setupNavbar();
  animateCounters();
  renderSelectOptions();
  renderPhotographers();
  renderCompareBar();
  renderServices();
  renderCities();
  renderTrending();
  renderGallery();
  renderTestimonials();
  renderPricing();
  renderFaq();
  setupAuth();
  renderDashboard();
  setupCountdown();
  setupForms();
  setupThemeControls();
  setupAiBox();
  setupSuggestions();
  setupGlobalEvents();
  runTestimonialsAuto();
  revealOnScroll();
  setTimeout(() => qs("#loader").style.display = "none", 850);
}

window.addEventListener("DOMContentLoaded", init);
