import type { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';

export interface DocSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared shell for /about, /privacy and /terms: header, title block, sticky contents, prose, footer. */
export default function DocPage({
  title,
  lede,
  meta,
  sections,
  aside,
}: {
  title: string;
  lede: ReactNode;
  meta?: ReactNode;
  sections: DocSection[];
  aside?: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="container-x py-16 sm:py-24">
        <div className="max-w-3xl">
          {meta && <p className="font-mono text-xs text-fg-3">{meta}</p>}
          <h1 className="mt-3 text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">{title}</h1>
          <div className="mt-6 max-w-[40rem] text-pretty text-[18px] leading-[30px] text-fg-2">{lede}</div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/[0.08] pt-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-sm text-fg-3">On this page</p>
              <ol className="mt-3 space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-fg-2 transition-colors hover:text-fg">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              {aside && <div className="mt-8">{aside}</div>}
            </div>
          </nav>

          <article className="doc-prose max-w-[42rem]">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
