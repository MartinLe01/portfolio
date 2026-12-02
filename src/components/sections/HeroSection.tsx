import { SectionContainer } from '../layout/SectionContainer';
import { ButtonLink } from '../ui/ButtonLink';

export function HeroSection() {
  return (
    <SectionContainer className="gap-8 justify-center">
      <h1 className="font-heading text-5xl flex flex-col gap-4 font-semibold">
        <span>Hi, I'm</span>
        <span className="font-display text-8xl border-3 border-ink shadow-neo-lg bg-blueberry text-cream-tinted px-4 w-fit">
          MARTIN LE
        </span>
        <span>FRONTEND DEV</span>
      </h1>

      <div className="flex gap-4">
        <ButtonLink variant="primary">View projects</ButtonLink>
        <ButtonLink variant="secondary">Contact me</ButtonLink>
      </div>
    </SectionContainer>
  );
}
