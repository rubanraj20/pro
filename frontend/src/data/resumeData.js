export const RESUME_FALLBACK_DATA = {
  profile: {
    name: 'Ruban Raj S',
    title: 'Certified Full Stack Developer (MERN Stack)',
    location: 'Chennai, India',
    phone: '+91 8778365021',
    email: 'rubanrajsrr@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/rubanraj-s-820141453',
    githubUrl: 'https://github.com/rubanraj20',
    summary:
      'Motivated full stack developer trainee currently completing a MERN Stack Development program, with practical exposure to HTML, SQL, and Git/GitHub. Brings strong analytical and reporting capability from prior use of Power BI, Tableau, Excel Macros, and MS Access VBA. Focused on building a solid technical foundation for an entry-level full stack development role.',
    resumeFilename: 'RubanRaj_ATS_Resume.pdf',
  },
  skillCategories: [
    {
      id: 'web-dev',
      title: 'Frontend Tools & Framework',
      subtitle: 'Core frontend web layout, styling, and interactive UI technologies',
      items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React'],
    },
    {
      id: 'programming-vcs',
      title: 'Programming & Version Control',
      subtitle: 'MySQL & MongoDB databases and collaborative source control workflows',
      items: ['MySQL', 'MongoDB', 'GitHub'],
    },
    {
      id: 'data-reporting',
      title: 'Data & Reporting Tools',
      subtitle: 'Analytical visualization and spreadsheet/database automation tools',
      items: ['Power BI', 'Tableau', 'MS Access (VBA)', 'Excel Macros'],
    },
  ],
  projects: [
    {
      id: 'air-shipment-tracking-system',
      title: 'Air Shipment Tracking System',
      badge: 'Project',
      category: 'React & MySQL',
      shortDescription:
        'Structured an air shipment tracking application with a React frontend and MySQL database supporting create, update, and delete functionality.',
      highlights: [
        'Built the frontend user interface in React with create, update, and delete functionality.',
        'Connected the application to a MySQL database to store and manage air shipment records.',
      ],
      technologies: ['Frontend: React', 'Database: MySQL'],
      repositoryUrl: 'https://github.com/rubanraj20',
    },
    {
      id: 'student-record-database',
      title: 'Student Record Database',
      badge: 'Project',
      category: 'MS Access & MySQL',
      shortDescription:
        'Built an MS Access user input form connected to a MySQL database to store, insert, update, and retrieve student records.',
      highlights: [
        'Created a user input form in MS Access to capture and manage student record entries.',
        'Designed a relational database structure in MySQL and wrote SQL queries to insert, update, and retrieve records.',
      ],
      technologies: ['MS Access', 'MySQL'],
      repositoryUrl: 'https://github.com/rubanraj20',
    },
  ],
  certifications: [
    {
      id: 'mern-stack-program',
      title: 'MERN Stack Full Stack Development',
      status: 'In Progress',
      details: 'Expected completion in 5 months',
    },
    {
      id: 'sql-course',
      title: 'MySQL Database',
      status: '',
      details: 'Course Completed - Sep 30, 2026',
    },
    {
      id: 'ibm-html-css-js',
      title: 'IBM — HTML, CSS, and JavaScript for Beginners',
      status: '',
      details: 'Course WD0102EN · IBM Developer Skills Network (SLA Institute) · Dec 4, 2026',
      certificateKey: 'ibm-html-css-js',
      verifyUrl:
        'https://courses.slainstitute.skillsnetwork.site/certificates/2c12de8bee434062ad9c54498d9a1bef',
      workSummary: [
        'Built semantic HTML5 web page layouts using structured tags, forms, tables, and media elements.',
        'Applied CSS3 styling, Flexbox layout rules, color theming, and responsive design patterns.',
        'Wrote core JavaScript for DOM manipulation, event handling, and interactive client-side validation.',
      ],
    },
  ],
  education: [
    {
      id: 'mba-2026',
      period: '2026',
      degree: 'MBA – Logistics & Supply Chain Management',
      institution: 'Madurai Kamaraj University',
      score: '58%',
    },
    {
      id: 'bba-2022',
      period: '2022',
      degree: 'BBA – Logistics & Shipping',
      institution: 'Coimbatore Marine College',
      score: '73%',
    },
    {
      id: 'hsc-2019',
      period: '2019',
      degree: 'HSC (Class XII)',
      institution: 'Mahendra Matriculation Higher Secondary School',
      score: '52%',
    },
    {
      id: 'sslc-2017',
      period: '2017',
      degree: 'SSLC (Class X)',
      institution: 'Mahendra Matriculation Higher Secondary School',
      score: '75%',
    },
  ],
}
