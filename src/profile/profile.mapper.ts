import {
  Basic,
  Education,
  Work,
  Experience,
  Contact,
  Skill,
  ExperienceSkill,
  Employer,
  PlaceOfEducation,
} from '../src/generated/prisma/client.js';

type ProfileWithRelations = Basic & {
  education: (Education & { placeOfEducation: PlaceOfEducation })[];
  works: (Work & {
    employer: Employer;
    experiences: (Experience & {
      skills: (ExperienceSkill & { skill: Skill })[];
    })[];
  })[];
  contacts: Contact[];
};

export const placeOfEducationMapper = (place: PlaceOfEducation) => ({
  id: place.id,
  name: place.name,
  description: place.description ?? undefined,
  url: place.url ?? undefined,
});

export const educationMapper = (
  education: (Education & { placeOfEducation: PlaceOfEducation })[],
) => {
  return education.map((edu) => ({
    id: edu.id,
    specialty: edu.specialty,
    form: edu.form,
    placeOfEducation: placeOfEducationMapper(edu.placeOfEducation),
    startYear: edu.startYear,
    endYear: edu.endYear,
    rank: edu.rank,
    createdAt: edu.createdAt,
    updatedAt: edu.updatedAt,
  }));
};

export const skillMapper = (skill: Skill) => ({
  id: skill.id,
  name: skill.name,
  type: skill.type,
});

export const experienceSkillsMapper = (
  skills: (ExperienceSkill & { skill: Skill })[],
) => {
  return skills.map((es) => ({
    level: es.level,
    skill: skillMapper(es.skill),
  }));
};

export const employerMapper = (emp: Employer) => ({
  id: emp.id,
  name: emp.name,
  description: emp.description ?? undefined,
  url: emp.url ?? undefined,
});

export const experiencesMapper = (
  exps: (Experience & { skills: (ExperienceSkill & { skill: Skill })[] })[],
) => {
  return exps.map((exp) => ({
    id: exp.id,
    productName: exp.productName,
    description: exp.description ?? undefined,
    createdAt: exp.createdAt,
    updatedAt: exp.updatedAt,
    skills: experienceSkillsMapper(exp.skills),
  }));
};

export const worksMapper = (
  works: (Work & {
    employer: Employer;
    experiences: (Experience & {
      skills: (ExperienceSkill & { skill: Skill })[];
    })[];
  })[],
) => {
  return works.map((w) => ({
    id: w.id,
    position: w.position,
    startDate: w.startDate,
    endDate: w.endDate ?? undefined,
    createdAt: w.createdAt,
    updatedAt: w.updatedAt,
    employer: employerMapper(w.employer),
    experiences: experiencesMapper(w.experiences),
  }));
};

export const contactsMapper = (contacts: Contact[]) => {
  return contacts.map((contact) => ({
    id: contact.id,
    type: contact.type,
    value: contact.value,
    createdAt: contact.created_at,
    updatedAt: contact.updated_at,
  }));
};

export const profileMapper = (profile: ProfileWithRelations) => ({
  id: profile.id,
  firstName: profile.firstName,
  lastName: profile.lastName,
  githubUrl: profile.githubUrl ?? undefined,
  birthDate: profile.birthDate,
  createdAt: profile.createdAt,
  updatedAt: profile.updatedAt,
  education: educationMapper(profile.education),
  works: worksMapper(profile.works),
  contacts: contactsMapper(profile.contacts),
});

export const profilesMapper = (
  profiles: Omit<Basic, 'education' | 'works' | 'contacts'>[],
) => {
  return profiles.map((p) => ({
    id: p.id,
    firstName: p.firstName,
    lastName: p.lastName,
    createdAt: p.createdAt,
  }));
};
