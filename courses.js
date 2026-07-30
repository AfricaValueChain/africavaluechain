// ============================================================
// COURSE DATA - Add new courses here
// ============================================================
const courses = [
    {
        id: 1,
        title: "The River and Lake Principle",
        subtitle: "Managing Change Without Being Changed",
        category: "Leadership & Change Management",
        price: 150,
        currency: "USD",
        icon: "🌊",
        image: "river-lake.jpg",
        excerpt: "You came to change the organization. But somehow... it changed you. Learn why—and how to stop it.",
        description: `
            <p>You've been hired to drive change. Transform the culture. Modernize the systems. Shake things up.</p>
            <p>You've got the mandate. The budget. The board's backing.</p>
            <p>But something happens along the way. You start thinking like them. Speaking like them. Making the same excuses you once mocked.</p>
            <p><strong>You came to change the organization. But somehow... it changed you.</strong></p>
            <p>There's a reason for this. A pattern. A principle. A law of change that nobody warned you about. Once you understand it, everything changes.</p>
        `,
        whatYouLearn: [
            "Understand the hidden law of change",
            "Master modern change models (Agile, Human-Centric, Dual Operating System)",
            "Six strategies to stay fresh while driving change",
            "East African applications and case studies"
        ],
        modules: [
            {
                number: 1,
                title: "The Geography of Change",
                duration: "60-90 min",
                lessons: [
                    "Why East Africa's water systems hold the key to organizational dynamics",
                    "What happens when a river flows into a lake—and what this means for your career",
                    "The hidden pattern that explains why change agents so often fail",
                    "How to recognize the warning signs before it's too late"
                ]
            },
            {
                number: 2,
                title: "Classical Change Management Models",
                duration: "60-90 min",
                lessons: [
                    "Kurt Lewin's 3-Step Model—and why it's no longer enough",
                    "John Kotter's 8-Step Process—and when it works best",
                    "The ADKAR Model for individual change—and its limitations"
                ]
            },
            {
                number: 3,
                title: "Modern Change Models for Today's Reality",
                duration: "60-90 min",
                lessons: [
                    "The Agile Change Model for continuous, iterative transformation",
                    "The Human-Centric Model that places people at the heart of change",
                    "The Dual Operating System Model for large enterprises",
                    "The Change-Agile Organization Model that builds lasting capability"
                ]
            },
            {
                number: 4,
                title: "Six Strategies to Avoid Being Absorbed",
                duration: "60-90 min",
                lessons: [
                    "Why staying too long in any system is dangerous",
                    "How to create your own current—don't just fight the system",
                    "The power of alliances with other change agents",
                    "How to make change self-sustaining without you"
                ]
            },
            {
                number: 5,
                title: "East African Applications",
                duration: "60-90 min",
                lessons: [
                    "The EAC integration context and what it means for leaders",
                    "The Protocol Trap—and how to escape it",
                    "The Network Challenge—and how to navigate it",
                    "The Culture Clash—and how to bridge it"
                ]
            },
            {
                number: 6,
                title: "Personal Action Planning",
                duration: "60-90 min",
                lessons: [
                    "How to assess your current level of absorption",
                    "How to develop a personal change strategy",
                    "How to build an accountability system",
                    "How to create a 30-day commitment that sticks"
                ]
            }
        ],
        includes: [
            "6 comprehensive modules (6-8 hours total)",
            "Downloadable workbook and strategy cards",
            "Self-assessment tools",
            "Personal action plan template",
            "Certificate of completion",
            "Lifetime access to course materials",
            "Implementation support network"
        ],
        slug: "river-and-lake-principle"  // Used for URL: course.html?course=river-and-lake-principle
    },
    {
        id: 2,
        title: "Carbon Accounting & Reporting",
        subtitle: "Master GHG Protocol with African Context",
        category: "Carbon Accounting",
        price: 150,
        currency: "USD",
        icon: "📊",
        image: "carbon-accounting.jpg",
        excerpt: "Master corporate carbon accounting with practical African examples and ready-to-use templates.",
        description: `
            <p>If you run a business in Africa today, carbon accounting is becoming a business requirement.</p>
            <p>This course will explain what carbon accounting is, why it matters for African businesses specifically, and how you can start without being overwhelmed.</p>
        `,
        whatYouLearn: [
            "Understanding Scope 1, 2 & 3 emissions",
            "GHG Protocol Corporate Standard implementation",
            "Data quality and verification",
            "Reporting and disclosure requirements"
        ],
        modules: [
            {
                number: 1,
                title: "Introduction to Carbon Accounting",
                duration: "45-60 min",
                lessons: [
                    "What is carbon accounting?",
                    "Why it matters for African businesses",
                    "The business case for carbon management"
                ]
            },
            {
                number: 2,
                title: "Understanding the GHG Protocol",
                duration: "60-90 min",
                lessons: [
                    "Scope 1, 2 & 3 explained",
                    "Setting organizational boundaries",
                    "Data collection and management"
                ]
            },
            {
                number: 3,
                title: "Calculating Your Carbon Footprint",
                duration: "60-90 min",
                lessons: [
                    "Activity data and emission factors",
                    "Working with suppliers and partners",
                    "Verification and assurance"
                ]
            }
        ],
        includes: [
            "3 comprehensive modules",
            "GHG Protocol templates and calculators",
            "Case studies and examples",
            "Certificate of completion",
            "Lifetime access"
        ],
        slug: "carbon-accounting"
    }
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

// Get course by slug
function getCourseBySlug(slug) {
    return courses.find(c => c.slug === slug);
}

// Get course by ID
function getCourseById(id) {
    return courses.find(c => c.id === id);
}

// Get all courses
function getAllCourses() {
    return courses;
}

// Get courses by category
function getCoursesByCategory(category) {
    return courses.filter(c => c.category === category);
}

// ============================================================
// ENROLLMENT & ACCESS CONTROL
// ============================================================

// Store enrollment in localStorage
function enrollStudent(courseId, studentEmail) {
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '{}');
    enrollments[studentEmail] = enrollments[studentEmail] || [];
    if (!enrollments[studentEmail].includes(courseId)) {
        enrollments[studentEmail].push(courseId);
    }
    localStorage.setItem('enrollments', JSON.stringify(enrollments));
}

// Check if student has access to a course
function hasAccess(courseId, studentEmail) {
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '{}');
    return enrollments[studentEmail] && enrollments[studentEmail].includes(courseId);
}

// Get enrolled courses for a student
function getEnrolledCourses(studentEmail) {
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '{}');
    const enrolledIds = enrollments[studentEmail] || [];
    return courses.filter(c => enrolledIds.includes(c.id));
}