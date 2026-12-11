import { recipeLessonLink } from '@/content/commerce/recipe-lesson-links';
import { RecipeLessonLink } from './recipe-lesson-link';
import { RecipeFreeLessonStep } from './recipe-free-lesson-step';
import { getRecipeInvitation } from '@/content/lead-magnets';
import { RecipePdfInvitation } from './recipe-pdf-invitation';
import { AssistantProvider, AssistantTrigger } from '@/components/assistant';
import { stepHelpMessages } from '@/components/assistant/step-help.messages';
import { assistantMessages } from '@/components/assistant/assistant.messages';
import { resolveStepHelp } from '@/content/recipes/step-help';
import {
  baseRecipeConfigurationSearch,
  recipeConfigurationQueryIssue,
} from '@/content/recipes/recipe-configuration-query';
import { RecipeConfigurationUnavailable } from './recipe-configuration-unavailable';
import { recipeStructuredData, serializeJsonLd } from '@/lib/seo/recipes';
/* oxlint-disable next/no-html-link-for-pages -- vinext preview currently fails when next/link is hydrated */
import Image from 'next/image';
import { SectionTitle } from '@/components/foundations/section-title';
import { StepMediaSequence } from '@/components/recipe/step-media-sequence';
import { RecipeOverview } from '@/components/recipe/recipe-overview';
import {
  RecipeCookEntry,
  RecipeSectionNavigation,
} from '@/components/recipe/recipe-reading-actions';
import { RecipeQuantityNavigation } from './recipe-quantity-navigation';
import { RecipeDetailTitle } from '@/components/recipe/recipe-detail-title';
import { RecipeBakeMemory } from '@/components/recipe/recipe-bake-memory';
import { RecipeBackLink } from '@/components/recipe/recipe-back-link';
import { RecipeStepContent } from '@/components/recipe/recipe-step-content';
import { RecipePlanItem, RecipePlanNote } from '@/components/recipe/recipe-plan-item';
import { RelatedRecipeNavigation } from './related-recipe-navigation';
import { TechniqueHelp } from '@/components/techniques/technique-help';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import type { InventoryRecipe } from '@/content/recipes/inventory';
import type { Recipe } from '@/content/recipes/recipe.types';
import {
  getRecipeContent,
  getRecipeDocument,
} from '@/content/recipes/registry';
import { getCreamOptionCopy, getRecipeCreamOptions } from '@/content/recipes/cream-option-copy';
import {
  composeRecipeWithCream,
  resolveSelectedCreamRecipeId,
} from '@/content/recipes/cream-composition';
import { recipeReaderCopy } from '@/content/recipes/reader-copy';
import {
  catalogLocaleCopy,
  recipeDetailTitles,
} from '@/content/recipes/catalog-locales';
import { getUiMessages } from '@/lib/i18n/messages';
import { defaultLocale, type AppLocale } from '@/lib/i18n/config';
import { getRecipePublicationStatus } from '@/content/recipes/publication';
import {
  recipeAssistantConfiguration,
  applyRecipeContentConfiguration,
  parseRecipeContentConfiguration,
  recipeScalingBounds,
} from '@/content/recipes/recipe-content-configuration';
import {
  getLocalizedRecipePath,
  localeDraftsPath,
  localeHomePath,
} from '@/lib/i18n/routes';
import { InventoryRecipeAdjuster } from './inventory-recipe-adjuster';
import { SaveRecipeControl } from './save-recipe-control';
import { RecipeCreamSelector } from './recipe-cream-selector';
import styles from './inventory-recipe-detail.module.css';
import { recipePublicLink } from '@/content/recipes/recipe-public-link';
import { RecipeUtilityActions } from './recipe-utility-actions';
import { RecipePrintView } from './recipe-print-view';
import { RecipeDiscovery } from './recipe-discovery';
import { NewsletterSignup } from '@/components/site/newsletter-signup';
import { RecipeReviews } from '@/components/community/recipe-reviews';
import { RecipeStoryVideo } from './recipe-story-video';
import { recipeStoryVideos } from '@/content/recipes/story-videos';
import { ProductBanner } from '@/components/site/product-banner';
import { getRecipeVideoLesson } from '@/content/commerce/video-lessons';
import { RecipeVideoLesson } from './recipe-video-lesson';

export function InventoryRecipeDetail({
  recipe,
  personalRecipe,
  locale = defaultLocale,
  pathname,
  selectedCreamRecipeId: requestedCreamRecipeId,
  isStandaloneComponent = false,
  configurationSearch = '',
}: {
  recipe: InventoryRecipe;
  personalRecipe?: Recipe | null;
  locale?: AppLocale;
  pathname?: string;
  selectedCreamRecipeId?: string | null;
  isStandaloneComponent?: boolean;
  configurationSearch?: string;
}) {
  const isDraft = getRecipePublicationStatus(recipe.id, locale) === 'unpublished';
  const baseStructured = getRecipeContent(recipe.id, locale);
  const selectedCreamRecipeId = resolveSelectedCreamRecipeId(
    baseStructured,
    requestedCreamRecipeId,
  );
  const selectedCream = selectedCreamRecipeId
    ? getRecipeContent(selectedCreamRecipeId, locale)
    : null;
  const structured = baseStructured
    ? composeRecipeWithCream(
        baseStructured,
        selectedCream,
        selectedCreamRecipeId,
        locale,
      )
    : null;
  const queryIssue = recipeConfigurationQueryIssue(
    configurationSearch,
    structured?.geometry?.id,
  );
  if (queryIssue) {
    const cleanSearch = baseRecipeConfigurationSearch(configurationSearch);
    const baseHref = `${pathname ?? `/recipes/${recipe.slug}`}${cleanSearch ? `?${cleanSearch}` : ''}#ingredients`;
    return (
      <main className={styles.page}>
        <SiteHeader locale={locale} pathname={pathname} />
        <RecipeConfigurationUnavailable
          locale={locale}
          variant="detail"
          reason={
            queryIssue === 'geometry'
              ? getUiMessages(locale).scaling.unsupportedGeometry
              : getUiMessages(locale).cook.unsupportedConfiguration
          }
          href={baseHref}
        />
        <SiteFooter locale={locale} />
      </main>
    );
  }
  const configuration = parseRecipeContentConfiguration(
    configurationSearch,
    structured,
    recipe.scalingAnchorIngredientId,
    recipeScalingBounds(personalRecipe, recipe.scalingAnchorIngredientId),
  );
  const configuredStructured = structured
    ? applyRecipeContentConfiguration(structured, configuration, locale)
    : null;
  const methodSteps = configuredStructured?.steps ?? [];
  const invitation = getRecipeInvitation(recipe.id, locale);
  const concise = structured?.presentation === 'concise';
  const techniques = [
    ...new Map(
      (structured?.steps ?? []).flatMap((step) =>
        step.technique
          ? [
              [
                `${step.technique.id}:${step.technique.condition ?? ''}`,
                step.technique,
              ] as const,
            ]
          : [],
      ),
    ).values(),
  ];
  const readerCopy = recipeReaderCopy[locale];
  const showEditorialNotes = isDraft && !concise;
  const messages = getUiMessages(locale).recipe;
  const copy = catalogLocaleCopy[recipe.id];
  const detailTitle =
    personalRecipe?.title[locale] ??
    recipeDetailTitles[recipe.id]?.[locale] ??
    copy?.title[locale] ??
    recipe.title;
  const recipePath = pathname ?? `/recipes/${recipe.slug}`;
  const cookModeParams = new URLSearchParams(configurationSearch);
  cookModeParams.delete('from');
  cookModeParams.delete('step');
  if (selectedCreamRecipeId) cookModeParams.set('cream', selectedCreamRecipeId);
  const cookModeSearch = cookModeParams.toString();
  const cookModePath = `${recipePath}/cook${cookModeSearch ? `?${cookModeSearch}` : ''}`;
  const document = getRecipeDocument(recipe.id, locale);
  const sourceVersionId = `${document?.recipe.versionId ?? `${recipe.id}-source-v1`}${selectedCreamRecipeId ? `-cream-${selectedCreamRecipeId}` : ''}`;
  const backHref = `${isDraft ? localeDraftsPath(locale) : localeHomePath(locale)}#recipes`;
  const backLabel = isDraft
    ? getUiMessages(locale).navigation.drafts
    : messages.backToRecipes;
  const linkedRecipePath = (recipeId: string) => {
    return pathname
      ? (getLocalizedRecipePath(recipeId, locale) ??
          `/${locale}/recipes/${recipeId}`)
      : `/recipes/${recipeId}`;
  };
  const host = document?.recipe;
  const relatedLinks = structured?.relatedRecipes;
  const shortcutStep = host?.steps.find(step => step.jumpLinkLabel?.[locale]);
  const shortcutLabel = shortcutStep?.jumpLinkLabel?.[locale];
  const includedCreamId = host?.creamOptions?.includedCreamId;
  const needsCream = Boolean(host?.creamOptions && !includedCreamId && !selectedCreamRecipeId);
  const creamOptions = getRecipeCreamOptions(host, locale, linkedRecipePath);

  const structuredData =
    configuredStructured &&
    configuration.kind === 'base' &&
    !selectedCreamRecipeId
      ? recipeStructuredData(recipe.id, locale, configuredStructured)
      : null;
  const heroMedia = document?.recipe.media.find(
    (item) => item.id === document.recipe.heroMediaId,
  );
  const videoLesson =
    !isDraft && document?.recipe.versionId
      ? getRecipeVideoLesson(recipe.id, document.recipe.versionId)
      : null;
  const helpConfiguration = configuredStructured
    ? recipeAssistantConfiguration(
        recipe.id,
        configuredStructured,
        configuration,
      )
    : undefined;
  const helpVersion = sourceVersionId;
  const publicLink = !isDraft
    ? recipePublicLink(recipe.id, locale, configuration, selectedCreamRecipeId)
    : null;
  if (
    new URLSearchParams(configurationSearch).get('view') === 'print' &&
    publicLink &&
    configuredStructured &&
    configuration.kind !== 'invalid'
  ) {
    return (
      <RecipePrintView
        content={configuredStructured}
        planningNotes={document?.recipe.beforeStart}
        locale={locale}
        title={detailTitle}
        href={publicLink.href}
        url={publicLink.url}
        version={sourceVersionId}
        factor={configuration.scaleFactor}
        creamTitle={
          selectedCreamRecipeId
            ? getCreamOptionCopy(selectedCreamRecipeId, locale).title
            : undefined
        }
        needsCream={needsCream}
      />
    );
  }
  return (
    <AssistantProvider
      key={`${helpVersion}:${configurationSearch}`}
      recipeId={recipe.id}
      recipeVersionId={helpVersion}
      recipeTitle={detailTitle}
      locale={locale}
      surface="recipe-detail"
      liveEnabled={Boolean(helpConfiguration)}
    >
      <main
        className={styles.page}
        data-meta-recipe-id={!isDraft ? recipe.id : undefined}
      >
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(structuredData),
            }}
          />
        )}
        <SiteHeader locale={locale} pathname={pathname} />
        {!isDraft && (
          <ProductBanner
            recipeId={recipe.id}
            locale={locale}
            className={styles.bannerAboveRecipe}
          />
        )}
        <section className={styles.hero} id="recipe-content" tabIndex={-1}>
          <div className={styles.heroCopy}>
            <div className={styles.heroTopline}>
              <div className={styles.heroBack}>
                <RecipeBackLink
                  fallbackHref={backHref}
                  fallbackLabel={backLabel}
                  returnLabel={getUiMessages(locale).cook.returnToRecipe}
                />
              </div>
              <p>{copy?.category[locale] ?? recipe.category}</p>
              <div className={styles.heroActions}>
                {!isStandaloneComponent && (
                  <SaveRecipeControl
                    locale={locale}
                    recipeId={recipe.id}
                    title={
                      personalRecipe?.title[locale] ??
                      copy?.title[locale] ??
                      recipe.title
                    }
                  />
                )}
                {isDraft && <span>{messages.workingRecord}</span>}
              </div>
            </div>
            <RecipeDetailTitle
              locale={locale}
              title={detailTitle}
              plain={
                isStandaloneComponent || !personalRecipe?.flourConfiguration ||
                (locale === 'uk' && detailTitle.endsWith(' без глютену')) ||
                (recipe.id === 'lazy-dumplings' && locale === 'es')
              }
            />
            <p className={styles.summary}>
              {document?.recipe.summary[locale] ?? copy?.summary[locale] ?? recipe.summary}
            </p>
            <RecipeSectionNavigation
              locale={locale}
              stepLink={shortcutStep && shortcutLabel
                ? { href: `#recipe-step-${shortcutStep.id}`, label: shortcutLabel }
                : undefined}
            />
          </div>
          {(heroMedia?.path ?? recipe.image) && (
            <div className={styles.heroImage} data-fit={heroMedia?.fit}>
              <Image
                src={heroMedia?.path ?? recipe.image}
                alt={(heroMedia?.heroAlt ?? heroMedia?.alt)?.[locale] ?? copy?.alt[locale] ?? recipe.imageAlt}
                style={
                  heroMedia?.fit === 'contain'
                    ? { objectFit: 'contain' }
                    : undefined
                }
                fill
                priority
                sizes="(max-width: 700px) 100vw, 48vw"
              />
            </div>
          )}
          <div className={styles.heroDetails}>
            <RecipeOverview
              content={configuredStructured}
              locale={locale}
              showFlour={!isStandaloneComponent}
              showWorkingRecord={isDraft}
            />
          </div>
        </section>

        <RecipeBakeMemory
          cookModeHref={cookModePath}
          locale={locale}
          recipeId={recipe.id}
        />

        {host?.creamOptions ? (
          <RecipeCreamSelector
            locale={locale}
            options={creamOptions}
            recommendedRecipeId={host.creamOptions.recommendedRecipeId}
            includedOptionId={includedCreamId}
            selectedRecipeId={selectedCreamRecipeId ?? includedCreamId ?? null}
          />
        ) : null}

        {relatedLinks?.length ? (
          <RelatedRecipeNavigation
            locale={locale}
            recipeIds={relatedLinks}
            heading={host?.relatedRecipeHeading?.[locale]}
          />
        ) : null}

        {structured?.beforeStart?.length || techniques.length > 0 ? (
          <section
            className={styles.beforeStart}
            aria-labelledby="before-start-title"
          >
            <SectionTitle
              eyebrow={messages.beforeStart}
              eyebrowClassName={styles.eyebrow}
              id="before-start-title"
            >
              {messages.planAhead}
            </SectionTitle>
            <div className={styles.planGrid}>
              {(structured?.beforeStart ?? []).map((item) => (
                <RecipePlanItem key={item} label={messages.keepInMind}>
                  <RecipePlanNote text={item} items={host?.beforeStart} locale={locale} />
                </RecipePlanItem>
              ))}
              {techniques.map((reference) => (
                <RecipePlanItem
                  key={`${reference.id}:${reference.condition ?? ''}`}
                  label={messages.keepInMind}
                >
                  <TechniqueHelp locale={locale} reference={reference} />
                </RecipePlanItem>
              ))}
            </div>
          </section>
        ) : null}

        {!isDraft && (
          <ProductBanner
            recipeId={recipe.id}
            locale={locale}
            className={styles.bannerBeforeIngredients}
          />
        )}

        <RecipeQuantityNavigation>
          <section
            className={styles.ingredientsArea}
            id="ingredients"
            tabIndex={-1}
            aria-labelledby="ingredients-title"
          >
            <InventoryRecipeAdjuster
              archiveSections={recipe.archiveSections}
              configuration={configuration}
              key={`${recipe.id}:${selectedCreamRecipeId ?? 'no-cream'}`}
              locale={locale}
              personalRecipe={personalRecipe}
              scalingAnchorIngredientId={recipe.scalingAnchorIngredientId}
              shoppingRecipe={
                structured
                  ? {
                      id: recipe.id,
                      versionId: sourceVersionId,
                      title: detailTitle,
                      ingredientSections: structured.ingredientSections,
                    }
                  : null
              }
              recipe={
                structured
                  ? {
                      ...structured,
                      gapNote: showEditorialNotes
                        ? (copy?.publicationNote?.[locale] ??
                          structured.gapNote)
                        : undefined,
                    }
                  : undefined
              }
              showWorkingRecord={isDraft}
              utilityActions={
                publicLink && (
                  <RecipeUtilityActions
                    key={publicLink.url}
                    locale={locale}
                    title={detailTitle}
                    url={publicLink.url}
                    printHref={publicLink.printHref}
                  />
                )
              }
            />
          </section>

          <section
            className={styles.method}
            id="recipe-method"
            tabIndex={-1}
            aria-labelledby="method-title"
          >
            <RecipeCookEntry
              heading={
                <SectionTitle
                  eyebrow={
                    concise || !structured
                      ? undefined
                      : messages.method(methodSteps.length)
                  }
                  eyebrowClassName={styles.eyebrow}
                  id="method-title"
                >
                  {readerCopy.method}
                </SectionTitle>
              }
              locale={locale}
              href={
                needsCream
                  ? '#cream-options'
                  : cookModePath
              }
              needsCream={needsCream}
              hasMethod={methodSteps.length > 0}
              secondaryAction={
                helpConfiguration ? (
                  <AssistantTrigger
                    configuration={helpConfiguration}
                    scope={{ kind: 'recipe' }}
                    label={assistantMessages[locale].trigger.recipe}
                    mobileLabel={stepHelpMessages[locale].compactTrigger}
                  />
                ) : undefined
              }
            />
            {methodSteps.length > 0 ? (
              <ol className={styles.steps}>
                {methodSteps.map((step, index) => (
                  <li key={step.id} id={`recipe-step-${step.id}`} tabIndex={step.id === shortcutStep?.id ? -1 : undefined}>
                    <RecipeStepContent
                      stepNumber={String(index + 1).padStart(2, '0')}
                      meta={step.meta}
                      timeBesideNumber={step.timeBesideNumber}
                      actionPlacement="metadata"
                      action={
                        resolveStepHelp(step).length > 0 ? (
                          <AssistantTrigger
                            configuration={
                              helpConfiguration ?? { kind: 'base' }
                            }
                            scope={{ kind: 'step', stepIds: [step.id] }}
                            stepTitle={step.title}
                            compact
                            label={stepHelpMessages[locale].compactTrigger}
                            ariaLabel={`${stepHelpMessages[locale].trigger}: ${step.title}`}
                            preparedAnswers={resolveStepHelp(step)}
                          />
                        ) : undefined
                      }
                      technique={step.technique}
                      locale={locale}
                      checkpoint={step.checkpoint}
                      checkpointLabel={messages.checkpoint}
                      className={styles.stepContent}
                      headingLevel="h3"
                      tip={step.tip}
                      tipLabel={messages.tip}
                      title={step.title}
                    >
                      <p>{step.body}</p>
                      {(() => {
                        const link = recipeLessonLink(
                          recipe.id,
                          document?.recipe.versionId ?? '',
                          locale,
                          step,
                        );
                        return link ? (
                          <RecipeLessonLink link={link} locale={locale} />
                        ) : null;
                      })()}
                    </RecipeStepContent>
                    {step.media && (
                      <StepMediaSequence
                        items={step.media}
                        ariaLabel={messages.stepVisualSequence}
                        className={styles.stepMedia}
                      />
                    )}
                    {step.id === 'bake-layer' && (
                      <RecipeFreeLessonStep
                        recipeId={recipe.id}
                        locale={locale}
                        preview={
                          process.env.NAPOLEON_FREE_STEP_PREVIEW === 'true'
                        }
                      />
                    )}
                    <RecipeCookEntry
                      locale={locale}
                      href={cookModePath}
                      step={{ id: step.id, title: step.title }}
                      needsCream={needsCream}
                    />
                    {invitation?.afterStepId === step.id && (
                      <RecipePdfInvitation
                        invitation={invitation}
                        action={
                          <NewsletterSignup
                            locale={invitation.locale}
                            magnetId={invitation.magnetId}
                            placement="recipe"
                          />
                        }
                      />
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <div className={styles.pending}>
                <h3>{messages.methodPending}</h3>
                <p>
                  {structured?.gapNote ?? messages.methodPendingDescription}
                </p>
              </div>
            )}
          </section>
        </RecipeQuantityNavigation>
        {host?.relatedRecipeHeading && relatedLinks?.length ? (
          <RelatedRecipeNavigation
            locale={locale}
            recipeIds={relatedLinks}
            heading={host.relatedRecipeHeading[locale]}
          />
        ) : null}
        {showEditorialNotes &&
          !concise &&
          (copy?.publicationNote?.[locale] || structured?.gapNote) && (
            <aside className={styles.publication}>
              <strong>{messages.beforePublishing}</strong>
              <p>{copy?.publicationNote?.[locale] ?? structured?.gapNote}</p>
            </aside>
          )}
        {recipeStoryVideos[recipe.id] && (
          <RecipeStoryVideo
            story={recipeStoryVideos[recipe.id]}
            locale={locale}
          />
        )}
        {videoLesson && (
          <RecipeVideoLesson lesson={videoLesson} locale={locale} />
        )}
        {!isDraft && !isStandaloneComponent && (
          <RecipeReviews recipeId={recipe.id} locale={locale} />
        )}
        {!isDraft && (
          <RecipeDiscovery
            excludeRecipeIds={host?.relatedRecipeHeading ? relatedLinks : undefined}
            locale={locale}
            currentRecipeId={recipe.id}
          />
        )}
        {!isDraft && <NewsletterSignup locale={locale} />}
        <SiteFooter locale={locale} />
      </main>
    </AssistantProvider>
  );
}
