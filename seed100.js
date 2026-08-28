// Generator for 100 Trainers, 100 Students, Courses, Wallets & MySQL Dump SQL File
(function () {
  const firstNames = ["Aaron", "Abigail", "Adam", "Adrian", "Aiden", "Alan", "Albert", "Alex", "Alexander", "Alexis", "Alice", "Amanda", "Amber", "Amy", "Andrew", "Angela", "Ann", "Anna", "Anthony", "Arthur", "Ashley", "Austin", "Barbara", "Benjamin", "Beverly", "Billy", "Bobby", "Bradley", "Brandon", "Brenda", "Brian", "Brittany", "Bryan", "Carl", "Carol", "Carolyn", "Catherine", "Charles", "Charlotte", "Christian", "Christina", "Christine", "Christopher", "Clara", "Cody", "Daniel", "David", "Debra", "Denise", "Dennis", "Diana", "Donald", "Donna", "Doris", "Douglas", "Dylan", "Edward", "Elizabeth", "Emily", "Emma", "Eric", "Ethan", "Eugene", "Evelyn", "Frances", "Frank", "Gabriel", "Gary", "George", "Gerald", "Gloria", "Grace", "Gregory", "Hannah", "Harold", "Harry", "Heather", "Helen", "Henry", "Jack", "Jacob", "Jacqueline", "James", "Janet", "Janice", "Jason", "Jean", "Jeffrey", "Jennifer", "Jeremy", "Jerry", "Jesse", "Jessica", "Joan", "Joe", "John", "Johnny", "Jonathan", "Jordan", "Jose"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"];

  const categories = ["Web Development", "Artificial Intelligence", "Design", "Data Science", "Business", "Cyber Security", "Cloud Computing"];
  const topicTitles = [
    "Full-Stack Web Development Bootcamp",
    "Mastering Artificial Intelligence & Neural Networks",
    "Modern UI/UX Design & Prototyping Systems",
    "Data Science & Python Machine Learning Specialization",
    "Cloud Architecture & AWS Certified Solutions",
    "Cyber Security, Penetration Testing & Ethical Hacking",
    "Product Management & Agile Business Strategy",
    "React Native Mobile App Engineering",
    "DevOps Automation & Kubernetes Deployment",
    "Algorithmic Trading & Financial Engineering"
  ];

  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80"
  ];

  function generateFullDataset() {
    const users = [];
    const wallets = [];
    const courses = [];
    const enrollments = [];
    const purchases = [];

    // Helper for crypto hash
    const hash = window.EduCrypto ? window.EduCrypto.hashPassword : (s) => 'sha256_' + s;
    const enc = window.EduCrypto ? window.EduCrypto.encrypt : (s) => 'ENC_' + JSON.stringify(s);

    // 1. Generate 100 Trainers
    for (let i = 1; i <= 100; i++) {
      const fname = firstNames[(i - 1) % firstNames.length];
      const lname = lastNames[(i * 3) % lastNames.length];
      const trainerId = `u_trainer_${i}`;

      const user = {
        id: trainerId,
        name: `Prof. ${fname} ${lname}`,
        email: `trainer${i}@edulearn.org`,
        role: "trainer",
        passwordHash: hash(`password_trainer_${i}`),
        encryptedPii: enc({ phone: `+1-555-${100 + i}-${200 + i}`, address: `${i} Industry Way, Tech City` }),
        avatar: avatars[i % avatars.length],
        bio: `Senior Educator and Specialist in ${categories[i % categories.length]} with ${5 + (i % 15)} years experience.`
      };
      users.push(user);

      // Trainer Wallet (Earned fake revenue balance)
      wallets.push({
        id: `wall_trainer_${i}`,
        userId: trainerId,
        balance: (i * 125.50 + 250).toFixed(2),
        currency: 'USD'
      });

      // Generate 1-2 Courses per Trainer
      const courseCount = (i % 2) + 1;
      for (let c = 1; c <= courseCount; c++) {
        const cId = `course_tr_${i}_${c}`;
        const cat = categories[(i + c) % categories.length];
        const titleTopic = topicTitles[(i * 2 + c) % topicTitles.length];
        const price = (29.99 + ((i * 7 + c * 5) % 80)).toFixed(2);

        courses.push({
          id: cId,
          trainerId: trainerId,
          trainerName: user.name,
          trainerAvatar: user.avatar,
          title: `${titleTopic} ${c > 1 ? 'Mastery Part ' + c : ''}`,
          subtitle: `Complete hands-on course covering key industry concepts in ${cat}.`,
          category: cat,
          price: parseFloat(price),
          level: i % 3 === 0 ? "Beginner" : i % 3 === 1 ? "Intermediate" : "Advanced",
          rating: (4.5 + ((i % 5) * 0.1)).toFixed(1),
          reviewsCount: 10 + (i * 3),
          studentsCount: 25 + (i * 4),
          thumbnail: avatars[(i + c) % avatars.length],
          badge: i % 4 === 0 ? "Bestseller" : "Popular",
          updatedAt: "2026-08-28",
          description: `Master ${cat} from scratch with real-world project portfolios, interactive quizzes, and practical code snippets.`,
          whatYouWillLearn: [
            `Understand core foundations of ${cat}`,
            "Build production-ready projects",
            "Pass technical interview questions",
            "Earn a verified completion certificate"
          ],
          modules: [
            {
              id: `m_${cId}_1`,
              title: "Module 1: Foundations & Architecture Setup",
              lessons: [
                {
                  id: `l_${cId}_1_1`,
                  title: "1.1 Introduction & Overview",
                  duration: "11:20",
                  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                  type: "video"
                },
                {
                  id: `l_${cId}_1_2`,
                  title: "1.2 Deep Dive Practical Demo",
                  duration: "18:45",
                  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                  type: "video"
                }
              ],
              quiz: {
                id: `q_${cId}_1`,
                title: "Module 1 Knowledge Assessment",
                questions: [
                  {
                    question: `What is the primary principle of ${cat}?`,
                    options: ["Scalable Architecture", "Single File Structure", "No Testing", "Legacy Code"],
                    answerIndex: 0
                  }
                ]
              }
            }
          ]
        });
      }
    }

    // 2. Generate 100 Students
    for (let j = 1; j <= 100; j++) {
      const fname = firstNames[(j * 2) % firstNames.length];
      const lname = lastNames[(j * 4) % lastNames.length];
      const studentId = `u_student_${j}`;

      const studentUser = {
        id: studentId,
        name: `${fname} ${lname}`,
        email: `student${j}@edulearn.org`,
        role: "student",
        passwordHash: hash(`password_student_${j}`),
        encryptedPii: enc({ phone: `+1-555-${300 + j}-${400 + j}`, address: `${j} Student Ave, Campus City` }),
        avatar: avatars[(j + 2) % avatars.length],
        bio: "Dedicated learner mastering technology and software development skills."
      };
      users.push(studentUser);

      // Student Fake Money Wallet ($500 starting play money)
      const walletBal = (500.00 - ((j * 15) % 350)).toFixed(2);
      wallets.push({
        id: `wall_student_${j}`,
        userId: studentId,
        balance: walletBal,
        currency: 'USD'
      });

      // Sample enrollments and fake transactions for students
      const purchasedCourse = courses[(j * 3) % courses.length];
      if (purchasedCourse) {
        enrollments.push({
          id: `en_${j}_${purchasedCourse.id}`,
          studentId: studentId,
          courseId: purchasedCourse.id,
          enrolledAt: "2026-08-25",
          completedLessons: [`l_${purchasedCourse.id}_1_1`],
          notes: {
            [`l_${purchasedCourse.id}_1_1`]: "Great lesson on architecture principles!"
          },
          quizScores: {
            [`q_${purchasedCourse.id}_1`]: 100
          }
        });

        purchases.push({
          id: `tx_${1000 + j}`,
          studentId: studentId,
          trainerId: purchasedCourse.trainerId,
          courseId: purchasedCourse.id,
          amount: purchasedCourse.price,
          date: "2026-08-25",
          paymentMethod: "EduLearn Virtual Wallet",
          status: "Success"
        });
      }
    }

    return { users, wallets, courses, enrollments, purchases };
  }

  // Generate dataset
  const dataset = generateFullDataset();

  window.EDULEARN_DATASET_100 = dataset;
  console.log("EduLearn 100 Trainer & 100 Student Dataset generated successfully!", dataset);
})();
