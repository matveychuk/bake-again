# Design system changelog

## 2026-12-12 · Recipe ideas with photographs

Thin crepes, both filled crepes and lightly cured salmon show the same localized
recipe cards before cooking and after the last step. General recommendations
continue below with dishes from other collections.

## 2026-12-10 · Localized homepage previews

The homepage uses Sasha’s clean Napoleon photograph. Shared links show the card
in the page language, with a matching text alternative on Open Graph and Twitter.

## 2026-12-09 · Ingredient guides

Recipe overviews and ingredient lists can link a flour option directly to its preparation guide.

## 2026-11-29 · Mobile collection signup

Readers can subscribe to new recipes directly after the second recipe in a
collection on phones. The inline form uses the existing newsletter for their language.
The shared website form omits the generic unsubscribe note and inline privacy link.

## 2026-11-29 · Browsing between collections

Public collection pages end their recipe list with photo links to other collections.
Design Lab shows the Ukrainian breakfast example using the shared discovery cards.

## 2026-11-28 · Original recipe filling

Profiteroles open with the photographed condensed milk buttercream selected. Its recipe link opens the standalone buttercream card. The same cream selector offers alternatives and restores the original recipe.

## 2026-11-28 · Step photos on phones

Recipe detail and Cook Mode stack step photos vertically at widths up to 560px.
Photos and captions align with the step text inside the standard mobile gutters.
Design Lab shows a single photo and an ordered sequence in both views.

## 2026-11-25 · Timed recipe steps

The Ukrainian carrot cake shows proofing and baking durations beside their step numbers at every width. The step questions example in Design Lab includes this layout.

## 2026-11-24 · Cook Mode completion

Finishing a published recipe shows five stars and a text invitation above four discovery cards. Choosing a star saves an anonymous rating and opens the fields. A photo or comment adds to the same review. The text invitation also opens the fields without a rating. The header arrow returns to the recipe, where the main Cook entry can start the next bake.

## 2026-11-24 · Recipe discovery

Recipe pages show two compact lists of linked food photographs and titles before browsing history. The history heading uses the smaller display size, with the clear action on the homepage. Design Lab includes the production layout in Ukrainian, English and Spanish.

## 2026-11-24 · Tested flour choices

The crinkle cookie recipe and its Design Lab overview show two separately tested flour blends. The ingredient row gives a single weight and the shopping drawer accepts one blend.

## 2026-11-21 · Reel opening

Sasha retired the moving gluten-free stamp. New Reels open on the food in motion and may use a static text label. The pancake v2 package demonstrates the opening and separate profile cover.

## 2026-11-21 · Recipe waitlist in the xanthan article

- Reuse the editorial campaign invitation for a recipe link sent after publication.
  Its landscape format displays the full pancake photograph. Design Lab shows the Pancakes form and its confirmation alongside Panettone.

## 2026-11-19 · Localized lazy varenyky recipe PDF

The existing recipe-step invitation supports a single localized photo recipe. Design Lab shows all three editions. The mobile PDF template includes English and Spanish labels and Latin italic and bold glyphs.

## 2026-11-19 — Crepe story videos

- Use the author’s English and Spanish edits and matching posters in the shared recipe player. Its language label distinguishes on-screen text from the song.

## 2026-11-19 — Newsletter invitations in articles

- The shared newsletter strip accepts contextual copy and fits the article reading width.
  The psyllium example in Design Lab opens the preview form with the same invitation.

## 2026-11-18 — English crepe recipe

- The shared recipe title keeps the gluten-free label together when an English dish name starts with a texture description. The story player can label the original recording in the reader’s language.
- Cook Mode links now use the portion selected in the ingredient panel immediately, including links to individual steps.

## 2026-11-18 — Spanish crepe PDFs

- Localize the shared in-recipe PDF invitation, its two previews, subscription form and success message for Spain.

## 2026-11-18 — Recipe video language

- The Spanish crepe film and its Design Lab example identify the language of the on-screen text and the song separately. The Instagram action identifies the Ukrainian edit.

## 2026-11-18 — Open Cook Mode from any recipe step

- Fill the phone content width with the main Cook button. Extend `RecipeCookEntry`
  with a quiet localized step link, shared by every recipe and Design Lab.
- Open the selected canonical step (including grouped screens) while retaining the
  chosen quantities, cream, completion progress, timer and notes. Revisiting a
  finished recipe does not erase its completed session. Ordinary entry still resumes.
- Keep guest progress and timers in temporary tab storage across native navigation;
  continue to exclude private notes and bake history. Wait for account storage to be
  ready before restoring or writing a cooking session.

## 2026-11-18 — Compact the mobile method heading

- Place the recipe-wide question alongside the method heading on phones and
  show the existing short localized question label, retaining the full accessible
  name. Reuse `RecipeCookEntry`'s heading slot in recipes and the three-language
  Design Lab examples. Cook mode behavior and the primary entry are unchanged.

## 2026-11-18 — Remove the doubled recipe divider

- Remove the inline PDF invitation's bottom rule and bottom margin; retain the
  next step's separator. The shared recipe-step variant updates Design Lab too.

## 2026-11-18 — Deliver both crepe PDFs in one email

- Follow the owner's selection of the two-file gift: full recipe plus junior-cook
  card. Use «Надіслати обидва PDF» and thumbnail links that enlarge previews.
- Synchronize the recipe invitation, signup landing page, success copy and email
  material list from the registry; preserve the established invitation layout.

## 2026-11-18 — Explain the junior-cook PDF gift

- Extend the existing recipe-step invitation with two real PDF previews, a clear
  explanation of the six-step printable A4 card and actual delivery timing.
- Keep the card as the email gift and give the full recipe a separate open PDF
  link; preserve the current provider flow and source PDFs.
- Reuse the same registry-driven composition in the recipe and Design Lab;
  retain the terracotta CTA in inert previews without enabling submission.

## 2026-11-18 — Verify the combined recipe and article release

- Use the shared Image component for compact product posters; preserve the
  existing dimensions and responsive banner composition in Design Lab.
- Align assistant and production-render fixtures with the approved recipes:
  24 cm crepe pan, Napoleon v6's 16 portions, two hours active preparation,
  wet-base first step, and the already available native lesson checkout.
- Combined validation passed: typecheck, lint, 545 foundation/service/SEO/lesson
  tests (including the corrected assistant case), 27 community tests, local D1
  migrations, canonical recipe validation and production build. Production
  rendering passed 78 recipe regressions, 24 utility checks, and SEO coverage of
  66 recipe pages and 81 sitemap URLs. No live subscription was submitted.

## 2026-11-18 — PDF-aligned crepes and native story player

- Synchronize crepe quantities, approximately 15-crepe yield, 24 cm pan and seven
  illustrated steps with the author-confirmed PDF v6 in UK/EN/ES.
- Extend EditorialInvitation with a reusable recipe-video variant after the
  method: native controls, local poster, no autoplay or initial video download,
  actual language/duration and a quiet Instagram link. Design Lab uses the same component.
- Supply Ukrainian and Spanish web copies; label the Ukrainian fallback on the
  English page and the Ukrainian Instagram destination on translated pages.
- Preserve square step illustrations with contain; format optional quantities
  as an upper limit and keep their scaling tied to the canonical recipe.
- Exact narration caption tracks remain pending author transcript; text story
  summaries are present and the video is not claimed to be captioned.
- Verified UK/EN/ES at 390/900/1440px, all seven lazy-loaded photos, native playback,
  2× quantities and the seven-step cooking view. TypeScript, 162 foundation tests,
  canonical validation and six localized print render checks passed. Media bundle:
  246 referenced assets, 46.37 MiB, below the 64 MiB budget.

## 2026-11-17 — Prioritize ingredients across all recipes

- Place recipe jump links below the introduction and move share/print below ingredients.
- Put a quiet “Adjust quantity” disclosure beside the mobile Ingredients heading;
  retain visible calculated/suggested status, invalid-input feedback and desktop sidebar.
- Move shopping below the ingredient list, name the ingredients explicitly and use
  a ghost action, preserving the review drawer and explicit save confirmation.
- Extend the mobile lesson-banner placement after the overview to all recipe pages.
- Design Lab reuses the shared adjuster and links to the complete recipe composition.
- Verified UK/EN/ES at 390/900/1440px, 2× quantities and shopping review;
  TypeScript, 26 catalogue/configuration/commerce tests and 24 print render checks passed.

## 2026-11-17 — Move the crepe promotion before ingredients on phones

- On the Ukrainian crepe recipe, show the compact lesson banner after the photo
  and recipe overview on phones. Keep it above the recipe on wider screens.

## 2026-11-17 — Show the recipe photo earlier on phones

- Place the hero photo after the title and short introduction, above the recipe
  overview. Keep the side-by-side composition on wider screens.

## 2026-11-17 — Compact recipe promotion and full crepe photo

- Use a compact poster and purchase links above recipes and keep the larger
  video invitation below the psyllium article. Show both in Design Lab.
- Fit the full crepe photo in the recipe hero to keep the stack and plate visible.

## 2026-11-17 — Crepe photo on light linen

- Use the approved light-linen photo for the crepe recipe hero, catalogue card
  and search crops. Checked the recipe layout at 390, 900 and 1440 px.

## 2026-11-17 — Align panettone subscription confirmation

- Remove the nested success-card inset in the panettone campaign. Align its
  envelope and explanation with the surrounding copy and center the icon on
  the first title line. Add an inert full-card success example to Design Lab.
- Verified matching left edges at 390/900/1440px without overflow; TypeScript
  and oxlint passed. The preview sends no subscription request.

## 2026-11-17 — Light Napoleon product invitation

- Replace the compact dark banner with large food video and a light token surface.
  Phones stack a full-width 4:3 crop above the copy; wider views use two columns.
- Use one terracotta purchase action with the catalog price and a text-style
  free-preview link. Remove the duplicate details action; display duration in minutes.
- Add native video playback controls and respect visibility and reduced motion.
- Add «Відеоурок» to Ukrainian desktop/mobile navigation. Update Design Lab
  and remove the nested outer gutter in the article placement.
- Verified the article at 390/900/1440px and all six localized Design Lab
  variants without card overflow. Confirmed mobile playback, the lesson menu
  destination/current state and the free-preview destination. TypeScript,
  oxlint and all 18 commerce/lesson tests passed.

## 2026-11-17 — Psyllium editorial reading flow

- Give the article a full-width, shorter heading and separate metadata/back row;
  pair it with a short introduction, quieter section headings and consistent spacing.
- Reuse the complete PsylliumStory in the page and Design Lab. Keep the campaign
  above and outside the article landmark; retain the terracotta preview CTA.
- Move explanation before shopping details. Add compact image labels and a native
  disclosure for package names/links; keep sources in a separate optional disclosure.
- Use the existing source-quality dry-husks/gel illustration instead of the spoon
  macro. Preserve originals and the prior text/layout snapshot in the review output.
- Verified 390/900/1440px without horizontal overflow, loaded article images and
  keyboard disclosure operation with visible focus. TypeScript, oxlint and
  whitespace checks passed. Media preparation: 234 referenced files, 39.46 MiB.

## 2026-11-17 — Panettone first, article below

- Move the campaign above the psyllium title and body; remove the redundant
  “Читати про псиліум” link. Mirror the order in Design Lab.
- Show the shared terracotta primary CTA in inert campaign previews while
  retaining the disabled button and preview notice. Live form gating is unchanged.

## 2026-11-17 — Light panettone invitation

- Replace the campaign's dark lesson palette with the existing light surface,
  primary text, subtle border and shared terracotta submit button.
- Enlarge the food image to a full-width 3:2 crop on phones and a larger 4:5
  desktop column. Use a sentence-case offer title, delivery date and one sentence.
- Add “Читати про псиліум” below the card with a focusable article destination;
  update the shared Design Lab fixture. Consent, deadline and submission logic stay intact.
- Verified 390/900/1440px without horizontal overflow and the article jump/focus.
  At 390px the photo is 316 × 211px and email starts around y=636px, about 90px
  above the prior card. TypeScript and oxlint passed; no subscription was submitted.

## 2026-11-17 — Compact mobile navigation and article heading

- Show Instagram and Facebook as accessible 44px ghost icon links before the
  avatar. Remove the separate mobile social strip.
- Move Shopping into the hamburger menu at the compact navigation breakpoint;
  keep its full localized name and active-page indication.
- Put the blog back arrow alongside the article title; use the existing mobile
  section-title token and a smaller top inset. Update the shared Design Lab examples.
- Verified the article at 390/900/1440px and the UK/ES/EN navigation examples
  without horizontal overflow; mobile targets are 44px and keyboard focus is
  visible. TypeScript and oxlint passed. Campaign styling/copy is unchanged.

## 2026-11-16 — Temporary panettone article subscription

- Extend EditorialInvitation with a dark campaign variant and NewsletterForm with
  the panettone copy, open email field and consent below the button.
- Reuse lesson colours, existing type/space tokens and a source-backed 4:5 WebP.
- Place the Ukrainian-only offer below the psyllium H1 through December 10; keep
  the Napoleon invitation below the article. Add the inert Design Lab example.

## 2026-11-15 — Blog and ingredient comparison

- Reuse the catalogue card surface for two linked blog cards. The first pairs the
  family photos, and the second features a close-up of baked crumb.
- Show both ingredient forms side by side with packaging names and links.
  Design Lab uses the same card and comparison as the Ukrainian pages.

## 2026-11-13 — Lesson page: krok8 first screen, guarantee, bottom cookie panel

- Cookie panel: always fixed at the bottom (12 px + safe area), no top docking;
  shorter uk copy, Decline left and Accept right with equal primary styling,
  ≤ 140 px tall at 375 px. Consent version and stored choice unchanged.
- Lesson description, `krok8` variant (src contains `krok8`, kept in
  sessionStorage `lessonVariant`): title, “Крок 8 — уже позаду…”, cut-Napoleon
  photo (4:5; 1:1 on phones while the cookie panel is open), buy button,
  author line, read-only `LessonStepOverview`, then the player under
  “Крок 8 — ще раз”. Not applied when the lesson is open.
- Default variant keeps its order; the same photo sits before the purchase section.
- Every full buy button carries the 14-day refund line in secondary text; new
  first FAQ item about refunds. Facts plaque reads “18 хв”.
- `LessonStickyBuy` replaces `LessonPurchaseBar`: phone-only (< 768 px), lesson
  background tokens, appears after the first buy button leaves the screen, hides at
  the bottom offer, footer and while the cookie panel is open; keeps campaign query.
- Design Lab `#video-lessons` shows both variants, the guarantee and the sticky bar.

## 2026-11-08 — Free lesson preview

- Lead with the free video and show the catalogue price on the purchase actions.
- Add the in-player end card, replay and the purchase bar after playback starts.
- Place the author line under the player and move the email sign-in link below
  the FAQ. Use the supplied wide and vertical posters for step 8.
- Explain the five techniques covered in the full lesson below the free video.
- Show those five techniques on the end card as well.

## 2026-11-08 — Lesson ingredients and step markers

- Show lesson ingredients and the recipe-style jump link only with full access.
- Share Cook Mode's numbered circles with the lesson list. A completed step shows
  a check in the same circle and retains its completion label for screen readers.

## 2026-11-07 — Lesson actions and ingredient list

- Added an inline purchase action at the top of the Napoleon lesson and aligned
  the lower purchase and email sign-in actions with their headings when space
  allows. Explanations sit below, and the recipe return link is removed.
- Reused the recipe ingredient checklist for the version shown in the lesson.
  The lesson and Design Lab show the grouped base quantities and optional items.

## 2026-11-08 — Cookie banner wording and actions

- Updated the shared uk/en/es cookie banner with the “By clicking Accept” wording
  and explicit device storage, retaining the actual Meta advertising purposes.
- Both actions use the same terracotta primary Button to keep acceptance and
  refusal equally visible. Accept appears first.
- Design Lab uses the same copy. Consent scope and privacy details
  are unchanged; existing version-2 choices remain valid.

## 2026-11-03 — Draft recipes awaiting photography

- Recipe inventory and catalogue accept recipes with no hero media. Existing card/detail components omit the absent image rather than loading an empty URL.
- Added the apple cottage-cheese cookie draft to Design Lab. The draft keeps its full title without a gluten-free claim while the flour remains unknown.

## 2026-11-01 — Recipe reviews section

- Every published recipe page gets `#reviews`: average rating, published reviews (newest first, no pagination) and the guest form. Hidden until the community runtime is configured.
- `GuestReviewForm` keeps rating, up to 3 photos and text, and restores public name + private email (Sasha's decision). Photos are re-encoded in the browser; the hint lists formats only.
- Reviews publish without moderation. After publication `NewsletterInvitation.afterReview` opens with the real newsletter form on the site and the preview form in Design Lab.
- Design Lab: form scenarios plus a recipe reviews section with fictional readers.
- Wide screens: list on top (two columns), full-width compact form (`layout="wide"`): stars beside the title, text | photos, then name | email | submit aligned in one row. Duplicate rating/text labels are visually hidden.
- `NewsletterForm.defaultEmail`: the after-review signup is prefilled with the review email (editable).

## 2026-11-01 — Short subscription dialogs (uk / es / en)

- One structure for the general, lesson and PDF forms: ✕, photo (general only),
  eyebrow (lesson/PDF), title, one sentence, placeholder-only email field with a
  visually hidden label, full-width button and a single no-spam + privacy line.
- Removed the dialog wordmark, visible field label, consent paragraph, «Not now»
  and the Brevo form link; NewsletterForm gained `scenario` and `onClose`.
- General dialog photo is a 3:2 Napoleon slice with srcset 960/1600 and the ✕ on
  a 40 px light disc inside a 44 px target. UK copy uses «ти» in the first person.
- The verification error appears only on a real Turnstile failure, not on expiry.
- Checked at 390, 900 and 1440; the general dialog fits 390×812 without scrolling.

## 2026-11-01 — Junior-cook card within crepes

- Extended EditorialInvitation with the token-based recipe-step variant after step two.
- Reused the inline subscription form, card-only copy and explicit consent.
- Added light/dark Design Lab examples and unique consent IDs for repeated forms.
- Recipe requests now hand off to single opt-in list entry; Brevo automation owns email delivery.
- Local layout checks and provider/inbox testing are recorded separately in the newsletter handoff.

## 2026-11-01 — Single opt-in automation email variant

- Reused the existing token-derived newsletter composition for five approved
  Brevo messages: UK/EN/ES welcome, junior-cook card and chocolate PDF.
- Kept native unsubscribe and localized privacy links; PDF buttons open a new tab.
- Local Email Design Lab and generated HTML are in the dated activation package.
  All 15 checks at 390/900/1440 passed without overflow; mobile renders inspected.
- Brevo #3–5 active, #1–2 paused at the owner's request; website rollout and
  inbox/phone end-to-end verification are separate from layout validation.

## 2026-10-31 · Product banner (Napoleon lesson, variant B)

- Added `EditorialInvitation variant="product-banner"` and an optional `eyebrow`
  for the current product at the top of Ukrainian recipe pages. It is dark on all
  screens via the existing `data-theme="dark"` tokens, with a lazy, reduced-motion
  aware food loop and a click-only signup dialog.
- Added the Design Lab example `#product-banner` and the single product config.
- Review fixes: plate-cropped 360×450 loop and WebP poster, Literata 450 title on
  one desktop line (23px phone), 24/16px gap before the recipe, tighter desktop row
  and a compact phone layout with the label on its own line.
- Optional italic `titleAccent` («Не цього року.») that stays on one line.
- New semantic token `color.text.accent` for display accents: light #A64F36
  (5.14:1 on page), dark #E8977A (6.21:1 on panel, 7.46:1 on page). The banner
  accent uses it and the description moves to `text.primary`, so the phone title
  returns to 23px.
- EN/ES copy; the banner now appears on all recipe-page locales.

## 2026-10-30 · Available ingredient input

- The shared recipe adjuster now keeps the amount field focused while users clear and
  type a quantity. It validates locally, applies the calculation and URL after a
  500 ms pause, and refreshes the full recipe when editing ends. Pending quantities
  and quantity-dependent actions are unavailable until the new amount is applied.
- Updated the UK/EN/ES Design Lab example and shared control contract.
- The amount field's shared wrapper now shows a semantic-token focus ring when
  keyboard or pointer focus is inside it.

## 2026-10-28 · Napoleon v5 recipe review

- Updated the shared Napoleon recipe and Design Lab reference to the author’s
  unleavened dough: all 500 g Mix B in the butter crumb, 14 portions for two
  seven-layer 24 cm cakes, 15–30 minutes to 24 hours chilling, and a 200°C fan
  bake for 5–7 minutes. The Cook Mode uses the same source data.
- Kept the previous photo files, but removed the old wet-mixture, combine-order,
  and 12-portion images from the corresponding steps pending photo review.

## 2026-10-23 — Shared lead-magnet content

- Page, confirmation-result, email and bot copy now share one validated product
  registry. The Design Lab and email previews follow all registered products.
- Existing typography, tokens, layouts and recipe delivery wording are retained;
  new products reuse the existing invitation and form.

## 2026-10-20 · Shorter newsletter confirmation email preview

- Moved the DOI button above the supporting copy in the existing token-derived
  UK/ES/EN email templates. Shortened the UK introduction and kept explicit
  consent, ignored-request guidance and privacy directly below the button.
- Regenerated the Email Design Lab previews and updated active Brevo UK DOI
  template #5. Its narrow Brevo preview places the button before the supporting
  text; a new delivered email and phone opening remain to be checked.

## 2026-10-18 · Localized newsletter welcome email

- Extended the existing token-derived email composition with UK/ES/EN welcome
  subject, preheader and heading overrides; retained practical recipe links,
  privacy and native unsubscribe. Added the matching Email Design Lab examples.
- All nine 390/900/1440 layouts fit without horizontal overflow; the three mobile
  screenshots were visually reviewed. Provider delivery verification is recorded
  separately in the newsletter operations manifest.

## 2026-10-16 · Optional recipe video lesson and shared invitation

- Added a recipe-version-bound video catalogue and Payhip product-link validation.
  Napoleon starts in preparation, with no price, video or active checkout. Free trial
  products, withdrawn offers and mismatched recipe versions cannot expose a purchase.
- Extracted the existing newsletter strip into shared `EditorialInvitation`; the
  video variant reuses SectionTitle, Button and semantic tokens after the method.
  Available copy names the actual video language, base recipe scope and Payhip handoff.
- Added inert planned/available examples in UK/ES/EN at `#video-lessons` in Design Lab.
  Verified all three locales at 390/900/1440 without text overflow, 44px buttons,
  newsletter Escape/focus return and print/Cook exclusion in the production build.
- Fixed semantic account feedback and typed form values. Lint/typecheck, 468 tests,
  78 rendered checks and 46 language-link checks passed; generated media remains
  144 files / 30.12 MiB. Actual payment and lesson delivery await the finished product.

## 2026-10-14 · Multilingual home link

- Extended saved-language/browser-language/Ukrainian selection to the homepage
  and neutral catalogue alias, reusing the crepes entry behavior and existing UI.
- Keep explicit localized home URLs authoritative, preserve catalogue filters,
  and prevent shared caching of visitor-dependent redirects.
- Extended the HTTP language-link regression check to home and catalogue entries.
- Verified 46 HTTP scenarios and UK/ES/EN catalogue layouts at 390/900/1440px
  without horizontal overflow.

## 2026-10-14 · Shared multilingual crepes link

- Added browser-language negotiation to the neutral crepes entry after an explicit
  saved preference, with Ukrainian fallback. Explicit localized URLs retain priority.
- Use a temporary, non-cacheable redirect and preserve recipe configuration/query
  parameters. Reuse the existing language switcher without changing page layouts.
- Added an HTTP regression check covering UK/ES/EN, saved choices, fallback, query
  preservation and rendered localized recipe pages.
- Verified 17 HTTP scenarios, manual language choice followed by the neutral link,
  and UK/ES/EN at 390/900/1440px without horizontal overflow; the existing production
  render suite passed 66 recipe checks.

## 2026-10-12 · Separate Reel covers and profile-grid review

- Added a documented static cover variant using shared GlutenFreeBadge, existing fonts and semantic colours. Machine layout and static badge configuration are separate from approved video motion.
- Added IG-011/IG-013 cover examples and a Media Design Lab grid with full 9:16, 3:4 and 4:5 previews. Cover workflow requested by Sasha; exact designs remain for review.
- Verified readable titles/food/badge in a small three-column preview, responsive review at 390/900/1440px and byte-identical optimized JPEG downloads. Old covers and Reel/Story exports preserved. Actual platform crop and phone availability remain to be verified.

## 2026-10-12 · Recipe PDF documentary photo orientation

- Extended the shared PDF image placement with optional 0/180-degree rotation; camera originals and source images stay unchanged. Updated the schema and documentation.
- Visual example: lazy-dumplings PDF v2, pages 10–12. All 13 pages inspected at 390px; modified layouts rendered at 900/1440px. Text preserved, no overlaps; rotation compared with previous pages.
- The existing larger 16pt time header is reused for the author-confirmed 15–20 minute rest; no new global recipe timing.

## 2026-10-12 · Continuous sticky header background

- Extend the shared header background and lower divider across the viewport,
  including over lighter recipe sections, while keeping navigation aligned to
  the existing page width and responsive gutters.
- Align the compact Menu surface with those gutters. Update the Design Lab
  navigation example with a contrasting recipe surface.
- Verified UK/ES/EN at 390/900/1440px without horizontal overflow, mobile Menu
  bounds and keyboard focus, and full-width background at 1920px.

## 2026-10-12 · Hosted newsletter Turnstile

- Extended the existing compact Brevo signup variant with native Cloudflare
  Turnstile before submit, using separate Managed widgets for UK/ES/EN.
- Retained the existing form palette, copy, privacy links, language lists and DOI.
  Updated the newsletter manifest and external-example contract.
- Reviewed 390/900/1440px in each locale without overflow and with visible privacy
  keyboard focus; automatic client success observed. Submission and delivery remain
  pending. Evidence: `output/activation/brevo-turnstile-review.json`.

## 2026-10-11 · Reusable mobile recipe PDF package

- Saved the approved crepes v5 PDF treatment in `pdf-recipes.uk.md` and linked it
  from project instructions. Recipe-specific quantities, timings and evidence stay
  in each recipe's data rather than becoming template defaults.
- Added `templates/recipe-pdf/` with a data schema, blank input, reference PDF,
  licensed fonts and layout configuration, plus `scripts/recipe-pdf/build.py`.
  Reuses existing semantic colours and typefaces; no website UI changed.
- Verified 7-step and 3-step layouts, a paginated 18-row ingredient table, visible
  guidance labels and preserved cooking tools. Rendered every page at 390px and
  inspected detailed layouts at 900/1440px. Text and links survive optimization;
  actual phone delivery remains pending. Evidence: template `verification.json`.

## 2026-10-10 · Payhip hosted commerce adaptation

- Applied existing semantic tokens to Payhip storefront and digital checkout, including native buttons, fields, text wordmark and focus outlines. No new tokens or website components.
- Added generated CSS source and a local provider Design Lab with UK/ES/EN long-copy fixtures in `media/commerce/payhip-test-2026-10-10/styling/`.
- Verified two product pages and checkouts at 390/900/1440px; primary button contrast 5.45:1. Legacy download page unchanged.

## 2026-10-10 · Short-page footer placement

- The shared account-aware page shell now fills the viewport and places SiteFooter
  at the bottom on short pages, including an empty shopping list. Long pages keep
  the footer after their content in normal document flow.
- Updated the Design Lab navigation preview and page-shell guidance.

## 2026-10-10 · Account email rate-limit feedback

- Observed a successful signup followed by a repeated request within 60 seconds.
  Auth 429 now explains waiting and checking inbox/spam in UK/EN/ES, without
  exposing provider errors or suggesting that the earlier request failed.
- Added the notice to the existing account Design Lab example.
- UK/EN/ES wrapping passes at 390/900/1440px; typecheck and lint pass.

## 2026-10-10 · Consistent home and recipe page endings

- Removed the social row from the newsletter and the separate social follow section
  from recipe endings. Both now use the same email-only invitation and SiteFooter,
  with a single social row in the closing area.
- Disabled newsletter configuration renders no replacement promotion. Header links
  and the editorial About follow section retain their existing roles.
- Updated Design Lab with the shared newsletter/footer composition in UK/EN/ES.
- Verified Home and a published recipe in all three languages at 390/900/1440px:
  no overflow, no social links inside email invitations, no extra follow sections,
  one footer pair in UK and none in EN/ES. Typecheck, targeted lint and build pass.
  Evidence: `outputs/newsletter/page-endings/review.json`.

## 2026-10-10 · Homepage newsletter invitation and delayed dialog

- Combined the enabled home email invitation and social follow promotion into one
  compact editorial strip. Reduced title scale, retained concise copy and made the
  email link the sole primary action; social links use the existing quiet variant.
- Extended the existing Dialog with a food photograph and UK/EN/ES invitation,
  visible dismissal, focus management and reduced motion. Added manual Design Lab
  previews; actual subscription remains on the configured hosted form.
- Added a 45-second active-home-view gate, recipe visibility, interaction/overlay
  deferral and local repeat suppression. Seeing the inline block cancels that visit's
  prompt. Preference is independent of account data and subscription status.
- Verified UK/EN/ES inline and dialog layouts at 390/900/1440px, automatic
  display, focus containment and Escape. Typecheck, targeted lint, five newsletter
  tests and build passed. Evidence: `outputs/newsletter/home-invitation/`.
- Production enablement and provider setup are unchanged; no website publication.

## 2026-10-10 · Compact newsletter notice

- Replaced the large native GDPR block and illustration with a short 14px Text
  notice in all three hosted forms, at the owner’s request. Consent, withdrawal,
  Brevo processing and privacy link remain; purpose and language appear above.
- Recorded full DOI consent separately so email templates and Design Lab previews
  remain unchanged. Nine responsive layouts passed; no subscription or email sent.

## 2026-10-09 · Email-only newsletter forms

- Removed language and consent controls from all three hosted signup forms at the
  owner's explicit request. Retained visible consent/privacy/withdrawal copy and
  DOI; language is routed through form-specific lists, without prechecked consent.
- Aligned versioned UK/ES/EN DOI text and local Email Design Lab with the forms.
  Updated localized privacy copy; existing tokens, site CTA and form URLs remain.
- 18 hosted/DOI layouts passed at 390/900/1440px, keyboard focus and build passed.
  No form submit, email send, contact move, paid service or website publication.
  This revision still needs an authorized delivery/consent-record test.

## 2026-10-09 · Simplified newsletter invitation

- Removed provider handoff and confirmation/unsubscribe helper lines from the
  enabled UK/ES/EN invitation at the owner's request. Title, short benefit and
  existing outline CTA remain; the inert Design Lab note stays visible.
- Hosted signup retains the actual consent and unsubscribe information. Saved
  UK/ES/EN hosted forms with the existing Georgia fallback, primary action colour,
  on-accent text and control radius; native Brevo controls remain.
- Website invitation and hosted forms passed all three locales at 390/900/1440px
  without overflow. Build passed; no submit, email send or site publication.

## 2026-10-09 · Newsletter email palette draft

- Extended the existing email composition with a campaign variant: cream page,
  warm white surface, brown editorial typography, terracotta CTA and subtle footer.
  All colours and spacing resolve from existing semantic tokens; no new palette.
- Added generated UK/ES/EN campaign HTML and a separate local Email Design Lab.
  Checked 390/900/1440px and keyboard focus; this is browser layout verification.
- Saved the UK custom HTML as inactive Brevo template #9 with business sender/reply-to.
  No additional email, activation or site publication; unsubscribe testing deferred
  at the owner's request. Introductory copy is a palette review draft.

## 2026-10-09 · Brevo newsletter preparation

- Prepared localized hosted signup/unsubscribe copy and DOI email templates.
  Email colours, spacing and font fallbacks derive from existing semantic tokens.
- Improved provider link/help contrast and applied page/surface/text tokens through
  Brevo's editor. Native provider controls and its RGPD illustration remain.
- Kept the existing invitation and inert UK/ES/EN Design Lab examples unchanged;
  the local connection stays disabled pending domain, sender, CAPTCHA and delivery.
- Added three-language privacy copy locally; no website publication or email send.

## 2026-10-09 · Recipe utilities and newsletter connection point

- Added quiet Share and Print/PDF actions using the existing Button. Sharing uses
  native device sharing with a labelled, copyable link fallback; cancelled sharing
  stays silent. Links contain only the resolved recipe, language, cream and quantities.
- Added a clean printable recipe view using the same resolved content, ingredient
  list, method and evidence components. It retains calculated/suggested provenance,
  chosen cream, geometry, source version and recipe URL; private notes stay private.
- Added browser-local recently viewed recipes with compact RecipeCards and a clear
  action. The compact card supports h3 when nested below a section h2. History stores
  at most 12 published IDs; shows three other recipes with translated catalogue copy.
- Added a provider-hosted newsletter invitation, absent until explicitly configured
  for the current language. The Design Lab example is disabled and collects no data.
- Added three-language Design Lab examples and documented the new component contracts.

## 2026-10-07 · Social follow invitation after independent review

- Applied the owner's review decision: social promotion is Ukrainian-only. English
  and Spanish render no social profile links, follow invitation or empty mobile row.
- Header links now use the shared outline Button; footer links use its quiet link
  variant. Icons and full platform names remain visible with 44px minimum targets.
- Removed the extra header invitation line; named links align with the navigation,
  while the editorial section carries the explicit reason to follow.
- Moved the mobile social row outside the sticky header. Only compact navigation
  stays visible while reading; anchor offsets and menu height reflect that layout.
- Extended SocialLinks with an editorial “Печімо разом” follow variant before the
  Home/About footer and after recipe content, with equal primary platform links.
- Added allowlisted social_profile_open analytics by platform, placement and locale,
  preserving DNT, production-only collection and private-data filtering.
- Updated Design Lab to show the Ukrainian flow and the social-free es/en variants.

## 2026-10-07 · Social profile navigation

- Added shared Instagram/Facebook profile links using the existing primary Button,
  with written names at every width and a localized Follow along invitation above.
  The stronger call to action follows the owner's review of the initial icon treatment.
- Simplified desktop Shopping list navigation to a 44px bag icon with a localized
  accessible name and tooltip; retained the written name in the mobile menu.
- Omitted the invitation line in the mobile header after review, preserving both
  named social buttons and the footer invitation.
- Kept social links outside the mobile menu and made the shared header sticky at all
  widths. Extended the Design Lab navigation example with the production footer.
- Preserved semantic tokens, accessible platform names and 44px keyboard/touch targets.

## 2026-10-04 · About status explanation

- Replaced the repeated testing link, eyebrow and heading with one Recipe statuses
  heading and a short scope introduction in UK/EN/ES. Definitions precede the
  adaptation note; status words, icons and evidence requirements remain explicit.
- Kept incoming `how-we-test` links working. Replaced the heavy divider with the
  subtle border token and reduced compact spacing to 32px on either side.
- Added the shared production section to the About Design Lab example.

## 2026-10-04 · Tablet step photo alignment

- Aligned recipe step photos with the text gutter at 561–900px using `space-12`.
  Kept the existing desktop gutter and flush mobile alignment. Updated the Design
  Lab photography guidance and verified the shared Napoleon recipe reference.

## 2026-10-04 · Family story for the About page

- Extended the editorial About page with original family photographs, localized age
  captions and a concise first-person story in Ukrainian, Spanish and English.
- Added a 40–64px story-title token and the shared photo composition to Design Lab.
- Reused the existing plum-cake photograph and recipe links; preserved the testing
  anchor and adaptation-specific status explanations.

## 2026-10-04 · Landscape Napoleon photography

- Reframed eight author photos to horizontal 4:3 and retained the already-horizontal
  dough-ball photograph. All nine now fill their frames with cover fitting.
- Reviewed each composition for visible food and preparation details; updated the
  shared Recipe detail / Cook Mode example and media preparation outputs.

## 2026-10-04 · Mobile reading and cooking rhythm

- Added semantic 32px mobile section and 40px recipe title roles. Tightened mobile
  catalogue spacing to 32px before the heading and 24px before the cards.
- Gave Ingredients a separate mobile heading row, including existing shopping-list
  actions. Added the crowded state to Design Lab.
- Made long Tested evidence expandable while preserving the full explanation and
  keeping Calculated/Suggested scope visible. Shortened profiterole yield copy while
  retaining walnut-size guidance in geometry and instructions.
- Made mobile cream choices compact, with an explicit comparison disclosure.
- Moved Cook contextual tools after the instructions and emphasized timing. Retained
  ingredient sections in the drawer and exposed every timing phase, including both
  profiterole oven stages. Added localized timer examples and adapter regressions.

## 2026-10-04 · Author process photos and divided ingredients

- Added an optional contain fit for process images to preserve portrait details in
  the existing photo frame. Added the Napoleon author photo to Design Lab.
- Cook ingredient rows now support a canonical fraction of the current batch amount,
  keeping flour split between stages consistent with scaled instructions.
- Updated the Napoleon reference to the approved seven dough steps, author photos,
  250 g butter, 24 cm template and 200°C. The new version has its own Tested evidence.

## 2026-10-03 · Desktop method rhythm

- Placed Questions beside the title on wider screens, eliminating the standalone
  action row for steps without time. Restored terracotta timing labels on desktop;
  retained the compact mobile metadata row and its secondary timing colour.
- Reduced method-item vertical padding from 24px to 16px. Updated the shared
  Design Lab examples and responsive component contract.

## 2026-10-03 · Method metadata hierarchy

- Kept step numbers terracotta while changing time and temperature to secondary
  text at weight 600, separating navigation from practical metadata. Questions
  retain primary text, an icon and underline. Updated the Design Lab reference.

## 2026-10-03 · Compact mobile method steps

- Extended `RecipeStepContent` with a numbered variant and optional metadata action.
  Phones group number, time and Questions above a full-width title. Wider screens keep
  the number gutter; missing time or questions leave no empty placeholder.
- Shortened the visible question action while preserving a full accessible name and
  44px target. Added all four optional-content combinations to Design Lab in UK/EN/ES.

## 2026-10-03 · Distinct method heading and Cook action

- Renamed the full recipe method heading to the localized “Method” label with a
  concise step count. The guided “Cook step by step” button now has its own distinct
  purpose. Updated the Design Lab example in all three languages.

## 2026-10-03 · Compact recipe hero

- Moved the recipe return link into the hero beside Save, removing the separate
  breadcrumb row. Omitted the category label on phones so the title and practical
  recipe facts start higher. Updated the Design Lab navigation example.

## 2026-10-03 · Clear Cook Mode controls

- Reduced the Cook Mode header to navigation, recipe identity and evidence on mobile.
- Moved the AI entry to each current step, including steps without prepared questions.
- Kept the screen-awake control visibly labelled beside the working step and added
  active and failure feedback. Updated its production example in Design Lab.

## 2026-10-03 · Cook step number alignment

- Centred the numerals in Cook Mode's active and inactive progress circles.
- Added the production all-steps list to Design Lab's Cook tools example for
  responsive review.

## 2026-10-03 · Clear recipe and step questions

- Grouped the method's Cook entry with a quieter, explicitly recipe-wide question
  action. The method heading and actions now form one row on wide screens and a compact
  stack on phones.
- Moved recipe-detail step questions beneath the instruction and checkpoint while
  retaining the contextual heading action in Cook Mode. Clarified the step trigger
  labels and the AI composer scope in Ukrainian, English and Spanish.
- Updated the interactive Design Lab examples and recipe reading guidance.

## 2026-10-03 · Mobile recipe ingredients

- Moved the shared Ingredients heading ahead of quantity controls in the mobile recipe
  reading order and kept its shopping action in the same row at standard phone width.
- Added a compact, accessible quantity disclosure above the ingredient rows. It opens
  for invalid configurations and summarizes the selected scale and evidence when
  collapsed; desktop retains its side-by-side layout.
- Updated the shared Design Lab recipe example and recipe planning guidance.

## 2026-10-03 · Compact mobile discovery

- Replaced the two-row mobile header with a sticky single-row header and a labelled
  navigation disclosure. The language switcher remains visible beside it.
- Added a one-row mobile hero variant of the shared recipe search form. Results and
  drafts keep the full search form; search URLs and query behaviour are unchanged.
- Added the shared header and compact search variant to Design Lab.

## 2026-09-29 · Custom questions across the recipe collection

- Removed the Napoleon-only custom-question restriction from Recipe Detail, Cook Mode
  and the server service. Published recipes use their canonical locale, version,
  selected portion, step IDs and validated cream selection.
- Added a server-only adapter for source-backed recipe records, preserving missing
  information and explicit Tested / Calculated / Suggested evidence. Draft publication
  states are not promoted. Existing quotas and verification remain in force.
- Whole-recipe questions include the method. Repeated facts are referenced in a compact
  model envelope; the bounded input estimate is reserved by the existing budget guard.
- Updated the shared Design Lab step-help examples to show the typed composer.

## 2026-09-27 · Shared link preview

- Added a food-led 1200 × 630 sharing card based on the existing Napoleon photograph
  and semantic brand colours.
- Added localized Open Graph image descriptions and a large sharing image to public
  page metadata while retaining recipe-specific photographs.
- Declared the sharing image's `image/webp` type in metadata. A dedicated
  `/share-image.webp` Worker route serves the prepared asset with that type
  because Sites static delivery used a generic type.
- Versioned the image URL so messaging apps request the newly published asset.
- Added the production preview to the Design Lab colour section.

## 2026-09-27 · Repository cleanup

- Removed unused starter UI components, the detached palette-review switcher and
  an unused Cook Mode wrapper after checking imports from routes, tests and Design Lab.
- Removed the switcher's inactive global CSS; production tokens and active component
  variants remain unchanged. Design Lab and automated tests remain maintained sources.
- Removed a nested paragraph from the Design Lab plan-ahead example that caused
  a React hydration error; the example now uses the shared component correctly.
- Historical audits, creative working files and unused media are no longer repository
  inputs. Analytics event contracts remain in `lib/analytics/umami.ts` and its tests.

## 2026-09-27 · Bake Again browser icon

- Replaced the blue template favicon with a compact `B.` mark based on the wordmark
  and existing semantic colours; linked it explicitly in site metadata.
- Added the production icon to the Design Lab and documented its small-size use.

## 2026-09-27 · Pre-publication configuration recovery

- Shared the existing unavailable Cook treatment with a recipe-detail variant and explicit base-recipe recovery for unsupported parameters and geometry.
- Kept return navigation usable before and after hydration with native anchors.
- Updated multilingual Design Lab examples for scaled custard eggs, per-cake assembly and quantified sugar alternatives in shopping.
- Preserved semantic tokens, status icons and session identities.

## 2026-09-26 · Impersonal multilingual recipe copy and metadata

- Standardized reader-facing UK/EN/ES copy and food descriptions; removed public
  image-origin overlays while retaining internal source and media provenance.
- Added five missing Spanish recipe versions and synchronized carrot-cake steps
  with the Ukrainian source. Recipe quantities and evidence status are unchanged.
- Kept unavailable Cook Mode guidance accurate for missing cream selections and
  used localized editorial gaps instead of legacy source-record notes.
- Documented the image-caption rule and updated the Design Lab video example.
- Added localized SEO fields, canonical/hreflang, Recipe JSON-LD and sitemap/robots.
  Adjusted configurations and personal workflow pages do not become search recipes.
- Checked layouts at 390, 900 and 1440 px across the three languages.

## 2026-09-26 · Localized recipe discovery order

- Applied the approved 15-recipe editorial order separately for Ukrainian, Spanish
  and English, with a varied opening selection and stable responsive reading order.
- Collections preserve localized order; search relevance remains primary. Local
  drafts and editorial inventories retain source order and publication stays explicit.
- Added live first-six catalogue examples for all three languages to Design Lab.

## 2026-09-26 · Universal chocolate glaze

- Reframed the shared chocolate glaze as a universal component with 10 minutes of
  active work and a canonical finished yield of 120 g.
- Split the method into combining and low-heat warming steps, removed the standalone
  tip and added one generated instructional photograph to each step.
- Extended source-backed yields to support a finished mass in grams while preserving
  localized reader-facing labels and calculated scaling.

## 2026-09-26 · Concise butter-softening technique

- Removed the Suggested badge and external-source footer from the practical technique
  guide without replacing them with a recipe-evidence claim.
- Clarified that butter softens faster when cut into small cubes on a plate and specified
  a heatproof glass or ceramic bowl in Ukrainian, English and Spanish.

## 2026-09-26 · Apple-fritter editorial review

- Published the reviewed apple-fritter recipe with its recorded active time, yield and
  difficulty; returned the Easter bread and apple charlotte to local drafts.
- Reduced the method to three practical actions, removed advance-planning and editorial
  notes, and kept the one-large-apple-per-person rule beside the recipe facts.
- Replaced the author-specific evidence sentence with concise tested copy and added a
  practical generated photograph to each of the three method steps.

## 2026-09-26 · Plan-ahead technique guidance

- Moved pre-start technique help into the standard plan-ahead item: clock icon, written
  `Keep in mind` label and inline guide link, without a nested tip background.
- Added the shared `RecipePlanItem` to the production recipe and Design Lab examples.

## 2026-09-26 · History-aware recipe return

- Related recipe and reusable component links remain canonical instead of encoding one
  parent recipe in a shareable URL.
- A consumed, short-lived same-tab marker makes the visible back link return through
  native history when another recipe opened the page. Same-site referrer is a secondary
  signal; direct, shared and external visits fall back to the localized catalogue.

## 2026-09-26 · Consistent primary action colour

- Returned Cook entry and restart to the shared terracotta default, matching next,
  finish, search and shopping actions. Removed the unused chocolate Button variant.
- Retained chocolate for text and the editorial Napoleon feature. Updated the
  production Design Lab example and documented a single primary-button colour.

## 2026-09-26 · Lighter Cook navigation

- Returned the wide Done, next / Finish action to the shared terracotta button variant.
  Retained its size, radius, keyboard focus and behaviour; the compact Cook entry stays
  chocolate. Updated the production Button example and colour-role documentation.

## 2026-09-26 · Concise recipe geometry

- Prevented concise recipe quantity controls from repeating a geometry label already
  included in the yield.

## 2026-09-26 · Ingredient list dividers

- Draw separators only between ingredient rows in the shared full and compact lists.
  Removing the final separator avoids a double rule inside bordered Cook panels.
- Extended the Cook tools Design Lab example with the production per-step ingredient
  panel alongside its existing full-list drawer.
- Verified uk/en/es at 390/900/1440px, single-row and full lists, the Cook drawer and
  Design Lab. Typecheck and lint passed.

## 2026-09-26 · Shared actions and recipe spacing

- Consolidated standard action styling in the existing Button component: shared 4px
  radius, 44px minimum target, wrapping 14px labels, focus and disabled states.
- Added semantic chocolate emphasis tokens for focused cooking; search and shopping
  retain terracotta. The homepage feature keeps its editorial-card shape.
- Migrated search, shopping controls, Cook entry/progress/timer/restart, cream change,
  bake-memory repeat, empty-collection and assistant review actions; Design Lab uses
  production buttons.
- Aligned quantity controls and fields with the control-radius token. Kept recipe
  panels and photography square and Save circular.
- Reduced the method's desktop top padding from 80px to 48px, heading-to-rule gap
  from 45px to 32px and step padding from 30px to 24px; compact screens start at 32px.
- Verified shared geometry in uk/en/es at 390/900/1440px, 200% text, no-JavaScript
  styling/navigation, shopping confirmation/focus return, search, Cook progress and
  timer controls. Typecheck, lint, production build and 136 assistant tests passed.

## 2026-09-26 · Recipe navigation and cooking entry

- Replaced tab-like hero links with left-aligned “Jump to ingredients” / “Jump to
  steps” anchors and down arrows. Both recipe sections remain visible in reading order.
- Moved the main Cook entry to the written method and renamed it “Cook step by step”,
  with a short explanation. Preserved cream selection and configured Cook URLs.
- Extracted the existing navigation and entry into shared production components and
  added Ukrainian, English and Spanish examples to the Design Lab.
- Verified all three locales at 390/900/1440px, 200% mobile text, native anchor focus,
  visible keyboard focus, cream selection and navigation without JavaScript.

## 2026-09-25 · Butter-softening guide

- Added localized technique pages and contextual help using the existing tip and Drawer
  primitives; native links retain standalone navigation and keyboard focus return.
- Added explicit technique references to the relevant steps of seven recipes, including
  conditional butter choices. References survive cream composition and Cook Mode.
- Added a multilingual Design Lab example and shared Suggested provenance for the
  externally sourced technique; recipe evidence remains adaptation-specific.
- Verified page/drawer layout in uk/en/es at 390/900/1440px, keyboard containment and
  focus return, Cook Mode, JavaScript-free link navigation and 200% mobile text.

## 2026-09-25 · Complete method before cream selection

- Keep all host-recipe assembly steps and photos visible before a cream is selected.
  Selection adds cream preparation and ingredients without revealing previously hidden steps.
- Added the author's two-hour refrigerator tip to the final sponge-roll step and
  updated the Design Lab example to exercise unselected cream composition.

## 2026-09-25 · Concise card headings

- Shortened the Napoleon, Easter bread, fruit roll and marbled-cookie catalogue names;
  recipe-page headings retain their explicit gluten-free adaptation names.
- Centre titles beside Save and place facts 8px below the complete header, avoiding
  excess title spacing while retaining the bookmark's independent 44px target.
- Added the shortened headings to the shared Design Lab card examples.

## 2026-09-25 · Sponge-roll assembly guidance

- Split cooling, jam, cream and final decoration into focused recipe actions with
  matching photos. Reused existing tip and single-photo components; no new tokens.
- Added a multilingual Design Lab assembly example: essential action stays in the
  body while the tip explains the curved sponge and cream-free closing edge.
- Recipe overview now includes baking and cooling in its planning note; cream
  composition keeps all dependent assembly steps after preparation of the chosen cream.

## 2026-09-25 · Aligned catalogue cards

- Share photo, title, facts, flour and footer tracks within each tablet/desktop row;
  mobile cards retain natural height, and translated titles remain fully visible.
- Place time and difficulty in stable label/value columns for easier comparison.
- Keep every collection visible as a compact sand chip with 4px padding and gaps,
  preserving 14px text and independent 44px-high touch targets.
- Extend Design Lab with the reported Ukrainian card rows and multilingual/draft cases.

## 2026-09-24 · Consistent step photography

- Removed the full-width single-photo treatment: one photo now matches an individual
  sequence frame on desktop, tablet and mobile in recipe detail and Cook Mode.
- Restored simple ordinal photo labels (`1`, `2`, `3`), without numbering single photos.
  Mobile retains the next-photo peek and keyboard-scrollable sequence; accessible labels
  keep the total count.
- Added single/two-photo comparisons in both variants to Design Lab.

## 2026-09-23 · Responsive UX review applied

- Unified selected quantities across recipe overview, ingredients, shopping and Cook Mode; preserve configuration and cream when switching language. Adapted quantities use Calculated, while an unchanged base retains its own evidence. Invalid amounts require correction.
- Tightened mobile recipe heroes, cream choices and quantity controls; added ingredient/method jump links and a quieter secondary Cook link. Catalogue cards use equal 3/2/1-column desktop/tablet/mobile grids.
- Standardized Saved on the compact RecipeCard variant and gave EvidenceBadge a shared default visual treatment. Removed duplicated ingredient dividers and expanded single step photographs.
- Added visible search focus, 44px controls, skip navigation, wrapping at 200% text and localized Saved copy.
- Cook tools now use a bounded side panel with a visible Close action. An active timer remains reachable from other steps.
- Added compact cards and a working Cook drawer to Design Lab; added localized information about browser storage and assistant context.

## 2026-09-22 · Published banana pancakes

- Published the Tested banana-pancake recipe with a concise hero: the summary now
  describes texture and key ingredients without repeating the title or Tested status.
- Replaced the generated final-step cue with two horizontal crops of the author's real
  cooking photographs and retained the previous hero alongside a more accurate v3.

## 2026-09-21 · Shared cream pages and published profiteroles

- Moved all four reusable cream routes onto the same `InventoryRecipeDetail` composition
  as the main recipes, including hero photography, Tested status, quantity adjustment,
  ingredients, Cook Mode and step photography. Removed the redundant cream-only page.
- Kept creams as linked supporting recipes rather than discovery cards; they omit only
  the irrelevant flour row and catalogue Save control.
- Published the reviewed profiterole record to Recipes and kept éclair spellings as
  search aliases. Updated the fruit-roll hero and method so a quarter of the selected
  cream is reserved for the top, followed by fruit, berries or chopped nuts.

## 2026-09-21 · Reviewed apple charlotte and plum upside-down cake

- Published both author-confirmed recipes as Tested with a five-egg base batch, 20 minutes
  of active work, 50 minutes total time and an explicit double-batch note for a full oven
  tray. Eggs are the scaling anchor in both recipes.
- Kept the apple charlotte butter-enriched and folded the floured apple pieces through the
  batter. Kept the plum sponge butter-free, placed the plums cut side down and added the
  immediate hot inversion that reveals the fruit layer on top.
- Replaced both working covers with recipe-accurate natural-home heroes and added only the
  decision-useful ribbon-stage, apple-distribution and plum-arrangement process images.

## 2026-09-21 · Reviewed fruit sponge roll

- Published the Tested fruit sponge roll with 30 minutes of active work, a yield of one
  roll and easy difficulty. Total elapsed time remains open because cooling varies; the
  dependency is stated once in planning instead of being invented.
- Reduced the host recipe to four practical steps, preserved the ribbon-stage, doneness
  and warm-rolling cues, and removed repeated photo captions and the duplicated cream
  formula.
- Linked whipped mascarpone cream as the recommended filling and vanilla buttercream as
  the alternative. Thick blueberry or raspberry jam remains flexible, with optional fresh
  fruit in the filling and on top.
- Replaced the unreviewed author cover with a generated natural-home hero checked against
  the actual baked roll and real examples; retained only three decision-useful process
  images in the published flow.

## 2026-09-21 · Profiteroles and reusable creams editorial pass

- Renamed the working choux recipe to Profiteroles across reader-facing titles and
  metadata while retaining éclair spellings as curated search aliases and the stable
  internal recipe identity.
- Added a visible Working recipe label to unpublished recipe heroes while keeping the
  exact baked profiterole base separately marked Tested.
- Replaced the mismatched éclair cover with a generated natural-home photograph of
  round filled profiteroles and retained four step images only for useful dough states.
- Added active and elapsed times, yield and difficulty to all four Tested cream recipes;
  cooling is counted in elapsed time, not active work.
- Added the flour-free Recipe overview variant for standalone creams and removed
  preparation-only steps such as chilling an empty bowl or separately softening butter.

## 2026-09-20 · Reusable cream recipe model

- Added four Tested cream records with localized ingredients, steps, checkpoints and
  practical tips: mascarpone whipped cream, vanilla egg custard, eggless vanilla custard
  and vanilla buttercream.
- Added host-owned cream options so a finished recipe lists compatible cream recipe IDs
  and exactly one recommended cream without duplicating compatibility state on the cream.
- Set vanilla egg custard as the recommended cream for éclairs and retained the other
  three creams as confirmed alternatives.

## 2026-09-20 · Reviewed gluten-free Napoleon

- Published the repeatedly baked Napoleon recipe with Schär Mix B as the quantity-adjustment
  anchor and removed draft-only publication notes from its detailed recipe layout.
- Confirmed the custard formula at four whole eggs, 400 g sugar, 170 g corn starch,
  100 g butter and 24 g vanilla sugar; fixed the nut finish at 150 g walnuts and 50 g
  flaked almonds.
- Consolidated planning into two practical notes: enough parchment for 12 layers and the
  full chill/rest schedule. Total elapsed time stays intentionally open because the cake
  matures for 12–24 hours and is best served the next day.
- Restored six existing process photographs to the canonical recipe and added generated
  images for the divided dough, rolled and baked layers, finished custard, assembly and
  accurate six-layer hero.
- Reworked the generated Napoleon set after reviewing real homemade examples: pastry and
  crumbs are less uniform, the cream layers are thinner, the kitchen light is natural and
  the assembly image now uses only round 28 cm layers.

## 2026-09-20 · Personal bake memory

- Separated personal `Baked` memory from Save / Want to bake. Completing Cook Mode now
  records the date, exact recipe version and base or adjusted configuration locally.
- Made the private completion note explicitly auto-saving with saving, saved and failure
  states. Return to recipe and Cook again no longer imply that the note may be discarded.
- Added the latest bake and note to recipe detail and surfaced the previous note before
  step one of a repeat cook. Added the matching Personal state example to Design Lab.

## 2026-09-20 · Author waffle photography

- Replaced the cottage-cheese waffle generated hero and process imagery with seven
  selected author photographs shared by recipe detail and Cook Mode.
- Grouped the photos into three concise before/after sequences: blending the base,
  mixing the batter and filling/baking/serving the waffles. Near-duplicate frames were
  intentionally omitted.
- Updated localized image descriptions to identify the visible berry variation without
  changing the Tested base recipe or inventing an unrecorded berry quantity.

## 2026-09-20 · Prune-cake editorial pass and step imagery

- Published the completed prune-cake record in Recipes and removed its remaining
  pre-publication note; bake-test evidence remains a separate status.
- Published recipes without recorded bake-test evidence now omit the draft-only
  working-record explanation instead of implying that they are still unpublished.
- Simplified the prune-cake hero, ingredient notes and ten-step method, moving the two
  bake durations into concise step metadata and recording the confirmed hot-glaze method.
- Replaced generic cream and glaze images with a coherent five-image generated series:
  sliced layers, prune cream, coated cake cubes, mound assembly and the finished cake.
- Kept concise working-recipe publication guidance once beside ingredients instead of
  repeating the same editorial note again at the end of the page.
- Suppressed the generic “as needed” quantity when an unquantified ingredient already
  provides a more specific note such as “to taste”.

## 2026-09-20 · Prune-cake method clarified

- Completed the working prune-cake method in the existing concise recipe layout:
  60 active minutes, one 26 cm cake and medium difficulty.
- Recorded the two-stage 200°C bake, three-layer assembly, 150 g prunes, sugar-based
  cream and walnut-or-pecan finish. Total elapsed time remains open until the cooling
  duration is confirmed; publication and evidence status remain unchanged.

## 2026-09-20 · Cocoa spoon conversion

- Added the shared unsweetened-cocoa reference of 5 g per tablespoon, rounded for
  practical use from the cited 42 g per half cup reference. The new prune-cake
  transcription therefore keeps 5 tbsp cocoa as a 25 g canonical quantity.

## 2026-09-20 · Reviewed paska

- Published the author-confirmed Tested paska in the existing concise layout with
  30 active minutes and a yield of three medium paskas. Quantities are unchanged.
- Set a conservative, explicitly approximate total of 290 minutes, including
  proofing, baking and cooling. Overlapping fruit soaking and active mixing are not
  added twice; mould dimensions remain unspecified.
- Reduced twelve steps to nine, removed editorial notes and repeated photo captions,
  and retained useful yeast, dough, proofing and doneness cues and linked timers.

## 2026-09-20 · Reviewed sponge cake

- Published the Tested sponge cake in the existing concise layout: 15 active minutes,
  60 total minutes, one sponge cake and easy difficulty.
- Replaced the planning banner with preparation in the first step; preserved greasing
  only the tin bottom, gradual sugar addition and gentle folding in four concise steps.
- Removed source-measure commentary and repeated captions/checkpoints. Kept separate
  sugar quantities for whites/yolks and labelled the small-egg equivalent.
- Added all three language versions and the existing 40–50 minute baking timer.

## 2026-09-20 · Reviewed banana bread

- Published banana bread using the existing concise layout and recorded Tested evidence.
  Set 30 active minutes and 90 total minutes; the author confirmed 40 minutes at 200°C
  in a rectangular tin. Dimensions remain unspecified rather than invented.
- Reduced the method to five steps. Oven/tin preparation starts the first step;
  dry ingredients, add-ins and filling share one step. Removed repeated checkpoints,
  image captions and editorial gaps while preserving fill level and skewer cues.
- Localized the complete method in all three languages and retained canonical quantities,
  per-step ingredients and separate baking/in-tin cooling timers.

## 2026-09-20 · Whole-card recipe navigation

- Made every non-control area of a recipe card open the recipe. Save and collection
  controls remain separate, keyboard-reachable targets above the card link.

## 2026-09-20 · Reviewed crinkle cookies

- Published the author-confirmed Tested version with 30 minutes of active work and no
  citrus ingredient. Preserved the 3–4 hour chill and 8–10 minute per-tray baking range;
  full elapsed time remains unknown because cooling and tray count are not recorded.
- Reduced the method to seven concise steps without repeated checkpoints or photo
  captions. Preserved fast shaping, full sugar coating and moist-crack doneness cues.
- Extended the existing concise layout to detailed recipes. Their adapter now preserves
  per-step ingredients and explicit phase-to-step timer links; Design Lab includes the
  edited cookies alongside waffles and crepes.

## 2026-09-20 · Recipe card visual hierarchy

- Emphasized time and difficulty values, retaining localized labels and adding
  terracotta clock/chef-hat icons. Increased flour-value contrast without adding weight.
- Gave collection links subtle sand surfaces, more separation, and underlined
  terracotta hover treatment; retained 44px targets and visible keyboard focus.
- Updated the shared multilingual Design Lab example and card language attributes.
  All colours, spacing and metadata sizes use existing semantic tokens.

## 2026-09-20 · Reviewed carrot cake

- Reused concise recipe reading for the author-confirmed Tested carrot cake and
  published it in Recipes. Recorded 30 active minutes, one cake and medium difficulty.
- Set carrots (200 g) as the quantity anchor without changing the ingredient formula.
- Kept advance raisin soaking as one planning note; moved oven/pan preparation to the
  first step. Removed editorial suggestions and duplicate cues/captions, preserving
  seven canonical steps, per-step quantities and the 35–40 minute baking timer.

## 2026-09-20 · Reviewed dumplings and recipe publication

- Applied the existing concise layout to Tested lazy dumplings: six short steps,
  caption-free photos and preserved rest/boiling timers. Recorded 45 active minutes,
  100 dumplings and medium difficulty, with 450 g cottage cheese as the scaling anchor.
- Removed packet counts and cooking water from the ingredient list. Recorded the
  author's recipe-specific tapioca measure (7 g = 1 tbsp); the global table is unchanged.
- Explicitly published waffles, crepes and lazy dumplings into Recipes, removing them
  from local Drafts while keeping publication separate from adaptation evidence.

## 2026-09-20 · Reviewed crepe copy

- Applied the concise recipe layout to author-confirmed Tested crepes in all three
  languages. Four canonical steps now match Cook Mode; the rest timer stays attached
  to the combined milk-and-rest step.
- Replaced the planning banner with a phase-linked note under total time and displayed
  the recorded 28 cm pan beside the base quantity. Removed editorial notes and repeated
  photo captions; retained the thick-base technique and visible flipping cues.
- Removed the contradictory oil spoon equivalent; canonical oil remains 25 g.

## 2026-09-20 · Concise waffle recipe

- Recorded the author's confirmation of the exact waffle base as Tested, independently
  of publication. Added an opt-in concise reading layout without editorial draft notes.
- Combined the dry-mixing steps, removed repeated checkpoints and made image captions
  optional while retaining descriptive alt text in recipe detail and Cook Mode.
- Reduced quantity-control copy, added the canonical Calculated badge only for changed
  quantities, and kept explicitly fixed pinch measures unchanged. Added multilingual
  production-component examples to the Design Lab.
- Added Ukrainian discovery aliases including «гофре» without duplicating the dish title.

## 2026-09-20 · Gram-first spoon conversions

- Added one gram-first spoon-weight table for recurring dry ingredients. Author-measured
  Schär Mix B Bread, tapioca starch, baking powder and granulated sugar values now drive
  recipe equivalents; referenced values remain labelled separately.
- Migrated managed recipe quantities so grams are canonical and teaspoons or tablespoons
  are secondary cooking aids. Ambiguous ingredient alternatives and unconfirmed cup
  measures remain explicitly unresolved instead of receiving a false gram value.

## 2026-09-20 · About and recipe testing

- Added a localized editorial About page for the Bake Again family story and testing
  method, with canonical Tested, Calculated and Suggested status treatments.
- Linked the homepage trust card directly to the testing section and documented the
  editorial story-page pattern.
- Added the localized About destination to the primary site navigation.

## 2026-09-20 · Publication and local drafts

- Split public published recipes from local-only unpublished working records.
- Guard draft, recipe and Cook Mode routes with development plus loopback-host checks.
- Cards now show title, explicit time basis, difficulty, flour and collection links.
- Remove duplicate category eyebrows and repeated Tested labels from public cards.
- Reuse the production card for multilingual Design Lab examples.

## Unreleased

- Simplified reusable-cream choice cards: Tested is now stated once in the introduction,
  a chocolate Recommended label crosses the preferred card's top edge without reserving
  an empty row on its peers, radios sit at the top right, and left-aligned recipe links
  align across the card row. Added the production selector to Design Lab.
- Reduced the shared Recipe and Cook Assistant drawer title to the dedicated 24px
  contextual-title token, keeping long localized headings subordinate to recipe content.
- Moved About to the end of primary navigation and kept the four public destinations on
  one mobile row at 390px in English, Spanish and Ukrainian when local Drafts is absent.
- Added a subtle semantic boundary to recipe cards so collection links remain visibly
  attached to the recipe above in one-column catalogues.
- Aligned each pre-start clock with its “Keep in mind” heading and indented the supporting
  copy consistently across responsive layouts.

- Kept the shared Save control circular beside long recipe titles by preventing flex
  shrink, and aligned its saved state with the Design Lab's filled bookmark silhouette.

- Added localized recipe collections to the inventory and homepage: Breakfast, Every day,
  Celebration, With cottage cheese and Batter on hand. Collection links now filter the
  catalogue and every recipe card names its applicable collections.

- Refined the shared recipe overview: active time first, total time and optional planning
  guidance below, a compact status badge with aligned evidence text, and horizontal
  rules only. Product and Design Lab now render the same component in three languages.
- Added phase-linked planning notes to the recipe timing model and shortened Napoleon's
  yield to two cakes; layer counts remain in its description and yield details.

- Added one normalized recipe-overview model for all 17 recipes: time, yield, difficulty
  and flour, with explicit nulls for unknown facts.
- Replaced the large evidence panel with a compact evidence row and removed equipment and
  geometry from the recipe hero overview.
- Grouped total and active time into one fact, kept flour in a full-width row and added
  the responsive Recipe overview reference to the Design Lab.

- Replaced the Easter-bread placeholder with the complete Paska 2.0 working recipe:
  four ingredient groups, twelve Ukrainian and English method steps, practical tips and
  observable checkpoints. Marked the exact softer adaptation as Suggested until it is
  bake-tested, preserving adaptation-specific provenance.
- Added seven localized Paska 2.0 process photographs to recipe detail and Cook Mode,
  covering the decision-critical yeast, dough, proofing, baking and cooled-crumb states.

- Replaced the banana-fritter placeholder with a tested banana-pancake adaptation using
  Schär Mix B Bread. Added six concise Ukrainian steps, practical tips, observable
  checkpoints, localized facts, a new cover and five step photographs while retaining
  explicit publication gaps for the flour weight and any liquid adjustment.
- Added five localized process photographs to the sponge-cake recipe and Cook Mode,
  covering the two whipped mixtures, both folding stages and transfer to the long form.

- Prepared the sponge cake for the shared Ukrainian recipe flow with all six original
  steps, separate sugar quantities for whites and yolks, source-backed tips and
  checkpoints, localized practical facts and photo-verified corrected quantities. Kept
  explicit gaps for the long form dimensions, doneness cue and total timing.

- Added localized step photography to the fruit sponge roll and the incomplete prune-cake
  working record. The prune recipe now uses the shared Ukrainian recipe composition,
  separates the partially transcribed cake, cream and glaze ingredients, and keeps Cook
  Mode unavailable until the unreadable core method is confirmed.

- Prepared the fruit sponge roll for the shared Ukrainian recipe flow with six
  source-backed steps, localized ingredients, one observable checkpoint, three practical
  tips and explicit gaps for the oven temperature, rolling method, fruit quantities and
  total time.

- Moved the Napoleon product route onto the shared recipe-detail composition. Detailed
  recipes now carry their Tested evidence into that shared surface, while the canonical
  source retains all 19 Ukrainian method steps. Added concise Ukrainian action titles,
  locale-aware duration labels and localized review notes to the shared presentation.
  Removed the former Napoleon-only recipe renderer, adjustment/assistant wrappers and
  styles; the Design Lab reference now exercises the shared recipe page as well.

- Reworked the Crinkle Cookies method into concise titled actions with quantities,
  practical tips and observable checkpoints. Added six localized instructional photos,
  exposed detailed-recipe `mediaIds` through the shared Recipe Detail and Cook Mode
  adapter, and resolved the powdered-sugar quantity as 100 g.

- Added the shared `RecipeStepContent` structure for recipe detail and Cook Mode: the
  contextual assistant action now sits with the heading, practical tips always precede
  instructions, and checkpoints remain after the action they verify. Added the compact
  warm-background tip treatment, aligned checkpoint labels and messages in one row and
  updated the Design Lab example.

- Rebuilt Cook Mode as a four-screen working flow for crepes while preserving all five
  canonical recipe steps. Added one-action `Done, next` navigation, completion and private
  notes, versioned session restoration, 15/20-minute timers that survive navigation, an
  all-steps drawer, an ingredients drawer and an optional Screen Wake Lock control.
- Consolidated recipe and Cook rendering on shared `StepMediaSequence`,
  `RecipeIngredientList` and `RecipeStepGuidance` components with documented variants.
  Removed route-specific photo renderers, made multi-image rails keyboard-focusable and
  retained the approved 3-up / 52% tablet / 82% mobile responsive sequence.
- Reduced Cook step headings and tightened its work-column rhythm at laptop and mobile
  widths. Crepes now expose concise localized action lists, step-specific ingredients and
  observable checkpoints without adding decorative photos to simple actions.
- Added semantic Cook title and content-width tokens plus the shared keyboard focus-ring
  colour to the machine-readable and CSS token sources.

- Fixed the shared Cook Mode adapter so source-backed recipes retain localized step copy
  and ordered step photography. Also localized the shared Cook Mode navigation, progress,
  callout, timer and media accessibility labels in English, Spanish and Ukrainian.

- Made the source-backed `Use what I have` anchor recipe-specific; crepes now calculate
  from the available egg count rather than flour, with a localized whole-item unit.

- Added shared structured recipe facts for source-backed yield, geometry and timing, and
  aligned the pre-start guidance row so its clock and label sit together across locales.

- Localized the source-backed recipe scaling control in English, Spanish and Ukrainian,
  made it available on every inventory recipe page and formatted scale factors for the
  active locale. Recipes without a supported numeric anchor retain an explicit localized
  locked state.

- Reworked shopping into one unambiguous path: read-only recipe ingredients open a shared
  modal drawer for selection, with compact headings, select/clear actions, explicit
  alternative choices, water deselected by default and a sticky counted confirmation.
  Added explicit duplicate-batch handling, View list/Undo confirmation, persistent browser
  guidance, localized recipe links and conditions, bought-item cleanup, single-item Undo,
  confirmed Clear all and a denser responsive shopping page.
  Added the `layout.shoppingContent` token for the focused shopping work column.

- Consolidated recipe discovery into the home page: the Recipes navigation item now
  matches the Bake Again wordmark destination, and former catalogue URLs redirect home.

- Simplified Shopping-row removal to a standalone terracotta trash icon with a 44px
  accessible hit area, no white circular surface and clearer separation from quantity.

- Replaced the ambiguous ingredient amount pair with canonical `base` and optional
  `equivalent` quantities. Shopping uses only `base`; name-only items remain explicit.

- Reduced step-photo cards at tablet widths to a compact, nearly two-up horizontal
  sequence, while preserving the three-up desktop grid and the larger mobile scroll card.
- Replaced the ambiguous ingredient `Add all` interaction with an explicit, two-step
  shopping-list review. This earlier dialog treatment was superseded by the shared drawer
  and read-only ingredient-list pattern above.
- Standardized recipe-detail headings on the Napoleon two-line treatment: a dark,
  explicit gluten-free descriptor followed by the terracotta italic dish name in all
  three locales. Added the shared heading to the Design Lab.
- Made the gluten-free adaptation explicit in every localized recipe-detail heading while
  keeping catalogue-card titles concise, and removed the duplicate source title beneath
  working-record headings.
- Aligned recipe step numbers with their titles while keeping optional timing metadata
  in a separate row above the heading across source-backed and detailed recipe layouts.
- Split ingredient quantity display into a required primary measure and an optional,
  visually quieter secondary equivalent. Migrated source-backed recipes and added the
  paired-measure state to the Design Lab.
- Added a localized ingredients-only variant for translated source-backed recipes, so
  reviewed quantities remain visible without exposing untranslated adjustment controls.
- Extended the step media sequence to source-backed recipe pages with localized labels,
  alternative text and captions. Verified the three-image layout at 390/900/1440px.
- Assistant release audit: preserve Close focus on open, during loading and after
  nested action review; announce loading once; localize offline/network/JSON errors
  and avoid duplicate error announcements. Updated the shared Design Lab example and
  component contract.
- Prevent the assistant header from clipping the composer at 200% text size: use a
  compact header and complete-drawer scrolling when text-relative width is limited.

- Hardened the contextual assistant with shared question/history limits, a localized
  missing-runtime disabled state, signed anonymous safety sessions, server throttling,
  total deadlines, stable error mapping and content-free operational telemetry. Added
  a 45-case en/es/uk offline eval gate with 100% required critical-safety pass rate.

- Added the `displayCyrillic` typography token and locale-aware Literata display font for
  Ukrainian, avoiding browser fallback in headings. Updated the home promise, supporting
  copy and search text in Spanish and Ukrainian; added Spanish headline spacing for the
  italic accent line. Checked the responsive hero copy at 390px, 900px and 1440px.

- Added controlled assistant action review for `open-scaling` and `add-shopping-items`,
  with explicit confirmation, canonical quantities/evidence, ingredient-choice radios,
  cancellation and a no-write multilingual Design Lab example. Checked at 390/900/1440px.

- Added the shared contextual assistant drawer for Recipe Detail and Cook Mode, including
  real API submission, bounded history, request cancellation, localized lifecycle states,
  structured evidence rendering and modal keyboard behavior.
- Added the `layout.assistantDrawer` token and a live Design Lab assistant example.
- Localised the evidence badge contract: icon, written status and explanation are now
  locale-aware while the evidence-state semantics remain unchanged.
- Clarified the earlier distinction between preparation and shopping selection. The
  preparation-checkbox pattern was later removed from recipe pages in favour of one
  shopping-selection surface.
- Unified the Ingredients heading and ingredient-row primitives across detailed recipes
  and source-backed working records.
- Standardised product and Design Lab checkbox states on `BakeCheckbox`.

## 1.0.4 — 2026-09-09

- Added documented anonymous personal-state patterns for Save, Shopping rows,
  ingredient-choice review and practical empty states.

## 1.0.3 — 2026-09-09

- Documented the Cook Mode entry and unavailable-source state. Recipe pages now use the
  same explicit action whether the archived source supports step-by-step cooking or only
  preserves an incomplete record.

## 1.0.2 — 2026-09-09

- Added the documented language-switcher pattern: native language names, explicit
  selection state, keyboard menu behaviour and locale-specific navigation.

## 1.0.1 — 2026-09-08

- Recipe adjustment now treats baking size as an independent constraint and combines it
  with either batch scaling or scaling from an available ingredient.
- Compacted the adjustment title and reset action so they fit on one line.

## 1.0.0 — 2026-09-07

- Approved Warm Precision / Review applied as the visual foundation.
- Established cream, warm-white, linen, chocolate, cocoa and terracotta semantic roles.
- Defined Newsreader and Manrope typography roles.
- Established Tested, Calculated and Suggested evidence states.
- Added baseline layout, spacing, photography, accessibility and localisation rules.
- Added an explicit, opt-in dark semantic mode for future product validation.
- Tightened the 390px homepage hero so food and search enter the first viewport.

## 2026-09-20 — Working catalogue search

- Connected GET search queries to ranked catalogue results, combining collection filters.
- Added canonical ingredient, multilingual title/category/collection matching, curated
  dish aliases and word forms, prefix matching and limited typo tolerance.
- Reused the shared search form in the homepage and Design Lab, with retained input,
  result counts, empty-result guidance and wrapping for long search headings.

### 2026-09-25 — Recipe components and author cake media

- Added fixed recipe-part composition and linked standalone glaze/cream pages using
  the shared recipe detail; full method remains inline in the host cake.
- Extended the existing step media sequence with optional author video (native
  controls, muted initially, inline, no autoplay), documented in Design Lab.
- Added a distinct label for author photographs with AI-edited backgrounds/plates.

## 2026-09-25 — Basic analytics

- Shared recipe, search, language, shopping, Cook Mode and assistant controls now emit
  named Umami events. Visual treatment, keyboard behavior and provenance are unchanged.
- Existing Design Lab examples exercise the same controls; Design Lab and local visits
  are excluded from collection. No new tokens or visual variants.
- Privacy content explains basic analytics in Ukrainian, English and Spanish.
- Event semantics and the data allowlist are documented in `docs/analytics.md`.

## 2026-09-25 — Production media pipeline

- Source-quality recipe imagery now lives outside `public` and remains versioned in
  GitHub. Production builds generate referenced WebP delivery assets automatically.
- The generated set caps width at 1800 px, removes metadata, omits unused source files
  and enforces a 64 MiB media budget. Image content, crop and alt text are unchanged.

# 2026-09-26 · Final plum recipe editorial treatment

- Added optional suppression of the hero image-origin overlay while retaining source
  metadata. Empty evidence explanations render only the existing status badge.
- Optional ingredients use parentheses. The Ukrainian concise Design Lab example now
  uses the final plum recipe, with its badge-only overview and optional xanthan.
- Removed redundant preparation notes and checkpoints from the plum recipe; clarified
  sugar allocation and kept only useful technique/readiness guidance.

## 2026-09-26 · Prune cake author bake and photographs

- Replaced the old transcription with the author's actual 65 g cocoa / 70 g condensed
  milk bake, the 700 g combined cream base and the confirmed 200°C, 30 + 20 minute bake.
- Reused the existing Before you start, tip and checkpoint components with concise
  instructions in Ukrainian, English and Spanish. No new visual variant or token.
- Replaced synthetic illustrations with six edited author process photos and a
  linen-table hero; the preparation kitchen is used only for process imagery.
- Kept author spoon weights local to the recipe and shared chocolate glaze unchanged.
- Added an optional source revision ID, shared by reading/shopping and Cook Mode,
  so previous bake sessions do not silently attach to changed quantities and timers.

- Prune cake clarification: corrected tested tin to 24 cm and method to two layers with edge trimmings; shortened evidence and hid photo notes using the existing content setting. Added two process photos; no new UI variants.

## 2026-09-26 · Recipe note wording

- Renamed the bake-memory eyebrow to “Your recipe note” and updated its Ukrainian
  and Spanish translations. The Design Lab example now uses the same wording.

## 2026-09-27 — release audit fixes

- Keep evidence specific to optional recipe + cream combinations, including scaled
  versions, and expose the localized badge in Cook Mode.
- Share canonical localized method content and explicit quantity scaling with Cook Mode.
- Add localized 404 recovery using existing page and button patterns.
- Let mobile Cook navigation allocate natural widths and wrap actions at enlarged text;
  reserve proportional bottom space and keep header evidence readable.
- Add all-language release state examples to Design Lab; preserve existing tokens.


## 2026-09-27 — re-audit follow-up (D01, R01, R02)

- Render configured method steps on recipe detail, matching the ingredients and Cook Mode.
- Block unresolved Napoleon quantities/geometry with a localized explanation, preserving
  the requested URL instead of silently starting a Tested base configuration.
- Render the requested Cook configuration from the initial HTML, before hydration.
- Make prune-cream and apple-fritter notes valid at every scale without changing base
  quantities, ratios, IDs or stored data. Clarify the cream-selector documentation.
- Add the multilingual scaling-consistency Design Lab example and production-render
  regression checks to both the pull-request workflow and manual release gate.

## 2026-09-27 — Recipe-backed step questions

- Audited every canonical step: 27 recipes, 165 steps, 128 question/answer pairs in
  UK/EN/ES; 45 simple steps intentionally omit local help.
- Extended the shared assistant drawer with instant prepared answers, written source
  labels, answer focus, and a distinct typed-AI composer where supported.
- Removed generic suggested prompts; prepared help follows scaling, selected creams
  and grouped Cook steps without inheriting Tested status.
- Added multilingual Design Lab examples and source-change regression checks.

## 2026-09-27 · Assistant abuse protection

- Added localized custom-question allowance and deferred verification to the shared drawer.
- Kept prepared answers unlimited and available during AI/verification outages.
- Reused existing retry, composer and status styles; documented the Design Lab example.

## 2026-10-04 · Quieter site navigation

- Kept only the text underline for the active navigation destination.
- Moved Shopping list to a quiet trailing utility link with a trailing bag icon; the mobile menu uses a subtle divider and aligned labels.
- Updated the shared Design Lab header example and navigation contract.


## 2026-10-05 — Tea setting in cake photography and sharing preview

- Promoted the reviewed author Napoleon photo with ivory linen, glass teapot and porcelain cup; matched the backgrounds of the prune and celebration cakes without changing recipe facts.
- Updated the sharing image and Design Lab example to v4. A versioned `/share-image-v4.webp` crawler route serves prepared WebP with its explicit media type; the earlier route remains an alias. Recipe links use their respective new catalogue photos.
- Original photographs and previous source assets remain available; only referenced delivery files enter the media bundle.

## 2026-10-09 — Phase C local account components

- Added token-based account fields, collection editor, conflict/import/deletion states
  and quiet sync notice using the shared Button; localized uk/es/en examples in Design Lab.
- Distinguished on-device save from confirmed cloud sync. Guest recipe/Cook layouts and
  adaptation provenance remain unchanged. External login remains gated until verified.

## 2026-10-10 — Account confirmation email

- Extended the existing email composition with a branded UK/ES/EN auth variant.
- Added inert Auth Email Design Lab examples and signup locale metadata.
- Newsletter and DOI generated output remains byte-for-byte unchanged.

## 2026-10-10 — Simple account-only saves

- Added an in-place sign-in gate for personal saves, preserving selections/drafts.
- Removed guest import, retry controls and routine sync indicators from the UI.
- Moved collections to Saved; simplified My account and kept data controls folded.
- Added show-password/autofill and minimum 8 without composition rules.
- Verified UK/ES/EN at 390/900/1440; raised the provider minimum from 6 to 8.

## 2026-10-10 — Account and personal navigation review

- Move Shopping and Account to the header utility group; add a shared-dropdown avatar
  menu with native destination links and sign-out. Compact navigation begins at 1120px;
  mobile language selection moves into Menu, keeping shopping/account directly available.
- Compose Account from visible email, practical destination links, security, data/privacy
  and sign-out. Chevron disclosures identify password/deletion controls. Keep recovery
  independent of personal-data availability and reset hidden deletion confirmation.
- Give guest auth modes explicit headings, contextual explanations and focus handling.
  Use neutral Close in the gate and consistent guest personal-page headings/loading.
- Reuse these production sections in UK/EN/ES Design Lab fixtures. Existing semantic
  tokens cover all new composition; account avatars extend the documented round marks.
- Verification: typecheck, lint, production build (including media preparation) and all
  47 personal-data tests passed. Browser QA covered signed-in and isolated guest views
  in UK/EN/ES at 390/900/1440px without horizontal overflow, avatar-menu navigation,
  keyboard dismissal/focus return, mobile language selection, auth-mode heading focus,
  guest Saved/Shopping, and clearing deletion confirmation on collapse. Design Lab's
  long fictional email wraps at 390px. Existing sign-in was preserved; no password
  change, email delivery, data deletion or new authentication was submitted.

## 2026-10-10 — Simplify account settings

- Remove the account data/privacy section, including export and bulk-deletion controls.
  Remove the corresponding availability claim from privacy copy in UK/EN/ES.
- Move sign-out to a shared, accessible ghost icon Button at the right of the account
  heading; reuse AccountHeading in the Design Lab. Keep the existing sign-out handler
  and pending-save protection.
- Persistent browser authentication remains enabled (localStorage, persistSession and
  automatic token refresh); no application-level session deadline is introduced.
- Verified typecheck, lint and production build (144 prepared media files, 30.12 MiB).
  Signed-in UK/EN/ES layouts pass at 390/900/1440px; the UK guest layout passes the
  same widths and has no sign-out control. The sign-out icon has a visible keyboard
  focus ring. Existing login survives fresh page loads; no credentials were submitted.
- Read-only hosted Supabase verification: session lifetime and inactivity timeout are
  both 0 (never), single-session enforcement is off, and access-token expiry is 3600s.

## 2026-10-10 — Payhip receipt and customer library

- Add token-derived `account.css` and a library example to the external-provider Design Lab. Publish the library skin and receipt wordmark/UK subject and body.
- Configure both trial download pages through Beta Content Editor with UK guidance and optimized delivery files. The final download frame does not inherit library CSS; retain its native controls.
- Verify both actual downloads by SHA-256 and 390/900/1440 widths. New receipt email-client rendering and new-copy phone opening/saving remain unverified.

## 2026-10-12 — Reel / Story food-first approved

Approved by Sasha: expanded food area, compact copy, soft feathered header-to-photo edge on every scene, larger gluten-free badge and horizontal stamp-to-badge opening. Reusable Swift component, JSON parameters and transparent PNG sequence saved in templates/instagram-reels. Separate 9:16 Story export is now the default. Media Design Lab example: media/instagram/templates/reels-food-first-v1/review.html. Web components and carousel patterns unchanged.

## 2026-10-12 · Recently viewed section width

- Give RecentRecipes an explicit available width within the shared flex page shell,
  capped by the existing page-width token. Inline-size containment no longer
  collapses the heading, Clear button and compact recipe cards into a narrow column.
- Keep viewing history browser-local and independent of account saves. The existing
  UK/EN/ES Design Lab examples reuse the corrected section; no tokens changed.
- Verified the real home section in UK/EN/ES at 390/900/1440 CSS px without
  page, section or card overflow; existing compact-card fixtures also wrap.

## 2026-10-12 · Account email request completion

- Extend AccountFields with a focused Check your email completion screen after
  successful signup/recovery requests. Show the requested address, localized
  next steps and inbox/spam guidance; remove the sending form and submit button.
- Offer explicit Back to sign in and Use another email actions. The password input
  unmounts after submission. Recovery copy does not disclose account existence.
- Guard running account actions synchronously against double submits; errors and
  rate limits keep their feedback without claiming delivery.
- Add inert signup/recovery completion examples in UK/EN/ES to the Account Design Lab.
- Verified 18 completion layouts (2 requests x 3 locales x 3 widths), real recovery
  request/delivery, removed submit form, focused heading and both return actions.

## 2026-10-12 · Optional Reel badge letter spacing

- Extend the existing GlutenFreeBadge component with optional configuration `letterSpacing`; omit it to preserve the approved default. Keep motion, glyph-bound centering and overflow checks.
- Document an IG-011 review variant using the existing Manrope Bold 700 font, 44 px, 1.2 px tracking and 24 px extra separation before the food image. No new global visual approval or changes to the default JSON/PNG overlay.
- Add the variant to the Media Design Lab. Verified 180 decoded frames, full playback, controls and both review/lab layouts at 390/900/1440 px.


## 2026-10-12 · Password recovery and service emails

- Extended the account form with a dedicated verified recovery state, known email,
  matching new-password fields and a completion view. Reuses existing tokens,
  Buttons and identity treatment; Design Lab includes all three languages.
- Added the localized recovery email variant to the existing token-derived email
  generator. Confirmation and recovery links verify a one-use token on the
  account page, including when opened in another browser. Invalid links offer a
  new request instead of silently presenting normal login.

## 2026-10-12 · Password update feedback

- Reused the recovery and account settings forms with localized, actionable password
  errors. An unchanged password now asks for a different password in both fields;
  provider error text and credentials never enter consumer copy.
- Added the different-password reminder and unchanged-password alert to the shared
  UK/ES/EN Design Lab recovery examples. Existing tokens and controls are retained.
- Supabase Auth logs confirmed the owner’s failed update at 18:05:12 UTC returned
  422 because the new password matched the previous one. A successful owner retry
  and subsequent sign-in remain required before activating production accounts.
- Verified UK/ES/EN at 390/900/1440px without overflow; 55 personal-data and
  auth regression tests passed, including password error classification/privacy.

## 2026-10-12 · Approved badge v2 palettes and IG-011 header

- Sasha approved the IG-011 v3 typography/spacing and two reusable background variants: existing Manrope Bold 700 at 44 px with 1.2 px tracking, shared 456 × 104 badge and unchanged motion.
- Save cream and terracotta configurations plus separate optimized transparent PNG archives. Extend the existing component with drawThemed, preserving draw and legacy v1. Export palette colors from semantic tokens; keep originals and prior exports.
- Apply the approved IG-011 header to full Reel v7 and Story v2 for review. Update Media Design Lab and documentation; verify 600/360 decoded frames, full playback, overlay alpha/geometry, both animations and 390/900/1440 layouts. Approval does not publish the videos.


## 2026-10-14 · Lazy-dumpling series review variants

- Extended existing Reel cover renderer with optional showMascot and version fields; default legacy appearance and names preserved. Reused semantic palette, fonts and GlutenFreeBadge.
- Added a Media Design Lab example with six Reels/covers, full and cropped previews, standalone Stories, carousel and PDF. Kept opening stamp motion and single compact CTA over moving food.
- Checked responsive review at 390/900/1440 CSS px, sampled video frames and decoded all 16 videos with audio. Author approval, actual platform crop and phone verification remain pending.


## 2026-10-14 · Chocolate cake media series

- Documented optional missing mascot in shared static cover generator; existing mascot configurations retain their appearance.
- Recorded author-confirmed moving-food CTA in machine defaults and linked the seven-material cake series as a Media Design Lab example.
- Verified all 12 carousel slides, 3 cover crops/grid, full decoding and browser playback of 5 videos, and responsive review at 390/900/1440px. Imported 20 optimized assets into 7 Mac Photos albums and saved 7 iCloud Notes; phone availability and actual Instagram crop remain unverified.

## 2026-10-15 — Social recipe sequence review variant

- Extended existing social `.batch` into `.recipe-sequence` for complete recipe carousels; inherited semantic colors and prepared fonts.
- Added mixed-series review example with responsive reuse of the chocolate-series review page, 3:4/4:5 cover checks, captions, alt descriptions and unified calendar.
- Photo-video variant reveals first title after the approved opening badge completes its travel (1.5 s), avoiding overlap; optional image credit uses semantic colors.
- Verified 23 slide layouts, 9 full video decodes/playback checks and review widths 390/900/1440. Author approval and actual Instagram crop remain pending.


## 2026-10-15 · Full-photo recipe carousel variant

Extended the existing social batch component with recipe-full-photo for IG-024 v2: full-canvas author photography, naturally sized upper text overlay, shared fonts and semantic tokens. All 10 exports and 390/900/1440 review layouts checked. Prior media preserved; author review pending. Example: `media/instagram/mixed-series-v1/working/plum-photo-v2.html`.


## 2026-10-15 · Apple carousel full-photo reuse

Applied the existing full-photo recipe variant to IG-025 v2 without new component styles. Replaced stock apples with the author photograph; seven exports and responsive review verified.


## 2026-10-15 · Napoleon carousel full-photo reuse

Applied the existing full-photo recipe carousel component to IG-026 v2, preserving all step text and photographs. Six exports and responsive review verified; previous version retained.
## 2026-10-15 · Мовні варіанти Reel IG-016

- Спільний `GlutenFreeBadge` читає необов’язковий `text`; default український.
- Cover і рендерер тортів підтримують локальну `badgeConfiguration` без зміни стандартної композиції.
- [Media Design Lab](../media/instagram/IG-016/language-pilots-v1/review.html): ES/EN відео й обкладинки; наявні шрифти/токени, 390/900/1440, 3:4/4:5, повне відтворення і desktop-завантаження перевірено.

## 2026-10-18 — Chocolate lead magnet

- Extended EditorialInvitation with a food-first lead-magnet composition and an
  inert Design Lab example; added inline NewsletterSignup using the existing UK
  Brevo form, existing email field styling, Button and shared Turnstile loader.
- Added the optional UK welcome gift block to the token-based email generator.
- The new service route is UK-only, noindex/nofollow, absent from sitemap/menu.
  Production deployment and delivery verification are tracked separately in
  output/activation/lead-magnet-shokolad-2026-10-19/results.json.
- Dark focus now explicitly resolves to its existing primary-strong token in CSS
  and the portable theme map, including nested Design Lab theme examples.
- Dark primary-button normal-text contrast corrected from 4.45:1 to 4.54:1;
  introduced action.primaryHover so the existing brighter dark text/focus token
  is not used as a white-text button background. Dark hover is 5.45:1. The light
  composition is unchanged. Updated CSS, portable tokens, Button and foundations.

## 2026-10-19 — Crepes PDF delivery

- Added a service-page composition of existing food photography, Button and
  EditorialInvitation, with two stable PDF links and practical next steps.
- Added the same composition to Design Lab `#recipe-downloads`; no new tokens.
- The page is noindex and excluded from sitemap. PDF links request fresh cache
  validation; Umami records only the two public file IDs.


## 2026-10-21 · Recipe-specific PDF email delivery

- Extended the shared editorial invitation and inline form to chocolate and
  crepes, with identical consent and feedback for new and existing subscribers.
- Added a token-derived email variant with the two crepes downloads in one email,
  API DOI preview and light/dark Design Lab examples for both invitations.
- Reused the subscribed-page styles for confirmation feedback. Layouts on both
  recipe forms fit at 390, 900 and 1440 px. Provider delivery is checked separately.

## 2026-10-22 · Confirmation return feedback

- Reuse the existing subscribed-page feedback for a missing return token and a
  refreshed completed return. Keep only a non-personal, expiring delivery result
  in session storage; refreshing a completed page does not report an expired link.
- Recipe-specific delivery verified in real email: native DOI then one crepes
  email with both PDFs, immediate requests for confirmed subscribers, and no
  duplicate email after replaying the DOI link.

## 2026-10-24 · Author photograph for crepes

- Replaced the generated crepes preview with Sasha’s 20 October stack photograph in
  the catalogue, recipe, lead magnet, download page and generated search images.
- Preserved the previous source and all seven new camera originals; only orientation
  is normalized; responsive crops use the existing components. Existing components and Design Lab delivery examples
  use the same image. Recipe facts and evidence status are unchanged.
## 2026-10-31 · Napoleon hero photo review

- Added a crop from the author’s `IMG_2359.HEIC` as the first local-preview candidate
  for the homepage and Napoleon recipe hero. The crop keeps the cake and cut layers
  prominent without retouching the background. Existing image components and the
  recipe Design Lab example use the new asset; publication remains pending review.

## 2026-10-31 · Napoleon listing card photo review

- Kept `IMG_2359.HEIC` as the selected homepage and recipe hero. Added a separate crop
  from `IMG_2341.HEIC` for Napoleon listing cards, using the existing RecipeCard
  composition and responsive image treatment. No background extension or retouching;
  the Design Lab card example uses the same catalogue data. Publication remains pending.

## 2026-10-31 · Napoleon card linen edit

- Enlarged the Napoleon cake within the listing card image and extended the existing
  linen napkin into the full background. Preserved the mandarin bowl at left. The
  final local composition centers the cake and leaves only a partial glimpse of
  the mandarin bowl at the left edge. The documented RecipeCard focal-position variant
  retains that glimpse when desktop cards crop the photo. Earlier edits, the unedited crop and camera
  original remain available; the homepage and recipe hero still use `IMG_2359.HEIC`.
  The card edit is for local review.

## 2026-10-31 · Coordinated recipe-card photography review

- Enlarged the Napoleon cake in its listing card to match the scale of neighbouring
  food plates and warmed the linen tone. Added a card-specific edit of the author's
  real lazy-dumpling plate on beige hemstitched linen and a separate crepe-stack edit
  on the same textile. Recipe-detail photography stays as before; Design Lab now
  shows all three card treatments together. These are local review assets.

## 2026-10-31 — Community contract before UI implementation

- Added `community.uk.md` for the planned guest review form, exact-version rating,
  independent photo moderation and post-publication NewsletterInvitation variant.
- This is a documented extension contract; no new visual components, production UI
  or Design Lab examples have been introduced. Responsive and keyboard verification
  belongs to the next UI implementation stage.


## 2026-10-31 — Guest photo interaction clarified

- Sasha removed the separate photo publication consent step. The community form
  contract now calls for immediate local preview after file selection, removal
  and clear upload state. The review/photo UI and Design Lab example are still pending.

## 2026-11-01 — Canonical Recipe schema 3

- All 27 recipes, including 5 unpublished records and reusable creams/glaze, share one
  canonical contract. Localized projections replace the detailed/source authoring split.
- Existing overview, ingredient, Cook, print and shopping components share quantities,
  composition and scaling rules. Evidence is version-specific, never hardcoded Tested.
- Explicit unknown/not-applicable geometry and unknown yield; no invented baking facts.
- Design Lab `#canonical-recipes` covers UK/EN/ES status and unknown states using existing
  components and semantic tokens. No new visual tokens or media were introduced.

- At 200% text and 390px, the shared Cook header wraps recipe identity and evidence
  independently; the question button wraps long EN/ES labels. This fixes a squashed
  title and horizontal overflow found during the canonical-model visual review.

## 2026-11-04 — Recipe lesson links and free-step preview

- Added exact-version and language-gated lesson step links to recipe and Cook Mode;
  native anchors, decorative thumbnails, visible focus and print exclusion.
- Added the disabled-by-default free lesson section, orientation-aware native player,
  optional captions and matching gated Recipe VideoObject; Design Lab includes its
  awaiting-media state. Added invariant chocolate/warm-white lesson surface tokens.


## 2026-11-07 · Napoleon lesson sale banner

- Reused the dark editorial banner with three actions for checkout, lesson details
  and the free eighth step. The purchase action has visual priority and fills
  its row on phones.
- The banner and lesson overview use the video manifest's full duration. The
  free-step link opens with the player in view. Design Lab shows the sales layout
  in UK, EN and ES.

## 2026-11-04 · Site-hosted Napoleon lesson

- Added the lesson player variant and Design Lab example with paired orientation
  sources, numbered steps, explicit locks/checks, optional local resume and native
  keyboard controls, using existing semantic tokens.
- Added Ukrainian description/login/access page compositions; sale stays planned
  pending actual media/provider/phone verification. No new evidence status.

### 2026-11-05 — Lesson purchase arrival
- Added automatic purchase arrival status and recovery using existing controls.
- Purchase CTAs use the shared site checkout route. Price copy includes VAT.


## Lesson arrival · 2026-11-06

Waiting uses “Відкриваємо твій урок. Це може зайняти кілька секунд”. After a verified claim and reload, a polite status confirms “Урок відкрито — можна дивитися”. The success marker alone never grants access. Purchase email uses a named HTML access link with a plain-text fallback. Anonymous account initialization preserves independent purchase access.


## Послідовне відтворення · 2026-11-06

LessonPlayer defaults to continuous playback for paid access. The existing aria-pressed toggle explicitly labels on/off; toggling changes only automatic advance, leaving native playback/pause controls independent. The final step stops without looping. Preview remains inert.

## Meta consent panel · 2026-11-06

- Added the shared nonmodal cookie panel with equal outline actions, native privacy
  link, visible focus and localized footer settings; reused semantic tokens and Button.
- Added uk/en/es Design Lab examples and local fixed-panel review fixtures.
- Added consent-aware Meta events with no checkout/purchase emission; preserved Umami.
- Recorded Sasha’s €9 lesson price in the catalog without activating its planned offer.

### Neutral cookie copy · 2026-11-07

Sasha requested neutral banner wording: advertising measurement and personalised
ads based on visited pages, without the original Bake Again retargeting phrasing.
Updated uk/en/es together; consent version 2 requests a fresh choice. Privacy copy
remains as specified.

## 2026-11-07 · Napoleon lesson media

- The lesson player selects a prepared poster for the active orientation, with the
  Stream thumbnail as fallback. The lesson summary and step list use durations from
  the media manifest.

## 2026-11-14 — Facebook lesson recovery

- Reuse the lesson notice for Facebook's external-browser instructions; add an
  inert Design Lab example with the exact production copy.
- Free step 8 can recover through a labelled Cloudflare iframe after a failed
  primary player/API or playback timeout. Existing tokens, food posters, purchase
  actions and private lesson access remain in use.

## 2026-11-16 — Free lesson autoplay and watch progress

- Start the guest preview muted when its player becomes visible. Keep the
  labelled manual Play and add a visible “Увімкнути звук” overlay.
- Count confirmed playback, unmute and watched portions on the standard and Stream
  players; seeking forward alone no longer marks a step watched.
