// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Harmeet Singh',
  title: 'Software Development Engineer II at Microsoft',
  location: 'Redmond, WA',
  photo: '/profile.jpg',
  summary:
    'I build backend services, APIs and AI tooling. Currently at Microsoft developing AI tools and services for internal teams, previously at Zillow and Amazon. M.S. in Computer Science from USC.',
  links: {
    github: 'https://github.com/harmeet651',
    linkedin: 'https://www.linkedin.com/in/harmeet651',
    email: '', // e.g. 'you@example.com' (shown publicly)
    resume: '', // e.g. '/resume.pdf' after adding the file to public/
  },
}

export const experience = [
  {
    role: 'Software Development Engineer II',
    company: 'Microsoft',
    location: 'Redmond, WA',
    period: '2026 – Present',
    points: ['Developing AI tools and services for internal teams.'],
  },
  {
    role: 'Software Development Engineer II',
    company: 'Zillow',
    period: 'Aug 2021 – Jan 2026',
    points: [
      'Led the design and development of microservices that fetch loan data from Salesforce, giving 100,000+ real estate agents lead updates through a status tracker.',
      'Implemented GraphQL subgraphs and APIs that let agents download pre-approval letters, contributing to a 60% YoY revenue increase and $5M+ in closed leads and loans revenue.',
      'Used AI coding tools such as Cursor to write authorization logic and tests across services.',
      'Led user-story planning and drove intra- and inter-team collaboration using Agile practices.',
      'Mentored 4 teammates through onboarding, coding practices and operational work.',
    ],
  },
  {
    role: 'Software Development Engineer',
    company: 'Amazon',
    location: 'Seattle, WA',
    period: 'Mar 2020 – Aug 2021',
    points: [
      'Worked on a remote strategy service that provides content for the Amazon Home, Detail and Mobile pages.',
      'Built and ran experiments with personalized and trending-data generator algorithms to serve high-quality shoppable images, using AWS Lambda, ECS and DynamoDB.',
      'Led the worldwide rollout of card widgets across all AWS Regions, partnering with senior engineers and business teams to improve customer retention and reach.',
      'Introduced profiling to JVM-based systems to track CPU utilization.',
      'Rewrote existing features in TypeScript as part of an Amazon-wide platform migration, simplifying deployments and reaching 90%+ test coverage.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'LoanBeam (NMS)',
    location: 'Dallas, TX',
    period: 'May 2019 – Aug 2019',
    points: [
      'Developed application modules, including the login system and REST API authentication, using Agile and TDD.',
    ],
  },
  {
    role: 'Research Developer',
    company: 'USC Health Sciences Campus',
    location: 'Los Angeles, CA',
    period: 'Jul 2018 – Jun 2019',
    points: [
      "Programmed VR games for Parkinson's disease patients that train hand and leg movement, including virtual hands driven by brain activity and a word game for cognitive exercise.",
    ],
    link: { label: 'Watch demo', href: 'https://www.youtube.com/watch?v=UlrLAX55pvU' },
  },
  {
    role: 'Researcher',
    company: 'University of Delhi',
    points: [
      'Published research on an arithmetic formula that helps students solve math problems (IJARCET, ISSN 2278-1323).',
    ],
  },
]

export const education = [
  {
    degree: 'Post Graduate Program, Generative AI for Business Applications',
    school: 'The University of Texas at Austin',
    period: 'Jun 2025 – Jan 2026',
  },
  {
    degree: "Master's in Computer Science",
    school: 'University of Southern California',
    period: '2019',
  },
  {
    degree: 'B.Tech in Computer Science',
    school: 'University of Delhi',
    period: '2017',
  },
]

export const skills = {
  Languages: ['Java', 'C#', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'GraphQL', 'Terraform'],
  Web: ['React', 'Next.js', 'Node.js', 'REST APIs', 'OAuth', 'HTML', 'CSS'],
  'Cloud & Frameworks': ['AWS (Lambda, ECS, CDK, CloudFormation, CloudWatch)', 'Spring Boot', 'ASP.NET MVC'],
  Databases: ['DynamoDB', 'SQL Server', 'Oracle', 'PostgreSQL'],
  'Testing & Tools': ['JUnit', 'TestNG', 'Mockito', 'Cypress', 'RestAssured', 'Git', 'Splunk', 'Prometheus', 'Datadog'],
  'AI Tools': ['Prompt engineering', 'Cursor', 'ChatGPT', 'Codeium'],
}

const yt = (id) => `https://www.youtube.com/watch?v=${id}`
const gh = (repo) => `https://github.com/harmeet651/${repo}`

export const projects = [
  {
    name: 'FindPlaces',
    description: 'Search for nearby places and see details, photos and reviews from Google and Yelp.',
    stack: ['Node.js', 'Express', 'jQuery', 'Bootstrap', 'Google Places API', 'Yelp API'],
    code: gh('FindPlaces'),
    demo: yt('xtxW_YPvEZw'),
  },
  {
    name: 'FindPlaces for Android',
    description: 'Android app to find nearby places, with photos, directions and reviews.',
    stack: ['Java', 'Android', 'Node.js', 'Express', 'Google Maps API', 'Yelp API'],
    code: gh('FindPlacesAndoidApp'),
  },
  {
    name: 'WeatherApp',
    description: 'Current conditions and forecast for your location or any city, plus weather in top cities.',
    stack: ['Node.js', 'Express', 'AccuWeather API', 'CSS animations'],
    code: gh('WeatherApp'),
    demo: yt('2Ipz9UOh_A0'),
  },
  {
    name: 'RentalCars',
    description: 'Lets a rental store manager manage customers and the car inventory.',
    stack: ['C#', 'ASP.NET MVC', 'SQL Server', 'Stored procedures'],
    code: gh('RentalCars'),
    demo: yt('zWB20am95mg'),
  },
  {
    name: 'Emotive',
    description: 'Messaging app that stores messages in a database and sends and replies by SMS.',
    stack: ['Node.js', 'PostgreSQL', 'Twilio'],
    code: gh('Emotive'),
    demo: yt('JHoeJPVkkzs'),
  },
  {
    name: 'Django Blog',
    description: 'A blog website with posts and pages.',
    stack: ['Python', 'Django', 'Bootstrap'],
    code: gh('Django__Project'),
    demo: 'https://youtu.be/dsVFQrh4niI',
  },
  {
    name: 'SpaceBall',
    description: 'A runner game: dodge obstacles through a maze, with tutorial, respawns and countdown.',
    stack: ['Unity', 'C#'],
    code: gh('SpaceBall'),
    demo: yt('1InCvmzD1pg'),
  },
  {
    name: 'FishyFlapper',
    description: 'A tap-to-flap mobile game.',
    stack: ['Unity', 'C#'],
    code: gh('FishyFlapper'),
  },
  {
    name: 'Alexa MentorPal',
    description: 'An Alexa skill that plays audio between parts of a conversation.',
    stack: ['Alexa Skills Kit', 'Node.js', 'AWS Lambda'],
    code: gh('alexaMentorPal'),
  },
  {
    name: 'WordPlay VR Site',
    description: "Website for WordPlay VR, a VR word game built at USC for Parkinson's patients.",
    stack: ['HTML', 'CSS', 'Bootstrap'],
    code: gh('WordPlay-Vr-Site'),
    demo: yt('UlrLAX55pvU'),
  },
]
