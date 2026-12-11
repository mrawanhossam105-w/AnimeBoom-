 const ROYAL_LOGO_SVG = `
            <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                <defs>
                    <linearGradient id="bgSkyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#22d3ee"/>
                        <stop offset="50%" stop-color="#0ea5e9"/>
                        <stop offset="100%" stop-color="#1d4ed8"/>
                    </linearGradient>
                    <linearGradient id="royalGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#fff3a1"/>
                        <stop offset="45%" stop-color="#ffd700"/>
                        <stop offset="100%" stop-color="#b45309"/>
                    </linearGradient>
                    <linearGradient id="comicRedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#ff3b5c"/>
                        <stop offset="100%" stop-color="#991b1b"/>
                    </linearGradient>
                </defs>
                <!-- Vibrant Cyan-to-Blue Background -->
                <circle cx="110" cy="110" r="108" fill="url(#bgSkyGrad)"/>
                <!-- Decorative Arc Ring -->
                <path d="M 22 125 A 90 90 0 0 0 198 125" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
                <!-- Ornamental Diamond Crest Behind Text -->
                <polygon points="110,58 164,110 110,164 56,110" fill="#0f172a" stroke="url(#royalGoldGrad)" stroke-width="4"/>
                <polygon points="110,68 152,110 110,152 68,110" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <!-- Top Royal Golden Crown (NO CROSS - Rounded Golden Finial Orb on Peak) -->
                <g transform="translate(68, 12)">
                    <!-- Crown Base Band -->
                    <rect x="16" y="38" width="52" height="9" rx="3" fill="url(#royalGoldGrad)" stroke="#451a03" stroke-width="1.5"/>
                    <!-- Crown Arches -->
                    <path d="M 18 38 C 8 22, 24 12, 42 15 C 60 12, 76 22, 66 38 Z" fill="url(#royalGoldGrad)" stroke="#451a03" stroke-width="1.5"/>
                    <path d="M 30 38 C 28 22, 36 15, 42 15 C 48 15, 56 22, 54 38" fill="none" stroke="#451a03" stroke-width="1.4"/>
                    <!-- Rounded Golden Finial Peak (Replaced Cross) -->
                    <circle cx="42" cy="9" r="5" fill="url(#royalGoldGrad)" stroke="#451a03" stroke-width="1.5"/>
                    <circle cx="42" cy="14" r="2.5" fill="#fff3a1"/>
                    <!-- Jewels on Base -->
                    <circle cx="28" cy="42.5" r="2" fill="#ef4444"/>
                    <circle cx="42" cy="42.5" r="2.4" fill="#00e5ff"/>
                    <circle cx="56" cy="42.5" r="2" fill="#ef4444"/>
                </g>
                <!-- Side Mini Crowns -->
                <polygon points="24,95 34,82 42,93 50,82 54,102 28,106" fill="url(#royalGoldGrad)" stroke="#451a03" stroke-width="1.4"/>
                <polygon points="196,95 186,82 178,93 170,82 166,102 192,106" fill="url(#royalGoldGrad)" stroke="#451a03" stroke-width="1.4"/>
                <!-- Bold White ANIME Typography -->
                <text x="110" y="112" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="31" fill="#ffffff" stroke="#090d16" stroke-width="4" paint-order="stroke">ANIME</text>
                <!-- Comic Red BOOM! Typography -->
                <text x="110" y="143" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="34" fill="url(#comicRedGrad)" stroke="#ffd700" stroke-width="4.5" paint-order="stroke">BOOM!</text>
                <!-- Bottom Curved Label -->
                <text x="110" y="188" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="900" font-size="16" fill="#ffffff" letter-spacing="1.5">AnimeBoom</text>
            </svg>
        `;

 function renderBrandLogos() {
     const savedLogo = localStorage.getItem('animeboom_custom_logo');
     const containers = ['navbar-logo-container', 'footer-logo-container'];
     containers.forEach(id => {
         const el = document.getElementById(id);
         if (!el) return;
         if (savedLogo) {
             el.innerHTML = `<img src="${savedLogo}" alt="AnimeBoom Logo" class="w-full h-full object-cover">`;
         } else {
             el.innerHTML = ROYAL_LOGO_SVG;
         }
     });
 }

 function triggerLogoUpload() {
     document.getElementById('royal-logo-file-input').click();
 }

 function handleLogoUpload(event) {
     const file = event.target.files[0];
     if (!file) return;
     const reader = new FileReader();
     reader.onload = function(e) {
         try {
             localStorage.setItem('animeboom_custom_logo', e.target.result);
             renderBrandLogos();
             showToast('تم تحديث شعار AnimeBoom الملكي بنجاح!', 'gold');
         } catch (err) {
             showToast('حجم الصورة كبير جداً، يرجى اختيار صورة أصغر.', 'crimson');
         }
     };
     reader.readAsDataURL(file);
 }

 /* -------------------------------------------------------------------------
    7.2 PROCEDURAL CUSTOM ANIME & CARTOON SVG POSTER GENERATOR
    ------------------------------------------------------------------------- */
 function generateAnimePosterSVG(item) {
     const [c1, c2, c3] = item.palette;
     const seed = item.id * 37;
     const cx1 = 40 + (seed % 140);
     const cy1 = 50 + ((seed * 3) % 160);
     const cx2 = 180 - (seed % 110);
     const cy2 = 220 + ((seed * 7) % 120);

     return `
                <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                    <defs>
                        <linearGradient id="pGrad-${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="${c1}"/>
                            <stop offset="55%" stop-color="${c2}"/>
                            <stop offset="100%" stop-color="${c3}"/>
                        </linearGradient>
                        <radialGradient id="glow-${item.id}" cx="50%" cy="38%" r="55%">
                            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
                            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <rect width="300" height="400" fill="url(#pGrad-${item.id})"/>
                    <circle cx="${cx1}" cy="${cy1}" r="110" fill="url(#glow-${item.id})"/>
                    <circle cx="${cx2}" cy="${cy2}" r="85" fill="${c3}" opacity="0.35"/>
                    <!-- Dynamic Speed Lines -->
                    <g stroke="#ffffff" stroke-opacity="0.14" stroke-width="2">
                        <line x1="0" y1="${seed % 120}" x2="300" y2="${260 + (seed % 90)}"/>
                        <line x1="300" y1="${(seed * 2) % 140}" x2="0" y2="${220 + (seed % 110)}"/>
                        <polygon points="150,65 235,215 65,215" fill="none" stroke="#ffd700" stroke-opacity="0.28" stroke-width="2.5"/>
                        <circle cx="150" cy="175" r="64" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
                    </g>
                    <!-- Center Emblem Silhouette -->
                    <circle cx="150" cy="175" r="46" fill="rgba(7,9,19,0.52)" stroke="#ffd700" stroke-opacity="0.55" stroke-width="2"/>
                    <text x="150" y="188" text-anchor="middle" font-size="38" fill="#ffffff">${item.emblemEmoji}</text>
                    <!-- Bottom Dark Vignette & Stylized Title -->
                    <rect x="0" y="255" width="300" height="145" fill="url(#darkFade-${item.id})" opacity="0.88"/>
                    <linearGradient id="darkFade-${item.id}" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#070913" stop-opacity="0"/>
                        <stop offset="45%" stop-color="#070913" stop-opacity="0.85"/>
                        <stop offset="100%" stop-color="#070913" stop-opacity="0.98"/>
                    </linearGradient>
                    <text x="150" y="328" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="900" font-size="16" fill="#ffd700">${item.enTitle.toUpperCase()}</text>
                    <text x="150" y="352" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="800" font-size="13" fill="#ffffff">${item.studio}</text>
                </svg>
            `;
 }

 /* -------------------------------------------------------------------------
    7.3 COMPREHENSIVE ANIME & CARTOON CATALOG (64 ENTRIES)
    ------------------------------------------------------------------------- */
 const ANIME_CATALOG = [{
     id: 1,
     title: "هجوم العمالقة: الفصل الأخير",
     enTitle: "Attack on Titan",
     category: "anime",
     genres: ["أكشن", "دراما", "خيال مظلم", "غموض"],
     rating: 9.8,
     year: 2024,
     era: "2020s",
     episodes: 94,
     status: "مكتمل",
     studio: "MAPPA",
     dubbed: true,
     spotlight: true,
     topRank: 1,
     palette: ["#1e1b4b", "#991b1b", "#f59e0b"],
     emblemEmoji: "⚔️",
     characters: ["إيرين ييغر", "ليفاي أكرمان", "ميكاسا أكرمان"],
     synopsis: "بعد مئات السنين من الاختباء خلف الأسوار العملاقة، يكتشف إيرين ييغر ورفاقه الحقيقة الصادمة للعالم خارج الجدران في ملحمة حربية لا تُنسى."
 }, {
     id: 2,
     title: "قاتل الشياطين: قلعة اللانهاية",
     enTitle: "Demon Slayer",
     category: "anime",
     genres: ["أكشن", "مغامرات", "خيال", "تاريخي"],
     rating: 9.7,
     year: 2025,
     era: "2025",
     episodes: 63,
     status: "مستمر",
     studio: "Ufotable",
     dubbed: true,
     spotlight: true,
     topRank: 2,
     palette: ["#064e3b", "#0ea5e9", "#f43f5e"],
     emblemEmoji: "🔥",
     characters: ["تانجيرو كامادو", "نيزوكو", "زينيتسو", "رينغوكو"],
     synopsis: "ينطلق تانجيرو في رحلة محفوفة بالمخاطر ليصبح صياد شياطين ويعيد شقيقته نيزوكو إلى هيئتها البشرية بعد مجزرة مروعة."
 }, {
     id: 3,
     title: "ون بيس: ملحمة الإمبراطور",
     enTitle: "One Piece",
     category: "anime",
     genres: ["مغامرات", "أكشن", "كوميديا", "خيال"],
     rating: 9.7,
     year: 2026,
     era: "2026",
     episodes: 1125,
     status: "مستمر",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: true,
     topRank: 3,
     palette: ["#0369a1", "#f59e0b", "#ef4444"],
     emblemEmoji: "🏴‍☠️",
     characters: ["مونكي دي لوفي", "رورونوا زورو", "نامي", "سانجي"],
     synopsis: "يبحر لوفي وطاقم قبعة القش عبر البحار الخطرة بحثاً عن الكنز الأسطوري ون بيس ليصبح ملك القراصنة الأعظم."
 }, {
     id: 4,
     title: "سولو ليفيلينغ: نهوض الظلال",
     enTitle: "Solo Leveling",
     category: "anime",
     genres: ["أكشن", "خيال", "مغامرات"],
     rating: 9.6,
     year: 2025,
     era: "2025",
     episodes: 25,
     status: "مستمر",
     studio: "A-1 Pictures",
     dubbed: true,
     spotlight: true,
     topRank: 4,
     palette: ["#090d16", "#6d28d9", "#00e5ff"],
     emblemEmoji: "🗡️",
     characters: ["سونغ جين وو", "تشا هاي إن", "إيغريس"],
     synopsis: "أضعف صياد في البشرية يحصل على نظام غامض يمنحه القدرة على رفع مستواه بلا حدود ليصبح ملك الظلال."
 }, {
     id: 5,
     title: "جوجوتسو كايسن: حادثة شيبويا",
     enTitle: "Jujutsu Kaisen",
     category: "anime",
     genres: ["أكشن", "خيال مظلم", "مدرسي"],
     rating: 9.5,
     year: 2024,
     era: "2020s",
     episodes: 47,
     status: "مستمر",
     studio: "MAPPA",
     dubbed: false,
     spotlight: false,
     topRank: 5,
     palette: ["#1e1b4b", "#7c3aed", "#ec4899"],
     emblemEmoji: "👁️",
     characters: ["ساتورو غوجو", "يوجي إيتادوري", "ميغومي فوشيغورو"],
     synopsis: "يبتلع يوجي إيتادوري تعويذة ملعونة شديدة الخطورة وينضم إلى مدرسة السحرة لمواجهة اللعنات وحماية الأبرياء."
 }, {
     id: 6,
     title: "ناروتو شيبودن",
     enTitle: "Naruto Shippuden",
     category: "anime",
     genres: ["أكشن", "مغامرات", "نينجا"],
     rating: 9.4,
     year: 2017,
     era: "classic",
     episodes: 500,
     status: "مكتمل",
     studio: "Pierrot",
     dubbed: true,
     spotlight: false,
     topRank: 6,
     palette: ["#7c2d12", "#ea580c", "#facc15"],
     emblemEmoji: "🍥",
     characters: ["ناروتو أوزوماكي", "ساسكي أوتشيها", "إيتاتشي", "كاكاشي"],
     synopsis: "يعود ناروتو إلى قرية الورق بعد تدريبات شاقة لإنقاذ صديقه ساسكي ومواجهة منظمة الأكاتسوكي وتحقيق حلمه بأن يصبح الهوكاغي."
 }, {
     id: 7,
     title: "دراغون بول سوبر: غريزة الأبطال",
     enTitle: "Dragon Ball Super",
     category: "anime",
     genres: ["أكشن", "مغامرات", "خيال علمي"],
     rating: 9.3,
     year: 2024,
     era: "2020s",
     episodes: 131,
     status: "مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     topRank: 7,
     palette: ["#1d4ed8", "#00e5ff", "#f97316"],
     emblemEmoji: "🐉",
     characters: ["سون غوكو", "فيجيتا", "بيروس", "غوهان"],
     synopsis: "يخوض غوكو وفيجيتا بطولات الأكوان المتعددة ويصلان إلى مستويات غير مسبوقة من القوة للدفاع عن كوكب الأرض."
 }, {
     id: 8,
     title: "القناص (Hunter x Hunter)",
     enTitle: "Hunter x Hunter",
     category: "anime",
     genres: ["مغامرات", "أكشن", "خيال"],
     rating: 9.6,
     year: 2014,
     era: "classic",
     episodes: 148,
     status: "مكتمل",
     studio: "Madhouse",
     dubbed: true,
     spotlight: false,
     topRank: 8,
     palette: ["#065f46", "#10b981", "#facc15"],
     emblemEmoji: "🎣",
     characters: ["غون فريكس", "كيلوا زولديك", "كورابيكا", "هيسوكا"],
     synopsis: "ينطلق الفتى غون في اختبار الصيادين الصعب بحثاً عن والده الأسطوري جين برفقة أصدقائه الأوفياء."
 }, {
     id: 9,
     title: "آركين: أسطورة مدينتين",
     enTitle: "Arcane",
     category: "cartoon",
     genres: ["أكشن", "دراما", "خيال علمي"],
     rating: 9.6,
     year: 2024,
     era: "2020s",
     episodes: 18,
     status: "مكتمل",
     studio: "Fortiche",
     dubbed: true,
     spotlight: true,
     topRank: 9,
     palette: ["#1e1b4b", "#db2777", "#06b6d4"],
     emblemEmoji: "⚙️",
     characters: ["فاي", "جينكس", "جايس", "فيكتور"],
     synopsis: "وسط الصراع المحتدم بين مدينة بيلتوفر المزدهرة وزون المظلمة، تقف شقيقتان على طرفي نقيض في حرب التكنولوجيا والسحر."
 }, {
     id: 10,
     title: "أفاتار: مسخر الهواء الأخير",
     enTitle: "Avatar The Last Airbender",
     category: "cartoon",
     genres: ["مغامرات", "خيال", "كوميديا"],
     rating: 9.5,
     year: 2008,
     era: "classic",
     episodes: 61,
     status: "مكتمل",
     studio: "Nickelodeon",
     dubbed: true,
     spotlight: false,
     topRank: 10,
     palette: ["#0284c7", "#38bdf8", "#f59e0b"],
     emblemEmoji: "🌪️",
     characters: ["آنغ", "كاتارا", "سوكا", "زوكو", "العم إيروه"],
     synopsis: "يستيقظ الفتى آنغ بعد مئة عام من التجمد ليتعلم تسخير العناصر الأربعة ويعيد السلام إلى العالم."
 }, {
     id: 11,
     title: "مذكرة الموت (Death Note)",
     enTitle: "Death Note",
     category: "anime",
     genres: ["غموض", "إثارة", "نفسي"],
     rating: 9.4,
     year: 2007,
     era: "classic",
     episodes: 37,
     status: "مكتمل",
     studio: "Madhouse",
     dubbed: false,
     spotlight: false,
     palette: ["#090d16", "#334155", "#dc2626"],
     emblemEmoji: "📓",
     characters: ["لايت ياغامي", "إل (L)", "ريوك"],
     synopsis: "يعثر طالب عبقري على مذكرة غامضة تقتل كل من يُكتب اسمه فيها، لتبدأ معركة ذكاء أسطورية بينه وبين المحقق إل."
 }, {
     id: 12,
     title: "الخيميائي المعدني الكامل",
     enTitle: "Fullmetal Alchemist",
     category: "anime",
     genres: ["أكشن", "مغامرات", "دراما", "خيال"],
     rating: 9.6,
     year: 2010,
     era: "classic",
     episodes: 64,
     status: "مكتمل",
     studio: "Bones",
     dubbed: false,
     spotlight: false,
     palette: ["#7f1d1d", "#b91c1c", "#fbbf24"],
     emblemEmoji: "⚗️",
     characters: ["إدوارد إلريك", "ألفونس إلريك", "روي موستانغ"],
     synopsis: "يبحث الشقيقان إدوارد وألفونس عن حجر الفلاسفة لاستعادة جسديهما بعد تجربة خيميائية محرمة باءت بالفشل."
 }, {
     id: 13,
     title: "سباي إكس فاميلي (عائلة الجاسوس)",
     enTitle: "Spy x Family",
     category: "anime",
     genres: ["كوميديا", "أكشن", "عائلي"],
     rating: 9.1,
     year: 2025,
     era: "2025",
     episodes: 37,
     status: "مستمر",
     studio: "Wit Studio",
     dubbed: true,
     spotlight: false,
     palette: ["#14532d", "#f43f5e", "#fde047"],
     emblemEmoji: "🕵️",
     characters: ["لويد فورجر", "يور فورجر", "آنيا فورجر"],
     synopsis: "جاسوس محترف يشكل عائلة مزيفة لإتمام مهمة سرية، دون أن يعلم أن زوجته قاتلة مأجورة وابنته تقرأ الأفكار!"
 }, {
     id: 14,
     title: "أكاديمية بطلي (My Hero Academia)",
     enTitle: "My Hero Academia",
     category: "anime",
     genres: ["أكشن", "أبطال خارقون", "مدرسي"],
     rating: 9.0,
     year: 2025,
     era: "2025",
     episodes: 159,
     status: "مستمر",
     studio: "Bones",
     dubbed: true,
     spotlight: false,
     palette: ["#065f46", "#2563eb", "#ef4444"],
     emblemEmoji: "⚡",
     characters: ["إيزوكو ميدوريا", "أول مايت", "باكوغو", "تودوروكي"],
     synopsis: "في عالم يمتلك فيه الجميع قدرات خارقة، يرث الفتى ميدوريا قوة البطل الأعظم أول مايت ليحمي العالم."
 }, {
     id: 15,
     title: "المحقق كونان",
     enTitle: "Detective Conan",
     category: "anime",
     genres: ["غموض", "تحقيق", "أكشن"],
     rating: 9.2,
     year: 2026,
     era: "2026",
     episodes: 1140,
     status: "مستمر",
     studio: "TMS Entertainment",
     dubbed: true,
     spotlight: false,
     topRank: null,
     palette: ["#1e3a8a", "#3b82f6", "#ef4444"],
     emblemEmoji: "🔍",
     characters: ["سينشي كودو", "كونان إيدوغاوا", "ران موري", "كايتو كيد"],
     synopsis: "يتقلص المحقق الشاب سينشي كودو إلى هيئة طفل بعد تناوله عقاراً غامضاً، ويواصل حل أعقد الجرائم متخفياً."
 }, {
     id: 16,
     title: "مغامرات غريندايزر",
     enTitle: "UFO Robot Grendizer",
     category: "anime",
     genres: ["ميكا", "خيال علمي", "أكشن"],
     rating: 9.3,
     year: 1978,
     era: "classic",
     episodes: 74,
     status: "مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#1e293b", "#dc2626", "#38bdf8"],
     emblemEmoji: "🤖",
     characters: ["دايسكي (دوق فليد)", "كوجي كابوتو", "فيغا الكبير"],
     synopsis: "يدافع الأمير دايسكي عن كوكب الأرض مستخدماً الآلي العملاق غريندايزر ضد غزوات قوات فيغا الشريرة."
 }, {
     id: 17,
     title: "كابتن ماجد (Captain Tsubasa)",
     enTitle: "Captain Tsubasa",
     category: "anime",
     genres: ["رياضة", "أكشن", "دراما"],
     rating: 9.0,
     year: 2024,
     era: "2020s",
     episodes: 91,
     status: "مكتمل",
     studio: "David Production",
     dubbed: true,
     spotlight: false,
     palette: ["#0284c7", "#ffffff", "#facc15"],
     emblemEmoji: "⚽",
     characters: ["ماجد كامل", "بسام", "وليد", "ياسين"],
     synopsis: "رحلة الفتى الموهوب ماجد نحو تحقيق حلمه بالفوز بكأس العالم لكرة القدم برفقة أصدقائه ومنافسيه."
 }, {
     id: 18,
     title: "فريرين: ما وراء نهاية الرحلة",
     enTitle: "Frieren Beyond Journeys End",
     category: "anime",
     genres: ["خيال", "مغامرات", "دراما"],
     rating: 9.6,
     year: 2024,
     era: "2020s",
     episodes: 28,
     status: "مكتمل",
     studio: "Madhouse",
     dubbed: false,
     spotlight: false,
     palette: ["#1e3a8a", "#67e8f9", "#fde047"],
     emblemEmoji: "🪄",
     characters: ["فريرين", "فيرن", "شتارك", "هيميل"],
     synopsis: "بعد هزيمة ملك الشياطين، تنطلق الساحرة الخالدة فريرين في رحلة جديدة لفهم مشاعر البشر ومعنى الحياة."
 }, {
     id: 19,
     title: "بليتش: حرب الألف سنة الدموية",
     enTitle: "Bleach TYBW",
     category: "anime",
     genres: ["أكشن", "خيال", "مغامرات"],
     rating: 9.5,
     year: 2025,
     era: "2025",
     episodes: 40,
     status: "مستمر",
     studio: "Pierrot",
     dubbed: false,
     spotlight: false,
     palette: ["#090d16", "#f97316", "#38bdf8"],
     emblemEmoji: "🗡️",
     characters: ["إيتشيغو كوروساكي", "روكيا", "كينباتشي زاراكي"],
     synopsis: "يعود إيتشيغو لحماية مجتمع الأرواح من غزو إمبراطورية الكوينسي بقيادة يوها باخ في معركة مصيرية."
 }, {
     id: 20,
     title: "بلو لوك (القفل الأزرق)",
     enTitle: "Blue Lock",
     category: "anime",
     genres: ["رياضة", "إثارة", "دراما"],
     rating: 9.1,
     year: 2025,
     era: "2025",
     episodes: 38,
     status: "مستمر",
     studio: "8bit",
     dubbed: true,
     spotlight: false,
     palette: ["#172554", "#2563eb", "#00e5ff"],
     emblemEmoji: "🥅",
     characters: ["يويتشي إيساغي", "باشيرا", "ناغي", "رين إيتوشي"],
     synopsis: "يتنافس 300 مهاجم شاب في منشأة تدريبية صارمة لصناعة أعظم مهاجم أناني يقود المنتخب نحو المجد."
 }, {
     id: 21,
     title: "بن 10 (Ben 10 Classic)",
     enTitle: "Ben 10",
     category: "cartoon",
     genres: ["أكشن", "خيال علمي", "مغامرات"],
     rating: 8.9,
     year: 2006,
     era: "classic",
     episodes: 52,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#064e3b", "#10b981", "#a3e635"],
     emblemEmoji: "⌚",
     characters: ["بن تينيسون", "غوين", "الجد ماكس", "فيلغاكس"],
     synopsis: "يعثر الفتى بن تينيسون على ساعة الأومنيتريكس الفضائية التي تتيح له التحول إلى 10 كائنات فضائية خارقة."
 }, {
     id: 22,
     title: "غرافيتي فولز (شلالات الغموض)",
     enTitle: "Gravity Falls",
     category: "cartoon",
     genres: ["غموض", "كوميديا", "مغامرات"],
     rating: 9.4,
     year: 2016,
     era: "classic",
     episodes: 40,
     status: "مكتمل",
     studio: "Disney",
     dubbed: true,
     spotlight: false,
     palette: ["#1e3a8a", "#0d9488", "#f59e0b"],
     emblemEmoji: "🌲",
     characters: ["ديبر باينز", "ميبل", "العم ستان", "بيل سايفر"],
     synopsis: "يقضي التوأم ديبر وميبل عطلة الصيف في بلدة غامضة مليئة بالأسرار والكائنات الغريبة."
 }, {
     id: 23,
     title: "ساموراي جاك (Samurai Jack)",
     enTitle: "Samurai Jack",
     category: "cartoon",
     genres: ["أكشن", "خيال علمي", "مغامرات"],
     rating: 9.2,
     year: 2017,
     era: "classic",
     episodes: 62,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#18181b", "#dc2626", "#f8fafc"],
     emblemEmoji: "🥋",
     characters: ["ساموراي جاك", "أكو", "الاسكتلندي"],
     synopsis: "يُرسل محارب ساموراي نبيل عبر الزمن إلى مستقبل مظلم يحكمه الشرير أكو، ويبحث عن بوابة للعودة."
 }, {
     id: 24,
     title: "مراهقو التايتنز (Teen Titans)",
     enTitle: "Teen Titans",
     category: "cartoon",
     genres: ["أبطال خارقون", "أكشن", "كوميديا"],
     rating: 9.0,
     year: 2006,
     era: "classic",
     episodes: 65,
     status: "مكتمل",
     studio: "DC Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#1e1b4b", "#0284c7", "#ef4444"],
     emblemEmoji: "🦸",
     characters: ["روبن", "ستارفاير", "ريفن", "بيست بوي", "سايبورغ"],
     synopsis: "فريق من الأبطال الشباب يعيشون في برج التايتنز ويحمون المدينة من الأشرار."
 }, {
     id: 25,
     title: "سبونج بوب سكوير بانتس",
     enTitle: "SpongeBob SquarePants",
     category: "cartoon",
     genres: ["كوميديا", "عائلي", "مغامرات"],
     rating: 8.8,
     year: 2025,
     era: "2025",
     episodes: 300,
     status: "مستمر",
     studio: "Nickelodeon",
     dubbed: true,
     spotlight: false,
     palette: ["#0369a1", "#facc15", "#38bdf8"],
     emblemEmoji: "🧽",
     characters: ["سبونج بوب", "بسيط نجم", "شفيق حبار", "مستر سلطع"],
     synopsis: "مغامرات كوميدية لا تنتهي في أعماق قاع الهامور مع الإسفنجة المتفائلة سبونج بوب وأصدقائه."
 }, {
     id: 26,
     title: "فيلم: اسمك (Your Name)",
     enTitle: "Kimi no Na wa",
     category: "movie",
     genres: ["دراما", "خيال", "رومانسي"],
     rating: 9.6,
     year: 2016,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "CoMix Wave",
     dubbed: true,
     spotlight: false,
     palette: ["#1e1b4b", "#ec4899", "#38bdf8"],
     emblemEmoji: "☄️",
     characters: ["تاكي تاتشيبانا", "ميتسوها مياميزو"],
     synopsis: "شاب في طوكيو وفتاة في الريف يكتشفان أنهما يتبادلان الأجساد أثناء النوم في قصة ساحرة تتحدى الزمن."
 }, {
     id: 27,
     title: "فيلم: المخطوفة (Spirited Away)",
     enTitle: "Spirited Away",
     category: "movie",
     genres: ["خيال", "مغامرات", "عائلي"],
     rating: 9.7,
     year: 2001,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Studio Ghibli",
     dubbed: true,
     spotlight: false,
     palette: ["#4c1d95", "#e11d48", "#fbbf24"],
     emblemEmoji: "🏮",
     characters: ["تشيهيرو", "هاكو", "يوبابا", "بلا وجه"],
     synopsis: "تجد الطفلة تشيهيرو نفسها في عالم الأرواح السحري وعليها العمل لإنقاذ والديها والعودة إلى عالم البشر."
 }, {
     id: 28,
     title: "فيلم: قلعة هاول المتحركة",
     enTitle: "Howls Moving Castle",
     category: "movie",
     genres: ["خيال", "مغامرات", "دراما"],
     rating: 9.5,
     year: 2004,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Studio Ghibli",
     dubbed: true,
     spotlight: false,
     palette: ["#1e3a8a", "#06b6d4", "#f59e0b"],
     emblemEmoji: "🏰",
     characters: ["صوفي", "الساحر هاول", "كالسيفير"],
     synopsis: "تتحول صوفي إلى عجوز بفعل لعنة ساحرة وتلجأ إلى قلعة الساحر الغامض هاول المتحركة."
 }, {
     id: 29,
     title: "رجل المنشار (Chainsaw Man)",
     enTitle: "Chainsaw Man",
     category: "anime",
     genres: ["أكشن", "خيال مظلم"],
     rating: 9.1,
     year: 2023,
     era: "2020s",
     episodes: 12,
     status: "مستمر",
     studio: "MAPPA",
     dubbed: false,
     spotlight: false,
     palette: ["#450a0a", "#dc2626", "#f97316"],
     emblemEmoji: "🪚",
     characters: ["دينجي", "باور", "آكي هاياكاوا", "ماكيما"],
     synopsis: "يندمج الشاب دينجي مع شيطان المنشار بوتشيتا ليصبح صياد شياطين رسمي بقدرات مرعبة."
 }, {
     id: 30,
     title: "فينلاند ساغا (ملحمة فينلاند)",
     enTitle: "Vinland Saga",
     category: "anime",
     genres: ["أكشن", "تاريخي", "دراما", "مغامرات"],
     rating: 9.4,
     year: 2023,
     era: "2020s",
     episodes: 48,
     status: "مكتمل",
     studio: "MAPPA",
     dubbed: false,
     spotlight: false,
     palette: ["#1e293b", "#0f766e", "#f59e0b"],
     emblemEmoji: "🛡️",
     characters: ["ثورفين", "آشيلاد", "ثورز", "كانوت"],
     synopsis: "رحلة الشاب ثورفين وسط حروب الفايكنج بحثاً عن الانتقام أولاً ثم عن أرض السلام الحقيقية فينلاند."
 }, {
     id: 31,
     title: "هايكيو!! (أبطال الكرة الطائرة)",
     enTitle: "Haikyuu",
     category: "anime",
     genres: ["رياضة", "كوميديا", "مدرسي"],
     rating: 9.4,
     year: 2024,
     era: "2020s",
     episodes: 85,
     status: "مكتمل",
     studio: "Production I.G",
     dubbed: false,
     spotlight: false,
     palette: ["#7c2d12", "#f97316", "#0f172a"],
     emblemEmoji: "🏐",
     characters: ["شويو هيناتا", "توبيو كاغياما", "نيشينويا"],
     synopsis: "يتحد هيناتا قصير القامة مع الموزع العبقري كاغياما لإعادة فريق ثانوية كاراسونو إلى قمة البطولة الوطنية."
 }, {
     id: 32,
     title: "بلاك كلوفر (البرسيم الأسود)",
     enTitle: "Black Clover",
     category: "anime",
     genres: ["أكشن", "خيال", "مغامرات"],
     rating: 9.0,
     year: 2023,
     era: "2020s",
     episodes: 170,
     status: "مستمر",
     studio: "Pierrot",
     dubbed: true,
     spotlight: false,
     palette: ["#090d16", "#dc2626", "#a855f7"],
     emblemEmoji: "🍀",
     characters: ["أستا", "يونو", "يامي سوكيهيرو", "نويل"],
     synopsis: "في عالم يعتمد على السحر، يولد أستا بلا أي طاقة سحرية لكنه يحصل على كتاب البرسيم الخماسي المضاد للسحر."
 }, {
     id: 33,
     title: "طوكيو غول (Tokyo Ghoul)",
     enTitle: "Tokyo Ghoul",
     category: "anime",
     genres: ["أكشن", "خيال مظلم", "غموض"],
     rating: 8.8,
     year: 2018,
     era: "classic",
     episodes: 48,
     status: "مكتمل",
     studio: "Pierrot",
     dubbed: false,
     spotlight: false,
     palette: ["#090d16", "#991b1b", "#e2e8f0"],
     emblemEmoji: "🎭",
     characters: ["كين كانيكي", "توكا كيريشيما", "جوزو"],
     synopsis: "يتحول الطالب الجامعي كانيكي إلى نصف غول بعد حادث غامض ويجد نفسه عالقاً بين عالم البشر وعالم الغيلان."
 }, {
     id: 34,
     title: "كود غياس: لولوش المتمرد",
     enTitle: "Code Geass",
     category: "anime",
     genres: ["أكشن", "ميكا", "دراما", "إثارة"],
     rating: 9.5,
     year: 2008,
     era: "classic",
     episodes: 50,
     status: "مكتمل",
     studio: "Sunrise",
     dubbed: false,
     spotlight: false,
     palette: ["#311042", "#7e22ce", "#facc15"],
     emblemEmoji: "♟️",
     characters: ["لولوش لامبروج", "سوزاكو", "سي سي (C.C.)"],
     synopsis: "يحصل الأمير المنفي لولوش على قوة الغياس التي تمنحه الطاعة المطلقة ويقود ثورة ضد الإمبراطورية."
 }, {
     id: 35,
     title: "شتاينز غيت (بوابة شتاينز)",
     enTitle: "Steins Gate",
     category: "anime",
     genres: ["خيال علمي", "إثارة", "غموض"],
     rating: 9.5,
     year: 2011,
     era: "classic",
     episodes: 24,
     status: "مكتمل",
     studio: "White Fox",
     dubbed: false,
     spotlight: false,
     palette: ["#0f172a", "#0d9488", "#f59e0b"],
     emblemEmoji: "⏳",
     characters: ["رينتارو أوكابي", "كوريسو ماكيسي", "مايوري"],
     synopsis: "يكتشف مجموعة من الأصدقاء طريقة لإرسال رسائل نصية إلى الماضي، مما يغير خطوط الزمن بشكل كارثي."
 }, {
     id: 36,
     title: "دكتور ستون (Dr. Stone)",
     enTitle: "Dr. Stone",
     category: "anime",
     genres: ["خيال علمي", "مغامرات", "كوميديا"],
     rating: 9.0,
     year: 2025,
     era: "2025",
     episodes: 57,
     status: "مستمر",
     studio: "TMS Entertainment",
     dubbed: true,
     spotlight: false,
     palette: ["#064e3b", "#10b981", "#fbbf24"],
     emblemEmoji: "🧪",
     characters: ["سينكو إيشيغامي", "تايجو", "كروم", "تسوكاسا"],
     synopsis: "بعد تحجر البشرية لآلاف السنين، يستيقظ العبقري سينكو ليُعيد بناء الحضارة البشرية من الصفر باستخدام العلم."
 }, {
     id: 37,
     title: "كايجو رقم 8 (Kaiju No. 8)",
     enTitle: "Kaiju No 8",
     category: "anime",
     genres: ["أكشن", "خيال علمي"],
     rating: 9.1,
     year: 2025,
     era: "2025",
     episodes: 12,
     status: "مستمر",
     studio: "Production I.G",
     dubbed: true,
     spotlight: false,
     palette: ["#0f172a", "#0284c7", "#22d3ee"],
     emblemEmoji: "🦖",
     characters: ["كافكا هيبينو", "مينا أشيرو", "رينو إيتشيكاوا"],
     synopsis: "يكتسب كافكا القدرة على التحول إلى وحش كايجو قوي ويسعى لتحقيق حلمه بالانضمام إلى قوات الدفاع."
 }, {
     id: 38,
     title: "دان دا دان (Dandadan)",
     enTitle: "Dandadan",
     category: "anime",
     genres: ["أكشن", "كوميديا", "خيال"],
     rating: 9.2,
     year: 2025,
     era: "2025",
     episodes: 12,
     status: "مستمر",
     studio: "Science SARU",
     dubbed: false,
     spotlight: false,
     palette: ["#4c1d95", "#ec4899", "#00e5ff"],
     emblemEmoji: "🛸",
     characters: ["مومو أياسي", "أوكارون", "الجدة التوربينية"],
     synopsis: "مغامرة مجنونة تجمع بين الأرواح الخارقة والكائنات الفضائية في إطار كوميدي وأكشن مبهر."
 }, {
     id: 39,
     title: "هجوم العمالقة: أجنحة الحرية (فيلم)",
     enTitle: "AOT Wings of Freedom",
     category: "movie",
     genres: ["أكشن", "دراما"],
     rating: 9.1,
     year: 2015,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Wit Studio",
     dubbed: true,
     spotlight: false,
     palette: ["#451a03", "#b45309", "#dc2626"],
     emblemEmoji: "🦅",
     characters: ["إيرين", "ليفاي", "إروين سميث"],
     synopsis: "ملخص سينمائي ملحمي لأولى معارك فيلق الاستطلاع ضد العمالقة."
 }, {
     id: 40,
     title: "فيلم: قاتل الشياطين - قطار اللانهاية",
     enTitle: "Mugen Train Movie",
     category: "movie",
     genres: ["أكشن", "خيال", "دراما"],
     rating: 9.6,
     year: 2020,
     era: "2020s",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Ufotable",
     dubbed: true,
     spotlight: false,
     palette: ["#7c2d12", "#f97316", "#facc15"],
     emblemEmoji: "🚂",
     characters: ["رينغوكو كيوجيرو", "تانجيرو", "أكازا"],
     synopsis: "ينضم تانجيرو ورفاقه إلى هاشيرا اللهب رينغوكو للتحقيق في اختفاء المسافرين على متن قطار اللانهاية."
 }, {
     id: 41,
     title: "فيلم: جوجوتسو كايسن 0",
     enTitle: "Jujutsu Kaisen 0",
     category: "movie",
     genres: ["أكشن", "خيال مظلم"],
     rating: 9.3,
     year: 2021,
     era: "2020s",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "MAPPA",
     dubbed: true,
     spotlight: false,
     palette: ["#1e1b4b", "#9333ea", "#f43f5e"],
     emblemEmoji: "💍",
     characters: ["يوتا أوكوتسو", "ريكا", "غوجو", "غيتو"],
     synopsis: "قصة يوتا أوكوتسو الذي تطارده روح صديقته ريكا ويخوض معركة مصيرية لإنقاذ مدرسة الجوجوتسو."
 }, {
     id: 42,
     title: "فيلم: ون بيس ريد (Red)",
     enTitle: "One Piece Film Red",
     category: "movie",
     genres: ["مغامرات", "أكشن", "موسيقى"],
     rating: 9.1,
     year: 2022,
     era: "2020s",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#881337", "#e11d48", "#fbbf24"],
     emblemEmoji: "🎤",
     characters: ["لوفي", "أوتا", "شانكس ذو الشعر الأحمر"],
     synopsis: "يكشف الحفل الغنائي الضخم للمغنية العالمية أوتا عن سر ارتباطها بالقائد شانكس وطاقم قبعة القش."
 }, {
     id: 43,
     title: "فيلم: دراغون بول سوبر برولي",
     enTitle: "Dragon Ball Super Broly",
     category: "movie",
     genres: ["أكشن", "مغامرات"],
     rating: 9.3,
     year: 2018,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#064e3b", "#22c55e", "#facc15"],
     emblemEmoji: "💥",
     characters: ["غوكو", "فيجيتا", "برولي", "غوجيتا"],
     synopsis: "يواجه غوكو وفيجيتا محارب السايان الأسطوري برولي في معركة تهز أركان الكون."
 }, {
     id: 44,
     title: "مغامرات عدنان ولينا",
     enTitle: "Future Boy Conan",
     category: "anime",
     genres: ["مغامرات", "خيال علمي", "كوميديا"],
     rating: 9.4,
     year: 1978,
     era: "classic",
     episodes: 26,
     status: "مكتمل",
     studio: "Nippon Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#0369a1", "#10b981", "#fbbf24"],
     emblemEmoji: "🏝️",
     characters: ["عدنان", "لينا", "عبسي", "نامق"],
     synopsis: "في عالم ما بعد الكارثة، ينطلق الفتى القوي عدنان لإنقاذ صديقته لينا من طمع حكام القلعة."
 }, {
     id: 45,
     title: "هزيم الرعد",
     enTitle: "Thunder Jet",
     category: "anime",
     genres: ["خيال علمي", "أكشن", "حروب"],
     rating: 9.2,
     year: 1994,
     era: "classic",
     episodes: 52,
     status: "مكتمل",
     studio: "Easy Film",
     dubbed: true,
     spotlight: false,
     palette: ["#1e1b4b", "#f59e0b", "#ef4444"],
     emblemEmoji: "⚡",
     characters: ["هزيم الرعد", "سيمون", "روجو", "شاهين"],
     synopsis: "ملحمة فضائية يقاتل فيها القائد الشاب هزيم الرعد لتوحيد المجرة وتحقيق السلام."
 }, {
     id: 46,
     title: "أبطال الديجيتال (الجزء الأول)",
     enTitle: "Digimon Adventure",
     category: "anime",
     genres: ["مغامرات", "خيال", "أكشن"],
     rating: 9.1,
     year: 1999,
     era: "classic",
     episodes: 54,
     status: "مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#1d4ed8", "#f97316", "#38bdf8"],
     emblemEmoji: "💻",
     characters: ["أمجد", "يامن", "سمر", "وسيم", "أغومون"],
     synopsis: "ينتقل سبعة أطفال إلى العالم الرقمي حيث يرافق كل منهم مخلوقاً رقمياً لإنقاذ العالمين."
 }, {
     id: 47,
     title: "سابق ولاحق (Bakusou Kyoudai)",
     enTitle: "Lets and Go",
     category: "anime",
     genres: ["رياضة", "مغامرات", "كوميديا"],
     rating: 8.9,
     year: 1996,
     era: "classic",
     episodes: 51,
     status: "مكتمل",
     studio: "Xebec",
     dubbed: true,
     spotlight: false,
     palette: ["#dc2626", "#2563eb", "#facc15"],
     emblemEmoji: "🏎️",
     characters: ["سابق", "لاحق", "الصاعق", "السهم"],
     synopsis: "يتنافس الشقيقان سابق ولاحق في سباقات السيارات الصغيرة فائقة السرعة للفوز بالبطولة."
 }, {
     id: 48,
     title: "عهد الأصدقاء (Romeo no Aoi Sora)",
     enTitle: "Romeos Blue Skies",
     category: "anime",
     genres: ["دراما", "تاريخي", "عائلي"],
     rating: 9.5,
     year: 1995,
     era: "classic",
     episodes: 33,
     status: "مكتمل",
     studio: "Nippon Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#1e3a8a", "#60a5fa", "#fde047"],
     emblemEmoji: "🤝",
     characters: ["روميو", "ألفريدو", "بيانكا", "روسي"],
     synopsis: "قصة صداقة خالدة تجمع روميو وألفريدو في مدينة ميلانو الإيطالية وسط مصاعب العمل والحياة."
 }, {
     id: 49,
     title: "سالي (Princess Sarah)",
     enTitle: "A Little Princess Sara",
     category: "anime",
     genres: ["دراما", "عائلي"],
     rating: 9.2,
     year: 1985,
     era: "classic",
     episodes: 46,
     status: "مكتمل",
     studio: "Nippon Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#4c1d95", "#a855f7", "#fbcfe8"],
     emblemEmoji: "👸",
     characters: ["سالي", "آرمنغارد", "بيكي", "الآنسة منشن"],
     synopsis: "تتحول حياة الفتاة الثرية سالي رأساً على عقب بعد وفاة والدها لكنها تظل متمسكة بالأمل والطيبة."
 }, {
     id: 50,
     title: "وقت المغامرة (Adventure Time)",
     enTitle: "Adventure Time",
     category: "cartoon",
     genres: ["مغامرات", "كوميديا", "خيال"],
     rating: 9.0,
     year: 2018,
     era: "classic",
     episodes: 283,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#0284c7", "#22c55e", "#facc15"],
     emblemEmoji: "🗡️",
     characters: ["فين البشري", "جيك الكلب", "أميرة العلكة", "مارسلين"],
     synopsis: "يجوب فين وكلبه السحري جيك أرض أوو لخوض مغامرات طريفة وإنقاذ الأميرات."
 }, {
     id: 51,
     title: "عالم غامبول المدهش",
     enTitle: "The Amazing World of Gumball",
     category: "cartoon",
     genres: ["كوميديا", "عائلي"],
     rating: 9.1,
     year: 2024,
     era: "2020s",
     episodes: 240,
     status: "مستمر",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#0ea5e9", "#f97316", "#ec4899"],
     emblemEmoji: "🐱",
     characters: ["غامبول", "داروين", "أناييس", "نيكول", "ريتشارد"],
     synopsis: "مواقف كوميدية عبقرية للقط الأزرق غامبول وشقيقه السمكة داروين في بلدة إلمور."
 }, {
     id: 52,
     title: "ستيفن البطل (Steven Universe)",
     enTitle: "Steven Universe",
     category: "cartoon",
     genres: ["خيال", "مغامرات", "موسيقى"],
     rating: 8.9,
     year: 2019,
     era: "classic",
     episodes: 160,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#be185d", "#f43f5e", "#fde047"],
     emblemEmoji: "💎",
     characters: ["ستيفن", "غارنت", "أميثيست", "بيرل"],
     synopsis: "يحمي ستيفن الأرض برفقة محاربات الكريستال ويكتشف أسرار والدته الراحلة."
 }, {
     id: 53,
     title: "باتمان: السلسلة الكرتونية",
     enTitle: "Batman The Animated Series",
     category: "cartoon",
     genres: ["أكشن", "غموض", "أبطال خارقون"],
     rating: 9.4,
     year: 1995,
     era: "classic",
     episodes: 85,
     status: "مكتمل",
     studio: "Warner Bros",
     dubbed: true,
     spotlight: false,
     palette: ["#090d16", "#1e293b", "#facc15"],
     emblemEmoji: "🦇",
     characters: ["باتمان", "الجوكر", "ألفريد", "هارلي كوين"],
     synopsis: "يحارب فارس الظلام الجريمة في مدينة غوثام المظلمة بذكائه ومعداته المتطورة."
 }, {
     id: 54,
     title: "مختبر دكستر (Dexters Laboratory)",
     enTitle: "Dexters Laboratory",
     category: "cartoon",
     genres: ["كوميديا", "خيال علمي"],
     rating: 8.8,
     year: 2003,
     era: "classic",
     episodes: 78,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#4338ca", "#06b6d4", "#f43f5e"],
     emblemEmoji: "🔬",
     characters: ["دكستر", "دي دي", "ماندارك"],
     synopsis: "طفل عبقري يمتلك مختبراً سرياً خلف مكتبة غرفته وتفسد شقيقته دي دي تجاربه باستمرار."
 }, {
     id: 55,
     title: "توم وجيري (Tom and Jerry)",
     enTitle: "Tom and Jerry",
     category: "cartoon",
     genres: ["كوميديا", "عائلي"],
     rating: 9.3,
     year: 1965,
     era: "classic",
     episodes: 164,
     status: "مكتمل",
     studio: "MGM",
     dubbed: true,
     spotlight: false,
     palette: ["#1e40af", "#f59e0b", "#ef4444"],
     emblemEmoji: "🧀",
     characters: ["توم", "جيري", "سبايك"],
     synopsis: "المطاردات الكوميدية الأشهر في التاريخ بين القط توم والفأر الذكي جيري."
 }, {
     id: 56,
     title: "موب سايكو 100 (Mob Psycho 100)",
     enTitle: "Mob Psycho 100",
     category: "anime",
     genres: ["أكشن", "كوميديا", "خيال"],
     rating: 9.3,
     year: 2022,
     era: "2020s",
     episodes: 37,
     status: "مكتمل",
     studio: "Bones",
     dubbed: false,
     spotlight: false,
     palette: ["#1e1b4b", "#00e5ff", "#ec4899"],
     emblemEmoji: "🌀",
     characters: ["شيغيو كاغياما (موب)", "ريغين أراتاكا", "ديمبل"],
     synopsis: "فتى هادئ يمتلك قوى نفسية هائلة تنفجر عندما تصل مشاعره إلى 100%."
 }, {
     id: 57,
     title: "ون بنش مان (رجل اللكمة الواحدة)",
     enTitle: "One Punch Man",
     category: "anime",
     genres: ["أكشن", "كوميديا", "أبطال خارقون"],
     rating: 9.2,
     year: 2025,
     era: "2025",
     episodes: 36,
     status: "مستمر",
     studio: "Madhouse / J.C.Staff",
     dubbed: true,
     spotlight: false,
     palette: ["#991b1b", "#facc15", "#ffffff"],
     emblemEmoji: "👊",
     characters: ["سايتاما", "جينوس", "تاتسوماكي", "كينغ"],
     synopsis: "البطل سايتاما يهزم أي وحش بلكمة واحدة فقط، مما يصيبه بالملل لعدم وجود خصم يكافئه."
 }, {
     id: 58,
     title: "فيلم: الأميرة مونونوكي",
     enTitle: "Princess Mononoke",
     category: "movie",
     genres: ["مغامرات", "خيال", "دراما"],
     rating: 9.5,
     year: 1997,
     era: "classic",
     episodes: 1,
     status: "فيلم مكتمل",
     studio: "Studio Ghibli",
     dubbed: true,
     spotlight: false,
     palette: ["#064e3b", "#047857", "#dc2626"],
     emblemEmoji: "🐺",
     characters: ["أشيتاكا", "سان (مونونوكي)", "السيدة إيبوشي"],
     synopsis: "صراع ملحمي بين آلهة الغابة والبشر الذين يستنزفون الطبيعة في اليابان القديمة."
 }, {
     id: 59,
     title: "ري: زيرو - بدء الحياة في عالم آخر",
     enTitle: "Re Zero",
     category: "anime",
     genres: ["خيال", "إثارة", "دراما"],
     rating: 9.1,
     year: 2025,
     era: "2025",
     episodes: 66,
     status: "مستمر",
     studio: "White Fox",
     dubbed: false,
     spotlight: false,
     palette: ["#311042", "#9333ea", "#f8fafc"],
     emblemEmoji: "🔄",
     characters: ["سوبارو ناتسوكي", "إيميليا", "ريم", "رام"],
     synopsis: "ينتقل سوبارو فجأة إلى عالم خيالي ويكتشف أن لديه القدرة على العودة بالزمن كلما مات."
 }, {
     id: 60,
     title: "سورد آرت أونلاين (فن السيف أونلاين)",
     enTitle: "Sword Art Online",
     category: "anime",
     genres: ["أكشن", "مغامرات", "خيال علمي"],
     rating: 8.9,
     year: 2022,
     era: "2020s",
     episodes: 96,
     status: "مكتمل",
     studio: "A-1 Pictures",
     dubbed: false,
     spotlight: false,
     palette: ["#0f172a", "#0284c7", "#38bdf8"],
     emblemEmoji: "⚔️",
     characters: ["كيريتو", "أسونا", "شينون", "أليس"],
     synopsis: "يُحتجز عشرة آلاف لاعب داخل لعبة واقع افتراضي حيث الموت في اللعبة يعني الموت في الحقيقة."
 }, {
     id: 61,
     title: "الخطايا السبع المميتة",
     enTitle: "Seven Deadly Sins",
     category: "anime",
     genres: ["أكشن", "مغامرات", "خيال"],
     rating: 8.8,
     year: 2021,
     era: "2020s",
     episodes: 100,
     status: "مكتمل",
     studio: "A-1 Pictures",
     dubbed: true,
     spotlight: false,
     palette: ["#7f1d1d", "#f59e0b", "#10b981"],
     emblemEmoji: "🦁",
     characters: ["ميليوداس", "إليزابيث", "بان", "إسكانور"],
     synopsis: "تستعين الأميرة إليزابيث بفرسان الخطايا السبع المميتة لتحرير مملكتها من الفرسان المقدسين."
 }, {
     id: 62,
     title: "سلام دانك (Slam Dunk)",
     enTitle: "Slam Dunk",
     category: "anime",
     genres: ["رياضة", "كوميديا", "مدرسي"],
     rating: 9.4,
     year: 1996,
     era: "classic",
     episodes: 101,
     status: "مكتمل",
     studio: "Toei Animation",
     dubbed: true,
     spotlight: false,
     palette: ["#991b1b", "#ef4444", "#ffffff"],
     emblemEmoji: "🏀",
     characters: ["حسان", "فادي", "سعد", "جواد"],
     synopsis: "ينضم الفتى المشاغب حسان إلى فريق كرة السلة في مدرسته ويتحول إلى لاعب لا يُستهان به."
 }, {
     id: 63,
     title: "الدببة الثلاثة (We Bare Bears)",
     enTitle: "We Bare Bears",
     category: "cartoon",
     genres: ["كوميديا", "عائلي"],
     rating: 8.8,
     year: 2019,
     era: "classic",
     episodes: 140,
     status: "مكتمل",
     studio: "Cartoon Network",
     dubbed: true,
     spotlight: false,
     palette: ["#78350f", "#f8fafc", "#334155"],
     emblemEmoji: "🐻",
     characters: ["شهاب", "باندا", "قطبي"],
     synopsis: "ثلاثة دببة إخوة يحاولون الاندماج في مجتمع البشر في سان فرانسيسكو بمواقف طريفة ودافئة."
 }, {
     id: 64,
     title: "فيلم: الجوهرة الزرقاء والملك",
     enTitle: "Royal Crown Chronicles",
     category: "movie",
     genres: ["مغامرات", "خيال", "أكشن"],
     rating: 9.5,
     year: 2026,
     era: "2026",
     episodes: 1,
     status: "حصري 2026",
     studio: "AnimeBoom Originals",
     dubbed: true,
     spotlight: false,
     palette: ["#0284c7", "#ffd700", "#ff2a5f"],
     emblemEmoji: "👑",
     characters: ["الأمير آرثر", "ليليان", "حارس التاج"],
     synopsis: "إنتاج حصري لعالم AnimeBoom يروي أسطورة التاج الذهبي الذي يجمع أبطال عوالم الأنمي في معركة واحدة."
 }];

 /* -------------------------------------------------------------------------
    7.4 CHARACTER ENCYCLOPEDIA, SCHEDULE, NEWS, MANGA & TRIVIA DATASETS
    ------------------------------------------------------------------------- */
 const CHARACTERS_ENCYCLOPEDIA = [{
     name: "ليفاي أكرمان",
     anime: "هجوم العمالقة",
     role: "قائد فرقة العمليات الخاصة",
     power: "99 / 100",
     quote: "الشيء الوحيد المسموح لنا بفعله هو الإيمان بأننا لن نندم على خياراتنا.",
     emoji: "⚔️",
     color: "from-slate-800 to-emerald-900"
 }, {
     name: "ساتورو غوجو",
     anime: "جوجوتسو كايسن",
     role: "أقوى ساحر جوجوتسو",
     power: "100 / 100",
     quote: "في السماوات والأرض، أنا وحدي الموقر.",
     emoji: "👁️",
     color: "from-indigo-900 to-cyan-800"
 }, {
     name: "مونكي دي لوفي",
     anime: "ون بيس",
     role: "قائد قراصنة قبعة القش",
     power: "98 / 100",
     quote: "أنا الرجل الذي سيصبح ملك القراصنة!",
     emoji: "🏴‍☠️",
     color: "from-red-900 to-amber-700"
 }, {
     name: "سونغ جين وو",
     anime: "سولو ليفيلينغ",
     role: "ملك الظلال الأعلى",
     power: "99 / 100",
     quote: "انهض! (Arise)",
     emoji: "🗡️",
     color: "from-violet-950 to-sky-900"
 }, {
     name: "آنغ (الأفاتار)",
     anime: "أفاتار: مسخر الهواء الأخير",
     role: "حامي التوازن بين الأمم",
     power: "97 / 100",
     quote: "عندما نصل إلى أدنى نقطة، نكون منفتحين على أعظم تغيير.",
     emoji: "🌪️",
     color: "from-sky-900 to-amber-700"
 }, {
     name: "إيتاتشي أوتشيها",
     anime: "ناروتو شيبودن",
     role: "البطل الخفي لقرية الورق",
     power: "96 / 100",
     quote: "الناس يعيشون حياتهم مقيدين بما يعتبرونه صحيحاً وحقيقياً.",
     emoji: "🔥",
     color: "from-red-950 to-slate-900"
 }];

 const WEEKLY_SCHEDULE = {
     "السبت": [{
         time: "19:00",
         title: "سولو ليفيلينغ: نهوض الظلال",
         ep: "الحلقة 26",
         tag: "مترجم + مدبلج",
         id: 4
     }, {
         time: "21:30",
         title: "المحقق كونان",
         ep: "الحلقة 1141",
         tag: "مترجم",
         id: 15
     }, {
         time: "23:00",
         title: "بلو لوك (القفل الأزرق)",
         ep: "الحلقة 39",
         tag: "مترجم",
         id: 20
     }],
     "الأحد": [{
         time: "18:00",
         title: "ون بيس: ملحمة الإمبراطور",
         ep: "الحلقة 1126",
         tag: "مترجم 4K",
         id: 3
     }, {
         time: "20:30",
         title: "قاتل الشياطين: قلعة اللانهاية",
         ep: "الحلقة 64",
         tag: "مترجم + مدبلج",
         id: 2
     }],
     "الاثنين": [{
         time: "19:30",
         title: "سباي إكس فاميلي",
         ep: "الحلقة 38",
         tag: "مدبلج للعربية",
         id: 13
     }, {
         time: "22:00",
         title: "كايجو رقم 8",
         ep: "الحلقة 13",
         tag: "مترجم",
         id: 37
     }],
     "الثلاثاء": [{
         time: "20:00",
         title: "أكاديمية بطلي",
         ep: "الحلقة 160",
         tag: "مترجم",
         id: 14
     }, {
         time: "21:45",
         title: "عالم غامبول المدهش",
         ep: "حلقة خاصة",
         tag: "مدبلج",
         id: 51
     }],
     "الأربعاء": [{
         time: "19:00",
         title: "ري: زيرو - عالم آخر",
         ep: "الحلقة 67",
         tag: "مترجم",
         id: 59
     }, {
         time: "21:00",
         title: "سبونج بوب سكوير بانتس",
         ep: "حلقة جديدة",
         tag: "مدبلج",
         id: 25
     }],
     "الخميس": [{
         time: "20:00",
         title: "دكتور ستون",
         ep: "الحلقة 58",
         tag: "مترجم + مدبلج",
         id: 36
     }, {
         time: "22:30",
         title: "دان دا دان",
         ep: "الحلقة 13",
         tag: "مترجم",
         id: 38
     }],
     "الجمعة": [{
         time: "18:30",
         title: "فيلم: الجوهرة الزرقاء والملك",
         ep: "عرض خاص",
         tag: "4K حصري",
         id: 64
     }, {
         time: "21:00",
         title: "بليتش: حرب الألف سنة",
         ep: "الحلقة 41",
         tag: "مترجم",
         id: 19
     }, {
         time: "23:00",
         title: "ون بنش مان",
         ep: "الحلقة 37",
         tag: "مترجم",
         id: 57
     }]
 };

 const ANIME_NEWS = [{
     badge: "إعلان رسمي",
     date: "منذ 3 ساعات",
     title: "تحديد موعد عرض الموسم الجديد من سولو ليفيلينغ بجودة 4K",
     summary: "كشف استوديو A-1 Pictures عن العرض الدعائي الرسمي لمعركة جزيرة جيجو المنتظرة مع مؤثرات بصرية مذهلة.",
     icon: "fa-fire",
     accent: "text-royal-gold"
 }, {
     badge: "دبلجة عربية",
     date: "منذ 7 ساعات",
     title: "انطلاق الدبلجة العربية الكاملة لـ 15 عملاً جديداً على AnimeBoom",
     summary: "بأصوات نخبة من نجوم الدبلجة العربية، أصبحت أشهر أعمال الأنمي والكرتون متاحة الآن باللغة العربية الفصحى.",
     icon: "fa-microphone-lines",
     accent: "text-royal-cyan"
 }, {
     badge: "سينما الأنمي",
     date: "منذ يوم واحد",
     title: "أفلام استوديو غيبلي تتصدر قائمة الأكثر مشاهدة في عطلة نهاية الأسبوع",
     summary: "إقبال جماهيري واسع على كلاسيكيات المخطوفة وقلعة هاول المتحركة بدقة محسنة وصوت محيطي.",
     icon: "fa-film",
     accent: "text-royal-crimson"
 }];

 const TRIVIA_QUESTIONS = [{
     q: "ما هو اسم سفينة طاقم لوفي الثانية في أنمي ون بيس؟",
     options: ["غوينغ ميري", "ثاوزند ساني", "موبي ديك", "ريد فورس"],
     answer: 1
 }, {
     q: "ما هي العناصر الأربعة التي يستطيع الأفاتار آنغ تسخيرها؟",
     options: ["الماء، الأرض، النار، الهواء", "البرق، الجليد، الظل، الضوء", "الحديد، الخشب، النار، الماء", "الرياح، الرمل، البرق، الصخر"],
     answer: 0
 }, {
     q: "ما اسم تقنية تنفس تانجيرو الأساسية في بداية أنمي قاتل الشياطين؟",
     options: ["تنفس البرق", "تنفس اللهب", "تنفس الماء", "تنفس الرياح"],
     answer: 2
 }, {
     q: "ما هو الاسم الحقيقي للمحقق كونان قبل تقلصه؟",
     options: ["هيجي هاتوري", "سينشي كودو", "كايتو كوروبا", "تورو أمورو"],
     answer: 1
 }, {
     q: "في أنمي سولو ليفيلينغ، ما هي الكلمة التي يستخدمها جين وو لاستدعاء جنود الظل؟",
     options: ["استيقظ", "انهض (Arise)", "تقدم", "تحول"],
     answer: 1
 }];

 const MANGA_CHAPTERS = [{
     title: "أسطورة التاج الذهبي - الفصل 1: بوابة العوالم",
     pages: [{
         panelTitle: "الصفحة 1 - استيقاظ التاج",
         dialogue: "في أعالي السماء الزرقاء، أضاء التاج الملكي معلناً بداية عصر جديد لأبطال الأنمي!",
         bg: "from-sky-900 via-indigo-900 to-slate-950",
         emoji: "👑"
     }, {
         panelTitle: "الصفحة 2 - تحالف الأبطال",
         dialogue: "اجتمع الساموراي مع صياد الظلال لحماية بوابة AnimeBoom من قوى الفوضى.",
         bg: "from-purple-950 via-rose-900 to-slate-950",
         emoji: "⚔️"
     }, {
         panelTitle: "الصفحة 3 - الضربة القاضية!",
         dialogue: "انفجرت طاقة النيون السماوية والذهبية لتعيد السلام إلى جميع العوالم!",
         bg: "from-amber-900 via-cyan-900 to-slate-950",
         emoji: "💥"
     }]
 }];

 /* -------------------------------------------------------------------------
    7.5 APPLICATION STATE MANAGEMENT & LOCALSTORAGE PERSISTENCE
    ------------------------------------------------------------------------- */
 const appState = {
     heroIndex: 0,
     heroTimer: null,
     activeView: 'all',
     selectedGenre: 'الكل',
     filterType: 'all',
     filterAudio: 'all',
     filterYear: 'all',
     filterSort: 'rating',
     searchQuery: '',
     currentPage: 1,
     itemsPerPage: 15,
     watchlist: JSON.parse(localStorage.getItem('ab_watchlist')) || [1, 2, 3, 9],
     favorites: JSON.parse(localStorage.getItem('ab_favorites')) || [1, 4],
     watchHistory: JSON.parse(localStorage.getItem('ab_history')) || [{
         id: 1,
         ep: 12,
         progress: 74,
         updated: "اليوم"
     }, {
         id: 4,
         ep: 8,
         progress: 45,
         updated: "أمس"
     }],
     userXP: parseInt(localStorage.getItem('ab_xp') || '150', 10),
     comments: JSON.parse(localStorage.getItem('ab_comments')) || {
         1: [{
             user: "ملك الأوتاكو",
             text: "أعظم ملحمة في تاريخ الأنمي بلا منازع! 👑🔥",
             time: "منذ ساعة"
         }, {
             user: "نور الهدى",
             text: "التحريك والموسيقى التصويرية فوق الخيال.",
             time: "منذ 4 ساعات"
         }],
         4: [{
             user: "كريم طارق",
             text: "لقطة نهوض الظلال أسطورية بمعنى الكلمة!",
             time: "منذ ساعتين"
         }]
     },
     activeModalItem: null,
     activeEpisode: 1,
     isPlaying: false,
     isMuted: false,
     streamAudio: 'sub',
     streamQuality: '1080p FHD',
     streamSpeed: '1x',
     cinemaLightsOff: false,
     drawerTab: 'watchlist',
     selectedScheduleDay: 'السبت',
     triviaIndex: 0,
     triviaScore: 0,
     wheelRotation: 0,
     mangaPageIndex: 0
 };

 const GENRE_LIST = [
     "الكل", "أكشن", "مغامرات", "خيال", "كوميديا", "دراما",
     "غموض", "رياضة", "خيال علمي", "أبطال خارقون", "عائلي", "تاريخي", "ميكا"
 ];

 /* -------------------------------------------------------------------------
    7.6 INITIALIZATION & EVENT LISTENERS
    ------------------------------------------------------------------------- */
 document.addEventListener('DOMContentLoaded', () => {
     renderBrandLogos();
     renderHeroCarousel();
     startHeroAutoPlay();
     renderContinueWatching();
     renderTop10Section();
     renderGenrePills();
     applyCatalogFilters();
     renderScheduleSection();
     renderNewsSection();
     updateUserBadgesUI();
     drawWheelCanvas();

     // Sticky Navbar Scroll Effect
     window.addEventListener('scroll', () => {
         const nav = document.getElementById('main-navbar');
         if (window.scrollY > 30) {
             nav.classList.add('scrolled');
         } else {
             nav.classList.remove('scrolled');
         }
     });

     // Instant Live Search & Autocomplete
     const searchInput = document.getElementById('global-search-input');
     const autoDropdown = document.getElementById('search-autocomplete-dropdown');

     searchInput.addEventListener('input', (e) => {
         appState.searchQuery = e.target.value.trim();
         document.getElementById('search-clear-btn').classList.toggle('hidden', !appState.searchQuery);
         appState.currentPage = 1;
         applyCatalogFilters();
         renderSearchAutocomplete();
     });

     searchInput.addEventListener('focus', () => {
         if (appState.searchQuery) renderSearchAutocomplete();
     });

     document.addEventListener('click', (e) => {
         if (!e.target.closest('.search-box-container')) {
             autoDropdown.classList.add('hidden');
         }
     });

     // Saved Theme Accent
     const savedAccent = localStorage.getItem('ab_accent');
     if (savedAccent && savedAccent !== 'default') {
         document.documentElement.setAttribute('data-accent', savedAccent);
     }

     document.getElementById('footer-total-works').textContent = ANIME_CATALOG.length;
 });

 /* -------------------------------------------------------------------------
    7.7 HERO SPOTLIGHT CAROUSEL LOGIC
    ------------------------------------------------------------------------- */
 function getSpotlightSlides() {
     return ANIME_CATALOG.filter(item => item.spotlight);
 }

 function renderHeroCarousel() {
     const slides = getSpotlightSlides();
     const current = slides[appState.heroIndex % slides.length];
     const inList = appState.watchlist.includes(current.id);

     const stage = document.getElementById('hero-carousel-stage');
     stage.innerHTML = `
                <div class="lg:col-span-7 space-y-5 text-right animate-[fadeInScale_0.45s_ease-out]">
                    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal-gold/15 border border-royal-gold/40 text-royal-gold text-xs font-black">
                        <i class="fa-solid fa-crown"></i>
                        <span>اختيار ملك الأنمي الحصري #${appState.heroIndex + 1}</span>
                    </div>

                    <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                        ${current.title}
                    </h1>

                    <div class="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-extrabold">
                        <span class="px-3 py-1 rounded-xl bg-royal-gold text-royal-bg flex items-center gap-1">
                            <i class="fa-solid fa-star"></i> ${current.rating}
                        </span>
                        <span class="px-3 py-1 rounded-xl bg-royal-surface text-white border border-white/10">
                            ${current.year}
                        </span>
                        <span class="px-3 py-1 rounded-xl bg-royal-cyan/20 text-royal-cyan border border-royal-cyan/30">
                            ${current.episodes === 1 ? 'فيلم سينمائي' : `${current.episodes} حلقة`}
                        </span>
                        <span class="px-3 py-1 rounded-xl bg-royal-violet/20 text-royal-violet border border-royal-violet/30">
                            ${current.dubbed ? 'مدبلج + مترجم' : 'مترجم للعربية'}
                        </span>
                    </div>

                    <div class="flex flex-wrap gap-2">
                        ${current.genres.map(g => `<span class="px-3 py-1 rounded-lg bg-white/5 text-slate-300 text-xs font-bold border border-white/5">#${g}</span>`).join('')}
                    </div>

                    <p class="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                        ${current.synopsis}
                    </p>

                    <div class="flex flex-wrap items-center gap-3.5 pt-2">
                        <button onclick="openPlayerModal(${current.id})" class="royal-btn-primary px-7 py-3.5 text-sm sm:text-base flex items-center gap-2.5">
                            <i class="fa-solid fa-play"></i>
                            <span>شاهد الآن مجاناً</span>
                        </button>

                        <button onclick="toggleWatchlist(${current.id})" class="px-6 py-3.5 rounded-2xl bg-royal-card/90 hover:bg-royal-surface border border-white/15 hover:border-royal-gold text-white font-bold text-sm sm:text-base flex items-center gap-2 transition-all">
                            <i class="fa-solid ${inList ? 'fa-check text-royal-gold' : 'fa-plus'}"></i>
                            <span>${inList ? 'مضاف في قائمتي' : 'أضف لقائمتي'}</span>
                        </button>
                    </div>
                </div>

                <div class="lg:col-span-5 flex justify-center">
                    <div onclick="openPlayerModal(${current.id})" class="hero-poster-card w-full max-w-[330px] aspect-[3/4] cursor-pointer group">
                        ${generateAnimePosterSVG(current)}
                        <div class="absolute top-3 right-3 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-royal-gold text-xs font-black border border-royal-gold/30">
                            4K ULTRA
                        </div>
                        <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div class="play-circle-btn !scale-100">
                                <i class="fa-solid fa-play ml-[-2px]"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            const dots = document.getElementById('hero-dots-container');
            dots.innerHTML = slides.map((_, idx) => `
                <button onclick="goToHeroSlide(${idx})" class="hero-dot-indicator ${idx === appState.heroIndex ? 'active' : ''}" aria-label="شريحة ${idx + 1}"></button>
            `).join('');
        }

        function nextHeroSlide() {
            const total = getSpotlightSlides().length;
            appState.heroIndex = (appState.heroIndex + 1) % total;
            renderHeroCarousel();
        }

        function prevHeroSlide() {
            const total = getSpotlightSlides().length;
            appState.heroIndex = (appState.heroIndex - 1 + total) % total;
            renderHeroCarousel();
        }

        function goToHeroSlide(idx) {
            appState.heroIndex = idx;
            renderHeroCarousel();
        }

        function startHeroAutoPlay() {
            if (appState.heroTimer) clearInterval(appState.heroTimer);
            appState.heroTimer = setInterval(nextHeroSlide, 7500);
        }

        /* -------------------------------------------------------------------------
           7.8 CONTINUE WATCHING & TOP 10 RANKED CAROUSEL
           ------------------------------------------------------------------------- */
        function renderContinueWatching() {
            const section = document.getElementById('continue-watching-section');
            const grid = document.getElementById('continue-watching-grid');

            if (!appState.watchHistory.length) {
                section.classList.add('hidden');
                return;
            }

            section.classList.remove('hidden');
            grid.innerHTML = appState.watchHistory.slice(0, 4).map(entry => {
                const item = ANIME_CATALOG.find(a => a.id === entry.id);
                if (!item) return '';
                return `
                    <div onclick="openPlayerModal(${item.id}, ${entry.ep})" class="continue-card p-3.5 flex items-center gap-3.5 cursor-pointer group">
                        <div class="w-16 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10">
                            ${generateAnimePosterSVG(item)}
                        </div>
                        <div class="flex-1 min-w-0">
                            <span class="text-[10px] font-bold text-royal-cyan block">الحلقة ${entry.ep} • ${entry.updated}</span>
                            <h4 class="font-bold text-sm text-white truncate group-hover:text-royal-gold transition-colors mb-2">${item.title}</h4>
                            <div class="progress-track">
                                <div class="progress-fill" style="width: ${entry.progress}%"></div>
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1 block">تمت مشاهدة ${entry.progress}%</span>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function clearWatchHistory() {
            appState.watchHistory = [];
            localStorage.setItem('ab_history', JSON.stringify([]));
            renderContinueWatching();
            showToast('تم مسح سجل المشاهدة بنجاح', 'cyan');
        }

        function renderTop10Section() {
            const scroller = document.getElementById('top10-scroller');
            const topItems = ANIME_CATALOG.filter(i => i.topRank).sort((a, b) => a.topRank - b.topRank);

            scroller.innerHTML = topItems.map(item => `
                <div onclick="openPlayerModal(${item.id})" class="top10-card w-[210px] sm:w-[235px] shrink-0 p-3 cursor-pointer group">
                    <div class="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3">
                        ${generateAnimePosterSVG(item)}
                        <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-xl bg-black/75 backdrop-blur-md text-royal-gold text-xs font-black">
                            ★ ${item.rating}
                        </div>
                    </div>
                    <div class="flex items-end justify-between gap-2 px-1">
                        <div class="min-w-0">
                            <h4 class="font-black text-sm text-white truncate group-hover:text-royal-gold transition-colors">${item.title}</h4>
                            <span class="text-[11px] text-slate-400 block">${item.genres.slice(0, 2).join(' • ')}</span>
                        </div>
                        <span class="top10-rank-number">${item.topRank}</span>
                    </div>
                </div>
            `).join('');
        }

        function scrollHorizontal(elementId, delta) {
            const el = document.getElementById(elementId);
            if (el) el.scrollBy({ left: delta, behavior: 'smooth' });
        }

        /* -------------------------------------------------------------------------
           7.9 CATALOG FILTERING, SORTING, PAGINATION & AUTOCOMPLETE
           ------------------------------------------------------------------------- */
        function renderGenrePills() {
            const bar = document.getElementById('genre-pills-bar');
            bar.innerHTML = GENRE_LIST.map(genre => `
                <button onclick="selectCatalogGenre('${genre}')" class="filter-chip ${appState.selectedGenre === genre ? 'active' : ''}">
                    ${genre}
                </button>
            `).join('');
        }

        function selectCatalogGenre(genre) {
            appState.selectedGenre = genre;
            appState.currentPage = 1;
            renderGenrePills();
            applyCatalogFilters();
        }

        function switchMainView(view) {
            appState.activeView = view;
            appState.currentPage = 1;

            document.querySelectorAll('.nav-item-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === view);
            });

            const typeSelect = document.getElementById('filter-type');
            typeSelect.value = view;
            appState.filterType = view;

            document.getElementById('mobile-nav-panel').classList.add('hidden');
            applyCatalogFilters();

            if (view !== 'all') {
                scrollToSection('catalog-section');
            }
        }

        function applyCatalogFilters() {
            appState.filterType = document.getElementById('filter-type').value;
            appState.filterAudio = document.getElementById('filter-audio').value;
            appState.filterYear = document.getElementById('filter-year').value;
            appState.filterSort = document.getElementById('filter-sort').value;

            let results = ANIME_CATALOG.filter(item => {
                // Type filter
                if (appState.filterType !== 'all' && item.category !== appState.filterType) {
                    return false;
                }

                // Genre filter
                if (appState.selectedGenre !== 'الكل' && !item.genres.includes(appState.selectedGenre)) {
                    return false;
                }

                // Audio filter
                if (appState.filterAudio === 'dubbed' && !item.dubbed) return false;
                if (appState.filterAudio === 'subbed' && item.dubbed) return false;

                // Year filter
                if (appState.filterYear === '2026' && item.year !== 2026) return false;
                if (appState.filterYear === '2025' && item.year !== 2025) return false;
                if (appState.filterYear === '2020s' && (item.year < 2020 || item.year > 2024)) return false;
                if (appState.filterYear === 'classic' && item.year >= 2020) return false;

                // Search query filter
                if (appState.searchQuery) {
                    const q = appState.searchQuery.toLowerCase();
                    const inTitle = item.title.toLowerCase().includes(q);
                    const inEn = item.enTitle.toLowerCase().includes(q);
                    const inGenre = item.genres.some(g => g.includes(q));
                    const inChar = item.characters.some(c => c.toLowerCase().includes(q));
                    if (!inTitle && !inEn && !inGenre && !inChar) return false;
                }

                return true;
            });

            // Sorting
            results.sort((a, b) => {
                if (appState.filterSort === 'rating') return b.rating - a.rating;
                if (appState.filterSort === 'newest') return b.year - a.year;
                if (appState.filterSort === 'episodes') return b.episodes - a.episodes;
                if (appState.filterSort === 'alpha') return a.title.localeCompare(b.title, 'ar');
                return 0;
            });

            const statsLabel = document.getElementById('catalog-stats-label');
            statsLabel.textContent = `تم العثور على ${results.length} عمل رائع في مكتبة AnimeBoom`;

            const grid = document.getElementById('catalog-grid');
            const emptyState = document.getElementById('catalog-empty-state');
            const paginationBox = document.getElementById('pagination-controls');

            if (results.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                emptyState.classList.add('flex');
                paginationBox.innerHTML = '';
                return;
            }

            emptyState.classList.add('hidden');
            emptyState.classList.remove('flex');

            const totalPages = Math.ceil(results.length / appState.itemsPerPage);
            if (appState.currentPage > totalPages) appState.currentPage = 1;

            const startIdx = (appState.currentPage - 1) * appState.itemsPerPage;
            const pageItems = results.slice(startIdx, startIdx + appState.itemsPerPage);

            grid.innerHTML = pageItems.map(item => {
                const isSaved = appState.watchlist.includes(item.id);
                const isFav = appState.favorites.includes(item.id);
                const typeText = item.category === 'movie' ? 'فيلم' : (item.category === 'cartoon' ? 'كرتون' : 'أنمي');

                return `
                    <article class="anime-catalog-card group">
                        <div onclick="openPlayerModal(${item.id})" class="anime-card-poster-wrap">
                            ${generateAnimePosterSVG(item)}

                            <!-- Top Badges -->
                            <div class="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1 z-10">
                                <span class="px-2.5 py-1 rounded-xl bg-black/75 backdrop-blur-md text-royal-gold text-xs font-black flex items-center gap-1 border border-white/10">
                                    <i class="fa-solid fa-star text-[10px]"></i> ${item.rating}
                                </span>
                                <span class="px-2.5 py-1 rounded-xl text-[10px] font-black shadow ${item.dubbed ? 'bg-royal-crimson text-white' : 'bg-royal-cyan text-royal-bg'}">
                                    ${item.dubbed ? 'مدبلج / مترجم' : 'مترجم'}
                                </span>
                            </div>

                            <!-- Bottom Poster Tag -->
                            <div class="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between z-10">
                                <span class="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-white text-[11px] font-bold">
                                    ${item.episodes === 1 ? 'فيلم كامل' : `${item.episodes} حلقة`}
                                </span>
                                <span class="px-2 py-0.5 rounded-lg bg-royal-gold/20 text-royal-gold border border-royal-gold/30 text-[10px] font-extrabold">
                                    ${typeText}
                                </span>
                            </div>

                            <!-- Hover Play Overlay -->
                            <div class="card-hover-overlay">
                                <div class="play-circle-btn mb-3">
                                    <i class="fa-solid fa-play ml-[-2px]"></i>
                                </div>
                                <span class="text-xs font-black text-white bg-black/60 px-3 py-1 rounded-full">مشاهدة الآن</span>
                            </div>
                        </div>

                        <div class="p-3.5 flex-1 flex flex-col justify-between">
                            <div>
                                <h3 onclick="openPlayerModal(${item.id})" class="font-black text-sm text-white group-hover:text-royal-gold transition-colors line-clamp-1 cursor-pointer mb-1">
                                    ${item.title}
                                </h3>
                                <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                                    ${item.synopsis}
                                </p>
                            </div>

                            <div class="flex items-center justify-between pt-2.5 border-t border-white/5">
                                <span class="text-[11px] font-bold text-slate-300">${item.genres[0]} • ${item.year}</span>
                                <div class="flex items-center gap-1.5">
                                    <button onclick="toggleFavorite(${item.id})" title="المفضلة" class="w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isFav ? 'bg-royal-crimson/20 text-royal-crimson' : 'bg-royal-surface text-slate-400 hover:text-white'}">
                                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart text-xs"></i>
                                    </button>
                                    <button onclick="toggleWatchlist(${item.id})" title="قائمتي" class="w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isSaved ? 'bg-royal-gold/20 text-royal-gold' : 'bg-royal-surface text-slate-400 hover:text-white'}">
                                        <i class="fa-solid ${isSaved ? 'fa-bookmark' : 'fa-plus'} text-xs"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            // Render Pagination Buttons
            if (totalPages > 1) {
                paginationBox.innerHTML = Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
                    <button onclick="changeCatalogPage(${p})" class="w-10 h-10 rounded-xl font-black text-xs transition-all ${p === appState.currentPage ? 'bg-royal-gold text-royal-bg shadow-lg' : 'bg-royal-card text-slate-300 hover:bg-royal-surface border border-white/10'}">
                        ${p}
                    </button>
                `).join('');
            } else {
                paginationBox.innerHTML = '';
            }
        }

        function changeCatalogPage(page) {
            appState.currentPage = page;
            applyCatalogFilters();
            scrollToSection('catalog-section');
        }

        function renderSearchAutocomplete() {
            const dropdown = document.getElementById('search-autocomplete-dropdown');
            const q = appState.searchQuery.toLowerCase();

            if (!q) {
                dropdown.classList.add('hidden');
                return;
            }

            const matches = ANIME_CATALOG.filter(i =>
                i.title.toLowerCase().includes(q) ||
                i.enTitle.toLowerCase().includes(q) ||
                i.characters.some(c => c.toLowerCase().includes(q))
            ).slice(0, 5);

            if (!matches.length) {
                dropdown.innerHTML = `<div class="p-4 text-xs text-slate-400 text-center">لا توجد نتائج فورية لـ "${appState.searchQuery}"</div>`;
            } else {
                dropdown.innerHTML = matches.map(item => `
                    <div onclick="openPlayerModal(${item.id}); document.getElementById('search-autocomplete-dropdown').classList.add('hidden')" class="p-3 hover:bg-royal-surface flex items-center gap-3 cursor-pointer border-b border-white/5 last:border-0">
                        <div class="w-10 h-12 rounded-lg overflow-hidden shrink-0">
                            ${generateAnimePosterSVG(item)}
                        </div>
                        <div class="flex-1 min-w-0">
                            <h5 class="text-xs font-black text-white truncate">${item.title}</h5>
                            <span class="text-[11px] text-royal-gold font-bold">★ ${item.rating} • ${item.year}</span>
                        </div>
                        <i class="fa-solid fa-play text-royal-cyan text-xs"></i>
                    </div>
                `).join('');
            }
            dropdown.classList.remove('hidden');
        }

        function clearGlobalSearch() {
            document.getElementById('global-search-input').value = '';
            appState.searchQuery = '';
            document.getElementById('search-clear-btn').classList.add('hidden');
            document.getElementById('search-autocomplete-dropdown').classList.add('hidden');
            applyCatalogFilters();
        }

        function resetAllFilters() {
            appState.activeView = 'all';
            appState.selectedGenre = 'الكل';
            appState.filterType = 'all';
            appState.filterAudio = 'all';
            appState.filterYear = 'all';
            appState.filterSort = 'rating';
            appState.currentPage = 1;

            document.getElementById('filter-type').value = 'all';
            document.getElementById('filter-audio').value = 'all';
            document.getElementById('filter-year').value = 'all';
            document.getElementById('filter-sort').value = 'rating';

            clearGlobalSearch();
            renderGenrePills();
            switchMainView('all');
        }

        /* -------------------------------------------------------------------------
           7.10 WEEKLY SCHEDULE & NEWS SECTIONS
           ------------------------------------------------------------------------- */
        function renderScheduleSection() {
            const days = Object.keys(WEEKLY_SCHEDULE);
            const daysBar = document.getElementById('schedule-days-bar');
            daysBar.innerHTML = days.map(day => `
                <button onclick="selectScheduleDay('${day}')" class="schedule-day-tab ${appState.selectedScheduleDay === day ? 'active' : ''}">
                    ${day}
                </button>
            `).join('');

            const listGrid = document.getElementById('schedule-list-grid');
            const items = WEEKLY_SCHEDULE[appState.selectedScheduleDay] || [];

            listGrid.innerHTML = items.map(slot => `
                <div onclick="openPlayerModal(${slot.id})" class="bg-royal-card hover:bg-royal-surface border border-white/10 hover:border-royal-gold/50 rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer transition-all">
                    <div class="flex items-center gap-3.5 min-w-0">
                        <div class="px-3 py-2 rounded-xl bg-royal-bg border border-royal-cyan/30 text-royal-cyan font-mono font-black text-sm shrink-0">
                            ${slot.time}
                        </div>
                        <div class="min-w-0">
                            <h4 class="font-black text-sm text-white truncate">${slot.title}</h4>
                            <span class="text-xs text-slate-400 block mt-0.5">${slot.ep} • <strong class="text-royal-gold">${slot.tag}</strong></span>
                        </div>
                    </div>
                    <div class="w-9 h-9 rounded-xl bg-royal-gold/15 text-royal-gold flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-bell"></i>
                    </div>
                </div>
            `).join('');
        }

        function selectScheduleDay(day) {
            appState.selectedScheduleDay = day;
            renderScheduleSection();
        }

        function renderNewsSection() {
            const grid = document.getElementById('news-cards-grid');
            grid.innerHTML = ANIME_NEWS.map(news => `
                <article class="bg-royal-card border border-white/10 hover:border-royal-cyan/40 rounded-3xl p-5 flex flex-col justify-between transition-all">
                    <div>
                        <div class="flex items-center justify-between text-xs mb-3">
                            <span class="px-3 py-1 rounded-xl bg-royal-surface font-bold ${news.accent}">
                                <i class="fa-solid ${news.icon} ml-1"></i> ${news.badge}
                            </span>
                            <span class="text-slate-500">${news.date}</span>
                        </div>
                        <h3 class="font-black text-base text-white mb-2 leading-snug">${news.title}</h3>
                        <p class="text-xs text-slate-400 leading-relaxed">${news.summary}</p>
                    </div>
                    <div class="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs">
                        <span class="text-royal-gold font-bold">قسم الأخبار الملكية</span>
                        <button onclick="showToast('تم حفظ الخبر في المفضلة الإخبارية', 'cyan')" class="text-slate-300 hover:text-white font-bold">
                            مشاركة <i class="fa-solid fa-share-nodes mr-1"></i>
                        </button>
                    </div>
                </article>
            `).join('');
        }

        /* -------------------------------------------------------------------------
           7.11 THEATER VIDEO PLAYER MODAL & STREAM CONTROLS
           ------------------------------------------------------------------------- */
        function openPlayerModal(itemId, startEp = 1) {
            const item = ANIME_CATALOG.find(a => a.id === itemId);
            if (!item) return;

            appState.activeModalItem = item;
            appState.activeEpisode = startEp;
            appState.isPlaying = true;
            appState.streamAudio = 'sub';

            // Update Watch History & Award XP
            recordWatchProgress(item.id, startEp, 20);
            awardRoyalXP(15);

            document.getElementById('modal-work-title').textContent = item.title;
            document.getElementById('modal-category-badge').textContent = item.category === 'movie' ? 'فيلم' : (item.category === 'cartoon' ? 'كرتون' : 'أنمي');
            document.getElementById('modal-work-synopsis').textContent = item.synopsis;
            document.getElementById('modal-work-studio').textContent = item.studio;
            document.getElementById('modal-work-year').textContent = item.year;
            document.getElementById('modal-work-rating').textContent = `★ ${item.rating} / 10`;
            document.getElementById('modal-work-status').textContent = item.status;
            document.getElementById('modal-episodes-summary').textContent = item.episodes === 1 ? 'فيلم سينمائي كامل' : `إجمالي الحلقات: ${item.episodes}`;

            document.getElementById('modal-work-tags').innerHTML = item.genres.map(g =>
                `<span class="px-3 py-1 rounded-xl bg-royal-bg text-xs font-bold text-royal-cyan border border-royal-cyan/25">#${g}</span>`
            ).join('');

            document.getElementById('modal-work-characters').innerHTML = item.characters.map(c =>
                `<span class="px-3 py-1.5 rounded-xl bg-royal-bg text-xs font-bold text-royal-gold border border-royal-gold/25"><i class="fa-solid fa-user-ninja ml-1"></i>${c}</span>`
            ).join('');

            const backdrop = document.getElementById('player-art-backdrop');
            backdrop.innerHTML = generateAnimePosterSVG(item);

            // Render Episodes Grid (capped to 60 buttons for ultra-long series with range indicator)
            const epGrid = document.getElementById('modal-episodes-grid');
            const displayCount = Math.min(item.episodes, 60);
            epGrid.innerHTML = Array.from({ length: displayCount }, (_, i) => i + 1).map(ep => `
                <button onclick="selectModalEpisode(${ep})" id="ep-pill-${ep}" class="ep-pill-btn py-2 px-2.5 rounded-xl text-xs font-black transition-all ${ep === startEp ? 'bg-royal-gold text-royal-bg shadow-md' : 'bg-royal-card hover:bg-royal-surface text-slate-300 border border-white/5'}">
                    ${item.episodes === 1 ? 'الفيلم' : `ح ${ep}`}
                </button>
            `).join('');

            // Dub availability check
            const dubBtn = document.getElementById('stream-dub-btn');
            if (!item.dubbed) {
                dubBtn.classList.add('opacity-40', 'cursor-not-allowed');
            } else {
                dubBtn.classList.remove('opacity-40', 'cursor-not-allowed');
            }

            switchStreamAudio('sub', false);
            updateTheaterPlayerUI();
            updateModalActionButtons();
            renderModalComments();

            const modal = document.getElementById('player-modal');
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';

            // Show Skip Intro button temporarily
            const skipBtn = document.getElementById('skip-intro-btn');
            skipBtn.classList.remove('hidden');
        }

        function closePlayerModal() {
            const modal = document.getElementById('player-modal');
            modal.classList.add('hidden');
            modal.classList.remove('cinema-lights-off');
            appState.cinemaLightsOff = false;
            appState.isPlaying = false;
            document.body.style.overflow = '';
        }

        function selectModalEpisode(ep) {
            appState.activeEpisode = ep;
            appState.isPlaying = true;
            document.querySelectorAll('.ep-pill-btn').forEach(b => {
                b.className = 'ep-pill-btn py-2 px-2.5 rounded-xl text-xs font-black transition-all bg-royal-card hover:bg-royal-surface text-slate-300 border border-white/5';
            });
            const activeBtn = document.getElementById(`ep-pill-${ep}`);
            if (activeBtn) {
                activeBtn.className = 'ep-pill-btn py-2 px-2.5 rounded-xl text-xs font-black transition-all bg-royal-gold text-royal-bg shadow-md';
            }
            recordWatchProgress(appState.activeModalItem.id, ep, 10);
            updateTheaterPlayerUI();
            showToast(`تم الانتقال إلى الحلقة ${ep}`, 'cyan');
        }

        function playNextEpisode() {
            if (!appState.activeModalItem) return;
            if (appState.activeEpisode < appState.activeModalItem.episodes) {
                selectModalEpisode(appState.activeEpisode + 1);
            } else {
                showToast('لقد وصلت إلى آخر حلقة متوفرة!', 'gold');
            }
        }

        function toggleVideoPlayback() {
            appState.isPlaying = !appState.isPlaying;
            updateTheaterPlayerUI();
        }

        function updateTheaterPlayerUI() {
            const item = appState.activeModalItem;
            if (!item) return;

            const centerIcon = document.getElementById('center-play-icon');
            const barIcon = document.getElementById('bar-play-icon');
            const statusLabel = document.getElementById('player-status-label');
            const eq = document.getElementById('player-equalizer');
            const subCaption = document.getElementById('live-subtitle-caption');

            const epText = item.episodes === 1 ? 'الفيلم الكامل' : `الحلقة ${appState.activeEpisode}`;
            const langText = appState.streamAudio === 'sub' ? 'مترجم للعربية' : 'مدبلج للعربية';

            if (appState.isPlaying) {
                centerIcon.className = 'fa-solid fa-pause text-3xl text-white';
                barIcon.className = 'fa-solid fa-pause text-royal-gold';
                statusLabel.textContent = `يعمل الآن: ${epText} • ${langText} (${appState.streamQuality} • ${appState.streamSpeed})`;
                eq.classList.remove('hidden');
                subCaption.classList.toggle('hidden', appState.streamAudio !== 'sub');
            } else {
                centerIcon.className = 'fa-solid fa-play text-3xl text-white ml-[-3px]';
                barIcon.className = 'fa-solid fa-play';
                statusLabel.textContent = `متوقف مؤقتاً: ${epText} • ${langText}`;
                eq.classList.add('hidden');
                subCaption.classList.add('hidden');
            }
        }

        function switchStreamAudio(lang, notify = true) {
            if (lang === 'dub' && appState.activeModalItem && !appState.activeModalItem.dubbed) {
                showToast('عذراً، الدبلجة غير متوفرة لهذا العمل حالياً', 'crimson');
                return;
            }
            appState.streamAudio = lang;
            const subBtn = document.getElementById('stream-sub-btn');
            const dubBtn = document.getElementById('stream-dub-btn');

            if (lang === 'sub') {
                subBtn.className = 'px-2.5 py-1 rounded-lg font-bold bg-royal-cyan text-royal-bg';
                dubBtn.className = 'px-2.5 py-1 rounded-lg font-bold text-slate-300';
            } else {
                dubBtn.className = 'px-2.5 py-1 rounded-lg font-bold bg-royal-crimson text-white';
                subBtn.className = 'px-2.5 py-1 rounded-lg font-bold text-slate-300';
            }

            updateTheaterPlayerUI();
            if (notify) showToast(`تم التبديل إلى الصوت ${lang === 'sub' ? 'المترجم' : 'المدبلج'}`, 'cyan');
        }

        function changeStreamQuality(q) {
            appState.streamQuality = q;
            updateTheaterPlayerUI();
            showToast(`تم ضبط الجودة على ${q}`, 'gold');
        }

        function changeStreamSpeed(s) {
            appState.streamSpeed = s;
            updateTheaterPlayerUI();
        }

        function skipIntroAction() {
            document.getElementById('player-timeline-fill').style.width = '22%';
            document.getElementById('player-timecode').textContent = '05:15 / 24:00';
            document.getElementById('skip-intro-btn').classList.add('hidden');
            showToast('تم تخطي شارة البداية بنجاح!', 'gold');
        }

        function scrubPlayerTimeline(e) {
            const rect = e.currentTarget.getBoundingClientRect();
            const offset = rect.right - e.clientX;
            const pct = Math.max(4, Math.min(100, Math.round((offset / rect.width) * 100)));
            document.getElementById('player-timeline-fill').style.width = `${pct}%`;

            const secs = Math.floor((pct / 100) * 24 * 60);
            const m = String(Math.floor(secs / 60)).padStart(2, '0');
            const s = String(secs % 60).padStart(2, '0');
            document.getElementById('player-timecode').textContent = `${m}:${s} / 24:00`;

            if (appState.activeModalItem) {
                recordWatchProgress(appState.activeModalItem.id, appState.activeEpisode, pct);
            }
        }

        function togglePlayerMute() {
            appState.isMuted = !appState.isMuted;
            document.getElementById('player-mute-icon').className = appState.isMuted
                ? 'fa-solid fa-volume-xmark text-royal-crimson'
                : 'fa-solid fa-volume-high';
        }

        function toggleCinemaLights() {
            appState.cinemaLightsOff = !appState.cinemaLightsOff;
            const modal = document.getElementById('player-modal');
            modal.classList.toggle('cinema-lights-off', appState.cinemaLightsOff);
            showToast(appState.cinemaLightsOff ? 'تم إطفاء الأنوار لوضع السينما 🎬' : 'تمت إعادة الإضاءة', 'gold');
        }

        function requestPlayerFullscreen() {
            const box = document.getElementById('theater-stage-box');
            if (!document.fullscreenElement) {
                box.requestFullscreen().catch(() => showToast('تم تفعيل العرض الموسع', 'cyan'));
            } else {
                document.exitFullscreen();
            }
        }

        /* -------------------------------------------------------------------------
           7.12 WATCHLIST, FAVORITES, HISTORY & COMMENTS MANAGEMENT
           ------------------------------------------------------------------------- */
        function recordWatchProgress(id, ep, progress) {
            const existingIdx = appState.watchHistory.findIndex(h => h.id === id);
            const record = { id, ep, progress, updated: "الآن" };
            if (existingIdx !== -1) {
                appState.watchHistory.splice(existingIdx, 1);
            }
            appState.watchHistory.unshift(record);
            appState.watchHistory = appState.watchHistory.slice(0, 8);
            localStorage.setItem('ab_history', JSON.stringify(appState.watchHistory));
            renderContinueWatching();
        }

        function toggleWatchlist(id) {
            const idx = appState.watchlist.indexOf(id);
            const item = ANIME_CATALOG.find(a => a.id === id);
            if (idx === -1) {
                appState.watchlist.push(id);
                awardRoyalXP(10);
                showToast(`تمت إضافة "${item.title}" إلى قائمتي`, 'gold');
            } else {
                appState.watchlist.splice(idx, 1);
                showToast(`تمت إزالة "${item.title}" من قائمتي`, 'cyan');
            }
            localStorage.setItem('ab_watchlist', JSON.stringify(appState.watchlist));
            updateUserBadgesUI();
            applyCatalogFilters();
            renderHeroCarousel();
            updateModalActionButtons();
        }

        function toggleFavorite(id) {
            const idx = appState.favorites.indexOf(id);
            const item = ANIME_CATALOG.find(a => a.id === id);
            if (idx === -1) {
                appState.favorites.push(id);
                awardRoyalXP(10);
                showToast(`تمت إضافة "${item.title}" إلى المفضلة ❤️`, 'crimson');
            } else {
                appState.favorites.splice(idx, 1);
                showToast(`تمت إزالة "${item.title}" من المفضلة`, 'cyan');
            }
            localStorage.setItem('ab_favorites', JSON.stringify(appState.favorites));
            updateUserBadgesUI();
            applyCatalogFilters();
            updateModalActionButtons();
        }

        function toggleWatchlistFromModal() {
            if (appState.activeModalItem) toggleWatchlist(appState.activeModalItem.id);
        }

        function toggleFavoriteFromModal() {
            if (appState.activeModalItem) toggleFavorite(appState.activeModalItem.id);
        }

        function updateModalActionButtons() {
            if (!appState.activeModalItem) return;
            const id = appState.activeModalItem.id;
            const inList = appState.watchlist.includes(id);
            const inFav = appState.favorites.includes(id);

            const listBtn = document.getElementById('modal-list-btn');
            const favBtn = document.getElementById('modal-fav-btn');

            listBtn.innerHTML = `<i class="fa-solid ${inList ? 'fa-check text-royal-gold' : 'fa-plus'}"></i> <span>${inList ? 'في قائمتي' : 'قائمتي'}</span>`;
            favBtn.innerHTML = `<i class="fa-${inFav ? 'solid text-royal-crimson' : 'regular'} fa-heart"></i> <span>${inFav ? 'مفضل' : 'المفضلة'}</span>`;
        }

        function toggleWatchlistDrawer(open) {
            const drawer = document.getElementById('watchlist-drawer');
            if (open) {
                renderDrawerContents();
                drawer.classList.remove('hidden');
            } else {
                drawer.classList.add('hidden');
            }
        }

        function switchDrawerTab(tab) {
            appState.drawerTab = tab;
            const wlBtn = document.getElementById('drawer-tab-watchlist');
            const favBtn = document.getElementById('drawer-tab-favorites');

            if (tab === 'watchlist') {
                wlBtn.className = 'py-2 rounded-xl text-xs font-black bg-royal-gold text-royal-bg';
                favBtn.className = 'py-2 rounded-xl text-xs font-black bg-royal-surface text-slate-300';
            } else {
                favBtn.className = 'py-2 rounded-xl text-xs font-black bg-royal-crimson text-white';
                wlBtn.className = 'py-2 rounded-xl text-xs font-black bg-royal-surface text-slate-300';
            }
            renderDrawerContents();
        }

        function renderDrawerContents() {
            document.getElementById('tab-wl-count').textContent = appState.watchlist.length;
            document.getElementById('tab-fav-count').textContent = appState.favorites.length;

            const container = document.getElementById('drawer-items-container');
            const ids = appState.drawerTab === 'watchlist' ? appState.watchlist : appState.favorites;

            if (!ids.length) {
                container.innerHTML = `
                    <div class="py-16 text-center text-slate-400">
                        <i class="fa-regular fa-folder-open text-3xl mb-3 text-royal-gold"></i>
                        <p class="text-sm font-bold">هذه القائمة فارغة حالياً</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = ids.map(id => {
                const item = ANIME_CATALOG.find(a => a.id === id);
                if (!item) return '';
                return `
                    <div class="bg-royal-surface/80 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
                        <div onclick="toggleWatchlistDrawer(false); openPlayerModal(${item.id})" class="w-12 h-16 rounded-xl overflow-hidden shrink-0 cursor-pointer">
                            ${generateAnimePosterSVG(item)}
                        </div>
                        <div onclick="toggleWatchlistDrawer(false); openPlayerModal(${item.id})" class="flex-1 min-w-0 cursor-pointer">
                            <h5 class="font-bold text-xs text-white truncate hover:text-royal-gold">${item.title}</h5>
                            <span class="text-[11px] text-royal-gold font-bold block mt-1">★ ${item.rating} • ${item.episodes} حلقة</span>
                        </div>
                        <button onclick="${appState.drawerTab === 'watchlist' ? `toggleWatchlist(${item.id})` : `toggleFavorite(${item.id})`}; renderDrawerContents()" class="w-8 h-8 rounded-xl bg-royal-card hover:bg-royal-crimson text-slate-400 hover:text-white flex items-center justify-center">
                            <i class="fa-solid fa-trash-can text-xs"></i>
                        </button>
                    </div>
                `;
            }).join('');
        }

        function renderModalComments() {
            if (!appState.activeModalItem) return;
            const list = document.getElementById('modal-comments-list');
            const items = appState.comments[appState.activeModalItem.id] || [
                { user: "عاشق الأنمي", text: "بداية قوية جداً وأحداث حماسية! ✨", time: "منذ يوم" }
            ];

            list.innerHTML = items.map(c => `
                <div class="bg-royal-bg/80 p-3 rounded-xl border border-white/5 text-xs">
                    <div class="flex items-center justify-between mb-1">
                        <strong class="text-royal-gold">${c.user}</strong>
                        <span class="text-[10px] text-slate-500">${c.time}</span>
                    </div>
                    <p class="text-slate-300">${c.text}</p>
                </div>
            `).join('');
        }

        function postModalComment(e) {
            e.preventDefault();
            if (!appState.activeModalItem) return;
            const input = document.getElementById('modal-comment-input');
            const text = input.value.trim();
            if (!text) return;

            const id = appState.activeModalItem.id;
            if (!appState.comments[id]) appState.comments[id] = [];
            appState.comments[id].unshift({ user: "أنت (عضو ملكي)", text, time: "الآن" });
            localStorage.setItem('ab_comments', JSON.stringify(appState.comments));

            input.value = '';
            awardRoyalXP(20);
            renderModalComments();
            showToast('تم نشر تعليقك وإضافة +20 XP!', 'gold');
        }

        function submitUserRating(stars) {
            awardRoyalXP(10);
            showToast(`تم تسجيل تقييمك (${stars}/5 نجوم) بنجاح!`, 'gold');
        }

        /* -------------------------------------------------------------------------
           7.13 ROYAL WHEEL OF FORTUNE SPINNER
           ------------------------------------------------------------------------- */
        const WHEEL_CANDIDATES = [1, 2, 3, 4, 8, 9, 10, 13];

        function drawWheelCanvas() {
            const canvas = document.getElementById('wheel-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const colors = ['#0284c7', '#8b5cf6', '#e11d48', '#d97706', '#059669', '#2563eb', '#9333ea', '#dc2626'];
            const arc = (2 * Math.PI) / WHEEL_CANDIDATES.length;

            ctx.clearRect(0, 0, 290, 290);
            WHEEL_CANDIDATES.forEach((id, i) => {
                const item = ANIME_CATALOG.find(a => a.id === id);
                const angle = i * arc;
                ctx.beginPath();
                ctx.fillStyle = colors[i % colors.length];
                ctx.moveTo(145, 145);
                ctx.arc(145, 145, 140, angle, angle + arc);
                ctx.fill();

                ctx.save();
                ctx.translate(145, 145);
                ctx.rotate(angle + arc / 2);
                ctx.textAlign = 'right';
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 11px Cairo, sans-serif';
                ctx.fillText(item.enTitle.slice(0, 15), 126, 4);
                ctx.restore();
            });

            // Center Gold Cap
            ctx.beginPath();
            ctx.fillStyle = '#ffd700';
            ctx.arc(145, 145, 22, 0, 2 * Math.PI);
            ctx.fill();
        }

        function openSpinnerModal() {
            document.getElementById('spinner-result-box').classList.add('hidden');
            document.getElementById('spinner-modal').classList.remove('hidden');
        }

        function spinRoyalWheel() {
            const btn = document.getElementById('spin-action-btn');
            btn.disabled = true;
            btn.classList.add('opacity-60');

            const randomExtra = Math.floor(Math.random() * 360) + 1440;
            appState.wheelRotation += randomExtra;

            const disc = document.getElementById('royal-wheel-disc');
            disc.style.transform = `rotate(${appState.wheelRotation}deg)`;

            setTimeout(() => {
                const normalized = (360 - (appState.wheelRotation % 360) + 270) % 360;
                const sliceDeg = 360 / WHEEL_CANDIDATES.length;
                const winnerIdx = Math.floor(normalized / sliceDeg) % WHEEL_CANDIDATES.length;
                const winnerItem = ANIME_CATALOG.find(a => a.id === WHEEL_CANDIDATES[winnerIdx]);

                document.getElementById('spinner-winner-title').textContent = winnerItem.title;
                const watchBtn = document.getElementById('spinner-watch-btn');
                watchBtn.onclick = () => {
                    closeModalById('spinner-modal');
                    openPlayerModal(winnerItem.id);
                };
                document.getElementById('spinner-result-box').classList.remove('hidden');

                btn.disabled = false;
                btn.classList.remove('opacity-60');
                awardRoyalXP(25);
            }, 4300);
        }

        /* -------------------------------------------------------------------------
           7.14 ANIME TRIVIA QUIZ MINI-GAME
           ------------------------------------------------------------------------- */
        function openTriviaModal() {
            appState.triviaIndex = 0;
            appState.triviaScore = 0;
            renderTriviaQuestion();
            document.getElementById('trivia-modal').classList.remove('hidden');
        }

        function renderTriviaQuestion() {
            const body = document.getElementById('trivia-game-body');
            if (appState.triviaIndex >= TRIVIA_QUESTIONS.length) {
                const earned = appState.triviaScore * 30;
                awardRoyalXP(earned);
                body.innerHTML = `
                    <div class="text-center py-6 space-y-4">
                        <div class="w-16 h-16 rounded-full bg-royal-gold/20 text-royal-gold flex items-center justify-center text-3xl mx-auto">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <h4 class="text-2xl font-black text-white">انتهى التحدي الملكي!</h4>
                        <p class="text-sm text-slate-300">نتيجتك: <strong class="text-royal-gold">${appState.triviaScore} / ${TRIVIA_QUESTIONS.length}</strong> • ربحت <strong class="text-royal-cyan">+${earned} XP</strong></p>
                        <button onclick="openTriviaModal()" class="royal-btn-primary px-6 py-3 text-sm">إعادة التحدي</button>
                    </div>
                `;
                return;
            }

            const qObj = TRIVIA_QUESTIONS[appState.triviaIndex];
            body.innerHTML = `
                <div class="flex items-center justify-between text-xs text-slate-400">
                    <span>السؤال ${appState.triviaIndex + 1} من ${TRIVIA_QUESTIONS.length}</span>
                    <span class="text-royal-gold font-bold">النقاط: ${appState.triviaScore}</span>
                </div>
                <div class="bg-royal-surface p-4 rounded-2xl border border-white/10 font-black text-base text-white">
                    ${qObj.q}
                </div>
                <div class="grid grid-cols-1 gap-2.5">
                    ${qObj.options.map((opt, idx) => `
                        <button onclick="answerTrivia(${idx})" class="w-full text-right p-3.5 rounded-xl bg-royal-bg hover:bg-royal-cyan/20 border border-white/10 hover:border-royal-cyan text-sm font-bold text-slate-200 transition-all">
                            ${opt}
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function answerTrivia(selectedIdx) {
            const correct = TRIVIA_QUESTIONS[appState.triviaIndex].answer;
            if (selectedIdx === correct) {
                appState.triviaScore++;
                showToast('إجابة صحيحة! أحسنت يا ملك الأوتاكو 👑', 'gold');
            } else {
                showToast('إجابة خاطئة! حظاً أوفر في السؤال التالي', 'crimson');
            }
            appState.triviaIndex++;
            renderTriviaQuestion();
        }

        /* -------------------------------------------------------------------------
           7.15 CHARACTER ENCYCLOPEDIA, MANGA READER & USER PROFILE
           ------------------------------------------------------------------------- */
        function openEncyclopediaModal() {
            const grid = document.getElementById('characters-encyclopedia-grid');
            grid.innerHTML = CHARACTERS_ENCYCLOPEDIA.map(char => `
                <div class="bg-gradient-to-br ${char.color} rounded-2xl p-4 border border-white/15 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between mb-3">
                            <span class="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center text-2xl">${char.emoji}</span>
                            <span class="px-2.5 py-1 rounded-lg bg-black/50 text-royal-gold text-xs font-black">القوة: ${char.power}</span>
                        </div>
                        <h4 class="font-black text-lg text-white">${char.name}</h4>
                        <span class="text-xs text-royal-cyan font-bold block mb-3">${char.anime} • ${char.role}</span>
                    </div>
                    <blockquote class="bg-black/45 p-3 rounded-xl text-xs text-slate-200 italic border-r-2 border-royal-gold">
                        "${char.quote}"
                    </blockquote>
                </div>
            `).join('');
            document.getElementById('encyclopedia-modal').classList.remove('hidden');
        }

        function openMangaModal() {
            appState.mangaPageIndex = 0;
            renderMangaPage();
            document.getElementById('manga-modal').classList.remove('hidden');
        }

        function renderMangaPage() {
            const chapter = MANGA_CHAPTERS[0];
            const page = chapter.pages[appState.mangaPageIndex];
            const stage = document.getElementById('manga-reader-stage');

            stage.innerHTML = `
                <div class="flex items-center justify-between bg-royal-surface px-4 py-2.5 rounded-xl text-xs font-bold">
                    <span class="text-royal-gold">${chapter.title}</span>
                    <span class="text-slate-300">صفحة ${appState.mangaPageIndex + 1} / ${chapter.pages.length}</span>
                </div>
                <div class="rounded-2xl bg-gradient-to-br ${page.bg} border-2 border-white/20 p-8 min-h-[300px] flex flex-col items-center justify-center text-center space-y-4">
                    <span class="text-6xl">${page.emoji}</span>
                    <h4 class="text-xl font-black text-royal-gold">${page.panelTitle}</h4>
                    <p class="max-w-lg bg-white text-slate-950 font-black text-sm sm:text-base px-6 py-4 rounded-2xl shadow-xl border-2 border-slate-900">
                        "${page.dialogue}"
                    </p>
                </div>
                <div class="flex items-center justify-between">
                    <button onclick="changeMangaPage(-1)" class="px-5 py-2.5 rounded-xl bg-royal-surface hover:bg-white/10 text-xs font-bold text-white">
                        <i class="fa-solid fa-arrow-right ml-1"></i> الصفحة السابقة
                    </button>
                    <button onclick="changeMangaPage(1)" class="neon-btn-cyan px-5 py-2.5 text-xs">
                        الصفحة التالية <i class="fa-solid fa-arrow-left mr-1"></i>
                    </button>
                </div>
            `;
        }

        function changeMangaPage(delta) {
            const total = MANGA_CHAPTERS[0].pages.length;
            appState.mangaPageIndex = (appState.mangaPageIndex + delta + total) % total;
            renderMangaPage();
        }

        function openProfileModal() {
            const level = Math.floor(appState.userXP / 100) + 1;
            const progressToNext = appState.userXP % 100;
            const rankTitle = level >= 5 ? "إمبراطور الأنمي الأعظم" : (level >= 3 ? "فارس التاج الذهبي" : "مكتشف عالم الأنمي");

            document.getElementById('profile-dashboard-body').innerHTML = `
                <div class="text-center space-y-3 mb-6">
                    <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-royal-gold via-royal-cyan to-royal-violet p-1 mx-auto">
                        <div class="w-full h-full rounded-full bg-royal-bg flex items-center justify-center text-3xl text-royal-gold">
                            <i class="fa-solid fa-crown"></i>
                        </div>
                    </div>
                    <h3 class="text-2xl font-black text-white">عضو ملكي في AnimeBoom</h3>
                    <span class="inline-block px-4 py-1 rounded-full bg-royal-gold/15 border border-royal-gold/40 text-royal-gold text-xs font-black">
                        الرتبة: ${rankTitle} (المستوى ${level})
                    </span>
                </div>

                <div class="bg-royal-surface p-4 rounded-2xl border border-white/10 mb-5">
                    <div class="flex justify-between text-xs font-bold mb-2">
                        <span class="text-slate-300">نقاط الخبرة الملكية (XP)</span>
                        <span class="text-royal-cyan">${appState.userXP} XP</span>
                    </div>
                    <div class="progress-track !h-2.5">
                        <div class="progress-fill" style="width: ${progressToNext}%"></div>
                    </div>
                    <span class="text-[11px] text-slate-400 mt-1.5 block">تبقى ${100 - progressToNext} XP للوصول إلى المستوى ${level + 1}</span>
                </div>

                <div class="grid grid-cols-3 gap-3 text-center mb-5">
                    <div class="bg-royal-bg p-3 rounded-2xl border border-white/5">
                        <strong class="text-xl font-black text-royal-gold block">${appState.watchlist.length}</strong>
                        <span class="text-xs text-slate-400">في قائمتي</span>
                    </div>
                    <div class="bg-royal-bg p-3 rounded-2xl border border-white/5">
                        <strong class="text-xl font-black text-royal-crimson block">${appState.favorites.length}</strong>
                        <span class="text-xs text-slate-400">المفضلة</span>
                    </div>
                    <div class="bg-royal-bg p-3 rounded-2xl border border-white/5">
                        <strong class="text-xl font-black text-royal-cyan block">${appState.watchHistory.length}</strong>
                        <span class="text-xs text-slate-400">سجل المشاهدة</span>
                    </div>
                </div>

                <div class="flex flex-wrap justify-center gap-2">
                    <button onclick="closeModalById('profile-modal'); triggerLogoUpload()" class="royal-btn-primary px-5 py-2.5 text-xs">
                        <i class="fa-solid fa-camera ml-1"></i> رفع صورة شعار مخصصة
                    </button>
                </div>
            `;
            document.getElementById('profile-modal').classList.remove('hidden');
        }

        function awardRoyalXP(points) {
            appState.userXP += points;
            localStorage.setItem('ab_xp', String(appState.userXP));
            updateUserBadgesUI();
        }

        function updateUserBadgesUI() {
            const level = Math.floor(appState.userXP / 100) + 1;
            document.getElementById('topbar-level-badge').textContent = level;
            document.getElementById('topbar-xp-text').textContent = `${appState.userXP} XP`;
            document.getElementById('navbar-watchlist-count').textContent = appState.watchlist.length;
        }

        function setThemeAccent(accent) {
            if (accent === 'default') {
                document.documentElement.removeAttribute('data-accent');
            } else {
                document.documentElement.setAttribute('data-accent', accent);
            }
            localStorage.setItem('ab_accent', accent);
            showToast('تم تغيير سمة الإضاءة الملكية!', 'gold');
        }

        /* -------------------------------------------------------------------------
           7.16 UTILITY HELPERS & TOAST NOTIFICATIONS
           ------------------------------------------------------------------------- */
        function closeModalById(id) {
            document.getElementById(id).classList.add('hidden');
        }

        function toggleMobileNav() {
            document.getElementById('mobile-nav-panel').classList.toggle('hidden');
        }

        function scrollToSection(id) {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }

        function showToast(msg, variant = 'gold') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            const iconMap = {
                gold: 'fa-crown text-royal-gold',
                cyan: 'fa-bolt text-royal-cyan',
                crimson: 'fa-heart text-royal-crimson'
            };
            toast.className = 'royal-toast text-white';
            toast.innerHTML = `
                <i class="fa-solid ${iconMap[variant] || iconMap.gold} text-base"></i>
                <span>${msg}</span>
            `;
            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(8px)';
                toast.style.transition = 'all 0.25s ease';
                setTimeout(() => toast.remove(), 260);
            }, 3000);
        }