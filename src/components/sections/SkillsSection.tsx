import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Translations } from '../../types';
import { skillsCategory } from '../../data/skills';

type SkillsSectionProps = {
  t: Translations;
};

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <SectionContainer>
      <SectionHeading orderNum={3} title="MY SKILLS" />

      <div className="grid grid-cols-4 grid-rows-2 gap-8">
        {skillsCategory.map((category) => {
          return (
            <Card
              key={category.id}
              className={category.wide ? 'col-span-3' : 'col-span-1'}
            >
              <h3 className="mb-2.5 font-heading text-[30px] font-semibold">
                {t.skills.categories[category.id]}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    title={skill.title}
                    imgSource={skill.logo}
                    badgeStyles={skill.className}
                  />
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </SectionContainer>
  );
}
