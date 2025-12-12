import { Company, Job } from '@/types/careers';

export const sampleCompanies: Company[] = [
  {
    id: 'comp-1',
    slug: 'techflow',
    name: 'TechFlow',
    logo_url: '',
    banner_url: '',
    culture_video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    primary_color: '#2563eb',
    secondary_color: '#1e40af',
    tagline: 'Building the future of workflow automation',
    description: 'TechFlow is a leading SaaS company revolutionizing how teams collaborate and automate their workflows. Founded in 2019, we\'ve grown to serve over 10,000 companies worldwide.',
    content_sections: [
      {
        id: 'sec-1',
        type: 'about',
        title: 'About Us',
        content: 'We believe in empowering teams to do their best work. Our platform combines cutting-edge AI with intuitive design to help businesses automate repetitive tasks and focus on what matters most.',
        order: 1,
        isVisible: true
      },
      {
        id: 'sec-2',
        type: 'culture',
        title: 'Life at TechFlow',
        content: 'At TechFlow, we foster a culture of innovation, collaboration, and continuous learning. Our team is distributed across 15 countries, united by our mission to transform how work gets done.',
        order: 2,
        isVisible: true
      },
      {
        id: 'sec-3',
        type: 'benefits',
        title: 'Benefits & Perks',
        content: '• Competitive salary & equity\n• Remote-first culture\n• Unlimited PTO\n• Health, dental & vision insurance\n• $2,000 annual learning budget\n• Home office stipend\n• Quarterly team retreats',
        order: 3,
        isVisible: true
      },
      {
        id: 'sec-4',
        type: 'values',
        title: 'Our Values',
        content: '**Customer First** - Every decision starts with our customers\n**Move Fast** - We ship, learn, and iterate quickly\n**Own It** - Take responsibility and make an impact\n**Stay Curious** - Never stop learning and growing',
        order: 4,
        isVisible: true
      }
    ],
    is_published: true,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-03-20T15:30:00Z'
  },
  {
    id: 'comp-2',
    slug: 'greenleaf',
    name: 'GreenLeaf Analytics',
    logo_url: '',
    banner_url: '',
    culture_video_url: '',
    primary_color: '#059669',
    secondary_color: '#047857',
    tagline: 'Sustainable data for a greener tomorrow',
    description: 'GreenLeaf Analytics helps companies measure, track, and reduce their environmental impact through intelligent data analytics.',
    content_sections: [
      {
        id: 'sec-5',
        type: 'about',
        title: 'Our Mission',
        content: 'We\'re on a mission to make sustainability measurable and actionable. Our platform provides real-time insights that help organizations reduce their carbon footprint.',
        order: 1,
        isVisible: true
      },
      {
        id: 'sec-6',
        type: 'culture',
        title: 'Join Our Team',
        content: 'We\'re a passionate team of data scientists, engineers, and sustainability experts working together to combat climate change through technology.',
        order: 2,
        isVisible: true
      }
    ],
    is_published: true,
    created_at: '2024-02-01T09:00:00Z',
    updated_at: '2024-03-18T11:00:00Z'
  }
];

export const sampleJobs: Job[] = [
  {
    id: 'job-1',
    company_id: 'comp-1',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    employment_type: 'full-time',
    salary_range: '$150,000 - $200,000',
    description: 'We\'re looking for a Senior Frontend Engineer to help build the next generation of our workflow automation platform. You\'ll work closely with design and product teams to create beautiful, performant user interfaces.',
    requirements: [
      '5+ years of experience with React/TypeScript',
      'Strong understanding of modern CSS and responsive design',
      'Experience with state management (Redux, Zustand, etc.)',
      'Excellent communication skills',
      'Experience with testing frameworks'
    ],
    benefits: ['Health insurance', 'Equity', 'Remote work', 'Learning budget'],
    posted_at: '2024-03-15T10:00:00Z',
    is_active: true,
    created_at: '2024-03-15T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z'
  },
  {
    id: 'job-2',
    company_id: 'comp-1',
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    employment_type: 'full-time',
    salary_range: '$120,000 - $160,000',
    description: 'Join our design team to craft intuitive experiences that help millions of users automate their work. You\'ll own the end-to-end design process from research to implementation.',
    requirements: [
      '3+ years of product design experience',
      'Strong portfolio demonstrating UX/UI skills',
      'Proficiency in Figma',
      'Experience with design systems',
      'Ability to conduct user research'
    ],
    benefits: [],
    posted_at: '2024-03-10T09:00:00Z',
    is_active: true,
    created_at: '2024-03-10T09:00:00Z',
    updated_at: '2024-03-10T09:00:00Z'
  },
  {
    id: 'job-3',
    company_id: 'comp-1',
    title: 'Backend Engineer',
    department: 'Engineering',
    location: 'New York, NY',
    employment_type: 'full-time',
    salary_range: '$130,000 - $170,000',
    description: 'We need a Backend Engineer to help scale our infrastructure and build robust APIs. You\'ll work on high-throughput systems processing millions of workflow executions daily.',
    requirements: [
      '3+ years of backend development experience',
      'Proficiency in Node.js or Python',
      'Experience with PostgreSQL and Redis',
      'Understanding of microservices architecture',
      'Experience with AWS or GCP'
    ],
    benefits: [],
    posted_at: '2024-03-12T14:00:00Z',
    is_active: true,
    created_at: '2024-03-12T14:00:00Z',
    updated_at: '2024-03-12T14:00:00Z'
  },
  {
    id: 'job-4',
    company_id: 'comp-1',
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    employment_type: 'remote',
    salary_range: '$140,000 - $180,000',
    description: 'Help us build and maintain our cloud infrastructure. You\'ll be responsible for CI/CD pipelines, monitoring, and ensuring 99.99% uptime for our platform.',
    requirements: [
      '5+ years of DevOps/SRE experience',
      'Expert knowledge of Kubernetes and Docker',
      'Experience with Terraform or similar IaC tools',
      'Strong scripting skills (Bash, Python)',
      'On-call experience'
    ],
    benefits: [],
    posted_at: '2024-03-08T11:00:00Z',
    is_active: true,
    created_at: '2024-03-08T11:00:00Z',
    updated_at: '2024-03-08T11:00:00Z'
  },
  {
    id: 'job-5',
    company_id: 'comp-1',
    title: 'Customer Success Manager',
    department: 'Customer Success',
    location: 'Austin, TX',
    employment_type: 'full-time',
    salary_range: '$80,000 - $110,000',
    description: 'Be the voice of our customers and help them succeed with TechFlow. You\'ll manage a portfolio of enterprise accounts and drive adoption and retention.',
    requirements: [
      '3+ years in customer success or account management',
      'Experience with SaaS products',
      'Strong presentation skills',
      'Data-driven mindset',
      'Experience with CRM tools'
    ],
    benefits: [],
    posted_at: '2024-03-05T10:00:00Z',
    is_active: true,
    created_at: '2024-03-05T10:00:00Z',
    updated_at: '2024-03-05T10:00:00Z'
  },
  {
    id: 'job-6',
    company_id: 'comp-1',
    title: 'Marketing Intern',
    department: 'Marketing',
    location: 'San Francisco, CA',
    employment_type: 'internship',
    salary_range: '$25 - $30/hr',
    description: 'Join our marketing team for a 3-month internship. You\'ll work on content creation, social media, and campaign analytics.',
    requirements: [
      'Currently enrolled in a marketing or related program',
      'Strong writing skills',
      'Familiarity with social media platforms',
      'Basic understanding of analytics tools'
    ],
    benefits: [],
    posted_at: '2024-03-18T09:00:00Z',
    is_active: true,
    created_at: '2024-03-18T09:00:00Z',
    updated_at: '2024-03-18T09:00:00Z'
  },
  {
    id: 'job-7',
    company_id: 'comp-2',
    title: 'Data Scientist',
    department: 'Data Science',
    location: 'Boston, MA',
    employment_type: 'full-time',
    salary_range: '$140,000 - $180,000',
    description: 'Help us build ML models that predict environmental impact and recommend sustainable practices. You\'ll work with large datasets from IoT sensors and public sources.',
    requirements: [
      '5+ years in data science',
      'Experience with Python, TensorFlow/PyTorch',
      'Background in environmental science is a plus',
      'Strong statistics knowledge',
      'Experience with big data tools'
    ],
    benefits: [],
    posted_at: '2024-03-14T10:00:00Z',
    is_active: true,
    created_at: '2024-03-14T10:00:00Z',
    updated_at: '2024-03-14T10:00:00Z'
  },
  {
    id: 'job-8',
    company_id: 'comp-2',
    title: 'Sustainability Consultant',
    department: 'Consulting',
    location: 'Remote',
    employment_type: 'remote',
    salary_range: '$90,000 - $120,000',
    description: 'Work directly with clients to help them understand and act on their sustainability data. You\'ll translate complex analytics into actionable recommendations.',
    requirements: [
      '3+ years in sustainability consulting',
      'Knowledge of ESG frameworks',
      'Strong presentation skills',
      'Experience with carbon accounting',
      'Client-facing experience'
    ],
    benefits: [],
    posted_at: '2024-03-16T11:00:00Z',
    is_active: true,
    created_at: '2024-03-16T11:00:00Z',
    updated_at: '2024-03-16T11:00:00Z'
  },
  {
    id: 'job-9',
    company_id: 'comp-2',
    title: 'Full Stack Developer',
    department: 'Engineering',
    location: 'Denver, CO',
    employment_type: 'full-time',
    salary_range: '$110,000 - $150,000',
    description: 'Build features across our entire stack, from React dashboards to Python APIs. We\'re looking for someone who loves working on impactful products.',
    requirements: [
      '3+ years of full-stack experience',
      'React and Python proficiency',
      'Experience with data visualization',
      'Database design skills',
      'Interest in sustainability'
    ],
    benefits: [],
    posted_at: '2024-03-11T09:00:00Z',
    is_active: true,
    created_at: '2024-03-11T09:00:00Z',
    updated_at: '2024-03-11T09:00:00Z'
  },
  {
    id: 'job-10',
    company_id: 'comp-2',
    title: 'Part-time Content Writer',
    department: 'Marketing',
    location: 'Remote',
    employment_type: 'part-time',
    salary_range: '$30 - $45/hr',
    description: 'Create compelling content about sustainability and our platform. You\'ll write blog posts, case studies, and social media content.',
    requirements: [
      '1+ year of content writing experience',
      'Interest in environmental topics',
      'SEO knowledge',
      'Strong research skills'
    ],
    benefits: [],
    posted_at: '2024-03-17T14:00:00Z',
    is_active: true,
    created_at: '2024-03-17T14:00:00Z',
    updated_at: '2024-03-17T14:00:00Z'
  }
];

export const demoCredentials = [
  { email: 'recruiter@techflow.io', password: 'Demo123!', companySlug: 'techflow' },
  { email: 'recruiter@greenleaf.io', password: 'Demo123!', companySlug: 'greenleaf' },
  { email: 'candidate@demo.io', password: 'Demo123!', type: 'candidate' }
];
