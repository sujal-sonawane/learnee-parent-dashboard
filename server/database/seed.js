import bcrypt from 'bcryptjs';
import { userDb, courseDb, bookingDb } from './db.js';

export const SEED_COURSES = [
  {
    id: 1,
    title: "Vedic Mathematics & Speed Calculation",
    subject: "Mathematics",
    grade: "Grade 6",
    description: "Master lightning-fast mental math techniques, shortcut tricks for multiplication, division, squares, and algebraic foundations.",
    price: 1299,
    teacher_name: "Anita Sharma",
    teacher_rating: 4.9,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-10T10:00:00.000Z"
  },
  {
    id: 2,
    title: "Advanced Algebra & Geometry Mastery",
    subject: "Mathematics",
    grade: "Grade 8",
    description: "Build rock-solid problem-solving skills covering linear equations, coordinate geometry, quadratic roots, and Euclidean theorems.",
    price: 1799,
    teacher_name: "Rajesh Kulkarni",
    teacher_rating: 4.8,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-12T11:00:00.000Z"
  },
  {
    id: 3,
    title: "Fun with Primary Numbers & Logic Puzzles",
    subject: "Mathematics",
    grade: "Grade 2",
    description: "Engaging interactive visual puzzles, story-based additions, subtraction games, and pattern recognition for young learners.",
    price: 899,
    teacher_name: "Pooja Verma",
    teacher_rating: 4.7,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-15T09:30:00.000Z"
  },
  {
    id: 4,
    title: "Trigonometry & Pre-Calculus Foundations",
    subject: "Mathematics",
    grade: "Grade 10",
    description: "In-depth exploration of trigonometric ratios, identities, heights and distances, and introduction to limits and derivatives.",
    price: 2499,
    teacher_name: "Vikram Malhotra",
    teacher_rating: 4.9,
    duration: "12 weeks",
    lessons_count: 24,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-18T14:00:00.000Z"
  },
  {
    id: 5,
    title: "Hands-on Science Explorers & DIY Experiments",
    subject: "Science",
    grade: "Grade 4",
    description: "Discover the wonders of air pressure, density, plant biology, and magnetism through safe, exciting kitchen-science experiments.",
    price: 1199,
    teacher_name: "Meera Sen",
    teacher_rating: 4.8,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-20T12:00:00.000Z"
  },
  {
    id: 6,
    title: "Young Physicist: Laws of Motion & Electricity",
    subject: "Physics",
    grade: "Grade 9",
    description: "Understand Newton's laws, work and energy, circuits, Ohm's law, and electromagnetism with intuitive visual simulations.",
    price: 1999,
    teacher_name: "Dr. Alok Sen",
    teacher_rating: 4.6,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-22T15:00:00.000Z"
  },
  {
    id: 7,
    title: "Chemistry in Everyday Life & Molecular Reactions",
    subject: "Chemistry",
    grade: "Grade 9",
    description: "Learn periodic table trends, chemical equations, acids and bases, and atomic structures through visual 3D representations.",
    price: 1899,
    teacher_name: "Sunita Iyer",
    teacher_rating: 4.7,
    duration: "10 weeks",
    lessons_count: 18,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-24T16:30:00.000Z"
  },
  {
    id: 8,
    title: "Cellular Biology, Genetics & Human Anatomy",
    subject: "Biology",
    grade: "Grade 10",
    description: "Detailed walkthrough of cell division, DNA replication, Mendel's genetics laws, circulatory, and nervous systems for board exams.",
    price: 2199,
    teacher_name: "Dr. Priya Deshmukh",
    teacher_rating: 4.9,
    duration: "12 weeks",
    lessons_count: 24,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-26T10:00:00.000Z"
  },
  {
    id: 9,
    title: "Python Programming for Young Coders",
    subject: "Computer Science",
    grade: "Grade 7",
    description: "Learn Python from scratch! Build games using Turtle graphics, understand loops, conditionals, functions, and list data structures.",
    price: 2299,
    teacher_name: "Karan Johar Patel",
    teacher_rating: 4.9,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-28T13:00:00.000Z"
  },
  {
    id: 10,
    title: "Scratch Game Development & Animation",
    subject: "Computer Science",
    grade: "Grade 3",
    description: "Visual block coding for kids! Create animated stories, interactive platformer games, and musical instruments while building logic.",
    price: 999,
    teacher_name: "Sneha Nair",
    teacher_rating: 4.8,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-01-30T17:00:00.000Z"
  },
  {
    id: 11,
    title: "Web Development Bootcamp: HTML, CSS & JavaScript",
    subject: "Computer Science",
    grade: "Grade 9",
    description: "Design and build responsive real-world websites, interactive web applications, and launch your first live portfolio project.",
    price: 2799,
    teacher_name: "Rohan Bansal",
    teacher_rating: 4.7,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-01T09:00:00.000Z"
  },
  {
    id: 12,
    title: "Creative Writing & Storytelling Masterclass",
    subject: "English",
    grade: "Grade 5",
    description: "Unleash your child's imagination with character development, plot twists, descriptive vocabulary, and narrative storytelling.",
    price: 1099,
    teacher_name: "Arunima Roy",
    teacher_rating: 4.8,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-03T11:30:00.000Z"
  },
  {
    id: 13,
    title: "Public Speaking, Debate & Confidence Building",
    subject: "English",
    grade: "Grade 8",
    description: "Overcome stage fear, master voice modulation, craft persuasive speeches, and participate in lively debate tournaments.",
    price: 1599,
    teacher_name: "Siddharth Rao",
    teacher_rating: 4.9,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-05T14:00:00.000Z"
  },
  {
    id: 14,
    title: "English Grammar, Phonics & Vocabulary Expansion",
    subject: "English",
    grade: "Grade 1",
    description: "Fun phonics songs, sight words, sentence formation, spelling rules, and reading comprehension for early primary learners.",
    price: 799,
    teacher_name: "Nalini Joseph",
    teacher_rating: 4.6,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-07T10:00:00.000Z"
  },
  {
    id: 15,
    title: "Robotics with Arduino & Sensor Automation",
    subject: "Computer Science",
    grade: "Grade 8",
    description: "Assemble breadboard circuits, program microcontrollers in C++, interface ultrasonic sensors, and build autonomous smart cars.",
    price: 3499,
    teacher_name: "Divya Nambiar",
    teacher_rating: 4.9,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-09T15:30:00.000Z"
  },
  {
    id: 16,
    title: "Digital Art, Sketching & Character Illustration",
    subject: "English",
    grade: "Grade 6",
    description: "Learn color harmony, digital sketching brushes, proportions, comic strips, and character concept art on tablets and computers.",
    price: 1399,
    teacher_name: "Tarun Chhabra",
    teacher_rating: 4.5,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-10T12:00:00.000Z"
  },
  {
    id: 17,
    title: "World History: Ancient Civilizations to Modern Eras",
    subject: "Social Studies",
    grade: "Grade 7",
    description: "Journey through Indus Valley, Ancient Egypt, Roman Empire, Renaissance, and world revolutions through interactive story maps.",
    price: 1199,
    teacher_name: "Madhavi Menon",
    teacher_rating: 4.4,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-12T16:00:00.000Z"
  },
  {
    id: 18,
    title: "Physical Geography & Climate Science",
    subject: "Social Studies",
    grade: "Grade 6",
    description: "Understand landforms, plate tectonics, ocean currents, atmosphere layers, climate zones, and global ecological sustainability.",
    price: 1099,
    teacher_name: "Anand Swaminathan",
    teacher_rating: 4.3,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-14T09:30:00.000Z"
  },
  {
    id: 19,
    title: "Artificial Intelligence & Machine Learning Basics",
    subject: "Computer Science",
    grade: "Grade 10",
    description: "Explore neural networks, computer vision, natural language models, and train ethical AI models using Python and Teachable Machine.",
    price: 3999,
    teacher_name: "Dr. Sandeep Aggarwal",
    teacher_rating: 4.9,
    duration: "12 weeks",
    lessons_count: 24,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-16T13:00:00.000Z"
  },
  {
    id: 20,
    title: "Astronomy & Rocket Science for Juniors",
    subject: "Physics",
    grade: "Grade 5",
    description: "Explore the solar system, black holes, rocket propulsion, lunar missions, and constellations with virtual planetarium tours.",
    price: 1499,
    teacher_name: "Dr. Alok Sen",
    teacher_rating: 4.8,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-18T15:00:00.000Z"
  },
  {
    id: 21,
    title: "Primary Environmental Science & Eco-Heroes",
    subject: "Science",
    grade: "Grade 3",
    description: "Learn about animal habitats, water cycle, recycling, renewable energy, and how young students can protect planet Earth.",
    price: 799,
    teacher_name: "Meera Sen",
    teacher_rating: 4.5,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-20T11:00:00.000Z"
  },
  {
    id: 22,
    title: "Fractions, Decimals & Percentages Accelerator",
    subject: "Mathematics",
    grade: "Grade 5",
    description: "Eliminate fraction confusion with visual bar models, word problem strategies, conversion tricks, and real-life shopping math.",
    price: 1199,
    teacher_name: "Anita Sharma",
    teacher_rating: 4.7,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-22T10:30:00.000Z"
  },
  {
    id: 23,
    title: "Optics, Light & Ray Diagrams in Physics",
    subject: "Physics",
    grade: "Grade 10",
    description: "Master reflection, refraction, lenses, mirrors, Snell's law, dispersion, and optical instruments with exam problem solving.",
    price: 2199,
    teacher_name: "Vikram Malhotra",
    teacher_rating: 4.8,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-24T14:30:00.000Z"
  },
  {
    id: 24,
    title: "Organic Chemistry Foundations & Hydrocarbons",
    subject: "Chemistry",
    grade: "Grade 10",
    description: "Master carbon bonding, IUPAC nomenclature, alkanes, alkenes, functional groups, and everyday polymer chemistry.",
    price: 2399,
    teacher_name: "Sunita Iyer",
    teacher_rating: 4.9,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-26T12:00:00.000Z"
  },
  {
    id: 25,
    title: "Roblox Studio: 3D Game Design & Lua Scripting",
    subject: "Computer Science",
    grade: "Grade 6",
    description: "Design 3D worlds, obstacle courses (Obby), program player mechanics in Lua, and publish multiplayer games for friends.",
    price: 2499,
    teacher_name: "Karan Johar Patel",
    teacher_rating: 4.8,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-02-28T16:00:00.000Z"
  },
  {
    id: 26,
    title: "Plant Physiology & Microorganisms Deep Dive",
    subject: "Biology",
    grade: "Grade 8",
    description: "Understand photosynthesis, transpiration, plant hormones, bacteria, viruses, and immune defense mechanisms.",
    price: 1699,
    teacher_name: "Dr. Priya Deshmukh",
    teacher_rating: 4.6,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-03-01T10:00:00.000Z"
  },
  {
    id: 27,
    title: "Young Authors: Poetry, Haikus & Metaphors",
    subject: "English",
    grade: "Grade 4",
    description: "Express emotion through rhythmic rhyming, alliteration, sensory imagery, and produce an illustrated poetry collection.",
    price: 999,
    teacher_name: "Arunima Roy",
    teacher_rating: 4.4,
    duration: "6 weeks",
    lessons_count: 12,
    level: "Beginner",
    image_url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-03-03T11:00:00.000Z"
  },
  {
    id: 28,
    title: "Civics, Democracy & Global Citizenship",
    subject: "Social Studies",
    grade: "Grade 9",
    description: "Understand constitutional rights, parliamentary systems, judiciary, global treaties, and youth community governance.",
    price: 1399,
    teacher_name: "Madhavi Menon",
    teacher_rating: 4.6,
    duration: "8 weeks",
    lessons_count: 16,
    level: "Intermediate",
    image_url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-03-05T13:30:00.000Z"
  },
  {
    id: 29,
    title: "Data Science & Visualizations with Pandas",
    subject: "Computer Science",
    grade: "Grade 10",
    description: "Analyze real-world datasets, create interactive charts, and discover data patterns using Python, Pandas, and Matplotlib.",
    price: 3299,
    teacher_name: "Rohan Bansal",
    teacher_rating: 4.9,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-03-07T15:00:00.000Z"
  },
  {
    id: 30,
    title: "Math Olympiad & Logical Reasoning Sprint",
    subject: "Mathematics",
    grade: "Grade 7",
    description: "Rigorous preparation for IMO and competitive math contests: combinatorics, number theory, and advanced problem-solving strategies.",
    price: 2599,
    teacher_name: "Rajesh Kulkarni",
    teacher_rating: 4.9,
    duration: "10 weeks",
    lessons_count: 20,
    level: "Advanced",
    image_url: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    created_at: "2026-03-09T14:00:00.000Z"
  }
];

export async function seedDatabase() {
  console.log("🌱 Seeding Learniee database...");

  // 1. Seed default parent user
  const existingUser = userDb.findByEmail("parent@learniee.com");
  if (!existingUser) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("Password123!", salt);
    userDb.create({
      name: "Sujal Sharma",
      email: "parent@learniee.com",
      password: hashedPassword,
      role: "parent"
    });
    console.log("✅ Seeded test parent user: parent@learniee.com / Password123!");
  } else {
    console.log("ℹ️ Test parent user already exists.");
  }

  // 2. Seed courses
  courseDb.saveAll(SEED_COURSES);
  console.log(`✅ Seeded ${SEED_COURSES.length} courses across all grades and subjects.`);

  // 3. Seed an initial sample booking for the test user
  const parent = userDb.findByEmail("parent@learniee.com");
  if (parent) {
    const existingBookings = bookingDb.findByUserId(parent.id);
    if (existingBookings.length === 0) {
      bookingDb.create({
        user_id: parent.id,
        course_id: 1, // Vedic Mathematics
        child_name: "Aarav Sharma",
        child_grade: "Grade 6",
        notes: "Interested in speed calculation tricks and weekly Sunday batches."
      });
      console.log("✅ Seeded sample enrollment for test parent.");
    }
  }

  console.log("🎉 Database seeding completed successfully!");
}

// Run directly if called from CLI
if (process.argv[1]?.endsWith('seed.js')) {
  seedDatabase().catch((err) => {
    console.error("Seeding error:", err);
    process.exit(1);
  });
}
