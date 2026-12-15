/**
 * Centralized Portfolio Configuration & Content
 * ---------------------------------------------
 * Edit this file to update links, project URLs, screenshots, videos,
 * certificates, or resume paths without touching component code.
 */

export const profileData = {
  name: 'Arjay Velasco',
  initials: 'AV',
  availabilityBadge: 'Open to Entry-Level IT Opportunities',
  headline: 'IT Support & Technology Enthusiast',
  supportingHeadline:
    'BS Information Technology Graduate | Desktop Support | Networking | Web Development',
  heroIntro:
    "I'm an Information Technology graduate with hands-on exposure to IT support, hardware and software troubleshooting, network connectivity, and web development. I enjoy diagnosing technical problems, helping users, and continuously developing my skills in IT infrastructure and systems administration.",
  location: 'Marikina City, Philippines',
  email: 'Arjayvelasco09@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/arjay-velasco',
  // Paste your GitHub profile URL below when ready (e.g., 'https://github.com/yourusername')
  githubUrl: 'https://github.com/Jay7Code',
  // Replace public/Arjay_Velasco_Resume.pdf with your updated PDF anytime
  resumeUrl: './Arjay_Velasco_Resume.pdf',
  resumeFileName: 'Arjay_Velasco_Resume.pdf',
  targetRoles: [
    'IT Support Technician',
    'Desktop Support Specialist',
    'Helpdesk Support',
    'IT Associate',
    'Technical Support',
  ],
};

export const aboutData = {
  summary:
    'I am a fresh Bachelor of Science in Information Technology graduate from Pangasinan State University – Bayambang Campus (Major in Web and Mobile Technologies, Class of 2026) based in Marikina City, Philippines. My focus is on building a dependable career in IT Support and Desktop Support, combining practical hardware, software, and network troubleshooting with a solid foundation in web technologies.',
  approach:
    'During my Management Information Systems (MIS) internship, I learned that effective IT support goes beyond fixing devices—it requires listening carefully to users, communicating clearly across departments, and documenting issues methodically so problems stay resolved.',
  details: [
    {
      label: 'Degree',
      value: 'Bachelor of Science in Information Technology',
    },
    {
      label: 'Institution',
      value: 'Pangasinan State University – Bayambang Campus',
    },
    {
      label: 'Major',
      value: 'Web and Mobile Technologies',
    },
    {
      label: 'Graduate',
      value: '2026',
    },
    {
      label: 'Location',
      value: 'Marikina City, Philippines',
    },
  ],
  qualities: [
    {
      title: 'Problem-Solving Mindset',
      description:
        'Approaches technical issues step by step to isolate root causes across hardware, software, and connectivity.',
    },
    {
      title: 'Fast Learner',
      description:
        'Quickly adapts to unfamiliar tools, operational software, and workplace procedures.',
    },
    {
      title: 'Good Listener & Communicator',
      description:
        'Listens attentively to end-user concerns and explains technical steps in clear, practical language.',
    },
    {
      title: 'Interested in Technical Troubleshooting',
      description:
        'Enjoys diagnosing workstation, peripheral, and network problems and restoring smooth daily operations.',
    },
    {
      title: 'Willingness to Learn New Technologies',
      description:
        'Actively expanding foundational knowledge in systems administration, cloud platforms, and IT infrastructure.',
    },
  ],
};

export const skillCategories = [
  {
    id: 'it-support',
    name: 'IT Support',
    shortDesc: 'End-user assistance, workstation setup, and hardware/software diagnostics.',
    skills: [
      { name: 'Desktop and Laptop Troubleshooting' },
      { name: 'Hardware and Peripheral Setup' },
      { name: 'Windows Operating System Support' },
      { name: 'Printer Troubleshooting' },
      { name: 'Software Installation and Configuration' },
      { name: 'Basic Preventive Maintenance' },
      { name: 'Technical Documentation' },
    ],
  },
  {
    id: 'networking',
    name: 'Networking',
    shortDesc: 'Local area connectivity, cabling, and network fault isolation.',
    skills: [
      { name: 'LAN and Wi-Fi Troubleshooting' },
      { name: 'Basic TCP/IP Networking' },
      { name: 'Router, Switch, and Access Point Fundamentals' },
      { name: 'Ethernet Cable Crimping' },
      { name: 'Network Connectivity Troubleshooting' },
    ],
  },
  {
    id: 'sysadmin',
    name: 'Systems Administration',
    shortDesc: 'Foundational domain, virtualization, and monitoring exposure.',
    skills: [
      { name: 'VirtualBox' },
      { name: 'Active Directory Fundamentals' },
      { name: 'User Account and Group Management', tag: 'Academic Lab' },
      { name: 'Basic Windows Domain Environment' },
      { name: 'Server Monitoring Exposure' },
    ],
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    shortDesc: 'Front-end interfaces, server-side scripting, and relational databases.',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'PHP' },
      { name: 'MySQL' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    shortDesc: 'Development stacks, virtualization, mobile tooling, and office productivity.',
    skills: [
      { name: 'XAMPP' },
      { name: 'Docker', tag: 'Academic Exposure' },
      { name: 'Android Studio' },
      { name: 'Flutter', tag: 'Academic Exposure' },
      { name: 'Microsoft Word' },
      { name: 'Microsoft PowerPoint' },
    ],
  },
];

export const experienceData = [
  {
    id: 'john-hay-internship',
    type: 'Internship Experience',
    position: 'IT Support / IT Assistant Intern',
    company: 'The John Hay Hotels – Landco Lifestyle Ventures',
    department: 'Management Information Systems (MIS)',
    duration: 'February 2026 – April 2026',
    responsibilities: [
      'Assisted with troubleshooting laptops, printers, telephones, and network connectivity issues.',
      'Helped resolve Wi-Fi and access point connectivity problems.',
      'Assisted in setting up LAN connections and Ethernet cables.',
      'Supported hotel departments with hardware and software concerns.',
      'Assisted with guest television, digital lock, and connectivity-related concerns.',
      'Participated in basic server monitoring activities.',
      'Gained exposure to Grandstream communication systems and Opera/Visionline hotel systems.',
      'Coordinated with different departments to address technical concerns.',
    ],
  },
];

/**
 * Projects Configuration
 * ----------------------
 * Each project supports:
 * - published: boolean (set false to hide a project)
 * - liveUrl: string (e.g., 'https://your-demo-url.com') — leave '' if not hosted
 * - githubUrl: string (e.g., 'https://github.com/user/repo') — leave '' if private/pending
 * - embedAllowed: boolean (set false if the target liveUrl blocks iframes via X-Frame-Options)
 * - previewImage: string (path under public/, e.g. './previews/my-screenshot.png')
 * - gallery: array of { type: 'image' | 'video', src: string, title: string, caption: string }
 */
export const projectsData = [
  {
    id: 'psu-bc-lab-assessment',
    published: true,
    title: 'PSU-BC Laboratory Assessment System',
    role: 'Front-End Developer',
    context: 'Academic / University System',
    shortDescription:
      'A web-based laboratory assessment system developed to support laboratory assessment workflows at Pangasinan State University – Bayambang Campus.',
    fullDescription:
      'Developed as a structured web platform to support laboratory assessment workflows for students and faculty at Pangasinan State University – Bayambang Campus. Focused on responsive layouts, clear visual hierarchy, and reliable coordination with back-end workflows.',
    contributions: [
      'Developed responsive user interfaces.',
      'Used HTML, CSS, and JavaScript.',
      'Coordinated with back-end developers and faculty members.',
      'Focused on usability and organized information presentation.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    previewImage: './previews/psu-lab-assessment.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/akosinels/psubc-it-lab-assessment-final',
    embedAllowed: true,
    gallery: [
      {
        type: 'image',
        src: './previews/psu-lab-assessment.svg',
        title: 'Interface Architecture Preview',
        caption:
          'Conceptual interface layout illustrating assessment workflows and organized information presentation. Replace with live screenshots when available.',
      },
    ],
  },
  {
    id: 'guest-feedback-monitoring',
    // IMPORTANT: Keep confidential details removed and only publish with permission.
    // Set published: false if you need to keep this project private.
    published: true,
    confidentialityNote:
      'Presented as a sanitized functional overview with confidential operational details omitted.',
    title: 'Guest Feedback & Activity Monitoring System',
    role: 'Web System Developer',
    context: 'Web & Database Application',
    shortDescription:
      'A PHP and MySQL web application featuring a monitoring dashboard, activity tracking, printable reports, CSV export, and audit logging.',
    fullDescription:
      'A web-based guest feedback and activity monitoring application built on a local XAMPP stack. Designed to organize incoming feedback, track operational activity, generate printable summaries and CSV exports, and maintain audit logs for accountability.',
    contributions: [
      'Dashboard and activity monitoring.',
      'Printable reports and CSV export.',
      'Audit logs.',
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
    previewImage: './previews/guest-feedback-system.svg',
    liveUrl: 'https://theforestwing.com/guest_feedback_form/',
    githubUrl: 'https://github.com/Jay7Code/Feedback-form',
    embedAllowed: true,
    gallery: [
      {
        type: 'image',
        src: './previews/guest-feedback-system.svg',
        title: 'Dashboard & Reporting Architecture Preview',
        caption:
          'Sanitized UI schematic showing dashboard monitoring, printable/CSV report controls, and audit log views.',
      },
    ],
  },
  {
    id: 'apartment-management',
    published: true,
    title: 'Apartment Management System',
    role: 'Web & Database Developer',
    context: 'Property & Tenant Web Application',
    shortDescription:
      'A web-based property management platform with an Admin Dashboard (Tenant, Unit, and Billing Verification) and a Tenant Portal for online rent payments and proof-of-payment uploads.',
    fullDescription:
      'Built a full-featured Apartment Management System with separate Admin and Tenant workflows. Administrators manage tenants, units, and a Pending Payments verification queue, while tenants submit GCash or Bank Transfer payments with image/PDF proof and track live verification status.',
    contributions: [
      'Admin Dashboard with Tenant Management, Unit Management, and Pending Payments verification table (Verify / Reject).',
      'Tenant Portal with "Pay Now" modal supporting GCash and Bank Transfer, image/PDF proof-of-payment upload, and live transaction history (Pending, Verified, Rejected).',
      'Billing engine logic ensuring only verified payments reduce a tenant’s outstanding balance.',
    ],
    technologies: ['PHP', 'MySQL', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    previewImage: './previews/apartment-management.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Jay7Code/apartment-management',
    embedAllowed: true,
    gallery: [
      {
        type: 'image',
        src: './previews/apartment-management.svg',
        title: 'Admin Verification & Tenant Portal Preview',
        caption:
          'Schematic overview of the Admin Pending Payments verification table and Tenant Portal payment status workflow.',
      },
    ],
  },
  {
    id: 'hotel-meal-tracker',
    published: true,
    title: 'Hotel Meal Tracker (QR Canteen System)',
    role: 'Web Application Developer',
    context: 'QR Verification & Reporting System',
    shortDescription:
      'A QR-based staff meal tracking web application using UUID tokens, camera scanning, duplicate-claim prevention, time-window validation, and department reporting.',
    fullDescription:
      'Designed as a Progressive Web App (PWA) for hotel staff canteen operations. Employees use unique UUID-based QR tokens while canteen staff scan codes via browser camera to verify meal eligibility, block duplicate claims, enforce Breakfast/Lunch time windows, and export daily department reports.',
    contributions: [
      'UUID token-based QR code generation per employee to prevent ID spoofing.',
      'Camera-based QR Scanner View with instant Green Success / Red Alert duplicate-claim checks.',
      'Time-window validation restricting Breakfast and Lunch scans to designated hours.',
      'Supervisor Reporting Dashboard with daily meal counts, department breakdowns, and CSV/Excel export.',
    ],
    technologies: ['React', 'Node.js', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    previewImage: './previews/hotel-meal-tracker.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Jay7Code/hotel-meal-tracker',
    embedAllowed: true,
    gallery: [
      {
        type: 'image',
        src: './previews/hotel-meal-tracker.svg',
        title: 'QR Scanner & Supervisor Dashboard Preview',
        caption:
          'Schematic overview of the QR Scanner verification view and supervisor reporting dashboard.',
      },
    ],
  },
];

export const certificationsData = [
  {
    id: 'cisco-it-customer-support-basics',
    title: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    focus: 'IT customer support fundamentals, communication, and end-user assistance.',
    // Drop your PDF into public/certificates/ and set the path below, e.g. './certificates/it-customer-support-basics.pdf'
    certificatePdf: '',
    previewImage: '',
    credentialUrl: '',
  },
  {
    id: 'cisco-os-basics',
    title: 'Operating Systems Basics',
    issuer: 'Cisco Networking Academy',
    focus: 'Operating system concepts, configuration, and foundational troubleshooting.',
    // Drop your PDF into public/certificates/ and set the path below, e.g. './certificates/operating-systems-basics.pdf'
    certificatePdf: '',
    previewImage: '',
    credentialUrl: '',
  },
  {
    id: 'cisco-os-support',
    title: 'Operating System Support',
    issuer: 'Cisco Networking Academy',
    focus: 'Operating systems fundamentals, configuration, and user support workflows.',
    certificatePdf: '',
    previewImage: '',
    credentialUrl: '',
  },
  {
    id: 'dict-ict-pm',
    title: 'ICT Project Management',
    issuer: 'Department of Information and Communications Technology (DICT)',
    focus: 'ICT project planning, coordination, and structured delivery fundamentals.',
    certificatePdf: '',
    previewImage: '',
    credentialUrl: '',
  },
];

export const educationData = [
  {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Pangasinan State University – Bayambang Campus',
    major: 'Major in Web and Mobile Technologies',
    period: '2022–2026',
  },
];

export const careerInterestsData = {
  title: 'Currently Exploring',
  description:
    'I am continuously learning and building practical, hands-on knowledge in these areas to grow from entry-level IT support into broader infrastructure and systems roles.',
  topics: [
    {
      name: 'Systems Administration',
      note: 'User lifecycle, workstation policies, and server operations',
    },
    {
      name: 'Cloud Engineering',
      note: 'Core cloud architecture, virtual compute, and managed services',
    },
    {
      name: 'Microsoft Azure',
      note: 'Identity, virtual networking, and cloud resource fundamentals',
    },
    {
      name: 'IT Infrastructure',
      note: 'Resilient on-premise and hybrid workplace environments',
    },
    {
      name: 'Network Administration',
      note: 'Switching, routing, wireless coverage, and diagnostics',
    },
  ],
};

export const contactConfig = {
  email: 'Arjayvelasco09@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/arjay-velasco',
  linkedinLabel: 'www.linkedin.com/in/arjay-velasco',
  location: 'Marikina City, Philippines',
  // Optional: Add a Formspree or Web3Forms endpoint URL to enable direct form POST submissions.
  // Example: 'https://formspree.io/f/your_form_id'
  // When empty, the contact form cleanly prepares a pre-filled email in the visitor's mail client.
  formEndpoint: '',
};
