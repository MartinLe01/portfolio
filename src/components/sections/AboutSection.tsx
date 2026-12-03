import type { Translations } from '../../types';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';

type AboutSectionProps = {
  t: Translations;
};

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <SectionContainer>
      <SectionHeading orderNum={1} title={t.about.heading} />
      <div className="grid grid-cols-5 grid-rows-1 gap-8">
        <Card className="col-span-3">
          <div>
            <div className="flex flex-col gap-4">
              {t.about.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div></div>
          </div>
          <div></div>
        </Card>
        <Card className="col-span-2">Picture</Card>
      </div>
    </SectionContainer>
  );
}
