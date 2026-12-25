// Certificates hung on the clothesline. The first four hang on the home page; "See all" appears when there are more.
//
// Fields:
//   title, issuer      required
//   kind               shown on the drawn card, e.g. 'Certification', 'Course', 'Achievement'
//   code               exam or course code, e.g. 'AI-900' (optional)
//   date               e.g. 'Mar 2025' (optional)
//   credentialId       (optional)
//   team               hackathon team name (optional)
//   result             placing, highlighted in the note, e.g. 'Top 10 team' (optional)
//   skills             list of short skill names (optional)
//   color              accent for the drawn card, peg tag and frame
//   image              path to a scan or screenshot in assets/certificates/ (optional; a drawn card is shown until added)
//   pdf                path or URL to the original PDF (optional)
//   verify             public verification URL (optional)
export const certificates = [
  // Hackathons first in the chosen order, then certifications and courses. New certificates go at the top of their group.
  {
    title: 'Digital Campus 2.0 on Google Cloud',
    issuer: '#HackSprint · Google Cloud × Chitkara University',
    kind: 'Hackathon',
    result: 'Top 10 team',
    team: 'PowerRangers',
    date: '18 Dec 2026',
    color: '#4285f4',
    image: 'assets/certificates/digital-campus-2-google-cloud.webp',
  },
  {
    title: 'The Builder’s Theory 1.0',
    issuer: 'Nexara AI Club, Chitkara University × Hacker Cult',
    kind: 'Hackathon',
    date: '25 Dec 2026',
    team: 'OverCooked Brains',
    color: '#c99a3a',
    image: 'assets/certificates/builders-theory-1.webp',
  },
  {
    title: 'PECathon 2026',
    issuer: 'PECFEST LOCUS 2026',
    kind: 'Hackathon',
    result: 'Top 40 team',
    team: 'OverCooked Brains',
    date: '30 Oct – 1 Nov 2026',
    color: '#b8913f',
    image: 'assets/certificates/pecathon-2026.webp',
  },
  {
    title: 'Graviton Hackathon 2026',
    issuer: 'CGC University, Mohali',
    kind: 'Hackathon',
    date: '31 Oct – 1 Nov 2026',
    team: 'The Cupids',
    color: '#8e4a8a',
    image: 'assets/certificates/graviton-2026.webp',
  },
  {
    title: 'Omnirush Agentic Buildathon 2026',
    issuer: 'Omnirush · Unstop',
    kind: 'Hackathon',
    date: '5 Nov 2026',
    color: '#6a3fe0',
    image: 'assets/certificates/omnirush-buildathon-2026.webp',
  },
  {
    title: 'Build With Bharat 5.0',
    issuer: 'Codeverse · Unstop',
    kind: 'Hackathon',
    date: '21 Nov 2026',
    team: 'Hackstreet Boys',
    color: '#3a7bd5',
    image: 'assets/certificates/build-with-bharat-5.webp',
  },
  {
    title: 'Synapase 3.0',
    issuer: 'Kalindi College, University of Delhi · Unstop',
    kind: 'Hackathon',
    date: '28 Nov 2026',
    team: 'OverCooked Brains',
    color: '#2f5f9e',
    image: 'assets/certificates/synapase-3.webp',
  },
  {
    title: 'NexHack 2.0',
    issuer: 'NexVerse IITM, Janakpuri',
    kind: 'Hackathon',
    date: '5 Sep 2026',
    color: '#7b4fd6',
    image: 'assets/certificates/nexhack-2.webp',
  },
  {
    title: 'Hack Helix 2026',
    issuer: 'Thapar Institute of Engineering and Technology',
    kind: 'Hackathon',
    date: '18 Apr 2026',
    team: 'OOPtimal Minds',
    color: '#c9a227',
    image: 'assets/certificates/hack-helix-2026.webp',
  },
  {
    title: 'From Tokens to Transformers',
    issuer: 'IIT Guwahati · Unstop',
    kind: 'Course',
    date: '16 Nov 2026',
    skills: ['Generative AI', 'Large language models'],
    color: '#1d4f8c',
    image: 'assets/certificates/tokens-to-transformers.webp',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Claude Academy',
    kind: 'Course',
    date: '5 Oct 2026',
    skills: ['Model Context Protocol (MCP)'],
    color: '#629987',
    image: 'assets/certificates/introduction-to-mcp.webp',
    verify: 'https://academy.claude.com/verify/cd75c19483d1ec447d4472ccd3dc8b98',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Claude Academy',
    kind: 'Course',
    date: '7 Oct 2026',
    skills: ['Claude Code'],
    color: '#629987',
    image: 'assets/certificates/claude-code-in-action.webp',
    verify: 'https://academy.claude.com/verify/60388289ae43975c963069cde4e6b4f5',
  },
  {
    title: 'Azure Data Fundamentals',
    issuer: 'Microsoft',
    kind: 'Microsoft Certified',
    code: 'DP-900',
    date: 'Sep 2026',
    credentialId: 'wBMXG-2FMV',
    skills: ['Microsoft Azure', 'NoSQL'],
    color: '#1f9c72',
    image: 'assets/certificates/azure-data-fundamentals.webp',
    verify: 'https://www.certiport.com/portal/pages/credentialverification.aspx?code=wBMXG-2FMV',
  },
  {
    title: 'Cybersecurity for Everyone',
    issuer: 'Coursera · University of Maryland',
    kind: 'Course',
    date: 'Aug 2026',
    credentialId: 'CO542NI79NQ3',
    skills: ['Cybersecurity'],
    color: '#d9536d',
    image: 'assets/certificates/cybersecurity-for-everyone.webp',
    verify: 'https://www.coursera.org/verify/CO542NI79NQ3',
  },
  {
    title: 'Azure AI Fundamentals',
    issuer: 'Microsoft',
    kind: 'Course',
    date: 'Nov 2025',
    credentialId: 'CPGC-uTCL',
    skills: ['Artificial Intelligence (AI)'],
    color: '#2f8fd0',
    image: 'assets/certificates/azure-ai-fundamentals.webp',
    verify: 'https://www.certiport.com/portal/pages/credentialverification.aspx?code=CPGC-uTCL',
  },
  {
    title: 'Python Fundamentals',
    issuer: 'Infosys Springboard',
    kind: 'Course',
    date: 'Oct 2025',
    skills: ['Python'],
    color: '#d8962a',
    image: 'assets/certificates/python-fundamentals.webp',
  },
];

export const homeCount = 4;
