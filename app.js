const CLOUD_NAME = "dvpevjis5";
const UPLOAD_PRESET = "store_unsigned";
const STORAGE_KEY = "pulsegrid_media_v1";
const USER_STATE_KEY = "pulsegrid_user_state_v1";
const OFFLINE_CACHE_KEY = "pulsegrid_offline_tracks_v1";
const CODES_KEY = "pulsegrid_activation_codes_v1";
const FIRESTORE_COLLECTION = "pulsegrid";
const FIRESTORE_DOC = "catalog";
const FIRESTORE_CODES_DOC = "activation_codes";
const WHATSAPP_PHONE = "0980902078";
const DEFAULT_LOGO_SRC = "logo.jpg";

const GUEST_TRIAL_MS = 15 * 60 * 1000; // 15 minutos de prueba en modo invitado

const firebaseConfig = {
  apiKey: "AIzaSyCOzTgyw5GqN9OeGvot45rqXAcjs5w848M",
  authDomain: "pc-recarga-77d05.firebaseapp.com",
  projectId: "pc-recarga-77d05",
  storageBucket: "pc-recarga-77d05.firebasestorage.app",
  messagingSenderId: "381158278092",
  appId: "1:381158278092:web:7c412045942c9b85e11369",
  measurementId: "G-X2DVSC98RB"
};

let firebaseAuth = null;
let firestoreDb = null;
let authListenerBound = false;

if (window.firebase) {
  const appInstance = firebase.apps.length
    ? firebase.app()
    : firebase.initializeApp(firebaseConfig);
  if (typeof appInstance.auth === "function") {
    firebaseAuth = appInstance.auth();
  }
  if (typeof appInstance.firestore === "function") {
    firestoreDb = appInstance.firestore();
  }
}

const audioPlayer = document.getElementById("audioPlayer");
const videoPlayer = document.getElementById("videoPlayer");
const mediaBox = document.getElementById("mediaBox");
const musicArtwork = document.getElementById("musicArtwork");
const fsBtn = document.getElementById("fsBtn");

const homeView = document.getElementById("homeView");
const libraryView = document.getElementById("libraryView");
const playerView = document.getElementById("playerView");
const sidebar = document.getElementById("sidebar");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const homeLogoBtn = document.getElementById("homeLogoBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const toggleVisualBtn = document.getElementById("toggleVisualBtn");
const pillAudioMode = document.getElementById("pillAudioMode");
const pillVideoMode = document.getElementById("pillVideoMode");
const openPlayerFromBar = document.getElementById("openPlayerFromBar");
const bottomPlayer = document.querySelector(".bottom-player");
const playerStageGrid = document.querySelector(".player-stage-grid");
const searchBoxWrap = document.getElementById("searchBoxWrap");
const playAllQuickBtn = document.getElementById("playAllQuickBtn");

const openPlansTopBtn = document.getElementById("openPlansTopBtn");
const openPlansSidebarBtn = document.getElementById("openPlansSidebarBtn");
const chipOpenPlans = document.getElementById("chipOpenPlans");
const chipOpenLibrary = document.getElementById("chipOpenLibrary");
const sessionBtn = document.getElementById("sessionBtn");
const sessionBtnText = document.getElementById("sessionBtnText");
const topProfileAvatar = document.getElementById("topProfileAvatar");
const proUploadControls = document.getElementById("proUploadControls");

// Subpantalla Crear Cuenta / Iniciar Sesión
const authSheetModal = document.getElementById("authSheetModal");
const authSheetTitle = document.getElementById("authSheetTitle");
const closeAuthSheetBtn = document.getElementById("closeAuthSheetBtn");
const tabRegisterBtn = document.getElementById("tabRegisterBtn");
const tabLoginBtn = document.getElementById("tabLoginBtn");
const authEmailInput = document.getElementById("authEmailInput");
const authPasswordInput = document.getElementById("authPasswordInput");
const authNoticeBox = document.getElementById("authNoticeBox");
const authErrorBox = document.getElementById("authErrorBox");
const resendVerifyBtn = document.getElementById("resendVerifyBtn");
const submitAuthBtn = document.getElementById("submitAuthBtn");

// Modal Perfil de Usuario
const userProfileSheetModal = document.getElementById("userProfileSheetModal");
const closeProfileSheetBtn = document.getElementById("closeProfileSheetBtn");
const closeProfileSheetActionBtn = document.getElementById("closeProfileSheetActionBtn");
const profileEmailField = document.getElementById("profileEmailField");
const profileUsernameField = document.getElementById("profileUsernameField");
const profileUsernameHint = document.getElementById("profileUsernameHint");
const saveProfileUsernameBtn = document.getElementById("saveProfileUsernameBtn");
const profileActiveSessionField = document.getElementById("profileActiveSessionField");
const profileLogoutBtn = document.getElementById("profileLogoutBtn");

// Subpantalla Canjear Código Pro
const redeemProModal = document.getElementById("redeemProModal");
const closeRedeemProBtn = document.getElementById("closeRedeemProBtn");
const cancelRedeemProBtn = document.getElementById("cancelRedeemProBtn");
const redeemCodeInput = document.getElementById("redeemCodeInput");
const redeemStatusBox = document.getElementById("redeemStatusBox");
const confirmRedeemProBtn = document.getElementById("confirmRedeemProBtn");

const planProfileAvatar = document.getElementById("planProfileAvatar");
const planProfileName = document.getElementById("planProfileName");
const planProfileEmail = document.getElementById("planProfileEmail");
const basicPlanStatusBadge = document.getElementById("basicPlanStatusBadge");
const proPlanStatusBadge = document.getElementById("proPlanStatusBadge");

const plansModal = document.getElementById("plansModal");
const closePlansBtn = document.getElementById("closePlansBtn");
const sessionStatusBanner = document.getElementById("sessionStatusBanner");
const openAuthFromPlanBtn = document.getElementById("openAuthFromPlanBtn");
const logoutSessionBtn = document.getElementById("logoutSessionBtn");
const activateProDemoBtn = document.getElementById("activateProDemoBtn");

const guestBreakModal = document.getElementById("guestBreakModal");
const guestCountdownBadge = document.getElementById("guestCountdownBadge");
const breakOpenAuthBtn = document.getElementById("breakOpenAuthBtn");
const breakCloseBtn = document.getElementById("breakCloseBtn");

const newPlaylistInput = document.getElementById("newPlaylistInput");
const createPlaylistBtn = document.getElementById("createPlaylistBtn");
const libTabLiked = document.getElementById("libTabLiked");
const libTabPlaylists = document.getElementById("libTabPlaylists");
const libTabOffline = document.getElementById("libTabOffline");
const playlistsBar = document.getElementById("playlistsBar");
const libraryItemsGrid = document.getElementById("libraryItemsGrid");
const playerLikeBtn = document.getElementById("playerLikeBtn");
const playerDownloadBtn = document.getElementById("playerDownloadBtn");

const uploadModal = document.getElementById("uploadModal");
const modalTitle = document.getElementById("modalTitle");
const labelTrackName = document.getElementById("labelTrackName");
const uploadQueueCounter = document.getElementById("uploadQueueCounter");
const duplicateWarning = document.getElementById("duplicateWarning");
const inputTrackName = document.getElementById("inputTrackName");
const inputAuthorName = document.getElementById("inputAuthorName");
const uploadProgressWrap = document.getElementById("uploadProgressWrap");
const uploadProgressText = document.getElementById("uploadProgressText");
const uploadProgressPercent = document.getElementById("uploadProgressPercent");
const uploadProgressFill = document.getElementById("uploadProgressFill");
const cancelUploadBtn = document.getElementById("cancelUploadBtn");
const confirmUploadBtn = document.getElementById("confirmUploadBtn");

const musicFileInput = document.getElementById("musicFileInput");
const videoFileInput = document.getElementById("videoFileInput");
const attachVideoInput = document.getElementById("attachVideoInput");
const searchInput = document.getElementById("searchInput");
const cardsGrid = document.getElementById("cardsGrid");
const quickPickList = document.getElementById("quickPickList");
const upNextList = document.getElementById("upNextList");
const sectionHeading = document.getElementById("sectionHeading");
const homeCount = document.getElementById("homeCount");
const upNextSubtitle = document.getElementById("upNextSubtitle");

const nowTitle = document.getElementById("nowTitle");
const nowArtist = document.getElementById("nowArtist");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const loopBtn = document.getElementById("loopBtn");
const seekBar = document.getElementById("seekBar");
const volBar = document.getElementById("volBar");
const curTime = document.getElementById("curTime");
const durTime = document.getElementById("durTime");
const bThumb = document.getElementById("bThumb");
const bTitle = document.getElementById("bTitle");
const bType = document.getElementById("bType");
const eqRow = document.getElementById("eqRow");

const eqBars = Array.from({ length: 14 }, () => {
  const b = document.createElement("div");
  b.className = "eq-bar";
  eqRow.appendChild(b);
  return b;
});

const setupToast = document.createElement("div");
setupToast.id = "setupToast";
setupToast.style.cssText =
  "position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99;background:#121212;color:#ffffff;border:1px solid #ffffff;padding:8px 14px;border-radius:999px;font-size:0.8rem;font-weight:700;display:none;max-width:92vw;text-align:center;";
document.body.appendChild(setupToast);

const bgOpenBtn = document.createElement("button");
bgOpenBtn.id = "bgOpenBtn";
bgOpenBtn.type = "button";
bgOpenBtn.textContent = "Abrir reproductor en segundo plano";
bgOpenBtn.style.cssText =
  "margin-top:10px;width:100%;padding:10px 14px;border-radius:10px;border:1px solid #ffffff;background:#141414;color:#ffffff;font-size:0.84rem;font-weight:700;cursor:pointer;";

const nowPlayingBanner = document.querySelector(".now-playing-banner");
if (nowPlayingBanner) {
  nowPlayingBanner.appendChild(bgOpenBtn);
}

let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let userState = JSON.parse(
  localStorage.getItem(USER_STATE_KEY) ||
    JSON.stringify({
      loggedInGoogle: false,
      googleName: "",
      customUsername: "",
      googleEmail: "",
      googlePhoto: DEFAULT_LOGO_SRC,
      isPro: false,
      proPlanLabel: "",
      proExpiresAt: 0,
      guestTrialStart: Date.now(),
      guestListeningMs: 0,
      likedIds: [],
      playlists: [{ id: "default_favs", name: "Mis favoritos", trackIds: [] }]
    })
);
if (!userState.guestTrialStart) userState.guestTrialStart = Date.now();
if (typeof userState.guestListeningMs !== "number") userState.guestListeningMs = 0;
if (typeof userState.customUsername !== "string") userState.customUsername = "";
if (!Array.isArray(userState.likedIds)) userState.likedIds = [];
if (!Array.isArray(userState.playlists)) userState.playlists = [];

let offlineTracks = JSON.parse(localStorage.getItem(OFFLINE_CACHE_KEY) || "{}");

let pendingQueue = [];
let totalBatchCount = 0;
let isUploading = false;
let targetAttachItemId = null;

let currentIdx = -1;
let activeFilter = "all";
let searchQuery = "";
let shuffle = false;
let loop = false;
let showArtworkMode = false;
let isSeeking = false;
let eqTimer = null;
let lastTrustedTime = 0;
let wasPlayingBeforeBackground = false;
let bgKeepAliveTimer = null;
let toastTimer = null;
let resizeTimer = null;
let hasShownInitialSetupToast = false;
let activeSessionSeconds = 0;

let activeLibTab = "liked";
let activePlaylistId = userState.playlists[0]?.id || null;
let guestBreakActive = false;
let breakCountdownTimer = null;
let lastTickAt = Date.now();
let authSheetMode = "register"; // "register" | "login"

function applyAvatarElement(imgEl, photoUrl) {
  if (!imgEl) return;
  imgEl.src = photoUrl || DEFAULT_LOGO_SRC;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = DEFAULT_LOGO_SRC;
  };
  imgEl.classList.remove("hidden");
}

function checkProExpiration() {
  if (userState.isPro && userState.proExpiresAt && Date.now() > userState.proExpiresAt) {
    userState.isPro = false;
    userState.proPlanLabel = "";
    userState.proExpiresAt = 0;
    localStorage.setItem(USER_STATE_KEY, JSON.stringify(userState));
  }
}

function syncPlanUploadAccess() {
  const isPro = Boolean(userState.isPro);
  document.body.classList.toggle("is-pro-plan", isPro);
  if (proUploadControls) {
    proUploadControls.classList.toggle("hidden", !isPro);
  }
}

function saveUserState() {
  localStorage.setItem(USER_STATE_KEY, JSON.stringify(userState));
  syncPlanUploadAccess();
  renderSessionUI();
  updatePlayerChrome();
  renderHomeGrid();
}

function bindFirebaseAuthPersistence() {
  if (!firebaseAuth || authListenerBound) return;
  authListenerBound = true;

  if (firebase.auth && firebase.auth.Auth && firebase.auth.Auth.Persistence) {
    firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
  }

  firebaseAuth.onAuthStateChanged(async (currentUser) => {
    if (!currentUser) return;
    try {
      await currentUser.reload();
    } catch (_) {}

    const freshUser = firebaseAuth.currentUser || currentUser;
    if (freshUser && freshUser.emailVerified) {
      const cleanEmail = (freshUser.email || userState.googleEmail || "").toLowerCase();
      const savedUser = (userState.customUsername || "").trim();

      userState.loggedInGoogle = true;
      if (cleanEmail) userState.googleEmail = cleanEmail;
      userState.googleName =
        savedUser ||
        freshUser.displayName ||
        userState.googleName ||
        (cleanEmail ? cleanEmail.split("@")[0] : "Usuario");
      userState.googlePhoto = freshUser.photoURL || userState.googlePhoto || DEFAULT_LOGO_SRC;

      guestBreakActive = false;
      clearInterval(breakCountdownTimer);
      if (guestBreakModal) guestBreakModal.classList.add("hidden");
      if (authSheetModal) authSheetModal.classList.add("hidden");

      localStorage.setItem(USER_STATE_KEY, JSON.stringify(userState));
      syncPlanUploadAccess();
      renderSessionUI();
      updatePlayerChrome();
      renderHomeGrid();
    }
  });
}

function showSetupStatus(msg, isError = false) {
  setupToast.textContent = msg;
  setupToast.style.borderColor = isError ? "#ff3b5c" : "#ffffff";
  setupToast.style.color = isError ? "#ff8fa3" : "#ffffff";
  setupToast.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    setupToast.style.display = "none";
  }, 2600);
}

function formatHms(totalSec) {
  const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
  const hrs = String(Math.floor(safe / 3600)).padStart(2, "0");
  const mins = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function syncProfileModalFields() {
  if (!userProfileSheetModal) return;
  const hasSession = Boolean(userState.loggedInGoogle || userState.isPro);
  profileEmailField.value = hasSession ? (userState.googleEmail || "") : "";

  const createdUser = (userState.customUsername || "").trim();
  if (createdUser) {
    profileUsernameField.value = createdUser;
    profileUsernameHint.textContent = "Usuario creado";
    profileUsernameHint.style.color = "#39ff14";
  } else {
    profileUsernameField.value = "";
    profileUsernameHint.textContent = "DEBE CREARLO";
    profileUsernameHint.style.color = "#ff8fa3";
  }

  profileActiveSessionField.value = hasSession ? formatHms(activeSessionSeconds) : "00:00:00";
}

function openUserProfileModal() {
  syncProfileModalFields();
  userProfileSheetModal.classList.remove("hidden");
  if (!(userState.customUsername || "").trim()) {
    profileUsernameField.focus();
  }
}

function closeUserProfileModal() {
  if (!userProfileSheetModal) return;
  userProfileSheetModal.classList.add("hidden");
}

function saveCustomUsername() {
  const cleanName = (profileUsernameField?.value || "").trim();
  if (!cleanName) {
    profileUsernameHint.textContent = "DEBE CREARLO";
    profileUsernameHint.style.color = "#ff8fa3";
    showSetupStatus("Debes crear un nombre de usuario", true);
    return;
  }
  userState.customUsername = cleanName;
  userState.googleName = cleanName;
  saveUserState();
  syncProfileModalFields();
  showSetupStatus(`Usuario "${cleanName}" guardado`);
}

function renderSessionUI() {
  checkProExpiration();
  syncPlanUploadAccess();

  const createdUser = (userState.customUsername || "").trim();
  const displayName =
    createdUser ||
    userState.googleName ||
    (userState.googleEmail ? userState.googleEmail.split("@")[0] : "Usuario");

  if (userState.loggedInGoogle) {
    applyAvatarElement(topProfileAvatar, userState.googlePhoto || DEFAULT_LOGO_SRC);
    applyAvatarElement(planProfileAvatar, userState.googlePhoto || DEFAULT_LOGO_SRC);
    planProfileName.textContent = createdUser ? displayName : "USUARIO: DEBE CREARLO";
    planProfileEmail.textContent = `${userState.googleEmail} · Correo verificado`;
  } else {
    topProfileAvatar.classList.add("hidden");
    planProfileAvatar.classList.add("hidden");
    planProfileName.textContent = "Cuenta no iniciada";
    planProfileEmail.textContent = "Crea una cuenta o inicia sesión para mostrar tu perfil";
  }

  if (basicPlanStatusBadge) {
    basicPlanStatusBadge.textContent = "ACTIVO";
    basicPlanStatusBadge.style.background = "#162b16";
    basicPlanStatusBadge.style.color = "#39ff14";
    basicPlanStatusBadge.style.borderColor = "#39ff14";
  }

  if (proPlanStatusBadge) {
    if (userState.isPro) {
      proPlanStatusBadge.textContent = `ACTIVO (${userState.proPlanLabel || "Pro"})`;
      proPlanStatusBadge.style.background = "#162b16";
      proPlanStatusBadge.style.color = "#39ff14";
      proPlanStatusBadge.style.borderColor = "#39ff14";
    } else {
      proPlanStatusBadge.textContent = "NO ACTIVO";
      proPlanStatusBadge.style.background = "#262626";
      proPlanStatusBadge.style.color = "#cccccc";
      proPlanStatusBadge.style.borderColor = "#444";
    }
  }

  const hasActiveSession = Boolean(userState.loggedInGoogle || userState.isPro);

  if (openAuthFromPlanBtn) {
    if (hasActiveSession) {
      openAuthFromPlanBtn.textContent = "Sesión Activa";
      openAuthFromPlanBtn.disabled = true;
      openAuthFromPlanBtn.style.opacity = "0.65";
      openAuthFromPlanBtn.style.cursor = "not-allowed";
      openAuthFromPlanBtn.style.borderColor = "#39ff14";
      openAuthFromPlanBtn.style.color = "#39ff14";
    } else {
      openAuthFromPlanBtn.textContent = "Crear cuenta / Iniciar sesión";
      openAuthFromPlanBtn.disabled = false;
      openAuthFromPlanBtn.style.opacity = "1";
      openAuthFromPlanBtn.style.cursor = "pointer";
      openAuthFromPlanBtn.style.borderColor = "";
      openAuthFromPlanBtn.style.color = "";
    }
  }

  if (logoutSessionBtn) {
    logoutSessionBtn.classList.toggle("hidden", !hasActiveSession);
  }

  if (userState.isPro) {
    const labelSuffix = userState.proPlanLabel ? ` · ${userState.proPlanLabel}` : "";
    sessionBtnText.textContent = `✔ PRO${labelSuffix}`;
    sessionBtn.className = "session-btn pro-active";
  } else if (userState.loggedInGoogle) {
    sessionBtnText.textContent = `${displayName} · Básico Activo`;
    sessionBtn.className = "session-btn logged-in";
  } else {
    sessionBtnText.textContent = "Invitado · Básico Activo";
    sessionBtn.className = "session-btn";
  }

  const remainingMin = Math.max(
    0,
    Math.ceil((GUEST_TRIAL_MS - userState.guestListeningMs) / 60000)
  );

  if (userState.isPro) {
    const expText = userState.proExpiresAt
      ? ` · Vence: ${new Date(userState.proExpiresAt).toLocaleDateString()}`
      : "";
    sessionStatusBanner.innerHTML = `Plan Básico: <strong>ACTIVO</strong> · Plan Pro: <strong>ACTIVO (${userState.proPlanLabel || "Pro"} · ✔ Verificado)${expText}</strong>`;
  } else if (userState.loggedInGoogle) {
    sessionStatusBanner.innerHTML = `Plan Básico: <strong>ACTIVO</strong> · Cuenta verificada: <strong>${userState.googleEmail}</strong> · Sin interrupciones.`;
  } else {
    sessionStatusBanner.innerHTML = `Plan Básico: <strong>ACTIVO</strong> (Modo Invitado · Prueba restante: <strong>${remainingMin} min</strong> de 15 min). Pago Pro WhatsApp: <strong>${WHATSAPP_PHONE}</strong>.`;
  }
}

function setAuthSheetMode(mode) {
  authSheetMode = mode;
  const isRegister = mode === "register";
  tabRegisterBtn.classList.toggle("active", isRegister);
  tabLoginBtn.classList.toggle("active", !isRegister);
  authSheetTitle.textContent = isRegister ? "Crear cuenta" : "Iniciar sesión";
  submitAuthBtn.textContent = isRegister ? "Crear cuenta" : "Iniciar sesión";
  authErrorBox.textContent = "";
}

function openAuthSubscreen(defaultMode = "register") {
  setAuthSheetMode(defaultMode);
  authNoticeBox.classList.add("hidden");
  authNoticeBox.textContent = "";
  resendVerifyBtn.classList.add("hidden");
  submitAuthBtn.disabled = false;
  if (userState.googleEmail) {
    authEmailInput.value = userState.googleEmail;
  }
  authSheetModal.classList.remove("hidden");
  authEmailInput.focus();
}

function closeAuthSubscreen() {
  authSheetModal.classList.add("hidden");
}

function mapFirebaseAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/email-already-in-use") {
    return "Este correo ya está registrado. Cambia a Iniciar sesión.";
  }
  if (code === "auth/invalid-email") {
    return "El formato del correo no es válido.";
  }
  if (code === "auth/weak-password") {
    return "La contraseña debe tener al menos 6 caracteres.";
  }
  if (
    code === "auth/user-not-found" ||
    code === "auth/wrong-password" ||
    code === "auth/invalid-credential"
  ) {
    return "Correo o contraseña incorrectos.";
  }
  if (code === "auth/too-many-requests") {
    return "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.";
  }
  return err?.message || "No se pudo completar la operación.";
}

async function handleAuthSubmit() {
  const email = authEmailInput.value.trim().toLowerCase();
  const password = authPasswordInput.value;

  authErrorBox.textContent = "";

  if (!email || !password) {
    authErrorBox.textContent = "Ingresa tu correo y contraseña.";
    return;
  }
  if (password.length < 6) {
    authErrorBox.textContent = "La contraseña debe tener al menos 6 caracteres.";
    return;
  }
  if (!firebaseAuth) {
    authErrorBox.textContent = "Servicio de autenticación no disponible.";
    return;
  }

  submitAuthBtn.disabled = true;
  submitAuthBtn.textContent =
    authSheetMode === "register" ? "Creando cuenta..." : "Verificando...";

  try {
    if (authSheetMode === "register") {
      const cred = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      if (cred.user) {
        await cred.user.sendEmailVerification();
      }
      await firebaseAuth.signOut();

      setAuthSheetMode("login");
      authPasswordInput.value = "";
      authNoticeBox.innerHTML =
        `Verifica que es tu correo con un link que estará en <strong>spam de Gmail</strong> (${email}). Una vez verificado, vuelve a ingresar tus datos en <strong>Iniciar sesión</strong>.`;
      authNoticeBox.classList.remove("hidden");
      resendVerifyBtn.classList.remove("hidden");
    } else {
      if (firebase.auth && firebase.auth.Auth && firebase.auth.Auth.Persistence) {
        await firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
      }

      const cred = await firebaseAuth.signInWithEmailAndPassword(email, password);
      if (cred.user) {
        await cred.user.reload();
      }
      const verifiedUser = firebaseAuth.currentUser;

      if (!verifiedUser || !verifiedUser.emailVerified) {
        authNoticeBox.innerHTML =
          `Tu correo aún no está verificado. Revisa la carpeta de <strong>spam de Gmail</strong> (${email}), abre el link de verificación y vuelve a ingresar tus datos en <strong>Iniciar sesión</strong>.`;
        authNoticeBox.classList.remove("hidden");
        resendVerifyBtn.classList.remove("hidden");
        submitAuthBtn.disabled = false;
        submitAuthBtn.textContent = "Iniciar sesión";
        return;
      }

      const cleanEmail = (verifiedUser.email || email).toLowerCase();
      const savedUser = (userState.customUsername || "").trim();

      userState.loggedInGoogle = true;
      userState.googleEmail = cleanEmail;
      userState.googleName =
        savedUser || verifiedUser.displayName || cleanEmail.split("@")[0] || "Usuario";
      userState.googlePhoto = verifiedUser.photoURL || DEFAULT_LOGO_SRC;
      activeSessionSeconds = 0;

      guestBreakActive = false;
      clearInterval(breakCountdownTimer);
      guestBreakModal.classList.add("hidden");
      closeAuthSubscreen();
      saveUserState();
      showSetupStatus("Correo verificado · Sesión iniciada · Plan Básico ACTIVO");
    }
  } catch (err) {
    authErrorBox.textContent = mapFirebaseAuthError(err);
  } finally {
    submitAuthBtn.disabled = false;
    submitAuthBtn.textContent =
      authSheetMode === "register" ? "Crear cuenta" : "Iniciar sesión";
  }
}

async function handleResendVerificationLink() {
  const email = authEmailInput.value.trim().toLowerCase();
  const password = authPasswordInput.value;
  authErrorBox.textContent = "";

  if (!email || !password) {
    authErrorBox.textContent = "Ingresa tu correo y contraseña para reenviar el link.";
    return;
  }
  if (!firebaseAuth) return;

  resendVerifyBtn.disabled = true;
  try {
    const cred = await firebaseAuth.signInWithEmailAndPassword(email, password);
    if (cred.user && !cred.user.emailVerified) {
      await cred.user.sendEmailVerification();
      await firebaseAuth.signOut();
      authNoticeBox.innerHTML =
        `Link reenviado a <strong>${email}</strong>. Revisa tu bandeja o la carpeta <strong>spam de Gmail</strong> y luego ingresa tus datos en <strong>Iniciar sesión</strong>.`;
      authNoticeBox.classList.remove("hidden");
    } else if (cred.user && cred.user.emailVerified) {
      await handleAuthSubmit();
    }
  } catch (err) {
    authErrorBox.textContent = mapFirebaseAuthError(err);
  } finally {
    resendVerifyBtn.disabled = false;
  }
}

async function handleLogoutSession() {
  try {
    if (firebaseAuth && typeof firebaseAuth.signOut === "function") {
      await firebaseAuth.signOut();
    }
  } catch (_) {}

  activeSessionSeconds = 0;
  userState.loggedInGoogle = false;
  userState.googleName = "";
  userState.customUsername = "";
  userState.googleEmail = "";
  userState.googlePhoto = DEFAULT_LOGO_SRC;
  userState.guestListeningMs = 0;

  saveUserState();
  openAuthSubscreen("login");
  showSetupStatus("Sesión cerrada. Ingresa con otra cuenta.");
}

function openPlansModal() {
  renderSessionUI();
  plansModal.classList.remove("hidden");
}

function closePlansModal() {
  plansModal.classList.add("hidden");
}

function setRedeemStatus(text, state) {
  if (!redeemStatusBox) return;
  redeemStatusBox.classList.remove("hidden");
  redeemStatusBox.textContent = text;

  if (state === "verifying") {
    redeemStatusBox.style.background = "#1e1e1e";
    redeemStatusBox.style.color = "#ffffff";
    redeemStatusBox.style.border = "1px solid #888888";
  } else if (state === "invalid") {
    redeemStatusBox.style.background = "#2b1217";
    redeemStatusBox.style.color = "#ff6b81";
    redeemStatusBox.style.border = "1px solid #ff3b5c";
  } else if (state === "valid") {
    redeemStatusBox.style.background = "#142614";
    redeemStatusBox.style.color = "#39ff14";
    redeemStatusBox.style.border = "1px solid #39ff14";
  }
}

function openRedeemProModal() {
  if (!redeemProModal) return;
  redeemCodeInput.value = "";
  redeemCodeInput.disabled = false;
  confirmRedeemProBtn.disabled = false;
  confirmRedeemProBtn.textContent = "Verificar código";
  redeemStatusBox.classList.add("hidden");
  redeemStatusBox.textContent = "";
  redeemProModal.classList.remove("hidden");
  redeemCodeInput.focus();
}

function closeRedeemProModal() {
  if (!redeemProModal) return;
  redeemProModal.classList.add("hidden");
}

function activateProPlan() {
  openRedeemProModal();
}

function isProCodeExhausted(entry) {
  if (!entry) return true;
  if (entry.usageMode === "unlimited") return false;
  const maxUses = Number(entry.maxUses || 1);
  const usedCount = Number(entry.usedCount || (entry.used ? 1 : 0));
  return usedCount >= maxUses;
}

function verifyAndRedeemProCode() {
  const code = (redeemCodeInput?.value || "").trim().toUpperCase();
  if (!code) {
    setRedeemStatus("CODIGO INVALIDO", "invalid");
    return;
  }

  redeemCodeInput.disabled = true;
  confirmRedeemProBtn.disabled = true;
  setRedeemStatus("VERIFICANDO CODIGO", "verifying");

  setTimeout(() => {
    let codesMap = {};
    try {
      codesMap = JSON.parse(localStorage.getItem(CODES_KEY) || "{}");
    } catch (_) {
      codesMap = {};
    }

    const entry = codesMap[code];
    if (!entry || isProCodeExhausted(entry)) {
      setRedeemStatus("CODIGO INVALIDO", "invalid");
      redeemCodeInput.disabled = false;
      confirmRedeemProBtn.disabled = false;
      redeemCodeInput.focus();
      return;
    }

    const days = entry.days || (entry.duration === "1y" ? 365 : 30);
    const planLabel = entry.label || (days === 365 ? "1 Año" : "1 Mes");
    const expiresAt = Date.now() + days * 24 * 60 * 60 * 1000;

    if (!userState.loggedInGoogle) {
      userState.loggedInGoogle = true;
      if (!userState.googleEmail) userState.googleEmail = "usuario@gmail.com";
      if (!userState.googleName) userState.googleName = userState.customUsername || "Usuario";
      if (!userState.googlePhoto) userState.googlePhoto = DEFAULT_LOGO_SRC;
    }

    const nextUsedCount = Number(entry.usedCount || (entry.used ? 1 : 0)) + 1;
    const redemptions = Array.isArray(entry.redemptions) ? entry.redemptions : [];
    redemptions.push({
      user: userState.customUsername || userState.googleName || "Usuario",
      email: userState.googleEmail || "sin correo",
      date: Date.now()
    });

    entry.usedCount = nextUsedCount;
    entry.used = isProCodeExhausted(entry);
    entry.usedAt = Date.now();
    entry.expiresAt = expiresAt;
    entry.redemptions = redemptions;
    codesMap[code] = entry;
    localStorage.setItem(CODES_KEY, JSON.stringify(codesMap));

    if (firestoreDb) {
      firestoreDb
        .collection(FIRESTORE_COLLECTION)
        .doc(FIRESTORE_CODES_DOC)
        .set({ codes: codesMap, updatedAt: Date.now() }, { merge: true })
        .catch(() => {});
    }

    userState.isPro = true;
    userState.proPlanLabel = planLabel;
    userState.proExpiresAt = expiresAt;

    setRedeemStatus("CODIGO VALIDO", "valid");
    saveUserState();

    setTimeout(() => {
      closeRedeemProModal();
      showSetupStatus(`CODIGO VALIDO · Plan Pro (${planLabel}) activado`);
    }, 900);
  }, 700);
}

function triggerGuestInterruption() {
  if (guestBreakActive || userState.loggedInGoogle || userState.isPro) return;
  guestBreakActive = true;
  const wasPlaying = isAnyPlaying();
  if (wasPlaying) pausePaired();

  const secDuration = Math.floor(Math.random() * 6) + 5; // 5 a 10 segundos
  let left = secDuration;
  breakCloseBtn.disabled = true;
  breakCloseBtn.textContent = `Esperar (${left}s)...`;
  guestCountdownBadge.textContent = `Pausa de interrupción: ${left}s (5 a 10s)`;
  guestBreakModal.classList.remove("hidden");

  clearInterval(breakCountdownTimer);
  breakCountdownTimer = setInterval(() => {
    left -= 1;
    if (left > 0) {
      breakCloseBtn.textContent = `Esperar (${left}s)...`;
      guestCountdownBadge.textContent = `Pausa de interrupción: ${left}s (5 a 10s)`;
    } else {
      clearInterval(breakCountdownTimer);
      breakCloseBtn.disabled = false;
      breakCloseBtn.textContent = "Continuar";
      guestCountdownBadge.textContent = "Crea una cuenta o inicia sesión para no tener más interrupciones";
    }
  }, 1000);
}

setInterval(() => {
  const now = Date.now();
  const delta = Math.min(2000, Math.max(0, now - lastTickAt));
  lastTickAt = now;

  if (userState.loggedInGoogle || userState.isPro) {
    activeSessionSeconds += 1;
    if (userProfileSheetModal && !userProfileSheetModal.classList.contains("hidden")) {
      profileActiveSessionField.value = formatHms(activeSessionSeconds);
    }
  } else {
    activeSessionSeconds = 0;
    if (userProfileSheetModal && !userProfileSheetModal.classList.contains("hidden")) {
      profileActiveSessionField.value = "00:00:00";
    }
  }

  if (!userState.loggedInGoogle && !userState.isPro && isAnyPlaying() && !guestBreakActive) {
    userState.guestListeningMs += delta;
    localStorage.setItem(USER_STATE_KEY, JSON.stringify(userState));
    if (userState.guestListeningMs >= GUEST_TRIAL_MS) {
      triggerGuestInterruption();
    }
  }
}, 1000);

breakCloseBtn.addEventListener("click", () => {
  if (breakCloseBtn.disabled) return;
  guestBreakActive = false;
  guestBreakModal.classList.add("hidden");
  showSetupStatus("Crea una cuenta o inicia sesión para evitar futuras pausas", true);
});

tabRegisterBtn.addEventListener("click", () => setAuthSheetMode("register"));
tabLoginBtn.addEventListener("click", () => setAuthSheetMode("login"));
submitAuthBtn.addEventListener("click", handleAuthSubmit);
resendVerifyBtn.addEventListener("click", handleResendVerificationLink);
closeAuthSheetBtn.addEventListener("click", closeAuthSubscreen);
if (logoutSessionBtn) {
  logoutSessionBtn.addEventListener("click", handleLogoutSession);
}

if (closeProfileSheetBtn) closeProfileSheetBtn.addEventListener("click", closeUserProfileModal);
if (closeProfileSheetActionBtn) closeProfileSheetActionBtn.addEventListener("click", closeUserProfileModal);
if (saveProfileUsernameBtn) saveProfileUsernameBtn.addEventListener("click", saveCustomUsername);
if (profileLogoutBtn) {
  profileLogoutBtn.addEventListener("click", async () => {
    closeUserProfileModal();
    await handleLogoutSession();
  });
}

if (closeRedeemProBtn) closeRedeemProBtn.addEventListener("click", closeRedeemProModal);
if (cancelRedeemProBtn) cancelRedeemProBtn.addEventListener("click", closeRedeemProModal);
if (confirmRedeemProBtn) confirmRedeemProBtn.addEventListener("click", verifyAndRedeemProCode);
if (redeemCodeInput) {
  redeemCodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      verifyAndRedeemProCode();
    }
  });
}

breakOpenAuthBtn.addEventListener("click", () => openAuthSubscreen("register"));
openAuthFromPlanBtn.addEventListener("click", () => openAuthSubscreen("register"));
sessionBtn.addEventListener("click", () => {
  if (userState.loggedInGoogle || userState.isPro) {
    openUserProfileModal();
  } else {
    openAuthSubscreen("register");
  }
});
activateProDemoBtn.addEventListener("click", activateProPlan);
openPlansTopBtn.addEventListener("click", openPlansModal);
openPlansSidebarBtn.addEventListener("click", openPlansModal);
chipOpenPlans.addEventListener("click", openPlansModal);
closePlansBtn.addEventListener("click", closePlansModal);

function notifyNativeBackground(track, playing) {
  if (!window.PulseGridNative) return;
  try {
    if (playing && track) {
      const proTag = userState.isPro ? " ✔ PRO" : "";
      window.PulseGridNative.startBg(
        `${String(track.title || "PulseGridMusic")}${proTag}`,
        String(track.author || "Reproduciendo música")
      );
    } else {
      window.PulseGridNative.stopBg();
    }
  } catch (_) {}
}

function openBackgroundPlayerWithCheck() {
  const track = items[currentIdx];
  if (!track) {
    showSetupStatus("Error: selecciona o reproduce una canción primero", true);
    return;
  }

  if (!window.PulseGridNative || typeof window.PulseGridNative.startBg !== "function") {
    showSetupStatus("Error: no se detectó el reproductor nativo en segundo plano", true);
    return;
  }

  try {
    const proTag = userState.isPro ? " ✔ PRO" : "";
    const res = window.PulseGridNative.startBg(
      `${String(track.title || "PulseGridMusic")}${proTag}`,
      String(track.author || "Reproduciendo música")
    );

    if (typeof res === "string" && res.startsWith("ERROR")) {
      showSetupStatus(res, true);
      return;
    }

    setTimeout(() => {
      let active = false;
      try {
        active =
          typeof window.PulseGridNative.isBgActive === "function"
            ? Boolean(window.PulseGridNative.isBgActive())
            : res === "OK";
      } catch (_) {
        active = false;
      }

      if (active || res === "OK") {
        showSetupStatus("Reproductor en segundo plano abierto");
      } else {
        showSetupStatus("Error: no se pudo abrir el reproductor en segundo plano", true);
      }
    }, 350);
  } catch (err) {
    showSetupStatus(`Error al abrir segundo plano: ${err.message || err}`, true);
  }
}

bgOpenBtn.addEventListener("click", openBackgroundPlayerWithCheck);

function createArtworkDataUrl(track) {
  const isVid = Boolean(track && (track.type === "video" || track.videoUrl));
  const primary = isVid ? "#18b8ff" : "#39ff14";
  const glyph = isVid ? "▶" : "♪";
  const safeTitle = String(track?.title || "PulseGridMusic")
    .replace(/[<>&"']/g, "")
    .slice(0, 26);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="60%">
        <stop offset="0%" stop-color="${primary}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#0a0a0a" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="512" height="512" rx="48" fill="url(#g)"/>
    <circle cx="256" cy="212" r="92" fill="#141414" stroke="${primary}" stroke-width="6"/>
    <text x="256" y="238" font-size="84" text-anchor="middle" fill="${primary}" font-family="sans-serif">${glyph}</text>
    <text x="256" y="368" font-size="28" font-weight="bold" text-anchor="middle" fill="#ffffff" font-family="sans-serif">${safeTitle}</text>
    <text x="256" y="408" font-size="20" text-anchor="middle" fill="#aaaaaa" font-family="sans-serif">PulseGridMusic</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function persistCatalog() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  if (firestoreDb) {
    firestoreDb
      .collection(FIRESTORE_COLLECTION)
      .doc(FIRESTORE_DOC)
      .set({ items, updatedAt: Date.now() }, { merge: true })
      .catch((err) => {
        console.error("Error guardando catálogo en Firestore:", err);
      });
  }
}

const formatSec = (s) => {
  if (!s || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = String(Math.floor(s % 60)).padStart(2, "0");
  return `${m}:${sec}`;
};

const isInFullscreen = () =>
  Boolean(document.fullscreenElement || document.webkitFullscreenElement);

const hasVideoSource = (track) => Boolean(track && (track.type === "video" || track.videoUrl));

const getMasterMedia = () => {
  const cur = items[currentIdx];
  if (!cur) return audioPlayer;
  return cur.type === "video" ? videoPlayer : audioPlayer;
};

const getPairedPlayers = () => {
  const cur = items[currentIdx];
  if (!cur) return [];
  if (cur.type === "video") return [videoPlayer];
  return cur.videoUrl && videoPlayer.src ? [audioPlayer, videoPlayer] : [audioPlayer];
};

function safePlay(media) {
  if (!media) return;
  const promise = media.play();
  if (promise && typeof promise.catch === "function") {
    promise.catch(() => {});
  }
}

function clampToDuration(targetSec, media) {
  if (isNaN(targetSec)) return 0;
  if (media && !isNaN(media.duration) && media.duration > 0) {
    return Math.min(Math.max(0, targetSec), Math.max(0, media.duration - 0.1));
  }
  return Math.max(0, targetSec);
}

function resyncPairedPlayers(forcePlay = false) {
  const cur = items[currentIdx];
  if (!cur) return;
  const master = getMasterMedia();
  if (!master || !master.src) return;

  const masterSec = isNaN(master.currentTime) ? 0 : master.currentTime;
  const shouldPlay = forcePlay || !master.paused;

  if (cur.type === "audio" && cur.videoUrl && videoPlayer.src) {
    const targetVidSec = clampToDuration(masterSec, videoPlayer);
    if (Math.abs((videoPlayer.currentTime || 0) - targetVidSec) > 0.25) {
      videoPlayer.currentTime = targetVidSec;
    }
    if (!document.hidden && shouldPlay && videoPlayer.paused) {
      safePlay(videoPlayer);
    } else if ((document.hidden || !shouldPlay) && !videoPlayer.paused) {
      videoPlayer.pause();
    }
  }

  if (shouldPlay && master.paused) {
    safePlay(master);
  }
}

function startBackgroundKeepAlive() {
  clearInterval(bgKeepAliveTimer);
  bgKeepAliveTimer = setInterval(() => {
    if (!wasPlayingBeforeBackground) return;
    const master = getMasterMedia();
    if (master && master.src && master.paused) {
      safePlay(master);
    }
    syncMediaSession(items[currentIdx]);
  }, 1500);
}

function stopBackgroundKeepAlive() {
  clearInterval(bgKeepAliveTimer);
  bgKeepAliveTimer = null;
}

function playPaired() {
  const track = items[currentIdx];
  if (!track) return;
  const master = getMasterMedia();
  const masterSec = !isNaN(master.currentTime) ? master.currentTime : 0;

  if (track.type === "audio") {
    safePlay(audioPlayer);
    if (!document.hidden && track.videoUrl && videoPlayer.src) {
      videoPlayer.currentTime = clampToDuration(masterSec, videoPlayer);
      safePlay(videoPlayer);
    }
  } else {
    safePlay(videoPlayer);
  }
  syncMediaSession(track);
}

function pausePaired() {
  wasPlayingBeforeBackground = false;
  stopBackgroundKeepAlive();
  getPairedPlayers().forEach((el) => el.pause());
  notifyNativeBackground(items[currentIdx], false);
  syncMediaSession(items[currentIdx]);
}

function stopAll() {
  audioPlayer.pause();
  videoPlayer.pause();
}

function isAnyPlaying() {
  const master = getMasterMedia();
  return Boolean(items[currentIdx] && master && !master.paused);
}

function syncSeekLock() {
  seekBar.disabled = isInFullscreen();
}

function syncPositionState(media) {
  if (!("mediaSession" in navigator) || typeof navigator.mediaSession.setPositionState !== "function") {
    return;
  }
  if (!media || isNaN(media.duration) || !isFinite(media.duration) || media.duration <= 0) {
    return;
  }
  try {
    navigator.mediaSession.setPositionState({
      duration: media.duration,
      playbackRate: media.playbackRate || 1,
      position: Math.min(Math.max(0, media.currentTime || 0), media.duration)
    });
  } catch (_) {}
}

function syncMediaSession(track) {
  if (!("mediaSession" in navigator) || !track) return;

  const artUrl = createArtworkDataUrl(track);
  navigator.mediaSession.metadata = new MediaMetadata({
    title: track.title || "PulseGridMusic",
    artist: track.author || "PulseGridMusic",
    album: "PulseGridMusic",
    artwork: [
      { src: artUrl, sizes: "192x192", type: "image/svg+xml" },
      { src: artUrl, sizes: "512x512", type: "image/svg+xml" }
    ]
  });

  navigator.mediaSession.playbackState = isAnyPlaying() ? "playing" : "paused";

  navigator.mediaSession.setActionHandler("play", () => {
    wasPlayingBeforeBackground = true;
    playPaired();
  });

  navigator.mediaSession.setActionHandler("pause", () => {
    pausePaired();
  });

  navigator.mediaSession.setActionHandler("previoustrack", prevItem);
  navigator.mediaSession.setActionHandler("nexttrack", nextItem);

  navigator.mediaSession.setActionHandler("seekbackward", (details) => {
    if (isInFullscreen()) return;
    const master = getMasterMedia();
    if (!master || !master.src) return;
    const step = details?.seekOffset || 10;
    const nextPos = clampToDuration((master.currentTime || 0) - step, master);
    master.currentTime = nextPos;
    lastTrustedTime = nextPos;
    syncPositionState(master);
  });

  navigator.mediaSession.setActionHandler("seekforward", (details) => {
    if (isInFullscreen()) return;
    const master = getMasterMedia();
    if (!master || !master.src) return;
    const step = details?.seekOffset || 10;
    const nextPos = clampToDuration((master.currentTime || 0) + step, master);
    master.currentTime = nextPos;
    lastTrustedTime = nextPos;
    syncPositionState(master);
  });

  syncPositionState(getMasterMedia());
}

function positionPlayerControls() {
  const isMobile = window.innerWidth <= 760;
  const inPlayer = playerView.classList.contains("active");
  document.body.classList.toggle("player-active", isMobile && inPlayer);
  document.body.classList.toggle("player-mode-dock", isMobile && inPlayer);

  if (isMobile && inPlayer && playerStageGrid && bottomPlayer) {
    if (bottomPlayer.parentElement !== playerStageGrid) {
      playerStageGrid.insertBefore(bottomPlayer, playerStageGrid.children[1] || null);
    }
  } else if (bottomPlayer && bottomPlayer.parentElement !== document.querySelector(".ytm-app")) {
    document.querySelector(".ytm-app").insertBefore(bottomPlayer, audioPlayer);
  }
}

function verifyScreenAndLayout() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isMobile = w <= 760;
  document.body.dataset.screenMode = isMobile ? "mobile" : "desktop";
  document.body.dataset.viewportSize = `${w}x${h}`;
  positionPlayerControls();

  if (!hasShownInitialSetupToast) {
    hasShownInitialSetupToast = true;
    showSetupStatus("Configuración exitosa");
  }
}

function setView(viewName) {
  homeView.classList.toggle("active", viewName === "home");
  libraryView.classList.toggle("active", viewName === "library");
  playerView.classList.toggle("active", viewName === "player");
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  sidebar.classList.remove("mobile-open");
  if (viewName === "library") {
    renderLibraryView();
  }
  positionPlayerControls();
  resyncPairedPlayers();
  updatePlayerChrome();
}

function setFilter(filterName) {
  activeFilter = filterName;
  document.querySelectorAll(".chip[data-filter]").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === filterName);
  });

  if (filterName === "audio") sectionHeading.textContent = "Música";
  else if (filterName === "video") sectionHeading.textContent = "Videos";
  else sectionHeading.textContent = "Tu colección";

  renderHomeGrid();
}

function getFilteredItems() {
  return items.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchText =
      item.title.toLowerCase().includes(q) ||
      (item.author || "").toLowerCase().includes(q);
    if (!matchText) return false;
    if (activeFilter === "audio") return item.type === "audio";
    if (activeFilter === "video") return item.type === "video" || Boolean(item.videoUrl);
    return true;
  });
}

function isLiked(trackId) {
  return userState.likedIds.includes(trackId);
}

function toggleLike(trackId) {
  if (!trackId) return;
  if (isLiked(trackId)) {
    userState.likedIds = userState.likedIds.filter((id) => id !== trackId);
    showSetupStatus("Quitado de Me gusta");
  } else {
    userState.likedIds.unshift(trackId);
    showSetupStatus("Guardado en Me gusta");
  }
  saveUserState();
  if (libraryView.classList.contains("active")) renderLibraryView();
}

function createCustomPlaylist() {
  const name = newPlaylistInput.value.trim();
  if (!name) {
    showSetupStatus("Escribe un nombre para la playlist", true);
    return;
  }
  const pl = {
    id: `pl_${Date.now()}`,
    name,
    trackIds: []
  };
  userState.playlists.push(pl);
  activePlaylistId = pl.id;
  newPlaylistInput.value = "";
  saveUserState();
  renderLibraryView();
  showSetupStatus(`Playlist "${name}" creada`);
}

function addTrackToPlaylist(trackId) {
  if (!userState.playlists.length) {
    createCustomPlaylist();
  }
  const targetPl =
    userState.playlists.find((p) => p.id === activePlaylistId) || userState.playlists[0];
  if (!targetPl) return;
  if (!targetPl.trackIds.includes(trackId)) {
    targetPl.trackIds.push(trackId);
    saveUserState();
    showSetupStatus(`Agregado a "${targetPl.name}"`);
  } else {
    showSetupStatus(`Ya está en "${targetPl.name}"`);
  }
  if (libraryView.classList.contains("active")) renderLibraryView();
}

function downloadTrackForOffline(track) {
  if (!track) return;
  if (!userState.isPro) {
    showSetupStatus("Descarga sin conexión disponible en Plan Pro (WhatsApp 0980902078)", true);
    openPlansModal();
    return;
  }
  offlineTracks[track.id] = {
    id: track.id,
    title: track.title,
    author: track.author || "",
    type: track.type,
    url: track.url,
    savedAt: Date.now()
  };
  localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(offlineTracks));
  showSetupStatus(`"${track.title}" guardado para escuchar sin conexión`);
  if (libraryView.classList.contains("active")) renderLibraryView();
}

function renderLibraryView() {
  libTabLiked.classList.toggle("active", activeLibTab === "liked");
  libTabPlaylists.classList.toggle("active", activeLibTab === "playlists");
  libTabOffline.classList.toggle("active", activeLibTab === "offline");

  playlistsBar.classList.toggle("hidden", activeLibTab !== "playlists");
  playlistsBar.innerHTML = "";

  if (activeLibTab === "playlists") {
    userState.playlists.forEach((pl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `playlist-pill ${pl.id === activePlaylistId ? "active" : ""}`;
      btn.textContent = `${pl.name} (${pl.trackIds.length})`;
      btn.addEventListener("click", () => {
        activePlaylistId = pl.id;
        renderLibraryView();
      });
      playlistsBar.appendChild(btn);
    });
  }

  let listToShow = [];
  if (activeLibTab === "liked") {
    listToShow = items.filter((x) => userState.likedIds.includes(x.id));
  } else if (activeLibTab === "playlists") {
    const currentPl =
      userState.playlists.find((p) => p.id === activePlaylistId) || userState.playlists[0];
    if (currentPl) {
      listToShow = currentPl.trackIds
        .map((id) => items.find((x) => x.id === id))
        .filter(Boolean);
    }
  } else if (activeLibTab === "offline") {
    listToShow = Object.values(offlineTracks);
  }

  libraryItemsGrid.innerHTML = "";
  if (!listToShow.length) {
    libraryItemsGrid.innerHTML =
      '<p style="color:var(--muted);font-size:0.9rem;">No hay elementos aquí todavía.</p>';
    return;
  }

  listToShow.forEach((item) => {
    const realIndex = items.findIndex((x) => x.id === item.id);
    const card = document.createElement("div");
    card.className = "media-card";
    card.addEventListener("click", () => {
      if (realIndex >= 0) {
        playAt(realIndex);
        setView("player");
      } else {
        items.unshift(item);
        playAt(0);
        setView("player");
      }
    });

    const thumb = document.createElement("div");
    thumb.className = `card-thumb ${hasVideoSource(item) ? "is-video" : ""}`;
    thumb.textContent = hasVideoSource(item) ? "▶" : "♪";

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = `${item.title}${userState.isPro ? " ✔" : ""}`;

    const author = document.createElement("div");
    author.className = "card-author";
    author.textContent = item.author || "";

    const foot = document.createElement("div");
    foot.className = "card-footer";

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = `card-mini-btn ${isLiked(item.id) ? "liked" : ""}`;
    likeBtn.textContent = isLiked(item.id) ? "♥ Me gusta" : "♡ Me gusta";
    likeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      toggleLike(item.id);
    });

    const addPlBtn = document.createElement("button");
    addPlBtn.type = "button";
    addPlBtn.className = "card-mini-btn";
    addPlBtn.textContent = "+ Playlist";
    addPlBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      addTrackToPlaylist(item.id);
    });

    foot.append(likeBtn, addPlBtn);
    card.append(thumb, title, author, foot);
    libraryItemsGrid.appendChild(card);
  });
}

function syncStageMode(track) {
  if (!track) {
    videoPlayer.classList.add("hidden");
    musicArtwork.classList.remove("hidden");
    fsBtn.classList.add("hidden");
    toggleVisualBtn.classList.add("hidden");
    pillVideoMode.classList.remove("active");
    pillAudioMode.classList.add("active");
    return;
  }

  const canToggle = track.type === "audio" && Boolean(track.videoUrl);
  toggleVisualBtn.classList.toggle("hidden", !canToggle);

  const shouldShowVideo = track.type === "video" || (Boolean(track.videoUrl) && !showArtworkMode);
  videoPlayer.classList.toggle("hidden", !shouldShowVideo);
  musicArtwork.classList.toggle("hidden", shouldShowVideo);
  fsBtn.classList.toggle("hidden", !shouldShowVideo);
  pillVideoMode.classList.toggle("active", shouldShowVideo);
  pillAudioMode.classList.toggle("active", !shouldShowVideo);
}

function updatePlayerChrome() {
  const track = items[currentIdx];
  const playing = isAnyPlaying();

  playBtn.textContent = playing ? "❚ ❚" : "▶";
  syncStageMode(track);
  syncSeekLock();
  syncMediaSession(track);

  if (!track) {
    nowTitle.textContent = "Selecciona un archivo";
    nowArtist.textContent = "";
    bThumb.textContent = "♪";
    bTitle.textContent = "Sin reproducción";
    bType.textContent = "";
    upNextSubtitle.textContent = "Tu biblioteca";
    playerLikeBtn.textContent = "♡ Me gusta";
    playerLikeBtn.classList.remove("active");
    return;
  }

  const proBadgeText = userState.isPro ? " ✔ PRO" : "";
  nowTitle.textContent = `${track.title}${proBadgeText}`;
  nowArtist.textContent = track.author || "";
  bThumb.textContent = hasVideoSource(track) ? "▶" : "♪";
  bTitle.textContent = `${track.title}${proBadgeText}`;
  bType.textContent = track.author || "";
  upNextSubtitle.textContent = track.title;

  const liked = isLiked(track.id);
  playerLikeBtn.textContent = liked ? "♥ Me gusta" : "♡ Me gusta";
  playerLikeBtn.classList.toggle("active", liked);
  playerDownloadBtn.textContent = offlineTracks[track.id] ? "✔ Sin conexión" : "⬇ Descargar";
}

function renderHomeGrid() {
  const filtered = getFilteredItems();
  homeCount.textContent = `${filtered.length} ${filtered.length === 1 ? "elemento" : "elementos"}`;

  if (!filtered.length) {
    cardsGrid.innerHTML =
      '<p style="color:var(--muted);font-size:0.9rem;">No hay elementos en esta sección todavía.</p>';
    quickPickList.innerHTML = "";
    return;
  }

  cardsGrid.innerHTML = "";
  filtered.forEach((item) => {
    const realIndex = items.findIndex((x) => x.id === item.id);
    const isCurrent = realIndex === currentIdx;
    const playingCurrent = isCurrent && isAnyPlaying();

    const card = document.createElement("div");
    card.className = `media-card ${isCurrent ? "playing" : ""}`;
    card.addEventListener("click", () => {
      showArtworkMode = false;
      if (isCurrent) {
        togglePlay();
        setView("player");
      } else {
        playAt(realIndex);
        setView("player");
      }
    });

    const thumb = document.createElement("div");
    thumb.className = `card-thumb ${hasVideoSource(item) ? "is-video" : ""}`;
    thumb.textContent = hasVideoSource(item) ? "▶" : "♪";

    const badge = document.createElement("div");
    badge.className = "card-play-badge";
    badge.textContent = playingCurrent ? "❚ ❚" : "▶";
    thumb.appendChild(badge);

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = `${item.title}${userState.isPro ? " ✔" : ""}`;

    const author = document.createElement("div");
    author.className = "card-author";
    author.textContent = item.author || "";

    const foot = document.createElement("div");
    foot.className = "card-footer";

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = `card-mini-btn ${isLiked(item.id) ? "liked" : ""}`;
    likeBtn.textContent = isLiked(item.id) ? "♥" : "♡";
    likeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      toggleLike(item.id);
    });

    const plBtn = document.createElement("button");
    plBtn.type = "button";
    plBtn.className = "card-mini-btn";
    plBtn.textContent = "+ Playlist";
    plBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      addTrackToPlaylist(item.id);
    });

    foot.append(likeBtn, plBtn);

    if (item.type === "audio" && userState.isPro) {
      const attachBtn = document.createElement("button");
      attachBtn.type = "button";
      attachBtn.className = "card-mini-btn";
      attachBtn.textContent = item.videoUrl ? "Video" : "+ Video";
      attachBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        targetAttachItemId = item.id;
        attachVideoInput.click();
      });
      foot.append(attachBtn);
    }

    card.append(thumb, title, author, foot);
    cardsGrid.appendChild(card);
  });

  quickPickList.innerHTML = "";
  filtered.slice(0, 6).forEach((item) => {
    const realIndex = items.findIndex((x) => x.id === item.id);
    const row = document.createElement("div");
    row.className = `quick-row ${realIndex === currentIdx ? "active" : ""}`;
    row.addEventListener("click", () => {
      showArtworkMode = false;
      playAt(realIndex);
      setView("player");
    });

    const thumb = document.createElement("div");
    thumb.className = "quick-thumb";
    thumb.textContent = hasVideoSource(item) ? "▶" : "♪";

    const meta = document.createElement("div");
    meta.className = "quick-meta";
    const st = document.createElement("strong");
    st.textContent = item.title;
    const sp = document.createElement("span");
    sp.textContent = item.author || (hasVideoSource(item) ? "Video" : "Música");
    meta.append(st, sp);

    row.append(thumb, meta);
    quickPickList.appendChild(row);
  });
}

function renderUpNext() {
  if (!items.length) {
    upNextList.innerHTML =
      '<p style="color:var(--muted);font-size:0.85rem;">No hay elementos en la lista.</p>';
    return;
  }

  upNextList.innerHTML = "";
  items.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = `next-item ${idx === currentIdx ? "active" : ""}`;
    row.addEventListener("click", () => {
      if (isInFullscreen()) return;
      showArtworkMode = false;
      playAt(idx);
    });

    const thumb = document.createElement("div");
    thumb.className = "next-thumb";
    thumb.textContent = hasVideoSource(item) ? "▶" : "♪";

    const info = document.createElement("div");
    info.className = "next-info";
    const strong = document.createElement("strong");
    strong.textContent = item.title;
    const small = document.createElement("small");
    small.textContent = item.author || (idx === currentIdx ? "Reproduciendo" : "");
    info.append(strong, small);

    row.append(thumb, info);
    upNextList.appendChild(row);
  });
}

function bindTrackSources(track, preserveState = false) {
  const masterBefore = getMasterMedia();
  const resumeTime =
    preserveState && masterBefore && !isNaN(masterBefore.currentTime)
      ? masterBefore.currentTime
      : 0;
  const shouldPlay = preserveState ? isAnyPlaying() : false;
  const vol = Number(volBar.value);

  videoPlayer.controls = false;
  videoPlayer.disablePictureInPicture = true;

  const activeSrc = offlineTracks[track.id]?.url || track.url;

  if (track.type === "video") {
    audioPlayer.removeAttribute("src");
    videoPlayer.src = activeSrc;
    videoPlayer.muted = false;
    videoPlayer.volume = vol;
    videoPlayer.loop = loop;
  } else {
    audioPlayer.src = activeSrc;
    audioPlayer.muted = false;
    audioPlayer.volume = vol;
    audioPlayer.loop = loop;

    if (track.videoUrl) {
      videoPlayer.src = track.videoUrl;
      videoPlayer.muted = true;
      videoPlayer.volume = 0;
      videoPlayer.loop = loop;
    } else {
      videoPlayer.removeAttribute("src");
    }
  }

  lastTrustedTime = 0;
  const master = getMasterMedia();
  if (resumeTime > 0 && !isNaN(master.currentTime)) {
    master.currentTime = resumeTime;
    lastTrustedTime = resumeTime;
  }
  if (shouldPlay) {
    playPaired();
  }
}

function loadAt(idx) {
  const track = items[idx];
  if (!track) return;
  stopAll();
  currentIdx = idx;
  bindTrackSources(track, false);

  seekBar.value = 0;
  curTime.textContent = "0:00";
  durTime.textContent = "0:00";
  updatePlayerChrome();
  renderHomeGrid();
  renderUpNext();
}

function playAt(idx) {
  if (!userState.loggedInGoogle && !userState.isPro && userState.guestListeningMs >= GUEST_TRIAL_MS) {
    triggerGuestInterruption();
    return;
  }
  loadAt(idx);
  wasPlayingBeforeBackground = true;
  playPaired();
}

function togglePlay() {
  if (!items.length) return;
  if (!userState.loggedInGoogle && !userState.isPro && userState.guestListeningMs >= GUEST_TRIAL_MS) {
    triggerGuestInterruption();
    return;
  }
  if (currentIdx === -1) {
    playAt(0);
    setView("player");
    return;
  }
  const master = getMasterMedia();
  if (!master.src) {
    playAt(currentIdx);
    return;
  }
  if (isAnyPlaying()) {
    pausePaired();
  } else {
    wasPlayingBeforeBackground = true;
    playPaired();
  }
}

function nextItem() {
  if (!items.length) return;
  if (shuffle && items.length > 1) {
    let n;
    do {
      n = Math.floor(Math.random() * items.length);
    } while (n === currentIdx);
    playAt(n);
  } else {
    playAt((currentIdx + 1) % items.length);
  }
}

function prevItem() {
  if (!items.length) return;
  playAt((currentIdx - 1 + items.length) % items.length);
}

function checkDuplicate(name, fileName) {
  const targetA = (name || "").trim().toLowerCase();
  const targetB = (fileName || "").trim().toLowerCase();
  return items.some((x) => {
    const existingTitle = (x.title || "").trim().toLowerCase();
    const existingRaw = (x.rawFileName || "").trim().toLowerCase();
    return (
      existingTitle === targetA ||
      (existingRaw && existingRaw === targetB) ||
      existingTitle === targetB
    );
  });
}

function refreshDuplicateNotice(file) {
  const exists = checkDuplicate(
    inputTrackName.value,
    file ? file.name.replace(/\.[^/.]+$/, "") : ""
  );
  duplicateWarning.classList.toggle("hidden", !exists);
  confirmUploadBtn.textContent = exists ? "Subir de todas formas" : "Subir a la nube";
}

function setUploadProgress(percent, text) {
  uploadProgressWrap.classList.remove("hidden");
  uploadProgressFill.style.width = `${percent}%`;
  uploadProgressPercent.textContent = `${percent}%`;
  if (text) uploadProgressText.textContent = text;
}

function uploadWithProgress(file, fd) {
  return new Promise((resolve, reject) => {
    const endpointType = file.type.startsWith("image/") ? "image" : "video";
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${endpointType}/upload`);

    xhr.upload.addEventListener("progress", (ev) => {
      if (ev.lengthComputable) {
        const pct = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
        setUploadProgress(pct, `Subiendo "${file.name}"...`);
      }
    });

    xhr.addEventListener("load", () => {
      try {
        const data = JSON.parse(xhr.responseText || "{}");
        if (xhr.status >= 200 && xhr.status < 300) {
          setUploadProgress(100, "Completado");
          resolve(data);
        } else {
          reject(new Error(data.error?.message || `HTTP ${xhr.status}`));
        }
      } catch (err) {
        reject(new Error(`Respuesta inválida (HTTP ${xhr.status})`));
      }
    });

    xhr.addEventListener("error", () => {
      reject(new Error("Conexión interrumpida o bloqueada al contactar Cloudinary"));
    });

    xhr.send(fd);
  });
}

function openNextPendingUpload() {
  if (!pendingQueue.length) {
    uploadModal.classList.add("hidden");
    uploadProgressWrap.classList.add("hidden");
    uploadProgressFill.style.width = "0%";
    uploadProgressPercent.textContent = "0%";
    isUploading = false;
    confirmUploadBtn.disabled = false;
    cancelUploadBtn.disabled = false;
    confirmUploadBtn.textContent = "Subir a la nube";
    return;
  }

  const currentEntry = pendingQueue[0];
  const currentFile = currentEntry.file;
  const isVideo = currentEntry.forcedType === "video";
  const currentPos = totalBatchCount - pendingQueue.length + 1;

  modalTitle.textContent = isVideo ? "Subir video" : "Subir música";
  labelTrackName.textContent = isVideo ? "NOMBRE DEL VIDEO:" : "NOMBRE DE LA MUSICA:";
  uploadQueueCounter.textContent = `${currentPos} de ${totalBatchCount}`;
  inputTrackName.value = currentFile.name.replace(/\.[^/.]+$/, "");
  inputAuthorName.value = "";
  uploadProgressWrap.classList.add("hidden");
  uploadProgressFill.style.width = "0%";
  uploadProgressPercent.textContent = "0%";
  confirmUploadBtn.disabled = false;
  cancelUploadBtn.disabled = false;
  refreshDuplicateNotice(currentFile);
  uploadModal.classList.remove("hidden");
  inputAuthorName.focus();
}

function enqueueFiles(fileList, forcedType) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  if (!userState.isPro) {
    showSetupStatus("Subir música o video es exclusivo del Plan Pro (WhatsApp 0980902078)", true);
    openPlansModal();
    return;
  }
  pendingQueue = files.map((file) => ({ file, forcedType }));
  totalBatchCount = pendingQueue.length;
  openNextPendingUpload();
}

musicFileInput.addEventListener("change", (e) => {
  enqueueFiles(e.target.files, "audio");
  musicFileInput.value = "";
});

videoFileInput.addEventListener("change", (e) => {
  enqueueFiles(e.target.files, "video");
  videoFileInput.value = "";
});

attachVideoInput.addEventListener("change", async (e) => {
  const videoFile = e.target.files?.[0];
  const targetId = targetAttachItemId;
  attachVideoInput.value = "";
  targetAttachItemId = null;

  if (!videoFile || !targetId) return;
  if (!userState.isPro) {
    showSetupStatus("Asignar o subir video es exclusivo del Plan Pro", true);
    openPlansModal();
    return;
  }
  const targetTrack = items.find((x) => x.id === targetId);
  if (!targetTrack) return;

  modalTitle.textContent = "Asignar video a música";
  labelTrackName.textContent = "MÚSICA SELECCIONADA:";
  uploadQueueCounter.textContent = "Video";
  duplicateWarning.classList.add("hidden");
  inputTrackName.value = targetTrack.title;
  inputAuthorName.value = targetTrack.author || "";
  isUploading = true;
  confirmUploadBtn.disabled = true;
  cancelUploadBtn.disabled = true;
  confirmUploadBtn.textContent = "Subiendo video...";
  setUploadProgress(1, `Subiendo video para "${targetTrack.title}"...`);
  uploadModal.classList.remove("hidden");

  const fd = new FormData();
  fd.append("file", videoFile);
  fd.append("upload_preset", UPLOAD_PRESET);

  try {
    const data = await uploadWithProgress(videoFile, fd);
    targetTrack.videoUrl = data.secure_url;
    persistCatalog();

    const targetIdx = items.findIndex((x) => x.id === targetId);
    if (targetIdx === currentIdx) {
      showArtworkMode = false;
      bindTrackSources(targetTrack, true);
      updatePlayerChrome();
    }
    renderHomeGrid();
    renderUpNext();
  } catch (err) {
    setUploadProgress(0, `Error: ${err.message}`);
    console.error(err);
  } finally {
    uploadModal.classList.add("hidden");
    uploadProgressWrap.classList.add("hidden");
    uploadProgressFill.style.width = "0%";
    uploadProgressPercent.textContent = "0%";
    isUploading = false;
    confirmUploadBtn.disabled = false;
    cancelUploadBtn.disabled = false;
    confirmUploadBtn.textContent = "Subir a la nube";
  }
});

inputTrackName.addEventListener("input", () => {
  if (pendingQueue.length) refreshDuplicateNotice(pendingQueue[0].file);
});

cancelUploadBtn.addEventListener("click", () => {
  if (isUploading) return;
  pendingQueue.shift();
  openNextPendingUpload();
});

confirmUploadBtn.addEventListener("click", async () => {
  if (isUploading || !pendingQueue.length) return;
  if (!userState.isPro) {
    showSetupStatus("Subir archivos es exclusivo del Plan Pro", true);
    openPlansModal();
    return;
  }
  const { file, forcedType } = pendingQueue[0];
  const rawFileName = file.name.replace(/\.[^/.]+$/, "");
  const trackName = inputTrackName.value.trim() || rawFileName;
  const authorName = inputAuthorName.value.trim();

  isUploading = true;
  confirmUploadBtn.disabled = true;
  cancelUploadBtn.disabled = true;
  confirmUploadBtn.textContent = "Subiendo...";
  setUploadProgress(1, `Preparando "${trackName}"...`);

  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", UPLOAD_PRESET);

  try {
    const data = await uploadWithProgress(file, fd);

    items.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: trackName,
      rawFileName,
      author: authorName,
      type: forcedType,
      url: data.secure_url
    });

    if (currentIdx >= 0) currentIdx += 1;
    persistCatalog();
    renderHomeGrid();
    renderUpNext();
    pendingQueue.shift();
    openNextPendingUpload();
  } catch (err) {
    setUploadProgress(0, `Error: ${err.message}`);
    isUploading = false;
    confirmUploadBtn.disabled = false;
    cancelUploadBtn.disabled = false;
    confirmUploadBtn.textContent = "Reintentar";
    console.error(err);
  }
});

menuToggleBtn.addEventListener("click", () => {
  if (window.innerWidth <= 760) {
    sidebar.classList.toggle("mobile-open");
  } else {
    sidebar.classList.toggle("collapsed");
  }
});

homeLogoBtn.addEventListener("click", () => {
  setFilter("all");
  setView("home");
});

backHomeBtn.addEventListener("click", () => setView("home"));

openPlayerFromBar.addEventListener("click", () => {
  if (items.length) setView("player");
});

playAllQuickBtn.addEventListener("click", () => {
  const filtered = getFilteredItems();
  if (!filtered.length) return;
  const firstIdx = items.findIndex((x) => x.id === filtered[0].id);
  if (firstIdx >= 0) {
    playAt(firstIdx);
    setView("player");
  }
});

chipOpenLibrary.addEventListener("click", () => setView("library"));
createPlaylistBtn.addEventListener("click", createCustomPlaylist);
libTabLiked.addEventListener("click", () => {
  activeLibTab = "liked";
  renderLibraryView();
});
libTabPlaylists.addEventListener("click", () => {
  activeLibTab = "playlists";
  renderLibraryView();
});
libTabOffline.addEventListener("click", () => {
  activeLibTab = "offline";
  renderLibraryView();
});

playerLikeBtn.addEventListener("click", () => {
  if (items[currentIdx]) toggleLike(items[currentIdx].id);
});

playerDownloadBtn.addEventListener("click", () => {
  if (items[currentIdx]) downloadTrackForOffline(items[currentIdx]);
});

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!btn.dataset.view) return;
    if (btn.dataset.filter) setFilter(btn.dataset.filter);
    setView(btn.dataset.view);
  });
});

document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
  chip.addEventListener("click", () => setFilter(chip.dataset.filter));
});

document.querySelectorAll(".m-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".m-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const kind = tab.dataset.tab;
    if (kind === "search") {
      setView("home");
      searchBoxWrap.classList.add("mobile-open");
      searchInput.focus();
    } else if (kind === "library") {
      searchBoxWrap.classList.remove("mobile-open");
      setView("library");
    } else if (kind === "plans") {
      searchBoxWrap.classList.remove("mobile-open");
      openPlansModal();
    } else {
      searchBoxWrap.classList.remove("mobile-open");
      setFilter("all");
      setView("home");
    }
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderHomeGrid();
});

toggleVisualBtn.addEventListener("click", () => {
  const track = items[currentIdx];
  if (!track || track.type !== "audio" || !track.videoUrl) return;
  showArtworkMode = !showArtworkMode;
  syncStageMode(track);
  resyncPairedPlayers();
});

pillAudioMode.addEventListener("click", () => {
  const track = items[currentIdx];
  if (!track) return;
  if (track.type === "audio" && track.videoUrl) {
    showArtworkMode = true;
    syncStageMode(track);
    resyncPairedPlayers();
  }
});

pillVideoMode.addEventListener("click", () => {
  const track = items[currentIdx];
  if (!hasVideoSource(track)) return;
  showArtworkMode = false;
  syncStageMode(track);
  resyncPairedPlayers();
});

fsBtn.addEventListener("click", () => {
  const track = items[currentIdx];
  if (!hasVideoSource(track)) return;
  showArtworkMode = false;
  syncStageMode(track);
  if (mediaBox.requestFullscreen) {
    mediaBox.requestFullscreen().catch(() => {});
  } else if (mediaBox.webkitRequestFullscreen) {
    mediaBox.webkitRequestFullscreen();
  }
});

document.addEventListener("fullscreenchange", () => {
  syncSeekLock();
  resyncPairedPlayers();
});

document.addEventListener("webkitfullscreenchange", () => {
  syncSeekLock();
  resyncPairedPlayers();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (isAnyPlaying()) {
      wasPlayingBeforeBackground = true;
      startBackgroundKeepAlive();
      notifyNativeBackground(items[currentIdx], true);
      syncMediaSession(items[currentIdx]);
      const master = getMasterMedia();
      if (master && master.src && master.paused) {
        safePlay(master);
      }
    }
  } else {
    stopBackgroundKeepAlive();
    resyncPairedPlayers(wasPlayingBeforeBackground);
    updatePlayerChrome();
  }
});

window.addEventListener("pageshow", () => {
  stopBackgroundKeepAlive();
  resyncPairedPlayers(wasPlayingBeforeBackground);
  updatePlayerChrome();
});

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(verifyScreenAndLayout, 180);
});

document.addEventListener("keydown", (e) => {
  if (!isInFullscreen()) return;
  if (["ArrowLeft", "ArrowRight", "KeyJ", "KeyL"].includes(e.code)) {
    e.preventDefault();
  }
});

playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextItem);
prevBtn.addEventListener("click", prevItem);

shuffleBtn.addEventListener("click", () => {
  shuffle = !shuffle;
  shuffleBtn.classList.toggle("active", shuffle);
});

loopBtn.addEventListener("click", () => {
  loop = !loop;
  audioPlayer.loop = loop;
  videoPlayer.loop = loop;
  loopBtn.classList.toggle("active", loop);
});

function startEq() {
  clearInterval(eqTimer);
  eqTimer = setInterval(() => {
    eqBars.forEach((b) => {
      b.style.height = `${Math.floor(Math.random() * 21) + 5}px`;
    });
  }, 110);
}

function stopEq() {
  clearInterval(eqTimer);
  eqBars.forEach((b) => {
    b.style.height = "5px";
  });
}

[audioPlayer, videoPlayer].forEach((media) => {
  media.addEventListener("seeking", () => {
    if (isInFullscreen() && media === getMasterMedia()) {
      media.currentTime = lastTrustedTime;
    }
  });

  media.addEventListener("play", () => {
    if (media !== getMasterMedia()) return;
    wasPlayingBeforeBackground = true;
    notifyNativeBackground(items[currentIdx], true);
    updatePlayerChrome();
    renderHomeGrid();
    renderUpNext();
    resyncPairedPlayers(true);
    if (media === audioPlayer && !document.hidden) startEq();
  });

  media.addEventListener("pause", () => {
    if (media !== getMasterMedia()) return;
    if (!document.hidden) {
      wasPlayingBeforeBackground = false;
      stopBackgroundKeepAlive();
      notifyNativeBackground(items[currentIdx], false);
    }
    updatePlayerChrome();
    renderHomeGrid();
    renderUpNext();
    stopEq();
  });

  media.addEventListener("ended", () => {
    if (media !== getMasterMedia()) return;
    if (!loop) nextItem();
  });

  media.addEventListener("timeupdate", () => {
    const master = getMasterMedia();
    if (media === master && master.duration) {
      lastTrustedTime = master.currentTime;
      if (!isSeeking) {
        seekBar.value = (master.currentTime / master.duration) * 100;
      }
      curTime.textContent = formatSec(master.currentTime);
      durTime.textContent = formatSec(master.duration);
      syncPositionState(master);

      const cur = items[currentIdx];
      if (!document.hidden && cur && cur.type === "audio" && cur.videoUrl && videoPlayer.src && !master.paused) {
        const expectedVid = clampToDuration(master.currentTime, videoPlayer);
        if (Math.abs((videoPlayer.currentTime || 0) - expectedVid) > 0.35) {
          videoPlayer.currentTime = expectedVid;
        }
        if (videoPlayer.paused) {
          safePlay(videoPlayer);
        }
      }
    }
  });
});

seekBar.addEventListener("pointerdown", () => {
  isSeeking = true;
});

seekBar.addEventListener("pointerup", () => {
  isSeeking = false;
});

seekBar.addEventListener("input", () => {
  if (isInFullscreen()) return;
  const master = getMasterMedia();
  if (master.duration) {
    const nextPos = (seekBar.value / 100) * master.duration;
    master.currentTime = nextPos;
    lastTrustedTime = nextPos;
    getPairedPlayers().forEach((el) => {
      if (el !== master) {
        el.currentTime = clampToDuration(nextPos, el);
      }
    });
    syncPositionState(master);
  }
});

volBar.addEventListener("input", () => {
  const v = Number(volBar.value);
  const master = getMasterMedia();
  if (master) {
    master.muted = false;
    master.volume = v;
  }
});

function initRealtimeCatalog() {
  if (!firestoreDb) return;
  firestoreDb
    .collection(FIRESTORE_COLLECTION)
    .doc(FIRESTORE_DOC)
    .onSnapshot(
      (docSnap) => {
        if (!docSnap.exists) return;
        const data = docSnap.data() || {};
        const remoteItems = Array.isArray(data.items) ? data.items.filter(Boolean) : [];
        const activeTrack = currentIdx >= 0 ? items[currentIdx] : null;

        items = remoteItems;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

        if (!items.length) {
          stopAll();
          currentIdx = -1;
        } else if (activeTrack) {
          const nextIdx = items.findIndex((x) => x.id === activeTrack.id);
          currentIdx = nextIdx;
          if (currentIdx === -1) {
            stopAll();
            loadAt(0);
          }
        } else if (currentIdx === -1) {
          loadAt(0);
        }

        updatePlayerChrome();
        renderHomeGrid();
        renderUpNext();
        if (libraryView.classList.contains("active")) renderLibraryView();
      },
      (err) => {
        console.error("Error escuchando Firestore:", err);
      }
    );

  firestoreDb
    .collection(FIRESTORE_COLLECTION)
    .doc(FIRESTORE_CODES_DOC)
    .onSnapshot((docSnap) => {
      if (!docSnap.exists) return;
      const codesMap = (docSnap.data() || {}).codes || {};
      localStorage.setItem(CODES_KEY, JSON.stringify(codesMap));
    });
}

audioPlayer.volume = Number(volBar.value);
videoPlayer.volume = Number(volBar.value);
bindFirebaseAuthPersistence();
renderSessionUI();
verifyScreenAndLayout();
updatePlayerChrome();
renderHomeGrid();
renderUpNext();
if (items.length) loadAt(0);
initRealtimeCatalog();