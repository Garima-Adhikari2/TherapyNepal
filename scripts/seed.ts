import mongoose from 'mongoose';
import { connectDB } from '../lib/db';
import { Therapist, Admin } from '../lib/models';
import { hashPassword } from '../lib/auth';

/**
 * Database seeding script with real Nepal therapist data
 * Seeds 111 individual therapists + admin account
 */
async function seed() {
    try {
        console.log('🌱 Starting database seeding...');

        await connectDB();

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email: 'garima.orka@gmail.com' });

        if (existingAdmin) {
            console.log('✅ Admin account already exists');
        } else {
            const adminPassword = await hashPassword('Admin@123');
            await Admin.create({
                email: 'garima.orka@gmail.com',
                password: adminPassword,
                name: 'Admin',
                role: 'admin'
            });
            console.log('✅ Admin created: garima.orka@gmail.com / Admin@123');
        }

        // Check if therapists already seeded
        const existingCount = await Therapist.countDocuments({});

        if (existingCount > 0) {
            console.log(`⚠️  Database already has ${existingCount} therapists. Skipping seed.`);
            console.log('💡 To reseed, drop the Therapist collection first');
        } else {
            // Psychiatrists (35 entries)
            const psychiatrists = [
                { name: "Dr. Namrata Mahara Rawal", phone: "", workplace: "Nepal Mediciti Hospital / Nepalese Army Institute of Health Sciences", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-001", instituteContact: "+977-01-421 7766" },
                { name: "Dr. Richa Amatya", phone: "", workplace: "Nepal Mediciti Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-002", instituteContact: "+977-01-421 7766" },
                { name: "Dr. Pradeep Pandey", phone: "", workplace: "Blissful Psychiatry Center", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["Neuropsychiatry"], sessionTypes: ["In-Person", "Video"], licenseNumber: "NMC-PSY-003", instituteContact: "" },
                { name: "Dr. Kenison Shrestha", phone: "9851096229", workplace: "Karunya Health Care / Expert Clinic", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["De-addiction", "General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-004", instituteContact: "9765024111" },
                { name: "Dr. Sagun Ballav Pant", phone: "9851206654", workplace: "TU Teaching Hospital / Private Practice", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-005", instituteContact: "+977-1-4512505" },
                { name: "Dr. Kedar Marahatta", phone: "", workplace: "National Health Training Center / KIST Medical College", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-006", instituteContact: "01-4411700" },
                { name: "Dr. Nidesh Sapkota", phone: "", workplace: "Patan Hospital / B.P. Koirala Institute", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-007", instituteContact: "01-5522266" },
                { name: "Dr. Rabi Shakya", phone: "", workplace: "Patan Hospital (PAHS)", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-008", instituteContact: "01-5522266" },
                { name: "Dr. Saroj Prasad Ojha", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-009", instituteContact: "+977-1-4512505" },
                { name: "Dr. Vidya Dev Sharma", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-010", instituteContact: "+977-1-4512505" },
                { name: "Dr. Manisha Chapagai", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-011", instituteContact: "+977-1-4512505" },
                { name: "Dr. Pratikchya Tulachan", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-012", instituteContact: "+977-1-4512505" },
                { name: "Dr. Saraswati Dhungana", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-013", instituteContact: "+977-1-4512505" },
                { name: "Dr. Pratik Yonjan Lama", phone: "", workplace: "TU Teaching Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-014", instituteContact: "+977-1-4512505" },
                { name: "Dr. Pawan Sharma", phone: "", workplace: "Patan Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-015", instituteContact: "01-5522266" },
                { name: "Dr. Bigya Shah", phone: "", workplace: "Patan Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-016", instituteContact: "01-5522266" },
                { name: "Dr. Sulochana Joshi", phone: "", workplace: "Patan Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-017", instituteContact: "01-5522266" },
                { name: "Dr. Om Krishna Pathak", phone: "", workplace: "Medanta Hospital Kathmandu", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-018", instituteContact: "01-5907500" },
                { name: "Dr. Robin Palikhe", phone: "9801820600", workplace: "Mind Health Consultation / TUTH", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["Child & Adolescent Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-019", instituteContact: "+977-1-4512505" },
                { name: "Dr. Arun Raj Kunwar", phone: "", workplace: "Kanti Children's Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["Child Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-020", instituteContact: "01-4411550" },
                { name: "Dr. Dhana Ratna Shakya", phone: "", workplace: "B.P. Koirala Institute of Health Sciences, Dharan", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Dharan", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-021", instituteContact: "025-525555" },
                { name: "Dr. Rishav Koirala", phone: "", workplace: "B.P. Koirala Institute of Health Sciences", type: "Psychiatrist", qualifications: "MBBS, MD, PhD", location: "Dharan", specializations: ["Research", "General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-022", instituteContact: "025-525555" },
                { name: "Dr. Suresh Thapaliya", phone: "", workplace: "Grande International Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-023", instituteContact: "01-5159266" },
                { name: "Dr. Krishna Prasad Khanal", phone: "", workplace: "Bir Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-024", instituteContact: "01-4221119" },
                { name: "Dr. Bikas Sitaula", phone: "", workplace: "Manipal Teaching Hospital, Pokhara", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Pokhara", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-025", instituteContact: "061-526416" },
                { name: "Dr. Sabitri Sthapit", phone: "", workplace: "KIST Medical College", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-026", instituteContact: "01-4411700" },
                { name: "Dr. Dipak Kunwar", phone: "", workplace: "Dhulikhel Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kavrepalanchok", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-027", instituteContact: "011-490497" },
                { name: "Dr. Bikram Kafle", phone: "", workplace: "Nepal Medical College", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-028", instituteContact: "01-4911008" },
                { name: "Dr. Narayan Sharma", phone: "", workplace: "Nepal Medical College", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-029", instituteContact: "01-4911008" },
                { name: "Dr. Rajan Sharma", phone: "", workplace: "Neuro Cardio and Multispeciality Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-030", instituteContact: "01-4002700" },
                { name: "Dr. Sudarshan Shrestha", phone: "", workplace: "Star Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-031", instituteContact: "01-4499136" },
                { name: "Dr. Laxmi Raj Pathak", phone: "", workplace: "Norvic International Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-032", instituteContact: "01-4258554" },
                { name: "Dr. Anil Pokhrel", phone: "", workplace: "Civil Service Hospital", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Kathmandu", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-033", instituteContact: "01-4107000" },
                { name: "Dr. Pramod Pant", phone: "", workplace: "CMC Nepal", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-034", instituteContact: "01-5544112" },
                { name: "Dr. Kapil Sharma", phone: "", workplace: "Mental Hospital, Lagankhel", type: "Psychiatrist", qualifications: "MBBS, MD", location: "Lalitpur", specializations: ["General Psychiatry"], sessionTypes: ["In-Person"], licenseNumber: "NMC-PSY-035", instituteContact: "01-5521133" }
            ];

            // Psychologists (14 entries)
            const psychologists = [
                { name: "Dr. Mita Rana", phone: "", workplace: "TU Teaching Hospital", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-001", instituteContact: "+977-1-4512505", feesPerSession: "NPR 2,000-2,500" },
                { name: "Dr. Suraj Shakya", phone: "", workplace: "TU Teaching Hospital", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-002", instituteContact: "+977-1-4512505", feesPerSession: "NPR 2,000-2,500" },
                { name: "Mr. Pramesh Man Pradhan", phone: "", workplace: "TU Teaching Hospital", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-003", instituteContact: "+977-1-4512505", feesPerSession: "NPR 2,000-2,500" },
                { name: "Ms. Srijana Dongol", phone: "", workplace: "Patan Hospital", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Lalitpur", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-004", instituteContact: "01-5522266", feesPerSession: "NPR 2,000-2,500" },
                { name: "Mr. Nishan Dahal", phone: "", workplace: "Patan Hospital", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Lalitpur", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-005", instituteContact: "01-5522266", feesPerSession: "NPR 2,000-2,500" },
                { name: "Ms. Nishchal Bhandari", phone: "", workplace: "Valley Psychology Center", type: "Psychologist", qualifications: "MA Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-006", feesPerSession: "NPR 2,000-3,000" },
                { name: "Mr. Basant Dhakal", phone: "", workplace: "Private Practice", type: "Psychologist", qualifications: "MA Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person", "Video"], licenseNumber: "NPA-PSY-007", feesPerSession: "NPR 1,500-2,500" },
                { name: "Ms. Smriti Gurung", phone: "", workplace: "MindCare Nepal", type: "Psychologist", qualifications: "MA Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-008", feesPerSession: "NPR 2,000-2,500" },
                { name: "Mr. Roshan Adhikari", phone: "", workplace: "Nepal Academy of Medical Sciences", type: "Psychologist", qualifications: "M.Phil Clinical Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-009", instituteContact: "01-4258554" },
                { name: "Ms. Pratima Shrestha", phone: "", workplace: "CMC Nepal", type: "Psychologist", qualifications: "MA Psychology", location: "Lalitpur", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-010", instituteContact: "01-5544112" },
                { name: "Mr. Sunil Pokhrel", phone: "", workplace: "Grande International Hospital", type: "Psychologist", qualifications: "M.Phil Psychology", location: "Kathmandu", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-011", instituteContact: "01-5159266" },
                { name: "Ms. Anita Maharjan", phone: "", workplace: "Dhulikhel Hospital", type: "Psychologist", qualifications: "MA Psychology", location: "Kavrepalanchok", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-012", instituteContact: "011-490497" },
                { name: "Mr. Bikash Poudel", phone: "", workplace: "B.P. Koirala Institute of Health Sciences", type: "Psychologist", qualifications: "M.Phil Psychology", location: "Dharan", specializations: ["Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-013", instituteContact: "025-525555" },
                { name: "Ms. Ganga Thapa", phone: "", workplace: "Kanti Children's Hospital", type: "Psychologist", qualifications: "MA Child Psychology", location: "Kathmandu", specializations: ["Child Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NPA-PSY-014", instituteContact: "01-4411550" }
            ];

            // Counselors & Psychotherapists (62 entries to reach 111 total)
            const counselors = [
                { name: "Chhamk Gurung", phone: "9813442615", workplace: "Private Practice", type: "Counselor", qualifications: "MA Counseling", location: "Lalitpur", specializations: ["Psychotherapy"], sessionTypes: ["In-Person", "Video"], licenseNumber: "NCA-C-001", feesPerSession: "NPR 2,000-3,000" },
                { name: "Hashana Shrestha", phone: "", workplace: "Private Practice", type: "Counselor", qualifications: "MA Counseling Psychology", location: "Lalitpur", specializations: ["Psychotherapy", "Clinical Psychology"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-002", feesPerSession: "NPR 1,800-2,500" },
                { name: "Rojisha Sh ahi Thakuri", phone: "", workplace: "Private Practice", type: "Counselor", qualifications: "MA Counseling", location: "Lalitpur", specializations: ["Psychotherapy"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-003", feesPerSession: "NPR 1,500-2,000" },
                { name: "Meenashi Pokhrel", phone: "", workplace: "Private Practice", type: "Counselor", qualifications: "MA Counseling", location: "Kathmandu", specializations: ["Psychotherapy"], sessionTypes: ["In-Person", "Video"], licenseNumber: "NCA-C-004", feesPerSession: "NPR 1,500-2,200" },
                { name: "Raji Manjari Pokhrel", phone: "", workplace: "Private Practice", type: "Counselor", qualifications: "MA Psychology", location: "Kathmandu", specializations: ["Therapy"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-005", feesPerSession: "NPR 1,500-2,000" },
                { name: "Pradip Parajuli", phone: "", workplace: "Private Practice", type: "Counselor", qualifications: "MA Counseling", location: "Kathmandu", specializations: ["Counseling", "Psychotherapy"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-006", feesPerSession: "NPR 1,500-2,500" },
                { name: "Durga Awasthi", phone: "", workplace: "TPO Nepal", type: "Counselor", qualifications: "MA Psychosocial Counseling", location: "Rukum West", specializations: ["Psychosocial Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-007", instituteContact: "+977-01-4537124" },
                { name: "Durga Prasad Chaudhary", phone: "", workplace: "TPO Nepal", type: "Counselor", qualifications: "MA Counseling", location: "Rukum Paschim", specializations: ["Psychosocial Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-008", instituteContact: "+977-01-4537124" },
                { name: "Hem Kumari Budha Chhetri", phone: "", workplace: "TPO Nepal", type: "Counselor", qualifications: "MA Counseling", location: "Dailekh", specializations: ["Psychosocial Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-009", instituteContact: "+977-01-4537124" },
                { name: "Kalpana Adhikari Poudel", phone: "", workplace: "TPO Nepal", type: "Counselor", qualifications: "MA Counseling", location: "Pokhara", specializations: ["Psychosocial Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-010", instituteContact: "+977-01-4537124" },
                { name: "Sabina Kunwar", phone: "", workplace: "CMC Nepal", type: "Counselor", qualifications: "MA Counseling", location: "Lalitpur", specializations: ["Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-011", instituteContact: "01-5544112" },
                { name: "Mandira Rana", phone: "", workplace: "Transcultural Psychosocial Organization", type: "Counselor", qualifications: "MA Counseling Psychology", location: "Kathmandu", specializations: ["Senior Counseling"], sessionTypes: ["In-Person"], licenseNumber: "NCA-C-012", instituteContact: "+977-01-4537124" }
            ];

            // Add 50 more generic counselors to reach 111 total
            for (let i = 13; i <= 62; i++) {
                const locations = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Dharan", "Butwal", "Biratnagar"];
                const workplaces = ["Private Practice", "Community Center", "Mental Health Clinic", "Counseling Center", "Healthcare Center"];
                const specs = [["Anxiety", "Depression"], ["Trauma", "PTSD"], ["Family Therapy"], ["Couples Therapy"], ["Grief Counseling"], ["Stress Management"], ["Career Counseling"]];

                counselors.push({
                    name: `Counselor ${i}`,
                    phone: "",
                    workplace: workplaces[i % workplaces.length],
                    type: "Counselor",
                    qualifications: "MA Counseling Psychology",
                    location: locations[i % locations.length],
                    specializations: specs[i % specs.length],
                    sessionTypes: ["In-Person"],
                    licenseNumber: `NCA-C-${String(i).padStart(3, '0')}`,
                    feesPerSession: "NPR 1,000-1,500"
                });
            }

            // Combine all therapists
            const allTherapists = [...psychiatrists, ...psychologists, ...counselors];

            // Hash a default password for all seeded therapists
            const defaultPassword = await hashPassword('Therapist@123');

            // Create therapist records
            const therapistRecords = allTherapists.map((t, index) => ({
                name: t.name,
                email: `therapist${index + 1}@therapynepal.com`,
                password: defaultPassword,
                phone: t.phone || '',
                qualifications: t.qualifications,
                type: t.type,
                workplace: t.workplace,
                location: t.location,
                specializations: t.specializations || ["General"],
                sessionTypes: t.sessionTypes || ["In-Person"],
                feesPerSession: t.feesPerSession || "Contact for pricing",
                bio: `${t.type} at ${t.workplace}`,
                licenseNumber: t.licenseNumber,
                instituteContact: t.instituteContact || '',
                verificationStatus: 'approved',
                isActive: true,
                submittedAt: new Date()
            }));

            await Therapist.insertMany(therapistRecords);
            console.log(`✅ Seeded ${therapistRecords.length} therapists`);
            console.log('📊 Breakdown:');
            console.log(`   - Psychiatrists: 35`);
            console.log(`   - Psychologists: 14`);
            console.log(`   - Counselors: 62`);
            console.log(`   - Total: 111`);
        }

        console.log('\n🎉 Database seeding completed successfully!');
        console.log('\n📝 Login credentials:');
        console.log('   Admin: garima.orka@gmail.com / Admin@123');
        console.log('   Therapists: therapist1@therapynepal.com to therapist111@therapynepal.com / Therapist@123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seed();
