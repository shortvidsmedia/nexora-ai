const translations = {
tr:{workspace:"ÇALIŞMA ALANI",overview:"Genel Bakış",image:"Görsel Studio",video:"Video Studio",music:"Müzik Studio",voice:"Ses Studio",text:"Metin Studio",credits:"KULLANIM KREDİSİ",creditsNote:"AI bağlantısı kurulunca krediler burada görünecek.",settings:"Ayarlar",freePreview:"Ücretsiz önizleme",systemPreview:"SİSTEM ÖNİZLEME",upgrade:"Pro'ya Geç ↗",creativeWorkspace:"YENİ NESİL YARATICI ÇALIŞMA ALANI",welcome:"Hayal et.",create:"NEXORA ile üret.",welcomeSub:"Fikirlerini görsele, videoya, sese ve çok daha fazlasına dönüştür.",earlyAccess:"ERKEN ERİŞİM",allInOne:"ALL-IN-ONE AI CREATIVE STUDIO",heroTitle:"Yaratıcılığının<br>yeni merkezi.",heroSub:"Tek bir alanda fikir üret, içeriklerini planla ve yaratıcı iş akışını yönet.",startCreating:"Üretmeye Başla",tools:"ARAÇLAR",chooseStudio:"Bir stüdyo seç",modules:"5 MODÜL",imageDesc:"Metinden görsel, konsept ve yaratıcı tasarımlar.",videoDesc:"Fikirlerini hareketli sahnelere dönüştür.",musicDesc:"Müzik, atmosfer ve ses fikirleri geliştir.",voiceDesc:"Seslendirme ve ses iş akışlarını yönet.",textDesc:"Senaryo, fikir, başlık ve metin oluştur.",quickStart:"HIZLI BAŞLANGIÇ",howItWorks:"Nasıl çalışır?",stepOne:"Bir stüdyo seç",stepTwo:"Fikrini ve ayarlarını gir",stepThree:"AI bağlantısı aktif olduğunda üret",previewTitle:"Geliştirme önizlemesi",previewText:"Bu ilk sürüm arayüz ve gezinme prototipidir. Gerçek AI üretimi, güvenli sunucu bağlantıları eklendikten sonra açılacaktır.",footerPreview:"İLK SÜRÜM · ÖNİZLEME",back:"Genel Bakış",studioModule:"STÜDYO MODÜLÜ",yourPrompt:"FİKRİN / PROMPT'UN",promptPlaceholder:"Nasıl bir içerik oluşturmak istiyorsun?",style:"Stil",format:"Format",cinematic:"Sinematik",minimal:"Minimal",realistic:"Gerçekçi",fantasy:"Fantezi",generate:"Üretim bağlantısı bekleniyor",notConnected:"Henüz bir AI sağlayıcısı bağlanmadı. Bu ekrandan gerçek üretim yapılmaz.",result:"SONUÇ ALANI",resultEmpty:"Yaratımın burada görünecek",resultSub:"AI motoru bağlandığında oluşturduğun içerikler bu alanda gösterilecek."},
en:{workspace:"WORKSPACE",overview:"Overview",image:"Image Studio",video:"Video Studio",music:"Music Studio",voice:"Voice Studio",text:"Text Studio",credits:"USAGE CREDITS",creditsNote:"Credits will appear here after AI integration.",settings:"Settings",freePreview:"Free preview",systemPreview:"SYSTEM PREVIEW",upgrade:"Upgrade to Pro ↗",creativeWorkspace:"NEXT-GEN CREATIVE WORKSPACE",welcome:"Imagine.",create:"Create with NEXORA.",welcomeSub:"Turn your ideas into images, videos, audio and more.",earlyAccess:"EARLY ACCESS",allInOne:"ALL-IN-ONE AI CREATIVE STUDIO",heroTitle:"Your new home<br>for creativity.",heroSub:"Create ideas, plan content and manage your creative workflow in one place.",startCreating:"Start Creating",tools:"TOOLS",chooseStudio:"Choose a studio",modules:"5 MODULES",imageDesc:"Generate images, concepts and creative designs from text.",videoDesc:"Turn your ideas into moving scenes.",musicDesc:"Develop music, atmospheres and sound ideas.",voiceDesc:"Manage voiceovers and audio workflows.",textDesc:"Create scripts, ideas, headlines and copy.",quickStart:"QUICK START",howItWorks:"How it works",stepOne:"Choose a studio",stepTwo:"Enter your idea and settings",stepThree:"Generate when AI integration is active",previewTitle:"Development preview",previewText:"This first release is a UI and navigation prototype. Real AI generation will be enabled after secure server integrations are added.",footerPreview:"FIRST RELEASE · PREVIEW",back:"Overview",studioModule:"STUDIO MODULE",yourPrompt:"YOUR IDEA / PROMPT",promptPlaceholder:"What would you like to create?",style:"Style",format:"Format",cinematic:"Cinematic",minimal:"Minimal",realistic:"Realistic",fantasy:"Fantasy",generate:"Waiting for generation integration",notConnected:"No AI provider is connected yet. This screen does not generate real content.",result:"RESULT AREA",resultEmpty:"Your creation will appear here",resultSub:"Your generated content will appear here once an AI engine is connected."}
};
let lang="tr";
const $=s=>document.querySelector(s);
function setLanguage(next){lang=next;document.documentElement.lang=next;document.querySelectorAll("[data-i18n]").forEach(el=>{const val=translations[lang][el.dataset.i18n];if(val!==undefined)el.innerHTML=val});document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=translations[lang][el.dataset.placeholder]);$("#langBtn").textContent=lang==="tr"?"EN":"TR"}
$("#langBtn").addEventListener("click",()=>setLanguage(lang==="tr"?"en":"tr"));
const descriptions={image:["image","imageDesc"],video:["video","videoDesc"],music:["music","musicDesc"],voice:["voice","voiceDesc"],text:["text","textDesc"],settings:["settings","previewText"]};
function showView(view){const home=view==="home";$("#homeView").classList.toggle("hidden",!home);$("#toolView").classList.toggle("hidden",home);document.querySelectorAll(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(!home){const keys=descriptions[view]||descriptions.image;$("#toolTitle").textContent=translations[lang][keys[0]];$("#toolDesc").textContent=translations[lang][keys[1]];$("#crumb").textContent=translations[lang][keys[0]]}else{$("#crumb").textContent=translations[lang].overview}$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-view]").forEach(el=>el.addEventListener("click",()=>showView(el.dataset.view)));
$("#backHome").addEventListener("click",()=>showView("home"));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#generateBtn").addEventListener("click",()=>{const msg=lang==="tr"?"AI motoru henüz bağlanmadı. Bu özellik entegrasyondan sonra açılacak.":"AI engine is not connected yet. This feature will be enabled after integration.";const toast=$("#toast");toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)});
document.querySelectorAll(".upgrade-btn").forEach(b=>b.addEventListener("click",()=>{const toast=$("#toast");toast.textContent=lang==="tr"?"Üyelik sistemi sonraki geliştirme aşamasında eklenecek.":"Membership will be added in a later development phase.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}));
setLanguage("tr");

/* =========================================
   NEXORA AI - SUPABASE AUTHENTICATION
   ========================================= */

// 1. SUPABASE AYARLARI

const NEXORA_SUPABASE_URL =
  "https://smnnsbnnenwovoajguzs.supabase.co";

// SADECE BURAYA KENDİ PUBLISHABLE KEY'İNİ YAPIŞTIR
const NEXORA_SUPABASE_KEY =
  "BURAYA_PUBLISHABLE_KEY_YAPISTIR";


async function startNexoraAccount() {
  try {

    // Supabase kütüphanesini yükle
    if (!window.supabase) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }

    if (
      !NEXORA_SUPABASE_KEY ||
      NEXORA_SUPABASE_KEY === ""sb_publishable_VYp9dwoFqXocFqrOeViRJw_MPvhRF_n"
    ) {
      console.error("Supabase Publishable Key girilmedi.");
      return;
    }

    const db = window.supabase.createClient(
      NEXORA_SUPABASE_URL,
      NEXORA_SUPABASE_KEY
    );

    window.nexoraClient = db;

    // TASARIM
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

    // HESAP BUTONU
    const account = document.createElement("button");
    account.id = "nexoraAccount";
    account.textContent = "Giriş Yap";
    document.body.appendChild(account);

    // GİRİŞ / KAYIT PENCERESİ
    const modal = document.createElement("div");
    modal.id = "nexoraModal";

    modal.innerHTML = `
      <div class="nexora-card">

        <h2 id="nexoraTitle">NEXORA AI</h2>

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

          <button id="nexoraSubmit" type="submit">
            Giriş Yap
          </button>

        </form>

        <button id="nexoraSwitch">
          Hesabın yok mu? Kayıt ol
        </button>

        <br>

        <button id="nexoraClose">
          Kapat
        </button>

        <p id="nexoraMessage"></p>

      </div>
    `;

    document.body.appendChild(modal);

    const el = id => document.getElementById(id);

    let mode = "login";

    function showMessage(value) {
      el("nexoraMessage").textContent = value;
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

      el("nexoraSwitch").textContent =
        signup
          ? "Zaten hesabın var mı? Giriş yap"
          : "Hesabın yok mu? Kayıt ol";

      showMessage("");
    }

    // PROFİL BİLGİLERİNİ AL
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

    // GİRİŞ / KAYIT İŞLEMİ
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
            email: email,
            password: password,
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
            email: email,
            password: password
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

    // KAYIT VE GİRİŞ ARASINDA GEÇİŞ
    el("nexoraSwitch").addEventListener("click", () => {
      setMode(mode === "login" ? "signup" : "login");
    });

    // PENCEREYİ KAPAT
    el("nexoraClose").addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });

    // HESAP BUTONU
    account.addEventListener("click", async () => {
      const { data } = await db.auth.getSession();
      const user = data.session?.user;

      if (user) {
        const confirmed = confirm("Hesabından çıkış yapmak istiyor musun?");

        if (!confirmed) return;

        const { error } = await db.auth.signOut();

        if (error) {
          alert("Çıkış hatası: " + error.message);
          return;
        }

        account.textContent = "Giriş Yap";
        alert("Çıkış yapıldı.");
      } else {
        setMode("login");
        openModal();
      }
    });

    // OTURUM DURUMUNU KONTROL ET
    const { data: sessionData } = await db.auth.getSession();

    await updateAccount(
      sessionData.session?.user || null
    );

    // OTURUM DEĞİŞİKLİKLERİNİ DİNLE
    db.auth.onAuthStateChange((_event, session) => {
      updateAccount(session?.user || null);
    });

    console.log("NEXORA AI Supabase bağlantısı hazır.");

  } catch (error) {
    console.error("NEXORA başlatma hatası:", error);
  }
}

// UYGULAMAYI BAŞLAT
startNexoraAccount();
          
