import { FAQS, answerText } from './faqs.js';
import { COURSES, EMAIL, FOUNDERS_2026, INSTAGRAM_URL, LATER_2027, MASTERCLASS, MAX_PLACES, MODULES, PRICE, ROUTES, SITE_URL, TRAINED, TYPEFORM_URL } from './site.js';

// Structured data and the llms.txt summary, built from site.js so they change with the dates and prices.
// Only facts that appear on the page itself go in here.

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#maggie-paterson`;

const COURSE_DESCRIPTION =
  'A one-day, CPD-accredited Barre instructor certification for movement professionals: eight modules combining classical Barre technique with intelligent movement, strength, alignment, musicality and confident teaching practice, followed by up to three months of practice and a video assessment.';

export function homeJsonLd() {
  const instance = (c) => ({
    '@type': 'CourseInstance',
    name: `${c.long}, ${c.venue}`,
    courseMode: 'Onsite',
    courseWorkload: 'PT8H',
    startDate: c.startISO,
    endDate: c.endISO,
    location: {
      '@type': 'Place',
      name: c.venue,
      address: { '@type': 'PostalAddress', addressLocality: `${c.area}, London`, addressCountry: 'GB' },
    },
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      price: PRICE.amount,
      priceCurrency: PRICE.currency,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/#dates`,
    },
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': ORG_ID,
        name: 'UK Barre Academy',
        alternateName: 'UBA',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/media/uba-logo-black.png`,
        email: EMAIL,
        sameAs: [INSTAGRAM_URL],
        founder: { '@id': FOUNDER_ID },
        areaServed: 'GB',
        // Organisation-level only: UBA is a CIMSPA Education Partner; the course is not (yet) CIMSPA-endorsed.
        description: 'Barre instructor training in London, founded by Maggie Paterson. A CIMSPA Education Partner and CPD-accredited training provider.',
      },
      {
        '@type': 'Person',
        '@id': FOUNDER_ID,
        name: 'Maggie Paterson',
        jobTitle: 'Founder',
        image: `${SITE_URL}/media/maggie-paterson-barre-teacher-port-de-bras.jpg`,
        worksFor: { '@id': ORG_ID },
        description: 'Founder of UK Barre Academy, with more than 40 years of professional teaching experience and classical ballet foundations, across dance, Pilates, yoga and fitness.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'UK Barre Academy',
        inLanguage: 'en-GB',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/#instructor-course`,
        name: 'UBA Instructor Training Course',
        image: [`${SITE_URL}/media/uk-barre-academy-barre-instructor-training-london.jpg`, `${SITE_URL}/media/barre-instructor-certification-cohort-at-the-barre.jpg`, `${SITE_URL}/media/barre-instructor-training-arabesque-at-the-barre.jpg`],
        description: COURSE_DESCRIPTION,
        provider: { '@id': ORG_ID },
        inLanguage: 'en-GB',
        educationalCredentialAwarded: 'UK Barre Academy Instructor certification (CPD accredited)',
        syllabusSections: MODULES.map((name) => ({ '@type': 'Syllabus', name })),
        offers: {
          '@type': 'Offer',
          category: 'Paid',
          price: PRICE.amount,
          priceCurrency: PRICE.currency,
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#dates`,
        },
        hasCourseInstance: COURSES.map(instance),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: answerText(f.a) },
        })),
      },
    ],
  };
}

// <script type="application/ld+json"> body; "<" is escaped so the JSON can never close the tag.
export const jsonLdScript = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// A plain-language summary for AI assistants and answer engines (https://llmstxt.org).
export function llmsTxt() {
  return `# UK Barre Academy

> UK Barre Academy (UBA): raising the standard of Barre education. Rooted in ballet, grounded in technique, designed for professionals. UBA's instructor training course is a one-day, independently CPD-accredited certification in London for qualified movement professionals, founded by Maggie Paterson (more than 40 years of professional teaching, with classical ballet foundations). UK Barre Academy is a CIMSPA Education Partner and a CPD-accredited training provider (CPD accreditation by The CPD Standards Office). ${TRAINED} teachers trained in the 2026 Founders programme.

## The course

- Format: one intensive day in person (times by date, listed below), 8 modules, 8 CPD hours, up to ${MAX_PLACES} trainees.
- After the day: up to 3 months to practise, then a practical video assessment teaching all eight modules, and UBA certification once passed.
- Fee: ${PRICE.now}, the standard 2027 course fee, a one-off enrolment. No compulsory annual membership, licence or per-class fees.
- Includes: one training day with eight teaching hours, led by Maggie Paterson with a qualified UBA instructor; a comprehensive training manual; access to the practice video library and occasional Zoom classes after the day; one year's complimentary UBA membership for resources and support; the standard practical video assessment (teaching all eight modules) and certification once passed. No compulsory membership fee to keep teaching the method.
- Suitable for: Pilates instructors, yoga teachers, personal trainers, group exercise instructors, dance teachers, experienced dancers and other qualified fitness professionals adding Barre.

## Modules

${MODULES.map((m) => `- ${m}`).join('\n')}

## 2027 dates (booking now, ${PRICE.now})

${COURSES.map((c) => `- ${c.long}, ${c.time}, at ${c.venue}, ${c.area}, London. Book: ${SITE_URL}/#dates`).join('\n')}
- ${LATER_2027.title}: ${LATER_2027.detail}. Register your interest: ${TYPEFORM_URL}

## 2026 Founders programme (completed, all sold out)

${FOUNDERS_2026.map((d) => `- ${d.date}${d.venue ? `, ${d.venue}` : ''}`).join('\n')}

## Free Zoom barre class

- ${MASTERCLASS.when}, ${MASTERCLASS.time}, live on Zoom with Maggie Paterson, introducing the UBA Method. Free. Register: ${SITE_URL}/${ROUTES.masterclass.replace('./', '')}

## Frequently asked questions

${FAQS.map((f) => `### ${f.q}\n\n${answerText(f.a)}`).join('\n\n')}

## Pages

- [Homepage](${SITE_URL}/): the method, Maggie Paterson, the curriculum, reviews, 2027 dates and fee
- [Free Zoom barre class, 5 January 2027](${SITE_URL}/masterclass)
- [Terms and Conditions](${SITE_URL}/terms-and-conditions): booking, cancellations and refunds
- [Privacy Policy](${SITE_URL}/privacy-policy)
- [Complaints Policy](${SITE_URL}/complaints-policy)

## Contact

- Email: ${EMAIL}
- Instagram: ${INSTAGRAM_URL}
`;
}
