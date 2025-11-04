import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ==================== ORGANISATION ====================
  const org = await prisma.organisation.upsert({
    where: { id: 'demo-org-1' },
    update: {},
    create: {
      id: 'demo-org-1',
      name: 'Demo Kampfsportschule',
      settingsJson: {
        locale: 'de',
        currency: 'EUR',
        timezone: 'Europe/Berlin',
      },
    },
  });

  console.log('✅ Organisation created:', org.name);

  // ==================== USER (Admin) ====================
  const hashedPassword = await bcrypt.hash('demo123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@demo.dojoos.local' },
    update: {},
    create: {
      email: 'admin@demo.dojoos.local',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin',
      orgId: org.id,
    },
  });

  console.log('✅ Admin user created:', adminUser.email);

  // ==================== LOCATIONS ====================
  const location1 = await prisma.location.upsert({
    where: { id: 'loc-1' },
    update: {},
    create: {
      id: 'loc-1',
      orgId: org.id,
      name: 'Hauptstandort Mitte',
      address: 'Musterstraße 123, 12345 Berlin',
      timezone: 'Europe/Berlin',
      steuerprofilJson: {
        ustSatz: 19,
        land: 'DE',
      },
    },
  });

  const location2 = await prisma.location.upsert({
    where: { id: 'loc-2' },
    update: {},
    create: {
      id: 'loc-2',
      orgId: org.id,
      name: 'Standort Nord',
      address: 'Beispielweg 456, 12345 Berlin',
      timezone: 'Europe/Berlin',
      steuerprofilJson: {
        ustSatz: 19,
        land: 'DE',
      },
    },
  });

  console.log('✅ Locations created:', location1.name, location2.name);

  // ==================== CATALOG: DISCIPLINES ====================
  const disziplin1 = await prisma.discipline.create({
    data: {
      orgId: org.id,
      name: 'Kickboxen',
      tags: ['standup', 'striking'],
    },
  });

  const disziplin2 = await prisma.discipline.create({
    data: {
      orgId: org.id,
      name: 'Brasilianisches Jiu-Jitsu',
      tags: ['grappling', 'ground'],
    },
  });

  const disziplin3 = await prisma.discipline.create({
    data: {
      orgId: org.id,
      name: 'Boxen',
      tags: ['standup', 'striking'],
    },
  });

  console.log('✅ Disciplines created');

  // ==================== CATALOG: LEVELS ====================
  const levelBeginner = await prisma.level.create({
    data: {
      orgId: org.id,
      name: 'Anfänger',
      minAge: null,
      maxAge: null,
      order: 1,
    },
  });

  const levelIntermediate = await prisma.level.create({
    data: {
      orgId: org.id,
      name: 'Fortgeschritten',
      minAge: null,
      maxAge: null,
      order: 2,
    },
  });

  const levelAdvanced = await prisma.level.create({
    data: {
      orgId: org.id,
      name: 'Fortgeschritten',
      minAge: null,
      maxAge: null,
      order: 3,
    },
  });

  const levelKids = await prisma.level.create({
    data: {
      orgId: org.id,
      name: 'Kinder',
      minAge: 6,
      maxAge: 12,
      order: 0,
    },
  });

  console.log('✅ Levels created');

  // ==================== CATALOG: CLASS TYPES ====================
  const classTypeAbo = await prisma.classType.create({
    data: {
      orgId: org.id,
      name: 'Abo-Kurs',
      konsumTyp: 'abo_only',
    },
  });

  const classTypeCredit = await prisma.classType.create({
    data: {
      orgId: org.id,
      name: 'Credit-Kurs',
      konsumTyp: 'credit',
    },
  });

  const classTypeDropin = await prisma.classType.create({
    data: {
      orgId: org.id,
      name: 'Drop-In',
      konsumTyp: 'dropin',
    },
  });

  console.log('✅ Class types created');

  // ==================== CLASSES (with RRULE) ====================
  
  // Klasse 1: Kickboxen Montag & Mittwoch 18:00-19:30
  const class1 = await prisma.class.create({
    data: {
      orgId: org.id,
      standortId: location1.id,
      disziplinId: disziplin1.id,
      levelId: levelBeginner.id,
      kursartId: classTypeAbo.id,
      rrule: 'DTSTART:20240101T180000\nRRULE:FREQ=WEEKLY;BYDAY=MO,WE;BYHOUR=18;BYMINUTE=0;INTERVAL=1',
      kapazitaet: 20,
      creditKosten: null,
      sichtbarkeit: 'public',
      altersrange: {
        min: 13,
        max: null,
      },
    },
  });

  // Klasse 2: BJJ Dienstag & Donnerstag 19:00-20:30
  const class2 = await prisma.class.create({
    data: {
      orgId: org.id,
      standortId: location1.id,
      disziplinId: disziplin2.id,
      levelId: levelIntermediate.id,
      kursartId: classTypeCredit.id,
      rrule: 'DTSTART:20240102T190000\nRRULE:FREQ=WEEKLY;BYDAY=TU,TH;BYHOUR=19;BYMINUTE=0;INTERVAL=1',
      kapazitaet: 15,
      creditKosten: 1,
      sichtbarkeit: 'public',
      altersrange: {
        min: 16,
        max: null,
      },
    },
  });

  // Klasse 3: Boxen Samstag 10:00-11:00 (Kinder)
  const class3 = await prisma.class.create({
    data: {
      orgId: org.id,
      standortId: location2.id,
      disziplinId: disziplin3.id,
      levelId: levelKids.id,
      kursartId: classTypeDropin.id,
      rrule: 'DTSTART:20240106T100000\nRRULE:FREQ=WEEKLY;BYDAY=SA;BYHOUR=10;BYMINUTE=0;INTERVAL=1',
      kapazitaet: 12,
      creditKosten: null,
      sichtbarkeit: 'public',
      altersrange: {
        min: 6,
        max: 12,
      },
    },
  });

  console.log('✅ Classes created with RRULE patterns');

  // ==================== DEMO MEMBER ====================
  const demoMember = await prisma.member.create({
    data: {
      orgId: org.id,
      email: 'member@demo.local',
      firstName: 'Max',
      lastName: 'Mustermann',
      dateOfBirth: new Date('1990-01-01'),
      status: 'active',
    },
  });

  console.log('✅ Demo member created:', demoMember.email);

  console.log('\n🎉 Seeding completed successfully!');
  console.log('\n📝 Login credentials:');
  console.log('   Email: admin@demo.dojoos.local');
  console.log('   Password: demo123\n');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

