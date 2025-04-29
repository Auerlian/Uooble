import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute, PRIMARY_OUTLET, UrlSegment, Params } from '@angular/router';
import { filter } from 'rxjs/operators';

interface Breadcrumb {
  label: string;
  url: string;
  queryParams?: Params;
}

@Component({
  selector: 'jhi-app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [];
  currentUrl = '';
  private readonly homeCrumb: Breadcrumb = {
    label: 'Home',
    url: '/',
    queryParams: {},
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.breadcrumbs = [this.homeCrumb];

    this.currentUrl = this.router.url;
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.urlAfterRedirects;
      }
    });

    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: NavigationEnd) => {
      const tree = this.router.parseUrl(e.urlAfterRedirects);
      const primaryGroup = tree.root.children[PRIMARY_OUTLET] ?? tree.root;
      const segments: UrlSegment[] = primaryGroup.segments;

      // rebuild a clean path
      const path = '/' + segments.map(s => s.path).join('/');
      const queryParams: Params = tree.queryParams;

      // reset if we’re on “/”
      if (path === this.homeCrumb.url) {
        this.breadcrumbs = [this.homeCrumb];
        return;
      }

      // figure out the label for this leaf route
      const leaf = this.getDeepest(this.route);
      let tpl = leaf.snapshot.data['breadcrumb'] as string;
      if (!tpl) {
        tpl = this.humanize(leaf.snapshot.url);
      }
      const label = this.interpolate(tpl, leaf.snapshot.data);

      // append or truncate
      const idx = this.breadcrumbs.findIndex(b => b.url === path);
      if (idx === -1) {
        this.breadcrumbs.push({ label, url: path, queryParams });
      } else {
        this.breadcrumbs = this.breadcrumbs.slice(0, idx + 1);
      }
    });
  }

  /** ← now walks *up* your breadcrumb array instead of history.back() */
  onBack(): void {
    if (this.breadcrumbs.length > 1) {
      const parent = this.breadcrumbs[this.breadcrumbs.length - 2];
      this.router.navigate([parent.url], {
        queryParams: parent.queryParams,
      });
    } else {
      // you’re already at Home
      this.router.navigate([this.homeCrumb.url]);
    }
  }

  isActivePage(paths: string | string[]): boolean {
    if (typeof paths === 'string') {
      return paths === '/' ? this.currentUrl === '/' : this.currentUrl.includes(paths);
    } else {
      return paths.some(path => (path === '/' ? this.currentUrl === '/' : this.currentUrl.includes(path)));
    }
  }

  private getDeepest(route: ActivatedRoute): ActivatedRoute {
    return route.firstChild ? this.getDeepest(route.firstChild) : route;
  }

  private humanize(segments: UrlSegment[]): string {
    const raw = segments.map(s => s.path).join(' ');
    return raw.replace(/-/g, ' ').replace(/\b\w/g, m => m.toUpperCase());
  }

  private interpolate(template: string, data: unknown): string {
    return template.replace(/\{\{\s*([^}]+)\s*\}\}/g, (_m, keyPath: string) => {
      const val = keyPath
        .split('.')
        .reduce<unknown>(
          (curr, key) =>
            curr && typeof curr === 'object' && key in (curr as Record<string, unknown>)
              ? (curr as Record<string, unknown>)[key]
              : undefined,
          data,
        );
      return typeof val === 'string' || typeof val === 'number' ? String(val) : '';
    });
  }
}
