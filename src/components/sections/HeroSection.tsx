import type { Translations } from '../../types';
import { SectionContainer } from '../layout/SectionContainer';
import { ButtonLink } from '../ui/ButtonLink';

type HeroSectionProps = {
  t: Translations;
};

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <SectionContainer className="gap-8 justify-center" height="h-screen">
      <h1 className="font-heading text-5xl flex flex-col gap-4 font-semibold">
        <span>{t.home.greeting}</span>
        <span className="font-display text-8xl border-3 border-ink shadow-neo-lg bg-blueberry text-cream-tinted px-4 w-fit">
          MARTIN LE
        </span>
        <span>FRONTEND DEV</span>
      </h1>

      <div className="flex gap-4">
        <ButtonLink variant="primary">{t.home.viewProjects}</ButtonLink>
        <ButtonLink variant="secondary">{t.home.contactMe}</ButtonLink>
      </div>
    </SectionContainer>
  );
}
