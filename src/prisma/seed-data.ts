import { positive } from 'zod';
import {
  Basic,
  Contact,
  ContactType,
  Education,
  EducationForm,
  EducationRank,
  Employer,
  Experience,
  PlaceOfEducation,
  Skill,
  SkillType,
  Work,
} from '../generated/prisma/client.js';

export const seedBasic: Omit<Basic, 'id' | 'createdAt' | 'updatedAt'> = {
  firstName: 'Егор',
  lastName: 'Гапеев',
  birthDate: new Date('2005-09-27'),
  githubUrl: 'https://github.com/GapeevE',
};

export const seedEmployers: Omit<Employer, 'id'>[] = [
  {
    name: 'Яндекс Крауд',
    url: 'https://crowd.yandex.ru/',
    description: 'Яндекс Крауд — это десятки удалённых команд разного профиля.',
  },
  {
    name: 'Task Force',
    url: 'https://taskforce.now',
    description:
      'Инженерная команда полного цикла. От сайтов и мобильных приложений до сложных highload-систем.',
  },
];

export const seedSkills: Omit<Skill, 'id' | 'createdAt' | 'updatedAt'>[] = [
  { name: 'TypeScript', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'JavaScript', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'PHP', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'Python', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'SQL', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'Kotlin', type: SkillType.PROGRAMMING_LANGUAGE },
  { name: 'React', type: SkillType.FRAMEWORK },
  { name: 'Next.js', type: SkillType.FRAMEWORK },
  { name: 'Vite', type: SkillType.TOOL },
  { name: 'Tailwind CSS', type: SkillType.FRAMEWORK },
  { name: 'Angular', type: SkillType.FRAMEWORK },
  { name: 'Node.js', type: SkillType.FRAMEWORK },
  { name: 'NestJS', type: SkillType.FRAMEWORK },
  { name: 'Bun', type: SkillType.TOOL },
  { name: 'TypeORM', type: SkillType.LIBRARY },
  { name: 'Prisma', type: SkillType.LIBRARY },
  { name: 'React Native', type: SkillType.FRAMEWORK },
  { name: 'PostgreSQL', type: SkillType.DATABASE },
  { name: 'MongoDB', type: SkillType.DATABASE },
  { name: 'PostGIS', type: SkillType.DATABASE },
  { name: 'Redis', type: SkillType.DATABASE },
  { name: 'Docker', type: SkillType.DEVOPS },
  { name: 'Git', type: SkillType.TOOL },
  { name: 'X-code', type: SkillType.TESTING },
  { name: 'Postman', type: SkillType.TESTING },
  { name: 'Деплой и развертывание', type: SkillType.DEVOPS },
  {
    name: 'Обсуждение бизнес-требований с заказчиком',
    type: SkillType.PROJECT_MANAGEMENT,
  },
  {
    name: 'Написание технической документации',
    type: SkillType.MARKUP_LANGUAGE,
  },
  { name: 'Формирование спринта', type: SkillType.PROJECT_MANAGEMENT },
  {
    name: 'Формирование и анализ отчётов (логи, firebase, google play и тд)',
    type: SkillType.BUSINESS_ANALYSIS,
  },
  { name: 'Работа в Agile-команде', type: SkillType.SOFT_SKILL },
  { name: 'RabbitMQ', type: SkillType.OTHER },
  { name: 'Minio S3 Storage', type: SkillType.OTHER },
];

export const seedPlacesOfEducation: Omit<PlaceOfEducation, 'id'>[] = [
  {
    name: 'ФГБОУ ВО "Алтайский Государственный Университет", Колледж',
    description: null,
    url: null,
  },
  {
    name: 'ФГБОУ ВО "Алтайский Государственный Университет"',
    description: null,
    url: null,
  },
];

export const seedEducation: Omit<
  Education,
  'id' | 'placeOfEducationId' | 'basicId' | 'createdAt' | 'updatedAt'
>[] = [
  {
    specialty: '09.02.07 Информационные системы и программирование',
    form: EducationForm.FULL_TIME,
    startYear: 2020,
    endYear: 2025,
    rank: EducationRank.SSE,
  },
  {
    specialty: '09.03.04 Программная инженерия',
    form: EducationForm.FULL_TIME,
    startYear: 2025,
    endYear: 2030,
    rank: EducationRank.BACHELOR,
  },
];

export const seedWork: Omit<
  Work,
  'id' | 'createdAt' | 'updatedAt' | 'basicId' | 'employerId'
>[] = [
  {
    position: 'Специалист по разметке',
    startDate: new Date('2022-12-21'),
    endDate: new Date('2023-06-06'),
  },
  {
    position: 'TypeScript Fullstack Developer',
    startDate: new Date('2025-06-18'),
    endDate: null,
  },
];

export const seedExperience: Omit<
  Experience,
  'id' | 'createdAt' | 'updatedAt' | 'workId'
>[] = [
  {
    productName: 'Яндекс Нейро',
    description:
      'Сервис для поиска информации в интернете, который объединяет возможности поисковой системы и нейросети.',
  },
  {
    productName: 'quantoo',
    description:
      'Операционная система для умного вендинга и self-service: телеметрия, транзакции и аналитика в едином слое управления. Мониторинг 24/7, централизованное управление устройствами, предиктивная аналитика и AI-инсайты.',
  },
  {
    productName: 'facespot.ai',
    description:
      'B2B-платформа для лицензирования цифровых аватаров: создание AI-аватаров как LoRA-моделей, KYC/KYB, выпуск и подписание документов через УНЭП, эскроу-сервис Точка Банк.',
  },
  {
    productName: 'rentacc.agency',
    description:
      'Платформа для управления и автоматизации рекламы: единая панель для агентских кабинетов (Google, BIGO, Moloco, Kwai), автоправила, real-time статистика и мгновенные пополнения.',
  },
  {
    productName: 'l******t',
    description:
      'Интернет-магазин, один из крупнейших книжных ритейлеров России.',
  },
];

export const seedContacts: Omit<
  Contact,
  'id' | 'basicId' | 'created_at' | 'updated_at'
>[] = [
  {
    type: ContactType.EMAIL,
    value: 'gapeev.105s9@gmail.com',
  },
  {
    type: ContactType.PHONE,
    value: '89833874647',
  },
  { type: ContactType.TELEGRAM, value: '@egor_gapeev' },
];
