import type { Translations } from '../../types';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../ui/SectionHeading';

type AboutSectionProps = {
  t: Translations;
};

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <SectionContainer>
      <SectionHeading orderNum={1} title={t.about.heading} />
    </SectionContainer>
  );
}
