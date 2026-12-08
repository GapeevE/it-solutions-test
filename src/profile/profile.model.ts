import { Field, ObjectType, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { EducationForm, EducationRank, SkillLevel, SkillType, ContactType } from '../src/generated/prisma/client.js';

registerEnumType(EducationForm, { name: 'EducationForm' });
registerEnumType(EducationRank, { name: 'EducationRank' });
registerEnumType(SkillLevel, { name: 'SkillLevel' });
registerEnumType(SkillType, { name: 'SkillType' });
registerEnumType(ContactType, { name: 'ContactType' });

@ObjectType()
export class Skill {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field(() => SkillType)
    type: SkillType;
}

@ObjectType()
export class ExperienceSkill {
    @Field(() => SkillLevel)
    level: SkillLevel;

    @Field(() => Skill)
    skill: Skill;
}

@ObjectType()
export class Experience {
    @Field(() => ID)
    id: string;

    @Field()
    productName: string;

    @Field({ nullable: true })
    description?: string;

    @Field(() => [ExperienceSkill])
    skills: ExperienceSkill[];

    @Field(() => GraphQLISODateTime)
    createdAt: Date;

    @Field(() => GraphQLISODateTime)
    updatedAt: Date;
}

@ObjectType()
export class Employer {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    url?: string;
}

@ObjectType()
export class Work {
    @Field(() => ID)
    id: string;

    @Field()
    position: string;

    @Field(() => Employer)
    employer: Employer;

    @Field(() => GraphQLISODateTime)
    startDate: Date;

    @Field(() => GraphQLISODateTime, { nullable: true })
    endDate?: Date;

    @Field(() => [Experience])
    experiences: Experience[];

    @Field(() => GraphQLISODateTime)
    createdAt: Date;

    @Field(() => GraphQLISODateTime)
    updatedAt: Date;
}

@ObjectType()
export class PlaceOfEducation {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    url?: string;
}

@ObjectType()
export class Education {
    @Field(() => ID)
    id: string;

    @Field()
    specialty: string;

    @Field(() => PlaceOfEducation)
    placeOfEducation: PlaceOfEducation;

    @Field(() => EducationForm)
    form: EducationForm;

    @Field()
    startYear: number;

    @Field()
    endYear: number;

    @Field(() => EducationRank)
    rank: EducationRank;

    @Field(() => GraphQLISODateTime)
    createdAt: Date;

    @Field(() => GraphQLISODateTime)
    updatedAt: Date;
}

@ObjectType()
export class Contact {
    @Field(() => ID)
    id: string;

    @Field(() => ContactType)
    type: ContactType;

    @Field()
    value: string;

    @Field(() => GraphQLISODateTime, { name: 'created_at' })
    createdAt: Date;

    @Field(() => GraphQLISODateTime, { name: 'updated_at' })
    updatedAt: Date;
}

@ObjectType()
export class Profile {
    @Field(() => ID)
    id: string;

    @Field()
    firstName: string;

    @Field()
    lastName: string;

    @Field({ nullable: true })
    githubUrl?: string;

    @Field(() => GraphQLISODateTime)
    birthDate: Date;

    @Field(() => [Education], { nullable: true })
    education: Education[];

    @Field(() => [Work], { nullable: true })
    works: Work[];

    @Field(() => [Contact], { nullable: true })
    contacts: Contact[];

    @Field(() => GraphQLISODateTime)
    createdAt: Date;

    @Field(() => GraphQLISODateTime)
    updatedAt: Date;
}