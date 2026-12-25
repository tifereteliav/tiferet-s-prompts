/**
 * Internationalization (i18n) & Prompt Output Language Catalog
 * Supports Hebrew (RTL) and English (LTR) site UI, plus multi-language
 * prompt output selection with dynamic RTL/LTR directionality directives.
 */
(function () {
  "use strict";

  const SITE_LANG_KEY = "tp-site-lang";

  const PROMPT_LANGUAGES = [
    {
      id: "he",
      dir: "rtl",
      nameEn: "Hebrew",
      labelHe: "עברית (מימין לשמאל – RTL)",
      labelEn: "Hebrew (Right-to-Left – RTL)",
      badgeHe: "עברית · RTL",
      badgeEn: "Hebrew · RTL",
      values: {
        ai_logo_strategy:
          "Hebrew (Master brand strategy, analysis, and checklist in fluent Hebrew + production-ready AI image prompt in English)",
        presentation:
          "Hebrew (Clear, idiomatic, engaging Hebrew formatted Right-to-Left)",
        infographic:
          "Hebrew (Warm, clear, plain Hebrew at a 5th-grade reading level, formatted Right-to-Left as standard in Hebrew)",
        gpt_step_image: "Hebrew"
      }
    },
    {
      id: "en",
      dir: "ltr",
      nameEn: "English",
      labelHe: "אנגלית (משמאל לימין – LTR)",
      labelEn: "English (Left-to-Right – LTR)",
      badgeHe: "אנגלית · LTR",
      badgeEn: "English · LTR",
      values: {
        ai_logo_strategy:
          "English (Master brand strategy, analysis, checklist, and production-ready AI image prompt in fluent English)",
        presentation:
          "English (Clear, idiomatic, engaging English formatted Left-to-Right)",
        infographic:
          "English (Warm, clear, plain English at a 5th-grade reading level, formatted Left-to-Right as standard in English)",
        gpt_step_image: "English"
      }
    },
    {
      id: "ar",
      dir: "rtl",
      nameEn: "Arabic",
      labelHe: "ערבית (מימין לשמאל – RTL)",
      labelEn: "Arabic (Right-to-Left – RTL)",
      badgeHe: "ערבית · RTL",
      badgeEn: "Arabic · RTL",
      values: {
        ai_logo_strategy:
          "Arabic (Master brand strategy, analysis, and checklist in fluent Arabic + production-ready AI image prompt in English)",
        presentation:
          "Arabic (Clear, idiomatic, engaging Arabic formatted Right-to-Left)",
        infographic:
          "Arabic (Warm, clear, plain Arabic at an accessible reading level, formatted Right-to-Left as standard in Arabic)",
        gpt_step_image: "Arabic"
      }
    },
    {
      id: "ru",
      dir: "ltr",
      nameEn: "Russian",
      labelHe: "רוסית (משמאל לימין – LTR)",
      labelEn: "Russian (Left-to-Right – LTR)",
      badgeHe: "רוסית · LTR",
      badgeEn: "Russian · LTR",
      values: {
        ai_logo_strategy:
          "Russian (Master brand strategy, analysis, and checklist in fluent Russian + production-ready AI image prompt in English)",
        presentation:
          "Russian (Clear, idiomatic, engaging Russian formatted Left-to-Right)",
        infographic:
          "Russian (Warm, clear, plain Russian at an accessible reading level, formatted Left-to-Right as standard in Russian)",
        gpt_step_image: "Russian"
      }
    },
    {
      id: "fr",
      dir: "ltr",
      nameEn: "French",
      labelHe: "צרפתית (משמאל לימין – LTR)",
      labelEn: "French (Left-to-Right – LTR)",
      badgeHe: "צרפתית · LTR",
      badgeEn: "French · LTR",
      values: {
        ai_logo_strategy:
          "French (Master brand strategy, analysis, and checklist in fluent French + production-ready AI image prompt in English)",
        presentation:
          "French (Clear, idiomatic, engaging French formatted Left-to-Right)",
        infographic:
          "French (Warm, clear, plain French at an accessible reading level, formatted Left-to-Right as standard in French)",
        gpt_step_image: "French"
      }
    },
    {
      id: "es",
      dir: "ltr",
      nameEn: "Spanish",
      labelHe: "ספרדית (משמאל לימין – LTR)",
      labelEn: "Spanish (Left-to-Right – LTR)",
      badgeHe: "ספרדית · LTR",
      badgeEn: "Spanish · LTR",
      values: {
        ai_logo_strategy:
          "Spanish (Master brand strategy, analysis, and checklist in fluent Spanish + production-ready AI image prompt in English)",
        presentation:
          "Spanish (Clear, idiomatic, engaging Spanish formatted Left-to-Right)",
        infographic:
          "Spanish (Warm, clear, plain Spanish at an accessible reading level, formatted Left-to-Right as standard in Spanish)",
        gpt_step_image: "Spanish"
      }
    },
    {
      id: "de",
      dir: "ltr",
      nameEn: "German",
      labelHe: "גרמנית (משמאל לימין – LTR)",
      labelEn: "German (Left-to-Right – LTR)",
      badgeHe: "גרמנית · LTR",
      badgeEn: "German · LTR",
      values: {
        ai_logo_strategy:
          "German (Master brand strategy, analysis, and checklist in fluent German + production-ready AI image prompt in English)",
        presentation:
          "German (Clear, idiomatic, engaging German formatted Left-to-Right)",
        infographic:
          "German (Warm, clear, plain German at an accessible reading level, formatted Left-to-Right as standard in German)",
        gpt_step_image: "German"
      }
    }
  ];

  const RTL_CHAR_REGEX = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
  const RTL_NAME_REGEX = /(hebrew|arabic|persian|farsi|urdu|yiddish|עברית|ערבית|פרסית|יידיש|rtl|מימין לשמאל)/i;

  function detectTextDir(text) {
    if (!text) return "ltr";
    if (RTL_CHAR_REGEX.test(text) || RTL_NAME_REGEX.test(text)) return "rtl";
    return "ltr";
  }

  function getPromptLanguageInfo(promptId, langCode, customText, customDir) {
    if (langCode === "custom") {
      const cleaned = (customText || "").trim() || "English";
      const dir = customDir === "rtl" || customDir === "ltr" ? customDir : detectTextDir(cleaned);
      const isRtl = dir === "rtl";
      return {
        code: "custom",
        dir,
        nameEn: cleaned,
        directionLabel: isRtl ? "Right-to-Left (RTL)" : "Left-to-Right (LTR)",
        directionFlow: isRtl ? "right to left (RTL)" : "left to right (LTR)",
        promptValue: `${cleaned} (${isRtl ? "Right-to-Left / RTL" : "Left-to-Right / LTR"})`,
        badgeHe: `${cleaned} · ${isRtl ? "RTL" : "LTR"}`,
        badgeEn: `${cleaned} · ${isRtl ? "RTL" : "LTR"}`
      };
    }

    const preset = PROMPT_LANGUAGES.find(l => l.id === langCode) || PROMPT_LANGUAGES[0];
    const isRtl = preset.dir === "rtl";
    return {
      code: preset.id,
      dir: preset.dir,
      nameEn: preset.nameEn,
      directionLabel: isRtl ? "Right-to-Left (RTL)" : "Left-to-Right (LTR)",
      directionFlow: isRtl ? "right to left (RTL)" : "left to right (LTR)",
      promptValue: (preset.values && preset.values[promptId]) || preset.nameEn,
      badgeHe: preset.badgeHe,
      badgeEn: preset.badgeEn
    };
  }

  const UI_STRINGS = {
    he: {
      pageTitle: "Tiferet's Prompts | מאגר פרומפטים לתמונות תדמית, מיתוג ומצגות AI",
      metaDescription: "מאגר פרומפטים חדשני ומקצועי לתמונות תדמית, מיתוג ולוגואים, מצגות WOW, תקשורת רפואית ואינפוגרפיקות.",
      skipLink: "דילוג לתוכן הראשי",
      brandLogoAlt: "לוגו Tiferet's Prompts",
      userName: "תפארת אליאב",
      langSwitcherLabel: "בחירת שפת האתר",
      welcomeBadge: "מאגר פרומפטים מקצועי",
      welcomeTitle: "פרומפטים מדויקים למיתוג, תדמית ו-AI",
      welcomeDesc: "בחרו כלי מבוקש כדי לפתוח את מחולל הפרומפט והמדריך המלא",
      backToPrompts: "חזור לרשימת הפרומפטים",
      customizePromptCard: "התאמת פרומפט",
      noPromptsFound: "לא נמצאו פרומפטים.",
      workspaceTitlePrefix: "התאמת משתני",
      varBadgeInfo: "שדות אלו יחליפו אוטומטית את הסוגריים המסולסלים בפרומפט",
      previewPanelTitle: "תצוגה מקדימה וקוד פרומפט",
      previewAriaLabel: "תצוגה מקדימה של הפרומפט",
      copyPromptBtn: "העתק פרומפט מותאם",
      openDrawerBtn: "קרא רקע ומדריך מלא",
      closeDrawerAria: "סגירת המדריך והרקע",
      drawerIntroLabel: "מבוא:",
      toastCopied: "הפרומפט הועתק ללוח בהצלחה!",
      footerHeading: "תישארו מעודכנים, בואו נשמור על קשר:",
      whatsappGroupText: 'הצטרפו לקבוצת "אחיות מבינה"',
      whatsappGroupAria: "הצטרפות לקבוצת אחיות מבינה בוואטסאפ (נפתח בחלון חדש)",
      a11yNavLabel: "קישורי נגישות",
      a11yStatementLink: "הצהרת נגישות",
      a11yMenuBtn: "תפריט נגישות",
      footerLogoTitle: "לוגו תפארת אליאב",
      socialWebsiteTitle: "אתר (נפתח בחלון חדש)",
      socialFacebookTitle: "פייסבוק (נפתח בחלון חדש)",
      socialInstagramTitle: "אינסטגרם (נפתח בחלון חדש)",
      socialLinkedinTitle: "לינקדאין (נפתח בחלון חדש)",
      socialTiktokTitle: "טיקטוק (נפתח בחלון חדש)",
      socialYoutubeTitle: "יוטיוב (נפתח בחלון חדש)",
      socialWhatsappTitle: "וואטסאפ עסקי (נפתח בחלון חדש)",
      staticPromptTitle: "פרומפט מוכן להעתקה",
      staticPromptDesc: "פרומפט זה הינו סטטי ומוכן לשימוש ישיר. אין צורך בהתאמת משתנים.",
      outputLangCustomOpt: "✍️ שפה אחרת (מותאם אישית)",
      outputLangCustomPlaceholder: "הקלד שפה מבוקשת (למשל: Italian, Japanese, Yiddish)...",
      outputLangDirLabel: "כיווניות השפה בפרומפט:",
      outputLangDirRtl: "מימין לשמאל (RTL)",
      outputLangDirLtr: "משמאל לימין (LTR)",
      outputLangDirectionHint: "כיווניות אוטומטית בפרומפט:",
      // GPT step image
      gptTopicLabel: "נושא כללי של ההדרכה",
      gptStepsCountLabel: "מספר השלבים בהדרכה",
      gptStepsSuffix: "שלבים",
      gptStepLabel: "תיאור שלב",
      gptStepPlaceholder: "הזן מה להציג בשלב",
      gptOutputLangLabel: "שפת ההדרכה וכיווניות השלבים",
      // Unique images
      uniqueModeLabel: "סוג יצירת התמונה (מקור)",
      uniqueModeImage: "📸 על בסיס תמונה שלכם (Refinement)",
      uniqueModeText: "✨ מאפס, מנושא (Concept)",
      uniqueAudienceLabel: "קהל יעד / סגנון מבוקש",
      uniqueAudClinical: "🩺 צוותים קליניים ורופאים",
      uniqueAudPatient: "💚 מטופלים ומשפחות",
      uniqueAudTech: "🚀 מיתוג וחדשנות HealthTech",
      uniqueAudGala: "✨ הזמנות, ברכות ואירועי שיא",
      uniqueArLabel: "גודל תמונה / יחס מכלול (Aspect Ratio)",
      uniqueAr169: "לרוחב / מסכים",
      uniqueAr11: "ריבוע / פוסטים",
      uniqueAr916: "לאורך / סטוריז",
      uniqueTopicLabel: "נושא קליני / תיאור התמונה המבוקשת",
      uniqueTopicPlaceholder: "הזן את שם המכשיר, המושג או התהליך הרפואי...",
      uniqueSelectedLabel: "פקודות סלאש שנבחרו לשילוב (לחצו על הפקודות למטה להוספה/הסרה)",
      uniqueSelectedEmpty: "טרם נבחרו פקודות. לחצו על כרטיסיות הפקודות למטה.",
      uniqueRemoveCmdTitle: "הסר פקודה",
      uniqueRemoveCmdAria: "הסרת הפקודה",
      uniqueBadgeImage: "על תמונה שלכם",
      uniqueBadgeText: "מאפס, מנושא",
      // Branding headshots
      bhHelperBanner: "מערכת הנדסת פרומפטים לתמונות תדמית: התאמה מגדרית, מפרט טקסטיל מוחשי ודירקטיבות תאורה ועדשות",
      bhGenderLabel: "1. הגדרת מגדר וסממני זהות / שיער (בסיס אנטומי וסממני דמות)",
      bhGenderWomanCovered: "🧕 אישה (כיסוי ראש צנוע)",
      bhGenderWomanStyled: "👩 אישה (שיער מעוצב פזור)",
      bhGenderMan: "👨 גבר (חליפה וסממנים גבריים)",
      bhScenarioLabel: "2. קונספט וסביבת הצילום (קומפוזיציה ותפאורה)",
      bhNameTextLabel: "שם הדמות / המותג המעוצב באותיות 3D מזהב וקריסטל",
      bhNameTextPlaceholder: "הקלד שם (באנגלית או עברית, למשל: Tiferet)...",
      bhEngravedLabel: "הכיתוב שייחרט באותיות זהב 18K על שולחן השיש",
      bhEngravedPlaceholder: "הקלד את הכיתוב שרוצים שיופיע חרוט בזהב...",
      bhDisplayItemsLabel: "סידור פריטים / מוצרים על שולחן השיש (פירות, ירקות או כל פריט מיתוגי)",
      bhDisplayItemsPlaceholder: 'למשל: סידור פירות ט"ו בשבט יוקרתיים, לפטופ יוקרתי, או מוצרי החברה...',
      bhCustomScenarioLabel: "תיאור סצנה ומיקום בהתאמה אישית",
      bhCustomScenarioPlaceholder: "תאר את הרקע, הסביבה והקומפוזיציה המבוקשת...",
      bhWardrobeLabel: "3. מפרט טקסטיל וגזרה מגדרית (Materials Specification)",
      bhCustomWardrobePlaceholder: "תאר את סוג האריג, הצבעים וגזרת הלבוש (למשל: Navy blue wool blazer, crisp white poplin shirt)...",
      bhLensLabel: "4. מפרט אופטי ועומק שדה (Focal Length & Lens Aesthetics)",
      bhLightingLabel: "5. ארכיטקטורת תאורה וכיווניות צללים (Directional Lighting Architecture)",
      bhRealismLabel: "6. דירקטיבת אותנטיות אנושית (עור טבעי מול מונחי באזז)",
      bhRealismAuthentic: "🌿 ריאליזם אותנטי (נקבוביות עור, פגמים טבעיים)",
      bhRealismPolished: "💎 סטודיו מלוטש והיי-אנד (8K Masterpiece Style)",
      bhActionLabel: "7. מצב פעולה (יצירה חדשה / עריכה נקודתית)",
      bhActionGenerate: "✨ יצירת תמונה חדשה מאפס",
      bhActionEdit: "🎯 הוראת עריכה נקודתית (שימור 100% קיים)",
      bhEditInstrLabel: "מה ברצונך לשנות בתמונה הקיימת? (make no other changes)",
      bhEditInstrPlaceholder: "למשל: change blazer color to emerald green או add warm gentle smile...",
      bhEditInstrHint: "מתודולוגיית עריכה נקודתית: שימור מלא של תווי הפנים, התאורה והקומפוזיציה, תוך יישום שינוי ממוקד ויחיד.",
      bhArLabel: "8. יחס גובה-רוחב (Aspect Ratio)",
      bhAr11: "ריבוע / פרופיל",
      bhAr45: "פורטרט / פיד",
      bhAr916: "לאורך / סטורי",
      bhAr169: "לרוחב / אתר",
      // Infographic mindmap
      mindmapLabelPre: "הוספת הפקודה",
      mindmapLabelPost: "לפרומפט",
      mindmapYes: "🧠 כן, הוסף",
      mindmapNo: "ללא הפקודה",
      // Presentation (source-faithful)
      presChoose: "בחר...",
      presDesignMatched: "סגנון העיצוב הותאם לקהל היעד",
      presDesignChange: "שינוי",
      presDesignClose: "סגירה",
      presDesignLabel: "סגנון עיצוב",
      presContextStructureLabel: "מבנה המצגת",
      presContextStructurePlaceholder: "הזן את מבנה השקפים הרצוי...",
      presMaxStylesError: "אפשר לבחור עד שני סגנונות",
      presMaxSettingsError: "אפשר לבחור עד שתי סביבות",
      presCustomPlaceholder: "הקלד ערך מותאם אישית...",
      presFillAllFields: "יש למלא את כל השדות",
      presLayoutDirLabel: "כיוון פריסה"
    },
    en: {
      pageTitle: "Tiferet's Prompts | AI Prompt Hub for Headshots, Branding & Presentations",
      metaDescription: "Professional AI prompt hub for executive headshots, branding & logos, WOW presentations, medical communications, and infographics.",
      skipLink: "Skip to main content",
      brandLogoAlt: "Tiferet's Prompts Logo",
      userName: "Tiferet Eliav",
      langSwitcherLabel: "Site Language",
      welcomeBadge: "Professional Prompt Hub",
      welcomeTitle: "Precision Prompts for Branding, Headshots & AI",
      welcomeDesc: "Select a tool below to open its interactive prompt builder and full guide",
      backToPrompts: "Back to Prompts List",
      customizePromptCard: "Customize Prompt",
      noPromptsFound: "No prompts found.",
      workspaceTitlePrefix: "Customize",
      varBadgeInfo: "These fields automatically replace the placeholders in the prompt",
      previewPanelTitle: "Live Preview & Prompt Code",
      previewAriaLabel: "Prompt live preview",
      copyPromptBtn: "Copy Customized Prompt",
      openDrawerBtn: "Read Full Background & Guide",
      closeDrawerAria: "Close guide and background",
      drawerIntroLabel: "Introduction:",
      toastCopied: "Prompt copied to clipboard!",
      footerHeading: "Stay updated, let's keep in touch:",
      whatsappGroupText: 'Join the "Achayot Mevina" WhatsApp Group',
      whatsappGroupAria: 'Join the Achayot Mevina WhatsApp group (opens in a new tab)',
      a11yNavLabel: "Accessibility links",
      a11yStatementLink: "Accessibility Statement",
      a11yMenuBtn: "Accessibility Menu",
      footerLogoTitle: "Tiferet Eliav Logo",
      socialWebsiteTitle: "Website (opens in a new tab)",
      socialFacebookTitle: "Facebook (opens in a new tab)",
      socialInstagramTitle: "Instagram (opens in a new tab)",
      socialLinkedinTitle: "LinkedIn (opens in a new tab)",
      socialTiktokTitle: "TikTok (opens in a new tab)",
      socialYoutubeTitle: "YouTube (opens in a new tab)",
      socialWhatsappTitle: "WhatsApp Business (opens in a new tab)",
      staticPromptTitle: "Ready-to-Copy Prompt",
      staticPromptDesc: "This prompt is static and ready for direct use. No variable customization needed.",
      outputLangCustomOpt: "✍️ Other language (Custom)",
      outputLangCustomPlaceholder: "Enter desired language (e.g., Italian, Japanese, Yiddish)...",
      outputLangDirLabel: "Prompt text direction:",
      outputLangDirRtl: "Right-to-Left (RTL)",
      outputLangDirLtr: "Left-to-Right (LTR)",
      outputLangDirectionHint: "Active prompt directionality:",
      // GPT step image
      gptTopicLabel: "General Training Topic",
      gptStepsCountLabel: "Number of Steps",
      gptStepsSuffix: "steps",
      gptStepLabel: "Step Description",
      gptStepPlaceholder: "Enter what to show in step",
      gptOutputLangLabel: "Output Language & Step Flow Direction",
      // Unique images
      uniqueModeLabel: "Image Generation Mode (Source)",
      uniqueModeImage: "📸 Based on Your Image (Refinement)",
      uniqueModeText: "✨ From Scratch, By Topic (Concept)",
      uniqueAudienceLabel: "Target Audience / Visual Style",
      uniqueAudClinical: "🩺 Clinical Staff & Physicians",
      uniqueAudPatient: "💚 Patients & Families",
      uniqueAudTech: "🚀 HealthTech Innovation & Branding",
      uniqueAudGala: "✨ Invitations, Greetings & Gala Events",
      uniqueArLabel: "Image Size / Aspect Ratio",
      uniqueAr169: "Landscape / Screens",
      uniqueAr11: "Square / Posts",
      uniqueAr916: "Vertical / Stories",
      uniqueTopicLabel: "Clinical Topic / Image Description",
      uniqueTopicPlaceholder: "Enter the medical device, concept, or process...",
      uniqueSelectedLabel: "Selected Slash Commands (click commands below to add/remove)",
      uniqueSelectedEmpty: "No commands selected yet. Click the command cards below.",
      uniqueRemoveCmdTitle: "Remove command",
      uniqueRemoveCmdAria: "Remove command",
      uniqueBadgeImage: "Image-Based",
      uniqueBadgeText: "From Scratch",
      // Branding headshots
      bhHelperBanner: "Executive Headshot Prompt Engine: gender tailoring, tactile fabric specs, lighting & camera lens directives",
      bhGenderLabel: "1. Gender & Hair / Head-Covering (Subject Identity)",
      bhGenderWomanCovered: "🧕 Woman (Modest Head Covering)",
      bhGenderWomanStyled: "👩 Woman (Styled Hair)",
      bhGenderMan: "👨 Man (Tailored Suit & Features)",
      bhScenarioLabel: "2. Concept & Photography Setting (Composition & Backdrop)",
      bhNameTextLabel: "Character / Brand Name in 3D Gold & Crystal Letters",
      bhNameTextPlaceholder: "Enter name (e.g., Tiferet)...",
      bhEngravedLabel: "Text Engraved in 18K Gold on the Marble Table",
      bhEngravedPlaceholder: "Enter the text to engrave in gold...",
      bhDisplayItemsLabel: "Items / Products Arranged on the Marble Table",
      bhDisplayItemsPlaceholder: "e.g., Premium seasonal fruit arrangement, sleek laptop, or brand products...",
      bhCustomScenarioLabel: "Custom Scene & Location Description",
      bhCustomScenarioPlaceholder: "Describe the desired background, environment, and composition...",
      bhWardrobeLabel: "3. Wardrobe & Fabric Specification (Materials, Not Vibes)",
      bhCustomWardrobePlaceholder: "Describe fabric weave, colors, and cut (e.g., Navy blue wool blazer, crisp white poplin shirt)...",
      bhLensLabel: "4. Optical Specs & Depth of Field (Focal Length & Lens Aesthetics)",
      bhLightingLabel: "5. Lighting Architecture & Shadow Direction",
      bhRealismLabel: "6. Human Authenticity Directive (Natural Skin vs. Buzzwords)",
      bhRealismAuthentic: "🌿 Authentic Realism (Visible pores, natural imperfections)",
      bhRealismPolished: "💎 Polished High-End Studio (8K Masterpiece Style)",
      bhActionLabel: "7. Action Mode (Generate New / Targeted Edit)",
      bhActionGenerate: "✨ Generate New Image from Scratch",
      bhActionEdit: "🎯 Targeted Edit Instruction (Preserve 100% Existing)",
      bhEditInstrLabel: "What would you like to change in the existing image? (make no other changes)",
      bhEditInstrPlaceholder: "e.g., change blazer color to emerald green or add warm gentle smile...",
      bhEditInstrHint: "Targeted edit methodology: preserves 100% of facial features, lighting, and composition while applying one focused change.",
      bhArLabel: "8. Aspect Ratio",
      bhAr11: "Square / Profile",
      bhAr45: "Portrait / Feed",
      bhAr916: "Vertical / Story",
      bhAr169: "Landscape / Web",
      // Infographic mindmap
      mindmapLabelPre: "Prepend",
      mindmapLabelPost: "command to prompt",
      mindmapYes: "🧠 Yes, add",
      mindmapNo: "Without command",
      // Presentation (source-faithful)
      presChoose: "Choose...",
      presDesignMatched: "Design style matched to target audience",
      presDesignChange: "Change",
      presDesignClose: "Close",
      presDesignLabel: "Design style",
      presContextStructureLabel: "Presentation structure",
      presContextStructurePlaceholder: "Enter the desired slide structure...",
      presMaxStylesError: "You can choose up to two styles",
      presMaxSettingsError: "You can choose up to two settings",
      presCustomPlaceholder: "Enter custom value...",
      presFillAllFields: "Please fill in all fields",
      presLayoutDirLabel: "Layout direction"
    }
  };

  // English translations for PROMPTS_DATA metadata, variables, defaults, and guides
  const PROMPTS_EN = {
    branding_headshots: {
      title: "Executive Headshots & Personal Branding",
      category: "Headshots, Portraits & Personal Branding",
      description: "Smart prompt builder for executive portraits, LinkedIn headshots, Zen-Tech 3D name letters, Carrara marble settings & more — with gender tailoring, tactile fabric specs, and optical camera language.",
      defaults: {
        ENGRAVED_TEXT: "Happy New Year!"
      },
      background: {
        title: "Methodological Guide: AI Prompt Engineering for Executive Headshots & Personal Branding",
        subtitle: "Advanced photography principles, lighting physics, lens specs, and texture optimization (2026 Standards)",
        introduction: "A professional executive headshot is the visual anchor of your digital identity. Generating an authoritative, natural-looking portrait in modern AI generators requires real photography terminology: focal length, directional lighting, tactile fabric specifications (Materials, Not Vibes), and authentic human skin texture rather than synthetic buzzwords.",
        sections: [
          {
            heading: "Principle 1: Materials Specification (Materials, Not Vibes)",
            content: "<p>Avoid vague subjective adjectives like <em>\"nice shirt\"</em> or <em>\"modern office\"</em>. Specify exact weaves, weights, and physical materials such as <code>crisp white poplin cotton</code>, <code>textured wool crepe</code>, <code>polished 18K gold</code>, and <code>pristine white Carrara marble</code>.</p>"
          },
          {
            heading: "Principle 2: Directional Lighting Architecture",
            content: "<p>Replace generic <code>good lighting</code> with directional optical cues: a <code>dedicated soft-box key light</code> with a <code>subtle golden rim light</code>, or <code>soft natural window light casting irregular leaf-like shadows</code> for unmistakable photographic realism.</p>"
          },
          {
            heading: "Principle 3: Human Authenticity Directive",
            content: "<p>Buzzwords like <code>8K</code> or <code>ultra-realistic</code> often trigger a waxy, plastic CGI look. Use authentic photographic cues instead: <code>realistic skin texture, visible pores, subtle natural imperfections, natural hair strands, optical depth of field</code>.</p>"
          },
          {
            heading: "Principle 4: Focal Length & Lens Aesthetics",
            content: "<ul><li><strong>85mm f/1.8:</strong> Classic flattering portrait compression with creamy blooming bokeh.</li><li><strong>100mm f/1.4:</strong> Tight LinkedIn headshot with razor-sharp focus on the eyes.</li><li><strong>50mm f/1.8:</strong> Natural documentary perspective close to human vision.</li><li><strong>35mm:</strong> Environmental portrait capturing the wider workspace context.</li></ul>"
          },
          {
            heading: "Principle 5: Targeted Iteration (Edit, Don't Regenerate)",
            content: "<p>When you already have a great portrait, use a targeted modification prompt instead of regenerating from scratch so the character identity, lighting, and composition stay 100% locked while changing only a single element.</p>"
          }
        ]
      }
    },
    ai_logo_strategy: {
      title: "Master Brand Strategy & Logo Blueprint",
      category: "Branding, Logos & Visual Identity",
      description: "Generate a comprehensive Master Brand Strategy prompt: identity analysis, color psychology, typography, and the single ideal logo concept with a production-ready AI image prompt.",
      variables: {
        BRAND_NAME: {
          label: "Brand / Business Name & Slogan",
          placeholder: "Enter brand name and slogan (e.g., NovaMed - Smart Diagnostics)..."
        },
        BUSINESS_FIELD: {
          label: "Industry & Core Business",
          placeholder: "Describe what the business does, its core product or service..."
        },
        BRAND_VALUES: {
          label: "Brand Values, Personality & Message",
          placeholder: "Trust, innovation, warmth, luxury, scientific precision..."
        },
        LOGO_STYLE: {
          label: "Logo Style & Design Aesthetics",
          placeholder: "Choose a preferred style..."
        },
        COLOR_PALETTE: {
          label: "Color Palette & Psychology",
          placeholder: "Choose a color palette..."
        },
        VISUAL_ELEMENTS: {
          label: "Visual Metaphor & Symbols",
          placeholder: "Choose a category or enter custom visual elements..."
        },
        OUTPUT_LANGUAGE: {
          label: "Output Language & Direction"
        }
      },
      defaults: {
        BUSINESS_FIELD: "An AI-powered platform for continuous medical vitals monitoring and personalized health prediction for patients and clinics",
        BRAND_VALUES: "Uncompromising clinical trust, breakthrough technological innovation, optimism, warmth, and effortless clarity",
        LOGO_STYLE: "Minimalist Geometric & Smart Negative Space: flat modern geometric mark with a clever negative-space metaphor combining a heartbeat wave with a shield of protection and growth",
        COLOR_PALETTE: "Clinical Deep Blue & Luminous Cyan: deep navy (#0B192C) conveying trust and authority, paired with luminous cyan (#00CBCB) representing digital innovation and vitality",
        VISUAL_ELEMENTS: "Health, Care & Medical: an elegant pulse wave integrated with a growth shield (zero generic clichés, no stethoscopes, no heavy shadows)"
      },
      background: {
        title: "Comprehensive Guide to Master Brand Strategy & Visual Identity",
        subtitle: "Everything to plan before, during, and before launching a timeless AI-assisted logo",
        introduction: "A winning logo is far more than a pretty illustration — it is the visual anchor of the entire brand. Combining strategic thinking, timeless vector principles (flat 2D simplicity, 16x16 favicon scalability, solid monochrome silhouette, and negative space), and disciplined AI prompt engineering produces a mark built to last decades.",
        sections: [
          {
            heading: "Stage 1: Define Brand DNA Before Prompting",
            content: "<p>Clarify your core business, values, personality, color psychology, and visual direction before generating. Great logos express the brand's enduring essence rather than fleeting trends.</p>"
          },
          {
            heading: "Stage 2: Core Vector Quality Gates",
            content: "<ul><li><strong>16x16 Favicon Test:</strong> Must remain instantly legible at tiny browser-tab size.</li><li><strong>Solid Monochrome Test:</strong> Must work in 100% solid black on white without relying on gradients.</li><li><strong>Anti-Cliché Filtering:</strong> Avoid generic lightbulbs, puzzle pieces, or clunky gears.</li><li><strong>Modular Architecture:</strong> Separate the icon mark from the wordmark for flexible use.</li></ul>"
          },
          {
            heading: "Stage 3: Production Formats & Vector Export",
            content: "<p>Always convert your final selected mark into scalable <strong>SVG</strong> vector files alongside transparent high-resolution <strong>PNG</strong> exports for digital and print use.</p>"
          }
        ]
      }
    },
    ai_logo_direct: {
      title: "Direct Logo Image Prompt Generator",
      category: "Branding, Logos & Visual Identity",
      description: "Focused, ready-to-paste image prompt for Midjourney, Ideogram, ChatGPT, and Flux — clean flat 2D vector logos without long strategy decks.",
      variables: {
        BRAND_NAME: {
          label: "Brand / Business Name & Slogan",
          placeholder: "Enter brand name and slogan (e.g., NovaMed - Smart Diagnostics)..."
        },
        BUSINESS_FIELD: {
          label: "Industry & Core Business",
          placeholder: "Describe what the business does, its core product or service..."
        },
        BRAND_VALUES: {
          label: "Brand Values, Personality & Message",
          placeholder: "Trust, innovation, warmth, luxury, scientific precision..."
        },
        LOGO_STYLE: {
          label: "Logo Style & Design Aesthetics",
          placeholder: "Choose a preferred style..."
        },
        COLOR_PALETTE: {
          label: "Color Palette & Psychology",
          placeholder: "Choose a color palette..."
        },
        VISUAL_ELEMENTS: {
          label: "Visual Metaphor & Symbols",
          placeholder: "Choose a category or enter custom visual elements..."
        }
      },
      defaults: {
        BUSINESS_FIELD: "An AI-powered platform for continuous medical vitals monitoring and personalized health prediction for patients and clinics",
        BRAND_VALUES: "Uncompromising clinical trust, breakthrough technological innovation, optimism, warmth, and effortless clarity",
        LOGO_STYLE: "Minimalist Geometric & Smart Negative Space: flat modern geometric mark with a clever negative-space metaphor combining a heartbeat wave with a shield of protection and growth",
        COLOR_PALETTE: "Clinical Deep Blue & Luminous Cyan: deep navy (#0B192C) conveying trust and authority, paired with luminous cyan (#00CBCB) representing digital innovation and vitality",
        VISUAL_ELEMENTS: "Health, Care & Medical: an elegant pulse wave integrated with a growth shield (zero generic clichés, no stethoscopes, no heavy shadows)"
      },
      background: {
        title: "Quick Guide: Direct AI Logo Prompt Engineering",
        subtitle: "How to generate crisp, flat, vector-ready logos without cluttered illustrations",
        introduction: "When prompting image models directly (Midjourney, Ideogram, DALL-E, Recraft, Flux), strict flat-vector directives and negative parameters prevent photorealistic clutter, drop shadows, and busy mockups.",
        sections: [
          {
            heading: "Part 1: Critical Flat-Vector Directives",
            content: "<ul><li><code>flat 2D vector graphic logo mark</code> ensures a graphic emblem instead of a photo.</li><li><code>isolated on pure white background</code> makes background removal and vector tracing effortless.</li><li><code>--no 3d render, shadows, complex gradients, mockups</code> blocks non-logo artifacts.</li></ul>"
          },
          {
            heading: "Part 2: From AI Raster to Production SVG",
            content: "<p>Download the highest-resolution output, trace it to vector using Vectorizer.ai, Adobe Illustrator, or Figma, and save master <strong>SVG</strong> and transparent <strong>PNG</strong> files.</p>"
          }
        ]
      }
    },
    presentation: {
      title: "Source-Faithful Presentation Prompt",
      category: "Presentations, Training & Visual Comms",
      description: "Prompt for a professional presentation faithful to your uploaded source: teaching a procedure, clinical topic, project presentation, work plan, patient education, or service promotion.",
      variables: {
        SOURCE_NAME: {
          label: "Uploaded source name",
          placeholder: "e.g., Department fall prevention procedure"
        },
        PRESENTATION_TOPIC: {
          label: "Presentation topic (what exactly from the source)",
          placeholder: "e.g., Standard Precautions, the six elements"
        },
        PRESENTATION_CONTEXT: {
          label: "Presentation context",
          placeholder: "Choose..."
        },
        TARGET_AUDIENCE: {
          label: "Target audience",
          placeholder: "Choose..."
        },
        AUDIENCE_GOAL: {
          label: "What the audience should know or do after the presentation",
          placeholder: "e.g., perform hand hygiene at all indications"
        },
        SLIDE_COUNT: {
          label: "Number of slides",
          placeholder: "e.g., 8"
        },
        DEPTH_LEVEL: {
          label: "Depth level",
          placeholder: "Choose..."
        },
        ILLUSTRATION_STYLE: {
          label: "Illustration and image style",
          placeholder: "Choose..."
        },
        PEOPLE_IN_IMAGES: {
          label: "People in images",
          placeholder: "Choose..."
        },
        CARE_SETTING: {
          label: "Care setting shown in images",
          placeholder: ""
        },
        COLOR_PALETTE: {
          label: "Color palette",
          placeholder: "Choose..."
        },
        OUTPUT_LANGUAGE: {
          label: "Presentation language",
          placeholder: "e.g., English / Hebrew, Right-to-Left"
        }
      },
      defaults: {
        SOURCE_NAME: "",
        PRESENTATION_TOPIC: "",
        PRESENTATION_CONTEXT: "",
        TARGET_AUDIENCE: "",
        AUDIENCE_GOAL: "",
        SLIDE_COUNT: "",
        DEPTH_LEVEL: "",
        ILLUSTRATION_STYLE: "",
        PEOPLE_IN_IMAGES: "",
        CARE_SETTING: "",
        COLOR_PALETTE: "",
        OUTPUT_LANGUAGE: ""
      },
      background: {
        title: "Guide to High-Impact & Medical Presentation Architecture",
        subtitle: "Combining Cognitive Load Theory (CLT) with modern 2026 visual storytelling",
        introduction: "Great presentations eliminate data dumping and boring bullet lists. By pairing Cognitive Load Theory (one insight per slide, integrated annotations, zero redundancy) with modular Bento Grid layouts and bold visual hierarchy, every slide becomes clear, memorable, and engaging.",
        sections: [
          {
            heading: "Part A: Cognitive Load Theory (CLT) in Visual Slides",
            content: "<ul><li><strong>One Insight Per Slide:</strong> Anchor each slide on a single clear takeaway.</li><li><strong>Avoid Split Attention:</strong> Embed labels and metrics directly onto diagrams rather than distant legends.</li><li><strong>Eliminate Redundancy:</strong> Replace dense paragraphs with clean visual cards, timelines, and key metrics.</li></ul>"
          },
          {
            heading: "Part B: Matching Style to Audience",
            content: "<p>Choose High-Impact 3D Dark Obsidian for launches and keynotes, Luxury Executive for investors, Structured Scientific for clinicians, or Warm Organic for patient education.</p>"
          }
        ]
      }
    },
    video_script: {
      title: "Overview Explainer Video Prompt",
      category: "Explainer & Training Videos",
      description: "Ready-to-use visual explainer video prompt featuring a modern Bento Grid layout and digital health innovation aesthetics.",
      background: {
        title: "Therapeutic Media Architecture",
        subtitle: "Visual design & video prompt engineering for medical explainer videos (Sora 2 & Runway Gen-3)",
        introduction: "Blending high-end marketing motion design with clinical clarity and empathy allows patient onboarding videos to calm anxiety while clearly explaining devices and care journeys.",
        sections: [
          {
            heading: "Part A: Narrative Structure & Plain Language",
            content: "<p>Follow a 5-step arc: Patient Problem → Care Gap → Visual Solution & Mechanism → Simplified Proof → Clear Next Step, using warm active voice and plain language.</p>"
          },
          {
            heading: "Part B: Video Prompt Parameters",
            content: "<p>Explicitly define Subject, Camera Dynamics (slow orbit / smooth horizontal pan), Lighting & Atmosphere, Restorative Color Palette (with Transformative Teal accents), and calm Subject Tempo.</p>"
          }
        ]
      }
    },
    infographic: {
      title: "Medical Infographic Prompt",
      category: "Data Visualization & Health Literacy",
      description: "Create high-impact vertical educational infographics that simplify clinical protocols and statistics with warmth, clarity, and proper language direction.",
      variables: {
        CLINICAL_TOPIC: {
          label: "Clinical Topic for Patient Education",
          placeholder: "Enter the infographic topic..."
        },
        TARGET_AUDIENCE: {
          label: "Target Audience",
          placeholder: "Enter the target audience (e.g., patients, families)..."
        },
        OUTPUT_LANGUAGE: {
          label: "Output Language & Direction"
        },
        COLOR_PALETTE: {
          label: "Infographic Color Palette",
          placeholder: "Choose a color palette or enter custom colors..."
        }
      },
      defaults: {
        CLINICAL_TOPIC: "Insulin Therapy for Diabetes Management",
        TARGET_AUDIENCE: "Patients with Diabetes and Their Families",
        COLOR_PALETTE: "Clinical Blue & Calm Teal — deep clinical blue, medical teal, and calming sky accents with high contrast on clean white panels."
      },
      background: {
        title: "Medical Infographic Design Guide",
        subtitle: "Visual accessibility for clinical protocols and patient education",
        introduction: "Patient-facing infographics sit at the most sensitive intersection of medical communications. Reducing extraneous cognitive load, using friendly line illustrations with clear human facial features, and keeping reading levels accessible dramatically improves patient understanding and adherence.",
        sections: [
          {
            heading: "Part A: Cognitive Optimization for Patients",
            content: "<ul><li><strong>Streamlined Line Graphics:</strong> Calm vector illustrations instead of stressful close-up clinical photos.</li><li><strong>Adjacent Annotations:</strong> Place step numbers and labels directly next to visual elements.</li><li><strong>Generous White Space:</strong> Prevent visual overwhelm with modular rounded Bento cards.</li></ul>"
          },
          {
            heading: "Part B: 3-Part Patient Journey Flow",
            content: "<p>1) Reassuring introduction answering 'Is this for me?' → 2) Numbered chronological action steps → 3) Clear Call to Action, gentle warm-orange Red Flags box, and medical disclaimer.</p>"
          }
        ]
      }
    },
    gpt_step_image: {
      title: "Step-by-Step Training Image Prompt (GPT)",
      category: "Image Generators & Visualization",
      description: "Build structured GPT image prompts for clinical step-by-step training visuals with automatic RTL/LTR panel flow direction.",
      variables: {
        TOPIC: {
          label: "General Training Topic",
          placeholder: "e.g., Self-administering insulin injection..."
        },
        STEPS_COUNT: {
          label: "Number of Steps"
        },
        OUTPUT_LANGUAGE: {
          label: "Output Language & Step Flow Direction"
        }
      },
      defaults: {
        TOPIC: "Step-by-step guide for self-administering insulin for diabetes patients"
      },
      background: {
        title: "Clinical Step-by-Step Training Visuals Guide",
        subtitle: "Soft 3D Claymation aesthetics & directional panel flow (RTL / LTR)",
        introduction: "Step-by-step medical training illustrations use soft 3D claymation characters to reduce anxiety and keep procedures clear and universal across audiences.",
        sections: [
          {
            heading: "Part A: Soft 3D Claymation Aesthetics",
            content: "<p>Smooth, friendly 3D renders present clinical actions accurately without inducing fear or discomfort.</p>"
          },
          {
            heading: "Part B: Language-Matched Panel Direction (RTL vs. LTR)",
            content: "<p>Visual scanning follows the reader's language direction: Right-to-Left (RTL) for Hebrew/Arabic and Left-to-Right (LTR) for English and other LTR languages. Explicitly instructing the AI prevents reversed step sequences.</p>"
          }
        ]
      }
    },
    unique_images: {
      title: "Unique Images & Slash Commands",
      category: "Unique Visuals",
      description: "Combine multiple slash commands (such as /explodedview, /blueprint, /cutaway) to craft unique, high-precision medical and creative visuals.",
      background: {
        title: "Guide to Combining Slash Commands for Unique Visuals",
        subtitle: "Precision control over AI image generators by combining visual directives",
        introduction: "Combining 2–3 complementary slash commands unlocks visual compositions no single command can produce alone — such as /explodedview + /blueprint for an engineering breakdown, or /cutaway + /isometric for a 3D cross-section.",
        sections: [
          {
            heading: "Power Combinations",
            content: "<ul><li><strong>/explodedview + /blueprint:</strong> Floating disassembled components in technical white-on-blue schematic style.</li><li><strong>/cutaway + /isometric:</strong> 3/4 isometric perspective revealing internal mechanisms.</li><li><strong>/invitation + /goldfoil + /mockup:</strong> Luxury printed cotton-paper invitation photographed in studio lighting.</li><li><strong>/microscopic + /heatmap:</strong> Close-up cellular view highlighting concentration gradients.</li></ul>"
          },
          {
            heading: "Tailoring to Your Audience",
            content: "<p>Select Clinical Staff for anatomical precision, Patients & Families for reassuring line art, HealthTech for modern 2026 bento dashboards, or Gala & Greetings for luxury stationery and invitations.</p>"
          }
        ]
      }
    }
  };

  // English translations for branding_headshots selects
  const BH_SCENARIOS_EN = {
    "3d_letters": "🔤 Giant 3D Letters in 18K Gold & Crystal (Zen-Tech Studio)",
    marble_table: "🏛️ White Carrara Marble Table, Display Items & Engraved Gold Text",
    open_executive_office: "🏢 Bright Open Executive Office — No Desk Barrier",
    linkedin_headshot: "💼 Authoritative LinkedIn Headshot (Slight Low-Angle)",
    social_avatar: "📱 Bright Clean Studio Social Media Avatar",
    executive_lounge: "☕ Luxury Executive Lounge with Acoustic Wood Wall",
    custom: "✍️ Custom Free-Text Scenario"
  };

  const BH_WARDROBE_EN = {
    man: [
      { val: "tailored_business", text: "👔 Classic Tailored Business (Dark wool suit, crisp white poplin shirt)" },
      { val: "tailored_contrast", text: "🕶️ High-Contrast Luxury (White shirt under jet-black blazer & graphite trousers)" },
      { val: "smart_casual", text: "👕 Linen Smart-Casual (Natural linen shirt, light blazer & chinos)" },
      { val: "healthtech_clinical", text: "🩺 Medical / HealthTech (Crisp white doctor's coat or premium navy scrubs)" },
      { val: "luxury_gala", text: "✨ Luxury Evening & Gala (Black tuxedo with satin lapels & bow tie)" },
      { val: "custom", text: "✍️ Custom Wardrobe (Free text)" }
    ],
    woman_styled: [
      { val: "tailored_feminine_cinched", text: "👑 Contoured Feminine Suit (Cinched waist & flattering silhouette)" },
      { val: "tailored_contrast", text: "🕶️ High-Contrast Feminine (Fluid silk top & tailored ivory blazer)" },
      { val: "chanel_tweed", text: "✨ Parisian Chanel-Style Tweed Jacket with Pearl Buttons" },
      { val: "silk_feminine_suit", text: "🌸 Feminine Trouser Suit with Fluid Silk Blouse" },
      { val: "smart_casual", text: "👕 Feminine Smart-Casual (Silk top & soft stone linen blazer)" },
      { val: "healthtech_clinical", text: "🩺 Medical / HealthTech Feminine Fit (Contoured lab coat or tailored scrubs)" },
      { val: "luxury_gala", text: "💎 Luxury Evening & Gala (Sculpted evening gown with rich textures)" },
      { val: "custom", text: "✍️ Custom Wardrobe (Free text)" }
    ],
    woman_covered: [
      { val: "tailored_contrast", text: "🕶️ High-Contrast Modest Feminine (Flowing black dress & contoured ivory blazer)" },
      { val: "tailored_feminine_cinched", text: "👑 Modest Contoured Feminine Suit (Princess seams & cinched waist)" },
      { val: "chanel_tweed", text: "✨ Parisian Collarless Tweed Jacket with Pearl Buttons over Black Dress" },
      { val: "smart_casual", text: "👕 Modest Smart-Casual (Long linen dress, stone blazer & matching head covering)" },
      { val: "healthtech_clinical", text: "🩺 Medical / HealthTech Feminine Fit (Tailored clinical coat over modest attire)" },
      { val: "luxury_gala", text: "💎 Modest Luxury Gala (Rich woven evening dress & refined ivory blazer)" },
      { val: "custom", text: "✍️ Custom Wardrobe (Free text)" }
    ]
  };

  const BH_LENSES_EN = {
    "85mm": "📷 85mm f/1.8 – Ideal flattering portrait with soft creamy bokeh",
    "100mm": "🔍 100mm f/1.4 – Tight LinkedIn close-up with sharp eye focus",
    "50mm": "🌿 50mm f/1.8 – Clean, natural documentary look without distortion",
    "35mm": "📱 35mm – Authentic environmental framing capturing the workspace",
    camera_roll: "📸 Authentic Candid Documentary (Handheld / Camera Roll Aesthetic)"
  };

  const BH_LIGHTING_EN = {
    softbox_rim: "💡 Dedicated Studio Soft-Box & Subtle Golden Rim Light",
    window_leaf: "🪟 Soft Natural Side Window Light with Leaf-Like Shadows",
    sun_drenched: "☀️ Bright Sun-Drenched Natural Daylight & Golden Rays",
    high_key_shadowless: "⚡ Radiant Shadowless High-Key Studio Lighting"
  };

  // English translations for Unique Slash Commands Catalog
  const UNIQUE_CATALOG_EN = [
    {
      category: "Dissect & Reveal Inside – What the Shell Hides",
      commands: {
        "/xray": "See internal structures through the outer shell, layer by layer",
        "/explodedview": "All components floating apart in clean spaced alignment",
        "/cutaway": "Part of the outer casing removed to expose what lies beneath",
        "/crosssection": "Clean straight slice through the object like a precision cut",
        "/anatomy": "Every part separated and individually labeled",
        "/inside": "Direct look into the inner mechanism driving the object",
        "/layers": "Layers fanned out clearly from bottom to top"
      }
    },
    {
      category: "Explain Processes & Connections – How Things Work",
      commands: {
        "/diagram": "Concept illustrated with clear arrows and labels",
        "/flowchart": "Step-by-step logic including decision points",
        "/mindmap": "Central topic branching outward into related ideas",
        "/process": "All stages clearly mapped from start to finish",
        "/cycle": "Repeating circular process shown as a continuous loop",
        "/journey": "The path from the perspective of the person experiencing it",
        "/timeline": "Events organized in crisp chronological order",
        "/roadmap": "Key milestones along the route toward a goal",
        "/ecosystem": "All players in a domain and how they connect",
        "/network": "Interconnected nodes and linking pathways"
      }
    },
    {
      category: "Compare & Show Change – Side by Side, Then vs. Now",
      commands: {
        "/comparison": "Side-by-side comparison across identical criteria",
        "/versus": "Two sides presented in a crisp visual showdown",
        "/beforeafter": "The exact same subject in two contrasting states",
        "/thenvsnow": "Past versus present inside a single frame",
        "/evolution": "Progression over time, stage by stage",
        "/scale": "Size comparison placed side by side",
        "/future": "How it will look and function years from now",
        "/heatmap": "Intensity or concentration visualized through color"
      }
    },
    {
      category: "Perspective & Technical Drawing – Angle & Style",
      commands: {
        "/isometric": "3D at a clean 3/4 angle without perspective distortion",
        "/birdseye": "Full top-down overhead view like a drone shot",
        "/360view": "The same object from multiple angles in one frame",
        "/microscopic": "Microscopic close-up revealing tiny cellular details",
        "/macroscopic": "Zoomed out to reveal the entire system at once",
        "/map": "Geographic or conceptual territory map",
        "/blueprint": "Crisp white technical lines on blueprint blue with dimensions",
        "/schematic": "Minimal symbolic technical drawing without decoration"
      }
    },
    {
      category: "Product, Screen & Story – Bringing Ideas to Life",
      commands: {
        "/wireframe": "Website or app layout skeleton without visual styling",
        "/mockup": "The product staged as if it already exists in real life",
        "/prototype": "Early functional concept version of a product",
        "/architecture": "System architecture and its core building blocks",
        "/dashboard": "Data screen with KPIs, metrics, and clean charts",
        "/storyboard": "Scene-by-scene visual sequence before filming",
        "/comic": "Visual explanation in panels with speech bubbles",
        "/visualize": "Turning an abstract idea into a concrete image"
      }
    },
    {
      category: "Invitations, Greetings & Stationery – Paper & Typography",
      commands: {
        "/invitation": "Luxury invitation layout with clean margins and breathing room",
        "/formal": "Formal dignified invitation for conferences and team events",
        "/conference": "Conference or seminar invitation with agenda and speakers",
        "/agenda": "Structured schedule with times and session topics",
        "/badge": "Name badge, guest pass, or conference attendee tag",
        "/certificate": "Certificate of appreciation, participation, or completion",
        "/card": "Classic folded greeting card or designed postcard",
        "/goldfoil": "Shimmering gold or silver foil stamping on letters and borders",
        "/emboss": "Blind debossed or embossed paper impression without ink",
        "/calligraphy": "Artistic calligraphy lettering with dip pen or gold brush",
        "/mockup": "Physical card/invitation photographed in studio on linen/cotton paper",
        "/flatlay": "Overhead knolling photo with envelope, wax seal, and florals",
        "/watercolor": "Soft watercolor illustrations (leaves, delicate florals, calm motifs)",
        "/stationery": "Complete branded stationery suite (card, envelope, seal, silk ribbon)",
        "/botanical": "Delicate botanical leaves and olive-branch border accents"
      }
    }
  ];

  // English preset dropdown options
  const PRESETS_EN = {
    logo: {
      LOGO_STYLE: [
        { name: "Choose a logo design style...", value: "" },
        { name: "✨ Flat Minimal Geometric (Clean, precise & iconic)", value: "Minimalist Geometric & Smart Negative Space: flat modern geometric mark with a clever negative-space metaphor combining a heartbeat wave with a shield of protection and growth" },
        { name: "💡 Smart Negative Space & Dual Metaphor", value: "Smart Negative Space & Clever Dual Metaphor: sophisticated blend of two meanings inside a crisp unforgettable silhouette" },
        { name: "👑 Luxury Monogram Lettermark", value: "Luxury Monogram Lettermark: artistic interlacing of brand initials with refined premium lines" },
        { name: "✒️ Continuous Single-Line Art", value: "Continuous Single-Line Art: a single unbroken vector line forming a fluid, organic, harmonious shape" },
        { name: "🛡️ Modern Tech Emblem & Badge", value: "Modern Tech Emblem & Badge: balanced enclosed geometric emblem with authoritative 2026 digital presence" },
        { name: "🔤 Clean Modern Wordmark", value: "Clean Modern Wordmark: custom geometric typography with distinctive letter cuts and full focus on the brand name" },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      COLOR_PALETTE: [
        { name: "Choose a color palette...", value: "" },
        { name: "🩺 Clinical Deep Blue & Luminous Cyan (Trust & Digital Innovation)", value: "Clinical Deep Blue & Luminous Cyan: deep navy (#0B192C) conveying trust and authority, paired with luminous cyan (#00CBCB) representing digital innovation and vitality" },
        { name: "✨ Luxury Charcoal & Brushed Gold (Prestige & Elegance)", value: "Luxury Charcoal & Brushed Gold: deep charcoal (#121212), brushed metallic gold (#D4AF37), and light champagne highlights" },
        { name: "🌿 Sage Green & Warm Earth (Nature, Health & Harmony)", value: "Sage Green & Warm Earth: calming sage green (#6B8E7B), warm terracotta (#C87D55), and light linen (#FAF9F6)" },
        { name: "⚡ Deep Violet & Neon Cyan (Futuristic AI & High-Tech)", value: "Deep Violet & Neon Cyan: midnight violet (#140C24), glowing neon cyan (#22D3EE), and ultraviolet (#A855F7)" },
        { name: "🖤 Timeless Monochrome (Pure Black & White)", value: "Timeless Monochrome: absolute solid black (#000000) on crisp pure white (#FFFFFF) for maximum contrast and iconic silhouette" },
        { name: "🔥 Sunset Orange & Deep Indigo (Creativity & Bold Energy)", value: "Sunset Orange & Deep Indigo: energetic warm orange (#F97316), authoritative deep indigo (#1E1B4B), and bright white" },
        { name: "🚨 Navy Blue & Bold Accent Red (Sharp Authority)", value: "Navy Blue & Bold Accent Red: authoritative dark navy (#0F172A), crisp white, and bold red (#EF4444) for sharp emphasis" },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      VISUAL_ELEMENTS: [
        { name: "Choose a symbol / metaphor category...", value: "" },
        { name: "🩺 Health, Care & Medical (No clichés)", value: "Health, Care & Medical: an elegant pulse wave, growth shield, modern cell/molecule structure, or minimalist heart silhouette (zero generic clichés, no stethoscopes, no heavy shadows)" },
        { name: "🚀 Tech, Data & Digital Innovation", value: "Tech, Data & Digital Innovation: connected nodes, digital flow line, geometric infinity symbol, or modern pixel cube with clean minimalist lines" },
        { name: "🌿 Nature, Growth & Organic Harmony", value: "Nature, Growth & Organic Harmony: delicate leaf/sprout, flowing water wave, minimal sun, or soft organic geometry" },
        { name: "💎 Luxury, Prestige & Fine Craft", value: "Luxury & Fine Craft: geometric crystal, flat diamond facet, refined minimalist crown, or sleek architectural motif" },
        { name: "📐 Abstract & Pure Geometry", value: "Abstract & Pure Geometry: interlocking circles, precise angular cuts, balanced triangles, and pure optical harmony" },
        { name: "🔤 Monogram / Letters Only", value: "Monogram / Letters Only: typographic interlacing of brand initials in refined lines with no accompanying icon" },
        { name: "💼 Business, Finance & Strategic Growth", value: "Business, Finance & Strategic Growth: minimalist growth pillar, stability anchor, modern shield, or subtle negative-space arrow" },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      BUSINESS_FIELD: [
        { name: "Choose an example industry or type below...", value: "" },
        { name: "🩺 Digital Health & AI Diagnostics Startup", value: "An AI-powered platform for continuous medical vitals monitoring and personalized health prediction for patients and clinics" },
        { name: "🏥 Medical Center or Private Specialty Clinic", value: "A multidisciplinary specialty clinic delivering personalized medicine, advanced clinical care, and a calm reassuring patient experience" },
        { name: "🚀 SaaS Software & Cloud Technology", value: "A software company providing cloud-based automation and intelligent data management solutions for global organizations" },
        { name: "✨ Luxury Boutique, Design & Hospitality", value: "A luxury boutique brand offering exclusive design, fashion, and hospitality experiences with uncompromising craftsmanship" },
        { name: "🌿 Wellness, Nutrition & Healthy Living", value: "A science-backed natural wellness brand offering supplements, workshops, and holistic lifestyle programs" },
        { name: "💼 Business Consulting, Finance & FinTech", value: "A strategic advisory and FinTech firm offering modern investment management for founders and growth companies" },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      BRAND_VALUES: [
        { name: "Choose a values combination or type below...", value: "" },
        { name: "🛡️ Clinical Trust, Innovation & Peace of Mind", value: "Uncompromising clinical trust, breakthrough technological innovation, optimism, warmth, and effortless clarity" },
        { name: "👑 Understated Luxury, Precision & Excellence", value: "Understated luxury, refined elegance, exclusivity, uncompromising precision, and top-tier excellence" },
        { name: "💡 Simplicity, Accessibility & Transparency", value: "Intuitive simplicity, full transparency, warm human touch, accessibility, and effortless user experience" },
        { name: "⚡ Boldness, Creativity & Disruptive Energy", value: "Entrepreneurial boldness, out-of-the-box thinking, vibrant energy, and transformative innovation" },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ]
    },
    general: {
      TARGET_AUDIENCE: [
        { name: "Choose target audience...", value: "" },
        { name: "📢 General Public & Broad Community", value: "General Public & Broad Community: Accessible, highly engaging language, relatable analogies, clear visual hierarchy, clear educational structure, and empowering call-to-action." },
        { name: "🎓 Employees, Trainees & Workshop Participants", value: "Trainees, Employees & Workshop Participants: Practical instructional focus, actionable takeaways, step-by-step guidance, clear operational structure, and skill-building emphasis." },
        { name: "🩺 Clinical Staff & Physicians (Doctors, Specialists, Nurses)", value: "Healthcare & Clinical Staff (Physicians, Specialists, Nurses): Focus on anatomical accuracy, evidence-based data tables, clinical trial metrics, structured protocol workflows, and authoritative professional tone." },
        { name: "💚 Patients & Families", value: "Patients & Families: Focus on anxiety reduction, plain language formatting, warm empathetic tone, clear step-by-step visual guidance, and relatable friendly visual metaphors." },
        { name: "🚀 Executives, Investors & Board Members", value: "Executives & Investors: Focus on market ROI, strategic value proposition, scalable product architecture, high-impact key metrics, and strategic launch roadmap." },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      DEPTH_LEVEL: [
        { name: "Choose depth level...", value: "" },
        { name: "⚡ High-Level Executive Highlights (Concise, for live presenting)", value: "High-Level Executive Highlights: Concise, punchy, low-text presentation format designed for live presentation. Limit text to max 15-20 words per card/slide component. Feature giant key metrics (e.g. 85%, 3.5X, $10M+), bold single-sentence takeaways, and powerful visual anchors that the speaker can elaborate on orally." },
        { name: "📘 Comprehensive Deep Dive (Detailed, for self-paced reading)", value: "Comprehensive Deep Dive: Rich, fully fleshed-out self-contained instructional content designed for asynchronous reading and self-paced study. Provide thorough explanatory text, structured sub-points, detailed real-world examples, comprehensive context, and complete educational takeaways on every slide." },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      DESIGN_STYLE: [
        { name: "Choose visual design style...", value: "" },
        { name: "🔥 High-Impact Cinematic WOW & 3D Visual Drama", value: "High-Impact Cinematic WOW & 3D Visual Drama: STRICTLY NO PLAIN WHITE SLIDES! Master dark atmospheric backdrops (Dark Obsidian #090d16 / Deep Charcoal) with luminous gradient meshes and subtle depth texturing. Feature photorealistic 3D floating visual elements (isometric icons, floating glass spheres, glowing symbols) embedded into slide backgrounds. Use glassmorphism bento containers, high-contrast visual focal points, bold headline typography (50pt+), and dynamic asymmetrical layouts designed to deliver a jaw-dropping, unforgettable 10x presentation experience." },
        { name: "👑 Luxury Executive & Editorial Masterclass", value: "Luxury Executive & Editorial Masterclass: Ultra-premium publication aesthetic. Rich dark monochromatic or deep slate surfaces accented with metallic foil highlights (brushed gold/bronze/champagne). Elegant serif and clean geometric typography, generous negative space, subtle surface shadows, and magazine-worthy layout composition." },
        { name: "🚀 Futuristic Bento Grid & Modern Tech", value: "Futuristic Bento Grid & Digital Tech: 2026 Bento Grid architecture with sleek rounded containers (border-radius 16px), subtle glass reflection panels, glowing digital indicators, crisp sans-serif typography, UI dashboard visualizers, and streamlined modern tech aesthetic." },
        { name: "🔬 Structured Academic & Scientific Rigor", value: "Structured Academic & Scientific Rigor: High-precision publication aesthetic. Rigid structured grid layout, crisp data callout cards, step-by-step flowchart diagrams, integrated diagram callouts, evidence comparison tables, and WCAG AAA accessibility." },
        { name: "💚 Warm Empathetic & Organic Care", value: "Warm Empathetic & Organic: Reassuring low-stress visual atmosphere. Soft organic rounded containers, generous negative space, warm comforting illustration style with friendly human features, plain-language formatting, and peaceful visual flow." },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ],
      COLOR_PALETTE: [
        { name: "Choose a color palette...", value: "" },
        { name: "🧬 Tiferet Eliav Brand Signature (Azure & Royal Violet)", value: "Tiferet Eliav Brand Signature: Clean medical-tech backdrop (#f8fafc), vibrant electric azure (#299ae8), royal deep violet (#683993), and crisp high-contrast typography." },
        { name: "🔥 Vivid High-Contrast Neon", value: "Vivid High-Contrast Neon: Deep obsidian backdrop (#090d16), vibrant neon cyan (#22d3ee), electric purple (#a855f7), and high-contrast glowing accents." },
        { name: "🩺 Clinical Deep Blue & Medical Teal", value: "Clinical Deep Blue & Medical Teal: Deep navy backdrop (#0a192f), medical teal (#00cbcb), crisp slate secondary accents, and high-contrast text." },
        { name: "✨ Luxury Gold & Midnight Navy", value: "Luxury Gold & Midnight Navy: Deep midnight navy backdrop (#080e1e), brushed metallic gold accents (#d4af37), champagne highlight text, and subtle warm glass surfaces." },
        { name: "🌿 Sage Green & Warm Earth", value: "Sage Green & Warm Earth: Soft natural linen backdrop (#f7f5f0), sage green (#7a9a85), warm terracotta accents (#c87d55), and soothing organic hues." },
        { name: "⚡ Deep Violet & Luminous Turquoise", value: "Deep Violet & Luminous Turquoise: Rich dark violet backdrop (#140c24), luminous turquoise (#00f2fe), soft lavender panels, and high-energy highlights." },
        { name: "🚨 Navy Blue & Clinical Alert Red", value: "Navy Blue & Clinical Alert Red: Authoritative dark navy background (#0f172a), crisp white structural grids, and high-visibility clinical red accents for urgent metrics." },
        { name: "🖤 Dark Charcoal Monochromatic & Platinum", value: "Dark Charcoal Monochromatic & Platinum: Deep charcoal gray backdrop (#121212), platinum white panels, subtle silver borders, and high-contrast slate text." },
        { name: "✍️ Custom (enter free text below)", value: "custom" }
      ]
    },
    presentation: {
      PRESENTATION_CONTEXT: [
        { name: "Choose...", value: "" },
        { name: "Teaching a procedure or guideline to staff", value: "Teaching a procedure or guideline to staff" },
        { name: "Clinical education on a topic", value: "Clinical education on a topic" },
        { name: "Presenting a project and its results", value: "Presenting a project and its results" },
        { name: "Work plan or proposal for leadership", value: "Work plan or proposal for leadership" },
        { name: "Patient and family education", value: "Patient and family education" },
        { name: "Promoting a service or program", value: "Promoting a service or program" },
        { name: "Custom", value: "custom" }
      ],
      TARGET_AUDIENCE: [
        { name: "Choose...", value: "" },
        { name: "Registered nurses on the unit", value: "Registered nurses on the unit. They know the basics. Focus on what to do at the bedside." },
        { name: "Multidisciplinary clinical team", value: "Multidisciplinary clinical team. Use precise professional terms." },
        { name: "Nursing students", value: "Nursing students. Explain each term the first time it appears, using the source's own definitions." },
        { name: "Patients and family members", value: "Patients and family members. Plain everyday language, short sentences, no jargon." },
        { name: "Managers and decision makers", value: "Managers and decision makers. Focus on what the source says about responsibilities, resources and outcomes." },
        { name: "General public", value: "General public. Clear, inviting, everyday language." },
        { name: "Custom", value: "custom" }
      ],
      DEPTH_LEVEL: [
        { name: "Choose...", value: "" },
        { name: "Concise, for live presentation", value: "Concise. Up to about 30 words per slide. The presenter explains the rest." },
        { name: "Detailed, for self-paced reading", value: "Detailed. Each slide is self-explanatory for someone reading alone." },
        { name: "Custom", value: "custom" }
      ],
      ILLUSTRATION_STYLE: [
        { name: "Choose...", value: "" },
        { name: "Clean flat icons and simple diagrams", value: "clean flat icons and simple diagrams" },
        { name: "3D rendered illustrations", value: "3D rendered illustrations" },
        { name: "Photorealistic imagery", value: "photorealistic imagery with natural lighting" },
        { name: "Simple warm line illustrations", value: "simple warm line illustrations" },
        { name: "Custom", value: "custom" }
      ],
      PEOPLE_IN_IMAGES: [
        { name: "Choose...", value: "" },
        { name: "No people, equipment and environment only", value: "No people. Show equipment and environment only." },
        { name: "Healthcare staff only", value: "Healthcare staff only, diverse team, professional." },
        { name: "Healthcare staff and patients", value: "Healthcare staff and patients. No close-up patient faces." }
      ],
      CARE_SETTING: [
        { name: "Adult inpatient hospital unit", value: "adult inpatient hospital unit" },
        { name: "Intensive care unit", value: "intensive care unit" },
        { name: "Emergency department", value: "emergency department" },
        { name: "Community outpatient clinic", value: "community outpatient clinic" },
        { name: "Home care visit", value: "home care visit" },
        { name: "Long-term care facility", value: "long-term care facility" },
        { name: "Nursing school classroom or simulation lab", value: "nursing school classroom or simulation lab" },
        { name: "Custom", value: "custom" }
      ],
      COLOR_PALETTE: [
        { name: "Choose...", value: "" },
        { name: "Light background, deep navy and teal", value: "Light background (white or off-white), deep navy text, teal accents." },
        { name: "🩺 Clinical Deep Blue & Medical Teal", value: "Clinical Deep Blue & Medical Teal: Deep navy backdrop (#0a192f), medical teal (#00cbcb), crisp slate secondary accents, and high-contrast text." },
        { name: "✨ Luxury Gold & Midnight Navy", value: "Luxury Gold & Midnight Navy: Deep midnight navy backdrop (#080e1e), brushed metallic gold accents (#d4af37), champagne highlight text, and subtle warm glass surfaces." },
        { name: "🌿 Sage Green & Warm Earth", value: "Sage Green & Warm Earth: Soft natural linen backdrop (#f7f5f0), sage green (#7a9a85), warm terracotta accents (#c87d55), and soothing organic hues." },
        { name: "⚡ Deep Violet & Luminous Turquoise", value: "Deep Violet & Luminous Turquoise: Rich dark violet backdrop (#140c24), luminous turquoise (#00f2fe), soft lavender panels, and high-energy highlights." },
        { name: "🚨 Navy Blue & Clinical Alert Red", value: "Navy Blue & Clinical Alert Red: Authoritative dark navy background (#0f172a), crisp white structural grids, and high-visibility clinical red accents for urgent metrics." },
        { name: "🖤 Dark Charcoal Monochromatic & Platinum", value: "Dark Charcoal Monochromatic & Platinum: Deep charcoal gray backdrop (#121212), platinum white panels, subtle silver borders, and high-contrast slate text." },
        { name: "Custom", value: "custom" }
      ],
      DESIGN_STYLE: [
        { name: "Clean clinical layout", value: "Clean clinical layout, sans-serif typography, generous white space." },
        { name: "Clear teaching layout", value: "Clear teaching layout, one concept per slide, key terms highlighted, diagrams over text." },
        { name: "Soft rounded layout (patients & families)", value: "Soft rounded layout, large readable type, friendly, plenty of space, one instruction per slide." },
        { name: "Formal executive layout", value: "Formal executive layout, serif headlines, restrained, one message per slide." },
        { name: "Bold editorial layout", value: "Bold editorial layout, strong headlines, confident and inviting." }
      ]
    }
  };

  function getSavedSiteLang() {
    try {
      const saved = localStorage.getItem(SITE_LANG_KEY);
      if (saved === "en" || saved === "he") return saved;
    } catch (e) { /* ignore */ }
    return "he";
  }

  function saveSiteLang(lang) {
    try {
      localStorage.setItem(SITE_LANG_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  let currentLang = getSavedSiteLang();

  function applyDocumentLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  }

  // Apply ASAP to avoid direction flash
  applyDocumentLang(currentLang);

  window.TP_I18N = {
    PROMPT_LANGUAGES,
    UI_STRINGS,
    PROMPTS_EN,
    BH_SCENARIOS_EN,
    BH_WARDROBE_EN,
    BH_LENSES_EN,
    BH_LIGHTING_EN,
    UNIQUE_CATALOG_EN,
    PRESETS_EN,
    getSiteLang: function () {
      return currentLang;
    },
    setSiteLang: function (lang) {
      if (lang !== "he" && lang !== "en") return;
      currentLang = lang;
      saveSiteLang(lang);
      applyDocumentLang(lang);
      document.dispatchEvent(new CustomEvent("tp-lang-change", { detail: { lang } }));
    },
    t: function (key) {
      const dict = UI_STRINGS[currentLang] || UI_STRINGS.he;
      return dict[key] !== undefined ? dict[key] : (UI_STRINGS.he[key] || key);
    },
    detectTextDir,
    getPromptLanguageInfo
  };
})();
