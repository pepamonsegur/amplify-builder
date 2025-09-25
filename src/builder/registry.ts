import { Builder } from '@builder.io/react';
import '../builder.config';

const g = globalThis as any;
if (!g.__AUTO_BUILDER_COMPONENTS__) {
  const modules = import.meta.glob('../components/**/[A-Z]*.{tsx,jsx}');

  const exclude = new Set([
    '../components/BuilderComponent.tsx',
    '../components/BuilderPage.tsx',
    '../components/CookieConsentContext.tsx',
    '../components/CookieConsentProvider.tsx',
    '../components/CookieConsentTypes.ts',
    '../components/useCookieConsent.ts',
    '../components/useIsMobile.ts'
  ]);

  const toTitle = (s: string) => s.replace(/\.(tsx|jsx)$/i, '');

  const registrations = Object.entries(modules)
    .filter(([path]) => !exclude.has(path))
    .map(async ([path, loader]) => {
      try {
        const mod: any = await loader();
        const component = mod?.default;
        if (!component) return;
        const fileName = path.split('/').pop() || 'Component';
        const name = toTitle(fileName);
        Builder.registerComponent(component, { name });
      } catch (err) {
        // swallow registration errors to avoid breaking the editor
        console.warn('Builder registration failed for', path, err);
      }
    });

  Promise.all(registrations).catch(() => {});
  g.__AUTO_BUILDER_COMPONENTS__ = true;
}
