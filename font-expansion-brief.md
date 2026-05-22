# Font Expansion Brief — fontpaste.net

> **Brief for an implementing AI agent.** Self-contained. Read all of it before writing code.

---

## 1. Background

`fontpaste.net` is a Next.js 16 + Tailwind 4 site that converts ASCII text into Unicode "fancy fonts" (𝗯𝗼𝗹𝗱, 𝘪𝘵𝘢𝘭𝘪𝘤, etc.) for use on Instagram / Discord / TikTok bios.

The conversion logic lives in **one file**: `lib/textConverters.ts`. Each font is a `TextStyle` object with a `name`, `slug`, `description`, and a `convert(text: string) => string` function. The homepage and per-font landing pages all read from the exported `textStyles` array.

The site currently ships **10 fonts**. Competitor `fontpaste.com` ships ~94 (most of which render as boxes on Discord/IG and are noise). The goal is to reach **~30 high-quality fonts** that actually render on the major target platforms — enough to look rich on the Product Hunt launch screenshots, without the long tail of broken Unicode that competitors suffer from.

## 2. Scope

**In scope:**
- Add new entries to `unicodeMaps` and `textStyles` in `lib/textConverters.ts`.
- Each new font must have a unique `slug` and a clear `name` and `description`.

**Out of scope (do NOT do):**
- Do **not** create new pages under `app/`. The new fonts will surface automatically on the homepage via the `textStyles` array.
- Do **not** modify `components/Header.tsx`, `components/Footer.tsx`, `app/sitemap.ts`, or any per-font landing page. Adding 20 fonts to header nav would break the layout.
- Do **not** rename or change any existing font's `slug`. Existing slugs (`bold`, `italic`, `cursive`, `gothic`, `bubble`, `vaporwave`, `small`, `upsideDown`, `strikethrough`, `underline`) are referenced by routes and must remain stable.
- Do **not** change `convertWithMap`, `getStyleBySlug`, `getAllStyles`, or the `TextStyle` interface.
- Do **not** touch any other file unless explicitly noted in §6.

## 3. Current state (already implemented — leave alone)

| Slug | Name | Sample |
|---|---|---|
| `bold` | Bold | 𝗮𝗯𝗰 (Math Sans Bold — note: slug says "bold" but glyphs are sans-bold) |
| `italic` | Italic | 𝘢𝘣𝘤 (Math Sans Italic) |
| `cursive` | Cursive | 𝓪𝓫𝓬 (Math Bold Script) |
| `gothic` | Gothic | 𝖆𝖇𝖈 (Math Bold Fraktur) |
| `bubble` | Bubble | ⓐⓑⓒ |
| `vaporwave` | Vaporwave | ａｂｃ |
| `small` | Small Text | ᵃᵇᶜ |
| `upsideDown` | Upside Down | ɐqɔ |
| `strikethrough` | Strikethrough | a̶b̶c̶ |
| `underline` | Underline | a̲b̲c̲ |

## 4. Fonts to add

Add the following **20 new fonts**, in the listed order, to bring the total from 10 → 30.

For each font:
1. Add a new entry to the `unicodeMaps` object (if it uses a character map) OR write an inline `convert` function (for diacritic-based / decoration-based styles).
2. Add a corresponding entry to the `textStyles` array, in the same order as listed below (append after the existing 10).

### 4.1 Mapping-based fonts (12)

For each of these, add a new key under `unicodeMaps` and use `convertWithMap`.

⚠️ **Critical correctness rule:** Copy the character strings **exactly** from this document. Several Unicode math blocks have "holes" where the canonical letter lives elsewhere in BMP (e.g. ℎ, ℂ, ℍ, ℕ, ℙ, ℚ, ℝ, ℤ, ℬ, ℰ, ℱ, ℋ, ℐ, ℒ, ℳ, ℛ, ℯ, ℊ, ℴ, ℭ, ℌ, ℑ, ℜ, ℨ). Do **not** "fix" these by using the missing surrogate — that produces tofu (□) on most platforms.

| # | Slug | Name | Description |
|---|---|---|---|
| 1 | `serifBold` | Serif Bold | Classic serif bold (𝐚𝐛𝐜) |
| 2 | `serifItalic` | Serif Italic | Classic serif italic (𝑎𝑏𝑐) |
| 3 | `serifBoldItalic` | Serif Bold Italic | Serif bold italic (𝒂𝒃𝒄) |
| 4 | `sansBoldItalic` | Sans Bold Italic | Sans-serif bold italic (𝙖𝙗𝙘) |
| 5 | `script` | Script | Elegant script, non-bold (𝒶𝒷𝒸) |
| 6 | `fraktur` | Fraktur | Thin gothic / Fraktur (𝔞𝔟𝔠) |
| 7 | `doubleStruck` | Double Struck | Blackboard / hollow letters (𝕒𝕓𝕔) |
| 8 | `monospace` | Monospace | Code / typewriter style (𝚊𝚋𝚌) |
| 9 | `squared` | Squared | Outlined boxed letters (🄰🄱🄲) |
| 10 | `negativeSquared` | Negative Squared | Solid black boxed letters (🅰🅱🅲) |
| 11 | `parenthesized` | Parenthesized | Letters in parentheses (⒜⒝⒞) |
| 12 | `smallCaps` | Small Caps | Uppercase-looking small caps (ᴀʙᴄ) |

#### Exact character maps

Copy these strings exactly. Each map covers `a–z` and `A–Z`. Where a digit row is provided, copy it too. Use the existing `bold` entry as a syntax template.

**`serifBold`** (Mathematical Bold, U+1D400 block)
```
A-Z: 𝐀 𝐁 𝐂 𝐃 𝐄 𝐅 𝐆 𝐇 𝐈 𝐉 𝐊 𝐋 𝐌 𝐍 𝐎 𝐏 𝐐 𝐑 𝐒 𝐓 𝐔 𝐕 𝐖 𝐗 𝐘 𝐙
a-z: 𝐚 𝐛 𝐜 𝐝 𝐞 𝐟 𝐠 𝐡 𝐢 𝐣 𝐤 𝐥 𝐦 𝐧 𝐨 𝐩 𝐪 𝐫 𝐬 𝐭 𝐮 𝐯 𝐰 𝐱 𝐲 𝐳
0-9: 𝟎 𝟏 𝟐 𝟑 𝟒 𝟓 𝟔 𝟕 𝟖 𝟗
```

**`serifItalic`** (Mathematical Italic; note `h` → `ℎ`)
```
A-Z: 𝐴 𝐵 𝐶 𝐷 𝐸 𝐹 𝐺 𝐻 𝐼 𝐽 𝐾 𝐿 𝑀 𝑁 𝑂 𝑃 𝑄 𝑅 𝑆 𝑇 𝑈 𝑉 𝑊 𝑋 𝑌 𝑍
a-z: 𝑎 𝑏 𝑐 𝑑 𝑒 𝑓 𝑔 ℎ 𝑖 𝑗 𝑘 𝑙 𝑚 𝑛 𝑜 𝑝 𝑞 𝑟 𝑠 𝑡 𝑢 𝑣 𝑤 𝑥 𝑦 𝑧
```

**`serifBoldItalic`** (Mathematical Bold Italic)
```
A-Z: 𝑨 𝑩 𝑪 𝑫 𝑬 𝑭 𝑮 𝑯 𝑰 𝑱 𝑲 𝑳 𝑴 𝑵 𝑶 𝑷 𝑸 𝑹 𝑺 𝑻 𝑼 𝑽 𝑾 𝑿 𝒀 𝒁
a-z: 𝒂 𝒃 𝒄 𝒅 𝒆 𝒇 𝒈 𝒉 𝒊 𝒋 𝒌 𝒍 𝒎 𝒏 𝒐 𝒑 𝒒 𝒓 𝒔 𝒕 𝒖 𝒗 𝒘 𝒙 𝒚 𝒛
```

**`sansBoldItalic`** (Mathematical Sans-Serif Bold Italic)
```
A-Z: 𝘼 𝘽 𝘾 𝘿 𝙀 𝙁 𝙂 𝙃 𝙄 𝙅 𝙆 𝙇 𝙈 𝙉 𝙊 𝙋 𝙌 𝙍 𝙎 𝙏 𝙐 𝙑 𝙒 𝙓 𝙔 𝙕
a-z: 𝙖 𝙗 𝙘 𝙙 𝙚 𝙛 𝙜 𝙝 𝙞 𝙟 𝙠 𝙡 𝙢 𝙣 𝙤 𝙥 𝙦 𝙧 𝙨 𝙩 𝙪 𝙫 𝙬 𝙭 𝙮 𝙯
```

**`script`** (Mathematical Script; many letters use BMP exceptions — copy carefully)
```
A-Z: 𝒜 ℬ 𝒞 𝒟 ℰ ℱ 𝒢 ℋ ℐ 𝒥 𝒦 ℒ ℳ 𝒩 𝒪 𝒫 𝒬 ℛ 𝒮 𝒯 𝒰 𝒱 𝒲 𝒳 𝒴 𝒵
a-z: 𝒶 𝒷 𝒸 𝒹 ℯ 𝒻 ℊ 𝒽 𝒾 𝒿 𝓀 𝓁 𝓂 𝓃 ℴ 𝓅 𝓆 𝓇 𝓈 𝓉 𝓊 𝓋 𝓌 𝓍 𝓎 𝓏
```

**`fraktur`** (Mathematical Fraktur; uses BMP exceptions ℭ ℌ ℑ ℜ ℨ)
```
A-Z: 𝔄 𝔅 ℭ 𝔇 𝔈 𝔉 𝔊 ℌ ℑ 𝔍 𝔎 𝔏 𝔐 𝔑 𝔒 𝔓 𝔔 ℜ 𝔖 𝔗 𝔘 𝔙 𝔚 𝔛 𝔜 ℨ
a-z: 𝔞 𝔟 𝔠 𝔡 𝔢 𝔣 𝔤 𝔥 𝔦 𝔧 𝔨 𝔩 𝔪 𝔫 𝔬 𝔭 𝔮 𝔯 𝔰 𝔱 𝔲 𝔳 𝔴 𝔵 𝔶 𝔷
```

**`doubleStruck`** (Mathematical Double-Struck; uses BMP exceptions ℂ ℍ ℕ ℙ ℚ ℝ ℤ; includes digits)
```
A-Z: 𝔸 𝔹 ℂ 𝔻 𝔼 𝔽 𝔾 ℍ 𝕀 𝕁 𝕂 𝕃 𝕄 ℕ 𝕆 ℙ ℚ ℝ 𝕊 𝕋 𝕌 𝕍 𝕎 𝕏 𝕐 ℤ
a-z: 𝕒 𝕓 𝕔 𝕕 𝕖 𝕗 𝕘 𝕙 𝕚 𝕛 𝕜 𝕝 𝕞 𝕟 𝕠 𝕡 𝕢 𝕣 𝕤 𝕥 𝕦 𝕧 𝕨 𝕩 𝕪 𝕫
0-9: 𝟘 𝟙 𝟚 𝟛 𝟜 𝟝 𝟞 𝟟 𝟠 𝟡
```

**`monospace`** (Mathematical Monospace; includes digits)
```
A-Z: 𝙰 𝙱 𝙲 𝙳 𝙴 𝙵 𝙶 𝙷 𝙸 𝙹 𝙺 𝙻 𝙼 𝙽 𝙾 𝙿 𝚀 𝚁 𝚂 𝚃 𝚄 𝚅 𝚆 𝚇 𝚈 𝚉
a-z: 𝚊 𝚋 𝚌 𝚍 𝚎 𝚏 𝚐 𝚑 𝚒 𝚓 𝚔 𝚕 𝚖 𝚗 𝚘 𝚙 𝚚 𝚛 𝚜 𝚝 𝚞 𝚟 𝚠 𝚡 𝚢 𝚣
0-9: 𝟶 𝟷 𝟸 𝟹 𝟺 𝟻 𝟼 𝟽 𝟾 𝟿
```

**`squared`** (Squared Latin Capital Letter A–Z, U+1F130). No lowercase variant exists — map both cases to the same squared capital.
```
A-Z & a-z: 🄰 🄱 🄲 🄳 🄴 🄵 🄶 🄷 🄸 🄹 🄺 🄻 🄼 🄽 🄾 🄿 🅀 🅁 🅂 🅃 🅄 🅅 🅆 🅇 🅈 🅉
```

**`negativeSquared`** (Negative Squared Latin Capital Letter A–Z, U+1F170). Map both cases to the same negative squared capital.
```
A-Z & a-z: 🅰 🅱 🅲 🅳 🅴 🅵 🅶 🅷 🅸 🅹 🅺 🅻 🅼 🅽 🅾 🅿 🆀 🆁 🆂 🆃 🆄 🆅 🆆 🆇 🆈 🆉
```

**`parenthesized`** (Parenthesized Latin Small Letter a–z, U+249C). Lowercase only in Unicode — map A–Z to the same parenthesized lowercase.
```
A-Z & a-z: ⒜ ⒝ ⒞ ⒟ ⒠ ⒡ ⒢ ⒣ ⒤ ⒥ ⒦ ⒧ ⒨ ⒩ ⒪ ⒫ ⒬ ⒭ ⒮ ⒯ ⒰ ⒱ ⒲ ⒳ ⒴ ⒵
```

**`smallCaps`** (IPA small caps; f→ꜰ, q→ǫ, s→s, x→x are deliberate — there is no proper small cap for s/x in Unicode). Map both lowercase a–z and uppercase A–Z to the small-cap form.
```
A-Z & a-z: ᴀ ʙ ᴄ ᴅ ᴇ ꜰ ɢ ʜ ɪ ᴊ ᴋ ʟ ᴍ ɴ ᴏ ᴘ ǫ ʀ s ᴛ ᴜ ᴠ ᴡ x ʏ ᴢ
```

### 4.2 Function-based fonts (8)

These do not use `convertWithMap`. Implement them with an inline `convert` arrow function on the `TextStyle` entry, following the same pattern as the existing `strikethrough` / `underline` entries.

| # | Slug | Name | Description | Implementation |
|---|---|---|---|---|
| 13 | `wideSpaced` | Wide Spaced | Letters separated by spaces (`h e l l o`) | `text.split('').join(' ')` |
| 14 | `doubleUnderline` | Double Underline | Two underline marks (a̳b̳c̳) | append combining U+0333 to each char: `text.split('').map(c => c + '̳').join('')` |
| 15 | `slashThrough` | Slash Through | Diagonal slash through letters (a̸b̸c̸) | append combining U+0338: `text.split('').map(c => c + '̸').join('')` |
| 16 | `dotAbove` | Dotted | Dot above each letter (ȧḃċ) | append combining U+0307: `text.split('').map(c => c + '̇').join('')` |
| 17 | `tildeStrike` | Wavy Strike | Wavy line through letters (a̴b̴c̴) | append combining U+0334: `text.split('').map(c => c + '̴').join('')` |
| 18 | `starBorder` | Star Border | Stars between letters (★h★e★l★l★o★) | `'★' + text.split('').join('★') + '★'` |
| 19 | `heartBorder` | Heart Border | Hearts between letters (♥h♥e♥l♥l♥o♥) | `'♥' + text.split('').join('♥') + '♥'` |
| 20 | `bracketed` | Bracketed | Each letter in JP-style brackets (「h」「e」「l」「l」「o」) | `text.split('').map(c => c === ' ' ? ' ' : '「' + c + '」').join('')` |

## 5. Implementation steps

1. Open `lib/textConverters.ts`.
2. For each font in §4.1, add a new key/value pair to the `unicodeMaps` object. Order the keys in the same order they appear in §4.1.
3. For each font in §4.1, append a new entry to the `textStyles` array using the `convertWithMap(text, unicodeMaps.<slug>)` pattern.
4. For each font in §4.2, append a new entry to `textStyles` with an inline `convert` function as specified.
5. Maintain the order of new entries in §4.1, §4.2 — new fonts must appear after the 10 existing fonts.
6. Do not edit any other file.

## 6. File checklist

| File | Action |
|---|---|
| `lib/textConverters.ts` | **Edit** (add ~12 keys to `unicodeMaps`, append 20 entries to `textStyles`) |
| Anything else | **Do not touch** |

## 7. Acceptance criteria

A reviewer will check the following. All must pass.

1. **Build passes**: `npm run build` completes without TypeScript errors or warnings.
2. **Lint passes**: `npm run lint` is clean.
3. **Count**: `textStyles.length === 30`.
4. **Slug uniqueness**: every entry in `textStyles` has a unique `slug`. The 10 original slugs are unchanged.
5. **Render check** (smoke test by reading `npm run dev` output, or visiting `/` in a browser): every new font card renders a visible converted version of "Hello World" (the homepage preview text). No card shows tofu boxes (□) for typical lowercase a–z.
6. **No regressions**: the 10 original font cards still render exactly as before.
7. **One file only**: `git diff --stat` shows changes only to `lib/textConverters.ts`.
8. **No new pages**: `git status` shows no new files under `app/`.
9. **No mojibake in source**: when you `cat lib/textConverters.ts | head -200`, the characters should display as the intended Unicode glyphs in a UTF-8 terminal, not as escape sequences or `\uXXXX`. Use the literal characters from §4.1, not escape codes (except U+0333 etc. in §4.2 where escape codes are clearer for combining marks).

## 8. Testing notes

- The site uses Next.js 16 with `next dev` (Turbopack). To smoke test, run `npm run dev` and open `http://localhost:3000`. The homepage shows one card per font; all 30 should appear.
- The conversion is pure client-side; there is nothing to deploy or migrate.
- The `description` field on each new `TextStyle` should match what's in §4.1 / §4.2 tables exactly — these strings show up in tooltips / SEO copy.

## 9. Out of scope (explicitly do NOT do)

- Do **not** add a Zalgo / glitch font. Combining-character soup breaks line-height on many surfaces and is a frequent reason for moderation flags.
- Do **not** add "flag emoji" (regional indicator) fonts. They produce country flags, not letters.
- Do **not** add fonts that depend on `cangjie` / CJK / hangul fillers. Render is inconsistent across mobile.
- Do **not** create `/[font]-text-generator` pages for the new fonts in this PR. SEO landing pages will be added in a separate later PR after we see which new fonts get clicked most.
- Do **not** modify `components/TextConverter.tsx`, `components/Header.tsx`, `components/Footer.tsx`, `app/sitemap.ts`, or any `app/**/page.tsx`.
- Do **not** add dependencies. The implementation needs zero new packages.

## 10. Deliverable

A single commit that modifies only `lib/textConverters.ts`, growing `textStyles.length` from 10 to 30, passing `npm run build` and `npm run lint`.

Suggested commit message:

```
Add 20 new font styles (10 → 30 total)

Adds serif bold/italic/bold-italic, sans bold-italic, script, fraktur,
double-struck, monospace, squared, negative squared, parenthesized,
small caps, wide-spaced, double underline, slash-through, dotted,
wavy-strike, star/heart border, and bracketed styles.

All new fonts use combining marks or BMP/SMP Unicode that renders
correctly on Discord, Instagram, and iOS/Android system fonts.
```
