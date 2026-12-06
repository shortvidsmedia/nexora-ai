
/* =========================================
   NEXORA AI - MAIN APPLICATION
   ========================================= */

const translations = {
  tr: {
    workspace:"ÇALIŞMA ALANI", overview:"Genel Bakış",
    image:"Görsel Studio", video:"Video Studio",
    music:"Müzik Studio", voice:"Ses Studio",
    text:"Metin Studio", credits:"KULLANIM KREDİSİ",
    creditsNote:"AI bağlantısı kurulunca krediler burada görünecek.",
    settings:"Ayarlar", freePreview:"Ücretsiz önizleme",
    systemPreview:"SİSTEM ÖNİZLEME", upgrade:"Pro'ya Geç ↗",
    creativeWorkspace:"YENİ NESİL YARATICI ÇALIŞMA ALANI",
    welcome:"Hayal et.", create:"NEXORA ile üret.",
    welcomeSub:"Fikirlerini görsele, videoya, sese ve çok daha fazlasına dönüştür.",
    earlyAccess:"ERKEN ERİŞİM",
    allInOne:"ALL-IN-ONE AI CREATIVE STUDIO",
    heroTitle:"Yaratıcılığının<br>yeni merkezi.",
    heroSub:"Tek bir alanda fikir üret, içeriklerini planla ve yaratıcı iş akışını yönet.",
    startCreating:"Üretmeye Başla", tools:"ARAÇLAR",
    chooseStudio:"Bir stüdyo seç", modules:"5 MODÜL",
    imageDesc:"Metinden görsel, konsept ve yaratıcı tasarımlar.",
    videoDesc:"Fikirlerini hareketli sahnelere dönüştür.",
    musicDesc:"Müzik, atmosfer ve ses fikirleri geliştir.",
    voiceDesc:"Seslendirme ve ses iş akışlarını yönet.",
    textDesc:"Senaryo, fikir, başlık ve metin oluştur.",
    quickStart:"HIZLI BAŞLANGIÇ", howItWorks:"Nasıl çalışır?",
    stepOne:"Bir stüdyo seç", stepTwo:"Fikrini ve ayarlarını gir",
    stepThree:"Görsel Studio ile üret; diğer modüller geliştirme aşamasında.",
    previewTitle:"Geliştirme durumu",
    previewText:"Görsel Studio aktif. Video, müzik, ses ve metin modülleri geliştirme aşamasındadır.",
    footerPreview:"İLK SÜRÜM · ÖNİZLEME", back:"Genel Bakış",
    studioModule:"STÜDYO MODÜLÜ", yourPrompt:"FİKRİN / PROMPT'UN",
    promptPlaceholder:"Nasıl bir içerik oluşturmak istiyorsun?",
    style:"Stil", format:"Format", cinematic:"Sinematik",
    minimal:"Minimal", realistic:"Gerçekçi", fantasy:"Fantezi",
    generate:"Görsel Oluştur",
    formHint:"NEXORA AI görsel motoru aktif. Fikrini yaz ve üretmeye başla.",
    generating:"Görsel hazırlanıyor...",
    download:"⬇ Görseli İndir",
    downloading:"İndirme hazırlanıyor...",
    result:"SONUÇ ALANI", resultEmpty:"Yaratımın burada görünecek",
    resultSub:"Oluşturduğun içerikler bu alanda gösterilecek.",
    promptRequired:"Önce bir görsel açıklaması yazmalısın.",
    accountNotReady:"Hesap bağlantısı henüz hazır değil.",
    resultMissing:"Sonuç alanı bulunamadı.",
    loginRequired:"Devam etmek için giriş yapmalısın.",
    imageSuccess:"Görsel başarıyla oluşturuldu!",
    downloadStarted:"Görsel indirme başlatıldı!",
    downloadFailed:"İndirme başlatılamadı. Görsele uzun basarak indirebilirsin.",
    serverImageMissing:"Sunucudan görsel verisi gelmedi.",
    upgradeMessage:"Üyelik sistemi sonraki geliştirme aşamasında eklenecek."
  },

  en: {
    workspace:"WORKSPACE", overview:"Overview",
    image:"Image Studio", video:"Video Studio",
    music:"Music Studio", voice:"Voice Studio",
    text:"Text Studio", credits:"USAGE CREDITS",
    creditsNote:"Credits will appear here after AI integration.",
    settings:"Settings", freePreview:"Free preview",
    systemPreview:"SYSTEM PREVIEW", upgrade:"Upgrade to Pro ↗",
    creativeWorkspace:"NEXT-GEN CREATIVE WORKSPACE",
    welcome:"Imagine.", create:"Create with NEXORA.",
    welcomeSub:"Turn your ideas into images, videos, audio and more.",
    earlyAccess:"EARLY ACCESS",
    allInOne:"ALL-IN-ONE AI CREATIVE STUDIO",
    heroTitle:"Your new home<br>for creativity.",
    heroSub:"Create ideas, plan content and manage your creative workflow in one place.",
    startCreating:"Start Creating", tools:"TOOLS",
    chooseStudio:"Choose a studio", modules:"5 MODULES",
    imageDesc:"Generate images, concepts and creative designs from text.",
    videoDesc:"Turn your ideas into moving scenes.",
    musicDesc:"Develop music, atmospheres and sound ideas.",
    voiceDesc:"Manage voiceovers and audio workflows.",
    textDesc:"Create scripts, ideas, headlines and copy.",
    quickStart:"QUICK START", howItWorks:"How it works",
    stepOne:"Choose a studio", stepTwo:"Enter your idea and settings",
    stepThree:"Generate images; other modules are in development.",
    previewTitle:"Development status",
    previewText:"Image Studio is active. Video, music, voice and text modules are in development.",
    footerPreview:"FIRST RELEASE · PREVIEW", back:"Overview",
    studioModule:"STUDIO MODULE", yourPrompt:"YOUR IDEA / PROMPT",
    promptPlaceholder:"What would you like to create?",
    style:"Style", format:"Format", cinematic:"Cinematic",
    minimal:"Minimal", realistic:"Realistic", fantasy:"Fantasy",
    generate:"Generate Image",
    formHint:"NEXORA AI image engine is active. Enter your idea and start creating.",
    generating:"Generating image...",
    download:"⬇ Download Image",
    downloading:"Preparing download...",
    result:"RESULT AREA", resultEmpty:"Your creation will appear here",
    resultSub:"Your generated content will appear here.",
    promptRequired:"Please enter an image description first.",
    accountNotReady:"Account connection is not ready yet.",
    resultMissing:"Result area could not be found.",
    loginRequired:"Please log in to continue.",
    imageSuccess:"Image generated successfully!",
    downloadStarted:"Image download started!",
    downloadFailed:"Download failed. You can long-press the image to save it.",
    serverImageMissing:"No image data was received from the server.",
    upgradeMessage:"Membership will be added in a later development phase."
  }
};

let lang = "tr";

const $ = selector => document.querySelector(selector);

function notify(message, duration = 3500) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[lang][el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });

  document.querySelectorAll("[data-placeholder]").forEach(el => {
    const value = translations[lang][el.dataset.placeholder];
    if (value !== undefined) el.placeholder = value;
  });

  const languageButton = $("#langBtn");
  if (languageButton) {
    languageButton.textContent = lang === "tr" ? "EN" : "TR";
  }

  const downloadButton = $("#nexoraDownloadImage");
  if (downloadButton) {
    downloadButton.textContent = translations[lang].download;
  }
}

const descriptions = {
  image:["image","imageDesc"],
  video:["video","videoDesc"],
  music:["music","musicDesc"],
  voice:["voice","voiceDesc"],
  text:["text","textDesc"],
  settings:["settings","previewText"]
};

function closeMobileMenu() {
  $("#sidebar")?.classList.remove("open");
}

function showView(view) {
  const home = view === "home";

  $("#homeView")?.classList.toggle("hidden", !home);
  $("#toolView")?.classList.toggle("hidden", home);

  document.querySelectorAll(".nav-item[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  if (!home) {
    const keys = descriptions[view] || descriptions.image;

    $("#toolTitle").textContent = translations[lang][keys[0]];
    $("#toolDesc").textContent = translations[lang][keys[1]];
    $("#crumb").textContent = translations[lang][keys[0]];
  } else {
    $("#crumb").textContent = translations[lang].overview;
  }

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("#langBtn")?.addEventListener("click", () => {
  setLanguage(lang === "tr" ? "en" : "tr");
});

document.querySelectorAll("[data-view]").forEach(element => {
  element.addEventListener("click", () => {
    showView(element.dataset.view);
  });
});

$("#backHome")?.addEventListener("click", () => showView("home"));

$("#menuBtn")?.addEventListener("click", event => {
  event.stopPropagation();
  $("#sidebar")?.classList.toggle("open");
});

document.addEventListener("click", event => {
  const sidebar = $("#sidebar");
  const menuButton = $("#menuBtn");

  if (
    sidebar?.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    !menuButton?.contains(event.target)
  ) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMobileMenu();
});


/* =========================================
   NEXORA AI - IMAGE DOWNLOAD
   Android-friendly Blob download
   ========================================= */

async function downloadGeneratedImage() {
  const image = $("#nexoraGeneratedImage");

  if (!image || !image.src) {
    notify(translations[lang].downloadFailed);
    return;
  }

  const button = $("#nexoraDownloadImage");

  if (button) {
    button.disabled = true;
    button.textContent = translations[lang].downloading;
  }

  try {
    // Data URI verisini Blob'a dönüştür.
    const response = await fetch(image.src);

    if (!response.ok) {
      throw new Error("Görsel dosyası okunamadı.");
    }

    const blob = await response.blob();
    const objectURL = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = objectURL;
    link.download = "NEXORA-AI-" + Date.now() + ".png";
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    link.remove();

    // Android tarayıcısının dosyayı işlemesi için süre tanı.
    setTimeout(() => URL.revokeObjectURL(objectURL), 60000);

    notify(translations[lang].downloadStarted);

  } catch (error) {
    console.error("NEXORA download error:", error);

    // Blob yöntemi başarısız olursa doğrudan data URI indir.
    try {
      const fallbackLink = document.createElement("a");
      fallbackLink.href = image.src;
      fallbackLink.download = "NEXORA-AI-" + Date.now() + ".png";
      fallbackLink.style.display = "none";

      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      fallbackLink.remove();

      notify(translations[lang].downloadStarted);

    } catch (fallbackError) {
      console.error("NEXORA fallback download error:", fallbackError);
      notify(translations[lang].downloadFailed);
    }

  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = translations[lang].download;
    }
  }
}

$("#nexoraDownloadImage")?.addEventListener("click", downloadGeneratedImage);


/* =========================================
   NEXORA AI - IMAGE GENERATION
   ========================================= */

$("#generateBtn")?.addEventListener("click", async () => {
  const button = $("#generateBtn");
  const prompt = $("#promptInput")?.value.trim();

  const resultPanel = $(".result-panel");
  const image = $("#nexoraGeneratedImage");
  const emptyResult = $("#nexoraEmptyResult");
  const resultActions = $("#nexoraResultActions");
  const buttonText = button?.querySelector("span");

  if (!prompt) {
    notify(translations[lang].promptRequired);
    return;
  }

  if (!window.nexoraClient) {
    notify(translations[lang].accountNotReady);
    return;
  }

  if (!resultPanel || !image || !resultActions) {
    notify(translations[lang].resultMissing);
    return;
  }

  button.disabled = true;

  if (buttonText) {
    buttonText.textContent = translations[lang].generating;
  }

  try {
    const { data, error } =
      await window.nexoraClient.auth.getSession();

    if (error) throw error;

    const token = data.session?.access_token;

    if (!token) {
      throw new Error(translations[lang].loginRequired);
    }

    const style =
      $("#styleSelect")?.selectedOptions[0]?.textContent || "";

    const format = $("#formatSelect")?.value || "16:9";

    const response = await fetch(
      "https://frosty-river-ec2b.disqoraofficial.workers.dev/generate-image",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          prompt: `${prompt}. Style: ${style}. Aspect ratio: ${format}.`
        })
      }
    );

    let result;

    try {
      result = await response.json();
    } catch {
      throw new Error("Sunucudan geçerli bir yanıt alınamadı.");
    }

    if (!response.ok) {
      throw new Error(result.error || "Görsel üretilemedi.");
    }

    if (!result.dataURI) {
      throw new Error(translations[lang].serverImageMissing);
    }

    // Eski görseli yenisiyle değiştir.
    image.src = result.dataURI;
    image.alt = prompt;
    image.style.display = "block";

    // Boş sonuç alanını gizle.
    if (emptyResult) {
      emptyResult.style.display = "none";
    }

    // İndirme butonunu görünür yap.
    resultActions.style.display = "block";

    const downloadButton = $("#nexoraDownloadImage");

    if (downloadButton) {
      downloadButton.textContent = translations[lang].download;
      downloadButton.disabled = false;
    }

    notify(translations[lang].imageSuccess);

  } catch (error) {
    console.error("NEXORA image generation error:", error);
    notify("Hata: " + error.message);

  } finally {
    button.disabled = false;

    if (buttonText) {
      buttonText.textContent = translations[lang].generate;
    }
  }
});


/* =========================================
   NEXORA AI - UPGRADE BUTTONS
   ========================================= */

document.querySelectorAll(".upgrade-btn").forEach(button => {
  button.addEventListener("click", () => {
    notify(translations[lang].upgradeMessage, 2600);
  });
});


/* =========================================
   NEXORA AI - SUPABASE AUTHENTICATION
   ========================================= */

const NEXORA_SUPABASE_URL =
  "https://smnnsbnnenwovoajguzs.supabase.co";

const NEXORA_SUPABASE_KEY =
  "sb_publishable_VYp9dwoFqXocFqrOeViRJw_MPvhRF_n";


async function startNexoraAccount() {
  try {
    if (
      !NEXORA_SUPABASE_KEY ||
      !NEXORA_SUPABASE_KEY.startsWith("sb_publishable_")
    ) {
      throw new Error("Supabase Publishable Key eksik veya geçersiz.");
    }

    // Supabase kütüphanesini yükle.
    if (!window.supabase) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src =
          "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

        script.onload = resolve;
        script.onerror = () => {
          reject(new Error("Supabase kütüphanesi yüklenemedi."));
        };

        document.head.appendChild(script);
      });
    }

    const db = window.supabase.createClient(
      NEXORA_SUPABASE_URL,
      NEXORA_SUPABASE_KEY
    );

    window.nexoraClient = db;

    // Hesap arayüzünü daha önce oluşturduysak tekrar oluşturma.
    if (document.getElementById("nexoraAccount")) return;

    const style = document.createElement("style");

    style.textContent = `
      #nexoraAccount {
        position:fixed;
        right:16px;
        bottom:18px;
        z-index:9000;
        padding:12px 20px;
        border:1px solid #895cff;
        border-radius:30px;
        color:white;
        background:linear-gradient(110deg,#762cff,#167bff);
        font-weight:bold;
        cursor:pointer;
      }

      #nexoraModal {
        display:none;
        position:fixed;
        inset:0;
        z-index:9999;
        align-items:center;
        justify-content:center;
        padding:18px;
        background:rgba(0,0,0,.85);
      }

      #nexoraModal.open {
        display:flex;
      }

      .nexora-card {
        width:100%;
        max-width:380px;
        padding:25px;
        box-sizing:border-box;
        border:1px solid #7547d9;
        border-radius:18px;
        background:#111326;
        color:white;
      }

      .nexora-card input {
        width:100%;
        box-sizing:border-box;
        padding:13px;
        margin:10px 0;
        border:1px solid #393b59;
        border-radius:8px;
        background:#080914;
        color:white;
      }

      #nexoraSubmit {
        width:100%;
        padding:13px;
        border:0;
        border-radius:8px;
        background:linear-gradient(110deg,#762cff,#167bff);
        color:white;
        font-weight:bold;
        cursor:pointer;
      }

      #nexoraSubmit:disabled {
        opacity:.6;
        cursor:wait;
      }

      #nexoraSwitch,
      #nexoraClose {
        margin-top:14px;
        padding:8px;
        border:0;
        background:none;
        color:#b69aff;
        cursor:pointer;
      }

      #nexoraMessage {
        font-size:13px;
        overflow-wrap:anywhere;
      }
    `;

    document.head.appendChild(style);

    const account = document.createElement("button");
    account.id = "nexoraAccount";
    account.textContent = "Giriş Yap";
    account.type = "button";
    document.body.appendChild(account);

    const modal = document.createElement("div");
    modal.id = "nexoraModal";

    modal.innerHTML = `
      <div class="nexora-card">
        <h2 id="nexoraTitle">NEXORA AI Giriş</h2>

        <form id="nexoraForm">
          <input
            id="nexoraName"
            type="text"
            placeholder="Adın"
            autocomplete="name"
            style="display:none"
          >

          <input
            id="nexoraEmail"
            type="email"
            placeholder="E-posta adresin"
            autocomplete="email"
            required
          >

          <input
            id="nexoraPassword"
            type="password"
            placeholder="Şifren (en az 8 karakter)"
            minlength="8"
            autocomplete="current-password"
            required
          >

          <button id="nexoraSubmit" type="submit">Giriş Yap</button>
        </form>

        <button id="nexoraSwitch" type="button">
          Hesabın yok mu? Kayıt ol
        </button>

        <br>

        <button id="nexoraClose" type="button">Kapat</button>

        <p id="nexoraMessage"></p>
      </div>
    `;

    document.body.appendChild(modal);

    const el = id => document.getElementById(id);
    let mode = "login";

    function showMessage(message) {
      el("nexoraMessage").textContent = message;
    }

    function openModal() {
      modal.classList.add("open");
      showMessage("");
    }

    function closeModal() {
      modal.classList.remove("open");
    }

    function setMode(value) {
      mode = value;

      const signup = mode === "signup";

      el("nexoraTitle").textContent =
        signup ? "Yeni Hesap Oluştur" : "NEXORA AI Giriş";

      el("nexoraSubmit").textContent =
        signup ? "Kayıt Ol" : "Giriş Yap";

      el("nexoraName").style.display =
        signup ? "block" : "none";

      el("nexoraName").required = signup;

      el("nexoraPassword").autocomplete =
        signup ? "new-password" : "current-password";

      el("nexoraSwitch").textContent = signup
        ? "Zaten hesabın var mı? Giriş yap"
        : "Hesabın yok mu? Kayıt ol";

      showMessage("");
    }

    async function updateAccount(user) {
      if (!user) {
        account.textContent = "Giriş Yap";
        return;
      }

      account.textContent = "Hesabım";

      const { data, error } = await db
        .from("profiles")
        .select("username, full_name, credits, plan")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Profil bilgisi alınamadı:", error.message);
        return;
      }

      console.log("NEXORA profil:", data);
    }

    // Giriş ve kayıt işlemleri.
    el("nexoraForm").addEventListener("submit", async event => {
      event.preventDefault();

      const email = el("nexoraEmail").value.trim();
      const password = el("nexoraPassword").value;
      const fullName = el("nexoraName").value.trim();
      const submit = el("nexoraSubmit");

      submit.disabled = true;
      showMessage("İşlem yapılıyor...");

      try {
        if (mode === "signup") {
          const { data, error } = await db.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName
              }
            }
          });

          if (error) throw error;

          if (data.session) {
            await updateAccount(data.user);
            closeModal();
            alert("Hesabın oluşturuldu. NEXORA AI'ye hoş geldin!");
          } else {
            showMessage(
              "Kayıt başarılı. E-posta adresine gelen doğrulama bağlantısını kontrol et."
            );
          }

        } else {
          const { data, error } = await db.auth.signInWithPassword({
            email,
            password
          });

          if (error) throw error;

          await updateAccount(data.user);
          closeModal();

          alert("Giriş başarılı. NEXORA AI'ye hoş geldin!");
        }

      } catch (error) {
        showMessage("Hata: " + error.message);

      } finally {
        submit.disabled = false;
      }
    });

    el("nexoraSwitch").addEventListener("click", () => {
      setMode(mode === "login" ? "signup" : "login");
    });

    el("nexoraClose").addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });

    account.addEventListener("click", async () => {
      try {
        const { data, error } = await db.auth.getSession();

        if (error) throw error;

        const user = data.session?.user;

        if (user) {
          const confirmed = confirm(
            "Hesabından çıkış yapmak istiyor musun?"
          );

          if (!confirmed) return;

          const { error: signOutError } = await db.auth.signOut();

          if (signOutError) throw signOutError;

          account.textContent = "Giriş Yap";
          alert("Çıkış yapıldı.");

        } else {
          setMode("login");
          openModal();
        }

      } catch (error) {
        alert("Hesap işlemi başarısız: " + error.message);
      }
    });

    // İlk oturum kontrolü.
    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError) throw sessionError;

    await updateAccount(sessionData.session?.user || null);

    // Oturum değişikliklerini dinle.
    db.auth.onAuthStateChange((_event, session) => {
      updateAccount(session?.user || null);
    });

    console.log("NEXORA AI Supabase bağlantısı hazır.");

  } catch (error) {
    console.error("NEXORA başlatma hatası:", error);
  }
}

setLanguage("tr");
startNexoraAccount();
