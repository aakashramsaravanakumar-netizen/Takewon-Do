import { prisma } from "./prisma";
import { hashPassword } from "./auth";

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      const existingUsers = await prisma.user.count();
      const existingComps = await prisma.competition.count();
      const existingInqs = await prisma.trainingInquiry.count();
      if (existingUsers >= 4 && existingComps >= 6 && existingInqs >= 2) {
        return;
      }

      const adminHash = await hashPassword("NtfAdmin@2026");
      const memberHash = await hashPassword("Member@2026");

      await prisma.user.upsert({
        where: { email: "admin@ntforq.in" },
        update: {},
        create: {
          memberId: "NTF-ADMIN-001",
          fullName: "Millat Anwar (Federation Admin)",
          email: "admin@ntforq.in",
          passwordHash: adminHash,
          role: "admin",
          dobOrAge: "48",
          gender: "Male",
          phone: "+91 80 50 36 8672",
          address:
            "#85, Al-Noor Arcade, First Floor, Madurai Road, Begampur, Dindigul - 624002",
          beltRank: "4th Dan+ Master",
          trainingType: "Regular Class",
          disciplines: JSON.stringify([
            "Martial Arts",
            "Self Defense",
            "Stick Fighting",
          ]),
          status: "Active",
        },
      });

      const arjun = await prisma.user.upsert({
        where: { email: "arjun.k@example.com" },
        update: {},
        create: {
          memberId: "NTF-2026-0101",
          fullName: "Arjun Karthik",
          email: "arjun.k@example.com",
          passwordHash: memberHash,
          role: "member",
          dobOrAge: "2004-06-15",
          gender: "Male",
          phone: "+91 98 45 12 3344",
          address: "Indiranagar 2nd Stage, Bangalore, Karnataka",
          beltRank: "Blue Belt",
          trainingType: "Regular Class",
          disciplines: JSON.stringify([
            "Martial Arts",
            "Stick Fighting",
            "Self Defense",
          ]),
          status: "Active",
        },
      });

      const priya = await prisma.user.upsert({
        where: { email: "priya.nair@example.com" },
        update: {},
        create: {
          memberId: "NTF-2026-0102",
          fullName: "Priya Nair",
          email: "priya.nair@example.com",
          passwordHash: memberHash,
          role: "member",
          dobOrAge: "2007-11-03",
          gender: "Female",
          phone: "+91 97 31 88 9900",
          address: "Prestige Shantiniketan, Whitefield, Bangalore",
          beltRank: "Red Stripe",
          trainingType: "Apartment",
          disciplines: JSON.stringify([
            "Martial Arts",
            "Self Defense",
            "Yoga",
          ]),
          status: "Active",
        },
      });

      await prisma.user.upsert({
        where: { email: "rohan.d@example.com" },
        update: {},
        create: {
          memberId: "NTF-2026-0103",
          fullName: "Rohan Deshmukh",
          email: "rohan.d@example.com",
          passwordHash: memberHash,
          role: "member",
          dobOrAge: "2011-02-21",
          gender: "Male",
          phone: "+91 99 00 44 5566",
          address: "Begampur Main Road, Dindigul, Tamil Nadu",
          beltRank: "Green Belt",
          trainingType: "School",
          disciplines: JSON.stringify([
            "Martial Arts",
            "Nunchaku Techniques",
            "Sword Fighting",
          ]),
          status: "Active",
        },
      });

      // Seed competitions idempotently
      const defaultCompetitions = [
        {
          title: "Bangalore District ITF Open Championship 2027",
          level: "District Level",
          date: "2027-01-24",
          location: "Koramangala Indoor Stadium, Bangalore",
          description:
            "Annual district-level sparring, patterns, and weapon showcase for white to black belt divisions.",
          categories: JSON.stringify([
            "Sparring",
            "Patterns",
            "Stick Fighting",
            "Sword/Nunchaku",
          ]),
          status: "Open",
        },
        {
          title: "Karnataka & Tamil Nadu State Taekwon-Do Cup 2027",
          level: "State Level",
          date: "2027-03-14",
          location: "Dindigul Sports Complex, Madurai Road",
          description:
            "Official state ranking tournament featuring ITF Matsogi, Tul, and Special Technique divisions.",
          categories: JSON.stringify([
            "Sparring",
            "Patterns",
            "Special Technique",
            "Power Breaking",
          ]),
          status: "Open",
        },
        {
          title: "NTF South Zone Martial Arts & Weapons Meet",
          level: "South Zone",
          date: "2027-05-09",
          location: "Jawaharlal Nehru Indoor Hall, Chennai",
          description:
            "Inter-state South Zone clash across Taekwon-Do Sparring, Stick Fighting, and Nunchaku Freestyle.",
          categories: JSON.stringify([
            "Sparring",
            "Patterns",
            "Stick Fighting",
            "Sword/Nunchaku",
          ]),
          status: "Open",
        },
        {
          title: "National Taekwon-Do Federation Championship 2027",
          level: "National Level",
          date: "2027-08-22",
          location: "Kanteerava Indoor Stadium, Bangalore",
          description:
            "India's premier ITF national championship and selection trial for the ITF UK International Squad.",
          categories: JSON.stringify([
            "Sparring",
            "Patterns",
            "Stick Fighting",
            "Sword/Nunchaku",
            "Special Technique",
            "Power Breaking",
          ]),
          status: "Open",
        },
        {
          title: "ITF Technical Seminar & Black Belt Grading Clinic",
          level: "Seminars",
          date: "2027-02-07",
          location: "NTF HQ Dojang, Begampur, Dindigul",
          description:
            "Intensive seminar led by Senior Instructors covering sine-wave mechanics, refereeing rules, and Dan grading preparation.",
          categories: JSON.stringify(["Patterns", "Sparring"]),
          status: "Open",
        },
        {
          title: "ITF UK International Invitational Championship",
          level: "International Level",
          date: "2027-11-18",
          location: "London / Birmingham Arena, United Kingdom",
          description:
            "International championship under ITF UK MO#466 patronage for qualified NTF India squad athletes.",
          categories: JSON.stringify([
            "Sparring",
            "Patterns",
            "Power Breaking",
          ]),
          status: "Open",
        },
      ];

      for (const comp of defaultCompetitions) {
        const exists = await prisma.competition.findFirst({
          where: { title: comp.title },
          select: { id: true },
        });
        if (!exists) {
          await prisma.competition.create({ data: comp });
        }
      }

      const regCount = await prisma.competitionRegistration.count();
      if (regCount === 0) {
        const district = await prisma.competition.findFirst({
          where: { title: "Bangalore District ITF Open Championship 2027" },
        });
        const state = await prisma.competition.findFirst({
          where: {
            title: "Karnataka & Tamil Nadu State Taekwon-Do Cup 2027",
          },
        });
        if (district && state) {
          await prisma.competitionRegistration.createMany({
            data: [
              {
                userId: arjun.id,
                competitionId: district.id,
                eventCategory: "Sparring",
                weightAgeGroup: "Senior Middle (18+ / -78kg)",
                notes: "Ready for semi-contact division.",
                status: "Approved",
              },
              {
                userId: arjun.id,
                competitionId: state.id,
                eventCategory: "Patterns",
                weightAgeGroup: "Senior Middle (18+ / -78kg)",
                notes: "Performing Joong-Gun Tul.",
                status: "Pending",
              },
              {
                userId: priya.id,
                competitionId: district.id,
                eventCategory: "Patterns",
                weightAgeGroup: "Senior Light (18+ / -63kg)",
                notes: "First district tournament entry.",
                status: "Approved",
              },
            ],
          });
        }
      }

      // Seed sample training inquiries
      const inquiryCount = await prisma.trainingInquiry.count();
      if (inquiryCount === 0) {
        await prisma.trainingInquiry.createMany({
          data: [
            {
              organizationName: "Sobha Dream Acres Residential Association",
              contactPerson: "Meenakshi Rao",
              phone: "+91 98 86 11 2233",
              email: "cultural@sobhadreamacres.org",
              programType: "Apartment",
              preferredSchedule: "Tue / Thu / Sat — 6:30 PM",
              message:
                "Looking to start an evening kids & women self-defence batch in our clubhouse.",
              status: "New",
            },
            {
              organizationName: "St. Joseph Public School, Dindigul",
              contactPerson: "Fr. Thomas Antony",
              phone: "+91 94 43 22 1100",
              email: "principal@stjosephdgl.edu.in",
              programType: "School",
              preferredSchedule: "Mon / Wed / Fri — 3:45 PM",
              message:
                "Interested in after-school Taekwon-Do and Yoga curriculum for Grades 4 to 9.",
              status: "Contacted",
            },
          ],
        });
      }
    } catch (err) {
      // Ignore concurrent seed unique-constraint races across parallel Next workers
      const code = (err as { code?: string })?.code;
      if (code !== "P2002") {
        throw err;
      }
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}
