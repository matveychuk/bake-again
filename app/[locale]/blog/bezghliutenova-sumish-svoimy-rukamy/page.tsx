import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArticleHeader } from '@/app/_components/articles/articles';
import styles from '@/app/_components/articles/articles.module.css';
import blogStyles from '@/app/_components/articles/blog.module.css';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { flourBlendArticle as article } from '@/content/articles/flour-blend';
import { psylliumArticle } from '@/content/articles/psyllium';
import { xanthanArticle } from '@/content/articles/xanthan-gum';
import { christmasGingerCookiesRecipe as cookies } from '@/content/recipes/christmas-ginger-cookies.recipe';
import { isRecipeLocalePublishable } from '@/lib/i18n/publication';
import { getLocalizedRecipePath } from '@/lib/i18n/routes';
import { canViewDrafts } from '@/lib/runtime/local-development.server';
import { pageMetadata } from '@/lib/seo/metadata';

type ArticleProps = { params: Promise<{ locale: string }> };
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  if ((await params).locale !== 'uk') return {};
  const metadata = pageMetadata({
    locale: 'uk', locales: ['uk'], path: article.path,
    title: `${article.title} — Bake Again`, description: article.description,
    image: article.cover, imageAlt: article.coverAlt,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' } };
}

export default async function FlourBlendPage({ params }: ArticleProps) {
  if ((await params).locale !== 'uk') notFound();
  const cookiePath = isRecipeLocalePublishable(cookies, 'uk') || await canViewDrafts()
    ? getLocalizedRecipePath(cookies.id, 'uk')
    : null;
  return (
    <main>
      <SiteHeader locale="uk" pathname={article.path} />
      <div className={styles.article}>
        <article className={styles.story}>
          <ArticleHeader
            title={article.title}
            introduction="У мене є дві улюблені безглютенові суміші, які я роблю вдома. Одну змішую з тапіоковим крохмалем — з ним випічка виходить ніжнішою. Друга, з картопляним крохмалем, у мене майже на всі випадки. От нею й хочу поділитися."
          />
          <p>
            З готових сумішей я зазвичай беру Schär Mix B. Але іноді пачка закінчується
            саме тоді, коли вже хочеться пекти. А іноді просто цікаво змішати борошно
            самій. Для цієї суміші потрібні лише три інгредієнти, і всі три легко знайти.
          </p>
          <figure className={styles.figure}>
            <Image src={article.cover} alt={article.coverAlt} width={1080} height={810} priority sizes="(max-width: 760px) 92vw, 720px" />
          </figure>
          <section>
            <h2>Що зважити на 500 г суміші</h2>
            <ul>
              <li><strong>250 г</strong> борошна з білого рису, дрібного помелу</li>
              <li><strong>150 г</strong> картопляного крохмалю</li>
              <li><strong>100 г</strong> кукурудзяного борошна, дрібного помелу</li>
            </ul>
            <div className={blogStyles.grid}>
              <figure className={styles.figure}>
                <Image
                  src="/images/articles/flour-blend/rice-flour.webp"
                  alt="Борошно з білого рису на дні скляної банки на кухонних вагах"
                  width={864} height={1080}
                  sizes="(max-width: 620px) 92vw, (max-width: 760px) 44vw, 348px"
                />
                <figcaption className={styles.caption}>Спочатку зважую рисове борошно.</figcaption>
              </figure>
              <figure className={styles.figure}>
                <Image
                  src="/images/articles/flour-blend/corn-flour.webp"
                  alt="Поверх білого рисового борошна насипано жовте кукурудзяне"
                  width={864} height={1080}
                  sizes="(max-width: 620px) 92vw, (max-width: 760px) 44vw, 348px"
                />
                <figcaption className={styles.caption}>Додаю кукурудзяне — його легко впізнати за кольором.</figcaption>
              </figure>
            </div>
          </section>
          <section>
            <h2>Що шукати на пачці?</h2>
            <p>
              Для цієї суміші я беру борошно з білого рису. Його мелють із зерна,
              а рисовий крохмаль отримують, коли з цього самого зерна виділяють крохмаль.
              Для нашої банки потрібна пачка з написом «рисове борошно».
            </p>
            <p>
              З кукурудзою на полиці ще веселіше. Є кукурудзяний крохмаль — білий,
              майже шовковистий порошок. Є кукурудзяна крупа, або кукурудзяна манка,
              з якої варять мамалигу. А ми шукаємо кукурудзяне борошно дрібного помелу.
              Розітріть дрібку між пальцями — окремих крупинок майже не відчуєте.
            </p>
          </section>
          <section>
            <h2>Як змішати, щоб на дні не лишився крохмаль?</h2>
            <p>Поставте суху миску на ваги й обнуліть їх. Зважте рисове борошно. Знову натисніть «тара», додайте кукурудзяне борошно, а потім так само зважте крохмаль.</p>
            <div className={blogStyles.grid}>
              <figure className={styles.figure}>
                <Image
                  src="/images/articles/flour-blend/potato-starch.webp"
                  alt="Білий картопляний крохмаль вкриває борошно в банці на вагах"
                  width={864} height={1080}
                  sizes="(max-width: 620px) 92vw, (max-width: 760px) 44vw, 348px"
                />
                <figcaption className={styles.caption}>Останнім додаю картопляний крохмаль.</figcaption>
              </figure>
              <figure className={styles.figure}>
                <Image
                  src="/images/articles/flour-blend/flour-layers.webp"
                  alt="Крізь скло видно рисове борошно внизу, жовту смугу кукурудзяного й білий шар крохмалю зверху"
                  width={864} height={1080}
                  sizes="(max-width: 620px) 92vw, (max-width: 760px) 44vw, 348px"
                />
                <figcaption className={styles.caption}>Збоку добре видно всі три шари.</figcaption>
              </figure>
            </div>
            <p>Перемішайте вінчиком або ложкою. Пройдіться по дну й уздовж стінок, піднімаючи нижній шар нагору. Коли зникнуть білі смуги крохмалю та жовті острівці борошна, суміш готова.</p>
            <figure className={styles.figure}>
              <Image
                src="/images/articles/flour-blend/stirring-with-spoon.webp"
                alt="Рука ложкою перемішує білі й жовті шари борошняної суміші в банці"
                width={1080} height={810}
                sizes="(max-width: 760px) 92vw, 720px"
              />
              <figcaption className={styles.caption}>Підхоплюю суміш ложкою з дна й проводжу вздовж стінок.</figcaption>
            </figure>
            <p>Пересипте суміш у суху банку, щільно закрийте й поставте в шафу. Перед наступним зважуванням струсіть закриту банку, щоб борошно й крохмаль знову рівномірно перемішалися.</p>
          </section>
          <section>
            <h2>Коли додавати псиліум чи ксантан?</h2>
            <p>
              У готових сумішах часто вже є загусник, який допомагає тісту триматися
              купи. У моїй банці тільки борошно й крохмаль. Тому дивлюся, що саме
              збираюся пекти. Для одного тіста потрібен <a href={psylliumArticle.path}>псиліум</a>. Він вбирає воду й утворює гель, завдяки якому тісто легше формувати.
              Для іншого — <a href={xanthanArticle.path}>ксантанова камедь</a>, щоб готовий
              корж менше кришився. Так вони беруть на себе частину роботи клейковини.
              Відміряйте стільки, скільки вказано в конкретному рецепті.
            </p>
            <p>
              А от для {cookiePath
                ? <a href={cookiePath}>різдвяного імбирного печива</a>
                : 'різдвяного імбирного печива'} можна взяти і Schär Mix B, і цю домашню
              суміш. На 340 г домашньої суміші додайте ½ чайної ложки ксантанової камеді. Я в готовому печиві різниці не помічаю.
            </p>
            <figure className={styles.figure}>
              <Image
                src="/images/articles/flour-blend/open-jar.webp"
                alt="Ложка у відкритій банці з готовою сумішшю, поряд лежить дерев’яна кришка"
                width={1080} height={810}
                sizes="(max-width: 760px) 92vw, 720px"
              />
              <figcaption className={styles.caption}>Залишається відважити стільки суміші, скільки потрібно для рецепта.</figcaption>
            </figure>
          </section>
          <section>
            <h2>Що ще є в мене на полиці?</h2>
            <p>
              <strong>Крохмалі.</strong> Тримаю вдома тапіоковий, кукурудзяний і картопляний.
            </p>
            <p>
              <strong>Борошно.</strong> Гречане, вівсяне з позначкою «без глютену»,
              пшоняне (з проса), соргове, рисове й кукурудзяне. Усе це окремі пачки,
              тож можу сама вирішувати, що сьогодні піде в суміш.
            </p>
            <p>
              Якщо й вам хочеться поекспериментувати, почніть із невеликої порції.
              Спробуйте замінити частину одного борошна іншим, запишіть, скільки взяли,
              і подивіться, як зміниться випічка. Так, коли знайдете свій улюблений
              варіант, знатимете, як його повторити.
            </p>
          </section>
        </article>
      </div>
      <SiteFooter locale="uk" />
    </main>
  );
}
