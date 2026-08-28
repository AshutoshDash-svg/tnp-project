// EduLearn Seed Data
window.EDULEARN_SEED = {
  users: [
    {
      id: "u_trainer_1",
      name: "Dr. Alex Rivera",
      email: "alex@edulearn.com",
      role: "trainer",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      bio: "Senior AI Researcher & Full Stack Architect with 12+ years of industry experience.",
      title: "Lead AI Engineer @ TechCorp"
    },
    {
      id: "u_trainer_2",
      name: "Sarah Jenkins",
      email: "sarah@edulearn.com",
      role: "trainer",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
      bio: "UI/UX Director specializing in Product Design & Micro-interactions.",
      title: "Product Designer & Educator"
    },
    {
      id: "u_student_1",
      name: "Rohan Sharma",
      email: "rohan@student.com",
      role: "student",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80",
      bio: "Aspiring Web Developer & Tech Enthusiast."
    }
  ],
  courses: [
    {
      id: "course_1",
      trainerId: "u_trainer_1",
      trainerName: "Dr. Alex Rivera",
      trainerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      title: "Mastering React 18 & Full-Stack Next.js 14",
      subtitle: "Build high-performance web apps with modern React, Server Components, and Tailwind CSS.",
      category: "Web Development",
      price: 49.99,
      level: "Intermediate",
      rating: 4.9,
      reviewsCount: 328,
      studentsCount: 1420,
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
      badge: "Bestseller",
      updatedAt: "2026-08-15",
      description: "Dive deep into modern front-end development with React 18 and Next.js 14. This course takes you from core fundamentals to advanced server architecture, state management, API design, and deployment.",
      requirements: [
        "Basic knowledge of JavaScript (ES6+)",
        "A computer with Node.js installed",
        "Eagerness to build real-world full-stack web applications"
      ],
      whatYouWillLearn: [
        "Master React 18 Concurrent Features & Server Components",
        "Build scalable Full-Stack applications using Next.js App Router",
        "Implement secure authentication & RESTful / GraphQL APIs",
        "Optimize Web Vitals & deploy to Vercel with CI/CD"
      ],
      modules: [
        {
          id: "m1",
          title: "Module 1: React 18 Core & Modern Architecture",
          lessons: [
            {
              id: "l1_1",
              title: "1.1 Introduction to Modern Web Architecture",
              duration: "12:45",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
              type: "video"
            },
            {
              id: "l1_2",
              title: "1.2 React Hooks Deep Dive (useState, useEffect, useMemo)",
              duration: "18:20",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
              type: "video"
            },
            {
              id: "l1_3",
              title: "1.3 Component Composition & Custom Hooks",
              duration: "15:10",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              type: "video"
            }
          ],
          quiz: {
            id: "q1",
            title: "React 18 Basics Knowledge Check",
            questions: [
              {
                question: "What is the primary benefit of React 18 Concurrent Rendering?",
                options: [
                  "It allows rendering to be interrupted and prioritized",
                  "It replaces virtual DOM with real DOM",
                  "It eliminates the need for useState",
                  "It runs only on the server"
                ],
                answerIndex: 0
              },
              {
                question: "Which hook should be used for expensive computations?",
                options: ["useEffect", "useMemo", "useRef", "useCallback"],
                answerIndex: 1
              }
            ]
          }
        },
        {
          id: "m2",
          title: "Module 2: Next.js App Router & Server Actions",
          lessons: [
            {
              id: "l2_1",
              title: "2.1 App Router vs Pages Router Architecture",
              duration: "22:15",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
              type: "video"
            },
            {
              id: "l2_2",
              title: "2.2 Server Components & Data Fetching Patterns",
              duration: "25:40",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
              type: "video"
            }
          ],
          quiz: {
            id: "q2",
            title: "Next.js Architecture Quiz",
            questions: [
              {
                question: "By default in Next.js App Router, components are:",
                options: ["Client Components", "Server Components", "Static HTML Files", "Redux Stores"],
                answerIndex: 1
              }
            ]
          }
        }
      ]
    },
    {
      id: "course_2",
      trainerId: "u_trainer_1",
      trainerName: "Dr. Alex Rivera",
      trainerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      title: "Practical AI & LLM Application Development",
      subtitle: "Build autonomous AI agents, RAG systems, and custom chatbot apps using Python and OpenAI APIs.",
      category: "Artificial Intelligence",
      price: 69.99,
      level: "All Levels",
      rating: 4.95,
      reviewsCount: 512,
      studentsCount: 2100,
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80",
      badge: "Trending",
      updatedAt: "2026-08-20",
      description: "Learn how to build real-world AI software applications using modern Generative AI tooling, LangChain, Pinecone Vector Databases, and OpenAI/Anthropic APIs.",
      requirements: [
        "Basic Python programming",
        "Understanding of API endpoints"
      ],
      whatYouWillLearn: [
        "Understand Prompt Engineering & Few-shot learning",
        "Build Retrieval Augmented Generation (RAG) pipelines with Vector DBs",
        "Deploy autonomous multi-agent systems with tool use",
        "Integrate AI models directly into modern web apps"
      ],
      modules: [
        {
          id: "m2_1",
          title: "Module 1: Foundations of Generative AI & APIs",
          lessons: [
            {
              id: "l21_1",
              title: "1.1 Demystifying Transformers & Embeddings",
              duration: "16:30",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyplays.mp4",
              type: "video"
            },
            {
              id: "l21_2",
              title: "1.2 Interfacing with OpenAI & Claude APIs",
              duration: "20:00",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
              type: "video"
            }
          ],
          quiz: {
            id: "q21",
            title: "AI API Fundamentals",
            questions: [
              {
                question: "What does RAG stand for in modern AI architecture?",
                options: [
                  "Retrieval Augmented Generation",
                  "Recursive Algorithmic Grid",
                  "Random Access Generator",
                  "Realtime API Gateway"
                ],
                answerIndex: 0
              }
            ]
          }
        }
      ]
    },
    {
      id: "course_3",
      trainerId: "u_trainer_2",
      trainerName: "Sarah Jenkins",
      trainerAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
      title: "UI/UX Design Masterclass: Figma to Interactive Prototypes",
      subtitle: "Craft intuitive user interfaces, design systems, and micro-interactions that captivate users.",
      category: "Design",
      price: 39.99,
      level: "Beginner",
      rating: 4.88,
      reviewsCount: 189,
      studentsCount: 980,
      thumbnail: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
      badge: "Popular",
      updatedAt: "2026-08-10",
      description: "Master modern user interface and user experience design. Learn wireframing, color theory, typography scale, component auto-layout, and interactive prototyping in Figma.",
      requirements: [
        "Figma free account",
        "No prior design experience required"
      ],
      whatYouWillLearn: [
        "Create scalable Design Systems and UI Kits",
        "Master Figma Auto-layout & Component Variants",
        "Conduct User Research & Persona Mapping",
        "Build high-fidelity animated prototypes"
      ],
      modules: [
        {
          id: "m3_1",
          title: "Module 1: Figma Fundamentals & Typography",
          lessons: [
            {
              id: "l31_1",
              title: "1.1 Principles of Visual Hierarchy & Spacing",
              duration: "14:10",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
              type: "video"
            },
            {
              id: "l31_2",
              title: "1.2 Designing Glassmorphic & Dark Mode Interfaces",
              duration: "19:45",
              videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4",
              type: "video"
            }
          ]
        }
      ]
    }
  ],
  enrollments: [
    {
      id: "en_1",
      studentId: "u_student_1",
      courseId: "course_1",
      enrolledAt: "2026-08-22",
      completedLessons: ["l1_1"],
      notes: {
        "l1_1": "React 18 Concurrent mode allows smooth UI rendering without locking the main thread!"
      },
      quizScores: {
        "q1": 100
      }
    }
  ],
  purchases: [
    {
      id: "tx_1001",
      studentId: "u_student_1",
      courseId: "course_1",
      amount: 49.99,
      date: "2026-08-22",
      paymentMethod: "Credit Card ending in 4242",
      status: "Success"
    }
  ]
};
