# Blog Template (`/blog`)

WriteStack blog arayüzünden **ilham alınmış**, mevcut **Next.js App Router** projelerine `app/blog` altında taşınabilir bir MDX blog şablonu. İçerik ve marka jeneriktir; WriteStack ile ilişkili değildir.

> **Tasarım notu:** Düzen, tipografi ve bileşen hiyerarşisi [writestack.io/blog](https://www.writestack.io/blog) örnek alınarak üretilmiştir. WriteStack adı, logosu ve içerikleri kullanılmaz. Ticari marka hakları ilgili sahiplerine aittir.

## Özellikler

- **Blog ana sayfa:** hero, etiket filtreleri (`?tag=`), öne çıkan yazı, kart grid, sayfalama (`?page=`)
- **Makale sayfası:** sticky içindekiler (TOC), yan sidebar, tablolar, MDX CTA ve FAQ bileşenleri
- **Arama:** `Ctrl+K` / `⌘K` ile istemci tarafı arama (harici servis yok)
- **SEO:** `generateMetadata`, `sitemap.xml`, `/blog/rss.xml`
- **Tek yapılandırma dosyası:** [`src/config/blog.config.ts`](src/config/blog.config.ts)

## Gereksinimler

- Node.js 20+
- Next.js 16 (App Router)
- Tailwind CSS 4

## Hızlı başlangıç (demo)

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000/blog](http://localhost:3000/blog) adresini açın. Kök `/` otomatik olarak `/blog` sayfasına yönlendirilir.

Üretim derlemesi:

```bash
npm run build
npm start
```

## Mevcut Next.js projenize entegrasyon

Şablonu **monorepo / ana uygulama** içinde `domain.com/blog` olarak kullanmak için aşağıdaki klasörleri kopyalayın.

| Bu repodan | Hedef (projenizde) |
|------------|-------------------|
| `src/app/blog/` | `src/app/blog/` |
| `src/components/blog/` | `src/components/blog/` |
| `src/lib/blog/` | `src/lib/blog/` |
| `src/config/blog.config.ts` | `src/config/blog.config.ts` |
| `src/content/blog/` | `src/content/blog/` |
| `public/blog/` | `public/blog/` |

### Bağımlılıklar

Projenize ekleyin:

```bash
npm install yaml next-mdx-remote reading-time remark-gfm rehype-slug github-slugger
```

### Fontlar ve global stiller

Ana [`src/app/layout.tsx`](src/app/layout.tsx) dosyanıza bu repodaki font importlarını ekleyin (`Inter`, `Plus Jakarta Sans`, `Newsreader`, `JetBrains Mono`) ve `className` içinde CSS değişkenlerini tanımlayın.

[`src/app/globals.css`](src/app/globals.css) içindeki `@theme` blog renkleri ve `.blog-prose` / `.blog-pill` sınıflarını kendi `globals.css` dosyanıza **birleştirin** (Tailwind v4 `@import "tailwindcss"` kullanıyorsanız doğrudan kopyalayabilirsiniz).

### Yapılandırma

[`src/config/blog.config.ts`](src/config/blog.config.ts) dosyasında güncellemeniz gerekenler:

- `siteName`, `siteUrl` (sitemap/OG için **gerçek domain**)
- Logo yolu, header CTA, footer linkleri
- Hero metinleri ve alt CTA bandı
- `postsPerPage`, `visibleTags`

### Ana site layout ile birlikte çalışma

- Blog, kendi [`src/app/blog/layout.tsx`](src/app/blog/layout.tsx) dosyasında header/footer kullanır; ana sitenin navbar’ı blog sayfalarında **tekrarlanmaz**.
- Ana sayfa layout’unuzda blog font değişkenleri tanımlı olmalıdır.
- İsterseniz blog header’daki CTA’yı ana uygulamanıza (`/`, `/app` vb.) yönlendirin.

### Rotalar

| URL | Açıklama |
|-----|----------|
| `/blog` | Liste |
| `/blog?tag=growth` | Etiket filtresi |
| `/blog?page=2` | Sayfalama |
| `/blog/[slug]` | Makale |
| `/blog/rss.xml` | RSS |
| `/sitemap.xml` | Site haritası (blog URL’leri dahil) |

## Yeni yazı ekleme

1. `src/content/blog/` altında `yazı-slug.mdx` oluşturun.
2. Frontmatter doldurun (zorunlu: `title`, `date`, `description`).
3. Geliştirme sunucusunu yeniden başlatmanız gerekmez; kayıt sırasında yeniden okunur.

### Frontmatter şablonu

```yaml
---
title: "Başlık"
description: "SEO ve kartlarda görünen özet."
date: "2026-12-01"
slug: istege-bagli-slug   # yoksa dosya adı kullanılır
tags:
  - konu bir
  - konu iki
category: "Playbook"
featured: false
cover: "/blog/covers/default.svg"
readingTime: 8            # opsiyonel; yoksa otomatik hesaplanır
relatedSlugs:
  - baska-yazi
author:
  name: "Ekip"
  avatar: "/blog/logo-icon.svg"
---
```

Kapak görsellerini `public/blog/covers/` altına koyun.

### MDX bileşenleri

| Bileşen | Kullanım |
|---------|----------|
| `<InlineCta />` | Makale içi CTA (props ile override edilebilir) |
| `<FaqItem question="...">` | Soru–cevap kutusu |

Başlıklar (`##`, `###`) otomatik olarak TOC ve `rehype-slug` ile anchor üretir.

## Özelleştirme

- **Görünüm:** Bileşenler `src/components/blog/` altında; çoğu stil Tailwind ile `blog.config` renklerine bağlıdır.
- **Liste başına yazı:** `blogConfig.index.postsPerPage`
- **Öne çıkan yazı:** `featured: true` (yalnızca etiket filtresi yokken ve sayfa 1’de gösterilir)
- **Okuma süresi:** `reading-time` paketi ile otomatik

## Deploy

Ana uygulamanızla birlikte Vercel, Netlify veya kendi Node sunucunuzda deploy edin. `siteUrl` değerini production domain ile eşleştirin; aksi halde OG ve sitemap URL’leri yanlış kalır.

## Proje yapısı (özet)

```
src/
  app/blog/           # Rotalar
  components/blog/    # UI
  lib/blog/           # MDX okuma, arama, TOC
  config/             # blog.config.ts
  content/blog/       # MDX yazılar
public/blog/          # Logo ve kapaklar
```

## Bilinçli sınırlar (v1)

- CMS veya admin paneli yok (dosya tabanlı)
- Çok dillilik (i18n) yok
- Arama yalnızca mevcut yazı listesi üzerinde (full-text index yok)

## Lisans

MIT (veya projenize uygun lisansı `package.json` içinde tanımlayın). Tasarım ilhamı için yukarıdaki attribution notuna bakın.

## Örnek içerik

- [`example-comparison`](src/content/blog/example-comparison.mdx) — öne çıkan yazı, tablo, FAQ
- [`getting-started`](src/content/blog/getting-started.mdx) — kurulum rehberi