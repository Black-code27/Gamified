import { useState, useEffect, useRef, useCallback } from "react";

// ─── GOOGLE FONTS ───────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const LEVELS = [
  { id: 1, name: "Learn Basics", icon: "🎓", color: "#06b6d4", xpRequired: 0, totalXP: 200, description: "Master fundamental concepts and set your foundation", badge: "Rookie Scholar" },
  { id: 2, name: "DSA Practice", icon: "🧩", color: "#8b5cf6", xpRequired: 200, totalXP: 400, description: "Conquer Data Structures and Algorithms like a pro", badge: "DSA Warrior" },
  { id: 3, name: "Build Project", icon: "🚀", color: "#f59e0b", xpRequired: 600, totalXP: 500, description: "Create your first real-world project from scratch", badge: "Project Builder" },
  { id: 4, name: "Create Resume", icon: "📄", color: "#10b981", xpRequired: 1100, totalXP: 300, description: "Craft a stellar resume that gets noticed by recruiters", badge: "Resume Pro" },
  { id: 5, name: "Interview Prep", icon: "🎯", color: "#ef4444", xpRequired: 1400, totalXP: 600, description: "Prepare for technical and HR interview rounds", badge: "Interview Ready" },
  { id: 6, name: "Apply for Jobs", icon: "💼", color: "#f97316", xpRequired: 2000, totalXP: 400, description: "Navigate job portals and apply strategically", badge: "Job Hunter" },
  { id: 7, name: "Placement Ready", icon: "🏆", color: "#fbbf24", xpRequired: 2400, totalXP: 600, description: "You're fully equipped for campus placements!", badge: "Placement Champion" },
];

const TASKS = {
  1: [
    { id: "t1_1", title: "Complete Programming Basics", desc: "Finish 10 basic programming exercises", xp: 30, type: "exercise" },
    { id: "t1_2", title: "Learn HTML & CSS", desc: "Build a simple webpage from scratch", xp: 40, type: "project" },
    { id: "t1_3", title: "Git & GitHub Basics", desc: "Create repo and push your first commit", xp: 30, type: "setup" },
    { id: "t1_4", title: "Read Clean Code Principles", desc: "Study naming, functions, and comments", xp: 25, type: "reading" },
    { id: "t1_5", title: "Join Discord Community", desc: "Introduce yourself in #introductions", xp: 10, type: "community" },
    { id: "t1_6", title: "Set Learning Goal", desc: "Define your 3-month tech goal", xp: 15, type: "planning" },
    { id: "t1_7", title: "Complete Typing Speed Test", desc: "Achieve 50+ WPM typing speed", xp: 20, type: "skill" },
    { id: "t1_8", title: "Watch CS50 Week 0-1", desc: "Harvard's CS fundamentals course", xp: 30, type: "course" },
  ],
  2: [
    { id: "t2_1", title: "Arrays & Strings", desc: "Solve 15 array/string problems on LeetCode", xp: 50, type: "exercise" },
    { id: "t2_2", title: "Linked Lists", desc: "Implement singly and doubly linked lists", xp: 45, type: "implementation" },
    { id: "t2_3", title: "Stacks & Queues", desc: "Solve 10 stack/queue problems", xp: 45, type: "exercise" },
    { id: "t2_4", title: "Binary Search", desc: "Master binary search patterns (10 problems)", xp: 50, type: "exercise" },
    { id: "t2_5", title: "Trees & Graphs", desc: "Implement BFS and DFS traversals", xp: 60, type: "implementation" },
    { id: "t2_6", title: "Dynamic Programming", desc: "Solve 8 classic DP problems", xp: 80, type: "exercise" },
    { id: "t2_7", title: "Mock DSA Interview", desc: "Complete a timed 45-min mock session", xp: 70, type: "interview" },
  ],
  3: [
    { id: "t3_1", title: "Choose Tech Stack", desc: "Decide frontend/backend framework for project", xp: 20, type: "planning" },
    { id: "t3_2", title: "Design Database Schema", desc: "ERD and schema documentation", xp: 40, type: "design" },
    { id: "t3_3", title: "Build Backend API", desc: "Create REST API with 5+ endpoints", xp: 80, type: "development" },
    { id: "t3_4", title: "Build Frontend UI", desc: "Responsive UI with 5+ pages", xp: 80, type: "development" },
    { id: "t3_5", title: "Deploy to Cloud", desc: "Deploy to Vercel/Railway/Render", xp: 60, type: "deployment" },
    { id: "t3_6", title: "Write README", desc: "Professional documentation with screenshots", xp: 40, type: "documentation" },
    { id: "t3_7", title: "Share on GitHub", desc: "Public repo with proper commit history", xp: 30, type: "community" },
    { id: "t3_8", title: "Get 5 Stars on GitHub", desc: "Share with community and get feedback", xp: 50, type: "milestone" },
  ],
  4: [
    { id: "t4_1", title: "Research Resume Templates", desc: "Study 10 ATS-friendly resume formats", xp: 20, type: "research" },
    { id: "t4_2", title: "Write Resume Draft", desc: "1-page resume with all sections", xp: 50, type: "writing" },
    { id: "t4_3", title: "Optimize for ATS", desc: "Include keywords for your target role", xp: 40, type: "optimization" },
    { id: "t4_4", title: "Get 3 Peer Reviews", desc: "Share resume and get feedback", xp: 30, type: "review" },
    { id: "t4_5", title: "Polish LinkedIn Profile", desc: "500+ connections, complete profile", xp: 40, type: "profile" },
    { id: "t4_6", title: "Upload Final Resume", desc: "Upload polished resume to platform", xp: 50, type: "upload" },
    { id: "t4_7", title: "Cover Letter Template", desc: "Write a versatile cover letter", xp: 30, type: "writing" },
  ],
  5: [
    { id: "t5_1", title: "System Design Basics", desc: "Study load balancing, caching, databases", xp: 60, type: "study" },
    { id: "t5_2", title: "OOP Concepts", desc: "Master SOLID principles, design patterns", xp: 50, type: "study" },
    { id: "t5_3", title: "Behavioral Questions", desc: "Prepare 20 STAR-format answers", xp: 40, type: "preparation" },
    { id: "t5_4", title: "Company Research", desc: "Research 10 target companies in depth", xp: 40, type: "research" },
    { id: "t5_5", title: "Mock HR Interview", desc: "30-min HR mock with peer recording", xp: 60, type: "interview" },
    { id: "t5_6", title: "Mock Technical Interview", desc: "60-min coding interview simulation", xp: 80, type: "interview" },
    { id: "t5_7", title: "Salary Negotiation Guide", desc: "Learn negotiation tactics and scripts", xp: 30, type: "study" },
    { id: "t5_8", title: "Final Mock Test", desc: "Full interview simulation (technical + HR)", xp: 100, type: "interview" },
    { id: "t5_9", title: "Review All Weak Areas", desc: "Targeted practice on personal weak spots", xp: 40, type: "review" },
  ],
  6: [
    { id: "t6_1", title: "Set Up Job Trackers", desc: "Organize applications in a spreadsheet", xp: 20, type: "setup" },
    { id: "t6_2", title: "Apply to 20 Companies", desc: "Submit tailored applications", xp: 80, type: "action" },
    { id: "t6_3", title: "Network with Alumni", desc: "Reach out to 10 alumni on LinkedIn", xp: 50, type: "networking" },
    { id: "t6_4", title: "Attend Career Fair", desc: "Visit college or virtual career fair", xp: 40, type: "event" },
    { id: "t6_5", title: "Follow Up on Applications", desc: "Send follow-up emails after 1 week", xp: 30, type: "action" },
    { id: "t6_6", title: "Get 3 Referrals", desc: "Secure referrals from your network", xp: 60, type: "networking" },
    { id: "t6_7", title: "First Interview Scheduled", desc: "Get your first actual interview call", xp: 70, type: "milestone" },
  ],
  7: [
    { id: "t7_1", title: "Ace Technical Round", desc: "Clear tech interview at target company", xp: 100, type: "milestone" },
    { id: "t7_2", title: "Ace HR Round", desc: "Clear HR interview at target company", xp: 80, type: "milestone" },
    { id: "t7_3", title: "Offer Letter Received", desc: "Receive your first job offer", xp: 150, type: "milestone" },
    { id: "t7_4", title: "Background Verification", desc: "Complete all onboarding documents", xp: 40, type: "admin" },
    { id: "t7_5", title: "Mentor 3 Juniors", desc: "Help 3 juniors in their journey", xp: 80, type: "community" },
    { id: "t7_6", title: "Share Placement Story", desc: "Write your success story on platform", xp: 60, type: "community" },
    { id: "t7_7", title: "Join Alumni Network", desc: "Connect with placed seniors", xp: 30, type: "networking" },
    { id: "t7_8", title: "Celebrate & Pay It Forward", desc: "You made it! Help the next batch", xp: 60, type: "milestone" },
  ],
};

const BADGES_DATA = [
  { id: "first_login", name: "First Steps", icon: "👣", desc: "Joined LevelUp Campus", xpThreshold: 0 },
  { id: "streak_3", name: "On Fire", icon: "🔥", desc: "3-day login streak", xpThreshold: 50 },
  { id: "streak_7", name: "Week Warrior", icon: "⚡", desc: "7-day login streak", xpThreshold: 100 },
  { id: "streak_30", name: "Iron Will", icon: "💎", desc: "30-day login streak", xpThreshold: 500 },
  { id: "level_2", name: "DSA Initiate", icon: "🧩", desc: "Reached Level 2", xpThreshold: 200 },
  { id: "level_3", name: "Builder Mode", icon: "🚀", desc: "Reached Level 3", xpThreshold: 600 },
  { id: "level_4", name: "Resume Ninja", icon: "📄", desc: "Reached Level 4", xpThreshold: 1100 },
  { id: "level_5", name: "Interview Beast", icon: "🎯", desc: "Reached Level 5", xpThreshold: 1400 },
  { id: "level_6", name: "Job Hunter", icon: "💼", desc: "Reached Level 6", xpThreshold: 2000 },
  { id: "level_7", name: "Placement God", icon: "🏆", desc: "Reached Level 7", xpThreshold: 2400 },
  { id: "xp_500", name: "XP Hoarder", icon: "⭐", desc: "Earned 500 XP", xpThreshold: 500 },
  { id: "xp_1000", name: "XP Legend", icon: "🌟", desc: "Earned 1000 XP", xpThreshold: 1000 },
  { id: "dsa_master", name: "DSA Master", icon: "🧠", desc: "Completed all DSA tasks", xpThreshold: 600 },
  { id: "helper", name: "Community Hero", icon: "🤝", desc: "Helped 10 users", xpThreshold: 300 },
  { id: "speedrunner", name: "Speed Demon", icon: "💨", desc: "Top 10 fastest progression", xpThreshold: 800 },
];

const LEADERBOARD_DATA = [
  { id: "u1", name: "Aryan Kapoor", college: "IIT Delhi", branch: "CSE", xp: 2850, level: 7, streak: 45, avatar: "AK" },
  { id: "u2", name: "Priya Sharma", college: "NIT Trichy", branch: "ECE", xp: 2640, level: 7, streak: 38, avatar: "PS" },
  { id: "u3", name: "Rahul Mehta", college: "BITS Pilani", branch: "CS", xp: 2490, level: 6, streak: 29, avatar: "RM" },
  { id: "u4", name: "Sneha Patel", college: "VIT Vellore", branch: "CSE", xp: 2280, level: 6, streak: 22, avatar: "SP" },
  { id: "u5", name: "Vikram Singh", college: "IIIT Hyderabad", branch: "CSE", xp: 2100, level: 6, streak: 18, avatar: "VS" },
  { id: "u6", name: "Anjali Nair", college: "DTU Delhi", branch: "IT", xp: 1980, level: 5, streak: 15, avatar: "AN" },
  { id: "u7", name: "Karan Joshi", college: "SRM Chennai", branch: "CSE", xp: 1840, level: 5, streak: 12, avatar: "KJ" },
  { id: "u8", name: "Divya Reddy", college: "Manipal", branch: "CSE", xp: 1720, level: 5, streak: 10, avatar: "DR" },
  { id: "u9", name: "Amit Kumar", college: "KIIT Bhubaneswar", branch: "CSE", xp: 1560, level: 4, streak: 8, avatar: "AKU" },
  { id: "u10", name: "Meera Iyer", college: "PSG College", branch: "IT", xp: 1380, level: 4, streak: 7, avatar: "MI" },
];

const CHAT_MESSAGES = {
  global: [
    { id: 1, user: "Aryan Kapoor", avatar: "AK", level: 7, msg: "Just got placed at Google! LevelUp Campus made it possible 🔥", time: "2m ago", likes: 42 },
    { id: 2, user: "Priya Sharma", avatar: "PS", level: 7, msg: "Congratulations Aryan! 🎉 You deserve it!", time: "3m ago", likes: 18 },
    { id: 3, user: "Rahul Mehta", avatar: "RM", level: 6, msg: "Can anyone recommend good DP resources for Level 2?", time: "5m ago", likes: 5 },
    { id: 4, user: "Sneha Patel", avatar: "SP", level: 6, msg: "@Rahul Try Striver's DP sheet - it's amazing! Covered all patterns", time: "6m ago", likes: 12 },
    { id: 5, user: "Vikram Singh", avatar: "VS", level: 6, msg: "Daily reminder: consistency > intensity. Even 1 hour daily works!", time: "8m ago", likes: 31 },
    { id: 6, user: "Anjali Nair", avatar: "AN", level: 5, msg: "Just unlocked Level 4! Resume writing time 📝", time: "12m ago", likes: 9 },
  ],
  dsa: [
    { id: 1, user: "Karan Joshi", avatar: "KJ", level: 5, msg: "Anyone done the sliding window pattern? I keep getting TLE", time: "1m ago", likes: 3 },
    { id: 2, user: "Aryan Kapoor", avatar: "AK", level: 7, msg: "Use a HashMap to track frequency in O(n). Share your code?", time: "2m ago", likes: 8 },
    { id: 3, user: "Divya Reddy", avatar: "DR", level: 5, msg: "Graph problems are destroying me 😭 Tips?", time: "4m ago", likes: 2 },
    { id: 4, user: "Rahul Mehta", avatar: "RM", level: 6, msg: "Start with BFS/DFS, then topological sort. Practice in that order!", time: "5m ago", likes: 15 },
  ],
  resume: [
    { id: 1, user: "Anjali Nair", avatar: "AN", level: 5, msg: "Should I include a summary section or go straight to experience?", time: "3m ago", likes: 2 },
    { id: 2, user: "Priya Sharma", avatar: "PS", level: 7, msg: "Skip summary if you have strong projects. Let your work speak!", time: "4m ago", likes: 11 },
    { id: 3, user: "Meera Iyer", avatar: "MI", level: 4, msg: "Anyone have a good ATS-friendly template?", time: "6m ago", likes: 4 },
    { id: 4, user: "Sneha Patel", avatar: "SP", level: 6, msg: "Jake's Resume on GitHub is the best! Simple LaTeX template", time: "7m ago", likes: 19 },
  ],
};

const NOTIFICATIONS_DATA = [
  { id: 1, type: "level", title: "Level Unlocked! 🎉", msg: "You've unlocked Level 2: DSA Practice", time: "2 hours ago", read: false },
  { id: 2, type: "badge", title: "Badge Earned! ⭐", msg: "You earned the 'On Fire' badge for 3-day streak", time: "1 day ago", read: false },
  { id: 3, type: "streak", title: "Streak Reminder 🔥", msg: "Don't break your 5-day streak! Complete a task today", time: "3 hours ago", read: true },
  { id: 4, type: "leaderboard", title: "Weekly Results 🏆", msg: "You ranked #8 on the weekly leaderboard! Keep pushing", time: "2 days ago", read: true },
  { id: 5, type: "task", title: "Task Completed ✅", msg: "Great job! You earned 30 XP for 'Git & GitHub Basics'", time: "5 hours ago", read: false },
];

// ─── STYLES ─────────────────────────────────────────────────────────────────
const styles = {
  dark: {
    bg: "#070B14",
    surface: "#0D1321",
    surfaceAlt: "#111827",
    border: "rgba(6,182,212,0.15)",
    borderGlow: "rgba(6,182,212,0.4)",
    text: "#E2E8F0",
    textMuted: "#64748B",
    textSub: "#94A3B8",
    cyan: "#06B6D4",
    violet: "#7C3AED",
    gold: "#F59E0B",
    green: "#10B981",
    red: "#EF4444",
    pink: "#EC4899",
  }
};

const s = styles.dark;

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${s.bg}; color: ${s.text}; font-family: 'Sora', sans-serif; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${s.surface}; }
  ::-webkit-scrollbar-thumb { background: ${s.cyan}33; border-radius: 10px; }
  ::-webkit-scrollbar-thumb:hover { background: ${s.cyan}66; }

  .orbitron { font-family: 'Orbitron', monospace; }
  .mono { font-family: 'JetBrains Mono', monospace; }

  @keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 20px ${s.cyan}40, 0 0 40px ${s.cyan}20; }
    50% { box-shadow: 0 0 30px ${s.cyan}70, 0 0 60px ${s.cyan}40; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }
  @keyframes slideInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes confetti-fall {
    0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(600px) rotate(720deg); opacity: 0; }
  }
  @keyframes xp-bar-fill {
    from { width: 0%; }
    to { width: var(--target-width); }
  }
  @keyframes badge-pop {
    0% { transform: scale(0) rotate(-15deg); opacity: 0; }
    60% { transform: scale(1.15) rotate(5deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes level-unlock {
    0% { transform: scale(0.5); opacity: 0; filter: blur(10px); }
    50% { transform: scale(1.1); opacity: 1; filter: blur(0); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes number-tick {
    from { transform: translateY(10px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes ping {
    75%, 100% { transform: scale(2); opacity: 0; }
  }
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  .card-glass {
    background: linear-gradient(135deg, rgba(13,19,33,0.9) 0%, rgba(17,24,39,0.8) 100%);
    border: 1px solid ${s.border};
    backdrop-filter: blur(12px);
  }
  .card-glass:hover {
    border-color: ${s.borderGlow};
    box-shadow: 0 0 30px ${s.cyan}15;
  }
  .btn-primary {
    background: linear-gradient(135deg, ${s.cyan} 0%, #0284C7 100%);
    color: white;
    border: none;
    cursor: pointer;
    font-family: 'Sora', sans-serif;
    font-weight: 600;
    transition: all 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 25px ${s.cyan}50;
  }
  .btn-ghost {
    background: transparent;
    color: ${s.textSub};
    border: 1px solid ${s.border};
    cursor: pointer;
    font-family: 'Sora', sans-serif;
    transition: all 0.2s;
  }
  .btn-ghost:hover {
    border-color: ${s.cyan};
    color: ${s.cyan};
    background: ${s.cyan}10;
  }
  .glow-cyan { box-shadow: 0 0 20px ${s.cyan}40; }
  .glow-violet { box-shadow: 0 0 20px ${s.violet}40; }
  .glow-gold { box-shadow: 0 0 20px ${s.gold}40; }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 16px; border-radius: 12px;
    cursor: pointer; transition: all 0.2s;
    color: ${s.textMuted}; font-weight: 500; font-size: 14px;
  }
  .nav-item:hover { background: ${s.cyan}10; color: ${s.cyan}; }
  .nav-item.active {
    background: linear-gradient(135deg, ${s.cyan}20, ${s.violet}10);
    color: ${s.cyan};
    border-left: 3px solid ${s.cyan};
  }
  .task-card { transition: all 0.2s; }
  .task-card:hover { transform: translateY(-2px); }
  .level-card { transition: all 0.25s; cursor: pointer; }
  .level-card:hover { transform: translateY(-4px); }
  .progress-bar-fill {
    height: 100%;
    border-radius: 100px;
    transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .shimmer-text {
    background: linear-gradient(90deg, ${s.cyan}, #fff, ${s.cyan});
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 3s linear infinite;
  }
  .confetti-piece {
    position: fixed;
    width: 10px;
    height: 10px;
    pointer-events: none;
    z-index: 9999;
    border-radius: 2px;
    animation: confetti-fall linear forwards;
  }
  input, textarea {
    font-family: 'Sora', sans-serif;
    outline: none;
  }
  input:focus, textarea:focus {
    border-color: ${s.cyan} !important;
    box-shadow: 0 0 0 3px ${s.cyan}20;
  }
  .stat-card {
    background: linear-gradient(135deg, rgba(13,19,33,0.9), rgba(17,24,39,0.6));
    border: 1px solid ${s.border};
    border-radius: 16px;
    padding: 20px;
    transition: all 0.2s;
  }
  .stat-card:hover {
    border-color: ${s.borderGlow};
    transform: translateY(-2px);
  }
  .badge-earned { animation: badge-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  .animate-slideUp { animation: slideInUp 0.4s ease forwards; }
  .animate-fadeIn { animation: fadeIn 0.3s ease forwards; }
  .chat-message { animation: slideInLeft 0.3s ease forwards; }
  .leader-row { transition: all 0.2s; }
  .leader-row:hover { background: ${s.cyan}08; }
  select {
    font-family: 'Sora', sans-serif;
    background: ${s.surface};
    color: ${s.text};
    border: 1px solid ${s.border};
    border-radius: 8px;
    padding: 8px 12px;
    outline: none;
    cursor: pointer;
  }
  select:focus { border-color: ${s.cyan}; }

  .hexagon {
    clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);
  }
  .notification-dot {
    width: 8px; height: 8px;
    background: ${s.red};
    border-radius: 50%;
    position: absolute; top: -2px; right: -2px;
    animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
`;

// ─── CONFETTI ────────────────────────────────────────────────────────────────
const Confetti = ({ active, onDone }) => {
  const [pieces, setPieces] = useState([]);
  useEffect(() => {
    if (!active) return;
    const colors = ["#06B6D4", "#7C3AED", "#F59E0B", "#10B981", "#EF4444", "#EC4899", "#FFFFFF"];
    const newPieces = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 2 + Math.random() * 2,
      delay: Math.random() * 1,
      size: 6 + Math.random() * 10,
      shape: Math.random() > 0.5 ? "0" : "50%",
    }));
    setPieces(newPieces);
    const t = setTimeout(() => { setPieces([]); onDone?.(); }, 4000);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <>
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: `${p.x}%`, top: "-10px",
          background: p.color,
          width: p.size, height: p.size,
          borderRadius: p.shape,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
        }} />
      ))}
    </>
  );
};

// ─── XP BAR ──────────────────────────────────────────────────────────────────
const XPBar = ({ current, max, color = s.cyan, height = 8, showLabel = true }) => {
  const pct = Math.min(100, (current / max) * 100);
  return (
    <div>
      {showLabel && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12, color: s.textMuted }}>
          <span>{current.toLocaleString()} XP</span>
          <span>{max.toLocaleString()} XP</span>
        </div>
      )}
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, overflow: "hidden", height }}>
        <div className="progress-bar-fill" style={{
          width: `${pct}%`,
          background: `linear-gradient(90deg, ${color}, ${color}BB)`,
          boxShadow: `0 0 10px ${color}60`,
        }} />
      </div>
    </div>
  );
};

// ─── AUTH SCREEN ─────────────────────────────────────────────────────────────
const AuthScreen = ({ onAuth }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", college: "", branch: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const branches = ["CSE", "ECE", "EEE", "IT", "ME", "CE", "AI/ML", "Data Science", "Other"];

  const handleSubmit = () => {
    setErr("");
    if (!form.email || !form.password) { setErr("Please fill all required fields"); return; }
    if (mode === "signup" && !form.name) { setErr("Name is required"); return; }
    setLoading(true);
    setTimeout(() => {
      const user = {
        id: "me", name: form.name || "Ravi Kumar", email: form.email,
        college: form.college || "IIT Bombay", branch: form.branch || "CSE",
        xp: 145, level: 1, streak: 5, joinedAt: new Date().toISOString(),
        completedTasks: ["t1_1", "t1_5"],
        badges: ["first_login", "streak_3"],
        notifications: 3,
      };
      localStorage.setItem("luc_user", JSON.stringify(user));
      setLoading(false);
      onAuth(user);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: s.bg, position: "relative", overflow: "hidden" }}>
      {/* Background grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${s.cyan}08 1px, transparent 1px), linear-gradient(90deg, ${s.cyan}08 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "20%", left: "15%", width: 300, height: 300, background: `radial-gradient(circle, ${s.cyan}15 0%, transparent 70%)`, borderRadius: "50%" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "15%", width: 400, height: 400, background: `radial-gradient(circle, ${s.violet}15 0%, transparent 70%)`, borderRadius: "50%" }} />

      <div style={{ width: "100%", maxWidth: 440, padding: "0 20px", position: "relative", animation: "slideInUp 0.5s ease" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 70, height: 70, margin: "0 auto 16px", background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, boxShadow: `0 0 40px ${s.cyan}50` }}>
            🎮
          </div>
          <h1 className="orbitron" style={{ fontSize: 24, fontWeight: 900, color: s.text, letterSpacing: 2 }}>LEVELUP</h1>
          <p className="orbitron" style={{ fontSize: 11, color: s.cyan, letterSpacing: 4 }}>CAMPUS</p>
          <p style={{ color: s.textMuted, fontSize: 13, marginTop: 8 }}>Your gamified college placement journey</p>
        </div>

        <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 20, padding: 32, backdropFilter: "blur(20px)" }}>
          {/* Toggle */}
          <div style={{ display: "flex", background: s.bg, borderRadius: 12, padding: 4, marginBottom: 28 }}>
            {["login", "signup"].map(m => (
              <button key={m} onClick={() => { setMode(m); setErr(""); }} style={{
                flex: 1, padding: "8px 0", borderRadius: 9, border: "none", cursor: "pointer",
                background: mode === m ? `linear-gradient(135deg, ${s.cyan}, ${s.violet})` : "transparent",
                color: mode === m ? "white" : s.textMuted, fontWeight: 600, fontSize: 13, textTransform: "capitalize",
                transition: "all 0.2s", fontFamily: "'Sora', sans-serif",
              }}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <>
                <Input label="Full Name *" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="Ravi Kumar" icon="👤" />
                <Input label="College" value={form.college} onChange={v => setForm(f => ({ ...f, college: v }))} placeholder="IIT Bombay" icon="🏛️" />
                <div>
                  <label style={{ fontSize: 12, color: s.textMuted, display: "block", marginBottom: 6 }}>Branch</label>
                  <select value={form.branch} onChange={e => setForm(f => ({ ...f, branch: e.target.value }))} style={{ width: "100%", padding: "10px 14px" }}>
                    <option value="">Select Branch</option>
                    {branches.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </>
            )}
            <Input label="Email *" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} placeholder="you@college.edu" icon="✉️" type="email" />
            <Input label="Password *" value={form.password} onChange={v => setForm(f => ({ ...f, password: v }))} placeholder="••••••••" icon="🔒" type="password" />
          </div>

          {err && <div style={{ background: `${s.red}15`, border: `1px solid ${s.red}40`, borderRadius: 8, padding: "10px 14px", marginTop: 14, color: s.red, fontSize: 13 }}>{err}</div>}

          <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{
            width: "100%", padding: "14px", borderRadius: 12, fontSize: 15, marginTop: 20,
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? "🔄 Authenticating..." : mode === "login" ? "🚀 Launch My Journey" : "🎮 Create Account"}
          </button>

          {mode === "login" && (
            <button onClick={() => handleSubmit()} style={{ width: "100%", background: "transparent", border: `1px dashed ${s.border}`, borderRadius: 12, padding: "10px", marginTop: 10, color: s.textMuted, fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
              👀 Try Demo Account
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange, placeholder, icon, type = "text" }) => (
  <div>
    <label style={{ fontSize: 12, color: s.textMuted, display: "block", marginBottom: 6 }}>{label}</label>
    <div style={{ position: "relative" }}>
      <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>{icon}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "10px 12px 10px 36px", color: s.text, fontSize: 14, transition: "all 0.2s" }} />
    </div>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [confetti, setConfetti] = useState(false);
  const [toast, setToast] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_DATA);
  const [completedTasks, setCompletedTasks] = useState(["t1_1", "t1_5"]);
  const [unreadCount, setUnreadCount] = useState(3);

  useEffect(() => {
    const stored = localStorage.getItem("luc_user");
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      setCompletedTasks(u.completedTasks || []);
    }
  }, []);

  useEffect(() => {
    setUnreadCount(notifications.filter(n => !n.read).length);
  }, [notifications]);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const earnXP = useCallback((amount, taskId) => {
    setUser(u => {
      if (!u) return u;
      const newXP = u.xp + amount;
      const newCompleted = [...completedTasks, taskId];
      setCompletedTasks(newCompleted);

      // Check level up
      const oldLevel = LEVELS.reduce((l, lv) => u.xp >= lv.xpRequired ? lv : l, LEVELS[0]);
      const newLevel = LEVELS.reduce((l, lv) => newXP >= lv.xpRequired ? lv : l, LEVELS[0]);

      if (newLevel.id > oldLevel.id) {
        setTimeout(() => { setConfetti(true); showToast(`🎉 LEVEL UP! You reached Level ${newLevel.id}: ${newLevel.name}!`, "level"); }, 300);
        setNotifications(ns => [{ id: Date.now(), type: "level", title: `Level ${newLevel.id} Unlocked!`, msg: `You've unlocked ${newLevel.name}`, time: "just now", read: false }, ...ns]);
      } else {
        showToast(`+${amount} XP earned! 🌟`, "xp");
      }

      const updated = { ...u, xp: newXP, level: newLevel.id, completedTasks: newCompleted };
      localStorage.setItem("luc_user", JSON.stringify(updated));
      return updated;
    });
  }, [completedTasks, showToast]);

  const handleAuth = useCallback((u) => {
    setUser(u);
    setCompletedTasks(u.completedTasks || []);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("luc_user");
    setUser(null);
    setPage("dashboard");
  };

  if (!user) return (
    <>
      <style>{globalCSS}</style>
      <FontLoader />
      <AuthScreen onAuth={handleAuth} />
    </>
  );

  const currentLevel = LEVELS.reduce((l, lv) => user.xp >= lv.xpRequired ? lv : l, LEVELS[0]);
  const nextLevel = LEVELS[currentLevel.id] || null;
  const levelXP = user.xp - currentLevel.xpRequired;
  const levelXPNeeded = nextLevel ? nextLevel.xpRequired - currentLevel.xpRequired : currentLevel.totalXP;

  const navItems = [
    { id: "dashboard", icon: "⚡", label: "Dashboard" },
    { id: "levels", icon: "🗺️", label: "Level Map" },
    { id: "tasks", icon: "✅", label: "My Missions" },
    { id: "leaderboard", icon: "🏆", label: "Leaderboard" },
    { id: "community", icon: "💬", label: "Community" },
    { id: "profile", icon: "👤", label: "Profile" },
    { id: "admin", icon: "🛡️", label: "Admin Panel" },
  ];

  return (
    <>
      <style>{globalCSS}</style>
      <FontLoader />
      <Confetti active={confetti} onDone={() => setConfetti(false)} />

      {/* TOAST */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 9998,
          background: toast.type === "level" ? `linear-gradient(135deg, ${s.violet}, ${s.cyan})` : s.surface,
          border: `1px solid ${toast.type === "xp" ? s.gold : s.cyan}`,
          borderRadius: 14, padding: "14px 20px", color: s.text,
          fontWeight: 600, fontSize: 14, boxShadow: `0 10px 40px rgba(0,0,0,0.5)`,
          animation: "slideInUp 0.3s ease",
          maxWidth: 320,
        }}>
          {toast.msg}
        </div>
      )}

      {/* NOTIFICATION PANEL */}
      {notifOpen && (
        <div style={{ position: "fixed", top: 0, right: 0, width: 360, height: "100vh", background: s.surface, borderLeft: `1px solid ${s.border}`, zIndex: 1000, display: "flex", flexDirection: "column", animation: "slideInUp 0.3s ease" }}>
          <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${s.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ color: s.text, fontWeight: 700 }}>Notifications</h3>
            <button onClick={() => setNotifOpen(false)} style={{ background: "transparent", border: "none", color: s.textMuted, fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
            {notifications.map(n => (
              <div key={n.id} onClick={() => {
                setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x));
              }} style={{ padding: "14px", background: n.read ? "transparent" : `${s.cyan}08`, border: `1px solid ${n.read ? s.border : s.borderGlow}`, borderRadius: 12, marginBottom: 10, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ fontSize: 24 }}>
                    {n.type === "level" ? "🎉" : n.type === "badge" ? "⭐" : n.type === "streak" ? "🔥" : n.type === "leaderboard" ? "🏆" : "✅"}
                  </div>
                  <div>
                    <p style={{ color: s.text, fontWeight: 600, fontSize: 13 }}>{n.title}</p>
                    <p style={{ color: s.textMuted, fontSize: 12, marginTop: 2 }}>{n.msg}</p>
                    <p style={{ color: s.textSub, fontSize: 11, marginTop: 4 }}>{n.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* SIDEBAR */}
        <div style={{
          width: sidebarOpen ? 240 : 70, background: s.surface, borderRight: `1px solid ${s.border}`,
          display: "flex", flexDirection: "column", flexShrink: 0, transition: "width 0.3s ease",
          position: "sticky", top: 0, height: "100vh", zIndex: 100,
        }}>
          {/* Logo */}
          <div style={{ padding: sidebarOpen ? "20px 20px 16px" : "20px 10px 16px", borderBottom: `1px solid ${s.border}`, cursor: "pointer" }} onClick={() => setSidebarOpen(o => !o)}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, boxShadow: `0 0 20px ${s.cyan}40` }}>🎮</div>
              {sidebarOpen && <div>
                <div className="orbitron" style={{ fontSize: 13, fontWeight: 900, color: s.text, letterSpacing: 1 }}>LEVELUP</div>
                <div className="orbitron" style={{ fontSize: 8, color: s.cyan, letterSpacing: 3 }}>CAMPUS</div>
              </div>}
            </div>
          </div>

          {/* User mini */}
          {sidebarOpen && (
            <div style={{ padding: "14px 16px", borderBottom: `1px solid ${s.border}`, background: `${s.cyan}08` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                  {user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
                </div>
                <div style={{ overflow: "hidden" }}>
                  <p style={{ color: s.text, fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</p>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 10, background: `${currentLevel.color}20`, color: currentLevel.color, padding: "1px 7px", borderRadius: 10, fontWeight: 600 }}>Lv.{currentLevel.id}</span>
                    <span style={{ fontSize: 11, color: s.gold }}>⭐ {user.xp.toLocaleString()} XP</span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <XPBar current={levelXP} max={levelXPNeeded} color={currentLevel.color} height={4} showLabel={false} />
              </div>
            </div>
          )}

          {/* Nav */}
          <nav style={{ flex: 1, padding: "12px 10px", overflow: "auto" }}>
            {navItems.map(item => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}
                style={{ justifyContent: sidebarOpen ? "flex-start" : "center" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </div>
            ))}
          </nav>

          {/* Bottom */}
          <div style={{ padding: "12px 10px", borderTop: `1px solid ${s.border}` }}>
            <div className="nav-item" onClick={handleLogout} style={{ justifyContent: sidebarOpen ? "flex-start" : "center", color: s.red }}>
              <span style={{ fontSize: 18 }}>🚪</span>
              {sidebarOpen && <span>Sign Out</span>}
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, overflow: "auto" }}>
          {/* TOPBAR */}
          <div style={{ position: "sticky", top: 0, zIndex: 50, background: `${s.bg}EE`, backdropFilter: "blur(20px)", borderBottom: `1px solid ${s.border}`, padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ color: s.text, fontWeight: 700, fontSize: 18 }}>
                {navItems.find(n => n.id === page)?.icon} {navItems.find(n => n.id === page)?.label}
              </h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Streak */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: `${s.gold}15`, border: `1px solid ${s.gold}40`, borderRadius: 20, padding: "6px 14px" }}>
                <span>🔥</span>
                <span style={{ color: s.gold, fontWeight: 700, fontSize: 14 }}>{user.streak} day streak</span>
              </div>
              {/* XP */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: `${s.cyan}15`, border: `1px solid ${s.cyan}40`, borderRadius: 20, padding: "6px 14px" }}>
                <span>⭐</span>
                <span style={{ color: s.cyan, fontWeight: 700, fontSize: 14 }}>{user.xp.toLocaleString()} XP</span>
              </div>
              {/* Notifications */}
              <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setNotifOpen(o => !o)}>
                <div style={{ width: 40, height: 40, background: s.surface, border: `1px solid ${s.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔔</div>
                {unreadCount > 0 && <div style={{ position: "absolute", top: -4, right: -4, background: s.red, color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unreadCount}</div>}
              </div>
            </div>
          </div>

          {/* PAGE CONTENT */}
          <div style={{ padding: "28px", minHeight: "calc(100vh - 70px)" }} className="animate-fadeIn">
            {page === "dashboard" && <Dashboard user={user} completedTasks={completedTasks} earnXP={earnXP} setPage={setPage} currentLevel={currentLevel} nextLevel={nextLevel} levelXP={levelXP} levelXPNeeded={levelXPNeeded} />}
            {page === "levels" && <LevelMap user={user} completedTasks={completedTasks} earnXP={earnXP} currentLevel={currentLevel} />}
            {page === "tasks" && <TasksPage user={user} completedTasks={completedTasks} earnXP={earnXP} currentLevel={currentLevel} />}
            {page === "leaderboard" && <Leaderboard user={user} />}
            {page === "community" && <Community user={user} />}
            {page === "profile" && <Profile user={user} completedTasks={completedTasks} currentLevel={currentLevel} />}
            {page === "admin" && <AdminPanel />}
          </div>
        </div>
      </div>
    </>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ user, completedTasks, earnXP, setPage, currentLevel, nextLevel, levelXP, levelXPNeeded }) => {
  const [animIn, setAnimIn] = useState(false);
  useEffect(() => { setTimeout(() => setAnimIn(true), 100); }, []);

  const totalTasks = Object.values(TASKS).flat().length;
  const completedCount = completedTasks.length;
  const currentLevelTasks = TASKS[currentLevel.id] || [];
  const currentLevelCompleted = completedTasks.filter(t => currentLevelTasks.some(task => task.id === t)).length;

  const stats = [
    { label: "Total XP", value: user.xp.toLocaleString(), icon: "⭐", color: s.gold, sub: "Experience Points" },
    { label: "Current Level", value: currentLevel.id, icon: currentLevel.icon, color: currentLevel.color, sub: currentLevel.name },
    { label: "Day Streak", value: user.streak, icon: "🔥", color: "#EF4444", sub: "Keep it going!" },
    { label: "Tasks Done", value: completedCount, icon: "✅", color: s.green, sub: `of ${totalTasks} total` },
  ];

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{ background: `linear-gradient(135deg, ${s.violet}30 0%, ${s.cyan}20 50%, ${s.surface} 100%)`, border: `1px solid ${s.border}`, borderRadius: 20, padding: "28px 32px", marginBottom: 28, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 200, height: 200, background: `radial-gradient(circle, ${s.cyan}20, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -20, left: 200, width: 150, height: 150, background: `radial-gradient(circle, ${s.violet}20, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 70, height: 70, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: `0 0 30px ${s.cyan}50`, flexShrink: 0 }}>
            {user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p style={{ color: s.textMuted, fontSize: 13 }}>Welcome back,</p>
            <h1 style={{ color: s.text, fontSize: 26, fontWeight: 700 }}>{user.name} 👋</h1>
            <div style={{ display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, background: `${currentLevel.color}20`, color: currentLevel.color, padding: "3px 12px", borderRadius: 20, fontWeight: 600 }}>{currentLevel.icon} Level {currentLevel.id}: {currentLevel.name}</span>
              <span style={{ fontSize: 12, background: `${s.gold}15`, color: s.gold, padding: "3px 12px", borderRadius: 20 }}>{user.college}</span>
              <span style={{ fontSize: 12, background: `${s.violet}20`, color: "#A78BFA", padding: "3px 12px", borderRadius: 20 }}>{user.branch}</span>
            </div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
            {nextLevel && <span style={{ fontSize: 12, color: s.textMuted }}>Next: {nextLevel.name}</span>}
            <div style={{ width: 180 }}>
              <XPBar current={levelXP} max={levelXPNeeded} color={currentLevel.color} height={10} showLabel={true} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map((stat, i) => (
          <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 42, height: 42, background: `${stat.color}15`, border: `1px solid ${stat.color}30`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{stat.icon}</div>
              <div style={{ width: 8, height: 8, background: stat.color, borderRadius: "50%", marginTop: 4, boxShadow: `0 0 8px ${stat.color}` }} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color, fontFamily: "'Orbitron', monospace", letterSpacing: 1 }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: s.textMuted, marginTop: 2 }}>{stat.label}</div>
            <div style={{ fontSize: 11, color: s.textSub, marginTop: 1 }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
        {/* LEFT: Current Level Progress + Upcoming Tasks */}
        <div>
          {/* Level Progress */}
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 24, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ color: s.text, fontWeight: 700, fontSize: 16 }}>🗺️ Current Level Progress</h3>
              <button onClick={() => setPage("levels")} style={{ background: `${s.cyan}15`, color: s.cyan, border: `1px solid ${s.cyan}30`, borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>View Map →</button>
            </div>
            {/* Level cards row */}
            <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
              {LEVELS.map(lv => {
                const unlocked = user.xp >= lv.xpRequired;
                const isCurrent = lv.id === currentLevel.id;
                return (
                  <div key={lv.id} style={{
                    flexShrink: 0, width: 100, background: isCurrent ? `${lv.color}15` : unlocked ? `${s.green}08` : `${s.border}30`,
                    border: `1px solid ${isCurrent ? lv.color + "60" : unlocked ? s.green + "30" : s.border}`,
                    borderRadius: 12, padding: "12px 8px", textAlign: "center",
                    opacity: unlocked ? 1 : 0.5,
                  }}>
                    <div style={{ fontSize: 22 }}>{unlocked ? lv.icon : "🔒"}</div>
                    <div style={{ fontSize: 10, color: isCurrent ? lv.color : unlocked ? s.green : s.textMuted, fontWeight: 600, marginTop: 4 }}>Lv.{lv.id}</div>
                    <div style={{ fontSize: 10, color: s.textMuted, marginTop: 2, lineHeight: 1.3 }}>{lv.name}</div>
                    {isCurrent && <div style={{ width: "100%", height: 2, background: `${lv.color}30`, borderRadius: 1, marginTop: 8 }}>
                      <div style={{ width: `${Math.min(100, (currentLevelCompleted / currentLevelTasks.length) * 100)}%`, height: "100%", background: lv.color, borderRadius: 1, transition: "width 1s ease" }} />
                    </div>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ color: s.text, fontWeight: 700, fontSize: 16 }}>🎯 Active Missions</h3>
              <button onClick={() => setPage("tasks")} style={{ background: `${s.violet}15`, color: "#A78BFA", border: `1px solid ${s.violet}30`, borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>All Tasks →</button>
            </div>
            {currentLevelTasks.slice(0, 4).map(task => {
              const done = completedTasks.includes(task.id);
              return (
                <div key={task.id} className="task-card" style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "14px", borderRadius: 12, marginBottom: 10,
                  background: done ? `${s.green}08` : `${s.surfaceAlt}`,
                  border: `1px solid ${done ? s.green + "30" : s.border}`,
                }}>
                  <div style={{ width: 36, height: 36, background: done ? `${s.green}20` : `${s.cyan}15`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                    {done ? "✅" : taskTypeIcon(task.type)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: done ? s.textMuted : s.text, fontWeight: 600, fontSize: 14, textDecoration: done ? "line-through" : "none" }}>{task.title}</p>
                    <p style={{ color: s.textMuted, fontSize: 12, marginTop: 2 }}>{task.desc}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ background: `${s.gold}15`, color: s.gold, padding: "3px 10px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>+{task.xp} XP</span>
                    {!done && <button onClick={() => earnXP(task.xp, task.id)} className="btn-primary" style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12 }}>Complete</button>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Leaderboard preview + Badges */}
        <div>
          {/* Mini Leaderboard */}
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 20, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ color: s.text, fontWeight: 700, fontSize: 15 }}>🏆 Top Players</h3>
              <button onClick={() => setPage("leaderboard")} style={{ background: "transparent", color: s.cyan, border: "none", fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>Full board →</button>
            </div>
            {LEADERBOARD_DATA.slice(0, 5).map((u, i) => (
              <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 8px", borderRadius: 10, marginBottom: 6, background: i === 0 ? `${s.gold}08` : "transparent", border: `1px solid ${i < 3 ? (i === 0 ? s.gold + "30" : i === 1 ? "#C0C0C040" : "#CD7F3240") : "transparent"}` }}>
                <div style={{ width: 22, textAlign: "center", fontSize: i < 3 ? 16 : 13, fontWeight: 700, color: i === 0 ? s.gold : i === 1 ? "#C0C0C0" : i === 2 ? "#CD7F32" : s.textMuted }}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                </div>
                <div style={{ width: 30, height: 30, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{u.avatar}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ color: s.text, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                  <p style={{ color: s.textMuted, fontSize: 11 }}>{u.college}</p>
                </div>
                <span style={{ color: s.gold, fontWeight: 700, fontSize: 13 }}>{u.xp.toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 20 }}>
            <h3 style={{ color: s.text, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>🎖️ Your Badges</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {BADGES_DATA.slice(0, 9).map(badge => {
                const earned = user.xp >= badge.xpThreshold;
                return (
                  <div key={badge.id} title={badge.desc} style={{
                    background: earned ? `${s.gold}10` : `${s.border}20`,
                    border: `1px solid ${earned ? s.gold + "40" : s.border}`,
                    borderRadius: 12, padding: "12px 8px", textAlign: "center",
                    opacity: earned ? 1 : 0.4, cursor: "pointer", transition: "all 0.2s",
                    filter: earned ? "none" : "grayscale(1)",
                  }}>
                    <div style={{ fontSize: 24 }}>{badge.icon}</div>
                    <div style={{ fontSize: 9, color: earned ? s.gold : s.textMuted, fontWeight: 600, marginTop: 4, lineHeight: 1.3 }}>{badge.name}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const taskTypeIcon = (type) => {
  const icons = { exercise: "💪", project: "🚀", setup: "⚙️", reading: "📖", community: "👥", planning: "🗓️", skill: "🎯", course: "🎓", implementation: "💻", interview: "🎤", design: "🎨", development: "⚡", deployment: "☁️", documentation: "📝", upload: "📤", research: "🔍", writing: "✍️", optimization: "🔧", review: "👁️", profile: "👤", study: "📚", preparation: "🛡️", action: "▶️", networking: "🤝", event: "📅", milestone: "🏅", admin: "📋" };
  return icons[type] || "📌";
};

// ─── LEVEL MAP ────────────────────────────────────────────────────────────────
const LevelMap = ({ user, completedTasks, earnXP, currentLevel }) => {
  const [selected, setSelected] = useState(null);
  const [unlockAnim, setUnlockAnim] = useState(null);

  return (
    <div>
      <p style={{ color: s.textMuted, marginBottom: 24, fontSize: 14 }}>Your journey from learner to placement champion. Complete missions to unlock new levels.</p>

      {/* Path visualization */}
      <div style={{ position: "relative" }}>
        {/* Connection line */}
        <div style={{ position: "absolute", left: 42, top: 80, bottom: 80, width: 2, background: `linear-gradient(to bottom, ${s.cyan}60, ${s.violet}60)`, zIndex: 0 }} />

        {LEVELS.map((lv, idx) => {
          const unlocked = user.xp >= lv.xpRequired;
          const isCurrent = lv.id === currentLevel.id;
          const lvTasks = TASKS[lv.id] || [];
          const lvCompleted = completedTasks.filter(t => lvTasks.some(task => task.id === t)).length;
          const pct = lvTasks.length > 0 ? (lvCompleted / lvTasks.length) * 100 : 0;
          const isSelected = selected === lv.id;

          return (
            <div key={lv.id} style={{ position: "relative", zIndex: 1, marginBottom: 16 }} className="animate-slideUp" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="level-card card-glass" onClick={() => setSelected(isSelected ? null : lv.id)} style={{
                borderRadius: 18, padding: "20px 24px",
                border: `1px solid ${isCurrent ? lv.color + "80" : unlocked ? lv.color + "30" : s.border}`,
                background: isCurrent ? `linear-gradient(135deg, ${lv.color}10, ${s.surface})` : s.surface,
                boxShadow: isCurrent ? `0 0 30px ${lv.color}20, inset 0 0 30px ${lv.color}05` : "none",
                opacity: unlocked ? 1 : 0.65,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  {/* Level icon */}
                  <div style={{
                    width: 70, height: 70, background: unlocked ? `linear-gradient(135deg, ${lv.color}30, ${lv.color}10)` : "rgba(255,255,255,0.05)",
                    border: `2px solid ${unlocked ? lv.color + "60" : s.border}`,
                    borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, boxShadow: unlocked ? `0 0 20px ${lv.color}30` : "none",
                    animation: isCurrent ? "glow-pulse 2s infinite" : "none",
                  }}>
                    <span style={{ fontSize: unlocked ? 28 : 24 }}>{unlocked ? lv.icon : "🔒"}</span>
                    <span className="orbitron" style={{ fontSize: 9, color: lv.color, marginTop: 2 }}>LV.{lv.id}</span>
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <h3 style={{ color: unlocked ? s.text : s.textMuted, fontWeight: 700, fontSize: 17 }}>{lv.name}</h3>
                      {isCurrent && <span style={{ background: `${lv.color}20`, color: lv.color, padding: "2px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>ACTIVE</span>}
                      {!unlocked && <span style={{ background: "#ffffff10", color: s.textMuted, padding: "2px 10px", borderRadius: 10, fontSize: 11 }}>LOCKED</span>}
                      {unlocked && !isCurrent && lv.id < currentLevel.id && <span style={{ background: `${s.green}20`, color: s.green, padding: "2px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>✓ DONE</span>}
                    </div>
                    <p style={{ color: s.textMuted, fontSize: 13, marginBottom: 10 }}>{lv.description}</p>
                    {/* Progress */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ flex: 1, height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${lv.color}, ${lv.color}BB)`, borderRadius: 3, transition: "width 1s ease" }} />
                      </div>
                      <span style={{ fontSize: 12, color: s.textMuted, whiteSpace: "nowrap" }}>{lvCompleted}/{lvTasks.length} tasks</span>
                    </div>
                  </div>

                  {/* Right side */}
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ color: lv.color, fontWeight: 700, fontSize: 18, fontFamily: "'Orbitron', monospace" }}>{lv.totalXP}</div>
                    <div style={{ color: s.textMuted, fontSize: 11 }}>Total XP</div>
                    {!unlocked && <div style={{ marginTop: 6, fontSize: 11, color: s.textMuted }}>Need {lv.xpRequired.toLocaleString()} XP</div>}
                    <div style={{ marginTop: 8, fontSize: 18, color: isSelected ? s.cyan : s.textMuted, transition: "transform 0.2s", transform: isSelected ? "rotate(180deg)" : "rotate(0)" }}>▾</div>
                  </div>
                </div>

                {/* Expanded Tasks */}
                {isSelected && (
                  <div style={{ marginTop: 20, borderTop: `1px solid ${s.border}`, paddingTop: 20 }} className="animate-fadeIn">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                      {lvTasks.map(task => {
                        const done = completedTasks.includes(task.id);
                        const canDo = unlocked;
                        return (
                          <div key={task.id} className="task-card" style={{
                            display: "flex", gap: 12, padding: 14, borderRadius: 12,
                            background: done ? `${s.green}08` : `${s.bg}`,
                            border: `1px solid ${done ? s.green + "30" : s.border}`,
                          }}>
                            <span style={{ fontSize: 20, flexShrink: 0 }}>{done ? "✅" : taskTypeIcon(task.type)}</span>
                            <div style={{ flex: 1 }}>
                              <p style={{ color: done ? s.textMuted : s.text, fontWeight: 600, fontSize: 13, textDecoration: done ? "line-through" : "none" }}>{task.title}</p>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                                <span style={{ color: s.gold, fontSize: 12, fontWeight: 600 }}>+{task.xp} XP</span>
                                {!done && canDo && <button onClick={(e) => { e.stopPropagation(); earnXP(task.xp, task.id); }} className="btn-primary" style={{ padding: "4px 12px", borderRadius: 7, fontSize: 11 }}>Done ✓</button>}
                                {!canDo && <span style={{ fontSize: 10, color: s.textMuted }}>🔒 Locked</span>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── TASKS PAGE ───────────────────────────────────────────────────────────────
const TasksPage = ({ user, completedTasks, earnXP, currentLevel }) => {
  const [filter, setFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("current");
  const [search, setSearch] = useState("");

  const filteredLevels = levelFilter === "current" ? [currentLevel.id] : levelFilter === "all" ? LEVELS.map(l => l.id) : LEVELS.filter(l => user.xp >= l.xpRequired).map(l => l.id);

  const allTasks = filteredLevels.flatMap(lvId => (TASKS[lvId] || []).map(t => ({ ...t, levelId: lvId, levelName: LEVELS[lvId - 1]?.name })));
  const filteredTasks = allTasks.filter(t => {
    if (filter === "done" && !completedTasks.includes(t.id)) return false;
    if (filter === "pending" && completedTasks.includes(t.id)) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const doneCount = allTasks.filter(t => completedTasks.includes(t.id)).length;

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Missions", value: allTasks.length, color: s.cyan, icon: "📋" },
          { label: "Completed", value: doneCount, color: s.green, icon: "✅" },
          { label: "Remaining", value: allTasks.length - doneCount, color: s.gold, icon: "⏳" },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 28 }}>{stat.icon}</span>
              <div>
                <div style={{ fontSize: 28, fontWeight: 700, color: stat.color, fontFamily: "'Orbitron', monospace" }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: s.textMuted }}>{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search missions..." style={{ flex: 1, minWidth: 200, background: s.surface, border: `1px solid ${s.border}`, borderRadius: 10, padding: "10px 16px", color: s.text, fontSize: 14 }} />
        <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)}>
          <option value="current">Current Level</option>
          <option value="unlocked">Unlocked Levels</option>
          <option value="all">All Levels</option>
        </select>
        {["all", "pending", "done"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "10px 18px", borderRadius: 10, border: `1px solid ${filter === f ? s.cyan : s.border}`,
            background: filter === f ? `${s.cyan}20` : "transparent", color: filter === f ? s.cyan : s.textMuted,
            cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 13, textTransform: "capitalize",
          }}>{f}</button>
        ))}
      </div>

      {/* Tasks Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {filteredTasks.map((task, i) => {
          const done = completedTasks.includes(task.id);
          const canDo = user.xp >= (LEVELS[task.levelId - 1]?.xpRequired || 0);
          return (
            <div key={task.id} className="task-card card-glass" style={{ borderRadius: 14, padding: 18, border: `1px solid ${done ? s.green + "30" : canDo ? s.border : s.border + "50"}`, background: done ? `${s.green}05` : s.surface, animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: "flex", gap: 14 }}>
                <div style={{ width: 48, height: 48, background: done ? `${s.green}20` : `${s.cyan}15`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, border: `1px solid ${done ? s.green + "30" : s.border}` }}>
                  {done ? "✅" : taskTypeIcon(task.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <p style={{ color: done ? s.textMuted : s.text, fontWeight: 600, fontSize: 14, textDecoration: done ? "line-through" : "none" }}>{task.title}</p>
                    <span style={{ background: `${s.gold}15`, color: s.gold, padding: "2px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700, flexShrink: 0, marginLeft: 8 }}>+{task.xp} XP</span>
                  </div>
                  <p style={{ color: s.textMuted, fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>{task.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <span style={{ background: `${s.violet}15`, color: "#A78BFA", padding: "2px 8px", borderRadius: 8, fontSize: 10, fontWeight: 600 }}>{task.type}</span>
                      <span style={{ background: `${s.cyan}10`, color: s.cyan, padding: "2px 8px", borderRadius: 8, fontSize: 10 }}>Lv.{task.levelId}</span>
                    </div>
                    {done ? (
                      <span style={{ color: s.green, fontWeight: 600, fontSize: 12 }}>✓ Completed</span>
                    ) : canDo ? (
                      <button onClick={() => earnXP(task.xp, task.id)} className="btn-primary" style={{ padding: "6px 16px", borderRadius: 8, fontSize: 12 }}>Mark Done</button>
                    ) : (
                      <span style={{ color: s.textMuted, fontSize: 12 }}>🔒 Locked</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {filteredTasks.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: s.textMuted }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <p style={{ fontSize: 16 }}>No missions found</p>
        </div>
      )}
    </div>
  );
};

// ─── LEADERBOARD ──────────────────────────────────────────────────────────────
const Leaderboard = ({ user }) => {
  const [period, setPeriod] = useState("alltime");
  const [filterCollege, setFilterCollege] = useState("all");
  const [filterBranch, setFilterBranch] = useState("all");
  const [tab, setTab] = useState("global");

  const colleges = ["all", ...new Set(LEADERBOARD_DATA.map(u => u.college))];
  const branches = ["all", ...new Set(LEADERBOARD_DATA.map(u => u.branch))];

  const myRank = 8;
  const myData = { ...user, xp: user.xp, rank: myRank };

  let data = [...LEADERBOARD_DATA];
  if (filterCollege !== "all") data = data.filter(u => u.college === filterCollege);
  if (filterBranch !== "all") data = data.filter(u => u.branch === filterBranch);

  const medalColors = ["#FFD700", "#C0C0C0", "#CD7F32"];

  return (
    <div>
      {/* My Rank Banner */}
      <div style={{ background: `linear-gradient(135deg, ${s.gold}20, ${s.violet}15)`, border: `1px solid ${s.gold}40`, borderRadius: 18, padding: "20px 28px", marginBottom: 24, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ fontSize: 48 }}>🏅</div>
        <div>
          <p style={{ color: s.textMuted, fontSize: 13 }}>Your Global Rank</p>
          <p style={{ color: s.gold, fontWeight: 900, fontSize: 36, fontFamily: "'Orbitron', monospace" }}>#{myRank}</p>
          <p style={{ color: s.textMuted, fontSize: 12 }}>Top 8% of all users · {user.xp.toLocaleString()} XP</p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: s.cyan, fontWeight: 700, fontSize: 20 }}>↑3</div>
            <div style={{ color: s.textMuted, fontSize: 11 }}>This Week</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: s.green, fontWeight: 700, fontSize: 20 }}>{user.streak}🔥</div>
            <div style={{ color: s.textMuted, fontSize: 11 }}>Streak</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 4, background: s.surface, borderRadius: 12, padding: 4, border: `1px solid ${s.border}` }}>
          {["global", "college", "fastest"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "8px 16px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 13, textTransform: "capitalize", background: tab === t ? `linear-gradient(135deg, ${s.cyan}, ${s.violet})` : "transparent", color: tab === t ? "white" : s.textMuted, transition: "all 0.2s" }}>
              {t === "global" ? "🌍 Global" : t === "college" ? "🏛️ College" : "⚡ Fastest"}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 4, background: s.surface, borderRadius: 10, padding: 4, border: `1px solid ${s.border}` }}>
          {["alltime", "weekly", "daily"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: "7px 14px", borderRadius: 7, border: "none", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 500, fontSize: 12, textTransform: "capitalize", background: period === p ? `${s.cyan}20` : "transparent", color: period === p ? s.cyan : s.textMuted, transition: "all 0.2s" }}>
              {p === "alltime" ? "All Time" : p === "weekly" ? "This Week" : "Today"}
            </button>
          ))}
        </div>
        <select value={filterCollege} onChange={e => setFilterCollege(e.target.value)}>
          {colleges.map(c => <option key={c} value={c}>{c === "all" ? "All Colleges" : c}</option>)}
        </select>
        <select value={filterBranch} onChange={e => setFilterBranch(e.target.value)}>
          {branches.map(b => <option key={b} value={b}>{b === "all" ? "All Branches" : b}</option>)}
        </select>
      </div>

      {/* Top 3 Podium */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "flex-end", justifyContent: "center" }}>
        {[data[1], data[0], data[2]].map((u, i) => {
          if (!u) return null;
          const positions = [1, 0, 2];
          const rank = positions[i] + 1;
          const heights = [160, 200, 140];
          const colors = [medalColors[1], medalColors[0], medalColors[2]];
          return (
            <div key={u.id} style={{ flex: 1, maxWidth: 200, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: s.textMuted, marginBottom: 4, fontWeight: 600 }}>{u.name.split(" ")[0]}</div>
              <div style={{ fontSize: 10, color: s.textMuted, marginBottom: 8 }}>{u.college}</div>
              <div style={{ width: 60, height: 60, background: `linear-gradient(135deg, ${colors[i]}, ${colors[i]}88)`, borderRadius: "50%", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, boxShadow: `0 0 20px ${colors[i]}60` }}>{u.avatar}</div>
              <div style={{ height: heights[i], background: `linear-gradient(to top, ${colors[i]}40, ${colors[i]}10)`, border: `1px solid ${colors[i]}40`, borderRadius: "12px 12px 0 0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", paddingTop: 12 }}>
                <div style={{ fontSize: 24 }}>{rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉"}</div>
                <div style={{ color: colors[i], fontWeight: 900, fontSize: 16, fontFamily: "'Orbitron', monospace", marginTop: 8 }}>#{rank}</div>
                <div style={{ color: s.gold, fontWeight: 700, fontSize: 14, marginTop: 4 }}>{u.xp.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: s.textMuted }}>XP</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Table */}
      <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: `1px solid ${s.border}`, display: "flex", color: s.textMuted, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
          <span style={{ width: 50 }}>Rank</span>
          <span style={{ flex: 1 }}>Player</span>
          <span style={{ width: 120 }}>College</span>
          <span style={{ width: 80 }}>Level</span>
          <span style={{ width: 80 }}>Streak</span>
          <span style={{ width: 100, textAlign: "right" }}>XP</span>
        </div>
        {data.map((u, i) => (
          <div key={u.id} className="leader-row" style={{ display: "flex", alignItems: "center", padding: "14px 24px", borderBottom: `1px solid ${s.border}80`, background: i < 3 ? `${medalColors[i]}05` : "transparent" }}>
            <div style={{ width: 50, fontWeight: 700, color: i < 3 ? medalColors[i] : s.textMuted, fontSize: i < 3 ? 18 : 14 }}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{u.avatar}</div>
              <div>
                <p style={{ color: s.text, fontWeight: 600, fontSize: 14 }}>{u.name}</p>
                <p style={{ color: s.textMuted, fontSize: 11 }}>{u.branch}</p>
              </div>
            </div>
            <span style={{ width: 120, color: s.textMuted, fontSize: 13 }}>{u.college.slice(0, 15)}{u.college.length > 15 ? "..." : ""}</span>
            <span style={{ width: 80 }}>
              <span style={{ background: `${LEVELS[u.level - 1]?.color || s.cyan}20`, color: LEVELS[u.level - 1]?.color || s.cyan, padding: "2px 10px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>Lv.{u.level}</span>
            </span>
            <span style={{ width: 80, color: s.gold, fontWeight: 600 }}>🔥 {u.streak}</span>
            <span style={{ width: 100, textAlign: "right", color: s.gold, fontWeight: 700, fontFamily: "'Orbitron', monospace" }}>{u.xp.toLocaleString()}</span>
          </div>
        ))}
        {/* My row highlight */}
        <div style={{ display: "flex", alignItems: "center", padding: "14px 24px", background: `${s.cyan}10`, border: `1px solid ${s.cyan}30`, margin: "4px" }}>
          <div style={{ width: 50, fontWeight: 700, color: s.cyan, fontSize: 14 }}>#{myRank}</div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, boxShadow: `0 0 15px ${s.cyan}50` }}>
              {user.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div>
              <p style={{ color: s.cyan, fontWeight: 700, fontSize: 14 }}>{user.name} (You)</p>
              <p style={{ color: s.textMuted, fontSize: 11 }}>{user.branch}</p>
            </div>
          </div>
          <span style={{ width: 120, color: s.textMuted, fontSize: 13 }}>{user.college.slice(0, 15)}</span>
          <span style={{ width: 80 }}>
            <span style={{ background: `${s.cyan}20`, color: s.cyan, padding: "2px 10px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>Lv.{user.level}</span>
          </span>
          <span style={{ width: 80, color: s.gold, fontWeight: 600 }}>🔥 {user.streak}</span>
          <span style={{ width: 100, textAlign: "right", color: s.cyan, fontWeight: 700, fontFamily: "'Orbitron', monospace" }}>{user.xp.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

// ─── COMMUNITY ────────────────────────────────────────────────────────────────
const Community = ({ user }) => {
  const [room, setRoom] = useState("global");
  const [msgs, setMsgs] = useState({ ...CHAT_MESSAGES });
  const [input, setInput] = useState("");
  const [likedMsgs, setLikedMsgs] = useState([]);
  const chatRef = useRef(null);

  const rooms = [
    { id: "global", icon: "🌍", label: "Global Chat" },
    { id: "dsa", icon: "🧩", label: "DSA Help" },
    { id: "resume", icon: "📄", label: "Resume Help" },
  ];

  const sendMsg = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: Date.now(), user: user.name,
      avatar: user.name.split(" ").map(w => w[0]).join("").slice(0, 2),
      level: user.level, msg: input.trim(), time: "just now", likes: 0,
    };
    setMsgs(m => ({ ...m, [room]: [newMsg, ...m[room]] }));
    setInput("");
  };

  const toggleLike = (msgId) => {
    setLikedMsgs(prev => prev.includes(msgId) ? prev.filter(id => id !== msgId) : [...prev, msgId]);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, height: "calc(100vh - 160px)" }}>
      {/* Rooms */}
      <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <h3 style={{ color: s.text, fontWeight: 700, fontSize: 14, marginBottom: 8, padding: "0 4px" }}>💬 Chat Rooms</h3>
        {rooms.map(r => (
          <div key={r.id} onClick={() => setRoom(r.id)} className="nav-item" style={{
            background: room === r.id ? `${s.cyan}15` : "transparent",
            color: room === r.id ? s.cyan : s.textMuted,
            border: `1px solid ${room === r.id ? s.cyan + "40" : "transparent"}`,
            borderRadius: 12,
          }}>
            <span style={{ fontSize: 20 }}>{r.icon}</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: 13 }}>{r.label}</p>
              <p style={{ fontSize: 11, color: s.textMuted }}>{msgs[r.id]?.length || 0} messages</p>
            </div>
          </div>
        ))}

        <div style={{ marginTop: "auto", padding: "12px 0", borderTop: `1px solid ${s.border}` }}>
          <p style={{ color: s.textMuted, fontSize: 12, marginBottom: 8 }}>👥 Online Now</p>
          {["Aryan", "Priya", "Rahul"].map(n => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, background: s.green, borderRadius: "50%", boxShadow: `0 0 6px ${s.green}` }} />
              <span style={{ fontSize: 12, color: s.textSub }}>{n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${s.border}`, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 22 }}>{rooms.find(r => r.id === room)?.icon}</span>
          <div>
            <h3 style={{ color: s.text, fontWeight: 700, fontSize: 15 }}>{rooms.find(r => r.id === room)?.label}</h3>
            <p style={{ color: s.textMuted, fontSize: 12 }}>
              {room === "global" ? "Chat with everyone on the platform" : room === "dsa" ? "Get help with DSA problems" : "Resume writing support"}
            </p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <div style={{ width: 8, height: 8, background: s.green, borderRadius: "50%", boxShadow: `0 0 6px ${s.green}` }} />
            <span style={{ fontSize: 12, color: s.textMuted }}>Live</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={chatRef} style={{ flex: 1, overflow: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {(msgs[room] || []).map((msg, i) => {
            const isMe = msg.user === user.name;
            const liked = likedMsgs.includes(msg.id);
            return (
              <div key={msg.id} className="chat-message" style={{ display: "flex", gap: 12, flexDirection: isMe ? "row-reverse" : "row", animationDelay: `${i * 0.05}s` }}>
                <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{msg.avatar}</div>
                <div style={{ maxWidth: "70%", alignItems: isMe ? "flex-end" : "flex-start", display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexDirection: isMe ? "row-reverse" : "row" }}>
                    <span style={{ color: s.text, fontWeight: 600, fontSize: 13 }}>{msg.user}</span>
                    <span style={{ background: `${LEVELS[msg.level - 1]?.color || s.cyan}20`, color: LEVELS[msg.level - 1]?.color || s.cyan, padding: "1px 7px", borderRadius: 8, fontSize: 10 }}>Lv.{msg.level}</span>
                    <span style={{ color: s.textMuted, fontSize: 11 }}>{msg.time}</span>
                  </div>
                  <div style={{ background: isMe ? `linear-gradient(135deg, ${s.cyan}20, ${s.violet}15)` : s.surfaceAlt, border: `1px solid ${isMe ? s.cyan + "30" : s.border}`, borderRadius: isMe ? "18px 4px 18px 18px" : "4px 18px 18px 18px", padding: "10px 14px", color: s.text, fontSize: 14, lineHeight: 1.5 }}>
                    {msg.msg}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => toggleLike(msg.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: liked ? s.red : s.textMuted, fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
                      {liked ? "❤️" : "🤍"} {msg.likes + (liked ? 1 : 0)}
                    </button>
                    <button style={{ background: "transparent", border: "none", cursor: "pointer", color: s.textMuted, fontSize: 12 }}>↩️ Reply</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div style={{ padding: "14px 20px", borderTop: `1px solid ${s.border}` }}>
          <div style={{ display: "flex", gap: 12 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} placeholder={`Message ${rooms.find(r => r.id === room)?.label}...`} style={{ flex: 1, background: s.bg, border: `1px solid ${s.border}`, borderRadius: 12, padding: "12px 16px", color: s.text, fontSize: 14 }} />
            <button onClick={sendMsg} className="btn-primary" style={{ padding: "12px 20px", borderRadius: 12, fontSize: 14 }}>Send ↗</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── PROFILE ──────────────────────────────────────────────────────────────────
const Profile = ({ user, completedTasks, currentLevel }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const totalXPPossible = LEVELS.reduce((sum, lv) => sum + lv.totalXP, 0);
  const overallPct = Math.round((user.xp / totalXPPossible) * 100);

  const earnedBadges = BADGES_DATA.filter(b => user.xp >= b.xpThreshold);

  return (
    <div>
      {/* Profile Header */}
      <div style={{ background: `linear-gradient(135deg, ${s.surface}, ${s.surfaceAlt})`, border: `1px solid ${s.border}`, borderRadius: 20, padding: 28, marginBottom: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 300, height: 300, background: `radial-gradient(circle, ${currentLevel.color}15, transparent 70%)` }} />
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          {/* Avatar */}
          <div style={{ position: "relative" }}>
            <div style={{ width: 100, height: 100, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700, boxShadow: `0 0 40px ${s.cyan}50` }}>
              {user.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div style={{ position: "absolute", bottom: 4, right: 4, width: 22, height: 22, background: s.green, borderRadius: "50%", border: `2px solid ${s.bg}` }} />
          </div>
          {/* Info */}
          <div style={{ flex: 1 }}>
            <h1 style={{ color: s.text, fontWeight: 700, fontSize: 26 }}>{user.name}</h1>
            <p style={{ color: s.textMuted, marginTop: 4 }}>{user.email}</p>
            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              <Tag icon="🏛️" label={user.college} color={s.cyan} />
              <Tag icon="📐" label={user.branch} color={s.violet} />
              <Tag icon={currentLevel.icon} label={`Level ${currentLevel.id}: ${currentLevel.name}`} color={currentLevel.color} />
              <Tag icon="🔥" label={`${user.streak} Day Streak`} color={s.red} />
            </div>
          </div>
          {/* Stats ring */}
          <div style={{ textAlign: "center" }}>
            <div style={{ position: "relative", width: 100, height: 100 }}>
              <svg width="100" height="100" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={currentLevel.color} strokeWidth="8" strokeDasharray={`${2 * Math.PI * 42}`} strokeDashoffset={`${2 * Math.PI * 42 * (1 - overallPct / 100)}`} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: currentLevel.color, fontWeight: 700, fontSize: 20, fontFamily: "'Orbitron', monospace" }}>{overallPct}%</span>
                <span style={{ color: s.textMuted, fontSize: 10 }}>Complete</span>
              </div>
            </div>
            <p style={{ color: s.textMuted, fontSize: 12, marginTop: 4 }}>Overall Progress</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: s.surface, borderRadius: 12, padding: 4, border: `1px solid ${s.border}` }}>
        {["overview", "badges", "activity", "settings"].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "10px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 13, textTransform: "capitalize", background: activeTab === tab ? `linear-gradient(135deg, ${s.cyan}30, ${s.violet}20)` : "transparent", color: activeTab === tab ? s.cyan : s.textMuted, transition: "all 0.2s" }}>
            {tab === "overview" ? "📊 Overview" : tab === "badges" ? "🎖️ Badges" : tab === "activity" ? "📈 Activity" : "⚙️ Settings"}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { label: "Total XP", value: user.xp.toLocaleString(), icon: "⭐", color: s.gold },
            { label: "Current Level", value: currentLevel.id, icon: "🎮", color: currentLevel.color },
            { label: "Tasks Completed", value: completedTasks.length, icon: "✅", color: s.green },
            { label: "Day Streak", value: user.streak, icon: "🔥", color: s.red },
            { label: "Badges Earned", value: earnedBadges.length, icon: "🎖️", color: s.violet },
            { label: "Global Rank", value: "#8", icon: "🏆", color: s.cyan },
          ].map((stat, i) => (
            <div key={i} className="stat-card">
              <div style={{ fontSize: 32, marginBottom: 8 }}>{stat.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: stat.color, fontFamily: "'Orbitron', monospace" }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: s.textMuted, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "badges" && (
        <div>
          <p style={{ color: s.textMuted, marginBottom: 20 }}>{earnedBadges.length} of {BADGES_DATA.length} badges earned</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {BADGES_DATA.map((badge, i) => {
              const earned = user.xp >= badge.xpThreshold;
              return (
                <div key={badge.id} style={{ background: earned ? `linear-gradient(135deg, ${s.gold}15, ${s.gold}05)` : s.surface, border: `1px solid ${earned ? s.gold + "40" : s.border}`, borderRadius: 16, padding: "20px 14px", textAlign: "center", opacity: earned ? 1 : 0.5, filter: earned ? "none" : "grayscale(0.8)", transition: "all 0.2s" }}>
                  <div style={{ fontSize: 36, marginBottom: 8, animation: earned ? "float 3s ease infinite" : "none" }}>{badge.icon}</div>
                  <p style={{ color: earned ? s.gold : s.textMuted, fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{badge.name}</p>
                  <p style={{ color: s.textMuted, fontSize: 11 }}>{badge.desc}</p>
                  {!earned && <p style={{ color: s.textSub, fontSize: 10, marginTop: 6 }}>Need {badge.xpThreshold} XP</p>}
                  {earned && <p style={{ color: s.green, fontSize: 11, marginTop: 6, fontWeight: 600 }}>✓ Earned</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "activity" && (
        <div>
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 24 }}>
            <h3 style={{ color: s.text, fontWeight: 700, marginBottom: 16 }}>📈 XP Timeline</h3>
            {/* Heatmap-style */}
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 20 }}>
              {Array.from({ length: 52 }, (_, i) => (
                <div key={i} style={{ width: 12, height: 12, borderRadius: 2, background: Math.random() > 0.4 ? `${s.cyan}${Math.floor(Math.random() * 70 + 30).toString(16).padStart(2, "0")}` : "rgba(255,255,255,0.05)" }} title={`Week ${i + 1}`} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              {[["This Week", "+120 XP"], ["This Month", "+480 XP"], ["Best Streak", "12 days"], ["Avg Daily", "15 XP"]].map(([label, val], i) => (
                <div key={i} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 12, padding: "12px 16px" }}>
                  <p style={{ color: s.textMuted, fontSize: 12 }}>{label}</p>
                  <p style={{ color: s.cyan, fontWeight: 700, fontSize: 18 }}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 28, maxWidth: 500 }}>
          <h3 style={{ color: s.text, fontWeight: 700, marginBottom: 20 }}>⚙️ Profile Settings</h3>
          {[
            { label: "Full Name", value: user.name, placeholder: "Your name" },
            { label: "College", value: user.college, placeholder: "Your college" },
            { label: "Branch", value: user.branch, placeholder: "Your branch" },
            { label: "Email", value: user.email, placeholder: "your@email.com" },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: s.textMuted, display: "block", marginBottom: 6 }}>{f.label}</label>
              <input defaultValue={f.value} placeholder={f.placeholder} style={{ width: "100%", background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "10px 14px", color: s.text, fontSize: 14 }} />
            </div>
          ))}
          <button className="btn-primary" style={{ padding: "12px 28px", borderRadius: 12, fontSize: 14, marginTop: 8 }}>Save Changes ✓</button>
        </div>
      )}
    </div>
  );
};

const Tag = ({ icon, label, color }) => (
  <span style={{ background: `${color}15`, color: color, border: `1px solid ${color}30`, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
    {icon} {label}
  </span>
);

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
const AdminPanel = () => {
  const [section, setSection] = useState("overview");
  const [editTask, setEditTask] = useState(null);

  const adminSections = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "users", icon: "👥", label: "Users" },
    { id: "tasks", icon: "✅", label: "Tasks" },
    { id: "levels", icon: "🗺️", label: "Levels" },
    { id: "badges", icon: "🎖️", label: "Badges" },
    { id: "leaderboard", icon: "🏆", label: "Leaderboard" },
  ];

  const totalUsers = LEADERBOARD_DATA.length + 1;
  const totalTasks = Object.values(TASKS).flat().length;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
      {/* Admin sidebar */}
      <div style={{ background: s.surface, border: `1px solid ${s.violet}30`, borderRadius: 18, padding: 14, height: "fit-content" }}>
        <div style={{ padding: "8px 10px 16px", borderBottom: `1px solid ${s.border}`, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🛡️</span>
            <div>
              <p style={{ color: "#A78BFA", fontWeight: 700, fontSize: 13 }}>Admin Panel</p>
              <p style={{ color: s.textMuted, fontSize: 10 }}>Full Control</p>
            </div>
          </div>
        </div>
        {adminSections.map(s2 => (
          <div key={s2.id} onClick={() => setSection(s2.id)} className="nav-item" style={{
            background: section === s2.id ? "#7C3AED20" : "transparent",
            color: section === s2.id ? "#A78BFA" : s.textMuted,
            border: `1px solid ${section === s2.id ? "#7C3AED40" : "transparent"}`,
            marginBottom: 4,
          }}>
            <span style={{ fontSize: 16 }}>{s2.icon}</span>
            <span style={{ fontSize: 13 }}>{s2.label}</span>
          </div>
        ))}
      </div>

      {/* Admin content */}
      <div>
        {section === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Total Users", value: totalUsers, icon: "👥", color: s.cyan },
                { label: "Active Today", value: 7, icon: "🟢", color: s.green },
                { label: "Total Tasks", value: totalTasks, icon: "✅", color: s.violet },
                { label: "Avg XP", value: "1,240", icon: "⭐", color: s.gold },
                { label: "Total Badges Issued", value: 34, icon: "🎖️", color: s.pink },
                { label: "Completion Rate", value: "68%", icon: "📈", color: s.cyan },
              ].map((stat, i) => (
                <div key={i} className="stat-card">
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{stat.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: stat.color, fontFamily: "'Orbitron', monospace" }}>{stat.value}</div>
                  <div style={{ fontSize: 12, color: s.textMuted }}>{stat.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 24 }}>
              <h3 style={{ color: s.text, fontWeight: 700, marginBottom: 16 }}>📋 Recent Activity</h3>
              {[
                { action: "User registered", user: "Rohan Gupta", time: "2 min ago", type: "user" },
                { action: "Level 3 unlocked", user: "Anjali Nair", time: "15 min ago", type: "level" },
                { action: "Badge earned: DSA Master", user: "Rahul Mehta", time: "1 hour ago", type: "badge" },
                { action: "Task completed", user: "Sneha Patel", time: "2 hours ago", type: "task" },
                { action: "Leaderboard updated", user: "System", time: "3 hours ago", type: "system" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${s.border}80` }}>
                  <div style={{ width: 36, height: 36, background: `${item.type === "user" ? s.cyan : item.type === "level" ? s.violet : item.type === "badge" ? s.gold : item.type === "task" ? s.green : s.textMuted}20`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                    {item.type === "user" ? "👤" : item.type === "level" ? "🗺️" : item.type === "badge" ? "🎖️" : item.type === "task" ? "✅" : "⚙️"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: s.text, fontWeight: 600, fontSize: 13 }}>{item.action}</p>
                    <p style={{ color: s.textMuted, fontSize: 12 }}>{item.user}</p>
                  </div>
                  <span style={{ color: s.textMuted, fontSize: 12 }}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "users" && (
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${s.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ color: s.text, fontWeight: 700 }}>👥 All Users ({totalUsers})</h3>
              <button className="btn-primary" style={{ padding: "8px 18px", borderRadius: 10, fontSize: 13 }}>+ Add User</button>
            </div>
            <div style={{ padding: "0 20px" }}>
              {LEADERBOARD_DATA.map((u, i) => (
                <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: `1px solid ${s.border}60` }}>
                  <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${s.cyan}, ${s.violet})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{u.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: s.text, fontWeight: 600, fontSize: 14 }}>{u.name}</p>
                    <p style={{ color: s.textMuted, fontSize: 12 }}>{u.college} · {u.branch}</p>
                  </div>
                  <span style={{ background: `${LEVELS[u.level - 1]?.color || s.cyan}20`, color: LEVELS[u.level - 1]?.color || s.cyan, padding: "2px 10px", borderRadius: 10, fontSize: 12, fontWeight: 600 }}>Lv.{u.level}</span>
                  <span style={{ color: s.gold, fontWeight: 700, fontSize: 14, width: 80, textAlign: "right" }}>{u.xp.toLocaleString()}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn-ghost" style={{ padding: "6px 12px", borderRadius: 8, fontSize: 12 }}>Edit</button>
                    <button style={{ background: `${s.red}15`, color: s.red, border: `1px solid ${s.red}30`, borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>Ban</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "tasks" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ color: s.text, fontWeight: 700 }}>✅ Mission Management</h3>
              <button className="btn-primary" style={{ padding: "10px 20px", borderRadius: 10, fontSize: 13 }}>+ New Mission</button>
            </div>
            {LEVELS.map(lv => (
              <div key={lv.id} style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", background: `${lv.color}10`, borderBottom: `1px solid ${lv.color}20`, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{lv.icon}</span>
                  <h4 style={{ color: lv.color, fontWeight: 700 }}>Level {lv.id}: {lv.name}</h4>
                  <span style={{ marginLeft: "auto", color: s.textMuted, fontSize: 12 }}>{(TASKS[lv.id] || []).length} missions</span>
                </div>
                <div style={{ padding: "8px 20px" }}>
                  {(TASKS[lv.id] || []).map(task => (
                    <div key={task.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${s.border}40` }}>
                      <span style={{ fontSize: 18 }}>{taskTypeIcon(task.type)}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ color: s.text, fontSize: 13, fontWeight: 600 }}>{task.title}</p>
                        <p style={{ color: s.textMuted, fontSize: 11 }}>{task.desc}</p>
                      </div>
                      <span style={{ color: s.gold, fontWeight: 600, fontSize: 12 }}>+{task.xp} XP</span>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn-ghost" style={{ padding: "4px 10px", borderRadius: 7, fontSize: 11 }}>✏️ Edit</button>
                        <button style={{ background: `${s.red}10`, color: s.red, border: `1px solid ${s.red}20`, borderRadius: 7, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "leaderboard" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              <button className="btn-primary" style={{ padding: "12px 24px", borderRadius: 12, fontSize: 14 }}>🔄 Reset Weekly Board</button>
              <button className="btn-ghost" style={{ padding: "12px 24px", borderRadius: 12, fontSize: 14 }}>📤 Export Data</button>
            </div>
            <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 20 }}>
              <h3 style={{ color: s.text, fontWeight: 700, marginBottom: 16 }}>⚙️ Leaderboard Settings</h3>
              {[
                { label: "Weekly Reset Day", value: "Monday" },
                { label: "Max Display Count", value: "100" },
                { label: "XP Multiplier (Weekend)", value: "2x" },
                { label: "Min XP to Appear", value: "50" },
              ].map(setting => (
                <div key={setting.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${s.border}60` }}>
                  <span style={{ color: s.text, fontSize: 14 }}>{setting.label}</span>
                  <input defaultValue={setting.value} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8, padding: "6px 12px", color: s.cyan, fontSize: 13, width: 120, textAlign: "center" }} />
                </div>
              ))}
              <button className="btn-primary" style={{ padding: "12px 28px", borderRadius: 12, fontSize: 14, marginTop: 16 }}>Save Settings</button>
            </div>
          </div>
        )}

        {(section === "levels" || section === "badges") && (
          <div style={{ background: s.surface, border: `1px solid ${s.border}`, borderRadius: 18, padding: 24, textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🚧</div>
            <h3 style={{ color: s.text, fontWeight: 700, fontSize: 20 }}>Coming Soon</h3>
            <p style={{ color: s.textMuted, marginTop: 8 }}>Advanced {section} management coming in next update</p>
          </div>
        )}
      </div>
    </div>
  );
};
