// All site text lives here. Edit this file to update the portfolio.
// Anything wrapped in [brackets] is a placeholder to replace with your résumé details.

export const profile = {
  name: 'Harmeet Singh',
  title: '[Software Engineer]',
  location: '[City, State]',
  summary:
    "[Two or three sentences about you: what you build, what you're good at, and what you're looking for next.]",
  links: {
    github: 'https://github.com/harmeet651',
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    email: '', // e.g. 'you@example.com' (shown publicly)
    resume: '', // e.g. '/resume.pdf' after adding the file to public/
  },
}

export const experience = [
  {
    role: '[Job title]',
    company: '[Company]',
    period: '[Start] – [End]',
    points: ['[What you built or owned, with impact]', '[Another highlight]'],
  },
  {
    role: '[Job title]',
    company: '[Company]',
    period: '[Start] – [End]',
    points: ['[Highlight]'],
  },
]

export const education = [
  {
    degree: '[Degree, Major]',
    school: '[University]',
    period: '[Year] – [Year]',
  },
]

export const skills = {
  Languages: ['[Java]', '[JavaScript]', '[Python]', '[C#]'],
  Frameworks: ['[React]', '[Node.js / Express]', '[Spring]', '[ASP.NET MVC]'],
  Tools: ['[Git]', '[SQL Server]', '[PostgreSQL]', '[AWS]'],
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
    description: 'Landing website for the WordPlay VR game.',
    stack: ['HTML', 'CSS', 'Bootstrap'],
    code: gh('WordPlay-Vr-Site'),
  },
]
