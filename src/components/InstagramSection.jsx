import { ArrowRight, Camera } from 'lucide-react';
import { useInstagram } from '../hooks/useInstagram.js';
import { resolveImageSrc } from './ProductImage.jsx';

export default function InstagramSection() {
  const { posts, settings } = useInstagram();

  if (posts.length === 0) return null;

  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">
            {settings.sectionTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {posts.map((post) => {
            const Wrapper = post.link ? 'a' : 'div';
            const wrapperProps = post.link
              ? { href: post.link, target: '_blank', rel: 'noreferrer' }
              : {};
            return (
              <Wrapper
                key={post.id}
                {...wrapperProps}
                className="group block"
              >
                <div className="aspect-square overflow-hidden rounded-xl border border-rule-soft bg-paper">
                  {post.image ? (
                    <img
                      src={resolveImageSrc(post.image)}
                      alt={post.caption ? '' : 'Baskı örneği'}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-ink-muted" aria-hidden="true">
                      <Camera size={36} />
                    </div>
                  )}
                </div>

                {/* Açıklama her zaman görünür (telefonda hover yok) */}
                {post.caption && (
                  <p className={`mt-2 text-xs font-bold leading-5 text-ink sm:text-sm ${post.link ? 'group-hover:underline' : ''}`}>
                    {post.caption}
                  </p>
                )}
              </Wrapper>
            );
          })}
        </div>

        {/* Takip butonu */}
        {settings.profileUrl && (
          <div className="mt-10 text-center">
            <a
              href={settings.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center gap-3 rounded-xl bg-ink px-6 py-4 font-extrabold text-card transition hover:bg-ink-muted"
            >
              <Camera size={22} aria-hidden="true" />
              {settings.followButtonText}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
