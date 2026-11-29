// Certificates hung on the clothesline. The first four hang on the home page; "See all" appears when there are more.
//
// Fields:
//   title, issuer      required
//   kind               shown on the drawn card, e.g. 'Certification', 'Course', 'Achievement'
//   code               exam or course code, e.g. 'AI-900' (optional)
//   date               e.g. 'Mar 2025' (optional)
//   credentialId       (optional)
//   skills             list of short skill names (optional)
//   color              accent for the drawn card, peg tag and frame
//   image              path to a scan or screenshot in assets/certificates/ (optional; a drawn card is shown until added)
//   pdf                path or URL to the original PDF (optional)
//   verify             public verification URL (optional)
export const certificates = [
  // From LinkedIn › Licenses & certifications, newest first.
  {
    title: 'Azure Data Fundamentals',
    issuer: 'Microsoft',
    kind: 'Microsoft Certified',
    code: 'DP-900',
    date: 'Sep 2026',
    credentialId: 'wBMXG-2FMV',
    skills: ['Microsoft Azure', 'NoSQL'],
    color: '#1f9c72',
    verify: 'https://www.certiport.com/portal/pages/credentialverification.aspx?code=wBMXG-2FMV',
  },
  {
    title: 'Cybersecurity for Everyone',
    issuer: 'Coursera · University of Maryland',
    kind: 'Course',
    date: 'Aug 2026',
    credentialId: 'CO542N1Z9NQ3',
    skills: ['Cybersecurity'],
    color: '#d9536d',
  },
  {
    title: 'Azure AI Fundamentals',
    issuer: 'Microsoft',
    kind: 'Course',
    date: 'Nov 2025',
    credentialId: 'CPGC-uICL',
    skills: ['Artificial Intelligence (AI)'],
    color: '#2f8fd0',
  },
  {
    title: 'Python Fundamentals',
    issuer: 'Infosys Springboard',
    kind: 'Course',
    date: 'Oct 2025',
    skills: ['Python'],
    color: '#d8962a',
  },
];

export const homeCount = 4;
