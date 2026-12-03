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
            <Card key={category.id}>
              <h3>{t.skills.categories[category.id]}</h3>

              {category.skills.map((skill) => (
                <Badge
                  title={skill.title}
                  imgSource={skill.logo}
                  badgeStyles={skill.className}
                />
              ))}
            </Card>
          );
        })}
      </div>
    </SectionContainer>
  );
}
