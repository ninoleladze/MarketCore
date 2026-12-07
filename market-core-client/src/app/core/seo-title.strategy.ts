import { Injectable, inject } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SeoService } from './services/seo.service';

/**
 * Runs after every navigation and applies the route's `title` + `data.seo`
 * (description, noindex) through SeoService, so every page gets its own tags.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const seo = route.data?.['seo'] ?? {};
    this.seo.update({
      title: this.buildTitle(snapshot),
      description: seo.description,
      noindex: seo.noindex
    });
  }
}
