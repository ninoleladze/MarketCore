import { Injectable, inject, DOCUMENT } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_NAME = 'MarketCore';
export const DEFAULT_DESCRIPTION =
  'MarketCore — online marketplace with curated products from trusted sellers, secure checkout and real-time order tracking.';

export interface SeoData {
  /** Page title without the site name, e.g. "Products". Empty → site name only. */
  title?: string;
  /** 120–160 characters, unique per page. */
  description?: string;
  /** true for private / thin pages (cart, checkout, auth, admin). */
  noindex?: boolean;
  /** Absolute or root-relative image URL for social previews. */
  image?: string;
  /** Open Graph type: "website" (default) or "product". */
  type?: 'website' | 'product';
}

/**
 * Central place for on-page SEO tags:
 * <title>, meta description, robots, canonical, Open Graph / Twitter and JSON-LD.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(data: SeoData): void {
    const fullTitle = data.title ? `${data.title} | ${SITE_NAME}` : `${SITE_NAME} — Online Marketplace`;
    const description = this.trim(data.description || DEFAULT_DESCRIPTION, 160);
    const url = this.canonicalUrl();

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: data.noindex ? 'noindex, nofollow' : 'index, follow' });

    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:type', content: data.type ?? 'website' });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:card', content: data.image ? 'summary_large_image' : 'summary' });

    if (data.image) {
      this.meta.updateTag({ property: 'og:image', content: this.absolute(data.image) });
    } else {
      this.meta.removeTag("property='og:image'");
    }

    this.setCanonical(url);
    this.setJsonLd(null);
  }

  /** Adds (or clears, with null) a structured-data block for rich results. */
  setJsonLd(data: object | null): void {
    const id = 'seo-json-ld';
    this.doc.getElementById(id)?.remove();
    if (!data) return;

    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }

  /** Canonical = current path without query string or hash, so filtered/sorted URLs don't compete. */
  private canonicalUrl(): string {
    const loc = this.doc.location;
    return `${loc.origin}${loc.pathname}`;
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }

  private absolute(url: string): string {
    return /^https?:\/\//.test(url) ? url : `${this.doc.location.origin}/${url.replace(/^\//, '')}`;
  }

  private trim(text: string, max: number): string {
    const clean = text.replace(/\s+/g, ' ').trim();
    return clean.length <= max ? clean : clean.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
  }
}
