
/* ============================================================
   LearnFlow — Main Application Script
   Auth: https://simple-crud-backend-6o49.onrender.com
   Products: https://fakestoreapi.com/products
   ============================================================ */
   

const API_BASE = "https://simple-crud-backend-6o49.onrender.com/api/v1/auth/register";
const STORE_API = "https://fakestoreapi.com";

/* ── Token helpers ── */
const getToken  = ()    => localStorage.getItem("lf_token");
const getUser   = ()    => JSON.parse(localStorage.getItem("lf_user") || "null");
const setAuth   = (t,u) => { localStorage.setItem("lf_token", t); localStorage.setItem("lf_user", JSON.stringify(u)); };
const clearAuth = ()    => { localStorage.removeItem("lf_token"); localStorage.removeItem("lf_user"); };
const isAuthed  = ()    => !!getToken();

/* ── Toast notification ── */
function showToast(msg, type = "info", duration = 3500) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const t = document.createElement("div");
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity 0.4s"; setTimeout(() => t.remove(), 400); }, duration);
}

/* ── Set error on a form field ── */
function setError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
}
function clearError(id) {
  const el = document.getElementById(id);
  if (el) { el.textContent = ""; el.classList.add("hidden"); }
}

/* ── Set button loading state ── */
function setLoading(btnId, loading, defaultText) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? "Please wait…" : defaultText;
  btn.style.opacity = loading ? "0.7" : "1";
}

/* ── Toggle password visibility ── */
function togglePwd(inputId, eyeId) {
  const inp = document.getElementById(inputId);
  const eye = document.getElementById(eyeId);
  if (!inp) return;
  const isHidden = inp.type === "password";
  inp.type = isHidden ? "text" : "password";
  if (eye) eye.innerHTML = isHidden ? EYE_OFF : EYE_ON;
}

const EYE_ON  = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
const EYE_OFF = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21"/></svg>`;

/* ── Navbar scroll effect ── */
function initNavScroll() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    nav.classList.toggle("navbar-scrolled", window.scrollY > 20);
  });
}

/* ── Mobile menu toggle ── */
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  if (menu) menu.classList.toggle("open");
}

/* ────────────────────────────────────────────────
   AUTH FUNCTIONS
──────────────────────────────────────────────── */

/* SIGNUP */
async function handleSignup(e) {
  e && e.preventDefault();
  clearError("signup-error");

  const name     = document.getElementById("signup-name")?.value.trim();
  const email    = document.getElementById("signup-email")?.value.trim();
  const password = document.getElementById("signup-password")?.value.trim();
  const confirm  = document.getElementById("signup-confirm")?.value.trim();

  if (!name || !email || !password || !confirm) { setError("signup-error", "All fields are required."); return; }
  if (password.length < 6) { setError("signup-error", "Password must be at least 6 characters."); return; }
  if (password !== confirm) { setError("signup-error", "Passwords do not match."); return; }

  setLoading("signup-btn", true, "Sign Up");

  try {
    const res  = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");

    showToast("Account created! Redirecting…", "success");

    if (data.token) {
      setAuth(data.token, data.user || { name, email });
      setTimeout(() => window.location.href = "dashboard.html", 1200);
    } else {
      setTimeout(() => window.location.href = "login.html", 1200);
    }
  } catch (err) {
    setError("signup-error", err.message);
  } finally {
    setLoading("signup-btn", false, "Sign Up");
  }
}

/* LOGIN */
async function handleLogin(e) {
  e && e.preventDefault();
  clearError("login-error");

  const email    = document.getElementById("login-email")?.value.trim();
  const password = document.getElementById("login-password")?.value.trim();

  if (!email || !password) { setError("login-error", "Email and password are required."); return; }

  setLoading("login-btn", true, "Login");

  try {
    const res  = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    setAuth(data.token, data.user || { email });
    showToast("Welcome back! 👋", "success");
    setTimeout(() => window.location.href = "dashboard.html", 900);
  } catch (err) {
    setError("login-error", err.message);
  } finally {
    setLoading("login-btn", false, "Login");
  }
}

/* FORGOT PASSWORD */
async function handleForgot(e) {
  e && e.preventDefault();
  clearError("forgot-error");
  clearError("forgot-success");

  const email = document.getElementById("forgot-email")?.value.trim();
  if (!email) { setError("forgot-error", "Please enter your email."); return; }

  setLoading("forgot-btn", true, "Send Reset Link");

  try {
    const res  = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");

    const successEl = document.getElementById("forgot-success");
    if (successEl) {
      successEl.textContent = "✅ Reset link sent! Check your inbox.";
      successEl.classList.remove("hidden");
    }
    showToast("Reset link sent! Check your email 📩", "success");
  } catch (err) {
    setError("forgot-error", err.message);
  } finally {
    setLoading("forgot-btn", false, "Send Reset Link");
  }
}

/* LOGOUT */
function logout() {
  clearAuth();
  showToast("Logged out successfully", "info");
  setTimeout(() => window.location.href = "login.html", 800);
}

/* ── Guard for protected pages ── */
function requireAuth() {
  if (!isAuthed()) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

/* ── Redirect if already logged in ── */
function redirectIfAuthed() {
  if (isAuthed()) {
    window.location.href = "dashboard.html";
  }
}

/* ────────────────────────────────────────────────
   DASHBOARD — COURSES
──────────────────────────────────────────────── */

/* Category color map */
const CATEGORY_COLORS = {
  "men's clothing":    { bg: "#EDEBFF", text: "#5B4EFF" },
  "women's clothing":  { bg: "#FFF0F0", text: "#F43F5E" },
  "electronics":       { bg: "#E0F2FE", text: "#0369A1" },
  "jewelery":          { bg: "#FEF9C3", text: "#92400E" },
};

function getCatStyle(cat) {
  return CATEGORY_COLORS[cat] || { bg: "#F0FDF4", text: "#166534" };
}

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full)           stars += "★";
    else if (i === full && half) stars += "⯨";
    else                    stars += "☆";
  }
  return stars;
}

function courseCardHTML(p) {
  const cat   = getCatStyle(p.category);
  const price = `$${p.price.toFixed(2)}`;
  const stars = renderStars(p.rating?.rate || 0);
  const count = p.rating?.count || 0;
  return `
    <article class="course-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col"
             onclick="window.location.href='course-detail.html?id=${p.id}'">
      <div class="relative h-48 bg-gray-50 flex items-center justify-center p-6">
        <img src="${p.image}" alt="${p.title}" class="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105">
        <span class="absolute top-3 right-3 tag" style="background:${cat.bg};color:${cat.text}">${p.category}</span>
      </div>
      <div class="p-5 flex flex-col flex-1">
        <h3 class="font-semibold text-sm leading-snug mb-2 line-clamp-2 text-gray-900">${p.title}</h3>
        <p class="text-xs text-gray-400 line-clamp-2 mb-auto">${p.description}</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-accent font-bold text-lg">${price}</span>
          <div class="text-right">
            <div class="stars text-xs">${stars}</div>
            <div class="text-xs text-gray-400">${count} reviews</div>
          </div>
        </div>
      </div>
    </article>`;
}

async function loadCourses(filter = "") {
  const grid  = document.getElementById("courses-grid");
  const count = document.getElementById("course-count");
  if (!grid) return;

  /* skeleton */
  grid.innerHTML = Array(6).fill(`
    <div class="bg-white rounded-2xl overflow-hidden border border-gray-100">
      <div class="skeleton h-48 w-full"></div>
      <div class="p-5 space-y-3">
        <div class="skeleton h-4 w-4/5"></div>
        <div class="skeleton h-3 w-3/5"></div>
        <div class="skeleton h-6 w-2/5"></div>
      </div>
    </div>`).join("");

  try {
    const endpoint = filter ? `${STORE_API}/products/category/${encodeURIComponent(filter)}` : `${STORE_API}/products`;
    const res  = await fetch(endpoint);
    const data = await res.json();

    if (count) count.textContent = `${data.length} courses`;
    grid.innerHTML = data.map(courseCardHTML).join("");
  } catch (err) {
    grid.innerHTML = `<div class="col-span-3 text-center py-16 text-gray-400"><p class="text-5xl mb-4">😕</p><p>Failed to load courses. Please try again.</p></div>`;
    console.error(err);
  }
}

async function loadCategories() {
  const wrap = document.getElementById("cat-filters");
  if (!wrap) return;
  try {
    const res  = await fetch(`${STORE_API}/products/categories`);
    const cats = await res.json();
    wrap.innerHTML = `<button class="tag cursor-pointer font-semibold px-4 py-2 cat-btn active-cat" style="background:#EDEBFF;color:#5B4EFF" data-cat="">All</button>` +
      cats.map(c => {
        const s = getCatStyle(c);
        return `<button class="tag cursor-pointer font-semibold px-4 py-2 cat-btn" style="background:${s.bg};color:${s.text}" data-cat="${c}">${c}</button>`;
      }).join("");

    wrap.querySelectorAll(".cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        wrap.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active-cat"));
        btn.classList.add("active-cat");
        loadCourses(btn.dataset.cat);
      });
    });
  } catch (e) { console.error(e); }
}

/* ────────────────────────────────────────────────
   COURSE DETAIL
──────────────────────────────────────────────── */
async function loadCourseDetail() {
  const container = document.getElementById("course-detail-container");
  if (!container) return;

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) { window.location.href = "dashboard.html"; return; }

  container.innerHTML = `<div class="flex justify-center py-20"><div class="skeleton w-16 h-16 rounded-full"></div></div>`;

  try {
    const res  = await fetch(`${STORE_API}/products/${id}`);
    const p    = await res.json();
    const cat  = getCatStyle(p.category);
    const stars = renderStars(p.rating?.rate || 0);

    container.innerHTML = `
      <div class="max-w-5xl mx-auto fade-up">
        <button onclick="window.location.href='dashboard.html'"
                class="flex items-center gap-2 text-accent font-semibold mb-8 hover:gap-3 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Back to Courses
        </button>

        <div class="grid md:grid-cols-2 gap-10">
          <div class="bg-white rounded-3xl p-10 flex items-center justify-center border border-gray-100 shadow-sm min-h-80">
            <img src="${p.image}" alt="${p.title}" class="max-h-72 max-w-full object-contain">
          </div>

          <div class="flex flex-col justify-center">
            <span class="tag mb-4 w-fit" style="background:${cat.bg};color:${cat.text}">${p.category}</span>
            <h1 class="text-2xl md:text-3xl font-bold mb-4 leading-snug">${p.title}</h1>
            <p class="text-gray-500 leading-relaxed mb-6">${p.description}</p>

            <div class="flex items-center gap-4 mb-6">
              <div>
                <div class="stars text-lg">${stars}</div>
                <div class="text-sm text-gray-400">${p.rating?.rate} / 5 · ${p.rating?.count} reviews</div>
              </div>
            </div>

            <dl class="grid grid-cols-2 gap-4 mb-8">
              <div class="bg-gray-50 rounded-xl p-4">
                <dt class="text-xs text-gray-400 uppercase tracking-wide mb-1">Price</dt>
                <dd class="text-2xl font-bold text-accent">$${p.price.toFixed(2)}</dd>
              </div>
              <div class="bg-gray-50 rounded-xl p-4">
                <dt class="text-xs text-gray-400 uppercase tracking-wide mb-1">Students</dt>
                <dd class="text-2xl font-bold text-ink">${p.rating?.count || 0}</dd>
              </div>
            </dl>

            <button class="btn-primary w-full justify-center text-center text-base py-4">
              Enroll Now — $${p.price.toFixed(2)}
            </button>
          </div>
        </div>
      </div>`;
  } catch (err) {
    container.innerHTML = `<div class="text-center py-20 text-gray-400"><p class="text-5xl mb-4">😕</p><p>Failed to load course details.</p></div>`;
  }
}

/* ────────────────────────────────────────────────
   USER UI HELPERS
──────────────────────────────────────────────── */
function populateUserUI() {
  const user = getUser();
  if (!user) return;
  const nameEl   = document.getElementById("user-name");
  const emailEl  = document.getElementById("user-email");
  const initEl   = document.getElementById("user-initial");
  const avatarEl = document.getElementById("user-avatar");
  if (nameEl)   nameEl.textContent  = user.name  || user.email?.split("@")[0] || "User";
  if (emailEl)  emailEl.textContent = user.email || "";
  if (initEl)   initEl.textContent  = (user.name || user.email || "U")[0].toUpperCase();
  if (avatarEl) avatarEl.textContent = (user.name || user.email || "U")[0].toUpperCase();
}



//colors and font landing page
tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink:       '#0D0D1A',
            surface:   '#F7F7FB',
            accent:    '#5B4EFF',
            'accent-lt':'#EDEBFF',
            gold:      '#F5A623',
            emerald:   '#10B981',
            border:    '#E3E3EA',
            muted:     '#6B7280',
          },
          fontFamily: {
            head: ['Clash Display','Syne','sans-serif'],
            body: ['Cabinet Grotesk','DM Sans','sans-serif'],
          }
        }
      }
    };

//colors and font for login page
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink:'#0D0D1A', surface:'#F7F7FB', accent:'#5B4EFF',
            'accent-lt':'#EDEBFF', gold:'#F5A623', border:'#E3E3EA', muted:'#6B7280',
          },
          fontFamily: { head:['Clash Display','sans-serif'], body:['Cabinet Grotesk','sans-serif'] }
        }
      }
    };

//colors and font for signup-page
 tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink:'#0D0D1A', surface:'#F7F7FB', accent:'#5B4EFF',
            'accent-lt':'#EDEBFF', gold:'#F5A623', border:'#E3E3EA', muted:'#6B7280',
          },
          fontFamily: { head:['Clash Display','sans-serif'], body:['Cabinet Grotesk','sans-serif'] }
        }
      }
    };

    // colors and fonts for forgot PW page
     tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink:'#0D0D1A', surface:'#F7F7FB', accent:'#5B4EFF',
            'accent-lt':'#EDEBFF', gold:'#F5A623', border:'#E3E3EA', muted:'#6B7280', emerald:'#10B981',
          },
          fontFamily: { head:['Clash Display','sans-serif'], body:['Cabinet Grotesk','sans-serif'] }
        }
      }
    };

//color and font for dashboad
 tailwind.config = {
      theme: {
        extend: {
          colors: {
            ink:'#0D0D1A', 'ink-soft':'#1E1E2F', surface:'#F7F7FB', accent:'#5B4EFF',
            'accent-lt':'#EDEBFF', gold:'#F5A623', emerald:'#10B981', rose:'#F43F5E',
            border:'#E3E3EA', muted:'#6B7280',
          },
          fontFamily: { head:['Clash Display','sans-serif'], body:['Cabinet Grotesk','sans-serif'] }
        }
      }
    };

