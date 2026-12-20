\# ENTERPRISE DESIGN SYSTEM, TOKEN ARCHITECTURE \& RESPONSIVE WIREFRAME BLUEPRINTS

\*\*Client:\*\* Go Abroad Migration (`https://goabroadmigration.com/`)

\*\*Deliverable Tier:\*\* Production-Ready Figma / Next.js / Tailwind CSS / Framer / Webflow Engineering Specification

\*\*Design System Name:\*\* \*\*GAM-Core v3.0 ("Sovereign Navy \& Imperial Gold")\*\*



\---



\## PART 1: COMPLETE SCALABLE DESIGN SYSTEM \& EXACT DESIGN TOKENS



\### 1.1 Colour System Tokens (`colors.tokens.json` \& CSS Variables)

Engineered around your exact brand specification (`Primary: #1D265C`, `Secondary: #CE9E56`, `Background: #FFFFFF`, `Surface: #F8F9FB`) with WCAG 2.1 AA/AAA contrast ratios calibrated for every state, border, badge, and surface.



```css

:root {

&#x20; /\* ==========================================

&#x20;    BRAND CORE PALETTE

&#x20;    ========================================== \*/

&#x20; --color-primary-900: #0F1538; /\* Deep Sovereign Navy (Footer / Dark Hero Surface) \*/

&#x20; --color-primary-800: #161D4A; /\* Elevated Navy Surface \*/

&#x20; --color-primary:     #1D265C; /\* Brand Primary Navy (Primary Buttons, Active Headers, H1 Accents) \*/

&#x20; --color-primary-600: #2B377A; /\* Primary Hover State \*/

&#x20; --color-primary-100: #E8EBF5; /\* Navy Tint Badge Background \*/

&#x20; --color-primary-50:  #F3F5FA; /\* Subtle Navy Table Row Hover \*/



&#x20; --color-secondary-700: #A87B38; /\* Accessible Gold Text on White (WCAG AA for small labels) \*/

&#x20; --color-secondary-600: #BA8C46; /\* Secondary Hover State \*/

&#x20; --color-secondary:     #CE9E56; /\* Brand Secondary Imperial Gold (Borders, Accents, Dark-Mode CTAs) \*/

&#x20; --color-secondary-200: #F3E6D0; /\* Gold Hairline Border / Highlight Tint \*/

&#x20; --color-secondary-50:  #FBF7F0; /\* Warm Gold Callout Surface (AEO Answer Capsule BG) \*/



&#x20; /\* ==========================================

&#x20;    NEUTRAL \& SURFACE PALETTE

&#x20;    ========================================== \*/

&#x20; --color-bg-canvas:      #FFFFFF; /\* Primary Page Background \*/

&#x20; --color-surface:        #F8F9FB; /\* Alternating Section BG, Bento Cards \& Input Backgrounds \*/

&#x20; --color-surface-hover:  #F1F3F7; /\* Interactive Card Hover Surface \*/

&#x20; --color-border-subtle:  #E4E7EC; /\* Default Card \& Table Hairline Border (1px) \*/

&#x20; --color-border-strong:  #D0D5DD; /\* Form Input Default Border \*/

&#x20; --color-border-gold:    rgba(206, 158, 86, 0.35); /\* Premium Featured Card Border \*/



&#x20; /\* ==========================================

&#x20;    TYPOGRAPHY \& INK PALETTE

&#x20;    ========================================== \*/

&#x20; --color-text-primary:   #101828; /\* Headings (H1-H4), Primary Data \& Core Copy (17.4:1 contrast) \*/

&#x20; --color-text-secondary: #667085; /\* Subheadlines, Descriptions \& Table Metadata (4.8:1 contrast) \*/

&#x20; --color-text-muted:     #98A2B3; /\* Placeholders, Footnotes \& Disabled States \*/

&#x20; --color-text-on-navy:   #FFFFFF; /\* Primary Text on #1D265C / #0F1538 Surfaces \*/

&#x20; --color-text-on-gold:   #101828; /\* High-Contrast Ink on #CE9E56 Gold Buttons \*/



&#x20; /\* ==========================================

&#x20;    SEMANTIC \& REGULATORY STATUS PALETTE

&#x20;    ========================================== \*/

&#x20; --color-success:        #12B76A; /\* Verified License Dot (OMARA MARN 0849170 / CICC / WhatsApp) \*/

&#x20; --color-success-bg:     #ECFDF3; /\* "No Job Offer Required" / "Active License" Pill BG \*/

&#x20; --color-success-text:   #027A48; /\* Accessible Text inside Success Pill \*/



&#x20; --color-warning:        #F79009; /\* "Competitive Points Cut-Off" / "State ROI Required" \*/

&#x20; --color-warning-bg:     #FFFAEB;

&#x20; --color-warning-text:   #B54708;



&#x20; --color-error:          #F04438; /\* Form Validation Error / "Below Draw Threshold" \*/

&#x20; --color-error-bg:       #FEF3F2;

&#x20; --color-error-text:     #B42318;

}

```



\---



\### 1.2 Typography Tokens (`typography.tokens.json`)

\* \*\*Primary Display \& Heading Font:\*\* `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`

\* \*\*Body \& UI Font:\*\* `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`

\* \*\*Monospace / Statutory Data Font (MARN, License #869662, Points, Fees):\*\* `'JetBrains Mono', 'Fira Code', monospace` (`font-variant-numeric: tabular-nums`)



| Token Name | Desktop Size (`1440px`) | Tablet Size (`768px`) | Mobile Size (`390px`) | Font Weight | Line Height | Letter Spacing | Usage Specification |

| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |

| `type-h1` | \*\*64px\*\* (`4rem`) | \*\*48px\*\* (`3rem`) | \*\*40px\*\* (`2.5rem`) | `700` (Bold) | `1.12` (`72px` D / `46px` M) | `-0.025em` | Page Hero H1 Headline (`max-width: 18ch`) |

| `type-h2` | \*\*48px\*\* (`3rem`) | \*\*36px\*\* (`2.25rem`) | \*\*32px\*\* (`2rem`) | `700` (Bold) | `1.18` (`56px` D / `38px` M) | `-0.02em` | Major Section Headings |

| `type-h3` | \*\*36px\*\* (`2.25rem`) | \*\*28px\*\* (`1.75rem`) | \*\*24px\*\* (`1.5rem`) | `600` (SemiBold) | `1.25` (`45px` D / `30px` M) | `-0.015em` | Sub-Section \& Feature Bento Card Titles |

| `type-h4` | \*\*28px\*\* (`1.75rem`) | \*\*22px\*\* (`1.375rem`) | \*\*20px\*\* (`1.25rem`) | `600` (SemiBold) | `1.30` (`36px` D / `26px` M) | `-0.01em` | Standard Route Card Titles \& FAQ Questions |

| `type-body-lg` | \*\*20px\*\* (`1.25rem`) | \*\*18px\*\* (`1.125rem`) | \*\*18px\*\* (`1.125rem`) | `400` (Regular) | `1.60` (`32px`) | `-0.01em` | Hero Subheadline (`max-width: 62ch`) |

| `type-body` | \*\*18px\*\* (`1.125rem`) | \*\*17px\*\* (`1.0625rem`)| \*\*16px\*\* (`1rem`) | `400` / `500` | `1.65` (`30px` D / `26px` M) | `0em` | Standard Body Copy, Lists \& Descriptions |

| `type-small` | \*\*16px\*\* (`1rem`) | \*\*15px\*\* (`0.9375rem`)| \*\*14px\*\* (`0.875rem`) | `500` (Medium) | `1.50` (`24px` D / `21px` M) | `+0.005em` | Table Cells, Form Labels, Navigation Links |

| `type-micro` | \*\*13px\*\* (`0.8125rem`)| \*\*12px\*\* (`0.75rem`) | \*\*12px\*\* (`0.75rem`) | `600` (SemiBold) | `1.40` (`18px`) | `+0.04em` | Uppercase Eyebrow Pills, Badges \& Footnotes |



\---



\### 1.3 Spacing Tokens (Strict 8px Spatial System)



| Token | Pixel Value | REM Value | Exact Architectural Application |

| :--- | :---: | :---: | :--- |

| `spacing-1` | \*\*8px\*\* | `0.5rem` | Gap between inline icon and button/badge text; vertical gap between form label and input |

| `spacing-2` | \*\*16px\*\* | `1.0rem` | Mobile grid gutter; vertical gap between H4 card title and card body text; pill internal padding |

| `spacing-3` | \*\*24px\*\* | `1.5rem` | Desktop/Tablet grid gutter (`gap: 24px`); horizontal padding inside buttons; mobile card padding |

| `spacing-4` | \*\*32px\*\* | `2.0rem` | Standard Desktop Card internal padding (`padding: 32px`); gap between H1 and Hero Subheadline |

| `spacing-5` | \*\*40px\*\* | `2.5rem` | Vertical gap between Hero Subheadline and Hero CTA cluster; gap between form groups |

| `spacing-6` | \*\*48px\*\* | `3.0rem` | Vertical margin below Section Header (H2 + Subtitle) before the 12-column card grid begins |

| `spacing-7` | \*\*64px\*\* | `4.0rem` | \*\*Mobile Section Vertical Padding (`padding-top: 64px; padding-bottom: 64px`)\*\* |

| `spacing-8` | \*\*80px\*\* | `5.0rem` | \*\*Tablet Section Vertical Padding (`padding-top: 80px; padding-bottom: 80px`)\*\* |

| `spacing-9` | \*\*96px\*\* | `6.0rem` | Desktop Compact Section Vertical Padding (Trust Bars, Calculator Callouts, FAQ Sections) |

| `spacing-10` | \*\*120px\*\* | `7.5rem` | \*\*Desktop Primary Section Vertical Padding (`padding-top: 120px; padding-bottom: 120px`)\*\* |



\---



\### 1.4 Responsive Grid System Specifications



| Breakpoint | Viewport Width | Max Container Width | Columns | Column Gutter | Outer Margin (Left/Right) | Single Column Width |

| :--- | :---: | :---: | :---: | :---: | :---: | :---: |

| \*\*Desktop (`xl`)\*\* | \*\*1440px\*\* | \*\*1280px\*\* | \*\*12 Columns\*\* | `24px` (`spacing-3`) | `80px` each side | `84.67px` |

| \*\*Tablet (`md`)\*\* | \*\*768px\*\* | \*\*704px\*\* | \*\*8 Columns\*\* | `24px` (`spacing-3`) | `32px` each side | `67.00px` |

| \*\*Mobile (`sm`)\*\* | \*\*390px\*\* | \*\*358px\*\* | \*\*4 Columns\*\* | `16px` (`spacing-2`) | `16px` each side | `77.50px` |



\---



\### 1.5 Component Tokens (Buttons, Cards, Inputs \& Icons)



\#### A. Button Tokens

\* \*\*Primary Button (`btn-primary`):\*\*

&#x20; \* \*\*Height:\*\* `56px` | \*\*Border Radius:\*\* `12px` | \*\*Padding:\*\* `0 24px` (`spacing-3`)

&#x20; \* \*\*Background:\*\* `#1D265C` (On Light Surfaces) / `#CE9E56` (On Dark Navy `#0F1538` Surfaces)

&#x20; \* \*\*Text:\*\* `#FFFFFF` (On Navy) / `#101828` (On Gold), `16px`, `font-weight: 600`, `gap: 8px`

&#x20; \* \*\*Default Shadow:\*\* `0 10px 30px rgba(29, 38, 92, 0.12)`

&#x20; \* \*\*Hover State (`200ms ease-out`):\*\* `transform: scale(1.03)`, Background `#2B377A`, Shadow `0 14px 36px rgba(29, 38, 92, 0.22)`

&#x20; \* \*\*Focus-Visible State:\*\* `outline: 3px solid #CE9E56; outline-offset: 2px;`

\* \*\*Secondary Button (`btn-secondary`):\*\*

&#x20; \* \*\*Height:\*\* `56px` | \*\*Border Radius:\*\* `12px` | \*\*Padding:\*\* `0 24px`

&#x20; \* \*\*Background:\*\* `#FFFFFF` | \*\*Border:\*\* `1px solid #CE9E56` (or `1px solid #1D265C`)

&#x20; \* \*\*Text:\*\* `#1D265C`, `16px`, `font-weight: 600`

&#x20; \* \*\*Hover State (`200ms ease-out`):\*\* `transform: scale(1.03)`, Background `#FBF7F0`, Border `1px solid #A87B38`

\* \*\*WhatsApp Direct Button (`btn-whatsapp`):\*\*

&#x20; \* \*\*Height:\*\* `56px` | \*\*Border Radius:\*\* `12px` | \*\*Padding:\*\* `0 24px`

&#x20; \* \*\*Background:\*\* `#ECFDF3` | \*\*Border:\*\* `1px solid #12B76A` | \*\*Text:\*\* `#027A48`, with `20px` inline WhatsApp SVG icon.



\#### B. Card Tokens (`card-elevated`)

\* \*\*Border Radius:\*\* `20px`

\* \*\*Padding:\*\* `32px` (`spacing-4`) on Desktop/Tablet; `24px` (`spacing-3`) on Mobile

\* \*\*Background:\*\* `#FFFFFF` (when placed on `#F8F9FB` section) or `#F8F9FB` (when placed on `#FFFFFF` section)

\* \*\*Border:\*\* `1px solid #E4E7EC` (Default) / `1px solid #CE9E56` (Featured / Interactive Calculator Card)

\* \*\*Shadow (Soft Elevated):\*\* `0 12px 32px -4px rgba(16, 24, 40, 0.06), 0 4px 12px -2px rgba(16, 24, 40, 0.03)`

\* \*\*Hover State (`200ms ease-out`):\*\* `transform: translateY(-4px)`, Border transitions to `#CE9E56`, Shadow deepens to `0 20px 40px -8px rgba(29, 38, 92, 0.12)`.



\#### C. Iconography Tokens (`lucide-react` Inline SVGs Only)

\* \*\*Library:\*\* `lucide-react` (Strictly zero external Google Material Symbols webfont ligatures!)

\* \*\*Stroke Width:\*\* `1.75px` (`strokeLinecap="round"`, `strokeLinejoin="round"`)

\* \*\*Sizes:\*\*

&#x20; \* `icon-sm`: `16px × 16px` (Inline badges, external registry links `↗`, table tooltips)

&#x20; \* `icon-md`: `20px × 20px` (Inside `56px` buttons, navigation dropdown items, checklist ticks)

&#x20; \* `icon-lg`: `24px × 24px` (Bento card headers, locked inside a `48px × 48px` `#FBF7F0` rounded-12px icon container with `#CE9E56` stroke)

\* \*\*Accessibility Rule:\*\* Every decorative `<svg>` must carry `aria-hidden="true" focusable="false"` and an explicit `8px` (`spacing-1`) CSS gap from adjacent text so screen readers and Googlebot never concatenate icon names with anchor text.



\---



\### 1.6 Animation \& Motion Tokens (`motion.tokens.json`)



| Interaction Type | Property Animated | Duration | Easing Curve | Trigger / Threshold | Accessibility Fallback |

| :--- | :--- | :---: | :---: | :--- | :--- |

| \*\*Page Load (Hero)\*\* | `opacity: 0 -> 1`, `translateY(16px -> 0)` | \*\*600ms\*\* | `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Immediate on DOM mount (`staggerChildren: 80ms`) | Instant opacity `1` if `prefers-reduced-motion: reduce` |

| \*\*Scroll Reveal\*\* | `opacity: 0 -> 1`, `translateY(24px -> 0)` | \*\*500ms\*\* | `ease-out` | IntersectionObserver `threshold: 0.15` (`once: true`) | Disabled under reduced motion |

| \*\*CTA Button Hover\*\* | `transform: scale(1.03)`, `box-shadow` | \*\*200ms\*\* | `ease-out` | `:hover` / `:focus-visible` | Color change only under reduced motion |

| \*\*Card Hover Lift\*\* | `transform: translateY(-4px)`, `border-color` | \*\*200ms\*\* | `ease-out` | `:hover` on interactive cards | Border color highlight only |

| \*\*Stat Counter\*\* | Tabular numeral interpolation (`0 -> target`) | \*\*800ms\*\* | `cubic-bezier(0.22, 1, 0.36, 1)` | Viewport entry of Trust Bar | Renders final number immediately |

| \*\*Accordion / Tabs\*\* | `height: 0 -> auto`, `opacity: 0 -> 1` | \*\*250ms\*\* | `ease-out` | Click / `Enter` / `Space` key | Instant toggle |



\---

\---



\## PART 2: PAGE-BY-PAGE RESPONSIVE WIREFRAMES (1440px / 768px / 390px) \& SECTION-BY-SECTION VISUAL DIRECTION



\---



\# PAGE 1: HOMEPAGE (`https://goabroadmigration.com/`)



\### 1.1 Desktop Wireframe (`1440px` Viewport · `1280px` Container · 12 Columns)



```text

========================================================================================================================

\[TOP REGULATORY VERIFICATION BAR - Height: 40px | BG: #0F1538 | Text: #FFFFFF (13px)]

🟢 UAE Mainland Trade Licence: 869662 · Sama Tower, Office 605, SZR    Verify: OMARA MARN 0849170 ↗ | CICC RCIC ↗ | 📞 +971 4 575 9314

\------------------------------------------------------------------------------------------------------------------------

\[STICKY HEADER \& NAVIGATION - Height: 80px | BG: rgba(255,255,255,0.92) Blur: 16px | Border-Bottom: 1px #E4E7EC]

\[Cols 1-3: LOGO]      \[Cols 4-9: Destinations▾ | Visas by Goal▾ | Licensing(53)▾ | Calculators▾ | About▾]  \[Cols 10-12: CTAs]

Go Abroad Migration                                                                                   \[WhatsApp] \[Free Assessment→]

========================================================================================================================



\[HERO SECTION - Padding: 80px Top, 96px Bottom | BG: #FFFFFF with Subtle Gold Radial Glow on Right]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[Cols 1-7: VALUE PROPOSITION \& AUTHORITY]                             | | \[Cols 8-12: INTERACTIVE ROUTE FINDER CARD] |

|                                                                       | | Card: #F8F9FB | Radius: 20px | Pad: 32px   |

| \[PILL: #FBF7F0 | Border: #CE9E56 | Text: #A87B38 (13px)]              | | Border: 1px Solid #CE9E56                  |

| 🛡️ CICC \& OMARA REGULATED · DUBAI TRADE LICENCE 869662                | |                                            |

|                                                                       | | H3 (28px): Find Your Eligible Route        |

| H1 (64px / #101828 / Bold):                                           | | Sub (16px): Answer 3 quick questions:      |

| Regulated Immigration \& Professional                                  | |                                            |

| Licensing Consultants in Dubai.                                       | | 1. Your Profession in the UAE:             |

|                                                                       | | \[ 🩺 Registered Nurse / Midwife         ▾ ]|

| Body-LG (20px / #667085 / Spacing-4: 32px):                           | |                                            |

| Moving abroad from the UAE takes more than a visa form. We pair       | | 2. Your Primary Goal:                      |

| CICC \& MARA-regulated visa representation with statutory licensing    | | \[ 🔗 Professional Licensing + PR/Work   ▾ ]|

| (NMBI, NMC, AHPRA, NNAS, Engineers Australia) across 7 destinations.  | |                                            |

|                                                                       | | 3. Preferred Destination:                  |

| \[Spacing-5: 40px]                                                     | | \[ 🌍 Compare Best Options for Me        ▾ ]|

| \[PRIMARY BTN (56px, #1D265C): Start Free 3-Min Assessment →]          | |                                            |

| \[SECONDARY BTN (56px, Border #CE9E56): 💬 WhatsApp +971 52 318 2410]  | | \[FULL-WIDTH GOLD BTN (56px, #CE9E56):      |

|                                                                       | |  Show My Eligible Pathways \& Points → ]    |

| \[Micro-Trust (14px)]: 📍 Sama Tower, Office 605, Sheikh Zayed Road     | | 🔒 Free \& obligation-free · 3-min review   |

+-----------------------------------------------------------------------+ +--------------------------------------------+



========================================================================================================================

\[TRUST \& CREDENTIAL BAR - Padding: 48px Vertical | BG: #F8F9FB | Border-Y: 1px #E4E7EC]

+----------------------------+ +----------------------------+ +----------------------------+ +-------------------------+

| \[Cols 1-3: Card]           | | \[Cols 4-6: Card]           | | \[Cols 7-9: Card]           | | \[Cols 10-12: Card]      |

| 15,000+ (JetBrains 36px)   | | 25+ Countries              | | 8+ Years in Dubai          | | 98% Approval Rate       |

| Clients Guided \[i Tooltip] | | Covered Across 7 Hubs \[i]  | | Trade Licence 869662 \[i]   | | On Lodged Files \[i]     |

+----------------------------+ +----------------------------+ +----------------------------+ +-------------------------+

\[12-Col Verification Strip]: 🟢 Australia OMARA: Renu Vashist (MARN 0849170) \[Verify ↗] | 🟢 Canada: CICC-Licensed RCICs \[Verify ↗]

========================================================================================================================



\[SECTION 1: DESTINATION MATRIX - Padding: 120px Vertical (spacing-10) | BG: #FFFFFF]

\[Section Header - Centered, Cols 3-10]:

Eyebrow (13px #A87B38): GLOBAL MOBILITY HUBS

H2 (48px #101828): Choose Your Destination: 7 Regulated Regions

Sub (18px #667085): Compare points systems, employer permits, and licensing boards across our seven core destinations.

\[Spacing-6: 48px]

+---------------------------------------+ +---------------------------------------+ +----------------------------------+

| \[Cols 1-4: CANADA CARD (Radius 20px)] | | \[Cols 5-8: AUSTRALIA CARD]            | | \[Cols 9-12: IRELAND CARD]        |

| 🇨🇦 CANADA · 38 Routes Covered         | | 🇦🇺 AUSTRALIA · 18 Routes Covered      | | 🇮🇪 IRELAND · 18 Routes Covered   |

| Badge: \[CICC-Licensed RCICs]          | | Badge: \[OMARA MARN 0849170]           | | Badge: \[Stamp 4 in 21 Months]    |

| • Express Entry (FSWP, CEC, Category) | | • Subclass 189, 190 \& 491 PR          | | • Critical Skills Work Permit    |

| • Provincial Nominee Programs (+600)  | | • Skills in Demand (482) \& 186        | | • Healthcare \& Engineering Track |

| • Licensing: NNAS, CNO, P.Eng, MCC    | | • Licensing: AHPRA, Engineers Aus     | | • Licensing: NMBI, CORU, IMC, EI |

| \[Explore Canada Routes →] \[CRS Calc]  | | \[Explore Australia →] \[Points Calc]   | | \[Explore Ireland Routes →]       |

+---------------------------------------+ +---------------------------------------+ +----------------------------------+

\[Row 2 - 4 Cards (Cols 1-3, 4-6, 7-9, 10-12)]:

\[🇬🇧 United Kingdom (21 Routes)]         \[🇳🇿 New Zealand (SMC \& Green List)]     \[🇺🇸 United States (25 Routes)]   \[🇩🇪 Germany \& Europe (Chancenkarte)]



========================================================================================================================

\[SECTION 2: DUAL-TRACK LICENSING + VISA ENGINE - Padding: 120px Vertical | BG: #0F1538 (Dark Sovereign Navy)]

\[Header - Left Aligned, Cols 1-8]:

Eyebrow (#CE9E56): OUR CORE DIFFERENTIATOR (53 LICENSING GUIDES)

H2 (48px #FFFFFF): We Sequence Your Professional License and Visa Together.

Sub (18px #D0D5DD): For nurses, doctors, allied health, engineers, and teachers in the UAE, a visa and a practicing license are two separate statutory processes. We coordinate both in the exact legal order.

\[Spacing-6: 48px]

\[Interactive Profession Tabs (56px Height)]:

\[ 🩺 Nursing (NMBI/NMC/AHPRA/NNAS) ● ] \[ 👨‍⚕️ Doctors (GMC/IMC/AMC/USMLE) ] \[ 🔬 Allied Health (CORU/HCPC) ] \[ 🏗️ Engineers (EA/P.Eng/EI) ] \[ 🎓 Teachers ]

+-------------------------------------------------------------------+ +------------------------------------------------+

| \[Cols 1-7: SEQUENCED DUAL-TRACK DIAGRAM CARD (BG: #161D4A)]       | | \[Cols 8-12: TOP LICENSING GUIDES FOR THIS TAB] |

|Step 1: UAE DHA / DOH / MOHAP Good Standing \& Transcript Audit     | | • Ireland Nursing Registration — NMBI \[View →] |

|  ↓                                                                | | • UK Nursing Registration — NMC       \[View →] |

|Step 2: Statutory Board Assessment (NMBI G3 / NMC CBT / AHPRA)     | | • Australia Nursing — AHPRA \& ANMAC   \[View →] |

|  ↓                                                                | | • Canada Nursing — NNAS \& CNO/BCCNM   \[View →] |

|Step 3: Paired Work or PR Visa (Critical Skills / 189 / Healthcare)| | • USA Nursing — NCLEX-RN \& EB-3       \[View →] |

|  ↓                                                                | | • New Zealand Nursing — NCNZ          \[View →] |

|Step 4: Arrival, OSCE/Adaptation \& Long-Term Residency             | | \[Browse All 53 Licensing Guides →]             |

+-------------------------------------------------------------------+ +------------------------------------------------+



========================================================================================================================

\[SECTION 3: INTERACTIVE POINTS CALCULATORS BENTO - Padding: 120px Vertical | BG: #F8F9FB]

\[H2 (48px #101828)]: Check Your Points \& Eligibility in 2 Minutes

+----------------------------+ +----------------------------+ +----------------------------+ +-------------------------+

| \[Cols 1-3: Tool Card]      | | \[Cols 4-6: Tool Card]      | | \[Cols 7-9: Tool Card]      | | \[Cols 10-12: Tool Card] |

| 🧮 Canada CRS Calculator   | | 🧮 Australia Points Calc   | | 🧮 Germany Opportunity Card| | 🧮 CLB Score Translator |

| Updated for Oct 2026 Draws | | Subclass 189, 190 \& 491    | | Check 6-Point Chancenkarte | | IELTS / CELPIP / PTE /  |

| (French 435 / Healthcare)  | | Check 65+ Point Threshold  | | \& Anabin Degree Rules      | | TEF to Official CLB     |

| \[Calculate CRS Score →]    | | \[Calculate Aus Points →]   | | \[Check 6-Point Score →]    | | \[Convert Language →]    |

+----------------------------+ +----------------------------+ +----------------------------+ +-------------------------+



========================================================================================================================

\[SECTION 4: VISAS BY GOAL (6 PILLARS) - Padding: 120px Vertical | BG: #FFFFFF]

\[H2 (48px #101828)]: Explore Immigration Pathways by Goal

\[3x2 Grid - Cols 1-4, 5-8, 9-12 | Radius: 20px | Padding: 32px | Border: 1px #E4E7EC]:

1\. \[Migrate Permanently (PR)]     2. \[Work Abroad (66 Routes)]        3. \[Professional Licensing (53 Guides)]

4\. \[Study Abroad \& Post-Study]    5. \[Business \& Investor (EB-5/EU)]  6. \[Visit Visas \& Refusal Reviews]



========================================================================================================================

\[SECTION 5: THE ANTI-SCAM PLEDGE \& 5-STAGE PROCESS - Padding: 96px Vertical | BG: #F8F9FB]

+-----------------------------------------------------------+ +--------------------------------------------------------+

| \[Cols 1-6: WHY REGULATED REPRESENTATION MATTERS]          | | \[Cols 7-12: OUR 5-STAGE CONSULTATION WORKFLOW]         |

| Card: #FFFFFF | Border: 2px Solid #CE9E56                 | | 1. Profile Review (3-Min Assessment or CV via WhatsApp)|

| ✓ Named MARA Agent (Renu Vashist, MARN 0849170) \& RCICs   | | 2. Written Multi-Country Route \& Cost Comparison       |

| ✓ Honest Filtering When Points Are Below Cut-Off          | | 3. Sequenced Licensing (DHA/DOH/EA) \& Document Plan    |

| ✓ Zero "100% Guaranteed Visa" or Fake Job Offer Gimmicks  | | 4. Regulated Portal Submission \& Representation        |

| ✓ Mainland Dubai Office at Sama Tower (Licence 869662)    | | 5. Biometrics (VFS Dubai), Medicals \& Post-Decision    |

+-----------------------------------------------------------+ +--------------------------------------------------------+



========================================================================================================================

\[SECTION 6: VERIFIED UAE CLIENT OUTCOMES \& AEO FAQS - Padding: 120px Vertical | BG: #FFFFFF]

\[Row 1: 3 Client Review Cards (Nufais Ali, Samer Sajjad, Healthcare/Engineering Desk) + Google Reviews Verified Badge]

\[Spacing-8: 80px]

\[Row 2: AEO FAQ Section - Cols 1-4 Sticky Header + Cols 5-12 Interactive Accordion (6 Questions with FAQPage Schema)]



========================================================================================================================

\[FINAL CONVERSION BANNER - Padding: 80px Vertical | BG: #1D265C | Gold Border Accent #CE9E56]

\[Cols 1-8]: H2 (40px #FFFFFF): Find Out Which Route Realistically Fits Your Profile.

&#x20;           Sub (18px #E8EBF5): Visit us at Sama Tower, Office 605, Sheikh Zayed Road, or start online in 3 minutes.

\[Cols 9-12]: \[GOLD BTN (#CE9E56): Start Free Assessment →]  \[WHATSAPP BTN: +971 52 318 2410]

========================================================================================================================

\[GLOBAL FOOTER - Padding: 80px Top, 40px Bottom | BG: #0F1538 | Text: #D0D5DD]

\[Col 1-3: Brand, Address, Trade Licence 869662, MARN 0849170] \[Col 4-5: Destinations] \[Col 6-7: Services \& Licensing] \[Col 8-10: Interactive Tools \& Guides] \[Col 11-12: Legal \& Verify]

\[Bottom Footnote Bar (12px #98A2B3)]: ¹Clients Guided... ²Countries Covered... ³Licensed Experience... ⁴Approval Rate...

========================================================================================================================

```



\---



\### 1.2 Tablet Wireframe (`768px` Viewport · `704px` Container · 8 Columns)



```text

+------------------------------------------------------------------------------+

| \[TOP BAR]: 🟢 Licence #869662 · MARN 0849170 · CICC RCIC   \[📞 +971 4 575 9314]|

+------------------------------------------------------------------------------+

| \[LOGO: Go Abroad Migration]            \[💬 WhatsApp] \[Free Assessment] \[☰ Menu]|

+------------------------------------------------------------------------------+

| \[HERO - Full 8 Columns Stacked | Padding: 64px Vertical]                     |

| \[Cols 1-8]: 🛡️ CICC \& OMARA REGULATED · DUBAI TRADE LICENCE 869662           |

|             H1 (48px): Regulated Immigration \& Professional Licensing        |

|                        Consultants in Dubai.                                 |

|             Body (18px): Dual-track visa \& licensing representation...       |

|             \[Start Free 3-Min Assessment →]  \[💬 WhatsApp +971 52 318 2410]  |

| \[Spacing-5: 40px]                                                            |

| \[Cols 1-8: INTERACTIVE 3-DROPDOWN ROUTE FINDER CARD (2x2 Grid Inside Card)]  |

|   \[1. Profession ▾]  \[2. Primary Goal ▾]  \[3. Destination ▾]  \[Show Routes →]|

+------------------------------------------------------------------------------+

| \[TRUST BAR - 2x2 Grid (Cols 1-4, Cols 5-8)]:                                 |

| \[15,000+ Clients Guided]          \[25+ Countries Covered]                    |

| \[8+ Yrs Licence #869662]          \[98% Approval Rate (MARN 0849170 / RCIC)]  |

+------------------------------------------------------------------------------+

| \[DESTINATIONS - 2-Column Card Grid (Cols 1-4, Cols 5-8) | Gap: 24px]         |

| \[🇨🇦 Canada (38 Routes)]           \[🇦🇺 Australia (18 Routes - MARN 0849170)]  |

| \[🇮🇪 Ireland (18 Routes)]          \[🇬🇧 United Kingdom (21 Routes)]            |

| \[🇳🇿 New Zealand]                  \[🇺🇸 United States (25 Routes)]             |

| \[🇩🇪 Germany \& Europe (Full 8-Col Horizontal Feature Card)]                   |

+------------------------------------------------------------------------------+

| \[DUAL-TRACK LICENSING ENGINE - Stacked 8-Col Diagram + 2-Col Guide Grid]     |

| \[CALCULATORS BENTO - 2x2 Grid (Cols 1-4, Cols 5-8)]                          |

| \[VISAS BY GOAL - 2x3 Grid (Cols 1-4, Cols 5-8)]                              |

| \[ANTI-SCAM PLEDGE + 5-STAGE PROCESS - Stacked 8-Col Cards]                   |

| \[FAQS \& SAMA TOWER CTA BANNER - Full 8 Columns]                              |

| \[FOOTER - 2x3 Column Grid]                                                   |

+------------------------------------------------------------------------------+

```



\---



\### 1.3 Mobile Wireframe (`390px` Viewport · `358px` Container · 4 Columns)



```text

+---------------------------------------+

| 🟢 Licence #869662 · MARN 0849170 \[↗] | (36px Micro-Bar)

+---------------------------------------+

| \[LOGO: GAM]        \[WhatsApp] \[☰ Menu]| (64px Sticky Header)

+---------------------------------------+

| \[HERO - Padding: 40px Top, 48px Bot]  |

| 🛡️ CICC \& OMARA REGULATED IN DUBAI    |

|                                       |

| H1 (40px / Line-height 46px):         |

| Regulated Immigration \&               |

| Licensing Consultants                 |

| in Dubai.                             |

|                                       |

| Body (16px): Coordinating your visa   |

| and statutory registration (NMBI,     |

| NMC, AHPRA, EA, NNAS) together.       |

|                                       |

| +-----------------------------------+ |

| | ⚡ 30-SEC ELIGIBILITY ROUTE FINDER | |

| | 1. Your Profession in UAE:        | |

| | \[ 🩺 Registered Nurse (RN)     ▾ ] | |

| | 2. Primary Goal:                  | |

| | \[ 🔗 Licensing + Work/PR       ▾ ] | |

| | 3. Destination:                   | |

| | \[ 🌍 Compare Best Options      ▾ ] | |

| | \[ Show My Eligible Pathways →   ] | |

| +-----------------------------------+ |

+---------------------------------------+

| \[TRUST GRID - 2x2 Compact Bento]      |

| +-----------------+ +---------------+ |

| | 15,000+ Guided  | | 25+ Countries | |

| +-----------------+ +---------------+ |

| | 8+ Yrs (#869662)| | 98% Approved  | |

| +-----------------+ +---------------+ |

| 🟢 OMARA MARN 0849170 · CICC RCIC     |

+---------------------------------------+

| \[DESTINATIONS - Swipeable Pill Tabs]  |

| \[🇨🇦 Canada ●] \[🇦🇺 Aus] \[🇮🇪 Ire] \[🇬🇧 UK]|

| +-----------------------------------+ |

| | 🇨🇦 CANADA (38 Routes)             | |

| | • Express Entry, PNP, Work, NNAS  | |

| | \[Explore Canada →] \[CRS Calc →]   | |

| +-----------------------------------+ |

| \[View All 7 Destinations Accordion ▾] |

+---------------------------------------+

| \[DUAL-TRACK LICENSING (53 GUIDES)]    |

| H2 (32px): License + Visa Together    |

| \[🩺 Nurses ●] \[👨‍⚕️ Doctors] \[🏗️ Eng]   |

| • Ireland NMBI Guide       \[View →]   |

| • UK NMC Guide             \[View →]   |

| • Australia AHPRA Guide    \[View →]   |

+---------------------------------------+

| \[CALCULATORS - 1-Col Vertical Stack]  |

| \[ 🧮 Canada CRS Score Calculator  → ] |

| \[ 🧮 Australia 189/190 Points     → ] |

| \[ 🧮 Germany Opportunity Card     → ] |

+---------------------------------------+

| \[ANTI-SCAM PLEDGE \& 5-STAGE STEPPER]  |

| \[CLIENT REVIEWS SWIPE CAROUSEL]       |

| \[AEO FAQ ACCORDION (6 Questions)]     |

| \[SAMA TOWER MAP \& OFFICE CARD]        |

| \[MOBILE ACCORDION FOOTER]             |

+=======================================+

| \[STICKY MOBILE BOTTOM CONVERSION BAR] |

| \[ 💬 WhatsApp ] \[ Free Assessment → ] | (Height: 68px, z-index: 50)

+=======================================+

```



\---

\---



\# PAGE 2: DESTINATION COUNTRY HUBS (`/destinations/canada`, `/australia`, `/ireland`, `/united-kingdom`, `/new-zealand`, `/united-states`, `/germany-and-europe`)



\### 2.1 Desktop (`1440px`), Tablet (`768px`) \& Mobile (`390px`) Wireframes



```text

========================================================================================================================

\[DESKTOP 1440px - DESTINATION COUNTRY HUB (EXAMPLE: AUSTRALIA / CANADA)]

\------------------------------------------------------------------------------------------------------------------------

\[BREADCRUMB BAR - Height: 48px | BG: #F8F9FB]: Home  >  Destinations  >  Australia Immigration, Visas \& Licensing

\------------------------------------------------------------------------------------------------------------------------

\[COUNTRY HERO - Padding: 80px Vertical | BG: #FFFFFF]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[Cols 1-7: COUNTRY AUTHORITY HEADER]                                  | | \[Cols 8-12: LIVE 2026 SELECTION PULSE CARD]|

| \[PILL: 🇦🇺 AUSTRALIA · OMARA REGISTERED AGENT: RENU VASHIST (0849170)] | | Card: #0F1538 (Navy) | Border: #CE9E56     |

|                                                                       | | 📊 2026 SKILLSELECT \& STATE PULSE          |

| H1 (64px #101828):                                                    | | • Minimum EOI Baseline:     65 Points      |

| Australia Skilled Migration,                                          | | • Healthcare \& Teaching:    65–75 Points   |

| Visas \& Licensing from Dubai                                          | | • Engineering \& Trades:     80–90 Points   |

|                                                                       | | • Subclass 190 State Boost: +5 Points      |

| \[AEO 40-Word Direct Answer Capsule - BG: #FBF7F0 | Left Border: 4px]  | | • Subclass 491 Regional:    +15 Points     |

| UAE residents under 45 can apply for Australian permanent residence   | | ------------------------------------------ |

| via SkillSelect (Subclasses 189, 190, 491) or employer sponsorship    | | \[GOLD BTN: Calculate Your Aus Points →]    |

| (482/186) after completing a mandatory ANZSCO Skills Assessment.      | | \[Verify OMARA MARN 0849170 on Register ↗]  |

|                                                                       | +--------------------------------------------+

| \[PRIMARY BTN: Check My Australia Eligibility →] \[BTN: 💬 WhatsApp]    |

+-----------------------------------------------------------------------+



========================================================================================================================

\[STICKY ROUTE FILTER BAR - Height: 64px | BG: #F8F9FB | Sticky Top: 80px]

Filter All Routes: \[All (18) ●] \[Direct PR (5)] \[🟢 No Job Offer Needed (4)] \[Employer Work (4)] \[Study/Visit (4)] \[Licensing (7)]

========================================================================================================================



\[SECTION 1: SIDE-BY-SIDE PR \& WORK COMPARISON TABLE (AEO / GEO MATRIX) - Padding: 96px Top, 64px Bottom | BG: #FFFFFF]

H2 (48px): Compare Australia’s Primary Skilled \& Work Visa Pathways

+----------------------+------------------------+--------------------+--------------------+----------------------------+

| Visa Subclass        | Residency Status       | Job Offer Needed?  | Points Boost       | Assessing / Gov Authority  |

+----------------------+------------------------+--------------------+--------------------+----------------------------+

| Subclass 189         | Direct Permanent (PR)  | 🟢 No              | +0 (Min 65 Pts)    | Home Affairs (MLTSSL List) |

| Subclass 190         | Direct Permanent (PR)  | 🟢 No (Offshore)   | +5 State Points    | Home Affairs + State Gov   |

| Subclass 491         | 5-Yr Regional -> 191 PR| 🟢 No              | +15 Regional Pts   | Home Affairs + State/Fam   |

| Subclass 482 / 186   | 4-Yr Work -> Direct PR | 🏢 Yes (Sponsor)   | Exempt from Points | Approved Employer Sponsor  |

+----------------------+------------------------+--------------------+--------------------+----------------------------+



\[SECTION 2: CATEGORIZED ROUTE CARDS GRID - Padding: 64px Bottom | BG: #FFFFFF]

\[3-Column Grid (Cols 1-4, 5-8, 9-12) | Card Radius: 20px | Padding: 32px | Hover: TranslateY(-4px)]

+---------------------------------------+ +---------------------------------------+ +----------------------------------+

| \[Direct PR] \[🟢 No Job Offer]         | | \[Direct PR] \[🏛️ +5 State Points]      | | \[Regional PR] \[🏛️ +15 Points]    |

| H4: Skilled Independent (Subclass 189)| | H4: Skilled Nominated (Subclass 190)  | | H4: Skilled Work Regional (491)  |

| Federal points-tested PR to live and  | | State-nominated PR opening hundreds   | | 5-year regional visa (Perth,     |

| work anywhere in Australia.           | | of STSOL \& MLTSSL occupations.        | | Adelaide, Gold Coast) -> 191 PR. |

| \[View Subclass 189 Requirements →]    | | \[View Subclass 190 Requirements →]    | | \[View Subclass 491 Guide →]      |

+---------------------------------------+ +---------------------------------------+ +----------------------------------+

\*(Note: Zero raw URL debug strings like "Migrate: /services/migrate/..." — 100% clean semantic cards!)\*



========================================================================================================================

\[SECTION 3: STATUTORY PROFESSIONAL LICENSING \& SKILLS ASSESSMENTS IN THIS COUNTRY - Padding: 96px Vertical | BG: #F8F9FB]

H2 (48px): Mandatory Step 1: Skills Assessments \& Licensing in Australia

Sub (18px): Every skilled visa requires a positive assessment from the statutory authority governing your ANZSCO code.

+---------------------------------------+ +---------------------------------------+ +----------------------------------+

| \[🇦🇺 Australia] · \[🩺 Healthcare]      | | \[🇦🇺 Australia] · \[🏗️ Engineering]     | | \[🇦🇺 Australia] · \[🎓 Teaching]   |

| H4: AHPRA, ANMAC \& AMC Registration   | | H4: Engineers Australia (MSA \& CDR)   | | H4: AITSL Teacher Assessment     |

| For Nurses, Doctors, Pharmacists,     | | Washington Accord \& 3-Career-Episode  | | Qualification \& IELTS 7-7-8-8    |

| Radiographers \& Med Lab Scientists.   | | CDR preparation + UAE RSEA points.    | | assessment for school teachers.  |

| \[Read Australia Healthcare Guide →]   | | \[Read Engineers Australia Guide →]    | | \[Read AITSL Teaching Guide →]    |

+---------------------------------------+ +---------------------------------------+ +----------------------------------+



========================================================================================================================

\[SECTION 4: APPLYING FROM DUBAI \& ABU DHABI (LOCAL UAE LOGISTICS) - Padding: 96px Vertical | BG: #FFFFFF]

H2 (48px): Applying from the UAE: Local Verification \& Logistics

\[4-Column Bento (Cols 1-3, 4-6, 7-9, 10-12)]:

1\. \[Proving Tax-Free UAE Income: MOHRE Contracts \& 12-Mo WPS Salary Statements]

2\. \[Transferring DHA (Sheryan), DOH (TAMM) \& MOHAP Good Standing Certificates]

3\. \[UAE Police Clearance (Dubai Police / MOI) \& Home-Country PCCs]

4\. \[VFS Global (Wafi Mall Dubai) Biometrics \& UAE Panel Clinic Medicals (HAP ID)]



========================================================================================================================

\[SECTION 5: COUNTRY FAQS \& PDF CHECKLIST DOWNLOAD BANNER - Padding: 96px Vertical | BG: #F8F9FB]

\------------------------------------------------------------------------------------------------------------------------

\[TABLET 768px ADAPTATION]: Hero stacks (Cols 1-8 Text + Cols 1-8 Pulse Card); Filter Bar horizontally scrollable; Route \& Licensing Cards in 2-Column Grid (Cols 1-4, 5-8); Comparison Table in horizontal scroll container with sticky 1st column.

\[MOBILE 390px ADAPTATION]: Breadcrumb collapses to `← Destinations`; Pulse Card sits directly below H1; Route cards grouped inside collapsible `<details>` Category Accordions (`Permanent Residence (5)`, `Work Visas (4)`, `Licensing (7)`) so mobile users don't scroll through 38–65 cards vertically!

========================================================================================================================

```



\---

\---



\# PAGE 3: SPECIFIC VISA PROGRAM INSIDE PAGE (`/services/migrate/australia/subclass-189`, `/services/migrate/canada/express-entry`, `/services/work/ireland/critical-skills`, `/services/work/germany-and-europe/germany-opportunity-card`)



\### 3.1 Desktop (`1440px`), Tablet (`768px`) \& Mobile (`390px`) Wireframes



```text

========================================================================================================================

\[DESKTOP 1440px - SPECIFIC VISA PROGRAM INSIDE PAGE (2-COLUMN ASYMMETRIC STICKY SIDEBAR LAYOUT)]

\------------------------------------------------------------------------------------------------------------------------

\[BREADCRUMB]: Home  >  Services  >  Migrate  >  Canada  >  Canada Express Entry from Dubai

\------------------------------------------------------------------------------------------------------------------------

\[PROGRAM HERO - Padding: 64px Vertical | BG: #0F1538 (Sovereign Navy) | Text: #FFFFFF]

\[Badges]: \[🇨🇦 CANADA PR]  \[🟢 NO JOB OFFER REQUIRED]  \[🛡️ REVIEWED BY CICC-LICENSED RCIC · UPDATED OCT 2026]

H1 (56px #FFFFFF): Canada Express Entry from Dubai: CRS, Draws \& FSWP Guide

Sub (20px #D0D5DD): Direct Canadian Permanent Residence through IRCC’s Federal Skilled Worker (FSWP), CEC, and Category-Based Selection rounds.

\[GOLD BTN (#CE9E56): Check My Express Entry Eligibility →]   \[SECONDARY BTN: 🧮 Calculate My Live CRS Score]

========================================================================================================================



\[MAIN CONTENT BODY - Padding: 80px Vertical | BG: #FFFFFF | 12-Column Split: Cols 1-8 Main Content + Cols 9-12 Sticky Sidebar]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[COLS 1-8: DEEP EDITORIAL \& AEO CONTENT STREAM]                       | | \[COLS 9-12: STICKY CONVERSION \& TOOL RAIL] |

|                                                                       | | (Sticky Top: 104px | Spacing Gap: 24px)    |

| \[BLOCK 1: AEO 40-WORD DIRECT ANSWER CAPSULE (BG: #FBF7F0, Gold Bar)]  | |                                            |

| Express Entry is IRCC's points-based system managing FSWP, CEC, and   | | +----------------------------------------+ |

| FSTP permanent residence applications. Offshore UAE applicants must   | | | 🧮 WIDGET 1: QUICK CRS / POINTS CHECK  | |

| first score 67/100 on the FSWP grid (CLB 7 + ECA) before ranking out  | | | Card: #F8F9FB | Border: 1px #CE9E56    | |

| of 1,200 CRS points for general, French (435), or category draws.     | | |                                        | |

|                                                                       | | | Test how your age, degree, UAE         | |

| \[Spacing-6: 48px]                                                     | | | experience \& IELTS/TEF score rank in   | |

| H2 (36px): Express Entry at a Glance (Official 2026 Key Facts)        | | | October 2026 draws.                    | |

| +-------------------------------+-----------------------------------+ | | |                                        | |

| | Official Decision Authority   | IRCC (Government of Canada)       | | | | \[Open Interactive CRS Calculator →]    | |

| | Stage 1 Entry Prerequisite    | 67 / 100 FSWP Points + CLB 7 + ECA| | | +----------------------------------------+ |

| | Stage 2 Pool Ranking          | CRS Score out of 1,200 Points     | | |                                            |

| | Oct 2026 Draw Benchmarks      | French: 435 | Healthcare/STEM: \~450| | | +----------------------------------------+ |

| | Standard Processing Time      | 6 Months from e-APR Submission    | | | | 🛡️ WIDGET 2: SPEAK TO OUR REGULATED    | |

| | Authorised Representation     | CICC-Licensed RCICs (Dubai Office)| | | |    CANADA DESK IN DUBAI                | |

| +-------------------------------+-----------------------------------+ | | | Card: #1D265C (Navy) | Text: #FFFFFF   | |

|                                                                       | | |                                        | |

| \[Spacing-6: 48px]                                                     | | | • CICC-Licensed RCIC Representation    | |

| H2 (36px): How the Two-Stage Selection Process Works                  | | | • NOC 2021 \& TEER Duty Verification    | |

| \[2-Card Visual Comparison: Stage 1 (67/100 FSWP) vs Stage 2 (CRS)]    | | | • PNP (+600 Pts) Multi-Province Check  | |

|                                                                       | | |                                        | |

| \[Spacing-6: 48px]                                                     | | | \[GOLD BTN: Start 3-Min Assessment →]   | |

| H2 (36px): 2026 Draw Realities: General vs. Category \& PNP Draws      | | | \[WHATSAPP: +971 52 318 2410]           | |

| \[Breakdown of French Draws (435), Healthcare, STEM/AI, Trades \& PNP]  | | | 📍 Sama Tower, Office 605, SZR, Dubai   | |

|                                                                       | | +----------------------------------------+ |

| \[Spacing-6: 48px]                                                     | |                                            |

| H2 (36px): Working in a Regulated Profession? (Dual-Track Pairing)    | | +----------------------------------------+ |

| \[Horizontal Cards: 🩺 Nurses (NNAS) | 🏗️ Engineers (P.Eng) | 👨‍⚕️ MCC]  | | | 📥 WIDGET 3: FREE PDF CHECKLIST        | |

|                                                                       | | | Download our 8-Page Canada Express     | |

| \[Spacing-6: 48px]                                                     | | | Entry Document Checklist for UAE Expats| |

| H2 (36px): UAE Resident Document Checklist (ECA, IELTS, PCC, Funds)   | | | \[Download Free PDF Checklist →]        | |

|                                                                       | | +----------------------------------------+ |

| \[Spacing-6: 48px]                                                     | +--------------------------------------------+

| H2 (36px): What If Your CRS Score Is Below 480? (Backup Routes)       |

| \[2 Cards: Provincial Nominee Programs (+600 Pts) | Ireland / Aus PR]  |

|                                                                       |

| \[Spacing-6: 48px]                                                     |

| H2 (36px): Frequently Asked Questions (Schema-Backed Accordion)       |

+-----------------------------------------------------------------------+

\------------------------------------------------------------------------------------------------------------------------

\[TABLET 768px \& MOBILE 390px ADAPTATION]:

• On Tablet/Mobile, the 2-column layout collapses into a single vertical stream.

• Widget 1 (Calculator Callout) injects automatically right after the Key Facts Table (Section 2) so mobile readers don't have to scroll to the bottom of the page to see the calculator!

• Persistent Sticky Bottom Bar (`\[ 💬 WhatsApp ] \[ Check Eligibility → ]`) remains anchored at the bottom of the mobile viewport.

========================================================================================================================

```



\---

\---



\# PAGE 4: INSIDE PROFESSIONAL LICENSING PAGE (`/services/licensing-registration/ireland/nursing-nmbi`, `/australia/engineering-ea`, `/uk/nursing-nmc`, `/ireland/medical-radiation` — All 53 Pages)



\### 4.1 Desktop (`1440px`), Tablet (`768px`) \& Mobile (`390px`) Wireframes



```text

========================================================================================================================

\[DESKTOP 1440px - INSIDE PROFESSIONAL LICENSING PAGE (MASTER TEMPLATE FOR ALL 53 GUIDES)]

\------------------------------------------------------------------------------------------------------------------------

\[BREADCRUMB]: Home  >  Professional Licensing  >  Ireland  >  Ireland Nursing Registration (NMBI)

\------------------------------------------------------------------------------------------------------------------------

\[DUAL-TRACK LICENSING HERO - Padding: 64px Vertical | BG: #FFFFFF | Border-Bottom: 1px #E4E7EC]

\[Properly Spaced Badges (Flex Gap: 8px - Fixes Concatenation Bug!)]:

\[ 🇮🇪 IRELAND ]  ·  \[ 🩺 NURSING \& MIDWIFERY ]  ·  \[ 🔗 PAIRED VISA: AWS -> CRITICAL SKILLS -> STAMP 4 ]

H1 (56px #101828): Ireland Nursing Registration (NMBI) \& Healthcare Visa Pathway from the UAE

Sub (20px #667085): Complete step-by-step guide for UAE B.Sc. Nurses on MyNMBI Overseas Recognition (G3), DHA/DOH/MOHAP Good Standing transfers, RCSI Aptitude Test/Adaptation, and Irish work visa sponsorship.

\[PRIMARY BTN (#1D265C): Check My Nursing Eligibility (3 Mins) →]   \[WHATSAPP BTN: 💬 Message Healthcare Licensing Desk]

========================================================================================================================



\[MAIN CONTENT + STICKY READINESS SIDEBAR - Padding: 80px Vertical | BG: #FFFFFF | Cols 1-8 Main + Cols 9-12 Sticky Rail]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[COLS 1-8: STATUTORY LICENSING \& VISA SEQUENCING CONTENT]             | | \[COLS 9-12: INTERACTIVE 15-SECOND          |

|                                                                       | |  LICENSING READINESS CHECKER (STICKY)]     |

| H2 (36px): Statutory Authority \& Exam Quick-Facts Matrix (2026)       | | Card: #F8F9FB | Border: 2px Solid #CE9E56  |

| \*(Populated from Master Regulatory Matrix - Zero "See state or        | | Radius: 20px | Padding: 32px               |

|   provincial regulator" bugs!)\*                                       | |                                            |

| +-------------------------------+-----------------------------------+ | | H4 (20px): Check Your Readiness Score      |

| | Statutory Regulator           | Nursing \& Midwifery Board (NMBI)  | | | Tick what you already hold:                |

| | Overseas Assessment Track     | Directive 2005/36/EC — Group 3    | | |                                            |

| | Academic \& Clinical Rule      | B.Sc. Nursing + Post-Reg Exp      | | | \[☑] Degree / Diploma in this field         |

| | English Language Standard     | IELTS 7.0 (6.5 R/W) OR OET B/C+   | | | \[☑] Active UAE License (DHA/DOH/MOH/Eng)   |

| | Compensation Measure          | 6–12 Wk Adaptation OR RCSI Test   | | | \[☑] 2+ Years Post-Qualification Exp        |

| | Paired Visa \& Residency Route | AWS -> Critical Skills -> Stamp 4 | | | \[☐] IELTS / OET / PTE Completed            |

| +-------------------------------+-----------------------------------+ | | \[☐] Good Standing Certificate Requested    |

|                                                                       | |                                            |

| \[Spacing-6: 48px]                                                     | | Readiness Progress:                        |

| H2 (36px): 5-Stage Sequenced Timeline (Registration + Visa)           | | \[████████████░░░░░░ 60% Ready — Eligible!] |

| +-------------------------------------------------------------------+ | |                                            |

| | \[1. MyNMBI G3 Qualification Recognition \& Transcript Verification]| | | "You can start Stage 1 Recognition BEFORE  |

| | \[2. NMBI Decision Letter Issued (Valid 12 Months)]                | | |  sitting your IELTS/OET exam!"             |

| | \[3. IELTS/OET Completion \& Irish Employer Interview]              | | |                                            |

| | \[4. Atypical Working Scheme (AWS) Entry Visa via VFS Dubai]       | | | \[PRIMARY BTN (#1D265C):                    |

| | \[5. RCSI Aptitude / Adaptation -> Active PIN -> Critical Skills]  | | |  Get My Step-by-Step Licensing Plan → ]    |

| +-------------------------------------------------------------------+ | |                                            |

|                                                                       | | \[💬 Send My Profile on WhatsApp]           |

| \[Spacing-6: 48px]                                                     | +--------------------------------------------+

| H2 (36px): UAE-Specific Requirement: DHA, DOH \& MOHAP Good Standing   |

| \[3-Card Row: 🏥 Dubai DHA Sheryan | 🏥 Abu Dhabi DOH TAMM | 🏥 MOHAP] |

|                                                                       |

| \[Spacing-6: 48px]                                                     |

| H2 (36px): Visa \& Family Reunification Progression                    |

| \[Explaining Spouse Stamp 1G full work rights \& 21-month Stamp 4 PR]   |

|                                                                       |

| \[Spacing-6: 48px]                                                     |

| H2 (36px): Compare This Profession Across Other Countries             |

| \*(Cleanly Spaced Cross-Link Cards - Fixes "AustraliaAustralia" Bug)\*  |

| +-----------------------------------+ +-----------------------------+ |

| | \[🇬🇧 UK] · \[🩺 Nursing \& Midwifery]| | \[🇦🇺 Australia] · \[🩺 Nursing]| |

| | UK Nursing Registration — NMC     | | Australia Nursing — AHPRA   | |

| | CBT in Dubai + OSCE in the UK     | | OBA / Stream A + Subclass189| |

| +-----------------------------------+ +-----------------------------+ |

|                                                                       |

| \[Spacing-6: 48px]                                                     |

| H2 (36px): Frequently Asked Questions (Schema-Backed Accordion)       |

+-----------------------------------------------------------------------+

\------------------------------------------------------------------------------------------------------------------------

\[MOBILE 390px ADAPTATION]:

• The Interactive 15-Second Readiness Checker (Sticky Sidebar on Desktop) renders immediately after the Quick-Facts Matrix on Mobile (`390px`), giving mobile nurses/doctors/engineers an engaging micro-interaction right on screen 2.

========================================================================================================================

```



\---

\---



\# PAGE 5: INTERACTIVE POINTS CALCULATORS (`/resources/calculators/canada-crs-calculator`, `/australia-points-calculator`, `/opportunity-card-calculator`)



\### 5.1 Desktop (`1440px`), Tablet (`768px`) \& Mobile (`390px`) Wireframes



```text

========================================================================================================================

\[DESKTOP 1440px - INTERACTIVE POINTS CALCULATOR (SPLIT-SCREEN LIVE SCOREBOARD ARCHITECTURE)]

\------------------------------------------------------------------------------------------------------------------------

\[HEADER COMPACT HERO - Padding: 48px Vertical | BG: #F8F9FB | Border-Bottom: 1px #E4E7EC]

\[Badge]: 🧮 INTERACTIVE 2026 POINTS ENGINE · VERIFIED AGAINST OFFICIAL IRCC / HOME AFFAIRS GRIDS

H1 (48px #101828): Canada Express Entry CRS Score Calculator (2026 Rules)

Sub (18px #667085): Calculate your score across Core Human Capital, Spouse Factors, Skill Transferability, and Category Bonuses.

========================================================================================================================



\[CALCULATOR WORKSPACE - Padding: 64px Vertical | BG: #FFFFFF | Cols 1-7 Interactive Inputs + Cols 8-12 Sticky Scoreboard]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[COLS 1-7: STEP-BY-STEP PILL \& SLIDER INPUT CARDS]                    | | \[COLS 8-12: STICKY LIVE SCOREBOARD CARD]   |

|                                                                       | | Card: #0F1538 (Sovereign Navy)             |

| +-------------------------------------------------------------------+ | | Border: 2px Solid #CE9E56 | Radius: 20px   |

| | STEP 1: MARITAL \& SPOUSE STATUS (Card: #F8F9FB, Pad: 32px)        | | | Padding: 32px | Sticky Top: 104px          |

| | \[ Single / No Accompanying Spouse ]  \[ Married / Accompanying ● ] | | |                                            |

| +-------------------------------------------------------------------+ | | YOUR LIVE 2026 CRS SCORE                   |

| \[Spacing-3: 24px]                                                     | | +----------------------------------------+ |

| +-------------------------------------------------------------------+ | | |      442 / 1,200 PTS (JetBrains 56px)  | |

| | STEP 2: YOUR AGE AT APPLICATION                                   | | | +----------------------------------------+ |

| | \[ 18–29 (Max 100/110 pts) ] \[ 30 ] \[ 31 ] \[ 32 ● ] \[ 33 ] \[ 34+ ] | | | • Core Human Capital:            285 pts   |

| +-------------------------------------------------------------------+ | | • Spouse / Partner Factors:       32 pts   |

| \[Spacing-3: 24px]                                                     | | • Skill Transferability:          75 pts   |

| +-------------------------------------------------------------------+ | | • Additional / French Bonus:      50 pts   |

| | STEP 3: HIGHEST EDUCATION (ECA VERIFIED)                          | | | ------------------------------------------ |

| | \[ Bachelor's Degree ] \[ Two or More Degrees ] \[ Master's ● ] \[PhD]| | | LIVE 2026 DRAW CUT-OFF COMPARISON:         |

| +-------------------------------------------------------------------+ | | 🟢 French Category (435):     QUALIFIES!   |

| \[Spacing-3: 24px]                                                     | | 🟡 Healthcare / STEM (\~450):  -8 POINTS    |

| +-------------------------------------------------------------------+ | | 🔴 General / CEC (509+):      NEEDS +600   |

| | STEP 4: OFFICIAL LANGUAGE PROFICIENCY (IELTS / CELPIP / PTE / TEF)| | | ------------------------------------------ |

| | Test Type: \[ IELTS General ● ] \[ CELPIP ] \[ PTE Core ]            | | | 🔓 UNLOCK YOUR SCORE-BOOSTING ROADMAP:     |

| | Listening: \[8.0 ▾] Reading: \[7.5 ▾] Writing: \[7.0 ▾] Speak: \[7.5▾]| | | See how to add +50 to +600 points or check |

| | -> Auto-Converted Badge: \[🟢 CLB 9 Achieved — Transferability Max]| | | if 442 qualifies you for Australia/Ireland.|

| +-------------------------------------------------------------------+ | |                                            |

| \[Spacing-3: 24px]                                                     | | \[Input: Full Name                        ] |

| +-------------------------------------------------------------------+ | | \[Input: UAE WhatsApp (+971...)           ] |

| | STEP 5: SKILLED WORK EXPERIENCE (UAE / FOREIGN \& CANADIAN)        | | | \[GOLD BTN (#CE9E56):                       |

| | Foreign Skilled Experience: \[ None ] \[ 1 Yr ] \[ 2 Yrs ] \[ 3+ Yrs●]| | |  Send My Score \& Booster Plan (WhatsApp)→] |

| +-------------------------------------------------------------------+ | +--------------------------------------------+

+-----------------------------------------------------------------------+

\------------------------------------------------------------------------------------------------------------------------

\[MOBILE 390px ADAPTATION - CRITICAL UX UPGRADE]:

• On Mobile (`390px`), a right-hand sidebar would be pushed to the bottom of the page where users can't see their score changing as they tap!

• Instead, on Mobile we lock a \*\*Compact Floating Live Score Header Bar (`56px` height, `#0F1538` Navy, `top: 64px`)\*\* at the top of the screen:

&#x20; `\[ Live CRS Score: 442 pts (🟢 French Qualifies) ]   \[ Unlock Booster Plan ↓ ]`

&#x20; So every time the user taps an age or IELTS pill on mobile, they watch the number `442` animate upward in real time at the top of their screen!

========================================================================================================================

```



\---

\---



\# PAGE 6: FREE ELIGIBILITY ASSESSMENT WIZARD (`/assessment`) \& CONTACT PAGE (`/contact`)



\### 6.1 Desktop (`1440px`), Tablet (`768px`) \& Mobile (`390px`) Wireframes



```text

========================================================================================================================

\[DESKTOP 1440px - 4-STEP INTERACTIVE ASSESSMENT WIZARD (/assessment)]

\------------------------------------------------------------------------------------------------------------------------

\[DISTRACTION-FREE CONVERSION HEADER - Height: 72px | BG: #FFFFFF | Border-Bottom: 1px #E4E7EC]

\[Logo: Go Abroad Migration]        \[Progress Bar: ████████████████░░░░ 50% (Step 2 of 4)]        \[🔒 SSL \& CICC/OMARA Regulated]

========================================================================================================================



\[WIZARD CONTAINER - Padding: 64px Vertical | BG: #F8F9FB | Cols 1-7 Wizard Card + Cols 8-12 Regulated Trust Sidebar]

+-----------------------------------------------------------------------+ +--------------------------------------------+

| \[COLS 1-7: INTERACTIVE WIZARD CARD (BG: #FFFFFF, Radius: 20px, 40px)] | | \[COLS 8-12: REGULATED TRUST \& OFFICE CARD] |

|                                                                       | | Card: #FFFFFF | Border: 1px #E4E7EC        |

| Eyebrow (13px #A87B38): STEP 2 OF 4 · YOUR PROFESSIONAL PROFILE       | |                                            |

| H2 (36px #101828): Tell Us About Your Occupation \& Experience         | | 🛡️ WHO REVIEWS YOUR ASSESSMENT?            |

| Sub (16px #667085): This helps us check both your points score and    | | • Australian Routes: Renu Vashist          |

| whether your profession requires statutory licensing.                 | |   (OMARA Registered Agent MARN 0849170)    |

|                                                                       | | • Canadian Routes: CICC-Licensed RCICs     |

| 1. Select Your Profession Category (2x3 Tap Cards):                   | | • Licensing Desk: NMBI, NMC, AHPRA, EA     |

| +-----------------------+ +-----------------------+ +---------------+ | | ------------------------------------------ |

| | 🩺 Nurse / Midwife ●  | | 👨‍⚕️ Physician / Doctor| | 🔬 Allied Hlth| | | 📍 PREFER TO MEET IN PERSON?               |

| +-----------------------+ +-----------------------+ +---------------+ | | Sama Tower, 6th Floor, Office 605          |

| | 🏗️ Engineer / Tech    | | 💻 IT / Software / AI | | 💼 Other Prof | | | Sheikh Zayed Road, Trade Center First      |

| +-----------------------+ +-----------------------+ +---------------+ | | Dubai, UAE (Trade Licence: 869662)         |

|                                                                       | | 🚇 3-Min Walk from World Trade Centre Metro|

| 2. Years of Post-Qualification Experience:                            | |                                            |

| \[ < 1 Year ]  \[ 1–2 Years ]  \[ 3–4 Years ● ]  \[ 5–7 Years ]  \[ 8+ ]   | | 📞 Landline: +971 4 575 9314               |

|                                                                       | | 💬 WhatsApp: +971 52 318 2410              |

| 3. Do You Hold an Active UAE License (DHA / DOH / MOHAP / Eng)?       | | ------------------------------------------ |

| \[ Yes — Active UAE License ● ]   \[ No / Not Required for My Role ]    | | ⭐ VERIFIED UAE CLIENT FEEDBACK            |

|                                                                       | | "Clear checklists and realistic timelines  |

| \[Spacing-5: 40px]                                                     | |  from day one." — Samer Sajjad, Dubai      |

| \[SECONDARY BTN: ← Back]       \[PRIMARY BTN (#1D265C): Next Step 3 →]  | +--------------------------------------------+

+-----------------------------------------------------------------------+



\*(Note on Step 4 \& Honeypot Security: Any anti-spam honeypot field MUST have `aria-hidden="true" tabIndex={-1} autoComplete="off"` and `style={{ position: 'absolute', left: '-9999px' }}`—completely fixing the visible `Website` field bug found on your live `/contact` page!)\*

\*(Note on Step 5 Post-Submit Screen: Immediately renders an embedded Calendly / Booking widget so the user locks in their 15-minute phone/Zoom or Sama Tower Office 605 consultation slot on the spot.)\*

========================================================================================================================

```



\---

\---



\## PART 3: SECTION-BY-SECTION VISUAL DIRECTION, ACCESSIBILITY \& DEVELOPER HANDOFF SPECIFICATIONS



\### 3.1 Section-by-Section Visual \& Behavioural Engineering Matrix



| Section | Visual Hierarchy \& Surface Pairing | White Space \& Padding | Trust \& CTA Placement | Animation \& Mobile Adaptation |

| :--- | :--- | :--- | :--- | :--- |

| \*\*1. Top Regulatory Bar \& Sticky Header\*\* | `#0F1538` Deep Navy top bar (`40px`) above a `#FFFFFF` (`92%` opacity + `blur(16px)`) sticky header (`80px`). | `24px` gap between nav items; `16px` gap between right-hand CTAs. | Live verification links (`MARN 0849170 ↗`, `CICC ↗`, `Licence 869662`) visible on every page load. | Header shrinks from `80px` to `64px` on scroll (`200ms ease-out`). On mobile (`390px`), collapses into Logo + WhatsApp Pill + Hamburger Drawer. |

| \*\*2. Split Authority Hero\*\* | `#FFFFFF` canvas with a subtle radial gradient (`radial-gradient(circle at 80% 30%, rgba(206,158,86,0.12), transparent 60%)`). H1 in `64px` `#101828`. | `80px` top, `96px` bottom desktop padding; `32px` between H1 and subheadline; `40px` before CTAs. | Eyebrow pill badge above H1; `56px` Primary Navy button (`#1D265C`) + Secondary WhatsApp button + Right-hand Interactive Route Finder Card. | Page load `fade-up` (`600ms ease-out`). On mobile (`390px`), H1 scales to `40px` and the Interactive Route Finder Card sits immediately below the subheadline. |

| \*\*3. Verified Trust \& Metric Bar\*\* | `#F8F9FB` surface with `1px solid #E4E7EC` top/bottom borders. Numbers in `36px` `JetBrains Mono` (`#1D265C`). | `48px` (`spacing-6`) top/bottom padding; `24px` (`spacing-3`) grid gap between the 4 metric cards. | Footnotes (`1, 2, 3, 4`) hidden inside interactive `(i)` hover/tap tooltips + footer micro-text so they never clutter the hero flow. | Counter animation (`800ms`) on viewport entry. On mobile (`390px`), renders as a compact 2×2 bento grid (`16px` gap). |

| \*\*4. Destination Country Matrix\*\* | `#FFFFFF` canvas; Cards in `#F8F9FB` with `20px` radius, `32px` padding, and `1px solid #E4E7EC` border (hovering to `#CE9E56`). | `120px` (`spacing-10`) vertical padding on desktop; `48px` (`spacing-6`) below H2 header. | Each country card displays its regulator badge (`CICC RCIC`, `OMARA MARN 0849170`, `DETE/ISD`) and dual links (`Explore Hub` + `Calculator`). | Cards lift `translateY(-4px)` on hover (`200ms`). On mobile (`390px`), converts to horizontal swipeable country pill tabs with an accordion fallback. |

| \*\*5. Dual-Track Licensing + Visa Engine\*\* | High-contrast `#0F1538` Sovereign Navy section to create dramatic visual rhythm mid-page. Text in `#FFFFFF`, accents in `#CE9E56`. | `120px` desktop vertical padding; `32px` internal card padding on `#161D4A` elevated dark cards. | Highlights all 53 statutory licensing guides alongside their paired visas, proving unique domain mastery. | Scroll-triggered gold SVG line connects Track 1 (Licensing) and Track 2 (Visa). Mobile uses horizontal scrollable profession pills. |

| \*\*6. Interactive Calculators Bento\*\* | `#F8F9FB` surface; 4 white `#FFFFFF` cards (`Cols 1-3, 4-6, 7-9, 10-12`) with `1px solid rgba(206,158,86,0.35)` gold borders. | `120px` desktop vertical padding; `24px` card gap. | Direct `Calculate Score →` CTAs on all 4 cards, exposing your best tools right on the Homepage. | `500ms` scroll reveal stagger (`100ms` per card). Stacks into a 1-column list on mobile (`390px`). |

| \*\*7. AEO Key-Facts Tables \& FAQs\*\* | `#FFFFFF` canvas; Tables styled with `#F8F9FB` header row, `1px solid #E4E7EC` borders, and `#FBF7F0` gold-tinted highlight column. | `96px` (`spacing-9`) vertical padding; `16px 24px` table cell padding. | Every table includes an explicit `Authorised Representation` and `Official Authority` row. | FAQ accordions expand smoothly (`250ms ease-out`). Tables wrap in `overflow-x: auto` with sticky first column on mobile. |



\---



\### 3.2 WCAG 2.1 AA Accessibility Requirements (Mandatory QA Checklist)

1\. \*\*Color Contrast Ratios:\*\*

&#x20;  \* `#101828` (Text Primary) on `#FFFFFF` (Background) = \*\*17.4 : 1\*\* (Passes WCAG AAA).

&#x20;  \* `#667085` (Text Secondary) on `#FFFFFF` = \*\*4.83 : 1\*\* (Passes WCAG AA).

&#x20;  \* `#FFFFFF` on `#1D265C` (Primary Navy Button) = \*\*12.6 : 1\*\* (Passes WCAG AAA).

&#x20;  \* `#101828` on `#CE9E56` (Secondary Gold Button) = \*\*7.8 : 1\*\* (Passes WCAG AAA — \*Never place white text `#FFFFFF` on `#CE9E56` gold, as `#FFFFFF` on `#CE9E56` is only 2.2:1 and fails WCAG!\* Always use `#101828` dark ink on `#CE9E56` gold backgrounds, and `#A87B38` dark gold when using gold text on `#FFFFFF`).

2\. \*\*Screen Reader \& Crawler Hygiene (Fixing Current Live Bugs):\*\*

&#x20;  \* All `lucide-react` icons must include `aria-hidden="true"`.

&#x20;  \* All card badges (`Country` · `Profession`) must be wrapped in separate `<span className="badge">` elements with an explicit space or middot (`{" · "}`) so screen readers and Googlebot never read `AustraliaAustralia` or `calculateCanada CRS Calculator`.

&#x20;  \* The anti-spam honeypot field on `/contact` (`name="website"`) must include `aria-hidden="true" tabIndex={-1} autoComplete="off"` and off-screen positioning.

3\. \*\*Keyboard \& Focus Navigation:\*\*

&#x20;  \* All interactive cards, custom dropdowns, calculator pills, and FAQ accordions must be operable via `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Arrow` keys, displaying a highly visible `2px solid #CE9E56` (`outline-offset: 2px`) focus ring.



\---



\### 3.3 Developer Handoff Specifications (`tailwind.config.ts` Drop-In)



Your frontend engineer can drop this exact configuration directly into `tailwind.config.ts` in your Next.js repository to instantiate every token, font scale, shadow, and animation defined in this blueprint:



```typescript

// tailwind.config.ts — Go Abroad Migration GAM-Core v3.0

import type { Config } from "tailwindcss";



const config: Config = {

&#x20; content: \[

&#x20;   "./app/\*\*/\*.{js,ts,jsx,tsx,mdx}",

&#x20;   "./components/\*\*/\*.{js,ts,jsx,tsx,mdx}",

&#x20; ],

&#x20; theme: {

&#x20;   container: {

&#x20;     center: true,

&#x20;     padding: {

&#x20;       DEFAULT: "1rem",    // 16px on Mobile (390px -> 358px container)

&#x20;       md: "2rem",         // 32px on Tablet (768px -> 704px container)

&#x20;       xl: "5rem",         // 80px on Desktop (1440px -> 1280px container)

&#x20;     },

&#x20;     screens: {

&#x20;       sm: "390px",

&#x20;       md: "768px",

&#x20;       xl: "1440px",

&#x20;     },

&#x20;   },

&#x20;   extend: {

&#x20;     colors: {

&#x20;       primary: {

&#x20;         DEFAULT: "#1D265C",

&#x20;         900: "#0F1538",

&#x20;         800: "#161D4A",

&#x20;         600: "#2B377A",

&#x20;         100: "#E8EBF5",

&#x20;         50: "#F3F5FA",

&#x20;       },

&#x20;       secondary: {

&#x20;         DEFAULT: "#CE9E56",

&#x20;         700: "#A87B38",

&#x20;         600: "#BA8C46",

&#x20;         200: "#F3E6D0",

&#x20;         50: "#FBF7F0",

&#x20;       },

&#x20;       background: "#FFFFFF",

&#x20;       surface: {

&#x20;         DEFAULT: "#F8F9FB",

&#x20;         hover: "#F1F3F7",

&#x20;       },

&#x20;       text: {

&#x20;         primary: "#101828",

&#x20;         secondary: "#667085",

&#x20;         muted: "#98A2B3",

&#x20;       },

&#x20;       border: {

&#x20;         subtle: "#E4E7EC",

&#x20;         strong: "#D0D5DD",

&#x20;       },

&#x20;       success: {

&#x20;         DEFAULT: "#12B76A",

&#x20;         bg: "#ECFDF3",

&#x20;         text: "#027A48",

&#x20;       },

&#x20;       warning: {

&#x20;         DEFAULT: "#F79009",

&#x20;         bg: "#FFFAEB",

&#x20;         text: "#B54708",

&#x20;       },

&#x20;       error: {

&#x20;         DEFAULT: "#F04438",

&#x20;         bg: "#FEF3F2",

&#x20;         text: "#B42318",

&#x20;       },

&#x20;     },

&#x20;     fontFamily: {

&#x20;       heading: \["var(--font-plus-jakarta)", "sans-serif"],

&#x20;       sans: \["var(--font-inter)", "sans-serif"],

&#x20;       mono: \["var(--font-jetbrains-mono)", "monospace"],

&#x20;     },

&#x20;     fontSize: {

&#x20;       "h1-desktop": \["64px", { lineHeight: "1.12", letterSpacing: "-0.025em", fontWeight: "700" }],

&#x20;       "h1-mobile":  \["40px", { lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "700" }],

&#x20;       "h2-desktop": \["48px", { lineHeight: "1.18", letterSpacing: "-0.02em",  fontWeight: "700" }],

&#x20;       "h2-mobile":  \["32px", { lineHeight: "1.20", letterSpacing: "-0.02em",  fontWeight: "700" }],

&#x20;       "h3-desktop": \["36px", { lineHeight: "1.25", letterSpacing: "-0.015em", fontWeight: "600" }],

&#x20;       "h3-mobile":  \["24px", { lineHeight: "1.25", letterSpacing: "-0.015em", fontWeight: "600" }],

&#x20;       "h4-desktop": \["28px", { lineHeight: "1.30", letterSpacing: "-0.01em",  fontWeight: "600" }],

&#x20;       "h4-mobile":  \["20px", { lineHeight: "1.30", letterSpacing: "-0.01em",  fontWeight: "600" }],

&#x20;       "body-desktop": \["18px", { lineHeight: "1.65" }],

&#x20;       "body-mobile":  \["16px", { lineHeight: "1.65" }],

&#x20;       "small-desktop": \["16px", { lineHeight: "1.50" }],

&#x20;       "small-mobile":  \["14px", { lineHeight: "1.50" }],

&#x20;     },

&#x20;     spacing: {

&#x20;       "1": "8px",

&#x20;       "2": "16px",

&#x20;       "3": "24px",

&#x20;       "4": "32px",

&#x20;       "5": "40px",

&#x20;       "6": "48px",

&#x20;       "7": "64px",

&#x20;       "8": "80px",

&#x20;       "9": "96px",

&#x20;       "10": "120px",

&#x20;     },

&#x20;     borderRadius: {

&#x20;       btn: "12px",

&#x20;       card: "20px",

&#x20;     },

&#x20;     boxShadow: {

&#x20;       btn: "0 10px 30px rgba(0, 0, 0, 0.12)",

&#x20;       "btn-hover": "0 14px 36px rgba(29, 38, 92, 0.22)",

&#x20;       card: "0 12px 32px -4px rgba(16, 24, 40, 0.06), 0 4px 12px -2px rgba(16, 24, 40, 0.03)",

&#x20;       "card-hover": "0 20px 40px -8px rgba(29, 38, 92, 0.12)",

&#x20;     },

&#x20;     transitionDuration: {

&#x20;       hover: "200ms",

&#x20;       reveal: "500ms",

&#x20;       load: "600ms",

&#x20;       counter: "800ms",

&#x20;     },

&#x20;   },

&#x20; },

&#x20; plugins: \[],

};



export default config;

```

