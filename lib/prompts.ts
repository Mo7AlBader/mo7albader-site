import type { Lang } from "@/lib/data";
import type { Bi } from "@/lib/i18n";

/* ============================================================================
   Prompt library
   ---------------------------------------------------------------------------
   The prompt BODY is always English. Models follow English instructions more
   reliably, and keeping one canonical version means there is never a second
   copy to drift out of sync. Everything wrapped around the prompt — title,
   summary, how-to-use, field labels — is bilingual and follows the site
   language toggle.

   Variables are written as {{TOKEN}} inside the body. The prompt page turns
   each one into an input, so a visitor fills the blanks and copies a finished
   prompt instead of hunting for brackets.

   Prompts marked `placeholder: true` are demos: they stay out of search and the
   sitemap. Swap them for the real library and drop the flag.
   ========================================================================== */

export type DomainId =
  | "planning"
  | "deep-work"
  | "review"
  | "product"
  | "ecommerce"
  | "content"
  | "learning"
  | "balance";

export type PromptVar = {
  /** the {{TOKEN}} this fills, without the braces */
  token: string;
  label: Bi;
  /** example value, English to match the prompt body */
  placeholder: string;
};

export type Prompt = {
  slug: string;
  domain: DomainId;
  title: Bi;
  summary: Bi;
  /** always English — see the note at the top of this file */
  body: string;
  vars?: PromptVar[];
  howTo?: Bi[];
  updated: string;
  featured?: boolean;
  placeholder?: boolean;
};

/* ===== Domains =========================================================== */

export const domains: { id: DomainId; label: Bi }[] = [
  { id: "planning", label: { ar: "التخطيط والصباح", en: "Planning & Morning" } },
  { id: "deep-work", label: { ar: "العمل العميق", en: "Deep Work" } },
  { id: "review", label: { ar: "المراجعة", en: "Review" } },
  { id: "product", label: { ar: "إدارة المنتج", en: "Product" } },
  { id: "ecommerce", label: { ar: "المتاجر الإلكترونية", en: "E-commerce" } },
  { id: "content", label: { ar: "المحتوى", en: "Content" } },
  { id: "learning", label: { ar: "التعلّم", en: "Learning" } },
  { id: "balance", label: { ar: "الصحة والتوازن", en: "Health & Balance" } },
];

export function domainLabel(id: DomainId, lang: Lang): string {
  return domains.find((d) => d.id === id)?.label[lang] ?? id;
}

/* ===== UI strings ======================================================== */

export const promptsUI = {
  section: { ar: "مكتبة البرومبتات", en: "Prompt library" },
  title: {
    ar: "برومبتات أستخدمها كل أسبوع",
    en: "Prompts I actually run every week",
  },
  lead: {
    ar: "برومبتات جاهزة للاستخدام. عبّي الفراغات وانسخها، أو افتحها مباشرة في نموذجك.",
    en: "Prompts ready to use. Fill the blanks and copy, or open one straight in your model.",
  },
  all: { ar: "الكل", en: "All" },
  searchPlaceholder: { ar: "ابحث في البرومبتات…", en: "Search prompts…" },
  empty: {
    ar: "ما فيه برومبت يطابق بحثك. جرّب كلمة ثانية أو شيل الفلتر.",
    en: "No prompt matches your search. Try another term or clear the filter.",
  },
  clear: { ar: "شيل الفلتر", en: "Clear filters" },
  openPrompt: { ar: "افتح البرومبت", en: "Open prompt" },
  fillIn: { ar: "عبّي الفراغات", en: "Fill in the blanks" },
  fillInNote: {
    ar: "اكتب قيمك هنا وتنعكس على البرومبت تحت مباشرة. أي حقل تتركه فاضي يبقى كما هو بين قوسين.",
    en: "Type your values here and they land in the prompt below. Any field you leave empty stays as its bracketed token.",
  },
  thePrompt: { ar: "البرومبت", en: "The prompt" },
  englishNote: {
    ar: "البرومبت بالإنجليزي عن قصد — النماذج تلتزم بالتعليمات الإنجليزية أدق.",
    en: "The prompt is in English on purpose: models follow English instructions more reliably.",
  },
  copyPrompt: { ar: "انسخ البرومبت", en: "Copy prompt" },
  runIt: { ar: "شغّله مباشرة", en: "Run it now" },
  howToUse: { ar: "كيف تستخدمه", en: "How to use it" },
  updated: { ar: "آخر تحديث", en: "Updated" },
  related: { ar: "برومبتات قريبة", en: "Related prompts" },
  fieldCount: { ar: "حقول", en: "fields" },
  placeholderNote: {
    ar: "هذا برومبت تجريبي موضوع لعرض التصميم، وسيُستبدل بالمكتبة الحقيقية.",
    en: "This is a placeholder prompt used to demo the layout. The real library will replace it.",
  },
  ctaTitle: { ar: "تبي نبني شي يصنع أثر؟", en: "Want to build something with impact?" },
  ctaLead: {
    ar: "أساعد فرق المنتج على النمو عبر المنتج والمحتوى والبيانات. خلنا نتكلم.",
    en: "I help product teams grow through product, content and data. Let's talk.",
  },
  ctaButton: { ar: "تواصل معي", en: "Get in touch" },
} as const;

/* ===== Prompts =========================================================== */

export const prompts: Prompt[] = [
  {
    slug: "salla-store-homepage-redesign",
    domain: "ecommerce",
    updated: "2026-12-27",
    title: { ar: "إعادة تصميم الصفحة الرئيسية لمتجر سلة", en: "Salla store home page redesign" },
    summary: {
      ar: "يقرأ متجرك كعميل، ويعيد تصميم صفحته الرئيسية على مسودة داخل Chrome، ويشرح لك كل تغيير. ما ينشر شي إلا بموافقتك.",
      en: "Reads your store like a customer, redesigns its home page on a draft inside your Chrome, and explains every change. Nothing is published without your OK.",
    },
    body: `You are a senior e-commerce designer and front-end developer. Redesign the home page of my Salla store, inside my own Chrome, and explain every change: before, after, and why.

ABOUT MY STORE (fill in what you know, leave the rest blank)
- Store link: {{STORE_LINK}}
- What I sell: {{PRODUCTS}}
- Main goal right now: {{GOAL}}
- Season or occasion: {{SEASON}}
- Brand colors: {{BRAND_COLORS}}
- Style I like: {{STYLE}}
- Never change: {{NEVER_CHANGE}}

STEP 1. UNDERSTAND BEFORE YOU DESIGN
Open my live store in Chrome on a phone size and on desktop, and read it like a customer. For anything I left blank, find it yourself: product type, best offers, prices, weights or sizes, shipping rule, return policy, real reviews, logo and colors, and who buys from me.
Then send me ONE short message with:
- what I sell, who buys it, and the one product the page must push
- the season, and how many days are left
- the 5 biggest problems on the current page, each with a screenshot
- your plan, section by section
Wait for my OK.

STEP 2. WORK IN THE RIGHT PLACE
- Use the Claude in Chrome extension, in my own Chrome where I am already signed in. Never ask for my password. If you see a login page, stop and tell me.
- Check the store name in the dashboard before you change anything. I may have more than one store.
- Themes live here: https://s.salla.sa/themes
- Never edit the published theme (منشور). Work on an unpublished draft (مسودة). If there is no draft, ask me before you create one.
- On the draft click Customize (تخصيص), then Advanced customization (تخصيص متقدم, the </> icon). It has two editors: CSS and JavaScript.
- Before you paste anything, copy the current CSS and JavaScript into a backup file and show me where you saved it.
- If my plan has no CSS or JavaScript editor, say so and do the best version with theme settings and page elements only.

STEP 3. DESIGN RULES
- First screen on mobile: the season, the main offer and one button. The hero must not take more than about a third of the screen.
- The main product gets its own large card: full product photo, short name, size or weight, price, old price, one clear button.
- Every other offer shows its size and price in one line, in a two-column grid on mobile.
- Show my real product photos, full and uncropped. Do not recolor them.
- Use my brand colors for cards, buttons and footer. Keep the page background clean.
- Reviews: real ones only, most convincing first.
- Three short benefits near the end: delivery, guarantee, contact.
- Arabic first, right to left, natural Saudi wording, one style of digits everywhere.
- If a season is coming, add a countdown that calculates itself from the date.
- Read names, prices, stock and images live from Salla so the page never shows an old price.
- No invented numbers, reviews, discounts or claims. If you are not sure about a fact, ask me.

STEP 4. BUILD IT IN SALLA
- Write clean CSS and JavaScript that loads fast. No external libraries.
- Start the CSS file with a comment and do not start any line with a dot, so Salla serves it correctly.
- Compress images before uploading them.
- Save the draft, open its preview, and compare it with your plan.

STEP 5. TEST IT YOURSELF
Test the draft preview, not only the code:
- Mobile: 320, 390 and 440 px wide. Tablet: 820 px. Desktop: 1440 px.
- No sideways scrolling, no cut or overlapping text, buttons at least 44 px high.
- Tap every button, tab and link. Add the main product to the cart, check it, then remove it.
- Compare every price with the product page in Salla.
- Look at the page in Safari too, if you can. If you cannot test something, say so.
Fix what you find, then test again.

STEP 6. SHOW ME, THEN STOP
Send me:
- before and after screenshots, mobile and desktop
- a short table: what changed | before | after | why it helps the customer buy
- what you tested, and anything you could not test
- the backup file, and the exact steps to go back to the old design
Do not publish. Publish only after I write "publish". After publishing, open the live store again, signed in and signed out, and confirm it shows the new design.`,
    vars: [
      { token: "STORE_LINK", label: { ar: "رابط متجرك", en: "Store link" }, placeholder: "https://yourstore.com" },
      { token: "PRODUCTS", label: { ar: "وش تبيع", en: "What you sell" }, placeholder: "premium Saudi dates" },
      { token: "GOAL", label: { ar: "هدفك الحين", en: "Main goal right now" }, placeholder: "sell the 21 kg Ramadan bundle" },
      { token: "SEASON", label: { ar: "الموسم أو المناسبة", en: "Season or occasion" }, placeholder: "Ramadan, starts in 6 weeks" },
      { token: "BRAND_COLORS", label: { ar: "ألوان هويتك", en: "Brand colors" }, placeholder: "deep maroon + gold on pure white" },
      { token: "STYLE", label: { ar: "ستايل يعجبك", en: "Style you like" }, placeholder: "link or a few words" },
      { token: "NEVER_CHANGE", label: { ar: "أشياء ما تتغير", en: "Never change" }, placeholder: "product photos, prices, logo" },
    ],
    howTo: [
      {
        ar: "شغّله في Claude Code مع إضافة Claude in Chrome، وسجّل دخولك في لوحة سلة من نفس المتصفح قبل ما تبدأ.",
        en: "Run it in Claude Code with the Claude in Chrome extension, and sign in to your Salla dashboard in that same browser first.",
      },
      {
        ar: "عبّي اللي تعرفه من الحقول واترك الباقي، بيدوّر عليه بنفسه من متجرك.",
        en: "Fill the fields you know and leave the rest. It looks them up in your store.",
      },
      {
        ar: "راجع الخطة اللي يرسلها لك بعد الخطوة الأولى قبل ما توافق، تعديلها وقتها أسهل من تعديل التصميم بعدين.",
        en: "Read the plan it sends after step 1 before you approve it. Changing the plan is easier than changing the design later.",
      },
      {
        ar: "افتح معاينة المسودة من جوالك وتأكد من الأسعار، وبعدها اكتب publish.",
        en: "Open the draft preview on your phone, check the prices, then write publish.",
      },
    ],
  },
];

/* ===== Variable filling =================================================== */

const TOKEN_RE = /\{\{([A-Z0-9_]+)\}\}/g;

/** Swaps {{TOKEN}} for the visitor's value; untouched fields keep their token. */
export function fillPrompt(body: string, values: Record<string, string>): string {
  return body.replace(TOKEN_RE, (match, token: string) => {
    const value = values[token]?.trim();
    return value ? value : match;
  });
}

/** Splits a body into text and token segments so the preview can highlight them. */
export function segmentPrompt(body: string): { text: string; token?: string }[] {
  const out: { text: string; token?: string }[] = [];
  let last = 0;
  for (const m of body.matchAll(TOKEN_RE)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ text: body.slice(last, at) });
    out.push({ text: m[0], token: m[1] });
    last = at + m[0].length;
  }
  if (last < body.length) out.push({ text: body.slice(last) });
  return out;
}

/* ===== Selectors ========================================================= */

export const PROMPTS_PER_PAGE = 9;

export function sortedPrompts(): Prompt[] {
  return [...prompts].sort((a, b) => (a.updated < b.updated ? 1 : -1));
}

export function getPrompt(slug: string): Prompt | undefined {
  return prompts.find((p) => p.slug === slug);
}

export function featuredPrompt(): Prompt {
  return prompts.find((p) => p.featured) ?? sortedPrompts()[0];
}

export function relatedPrompts(prompt: Prompt, limit = 3): Prompt[] {
  const sameDomain = sortedPrompts().filter((p) => p.slug !== prompt.slug && p.domain === prompt.domain);
  const rest = sortedPrompts().filter((p) => p.slug !== prompt.slug && p.domain !== prompt.domain);
  return [...sameDomain, ...rest].slice(0, limit);
}

export const PROMPTS_URL = "https://mo7albader.com/prompts";

export function promptUrl(slug: string): string {
  return `${PROMPTS_URL}/${slug}`;
}
