import { PageHeader } from './components/PageHeader/PageHeader';
import { Hero } from './components/Hero/Hero';
import { CredibilityStrip } from './components/CredibilityStrip/CredibilityStrip';
import { CoverageCatalog } from './components/CoverageCatalog/CoverageCatalog';
import { ModelLimits } from './components/ModelLimits/ModelLimits';
import { PageFooter } from './components/PageFooter/PageFooter';
import { useSmoothAnchorScroll } from './hooks/useSmoothAnchorScroll';

export function App() {
  // Header is sticky at 56px; landing 16px below that gives the section
  // heading room to breathe instead of kissing the header underline.
  useSmoothAnchorScroll({ offset: 72 });

  return (
    <>
      <PageHeader />
      <main id="main">
        <Hero />
        <CredibilityStrip />
        <CoverageCatalog />
        <ModelLimits />
      </main>
      <PageFooter />
    </>
  );
}
