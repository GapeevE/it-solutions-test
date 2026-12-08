import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, SkillLevel } from '../generated/prisma/client.js';
import {
  seedBasic,
  seedContacts,
  seedEducation,
  seedEmployers,
  seedExperience,
  seedPlacesOfEducation,
  seedSkills,
  seedWork,
} from './seed-data.js';
import { Logger } from '@nestjs/common';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
const logger = new Logger('SEED');

async function main() {
  logger.log('Seed script is starting');

  logger.log('# 1 step - delete old data');
  await prisma.$transaction([
    prisma.basic.deleteMany(),
    prisma.contact.deleteMany(),
    prisma.education.deleteMany(),
    prisma.employer.deleteMany(),
    prisma.experience.deleteMany(),
    prisma.skill.deleteMany(),
    prisma.experienceSkill.deleteMany(),
  ]);

  logger.log('# 2 step - create basic for profile');
  const basic = await prisma.basic.create({ data: seedBasic });

  logger.log('# 3 step - create employers for profile');
  const employers = await Promise.all(
    seedEmployers.map((emp) => prisma.employer.create({ data: emp })),
  );

  logger.log('# 4 step - create skills for profile');
  const skills = await Promise.all(
    seedSkills.map((s) => prisma.skill.create({ data: s })),
  );

  logger.log('# 5 step - create skills for profile');
  const places = await Promise.all(
    seedPlacesOfEducation.map((p) =>
      prisma.placeOfEducation.create({ data: p }),
    ),
  );

  logger.log('# 6 step - create education for profile');
  await prisma.$transaction([
    prisma.education.create({
      data: {
        ...seedEducation[0],
        placeOfEducationId: places[0].id,
        basicId: basic.id,
      },
    }),
    prisma.education.create({
      data: {
        ...seedEducation[1],
        placeOfEducationId: places[1].id,
        basicId: basic.id,
      },
    }),
  ]);

  logger.log('# 7 step - create contacts for profile');
  await prisma.$transaction(
    seedContacts.map((c) =>
      prisma.contact.create({
        data: { ...c, basicId: basic.id },
      }),
    ),
  );

  logger.log('# 8 step - create works for profile');
  const works = await prisma.$transaction([
    prisma.work.create({
      data: { ...seedWork[0], employerId: employers[0].id, basicId: basic.id },
    }),
    prisma.work.create({
      data: { ...seedWork[1], employerId: employers[1].id, basicId: basic.id },
    }),
  ]);

  logger.log('# 9 step - create experiences for profile');
  const experiences = await prisma.$transaction(
    seedExperience.map((exp, index) =>
      prisma.experience.create({
        data: { ...exp, workId: index != 0 ? works[1].id : works[0].id },
      }),
    ),
  );
  const experienceSkills = await prisma.experienceSkill.createMany({
    data: [
      {
        skillId: skills[3].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[0].id,
      },
      {
        skillId: skills[28].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[0].id,
      },
      {
        skillId: skills[20].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[0].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[11].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[12].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[22].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[17].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[4].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[21].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[31].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[32].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[14].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[10].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[30].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[27].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[1].id,
      },
      {
        skillId: skills[20].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[0].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[11].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[12].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[22].id,
        level: SkillLevel.EXPERT,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[17].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[4].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[21].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[32].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[30].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[9].id,
        level: SkillLevel.EXPERT,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[6].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[8].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[2].id,
      },
      {
        skillId: skills[20].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[0].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[22].id,
        level: SkillLevel.EXPERT,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[21].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[32].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[30].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[27].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[9].id,
        level: SkillLevel.EXPERT,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[23].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[18].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[13].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[24].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[25].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[26].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[28].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[29].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[6].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[8].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[7].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[3].id,
      },
      {
        skillId: skills[2].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[5].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[22].id,
        level: SkillLevel.EXPERT,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[4].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[31].id,
        level: SkillLevel.BEGINNER,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[32].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[30].id,
        level: SkillLevel.ADVANCED,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[27].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[28].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[29].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[4].id,
      },
      {
        skillId: skills[25].id,
        level: SkillLevel.INTERMEDIATE,
        experienceId: experiences[4].id,
      },
    ],
  });
}

main()
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
