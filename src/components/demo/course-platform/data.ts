import type {
  AttendanceStatus,
  Catalog,
  DemoState,
  Exam,
  ExamResult,
  Group,
  Lesson,
  Material,
  Notice,
  OnlineQuestion,
  OptionId,
  QuestionCategory,
  Student,
  Teacher,
} from "./model";

/**
 * Seed data for the course-management demo. All people are generic ("Student 01"),
 * there are no contacts, and the calendar is anchored to Saturday, 12 September 2026.
 * English course content (lesson titles, exam questions, materials) stays in English.
 */

export const TODAY = "2026-09-12";
const ME_STUDENT = "ST-01";
const ME_TEACHER = "T-01";

const teachers: Teacher[] = [
  { id: "T-01", n: 1, specialty: "general" },
  { id: "T-02", n: 2, specialty: "exam" },
  { id: "T-03", n: 3, specialty: "general" },
  { id: "T-04", n: 4, specialty: "business" },
];

const groups: Group[] = [
  { id: "GE-24", course: "general", level: "Pre-Intermediate", cefr: "B1", teacherId: "T-01", days: [1, 3, 5], time: "19:00 – 20:30", room: "204", start: "2026-05-04", end: "2026-10-30", capacity: 12, status: "active", progress: 68 },
  { id: "GE-25", course: "general", level: "Intermediate", cefr: "B1+", teacherId: "T-01", days: [2, 4, 6], time: "10:00 – 11:30", room: "201", start: "2026-06-02", end: "2026-11-28", capacity: 12, status: "active", progress: 54 },
  { id: "EP-08", course: "exam", level: "Upper-Intermediate", cefr: "B2", teacherId: "T-02", days: [1, 3, 5], time: "17:00 – 18:30", room: "302", start: "2026-07-06", end: "2026-12-18", capacity: 10, status: "active", progress: 42 },
  { id: "GE-26", course: "general", level: "Beginner", cefr: "A1", teacherId: "T-03", days: [2, 4], time: "14:00 – 15:30", room: "102", start: "2026-08-04", end: "2027-01-28", capacity: 12, status: "active", progress: 25 },
  { id: "BE-03", course: "business", level: "Upper-Intermediate", cefr: "B2", teacherId: "T-04", days: [2, 4], time: "19:00 – 20:30", room: "202", start: "2026-06-02", end: "2026-11-26", capacity: 10, status: "active", progress: 56 },
  { id: "GE-28", course: "general", level: "Advanced", cefr: "C1", teacherId: "T-03", days: [2, 4], time: "18:00 – 19:30", room: "301", start: "2026-09-15", end: "2027-03-11", capacity: 10, status: "scheduled", progress: 0 },
];

const roster: [string, number][] = [
  ["GE-24", 5],
  ["GE-25", 4],
  ["EP-08", 3],
  ["GE-26", 2],
  ["BE-03", 2],
];

const students: Student[] = roster.flatMap(([groupId, count], gi) =>
  Array.from({ length: count }, (_, i) => {
    const n = roster.slice(0, gi).reduce((sum, [, c]) => sum + c, 0) + i + 1;
    return {
      id: `ST-${String(n).padStart(2, "0")}`,
      n,
      groupId,
      enrolled: n === 1 ? "2026-01-12" : groups.find((g) => g.id === groupId)!.start,
      attendance: 80 + ((n * 7) % 18),
      average: 66 + ((n * 5) % 26),
    };
  }),
);

const lessonTitles: Record<string, string[]> = {
  "GE-24": ["Unit 6 · A world of experiences", "Unit 6 · Present perfect", "Speaking · Travel stories", "Unit 6 · Skills workshop"],
  "GE-25": ["Unit 8 · City life", "Unit 8 · Passive voice", "Speaking · A better city", "Unit 8 · Review"],
  "EP-08": ["Reading · Matching headings", "Writing · Opinion essays", "Listening · Section 3", "Speaking · Long turn"],
  "GE-26": ["Unit 2 · My family", "Unit 2 · Present simple", "Speaking · Daily routines", "Unit 2 · Review"],
  "BE-03": ["Meetings · Agreeing politely", "Emails · Formal requests", "Presentations · Signposting", "Negotiation · Making offers"],
  "GE-28": ["Unit 1 · Getting started", "Unit 1 · Narrative tenses", "Speaking · First impressions", "Unit 1 · Review"],
};

/** ISO date helpers on UTC dates — deterministic on the server and the client. */
const iso = (d: Date) => d.toISOString().slice(0, 10);
const day = (date: string) => new Date(`${date}T00:00:00Z`);

function buildLessons(): Lesson[] {
  const from = day("2026-08-17").getTime();
  const out: Lesson[] = [];
  for (const g of groups) {
    let i = 0;
    for (let k = 0; k < 42; k++) {
      const d = new Date(from + k * 86_400_000);
      const date = iso(d);
      if (!g.days.includes(d.getUTCDay()) || date < g.start) continue;
      out.push({ id: `${g.id}-${date}`, groupId: g.id, date, title: lessonTitles[g.id][i % 4], time: g.time });
      i++;
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

const exams: Exam[] = [
  { id: "ex1", name: "Unit 6 · Progress Test", type: "unit", groupId: "GE-24", date: "2026-09-12", time: "09:00", duration: 20, max: 100, passing: 60, status: "available", scoring: "percent" },
  { id: "ex2", name: "September Progress Test", type: "progress", groupId: "GE-24", date: "2026-09-18", time: "19:00", duration: 60, max: 100, passing: 60, status: "scheduled", scoring: "percent" },
  { id: "ex7", name: "Writing · An unforgettable journey", type: "writing", groupId: "GE-24", date: "2026-09-09", time: "19:00", duration: 40, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex3", name: "Unit 5 · Making plans", type: "unit", groupId: "GE-24", date: "2026-09-04", time: "19:00", duration: 45, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex4", name: "Unit 4 · Our stories", type: "unit", groupId: "GE-24", date: "2026-08-21", time: "19:00", duration: 45, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex11", name: "Unit 3 · Around the world", type: "unit", groupId: "GE-24", date: "2026-08-07", time: "19:00", duration: 40, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex12", name: "Unit 2 · Everyday life", type: "unit", groupId: "GE-24", date: "2026-07-24", time: "19:00", duration: 40, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex6", name: "Speaking · My city", type: "speaking", groupId: "GE-25", date: "2026-09-10", time: "10:00", duration: 15, max: 100, passing: 60, status: "completed", scoring: "percent" },
  { id: "ex13", name: "Unit 8 · Progress Test", type: "unit", groupId: "GE-25", date: "2026-09-19", time: "10:00", duration: 45, max: 100, passing: 60, status: "scheduled", scoring: "percent" },
  { id: "ex10", name: "Academic Mock Exam 1", type: "mock", groupId: "EP-08", date: "2026-08-28", time: "17:00", duration: 165, max: 9, passing: 6, status: "completed", scoring: "band" },
  { id: "ex5", name: "Academic Mock Exam 2", type: "mock", groupId: "EP-08", date: "2026-09-16", time: "17:00", duration: 165, max: 9, passing: 6, status: "scheduled", scoring: "band" },
  { id: "ex8", name: "Autumn Placement Test", type: "placement", groupId: "GE-26", date: "2026-09-15", time: "14:00", duration: 30, max: 100, passing: 40, status: "draft", scoring: "percent" },
  { id: "ex9", name: "Business English Mid-course Review", type: "final", groupId: "BE-03", date: "2026-09-24", time: "19:00", duration: 90, max: 100, passing: 65, status: "scheduled", scoring: "percent" },
];

const writingSamples = [
  "Last summer I travelled to the mountains with my family. We stayed in a small guesthouse and walked through the old streets every evening. I had never seen such beautiful wooden windows before. The people were very friendly and we tried delicious local food. It was a wonderful experience because we spent time together and learned a lot about our own country.",
  "Two years ago I went to the seaside by train for the first time. The journey took nine hours, but I enjoyed every minute because I talked to people from different cities. When we arrived, the sea was calm and blue. I have visited many places since then, but this trip is still my favourite memory.",
  "My most unforgettable journey was a school trip to a national park. We hiked for six hours and slept in tents. At night we looked at the stars and told stories. I learned that I can do difficult things when my friends support me.",
];

const scoreFor = (examId: string, s: Student): number => {
  const base: Record<string, number> = { ex3: 84, ex4: 80, ex11: 76, ex12: 71 };
  if (s.id === ME_STUDENT) return { ex3: 88, ex4: 82, ex11: 78, ex12: 72, ex7: 0 }[examId] ?? 80;
  if (base[examId]) return Math.min(97, Math.max(48, base[examId] - 14 + ((s.n * 11 + examId.length * 7) % 27)));
  return 58 + ((s.n * 13) % 36);
};

function buildResults(): ExamResult[] {
  const out: ExamResult[] = [];
  for (const s of students) {
    for (const e of exams) {
      if (e.groupId !== s.groupId || e.status !== "completed") continue;
      const id = `res-${e.id}-${s.id}`;
      if (e.scoring === "band") {
        const band = [6.5, 6, 7][s.n % 3];
        out.push({ id, examId: e.id, studentId: s.id, score: band, status: band >= e.passing ? "passed" : "failed", components: { listening: band, reading: Math.min(9, band + 0.5), writing: band - 0.5, speaking: band } });
        continue;
      }
      if (e.type === "writing") {
        const pending = s.n <= 3;
        const score = 70 + ((s.n * 9) % 24);
        out.push({
          id,
          examId: e.id,
          studentId: s.id,
          score: pending ? 0 : score,
          status: pending ? "pending" : "passed",
          components: pending ? {} : { writing: score },
          response: writingSamples[s.n % writingSamples.length],
          feedback: pending ? undefined : "Clear structure and good use of past tenses. Add a few more linking words.",
        });
        continue;
      }
      const score = scoreFor(e.id, s);
      const v = (k: number) => Math.min(98, Math.max(40, score - 6 + ((s.n * k + e.id.length) % 13)));
      out.push({
        id,
        examId: e.id,
        studentId: s.id,
        score,
        status: score >= e.passing ? "passed" : "failed",
        components: e.type === "speaking" ? { speaking: score } : { grammar: v(3), vocabulary: v(5), listening: v(7), reading: v(11), writing: v(2) },
        feedback: s.id === ME_STUDENT && e.id === "ex3" ? "Excellent work on future forms. Keep reviewing irregular past participles." : undefined,
      });
    }
  }
  return out;
}

const assignments = [
  { id: "a1", title: "Unit 7 · Travel journal", description: "Write 150–200 words about a place you have visited. Use at least five present perfect sentences and include a short description of the local culture.", groupId: "GE-24", due: "2026-09-15", max: 100 },
  { id: "a2", title: "Present perfect practice", description: "Complete exercises 1–4 on page 62. Explain the difference between “been” and “gone” using two examples.", groupId: "GE-24", due: "2026-09-13", max: 100 },
  { id: "a3", title: "My favourite book", description: "Write a short review of a book you enjoyed. Describe the story and explain why you would recommend it.", groupId: "GE-24", due: "2026-09-08", max: 100 },
  { id: "a4", title: "A letter to a friend", description: "Write an informal letter inviting a friend to your city.", groupId: "GE-24", due: "2026-09-04", max: 100 },
  { id: "a5", title: "Speaking · A better city", description: "Prepare a two-minute talk about one improvement you would make to your city. Record the key points as notes.", groupId: "GE-25", due: "2026-09-16", max: 100 },
  { id: "a6", title: "Writing Task 2 · Online learning", description: "Some people believe online learning is more effective than classroom learning. Discuss both views and give your opinion. Write at least 250 words.", groupId: "EP-08", due: "2026-09-18", max: 9 },
];

const materials: Material[] = [
  { id: "m1", title: "Unit 6 · Student workbook", groupId: "GE-24", type: "pdf", date: "2026-09-10", body: "Practise the present perfect, travel vocabulary and reading comprehension.\n1. I ___ visited London twice.\n2. Have you ever ___ sushi?\n3. Write three things you have done this week." },
  { id: "m2", title: "Present perfect · Practice sheet", groupId: "GE-24", type: "worksheet", date: "2026-09-09", body: "Complete the sentences using have or has and the past participle. Then compare the present perfect with the past simple." },
  { id: "m3", title: "Everyday conversations · At the airport", groupId: "GE-24", type: "audio", date: "2026-09-08", body: "Welcome to the airport. Your flight leaves from gate twelve at half past three. Please have your passport and boarding pass ready." },
  { id: "m4", title: "Talking about your experiences", groupId: "GE-24", type: "video", date: "2026-09-07", body: "Use “Have you ever…?” to ask about life experiences. Reply with “Yes, I have” or “No, I haven’t”. Use the past simple for specific dates." },
  { id: "m5", title: "Travel & adventure · 30 useful words", groupId: "GE-24", type: "vocabulary", date: "2026-09-06", body: "Journey — travelling from one place to another.\nDestination — the place you are going to.\nAccommodation — a place to stay.\nExplore — discover a new place.\nAbroad — in another country.\nItinerary — your travel plan." },
  { id: "m6", title: "Writing · Band descriptors explained", groupId: "EP-08", type: "pdf", date: "2026-09-08", body: "A practice guide to task response, coherence, vocabulary range and grammatical accuracy." },
  { id: "m7", title: "Intermediate · Conversation prompts", groupId: "GE-25", type: "worksheet", date: "2026-09-10", body: "Discuss: What makes a city a good place to live? How has your hometown changed in the last ten years?" },
  { id: "m8", title: "Meetings · Useful phrases", groupId: "BE-03", type: "vocabulary", date: "2026-09-09", body: "I see your point, but… / Could we come back to that later? / Let’s move on to the next item. / To sum up…" },
];

const passage = {
  title: "A Guide for New Residents",
  text: "Last month, students at a local language centre chose a community project. The Pre-Intermediate class decided to create a guide for international students who were new to their town. Over three Saturdays, they interviewed local shop owners, wrote descriptions of useful places, and took photographs. At first, the class planned to print the guide. However, their teacher suggested creating a website so the information could be updated easily. The finished guide includes a map, public-transport tips, and a list of free activities. A local welcome centre now shares the website link with new residents. The class is already planning a second version with restaurant recommendations.",
};

const q = (n: number, category: QuestionCategory, text: string, options: [string, string, string, string], correct: OptionId, withPassage = false): OnlineQuestion => ({
  id: `q${n}`,
  n,
  text,
  options: options.map((t, i) => ({ id: (["A", "B", "C", "D"] as const)[i], text: t })),
  correct,
  category,
  passage: withPassage || undefined,
});

const questions: OnlineQuestion[] = [
  q(1, "grammar", "If I ___ enough money, I would take an English course abroad.", ["have", "had", "will have", "have had"], "B"),
  q(2, "grammar", "Maria ___ English for three years.", ["studied", "was studying", "has been studying", "is studying"], "C"),
  q(3, "grammar", "We ___ dinner when the lights went out.", ["were having", "have had", "had", "are having"], "A"),
  q(4, "grammar", "You ___ show your ID to enter the test centre; it is required.", ["might", "could", "shouldn't", "must"], "D"),
  q(5, "grammar", "This unit is ___ than the previous one.", ["challenging", "more challenging", "most challenging", "the more challenging"], "B"),
  q(6, "grammar", "By the time we arrived, the film ___.", ["starts", "was starting", "had started", "has started"], "C"),
  q(7, "grammar", "I wish I ___ speak Spanish more fluently.", ["could", "can", "will", "have"], "A"),
  q(8, "grammar", "Neither Tom nor his friends ___ late today.", ["is", "was", "has been", "are"], "D"),
  q(9, "grammar", "The teacher asked us ___ quietly during the exam.", ["working", "to work", "work", "worked"], "B"),
  q(10, "grammar", "I do not know the woman ___ lives next door.", ["which", "where", "who", "whose"], "C"),
  q(11, "vocabulary", "A reliable person is someone who ___.", ["can be trusted", "talks very loudly", "often arrives late", "changes their mind quickly"], "A"),
  q(12, "vocabulary", "The college will ___ an intensive summer programme in June.", ["borrow", "repair", "cancel", "launch"], "D"),
  q(13, "vocabulary", "What is the opposite of “increase”?", ["improve", "decrease", "develop", "continue"], "B"),
  q(14, "vocabulary", "The cafe was so ___ that we could not find a table.", ["empty", "quiet", "crowded", "private"], "C"),
  q(15, "vocabulary", "Can I ___ your dictionary for a few minutes?", ["borrow", "lend", "return", "deliver"], "A"),
  q(16, "reading", "What was the class project?", ["Opening a local cafe", "Creating a guide for new international students", "Organising a sports competition", "Painting classrooms"], "B", true),
  q(17, "reading", "Why did the teacher suggest making a website?", ["It was cheaper to print", "Students did not have photographs", "Shop owners requested it", "The information could be updated easily"], "D", true),
  q(18, "reading", "What does the finished guide include?", ["Public-transport tips", "Hotel booking forms", "English grammar exercises", "Job advertisements"], "A", true),
  q(19, "reading", "Who shares the website link with new residents?", ["Local shop owners", "The town mayor", "A local welcome centre", "The students' parents"], "C", true),
  q(20, "reading", "What is the class planning for the second version?", ["A list of language schools", "Restaurant recommendations", "A new town map", "A printed newspaper"], "B", true),
  q(21, "practical", "You want to ask whether your speaking test is today. Which is the most polite question?", ["My speaking test is today?", "Tell me about my speaking test.", "Speaking test today, yes?", "Excuse me, could you tell me if my speaking test is today?"], "D"),
  q(22, "practical", "Your classmate says, “I am sorry I am late.” What is an appropriate response?", ["That's all right.", "I do not know it.", "It was very late.", "You are welcome."], "A"),
  q(23, "practical", "A friend asks, “Are you free to study together on Thursday afternoon?” Which reply accepts the invitation?", ["I studied yesterday.", "Thursday is an afternoon.", "Yes, that works for me.", "I have studied English."], "C"),
  q(24, "mixed", "If we ___ earlier, we would not have missed the bus.", ["leave", "had left", "were leaving", "have left"], "B"),
  q(25, "mixed", "___ it was raining, the class went on a city walk.", ["Because", "So", "Unless", "Although"], "D"),
];

export function buildCatalog(): Catalog {
  return {
    today: TODAY,
    me: { student: ME_STUDENT, teacher: ME_TEACHER },
    teachers,
    groups,
    students,
    lessons: buildLessons(),
    materials,
    test: { examId: "ex1", name: "Unit 6 · Progress Test", durationMinutes: 20, pointsPerQuestion: 4, maximumScore: 100, passingScore: 60, passage, questions },
    trend: [
      { month: 3, score: 64, attendance: 80 },
      { month: 4, score: 68, attendance: 84 },
      { month: 5, score: 67, attendance: 82 },
      { month: 6, score: 71, attendance: 87 },
      { month: 7, score: 73, attendance: 88 },
      { month: 8, score: 76, attendance: 90 },
    ],
  };
}

const markers: AttendanceStatus[] = ["present", "present", "present", "present", "absent", "present", "present", "late", "present", "present", "present", "present", "absent", "present", "present", "excused", "present", "present", "present"];

export function buildSeed(): DemoState {
  const lessons = buildLessons();
  const attendance: DemoState["attendance"] = {};
  lessons
    .filter((l) => l.date < TODAY)
    .forEach((l, li) => {
      attendance[l.id] = Object.fromEntries(
        students.filter((s) => s.groupId === l.groupId).map((s) => [s.id, markers[(li + s.n * 3) % markers.length]]),
      );
    });

  const notices: Notice[] = [
    { id: "n1", role: "student", kind: "examReady", params: { exam: "Unit 6 · Progress Test", minutes: 20, count: 25 }, ago: 15, read: false, target: { view: "exam", id: "ex1" } },
    { id: "n2", role: "student", kind: "resultReady", params: { exam: "Unit 5 · Making plans", score: 88 }, ago: 120, read: false, target: { view: "result", id: "res-ex3-ST-01" } },
    { id: "n3", role: "student", kind: "newHomework", params: { title: "Unit 7 · Travel journal", due: "2026-09-15" }, ago: 1440, read: false, target: { view: "assignment", id: "a1" } },
    { id: "n4", role: "student", kind: "homeworkReviewed", params: { title: "A letter to a friend" }, ago: 2880, read: true, target: { view: "assignment", id: "a4" } },
    { id: "n5", role: "teacher", kind: "submissionsWaiting", params: { group: "GE-24", count: 3 }, ago: 30, read: false, target: { view: "assignments" } },
    { id: "n6", role: "teacher", kind: "todayLesson", params: { group: "GE-25", time: "10:00", room: "201" }, ago: 60, read: false, target: { view: "schedule" } },
    { id: "n7", role: "teacher", kind: "attendanceReminder", params: { group: "GE-25" }, ago: 95, read: false, target: { view: "attendance" } },
    { id: "n8", role: "manager", kind: "monthlyReport", params: {}, ago: 60, read: false, target: { view: "results" } },
    { id: "n9", role: "manager", kind: "newGroup", params: { group: "GE-28", date: "2026-09-15" }, ago: 180, read: false, target: { view: "group", id: "GE-28" } },
    { id: "n10", role: "manager", kind: "lowAttendance", params: { group: "GE-25" }, ago: 1440, read: true, target: { view: "group", id: "GE-25" } },
  ];

  return {
    attendance,
    exams,
    results: buildResults(),
    assignments,
    submissions: [
      { assignmentId: "a3", studentId: "ST-01", text: "My favourite book is The Little Prince. It tells the story of a young traveller who visits different planets. I recommend it because it teaches us about friendship and kindness.", date: "2026-09-08", status: "submitted" },
      { assignmentId: "a1", studentId: "ST-02", text: "Last year I visited a small coastal town with my sister. We have explored the old harbour and visited the lighthouse. I have never seen such an interesting place before. We have tried traditional food and met people from many countries.", date: "2026-09-11", status: "submitted" },
      { assignmentId: "a2", studentId: "ST-03", text: "", fileName: "present-perfect-exercises.pdf", date: "2026-09-11", status: "submitted" },
      { assignmentId: "a4", studentId: "ST-01", text: "Dear friend, I hope you are well! I would love you to visit my city this autumn. We can explore the old town together and try local food. Best wishes!", date: "2026-09-04", status: "reviewed", score: 87, feedback: "A friendly, well-structured letter. Try using a wider range of linking words." },
      { assignmentId: "a4", studentId: "ST-04", text: "Hi! Come and visit me next month. The weather is still warm and the parks are beautiful. See you soon!", date: "2026-09-03", status: "reviewed", score: 74, feedback: "Good invitation. Add more detail about the plans for the visit." },
      { assignmentId: "a5", studentId: "ST-07", text: "My idea is more bicycle lanes. They make the city cleaner and safer, and people can stay healthy.", date: "2026-09-10", status: "submitted" },
    ],
    notices,
    attempt: null,
  };
}
