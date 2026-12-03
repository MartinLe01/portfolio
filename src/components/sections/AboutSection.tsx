import type { Translations } from '../../types';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';
import { ButtonLink } from '../ui/ButtonLink';
import GitHubLogo from '../../assets/GitHub_logo_inverted.svg';

type AboutSectionProps = {
  t: Translations;
};

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <SectionContainer>
      <SectionHeading orderNum={1} title={t.about.heading} />

      <div className="grid grid-cols-5 grid-rows-1 gap-8">
        <Card className="col-span-3 flex flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {t.about.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex gap-2.5 flex-wrap">
              <Tag type="green">{t.about.tags.openToWork}</Tag>
              <Tag type="coral">{t.about.tags.prague}</Tag>
              <Tag type="coral">{t.about.tags.remote}</Tag>
              <Tag type="default">{t.about.tags.bachelor}</Tag>
              <Tag type="default">{t.about.tags.czech}</Tag>
              <Tag type="default">{t.about.tags.english}</Tag>
            </div>
          </div>

          <div className="flex gap-4">
            <ButtonLink variant="primary">Download CV</ButtonLink>
            <ButtonLink variant="icon" className="h-13.5">
              <img src={GitHubLogo} alt={t.about.githubLabel} />
            </ButtonLink>
          </div>
        </Card>
        <Card className="col-span-2">
          <div className="aspect-3/4 w-full border-3 border-ink bg-cream flex items-center justify-center">
            <span className="font-heading text-6xl font-bold">ML</span>
          </div>
        </Card>
      </div>
    </SectionContainer>
  );
}
