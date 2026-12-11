# Base components

## Recipe utilities (2026-10-09)

- `RecipeUtilityActions` uses existing ghost Buttons below the ingredient list, beside the secondary shopping utility.
  An inline labelled URL field, Copy button, live result and Close button returning
  focus to Share are always available. Supported devices also get Send using for
  native sharing. Both preserve the current resolved quantities and cream. Browser
  permission failure offers manual copying; cancellation never announces success.
- `RecipePrintView` is reached with `view=print` on the recipe's localized URL.
  It consumes the same composed/scaled structured recipe as the normal view and
  reuses RecipeOverview, RecipeIngredientChecklist and RecipeStepContent. The screen
  toolbar provides Back and Print/PDF; print media hides it. There are no private
  notes, shopping state, AI controls, social links or tracking parameters in output.
  `RecipeOverview.expandEvidence` prints the full evidence explanation without a
  closed disclosure. Selected quantities always retain their own evidence status.
- Published recipe pages end with two server-rendered recipe lists. Show up to four
  related catalogue recipes, then up to four more in varied collections. Use the
  localized collection name when all related cards share it. Component pages link
  back to recipes that use the component. Empty lists take up no space.
- The `discovery` RecipeCard variant pairs a landscape food image with a linked
  h3 title. Four columns become two on narrow screens. Keep the whole title visible.
  Design Lab renders production lists at `#recipe-utilities` in each site language.
- A discovery card can link to a collection. Its image and alternative text come
  from a member recipe. Its visible title and accessible link name identify the
  destination collection. Design Lab includes the cards shown after breakfast recipes.
- `RecentRecipes` follows the lists and uses compact RecipeCards below a small h2.
  Its browser-local history is independent of signed-in Saved recipes. The homepage
  holds the Clear history action, focus management and confirmation. Empty history
  occupies no space except for confirmation. Design Lab uses isolated preview data.
- `NewsletterSignup` and `NewsletterInvitation` accept an optional
  `invitationCopy` prop with the title, description and action label for a
  particular placement. The strip and its dialog share this copy.
  The psyllium story in Design Lab (`#articles`) demonstrates the article placement.
- The collection placement pairs a compact editorial heading with the regular
  NewsletterForm. It starts verification when the form comes into view on a phone.
  The collection example in Design Lab uses an inert preview.
- The general website signup ends at its submit button in the idle state.
  Recipe campaigns use their own text explaining what readers subscribe to.
- `NewsletterInvitation` is a compact editorial strip: 24px display heading, short
  benefit copy and one shared primary Button linking directly to the hosted form.
  Home and recipe pages use the same email-only composition before SiteFooter.
  Social profiles appear once in that footer, never inside the invitation or in an
  adjacent follow section. Disabled signup renders nothing; the footer remains.
- The same component extends the shared Dialog with an editorial invitation:
  Bake Again wordmark, existing Napoleon food photo, localized title/body, primary
  hosted-form link, visible Close and “Not now”. Square surface, existing tokens,
  scrollable height, focus containment/return, Escape and reduced-motion support.
- `autoPrompt` is enabled only on the unfiltered home page. Require 45 seconds in
  a visible, focused tab, reaching recipes and three seconds without interaction.
  Defer while controls are focused or another dialog/menu is open. Seeing the inline
  strip cancels this visit's prompt. Show/dismiss pauses for 30 days; hosted-form
  handoff pauses for 180 days. Browser-only preference is separate from account
  data, marketing consent and verified subscription. Storage failure disables the
  automatic prompt but leaves manual links available.
- No destination means an inert Design Lab preview with a manual dialog trigger:
  no timer, persistence or external subscription action. The real server wrapper
  renders signup only with enabled, complete language-specific HTTPS configuration.
  No provider script, email field, frequency promise or extra helper copy is added.

See `/design-system#recipe-utilities` for UK/EN/ES examples and links to a scaled
printable recipe. All additions use existing semantic tokens.

Brevo integration keeps the production invitation disabled. The owner’s
2026-10-09 copy review simplified its enabled local composition as described above.
Provider-hosted UK/ES/EN drafts are external to the Design Lab; their copy, form
IDs and readiness are recorded in `lib/newsletter/brevo-forms.json`. Local DOI
email previews in `lib/newsletter/templates/` derive colours, spacing and email-safe
font fallbacks from `tokens.css`, through `npm run newsletter:prepare`. They are
confirmation messages, not a new product card or a campaign design. Never treat
the inert Design Lab examples or a reviewed hosted layout as proof of delivery.
The DOI confirmation variant puts its confirmation button directly after the
heading and one-sentence purpose; consent, ignored-request guidance and privacy
follow below. The UK copy is shortened for the chocolate recipe funnel. The
matching active Brevo UK template #5 was updated and its narrow preview reviewed
on 2026-10-20; a new delivered email still needs a phone check.

Welcome email variant (2026-10-18): the same token-derived campaign composition
accepts localized welcome subject, preheader and heading overrides from
`lib/newsletter/welcome-template-copy.json`; practical recipe links, privacy and
native unsubscribe remain inherited from the newsletter copy. The Email Design
Lab index includes UK/ES/EN welcome examples. Brevo controls delivery after DOI,
locale-list routing and single entry; previews alone do not prove those behaviors.

Hosted signup security extension (2026-10-12): UK/ES/EN native Brevo forms
add Cloudflare Turnstile after the compact consent notice and before the existing
submit button. Each form has its own Managed widget for `sibforms.com`, without
pre-clearance. Provider-owned challenge styling and language follow Cloudflare;
Bake Again copy, semantic palette and email-only fields retain the reviewed variant.
The existing Email Design Lab remains a DOI email preview; the live hosted forms
are the matching security examples, recorded in `lib/newsletter/brevo-forms.json`.
All nine widths passed and automatic client success was observed in each locale.
No submit, delivery, server-validation or suppression result is implied.

Hosted compact-notice variant (2026-10-10, owner request): purpose and locale
remain in the introduction, followed by required EMAIL, one small Text notice
and the existing CTA. The notice includes consent, withdrawal, Brevo processing
and the localized privacy link. It reuses `font-size-body-small` (14px); the native
GDPR illustration is removed. The Email Design Lab retains the full scope statement
from `confirmation.consent`. All nine hosted layouts passed the required widths.

Hosted signup review (2026-10-09, historical): all three Brevo forms reuse the page/surface/
text tokens with the existing Georgia display fallback. Native submit buttons now
use `action.primary`, `text.onAccent` and `radius.control`. Consent/privacy copy,
DOI settings and the provider RGPD illustration remain. Both the website invitation
and hosted forms were checked at 390/900/1440px in UK/ES/EN without overflow or submit.
This external review is recorded in the newsletter manifest and setup handoff.

Email-only hosted signup revision (2026-10-09) removes the language selector and
consent checkbox at the owner's request. EMAIL and the existing primary submit
button are the only subscription controls. Visible purpose-specific consent,
unsubscribe/privacy and processor copy precedes the button. Native DOI confirms
the request; language-specific lists route audiences without asking readers to
select language. No hidden/prechecked consent value is injected. Colours/fonts
remain the previously reviewed tokens. The Email Design Lab DOI examples use the
same versioned consent copy as #5/#6/#7. Hosted and DOI layouts passed all locales
at 390/900/1440px; this revision has not been submitted or delivered.

### Newsletter email variant (2026-10-09)

Single opt-in automation variant (2026-11-01): the approved UK welcome, junior-cook
card and chocolate bonus reuse this exact token-derived table composition;
EN/ES retain their welcome content with confirmation wording removed. The
operations generator in `output/activation/single-optin-2026-11-01/prepare-emails.py`
extends the existing generated HTML, preserving its semantic-token values and
email-safe fonts. Its adjacent `index.html` is the matching local Email Design Lab.
The five messages passed 390/900/1440 wrapping checks; mobile renders were
visually reviewed. Native unsubscribe remains in every footer. PDF CTAs use
absolute HTTPS URLs and open a new tab. See `lib/newsletter/README.md` for live
Brevo IDs and the separate website-release dependency.

The campaign variant extends the existing table-based email composition in
`scripts/prepare-newsletter-templates.mjs`. It resolves the same semantic page,
surface, subtle-panel, text and action tokens into inline HTML values and `bgcolor`
attributes. Keep the narrow reading column, square surfaces, wordmark with an
accent period, editorial heading and one primary CTA. Colours and spacing come
from `tokens.css`; Georgia and Arial are its email-safe fallback fonts.

`lib/newsletter/templates/index.html` is the generated **Email Design Lab** with
UK/ES/EN campaign and DOI examples. It runs as a separate loopback preview, not a
new public website route. The three campaign examples were checked at
390/900/1440px with wrapping copy and visible keyboard focus. Future recipe issues
should place their reviewed food image and practical recipe facts in the content
area; this introductory copy is a draft for reviewing the palette.

Marketing templates retain the native `{{ unsubscribe }}` placeholder and localized
privacy links in a quiet footer. The preview is not a subscription or unsubscribe
test. The owner deferred unsubscribe testing. Brevo draft #9 contains the UK HTML,
is inactive and has not been sent; ES/EN campaign HTML currently exists locally.
Gmail/Outlook rendering, automatic dark mode and provider-added Free branding need
an authorized delivery check. Do not claim browser preview proves email delivery.

## Browser icon

- `public/favicon.svg` is the compact `B.` mark derived from the Bake Again wordmark.
  Its surface, letter and period use the existing `background.surface`, `text.primary`
  and `action.primary` colours. Keep the letter and period legible at 16 × 16 px.
- The root layout explicitly links this SVG as the browser icon. The Design Lab
  principles section shows the production asset at 32 × 32 px.

## Contextual technique guide

- `RecipeStepContent` accepts a canonical `technique` reference and locale. The existing
  tip treatment shows the help before the action; recipe planning surfaces each reference
  once through `RecipePlanItem`. Plan-ahead technique help uses the same clock and written
  `Keep in mind` label as ordinary planning notes, without a nested tip background; the
  guide link remains inline in the explanation. Conditional butter alternatives keep
  their written qualification.
- `TechniqueHelp` uses the shared Drawer, with the Cook tools' right-side treatment,
  a fixed title/Close header and a scrolling body. At 900px and below it fills the viewport.
- The trigger is a real link: ordinary click/Enter opens the drawer, modified clicks and
  JavaScript-free navigation reach the standalone localized page. Closing returns focus
  to the exact link. No recipe configuration, timer or cooking progress is changed.
- `TechniqueGuide` shares the process and readiness cue between page and drawer.
  Practical technique guidance is unbadged and makes no Tested, Calculated or Suggested
  claim; recipe and adaptation evidence remains separate.
- `/design-system#technique-help` demonstrates Ukrainian, English and Spanish copy.
  Use existing semantic tokens; no new palette or typography is introduced.

## Assistant action review

- A proposed action opens a review dialog, never executes from the AI answer itself.
- Reuse the installed `Dialog` and `EvidenceBadge` through `AssistantActionReview`.
- The action is Suggested; per-line evidence describes the quantity, not the action.
- Show app-calculated quantities, pending evidence, ingredient choices and eligibility
  before confirmation. Do not preselect ambiguous ingredient alternatives.
- Keep Cancel available during validation. Disable Confirm until review/choices are
  complete and while confirming; Escape/close cancels outstanding work.
- Closing review returns focus to the parent assistant's Close control because the
  consumed proposal button is disabled. Escape dismisses only the innermost dialog.
- `open-scaling` only opens existing controls; it never applies a scale.
- Use semantic tokens and wrap long translations. Let the dialog scroll vertically
  on narrow screens; keep controls at least 44px high and keyboard focus visible.
- The matching interactive example is `/design-system#assistant-actions`, with en/es/uk
  copy and no persistence effects.

## Button

- Use `components/ui/button.tsx` for standard action buttons and button-shaped links.
  Its CSS module owns geometry, type, colours and states; local CSS adds layout only.
  Pass `href` for a native link; omit it for a native button. Navigation must retain
  link semantics, modified clicks and operation without JavaScript.
- Default: terracotta fill and warm-white text for all primary actions, including
  search, shopping, confirmations and Cook entry/next/finish/restart. Use the same
  colour regardless of button width; chocolate is reserved for editorial surfaces
  and text, rather than a separate primary-button category.
- Outline: warm-white surface, subtle border and chocolate text for secondary actions.
  Ghost and link variants serve quieter controls; a section jump remains a text link.
- All variants share a 4px `radius-control`, 14px body type, 700 weight, 8px icon gap,
  8px/16px padding and a minimum 44×44px target. Height grows with translated text;
  never force nowrap. The large Cook navigation variant uses 48px minimum height.
- Preserve visible focus, hover and disabled states. Use the same shape for icon-only
  actions; Save remains its documented round toggle, not a standard action button.
- Search, shopping entry/confirmation, Cook entry/navigation/timer/restart, cream change,
  bake-memory repeat, empty-collection actions and assistant action review use the shared component. Specialized
  quantity controls keep their pressed states and use the same radius token.
- The dark homepage Napoleon feature is an editorial recipe link card: retain its
  display title, emphasis colour tokens and square surface. It is not a standard
  action button. Large recipe panels, photography and drawers also remain square.
- The Design Lab Actions and recipe-reading examples render these production controls.

## Search field

- Use 16px input text and a minimum 44px input and submit target. The containing form has a visible focus-within ring; preserve keyboard focus rather than removing it without replacement.
- Filtered results repeat the same search component close to the result heading so the query can be refined in context.

- Warm-white surface, subtle chocolate border and search icon.
- Placeholder uses secondary text colour and must remain readable.
- Submit action uses the primary button treatment.
- The homepage uses the shared `compactMobile` variant at 620px and below: one
  row with a labelled search input and a 48px icon submit button. The visible
  button label returns at larger widths. Results and drafts retain the full
  form so the query can be refined in context.

## Recipe card

- Photo-pending drafts use the same card with the image region omitted when no media exists. Never substitute another recipe or generated food photo. The draft note explains pending photography. Recipe detail also omits the image; Design Lab includes the apple cottage-cheese cookie draft.

- Catalogue layout uses equal cards: one column on mobile, two on tablet and three on desktop. A featured span is reserved for explicitly curated placement.
- Full cards share five content tracks within each catalogue row: photo, title/Save,
  planning facts, flour, and footer. Use CSS subgrid at tablet/desktop widths so actual
  text sets the track heights. Never truncate titles or reserve a fixed two-line height.
  Single-column cards size naturally to their own content.
- Saved uses `RecipeCard` with `variant="compact"`: horizontal image, title, known facts and the same independent Save control. Omit flour/collection rows for this task. Design Lab includes uk/en/es examples.

- Food image first.
- Keep the image, recipe facts and collection links inside one square surface with a
  subtle semantic border and compact internal padding. The boundary must make the final
  collection links visibly belong to the recipe above without competing with the food.
- The whole card opens the recipe, including image, title and planning copy. Save and
  collection links stay distinct controls above the card link, so their actions never
  trigger recipe navigation.
- No category/situation eyebrow above the title.
- Recipe title in Newsreader.
- Use concise dish names on cards: Наполеон, Паска, Рулет із фруктами and
  Мармурове печиво. Keep full adaptation names on recipe pages and in search metadata.
- Vertically centre full-card titles beside the 44px Save control. Keep facts 8px
  below the complete header, including the control; never overlap its touch target.
- Under the title, show known time and written difficulty, then the flour mix. Time
  explicitly says total or active; unknown facts are omitted on cards.
- Keep fact labels secondary; emphasize values in primary text at body size and
  semibold weight. Use small terracotta clock and chef-hat icons alongside the written
  facts. Flour stays body-small, with a primary-colour value and secondary label.
- Full-card time and difficulty use two stable columns with the label above the value.
  Keep total versus active time explicit; long labels and values wrap within each column.
- Collection links sit last and open the matching catalogue filter. Keep them separate
  from recipe links and the save control, with 44px touch targets.
- Collection links use the subtle sand panel surface, primary text and a 4px radius.
  Show every collection as a compact chip, in catalogue order. Keep 14px text,
  4px internal padding and 4px horizontal gaps; the visible sand chip sits inside a
  44px-high link target. Leave 12px above the group. Never hide links behind a count
  or truncate labels. Wrap onto another line only when the actual content needs it.
  Hover adds
  a terracotta border and underlined text; keyboard focus keeps its visible outline.
  Evidence status colours remain reserved for evidence, not collection categories.
- Published cards do not repeat Tested. Unpublished cards show a document icon and
  localized Working recipe label; publication is separate from adaptation evidence.
- Save remains a separate secondary action.
- The Design Lab renders this same component in Ukrainian, English and Spanish, with
  published, unpublished and missing-fact examples.
- Do not show a flour matrix or multiple adaptation badges on the card.

## Recipe detail title

- Catalogue cards use short recipe names for scanning. On the recipe page, make the
  gluten-free adaptation explicit in the main heading in the active locale.
- Use the shared two-line title treatment from the Napoleon layout: the localized
  gluten-free descriptor is the dark first line, and the dish name is the terracotta
  italic second line. The words remain explicit, so colour is never the only signal.
- Keep the complete natural-language title as the accessible name and metadata title;
  visual word order may prioritize the gluten-free message consistently across locales.
- Do not repeat an alternate or source-language version of the same recipe name beneath
  the heading. Move useful provenance into the dedicated evidence treatment instead.

## Recipe overview

- On phones, place the main recipe photo between the short introduction and the
  overview. On wider screens, keep the photo beside the title and overview.
- Every recipe uses the same decision order: evidence, time, yield, difficulty and flour.
- `RecipeOverview` composes the existing `EvidenceBadge` and `RecipeFacts` for both
  product pages and the Design Lab. A soft background contains only the evidence icon
  and label. Adjacent scope copy uses the same body-small size and line height; keep
  the row separate from the summary. Repeatedly verified bases may say “Made many times”.
- The primary row is Active time, Yield, Difficulty: one label and one value per fact.
  Use horizontal rules without vertical dividers. Keep total elapsed time and an optional
  planning note in a secondary full-width row. Omit this row when both are unknown;
  never substitute baking or resting time for total time.
- Planning notes describe consequential waiting or when to serve, not generic equipment.
  They come from recipe timing data and can reference a canonical phase for its duration.
- Yield describes the finished result in the recipe's natural unit, such as cookies,
  crepes, cakes or servings. Recipe-specific structure such as layer count belongs as
  supporting yield detail, not as a new universal field.
- Difficulty uses the written levels Easy, Medium or Advanced in the active locale.
  Decorative stars are not used because they can be mistaken for ratings.
- Flour uses one full-width row with normal-weight body-small text so long names wrap.
- Preparations where flour is not relevant, such as standalone creams, use the same
  overview without the flour row; do not replace it with a “not applicable” value.
- Linked standalone creams use the complete shared `InventoryRecipeDetail` composition:
  hero, Tested evidence, recipe-specific scaling, ingredients, Cook Mode and illustrated
  method. They remain outside the discovery catalogue and omit only catalogue Save and
  the irrelevant flour fact; do not introduce a second cream-only page component.
- Equipment and geometry do not appear in the overview. Keep consequential dimensions
  with recipe setup and adjustment controls, and ordinary tools in the method.
- Unknown values remain explicit. At 390px, stack the three comparable facts; at 900px
  and 1440px, keep them in one row.

## Cream choice cards

When a photographed recipe includes its own cream, the cream selector starts with that filling selected. The recipe link opens the standalone cream card, which shares the filling ingredients and method with the host recipe. Choosing another cream replaces the filling ingredients and method together. Readers can cook or print the original straight away.

- At phone widths, use the same cards as compact labelled radio rows. A localized
  Compare creams disclosure reveals descriptions and source links. On wider screens
  details remain visible. Selecting a radio remains the only action that chooses a cream.

- Describe compatible creams without claiming the exact host + cream combination has
  been tested. Show the composition evidence in the overview, not on every choice card.
- Place a compact chocolate Recommended label across the preferred card's top border.
  Keep it out of normal flow so other cards do not reserve an empty label row. The label
  is written as well as coloured, and is included in the preferred option's accessible
  description.
- Keep each radio at the top right while titles, descriptions and recipe links share one
  left edge. Titles and descriptions must start on the same line across a card row.
- Keep the recipe links aligned at the card bottoms on wide screens. Let each card size to
  its content in the single-column mobile layout without clipping long translations.
- The shared multilingual Design Lab example uses the production selector in Ukrainian.

## Personal state

- Save is a non-shrinking 44px circular secondary control with a bookmark icon and an
  explicit programmatic pressed state. Its accessible name changes between Save and
  Remove. The saved state fills the same bookmark silhouette; it does not swap to a
  different icon shape.
- Completing the final Cook Mode step records a private `Baked` memory independently of
  `Save` / Want to bake. Store the date, exact recipe version, exact base or adjusted
  configuration and one note locally; never present this personal state as Tested.
- The completion note is optional and saves automatically as it changes. Show an explicit
  saving, saved or failed message for signed-in cooks. On completion, group the optional
  field and guest save action in a disclosure. The header arrow returns to the recipe.
  Its main Cook entry resumes unfinished progress or starts a fresh bake after completion.
  The review prompt shows five stars and a text invitation ahead of four discovery cards.
  Either opens the fields. The invitation also works without a rating. Publish review is the
  primary action. All recipes is a text link when the form is present and the primary
  action when it is absent. The Cook tools example links to the final crepe step in each locale.
- Recipe detail shows the latest Baked date and note. Starting again clears the new note
  field but shows the previous note before the first step, so advice remains useful while
  cooking. Long notes wrap without clipping.
- Shopping rows use a labelled checkbox, quantity, recipe source and a separately
  labelled remove control. The remove action has a 44px hit area, but is shown as a
  standalone terracotta trash icon without a filled or white circular surface. Leave a
  clear gap after the quantity. A checked item remains readable; colour is not its only
  cue.
- Use `BakeCheckbox` for shopping selection, bought state and Design Lab checkbox examples. Its checked state is a
  warm-brown fill with a warm-white checkmark.
- Recipe ingredient lists are read-only. They contain no checkboxes; selection happens
  only after the explicit `Add ingredients to shopping list` ghost action below the list.
- When an unquantified ingredient already has a specific note such as “to taste”, show
  that note without adding the generic “as needed” amount beside it.
- The shopping action opens the shared modal drawer on the right at desktop widths and
  full-screen at 900px and below. Every not-yet-added ingredient starts selected except
  an explicitly configured household staple such as water. Let people select all, clear
  the selection, resolve ingredient alternatives and confirm with a button that includes
  the selected count. Closing writes nothing and preserves the unfinished draft.
- After a successful write, show a persistent `In shopping
list · n` link and show an announced confirmation with View list and Undo. If some
  recipe lines remain, keep the add action available beside that status. If all lines are
  present, offer the explicit `Add another batch…` action; never double quantities silently.
- Verify the write before announcing success. A storage failure stays in the review and
  presents a localized error rather than implying the ingredients were saved.
- Recipe detail variants share the same Ingredients heading and read-only row primitives;
  recipe maturity may change the status copy or disable shopping, but not the layout.
- At mobile widths, place a quiet `Adjust quantity` disclosure beside the Ingredients
  heading using `RecipeIngredientHeading.compactAction`; wrap the entire control if
  needed. Shopping, share and print follow the ingredient list. Keep adjustment closed
  by default and summarize the current scale and
  evidence status when changed. Invalid configurations open the controls so the error
  remains visible. Desktop keeps the controls beside the ingredients.
- Source-backed recipe pages show the shared adjustment controls in English, Spanish and
  Ukrainian. Keep control labels, ingredient names, quantities, notes and shopping labels
  in the active locale. The supported numeric anchor is recipe-specific; recipes without
  one show the localized locked state instead of hiding the control.
- In "Use what I have", keep the quantity field mounted and focused while typing. Validate
  the entered number locally, apply the ingredient calculation and URL after a short
  pause, and refresh the server-rendered recipe after editing ends. While a new amount
  is pending, hide stale quantities and disable quantity-dependent actions. The shared
  control in the UK/EN/ES concise recipe Design Lab demonstrates this behavior.
- Store ingredient quantities in `quantity.base`, with an optional explicit
  `quantity.equivalent`. Only `base` is used for shopping and aggregation; the
  equivalent is a scaled cooking aid and never enters the shopping list. Use
  `shopping.mode: "nameOnly"` where buying a numeric amount is not meaningful.
  For dry ingredients covered by the shared spoon-weight table, `base` is always grams
  and the spoon equivalent is generated from that table. Show the secondary equivalent
  beneath it in quieter text rather than joining both values with parentheses. When
  quantities are scaled, scale both values from the same factor.
  An explicit author-confirmed recipe-specific measure may override the shared spoon
  equivalent in that recipe only; document the exception without changing other recipes.
- Ingredient choice is an explicit radio group in a review step. Never silently choose
  among alternatives offered by a recipe.
- Shopping persists in browser storage until an explicit removal. Checking means bought
  and does not reorder the row. Keep `Remove bought (n)` visible, keep `Clear all`
  secondary and confirm it, and provide Undo after removing one row.
- Preserve conditions and recipe provenance in shopping. Use a localized `For {recipe}`
  link, or `For n recipes` with source details after compatible quantities merge.
- Empty Saved and Shopping states explain the next practical action without decorative
  illustrations.

## Evidence badge

The badge contains an icon and explicit label. Supporting evidence or explanation sits next
to it in primary or secondary text. Approved states are defined in
`status-provenance.md`.

The label and explanation come from the active locale dictionary. The canonical evidence
state remains `tested`, `calculated` or `suggested`; a translated label must never become
the data value or strengthen the underlying evidence claim.

## Provenance note

Use close to recipe setup or an adaptation control. State what was actually baked and what
changed. Provenance must be visible before a user applies a calculated or suggested
variation.

## Cook Mode entry

- A recipe with a curated “What to make” heading shows localized discovery photo cards
  before the ingredients and again immediately after the final step. Keep the two groups
  in the same order and reserve the later discovery section for other recipes.
- `RecipeRelatedLink` keeps related-recipe and reusable-component URLs canonical while
  recording a short-lived, same-tab return marker. `RecipeBackLink` consumes that marker,
  or a same-site recipe referrer, and then uses native history to return to the exact
  recipe. It otherwise remains an ordinary localized catalogue link, including without
  JavaScript. Never encode a parent recipe in the shareable URL.
- Put the single `RecipeBackLink` inside the recipe hero beside Save. This gives phones
  one short utility row above the title instead of a separate breadcrumb block. Keep
  the category for wider layouts, and omit its repeated label on phones.
- The recipe hero uses `RecipeSectionNavigation`: left-aligned native links labelled
  “Jump to ingredients” and “Jump to steps”, with decorative down arrows. These scroll
  to sections on the same page; do not style them as tabs or hide either section.
  Keep 44px targets, visible focus, wrapping translations and focusable destinations.
- `RecipeCookEntry` places one primary “Cook step by step” action beside the written
  method, with a short explanation of the separate, one-step-at-a-time view. A quieter
  secondary “Ask about this recipe” action sits beside the Cook entry and opens the
  recipe-wide assistant scope. The optional `heading` slot makes this composition
  reusable in recipes and Design Lab. On phone widths (up to 620px), the recipe
  question sits beside the heading with a short localized label; its accessible
  name retains the full recipe-wide meaning. Cook entry and description follow
  underneath, with the primary button filling the phone content width. Label the
  written section “Method” (localized) with the step count above it;
  reserve “Cook step by step” for the action that opens the guided mode. Do not repeat
  the launch in the hero.
- Preserve the exact configuration and selected cream in the Cook URL. When cream
  selection is required, keep the existing “Choose cream first” entry instead.
- `RecipeCookEntry`'s `step` variant is a quiet link after each step's instructions
  and media, before any promotional invitation. Its accessible name includes the
  step title. Use the same gutter as step media and no extra panel or divider.
  It opens the Cook screen containing that canonical step ID (including grouped
  screens), preserving quantities, selected cream, completed steps, timer and note.
  Opening a later step never marks earlier steps complete. Missing or invalid IDs
  fall back to normal saved-session restoration. A finished recipe can be revisited
  without erasing its completion record. The return link removes the step selector.
  Omit per-step entries until a required cream is selected.
- `/design-system#recipe-reading-actions` demonstrates the production back control,
  section navigation and cooking entry in Ukrainian, English and Spanish.
- A recipe with source-supported steps opens the shared step-by-step Cook Mode.
- The shared Cook Mode adapter preserves the active locale, ordered step media and
  localized image descriptions from the canonical recipe source. Route components must
  not rebuild or truncate that recipe data.
- When the source has no usable method, the action still opens a labelled unavailable
  state. It explains the missing source data and links back to the recipe record; it must
  not simulate cooking instructions or imply that the recipe can be cooked from the data.

## Step media sequence

- Recipe process photographs should be composed for the horizontal 4:3 frame and
  use `fit: 'cover'` to fill it without sidebars. Preserve food, folds and parchment
  edges when reframing portrait originals; extend the background when needed.
  Recipe detail and Cook Mode share the same asset and fitting.
  `/design-system#step-photography` demonstrates the landscape author Napoleon photo.
  The optional contain setting remains available for media that must be shown whole.

- Image titles and captions are optional. Render a caption only when it adds information
  beyond the step instruction; preserve descriptive alternative text in every case.
  The caption-free example is `/design-system#concise-recipe`.

- Keep the step number on the same baseline as the step title. Optional timing or other
  compact metadata sits in its own row above both; explanatory copy and callouts remain
  below the title. With `timeBesideNumber`, the number shares the timing row above the title at every width.
- Above 560px, recipe photos align with the instruction text. Use the step-number
  gutter of `space-16` above 900px and `space-12` on tablets.
- Use one ordered sequence when several images explain distinct states within a single
  recipe step. Keep each image, title, caption and descriptive alternative text together.
- Show three images in a row on wide screens. From 561–900px, use a compact horizontal
  sequence with each frame near half the available width, so almost two states remain
  visible together. At 560px and below, stack the frames in recipe order. Photos,
  captions and instructions share the page’s `layout-gutter-mobile` on both sides.
- A single photo uses the same frame width as each photo in a sequence at every
  breakpoint in recipe detail and Cook Mode.
- Multiple photos carry simple ordinal labels (`1`, `2`, `3`) rather than repeated
  fractions (`1 / 3`). A single photo has no number. The accessible region label
  includes the total count. See `/design-system#step-photography` for single and multiple
  photos in both variants.
- Localize captions, alternative text and the sequence label; image files remain shared
  across locales.
- Recipe detail and Cook Mode consume the same canonical step-media array, so an image
  approved for a recipe step appears on both surfaces in the same order.
- The matching responsive reference is `/design-system/napoleon-five-steps`; the legacy
  URL now renders the complete Ukrainian Napoleon through the shared recipe-detail
  composition and production styles.
- The Napoleon homepage and recipe hero currently use a review crop of the author’s
  `IMG_2359.HEIC`. It is framed with the existing cover treatment, with no retouching;
  the same image appears in the live recipe Design Lab example.
- `RecipeCard` accepts an optional catalogue-specific image and localized alt text from
  the recipe inventory. Napoleon uses an edited `IMG_2341.HEIC` with extended linen
  background and a larger cake in listing cards while its homepage and recipe hero
  keep `IMG_2359.HEIC`. The existing RecipeCard Design Lab example reflects the
  catalogue image automatically. The optional `left-quarter` image-position variant
  exposes a small portion of the mandarin bowl at the left edge of Napoleon cards
  while keeping the cake near the center at desktop card proportions.
- The crepe recipe hero and listing card use the same author photo of the stack
  on light linen. The recipe hero uses the full 4:3 frame to keep the whole stack
  in view at narrow and wide widths. Its search crops come from that source. The lazy-dumpling card
  uses a separate linen photo through `cardImage` and retains its own recipe hero.
- `components/recipe/step-media-sequence.tsx` is the only product renderer for ordered
  step photography. Recipe detail uses the `recipe` variant and Cook Mode uses the `cook`
  variant. Multi-image sequences have a labelled, focusable region so tablet users
  can scroll horizontally with a keyboard.

## Recipe ingredient rows

- For flour blends tested separately at the same weight, use one flour line with
  `choose: 1`. Show the product names with a localized “or” and one amount in the
  recipe, Cook Mode and print. The shopping drawer asks which product to add.
  Record each tested alternative and its evidence in the recipe. Use grams when
  a spoon conversion has only been measured for one product.

- A canonical step may specify `ingredientFractions` for an ingredient split between
  stages. Cook Mode applies that fraction to the current batch amount and its spoon
  equivalent; the recipe list and shopping list retain the complete batch amount.
  Napoleon v5 uses the full 500 g Schär Mix B in the first butter-crumb step; the
  sour-cream mixture and short mix add no more flour. The live Napoleon Design Lab
  reference shows the same instructions and source quantities.

- `RecipeIngredientList` owns the read-only name, amount, equivalent and note layout used
  by recipe detail, per-step Cook quantities and the Cook ingredients drawer.
- An ingredient option may link its name to a guide in the same language. The flour
  overview and the ingredient list use the same underlined link, while the quantity and
  the other option stay plain text. The ginger-cookie overview demonstrates this pattern.
- Use `full` for recipe/drawer lists and `compact` inside a Cook step. Interactive shopping
  selection remains in the shared drawer and composes its own controls around canonical
  ingredient data.
- Dividers separate rows only. Never draw a line below the last row, including a
  single-item list; the surrounding Cook panel already provides its own bottom border.
  The Design Lab Cook tools example includes the production compact panel and full drawer.
- Route-specific ingredient needs use the shared item props: `notes` for multiple source
  qualifications and `after` for a related control such as the flour assistant. Do not
  recreate the amount/name grid around those differences.

## Recipe step guidance

- A checkpoint is optional: use it only for an additional observable decision cue.
  Short cues can live in the instruction itself. Never repeat the instruction as a
  checkpoint or image caption just to fill the component.

## Concise recipe reading

- Source and detailed recipes may opt into `presentation: 'concise'` after editorial review.
  This affects presentation only; publication and exact-version evidence stay separate.
- An author-confirmed Tested recipe in this layout omits working-record labels and
  editorial publication notes. Keep its written evidence badge. A tested base may use
  an empty evidence explanation for a badge-only overview; calculated/suggested
  configurations retain their scope explanation. The plum example in the Design Lab
  demonstrates this compact treatment and optional ingredients in parentheses.
  Hero image-origin overlays are omitted throughout the public product; image-origin
  metadata and the media record remain intact.
- A published recipe without recorded bake-test evidence does not inherit Tested and
  does not retain the contradictory “not ready to publish” working-record message.
- Published detailed recipes also omit draft-only editorial notes; their visible Tested,
  Calculated or Suggested evidence remains tied to the exact recipe configuration.
- A concise working recipe shows its editorial publication note once beside the
  ingredients and does not repeat the same note at the end of the page.
- Use one category, Ingredients heading and Method heading. Hide a single redundant
  ingredient-section title; keep titles when multiple groups need differentiation.
- Adjustment controls show the anchor's canonical base amount and yield, with recorded
  geometry next to the base summary when present (for example a 28 cm crepe pan).
  At 1×, retain base evidence; show Calculated with its icon and untested qualification when changed.
  Show fractional-egg guidance only for an actual fractional quantity. Ingredients with
  explicit `scaling: 'fixed'` retain their amount (for example one pinch of salt).
- Shared section headings support omitting eyebrows without leaving an empty label.
- Detailed recipes preserve canonical per-step ingredients and timer phase links.
  Concise mode omits repeated duration/temperature metadata and automatic image titles;
  concise step metadata may carry one useful time-and-temperature label when the body
  does not repeat it. Explicit instructions, timers, image descriptions and useful
  captions remain available.
- The multilingual interactive reference is `/design-system#concise-recipe`.

- `RecipeStepContent` owns the shared reading order on recipe detail and in Cook Mode.
  A tip always appears before the instruction and a checkpoint follows it. Its numbered
  recipe-detail variant accepts `stepNumber`, optional `meta` and the `metadata` action
  placement. On phones, number, time and a short “Questions” action share the top row;
  the title and instruction use the full width below. Absent optional items reserve no
  space. Wider layouts retain the number gutter and place Questions beside the title;
  only actual time metadata creates a row above it. The action keeps its full step-specific
  accessible name and a 44px target. Cook Mode retains its action beside the heading.
  Keep the number terracotta. On phones, time and temperature use secondary text at
  weight 600; wider layouts use strong terracotta at weight 750 above the title.
  The Questions action uses primary text, its icon and underline. Weight and placement
  reinforce this hierarchy alongside colour.
  Method list items use 16px vertical padding on either side of each divider.
  `/design-system#step-questions` shows time-only, help-only, both and neither in UK/EN/ES.
- `RecipeStepGuidance` renders both `checkpoint` and `tip` semantics inside that structure.
  Preserve the icon and written label; colour only reinforces the meaning.
- Use the compact `inline` tip variant for practical advice. Its warm background,
  terracotta rule, icon and written label separate advice from the recipe instruction.
  Use the default checkpoint treatment for the observable completion cue: its icon, label
  and message share one vertically aligned row, with long messages allowed to wrap. Reserve
  `prominent` for critical guidance before an action.

## Contextual assistant drawer

- Recipe Assistant and Cook Assistant use the shared `components/assistant` drawer; do
  not create route-specific drawer implementations.
- The trigger passes the canonical recipe/version, active locale, exact displayed
  configuration and canonical step IDs. Displayed step numbers or translated titles are
  never used as API identities.
- Required states are idle, loading, success, empty, error with retry when allowed, and
  disabled. Loading disables all submit paths and closing aborts the current request.
- Suggested-question buttons and the typed composer use the same submit path. Conversation
  context is limited to four messages of 1,500 characters, questions are limited to
  2,000 characters, and history is not persisted after the drawer closes.
- Missing or invalid server runtime configuration returns the localized disabled state;
  composer and submit actions remain disabled while the recipe stays usable.
- Structured answer blocks keep generated explanation separate from server-owned evidence.
  Tested, Calculated and Suggested always use their written localized label and icon.
- The modal drawer traps focus, closes with Escape, returns focus to its trigger and
  announces each new answer through a polite live region.
- Initial focus and focus during loading stay on Close, which remains available.
  Loading is announced politely; errors use one alert and localized fallback copy,
  including when the browser is offline.
- Use the compact drawer-title token for the localized Recipe and Cook Assistant title;
  it is a contextual tool heading, not a page or recipe title.
- When enlarged text leaves less than 24em of drawer width, use the compact header
  without its decorative mark and scroll the complete drawer. Keep the composer,
  answers and Close reachable at 200% text size.

## Navigation

The Recipes navigation item returns to the home recipe collection, using the same URL as
the Bake Again wordmark. Saved and About remain primary destinations. Shopping is a
44px icon link in the utility group, followed by AccountLink at the far right. Guests
see a user icon and Sign in (icon-only with an accessible name on mobile); signed-in
readers see a round user trigger opening the shared DropdownMenu. The menu repeats
Saved and Shopping, then Account settings and Sign out. Links remain native anchors,
current links have a written underline, and the trigger uses visible keyboard focus.
The neutral avatar does not imply an uploaded photo or expose initials from an email.

At 1120px and below, move primary links into the Menu disclosure before they wrap.
The visual and keyboard order is Menu, wordmark, language, social icons, account.
Shopping moves into Menu with its icon and full localized name. At 620px
and below language also moves inside Menu. Account remains immediately
available. Menu has a labelled 44px trigger and wrapping links on a bounded scrolling
surface. The header stays sticky. Its opaque page-background band and lower
divider span the full viewport, while navigation retains the page maximum width
and responsive gutters. The Menu aligns with those gutters on its own bounded
surface. Account, Saved and Shopping omit header/social
promotion; their footer retains it. Other Ukrainian pages show Instagram and Facebook
before the avatar in the same header row. There is no separate mobile social strip.
The Ukrainian navigation includes «Відеоурок» linking to `/uk/urok/napoleon`,
in both the desktop row and mobile Menu. Its active page is underlined.
Drafts remains local-development-only. Privacy stays in the footer.

`SocialLinks` renders only for Ukrainian (`uk`); English and Spanish render no social
links, invitation or empty mobile row. The current social content is Ukrainian, and
the owner explicitly chose to omit social promotion from the other site languages.
The component extends the shared Button with three composition variants:

- `header`: ghost icon buttons with accessible platform names and 44px targets,
  aligned before the avatar at every width. Header entry
  points are distinct from the single social row at the end of each page.
- `follow`: a compact editorial “Печімо разом” section describing new gluten-free
  recipes, short videos and practical tips. Equal primary links say “Підписатися в
  Instagram” and “Підписатися у Facebook”; no platform priority is inferred.
  Retained for the editorial About page only. Home and recipe pages use an
  email-only invitation followed by the standard footer; omit this follow section.
  Omit it from Cook Mode, utility pages and unavailable recipe configurations.
- `footer`: quiet icon-and-name text links with no repeated invitation.

Keep 44px targets, visible focus, semantic tokens and wrapping text. Mobile follow
buttons stack at full width. These are profile links, not sharing actions or an
automatic subscription; native same-tab navigation preserves Back and modified clicks.
Use the single profile registry in the component for every placement. Analytics
records `social_profile_open` with allowlisted platform, placement and locale;
never describe clicks as confirmed follows. The Design Lab navigation example renders
all three locales, including the shared newsletter/footer ending and absent es/en
social UI. Email invitations remain available in every configured language.

### Language switcher

- Use the native language names: English, Español and Українська; do not use flags.
- The trigger shows the active locale as text. The menu uses a visible selected indicator
  in addition to colour.
- It must be a labelled keyboard-operable menu with 44px minimum targets and visible
  focus.
- Changing language navigates to the equivalent locale-specific URL; it does not replace
  page content in place.

### Search behaviour

- `RecipeSearchForm` is shared by the homepage and Design Lab; submit with Enter or
  the button using a GET URL (`q`, optional `collection`, and `#recipes`). Retain the
  query in the input. Collection navigation keeps the query; View all clears both.
- Match localized recipe titles, dish categories, canonical ingredient names and
  collection titles across English, Spanish and Ukrainian. Every meaningful query
  word must match. Exact titles rank first, followed by title words/curated aliases,
  ingredients and collections/categories. Ignore case, accents and punctuation.
- `content/recipes/search.ts` owns curated alternative dish names and word forms.
  Млинки/млинчики/налисники find млинці; оладки find the fritter recipes. These dish
  families remain distinct. Allow word prefixes of at least three letters and one
  small typo in words of at least five letters, at a lower rank.
- Show the query, result count and any active collection above the existing cards.
  Empty results explain how to retry and keep View all available. Long queries wrap.
- This is catalogue discovery, not an allergy/exclusion filter or a recipe advisor.
  Search metadata never changes ingredients, recipe evidence or publication status.

## Cook tools and persistent timer

- Preserve ingredient section titles in the drawer using the shared ingredient list's
  `sections` composition. Multi-phase timers expose labelled duration radios with
  wrapping text, rather than silently showing only the first phase. Design Lab shows
  the profiterole 200°C / 180°C example in Ukrainian, English and Spanish.

- Ingredients and all-steps panels use the existing Drawer with a rightward dismiss direction, the assistant drawer width token, full viewport height and full width on mobile.
- A fixed header contains a 24px display title and a labelled 48px Close button; the body scrolls independently. Escape, focus containment and focus return come from the shared primitive.
- An active timer on another step is shown as a compact button with remaining time and step title. Pressing it returns to that step. Do not announce every tick to screen readers.
- The Design Lab Cook tools example uses the production drawer classes,
  ingredient-list component and `CookProgress` step circles. Keep the number optically
  centred in both active and inactive circles.

## Shared evidence badge

- `EvidenceBadge` owns its default inline-flex layout, icon spacing and semantic status colours. Callers may extend layout, but cannot be required to provide styles for the icon and text to align.
- Preserve icon plus written status in every context, including a calculated quantity result.

## Reusable recipe components and author video

- Fixed components (filling, frosting, glaze) retain separate source recipes, but their
  ingredients and steps are composed inline in the host recipe. Optional component
  links use the existing section-navigation pattern; cooking never requires opening
  another page. Stage names use existing step metadata.
- Standalone glazes use the same detail composition as creams. Keep flour and catalogue
  Save hidden for linked-only components. Calculated components never inherit Tested.
- `StepMediaSequence` accepts optional `type: 'video'`. Use native controls, playsInline,
  muted initial playback, metadata preload, no autoplay and contain fitting in the same
  4:3 frame. Include a descriptive accessible label and a concise descriptive caption when useful.
  `/design-system#step-photography` demonstrates the production video variant.
- Public recipe images use descriptive alt text without image-origin overlays or
  author/AI captions (editorial decision, 2026-09-26). Preserve internal media provenance;
  removing a label must never reclassify an image or upgrade recipe evidence.

## Analytics behavior

Shared controls emit the events defined in `lib/analytics/umami.ts` after their relevant
action, without changing focus, labels or visual states. Search records submission
without its text; persistence actions record confirmed changes. Existing Design Lab
examples retain these handlers, but analytics never loads on the Design Lab route.

## Release states (2026-09-27)

- Optional host + cream compositions use Suggested unless that exact version has a
  separate successful-bake record. The overview names the base and cream evidence
  separately; mathematical scaling does not promote Suggested to Calculated or Tested.
- The cream selector describes the choice without claiming all combinations are tested.
  Adaptation query states do not emit the base Recipe JSON-LD identity.
- Cook Mode uses the same localized evidence badge and canonical localized method as
  recipe detail. Explicit ingredient amounts in prose follow scaling; time and
  temperature remain source values. Existing canonical step groups preserve sessions.
- Mobile Cook navigation uses wrapping flex buttons so Spanish “Anterior” stays intact.
  Enlarged text moves actions onto separate rows. ResizeObserver measures the navigation
  height so the method keeps enough bottom space above the fixed actions, plus semantic
  spacing. Header tools wrap and evidence never shrinks into letter columns.
- `NotFoundContent` reuses the personal-page spacing and shared Button. The localized
  404 keeps a focusable heading, recovery link, header skip link, and HTTP 404 status.
- `/design-system#release-states` demonstrates compositions and missing pages in all
  three languages. The existing Cook tools/reading examples use canonical recipe URLs.


## Scaling consistency (2026-09-27 re-audit follow-up)

- The recipe method renders the configured steps, as Cook Mode does. Keep the unscaled
  source for the quantity controls so the selected factor is applied exactly once.
- Preparation notes refer to the displayed ingredient amounts. A substitution can state
  its ratio (one banana per tablespoon of sugar), not a fixed batch amount that becomes
  wrong when the recipe is scaled. This wording also works in saved shopping entries.
- An unresolved Napoleon configuration cannot start Cook Mode. Show the localized reason
  and a link back to the same query; never replace it with a Tested base or restore/write
  a base session. Supported configurations preserve existing session identities.
- The initial server-rendered Cook screen uses the requested configuration too; hydration
  must not introduce a transient base version or a different status.
- `/design-system#scaling-consistency` demonstrates the 2× method, preparation note and
  blocked Cook explanation in UK/EN/ES with existing components and semantic tokens.

## Pre-publication configuration recovery

- `RecipeConfigurationUnavailable` reuses Cook Mode's unavailable styling. Its `detail`
  variant displays a localized heading, reason and explicit base-recipe link. Unsupported
  geometry or scale must not render base quantities, a Tested badge or Recipe JSON-LD.
- Recovery and Cook navigation use native anchors, preserving query parameters and
  working with or without JavaScript. A base reset removes configuration parameters
  only after the reader chooses it.
- Napoleon custard egg mentions use structured quantities; assembly specifies six layers
  per cake, while the configured yield states the cake count. Time and temperature stay fixed.
- Apple-fritter sugar has a shopping base in tablespoons. Known older unquantified saved
  entries recover that amount from their exact version and configuration, preserving
  sources, additional batches and checked state. Unknown sources remain intact.
- `/design-system#scaling-consistency` includes these quantities and the detail recovery
  variant in UK/EN/ES at 2×.

## Prepared step questions (2026-09-27)

- Extend the existing assistant drawer and shared link Button; do not create a separate
  FAQ or chat shell. Recipe Detail and Cook Mode show `Step questions` only for steps
  with an explicit editorial help decision. Basic steps have no local help trigger.
- Prepared questions open recipe-backed answers locally without loading, API requests,
  actions or evidence badges. A book icon and written `Answers from the recipe` label
  distinguish these from generated replies. Selecting an answer moves keyboard focus
  to the answer and announces its availability; Escape returns to the exact trigger.
- Keep selected questions visible for switching answers. Source quantities are resolved
  after scaling; composed creams retain their own questions. Grouped steps combine only
  their own prepared answers. Do not add universal mixing/texture prompts.
- The separately labelled typed-question composer is available for every published
  recipe, in Recipe Detail and Cook Mode. Its next request includes the selected
  prepared question and answer. Cook Mode places the typed-question entry beside the
  current step, including simple steps without prepared help; its header stays focused
  on navigation, recipe identity and evidence. All records use a server-only projection of
  the canonical Recipe; missing details, publication, scaling and composition evidence remain explicit.
- `/design-system#step-questions` demonstrates the production drawer and composer in
  UK/EN/ES. Opening a prepared answer makes no API request. All text wraps at
  390/900/1440px and 200% text enlargement.

### Custom assistant verification and limits

The existing assistant drawer includes a localized browser allowance note: 5 custom
questions per rolling two hours and 10 per day. Prepared answers are unlimited.
The existing composer defers verification until field focus/input; submit waits for a
fresh token. A localized status and retry control keep verification outages recoverable.
Prepared questions remain usable through every verification or AI failure. The widget
uses Cloudflare's flexible size; text uses semantic tokens. The contextual assistant
example in the Design Lab demonstrates the composer and offline-verification state.

## About family photographs

`AboutFamilyPhotos` extends the existing About page composition and is demonstrated
in Design Lab. Two semantic figures retain the supplied photographs in full,
with localized descriptive alt text, visible age captions and a shared note.
Use equal image heights on wide screens through their natural 4:3 / 3:2 proportions;
stack in reading order on phones. No overlays, rotation, generated faces or baked-in text.
The editorial title uses `font-size-story-title` (40–64px). Recipe evidence remains
in the existing About testing section with its canonical badges and anchor.

### Personal account (phase C)

**2026-10-10 supersedes the guest/import behavior below:** personal saves now
require an account. AccountActionGate extends Dialog and AccountFields, keeping
the current recipe, selections and note draft mounted during sign-in. It consumes
the selected action once after account initialization; closing cancels the action
and restores focus. Minimum password length is 8, without composition rules.
Show-password and login/signup autofill are available. Recovery requests only email.

My account uses a 720px maximum reading column. Show a neutral round identity mark
and wrapping email first, followed by two practical links to Saved and Shopping.
Use quiet square surfaces, semantic tokens and the existing Buttons. Sign-in and
security contains an explicit chevron disclosure for password change. AccountHeading
places the shared ghost icon Button (LogOut, 44px target) beside the title, with a
localized accessible name and tooltip. Disable it while an action is pending. The
account page has no data/privacy, export or deletion section. Recovery remains
available even when the personal-data service cannot initialize. A verified
recovery link opens the dedicated AccountRecovery variant, with a read-only
verified email and shared PasswordFields: new password, repeated password,
8-character guidance, a reminder to use a different password, and show-password.
Mismatches use localized native validity. Password updates map reviewed provider
error codes to localized feedback for an unchanged/weak password, an expired session,
a connection failure or rate limiting. Other failures retain neutral copy; never
render raw provider messages. Failed saves keep the form available for correction.
The three inert Design Lab recovery examples show the unchanged-password alert.
A successful save replaces the fields with confirmation and an explicit account
link. The temporary recovery marker is scoped to the verified user, expires after
one hour, survives reload in this tab, and clears on completion/sign-out. Recovery
forms never fall back to another account when a link fails verification.

AccountFields shows a heading and explanation for the active login/signup/reset mode;
mode changes move focus to that heading and clear stale feedback. Successful signup
and recovery requests replace the form with a focused Check your email state, the
requested address and localized next steps. No send/submit button remains; Back to
sign in and Use another email are explicit navigation choices. Password fields
unmount after the request. Recovery feedback never confirms account existence.
Account actions prevent concurrent submissions. Inert completion examples cover
signup and recovery in all three languages. The action gate uses
Close in every context, keeps Escape/focus return and resumes the pending action once.
Saved and Shopping reuse their normal page-title treatment for guests, display neutral
loading until identity resolves, and route an authenticated service failure to settings.
No guest login prompt flashes during initialization. AccountExample in the Design Lab
reuses AccountHeading, AccountIdentity, AccountDestinations, AccountSettings and AccountFields in all
three locales; mutation callbacks are inert. Collections belong to Saved recipes. Normal UI has no guest import,
manual sync retry or pending marker. Actual errors/conflicts remain visible.
Guest Cook Mode keeps progress and timers in tab-scoped session storage so native
recipe navigation and reload retain them; private notes and bake records remain
excluded. Blocked storage falls back to page memory. Save note opens sign-in. Auth session
and account cache remain internal reliability mechanisms. Account changes/sign-out
reset private UI; sign-out stops if pending saves cannot complete.
The UK/ES/EN gate was checked at 390/900/1440 CSS pixels, with no overflow and
keyboard dismissal. The existing Design Lab reuses its fields and copy.

`components/account` reuses Button and the existing quiet personal-page layout. Labelled
native email/password/name fields extend the form pattern with 44px targets, semantic
tokens, visible focus and wrapping actions. Collection membership uses labelled native
checkboxes in a fieldset. Conflicts show both values and explicit choices. Bulk export
and personal-data deletion are not exposed in the account UI.
`/design-system#personal-account` demonstrates the production field and collection editor
in uk/es/en without sending authentication requests. Login availability and sync status
are separate. A locally saved note must not be described as cloud-synchronized.
Auth rate limits use a localized waiting/inbox notice rather than a generic failure.
The Design Lab shows this notice in all three languages without sending emails.

### Account confirmation email variant (2026-10-10)

The shared email generator now renders an auth variant using the same token-derived
inline layout, wordmark, heading and CTA as the newsletter. It omits marketing
unsubscribe and states that creating an account does not subscribe the reader.
Copy: `lib/personal/auth-email-copy.json`. Generated Supabase HTML and subject:
`lib/personal/email-templates/confirm-signup*`. Local Auth Email Design Lab:
`lib/personal/email-templates/index.html`, loopback port 3058. Preview CTA is inert.
Signup passes the whitelisted route locale in user metadata; Go branches choose
fixed ES/EN copy and default to UK. Metadata has no authorization role. The confirmation and recovery variants use the whitelisted `{{ .RedirectTo }}`
with a one-use `{{ .TokenHash }}` fragment and explicit email/recovery type. The
client verifies it with Supabase before using the returned identity; URL email is
never trusted. Fragments are removed before requests. Older PKCE links remain
supported in their originating browser; invalid links show a new-request path.
Generated recovery copy lives in `lib/personal/recovery-email-copy.json` and
`email-templates/reset-password*`. Both variants have inert UK/ES/EN previews.
The token-derived newsletter composition stays unchanged.

### Payhip hosted commerce adaptation (2026-10-10)

Native provider buttons, inputs and text wordmark reuse semantic tokens through the generated CSS in `media/commerce/payhip-test-2026-10-10/styling/`. No new website component or token is introduced. Its local `index.html` is the matching external-provider Design Lab with UK/ES/EN wrapping examples. Store and checkout skins are published and checked at 390/900/1440px. The legacy download page and payment-field iframes remain provider-owned. See the styling README for regeneration, limitations and field-level rollback.

Payhip customer-library variant extends the same generated adaptation with `account.css`; its example lives in the external-provider Design Lab. It does not propagate to the Beta Content Editor download frame. Receipt branding uses a token-colored Newsreader outlined PNG plus native subject/message settings; no custom email HTML template is available in this settings screen.

## Optional recipe video lesson (2026-10-16)

### Free recipe story video (2026-11-18)

`RecipeStoryVideo` composes `EditorialInvitation variant="recipe-video"` and the
shared ghost Button. Place this optional family/editorial film after the cooking
steps. Native controls, inline playback, an explicit language/duration and a local
poster provide a quiet player without an embedded social feed or autoplay.
`preload="none"` avoids downloading the film before playback. A narrow portrait
player sits beside the copy on wide screens and below it on phones; the entire
frame remains visible. Design Lab `#recipe-story-video` reuses the real component.

The per-recipe registry supports localized media with an explicitly labelled
fallback. The crepe page selects a matching film and poster for each language. The English and Spanish edits use the same English-language song and identify the language of the on-screen text. Instagram remains an optional external link; label a language mismatch
instead of implying that another-language edit is the same linked Reel. Verified
caption tracks can be supplied per recording; the current crepe narration still
needs an exact transcript and is not claimed to have accessible closed captions.

`StepMediaSequence` uses a square frame for `fit="contain"` recipe images, retaining
the complete PDF illustration instead of cropping it. Optional ranges starting
at zero are displayed as “до / up to / hasta” their maximum; scaling preserves
the upper limit and the Calculated status.

`EditorialInvitation` is the shared quiet strip for newsletter and optional recipe
video offers: SectionTitle, body, note and shared Button. It inherits the existing
newsletter spacing/type tokens, wraps at 390/900/1440 and is excluded from printing.
Newsletter modal and its trigger/focus behaviour remain with NewsletterInvitation.

`RecipeVideoLesson` appears after the method, before recent recipes. Planned lessons
show preparation text without a price or live payment action; available lessons show
localized price, actual video language, base-recipe scope and native Payhip link.
Keep payment/access ownership visible. No badge, autoplay, sticky banner, urgency or
purchase gate on the free recipe. Invalid, withdrawn and version-mismatched offers
render nothing. Design Lab `#video-lessons` shows inert planned/available UK/ES/EN
examples; its sample price is explicitly illustrative.

Account email-request feedback uses semantic `output` with phrasing content; spacing,
focus return and the existing request states remain intact in the AccountExample.

### Lead magnet invitation (2026-10-18)

`EditorialInvitation variant="lead-magnet"` extends the existing invitation with an
optional food image, heading level 1, practical feature list and an inline
`NewsletterSignup` action. It uses the same semantic typography, spacing and
square photography; desktop has image/copy columns, compact screens stack them.
The service page has a wordmark, keyboard skip link and a single signup task.
`/design-system#lead-magnet` renders the production composition with an inert
`NewsletterForm preview` (no provider calls or Turnstile).

`NewsletterSignup magnetId="shokolad"` reuses the configured UK Brevo hosted-form
endpoint and its existing Managed Turnstile site key. The field reuses the account
email field treatment and shared Button. Brevo retains email validation, DOI,
list routing and unsubscribe. Native email validation, pending/accepted/error
states, consumed-token reset and a hosted-form fallback are visible. Conversion
fires only after an explicit successful Brevo response. Preview never submits.
The UK widget permits sibforms.com and bakeagain.com; no secret is stored in code.

The UK welcome email supports an optional token-derived gift heading, short recipe
description and download action after its greeting. The Email Design Lab's UK
welcome example is the matching reference. ES/EN templates are unchanged.

2026-10-19 dark accessibility correction: shared Button primary hover now uses
`action.primaryHover`; dark default is minimally adjusted to 4.54:1 against
text.onAccent and hover reuses the approved terracotta (5.45:1). Strong remains
suitable for links/focus. Both CSS and portable token maps match; the Design Lab's
existing action examples and the new light/dark lead magnet examples are references.

### Product banner (updated 2026-11-17)

`EditorialInvitation variant="product-banner-compact"` promotes the current product
above UK/EN/ES recipes. The Ukrainian psyllium article uses the full
`variant="product-banner"` below the article.

- Reuse the light surface, primary text, border and terracotta Button tokens.
- Recipe pages use a small square crop of the food poster. The actions wrap below
  the text on narrow screens. On all recipe pages at ≤700 px, place the
  banner after the photo and overview, before ingredients. Match keyboard order
  to the visible placement and render only one accessible banner per viewport.
- The article uses a large 4:5 food loop beside the copy on wider screens and a
  4:3 crop at ≤620px. Use the existing lightweight 360×450 MP4 and WebP poster. Load when visible,
  pause offscreen, and keep the poster for reduced motion. Native controls allow
  pausing and manual playback; the player has a descriptive accessible name.
- The article placement uses the full reading width without a second outer gutter.
- One primary action includes the catalog price: «Купити відеоурок — €9».
  Preserve the native same-tab checkout route and purchase analytics.
- One shared Button link variant opens the free step. Remove the duplicate
  overview action. Links wrap and retain visible focus and 44px targets.
- Show duration in human-readable minutes, with step count and VAT wording.
  Copy, visibility dates and media remain in `content/commerce/product-banner.ts`;
  price comes from the sale offer. Preserve the existing EN/ES translations.
- Not shown on drafts, print view or Cook Mode. Purchase analytics remains
  `product_banner_click` with recipe id and locale only.

`/design-system#product-banner` shows the compact recipe examples in all three
languages and the Ukrainian article example.
Checkout is disabled but retains the primary colour in these inert examples.

### Recipe PDF delivery (2026-10-19)

`RecipeDownloads` composes existing Button, EditorialInvitation and the prepared
crepes photograph for `/uk/mlyntsi-recept`. Two native download links include file
purpose, format, page count and size; the next-action strip links to the web recipe.
The Ukrainian service page uses a focusable heading/skip link and the existing
footer privacy link. Semantic tokens govern typography, space and colour; the
food image stacks above the copy at compact widths. Design Lab `#recipe-downloads`
reuses the production composition. Since 2026-10-24, the crepes recipe, catalogue,
lead magnet and downloads share the author’s stack photograph from 2026-10-20,
preserving the full portrait source for responsive hero and 4:3 card crops. Previous image
sources remain preserved. Analytics counts link activations, not completed
saves or email confirmations. No email token or identity is required by the page.


### Recipe-specific email delivery (2026-10-21)

The existing lead-magnet invitation and NewsletterForm now accept `shokolad` or
`mlyntsi`. Both use the same account field, Button, consent notice and food-first
composition; the Design Lab shows both in light and dark modes. The site checks
Brevo after its own Turnstile verification. Confirmed active subscribers receive
the requested email immediately; new readers complete native Brevo DOI first.
The generic success copy does not disclose whether an address is in the audience.
No hosted-form fallback is offered for a magnet, since it would lose its identity.

`content/lead-magnets.json` is the shared page/delivery/bot-copy source. The token-derived email variant
uses one recipe button for chocolate, and two separate PDF buttons in one email
for crepes plus the junior-cook card. `newsletter:prepare` builds its inert
previews and the dedicated API DOI template. The original general welcome
workflow excludes the BA_LEAD_SIGNUP source so it cannot send an extra welcome.
The return page reuses the subscribed-page layout and consumes an opaque
fragment token; the server independently checks confirmed Brevo list membership.

### Lead-magnet registry (2026-10-23)

Every registered magnet automatically appears in the light/dark Design Lab.
Page, delivery confirmation and email copy derive from the same product record;
the existing composition and semantic tokens are unchanged. New products reuse
the form and email variant rather than creating parallel components. The build
validates required copy, public asset destinations and asset presence, and
generates channel-specific bot handoffs. See `lib/newsletter/lead-magnets.uk.md`.

## Canonical recipe overview (2026-11-01)

`RecipeOverview`, `RecipeIngredientChecklist`, `RecipeStepContent` and the existing
Cook/print compositions consume localized projections of one schema-3 `Recipe`.
`RecipeOverview` derives evidence from the exact version, including Calculated creams
and Suggested unpublished adaptations. Empty flour does not add a flour row to creams;
unknown yield does not gain an invented count. Existing labels/icons and semantic tokens
are unchanged. Design Lab `#canonical-recipes` uses real records in UK/EN/ES. Shopping
receives the same composed projection and preserves canonical ingredient options and IDs.

The Cook header lets its title and evidence wrap onto separate lines rather than
compressing a translated title beside a non-shrinking badge. Step-question controls
wrap their text and retain visible focus at 200% text. The production Cook links from
the canonical Recipe fixtures cover the same component at 390/900/1440px.


### Subscription within a recipe (2026-11-01)

`RecipePdfInvitation` composes `EditorialInvitation variant="recipe-step"` with
registry-owned real PDF page previews (updated 2026-11-18). At wide widths, the
two previews sit beside the explanation and form; on phones the explanation,
previews and form follow in order. Keep complete pages visible with contain,
label the file format and access route, and provide keyboard-focusable preview
links with a new-tab announcement. The junior-cook card is an
optional subscription after crepes step two, not an instruction or extra recipe
step. It explains six photographed steps on one printable A4 sheet. It promises
both the card and full six-page recipe in one email (owner decision 2026-11-18).
Both thumbnail links enlarge previews; the single primary action is
«Надіслати обидва PDF» or «Enviarme los dos PDF». The Spanish edition uses Spanish page previews, email and recipe-specific list membership.
The form has a terracotta primary CTA, labelled email, explicit consent/privacy,
unique descriptions for multiple forms, and keyboard focus on the success heading.
Print and Cook mode exclude it. `/design-system#recipe-step-subscription` shows
light/dark inert examples; development without credentials labels its inert form.
The invitation has no bottom rule or bottom margin; the next recipe step owns
the single separating rule, avoiding doubled lines and an empty strip.
An inert recipe preview retains the primary button colour but stays disabled;
real pending/verification-disabled states retain normal disabled styling.
Recipe requests use single opt-in and provider automation. Historical DOI/SMTP
contracts above are superseded by `lib/newsletter/README.md`'s current section.

## Guest review and after-review invitation (2026-11-01)

`RecipeReviews` (server) renders `RecipeReviewsSection` on published recipe pages
only when the community runtime is configured. The section lists published
reviews (name, date, stars with screen-reader text, text, thumbnails) and holds
`GuestReviewForm`; `preview` fixtures power the Design Lab example.

`GuestReviewForm` saves a selected star rating without contact details. Adding text
or a photo to that review requires a public name and private email. Photos are
re-encoded in the browser. With `challengeSiteKey` it renders
Turnstile (`community_review`) and uses the shared review submission adapter. Cook Mode
uses the same form with an h2 after completion. The private bake note stays separate.

`NewsletterInvitation.afterReview` is a controlled variant opened after a
published review: no inline invitation, publication title and subscription
question. With `signup` it shows the real NewsletterForm; without it, the
preview form. Focus returns to the published status.
See [community contract](community.uk.md).

### Recipe lesson support (2026-11-04)

`RecipeLessonLink` extends the shared method-step reading order: one quiet native link
with the step's first image as a decorative 64 × 48 thumbnail. It is gated by exact
recipe version, available lesson status and lesson language. Cook Mode opens a new tab;
print omits the link. The stable lesson step ID comes from the shared Napoleon manifest.

`RecipeFreeLessonStep` adds an optional dark lesson section after baking, using the
`color.lesson.background/text` tokens in both themes. Its native player has controls,
playsInline, metadata preload and no autoplay; portrait widths below 700 px select the
vertical source and preserve current time and playback intent when orientation changes.
Captions are optional author-provided VTT. The public block and VideoObject require both
an enabled manifest flag and complete public media. Design Lab shows the disabled state
until actual media arrives; `NAPOLEON_FREE_STEP_PREVIEW=true` enables draft review on a
preview build only. Never set this variable on production.


## Lesson player · 2026-11-04

`LessonPlayer` extends the recipe video pattern with a native accessible video,
shared Buttons and numbered step navigation. It uses existing semantic tokens,
Literata/Manrope, a food poster and a quiet wrapping list. Phone portrait (below
700px) uses 9:16; other screens use 16:9; from 900px the list is beside the player.
Source swaps preserve current time/paused state. Current uses `aria-current=step`,
and paid locks keep their icon and accessible label. The list shares `StepMarker`
with the Cook Mode rail and drawer. Its circle shows the step number until
completion, when a check replaces the number in the same space. The lesson keeps
the number and “Переглянуто” in the accessible name of the completed step.
The active orientation uses its prepared WebP poster when the lesson manifest
provides one. The Stream thumbnail is the fallback. Step durations display the
manifest values rounded to the nearest second.
Caption tracks appear when provided. Keyboard on the video: Space, arrows ±5s,
N/P steps. Browser-only optional resume never grants access. Design Lab
`#video-lessons` runs the same component's inert `preview` variant, with prepared
food media, no playback request, persistence or lesson analytics.
`LessonLogin` reuses Button, labelled native email and existing Turnstile loader.

The public lesson starts with a compact title, a line identifying the free step
and full price, then the video. The free step uses the approved poster for the
active orientation as a labelled play button until playback starts. A purchase button appears immediately
below the video and again in the purchase section. The author line, lead and
facts follow the first button. Every purchase button reads its price from the
catalogue and uses the same checkout route and analytics.

After playback starts, a fixed purchase bar sits above the device safe area.
The cookie panel takes precedence when open. At the end of the free video, a
card inside the player lists the same five techniques as the lesson overview and
offers checkout and replay. The guest FAQ precedes a
quiet email sign-in link, which opens the existing recovery form. These
purchase prompts belong to the guest layout. Design Lab shows the end card and
bar with disabled checkout controls.

`LessonIngredients` uses the read-only `RecipeIngredientChecklist` with the
canonical quantities, optional labels and groups for the exact recipe version
linked to the lesson. The server renders it below the player only with full lesson
access. The heading area uses the ingredients-only variant of
`RecipeSectionNavigation` (`methodHref={null}`) to jump to the section. Ingredient
groups stack on phones and use columns on wider screens. Design Lab shows the
full-access layout and the guest purchase and sign-in actions separately.

The existing shopping selection drawer now groups canonically optional ingredients
under a localized “Optional” section and leaves them unselected by default. IDs,
quantities and source attribution remain intact. Ingredient notes may declare numeric
mentions, using the same single-pass scaling as step prose (for example 2 vanilla
sachets becomes 1/3/4 at ×0.5/×1.5/×2).

The shared AccountProvider marks its shell inert/busy only after hydration, while
Auth is initializing. Server HTML remains readable and native links/disclosures work
without JavaScript; server authorization still gates every private lesson request.

## Purchase arrival · 2026-11-05

`LessonArrival` extends the lesson access section with a polite live status, existing
Button and recovery link. Checkout return polls for a verified purchase; a timeout
never suggests paying again. Email links grant only the purchased lesson, not an
account session. Existing email login remains a recovery path.


## Lesson arrival · 2026-11-06

Waiting uses “Відкриваємо твій урок. Це може зайняти кілька секунд”. After a verified claim and reload, a polite status confirms “Урок відкрито — можна дивитися”. The success marker alone never grants access. Purchase email uses a named HTML access link with a plain-text fallback. Anonymous account initialization preserves independent purchase access.


## Послідовне відтворення · 2026-11-06

LessonPlayer defaults to continuous playback for paid access. The existing aria-pressed toggle explicitly labels on/off; toggling changes only automatic advance, leaving native playback/pause controls independent. The final step stops without looping. Preview remains inert.

## Meta cookie consent · 2026-11-06

`CookieConsentPanel` uses the existing terracotta primary Button for both actions,
with Accept first, two equal grid columns and at least 44px targets. Giving
Decline the same visual prominence follows the AEPD cookie guidance. Its semantic
surface, typography, spacing and focus values come from `tokens.css`. The panel is a
fixed, labelled, nonmodal region, with no backdrop, close control or Escape action.
At phone widths the copy sits above the actions. If the lower panel would cover a
visible Cook entry or lesson player/control, it docks at the top; the page remains
scrollable. Print hides both panel and settings control.

`CookieConsent` owns the production-only integration and `CookieSettings` reopens
it from the footer, focusing the first action and returning focus on a decision.
Unresolved consent suppresses other fixed lesson offers via
`html[data-cookie-banner-open='true'] [data-lesson-sticky]`. Existing inline product
invitations stay in the document flow. Cook, print, subscribed and recept-confirmed
pages omit the panel. Do Not Track and an empty Pixel ID disable it entirely.

`/design-system#cookie-consent` shows inert uk/en/es panels;
`/design-system/cookies/{uk|en|es}` is a local-only fixed-panel visual fixture on
the home layout. Neither fixture enables tracking or changes consent.
The exact approved copy lives in `content/cookies.ts` and `content/privacy.ts`.
See `lib/analytics/README.md` for event/data boundaries and release checks.

### Neutral cookie copy · 2026-11-07

Sasha requested neutral banner wording: advertising measurement and personalised
ads based on visited pages, without the original Bake Again retargeting phrasing.
Updated uk/en/es together; consent version 2 requests a fresh choice. Privacy copy
remains as specified.

### Action-led cookie copy · 2026-11-08

The uk/en/es banner now explains that clicking the existing Accept button permits
storing Meta cookies on the device, following Sasha's supplied wording pattern.
It retains the actual advertising purposes and visited-page basis. It does not
claim that advertising cookies improve navigation or enable cookieless analytics.
The shared Design Lab fixtures read the updated `cookieCopy` directly. Privacy
details and consent version 2 remain unchanged because the purposes and data
processing have not changed.

## Lesson description variants · 2026-11-13

`LessonPreview` renders the purchase-facing lesson page. `default` leads with the
free step 8 player; `krok8` (for visitors who just watched step 8 in an ad or
story) leads with the cut-Napoleon photo, the buy button with guarantee, the author
line and the locked step overview, and repeats step 8 below. Every full
`LessonBuy` shows “Не підійде — напиши протягом 14 днів, і я поверну гроші.”
`LessonStickyBuy` is a phone-only bar on `color.lesson.*`; it never shows with the
cookie panel or to buyers. The cookie panel is always docked at the bottom.

## Lesson browser recovery · 2026-11-14

`LessonPlayer` reuses its token-based notice for the Facebook browser hint
(`FBAN`, `FB_IAB`, `FBAV`, `FBIOS`). The text explains the app menu and external
Chrome/Safari option; it never promises that a normal link can force an app exit.
Design Lab `#video-lessons` shows this via `previewBrowserHelp`.
Only the public step has a manifest-derived Stream iframe fallback, independent
of the playback API. Fatal HLS/native/import/API errors or a 15-second playback
wait switch to it once. Its labelled iframe retains native Cloudflare controls
and fullscreen; a notice asks the reader to tap play and offers primary-player
retry. The inline purchase offer remains visible. Private steps keep their signed
access checks and one source refresh. No paid video IDs enter the public summary.
The Stream iframe reports playback and progress through the Cloudflare Player SDK.
The iframe keeps its native controls if the SDK cannot load.

## Free lesson autoplay · 2026-11-16

The guest description attempts to play step 8 once at least half of the player
is visible in the active tab. Playback starts muted and inline; the player has
standard pause and audio controls. A shared secondary Button with a speaker icon
and “Увімкнути звук” overlays muted playback on both players. It wraps at narrow
widths and returns keyboard focus to the player when activated. Design Lab
`#video-lessons` shows the inert overlay. Login, paid entry, reduced motion, and the
inert Design Lab example do not auto-start. If a browser blocks autoplay, the
poster remains a labelled Play button. In the `krok8` variant, scrolling to the
player triggers the attempt. Stream recovery can also attempt muted autoplay
when the original player failed before starting.

### Panettone inline confirmation (2026-11-17)

The campaign success state reuses NewsletterForm without a nested border or padding.
The envelope shares the campaign copy's left edge and is vertically centered on the
first heading line; the explanatory paragraph spans both grid columns below it.
Other newsletter confirmation cards retain their existing layout. Design Lab
`#panettone-success` uses `previewSuccess` with `preview`, never a provider request.

### Article recipe waitlist

Use the existing editorial campaign invitation with a food photograph, labelled
email field, a recipe-specific action, explicit newsletter consent and an inline
confirmation. The pancakes invitation in the xanthan article promises the link
after publication. Design Lab shows the form and the confirmation. The psyllium
article uses the Panettone invitation with its own date and signup list.

The pancake invitation uses the same landscape photograph as the draft recipe.
The campaign's landscape option displays the complete image at its intrinsic aspect ratio.
