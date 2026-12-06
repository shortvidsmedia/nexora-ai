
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
    stepThree:"AI bağlantısı aktif olduğunda üret",
    previewTitle:"Geliştirme önizlemesi",
    previewText:"Bu ilk sürüm arayüz ve gezinme prototipidir. Gerçek AI üretimi, güvenli sunucu bağlantıları eklendikten sonra açılacaktır.",
    footerPreview:"İLK SÜRÜM · ÖNİZLEME", back:"Genel Bakış",
    studioModule:"STÜDYO MODÜLÜ", yourPrompt:"FİKRİN / PROMPT'UN",
    promptPlaceholder:"Nasıl bir içerik oluşturmak istiyorsun?",
    style:"Stil", format:"Format", cinematic:"Sinematik",
    minimal:"Minimal", realistic:"Gerçekçi", fantasy:"Fantezi",
    generate:"Üretim bağlantısı bekleniyor",
    notConnected:"Henüz bir AI sağlayıcısı bağlanmadı. Bu ekrandan gerçek üretim yapılmaz.",
    result:"SONUÇ ALANI", resultEmpty:"Yaratımın burada görünecek",
    resultSub:"Oluşturduğun içerikler bu alanda gösterilecek."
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
    stepThree:"Generate when AI integration is active",
    previewTitle:"Development preview",
    previewText:"This first release is a UI and navigation prototype. Real AI generation will be enabled after secure server integrations are added.",
    footerPreview:"FIRST RELEASE · PREVIEW", back:"Overview",
    studioModule:"STUDIO MODULE", yourPrompt:"YOUR IDEA / PROMPT",
    promptPlaceholder:"What would you like to create?",
    style:"Style", format:"Format", cinematic:"Cinematic",
    minimal:"Minimal", realistic:"Realistic", fantasy:"Fantasy",
    generate:"Waiting for generation integration",
    notConnected:"No AI provider is connected yet. This screen does not generate real content.",
    result:"RESULT AREA", resultEmpty:"Your creation will appear here",
    resultSub:"Your generated content will appear here."
  }
};

let lang = "tr";
const $ = selector => document.querySelector(selector);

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

  const button = $("#langBtn");
  if (button) button.textContent = lang === "tr" ? "EN" : "TR";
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
  element.addEventListener("click", () => showView(element.dataset.view));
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
   NEXORA AI - IMAGE GENERATION + DOWNLOAD
   ========================================= */

$("#generateBtn")?.addEventListener("click", async () => {
  const button = $("#generateBtn");
  const prompt = $("#promptInput")?.value.trim();
  const toast = $("#toast");
  const resultPanel = document.querySelector(".result-panel");

  const notify = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
  };

  if (!prompt) {
    notify("Önce bir görsel açıklaması yazmalısın.");
    return;
  }

  if (!window.nexoraClient) {
    notify("Hesap bağlantısı henüz hazır değil.");
    return;
  }

  if (!resultPanel) {
    notify("Sonuç alanı bulunamadı.");
    return;
  }

  button.disabled = true;
  const buttonText = button.querySelector("span");

  if (buttonText) {
    buttonText.textContent = "Görsel hazırlanıyor...";
  }

  try {
    const { data, error } =
      await window.nexoraClient.auth.getSession();

    if (error) throw error;

    const token = data.session?.access_token;

    if (!token) {
      throw new Error("Devam etmek için giriş yapmalısın.");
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

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Görsel üretilemedi.");
    }

    if (!result.dataURI) {
      throw new Error("Sunucudan görsel verisi gelmedi.");
    }

    resultPanel.querySelector(".empty-result")?.remove();

    let image = resultPanel.querySelector("#nexoraGeneratedImage");

    if (!image) {
      image = document.createElement("img");
      image.id = "nexoraGeneratedImage";
      image.style.cssText =
        "display:block;width:100%;height:auto;max-height:600px;object-fit:contain;border-radius:14px;margin-top:15px;";
      resultPanel.appendChild(image);
    }

    image.src = result.dataURI;
    image.alt = prompt;

    // Görsel indirme butonu
    let downloadButton =
      resultPanel.querySelector("#nexoraDownloadImage");

    if (!downloadButton) {
      downloadButton = document.createElement("button");
      downloadButton.id = "nexoraDownloadImage";
      downloadButton.type = "button";
      downloadButton.textContent =
        lang === "tr" ? "⬇ Görseli İndir" : "⬇ Download Image";

      downloadButton.style.cssText = `
        display:block;
        width:100%;
        margin-top:15px;
        padding:14px;
        border:0;
        border-radius:10px;
        background:linear-gradient(110deg,#762cff,#167bff);
        color:white;
        font-size:15px;
        font-weight:bold;
        cursor:pointer;
      `;

      resultPanel.appendChild(downloadButton);

      downloadButton.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = image.src;
        link.download = "NEXORA-AI-" + Date.now() + ".png";

        document.body.appendChild(link);
        link.click();
        link.remove();

        notify(
          lang === "tr"
            ? "Görsel indirme başlatıldı!"
            : "Image download started!"
        );
      });
    } else {
      downloadButton.textContent =
        lang === "tr" ? "⬇ Görseli İndir" : "⬇ Download Image";
    }

    notify(
      lang === "tr"
        ? "Görsel başarıyla oluşturuldu!"
        : "Image generated successfully!"
    );

  } catch (error) {
    notify("Hata: " + error.message);

  } finally {
    button.disabled = false;

    if (buttonText) {
      buttonText.textContent =
        lang === "tr" ? "Görsel Oluştur" : "Generate Image";
    }
  }
});


/* =========================================
   NEXORA AI - UPGRADE BUTTONS
   ========================================= */

document.querySelectorAll(".upgrade-btn").forEach(button => {
  button.addEventListener("click", () => {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = lang === "tr"
      ? "Üyelik sistemi sonraki geliştirme aşamasında eklenecek."
      : "Membership will be added in a later development phase.";

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  });
});

setLanguage("tr");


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

    // Supabase kütüphanesini yükle
    if (!window.supabase) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src =
          "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

        script.onload = resolve;
        script.onerror = () => reject(
          new Error("Supabase kütüphanesi yüklenemedi.")
        );

        document.head.appendChild(script);
      });
    }

    const db = window.supabase.createClient(
      NEXORA_SUPABASE_URL,
      NEXORA_SUPABASE_KEY
    );

    window.nexoraClient = db;

    // Hesap butonu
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

    // Profil bilgilerini al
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

    // Giriş ve kayıt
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

    // Kayıt ve giriş arasında geçiş
    el("nexoraSwitch").addEventListener("click", () => {
      setMode(mode === "login" ? "signup" : "login");
    });

    el("nexoraClose").addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });

    // Hesap butonu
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

    // İlk oturum kontrolü
    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError) throw sessionError;

    await updateAccount(sessionData.session?.user || null);

    // Oturum değişikliklerini dinle
    db.auth.onAuthStateChange((_event, session) => {
      updateAccount(session?.user || null);
    });

    console.log("NEXORA AI Supabase bağlantısı hazır.");

  } catch (error) {
    console.error("NEXORA başlatma hatası:", error);
  }
}

startNexoraAccount();
