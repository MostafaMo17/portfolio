import { CoreSkill, Fact, SkillCategory } from './skill.model';

/** The technologies named in the summary at the top of the CV. */
export const CORE_SKILLS: readonly CoreSkill[] = [
  { name: 'Angular', icon: 'angular', color: '#dd0031', hoverText: '#ff4d6d' },
  { name: 'TypeScript', icon: 'typescript', color: '#3178c6', hoverText: '#60a5fa' },
  { name: 'C#', icon: 'csharp', color: '#22c55e', hoverText: '#4ade80' },
  { name: 'ASP.NET Core', icon: 'dotnet', color: '#7c3aed', hoverText: '#c084fc' },
  { name: 'EF Core', icon: 'entityFramework', color: '#a855f7', hoverText: '#d8b4fe' },
  { name: 'SQL Server', icon: 'database', color: '#ef4444', hoverText: '#f87171' },
];

/** Exactly the skills listed on the CV. Add a skill there first, then here. */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: 'Frontend',
    subtitle: 'Responsive web interfaces',
    icon: 'layers',
    tone: 'blue',
    skills: [
      { name: 'Angular', icon: 'angular', color: '#dd0031' },
      { name: 'TypeScript', icon: 'typescript', color: '#3178c6' },
      { name: 'JavaScript (ES6+)', icon: 'javascript', color: '#f7df1e' },
      { name: 'HTML5', icon: 'html5', color: '#e34f26' },
      { name: 'CSS3', icon: 'css3', color: '#8b5cf6' },
      { name: 'Bootstrap', icon: 'bootstrap', color: '#a855f7' },
      { name: 'Tailwind CSS', icon: 'tailwind', color: '#38bdf8' },
      { name: 'Responsive Design', icon: 'monitor', color: '#10b981' },
    ],
  },
  {
    title: 'Backend',
    subtitle: 'Web applications and APIs',
    icon: 'server',
    tone: 'purple',
    skills: [
      { name: 'C#', icon: 'csharp', color: '#22c55e' },
      { name: 'ASP.NET Core MVC', icon: 'dotnet', color: '#7c3aed' },
      { name: 'ASP.NET Core Web API', icon: 'server', color: '#8b5cf6' },
      { name: 'REST APIs', icon: 'api', color: '#ec4899' },
      { name: 'Entity Framework Core', icon: 'entityFramework', color: '#a855f7' },
      { name: 'Node.js', icon: 'nodejs', color: '#22c55e' },
    ],
  },
  {
    title: 'Tools',
    subtitle: 'Version control, editors and testing',
    icon: 'code',
    tone: 'amber',
    skills: [
      { name: 'Git', icon: 'git', color: '#f05032' },
      { name: 'GitHub', icon: 'githubMark', color: '#e2e8f0' },
      { name: 'Visual Studio', icon: 'code', color: '#a855f7' },
      { name: 'VS Code', icon: 'vscode', color: '#007acc' },
      { name: 'Postman', icon: 'postman', color: '#ff6c37' },
      { name: 'Angular CLI', icon: 'angular', color: '#dd0031' },
      { name: 'npm', icon: 'npm', color: '#cb3837' },
      { name: 'Figma', icon: 'figma', color: '#f24e1e' },
      { name: 'Chrome DevTools', icon: 'chrome', color: '#60a5fa' },
    ],
  },
  {
    title: 'Databases, Programming & Practices',
    subtitle: 'Data, languages and teamwork',
    icon: 'database',
    tone: 'cyan',
    skills: [
      { name: 'SQL Server', icon: 'sqlServer', color: '#ef4444' },
      { name: 'MySQL', icon: 'mysql', color: '#0284c7' },
      { name: 'C++', icon: 'cplusplus', color: '#38bdf8' },
      { name: 'Python', note: 'AI/ML basics', icon: 'python', color: '#facc15' },
      { name: 'Agile Development', icon: 'boltSolid', color: '#8b5cf6' },
      { name: 'Code Review', icon: 'eye', color: '#10b981' },
      { name: 'Team Collaboration', icon: 'users', color: '#f59e0b' },
    ],
  },
];

export const FACTS: readonly Fact[] = [
  { emoji: '🎓', title: 'B.Sc. in Computer Science', detail: '(2023 – 2027)' },
  { emoji: '🤝', title: 'Team Projects', detail: '(MediCare)' },
  { emoji: '⭐', title: 'Freelance Client Website', detail: '(Rated 5/5)' },
  { emoji: '🌍', title: 'Arabic & English', detail: '(Native & Upper-Intermediate)' },
];
