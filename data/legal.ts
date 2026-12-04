// Copy for the Privacy policy and Code of conduct pages.
// Plain language on purpose. Have a lawyer look over the privacy policy before you rely on it.
import { contact } from "./site";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
};

export const legalUpdated = "December 2026";

/* ------------------------------------------------------------------ */
/* Privacy policy                                                      */
/* ------------------------------------------------------------------ */
export const privacy: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      `The Full Stackers Mentorship Program (FMP) runs this website. When this page says "we", it means the FMP team. If you have any question about your information, write to us at ${contact.email}.`,
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    paragraphs: ["We only collect what you choose to send us through the forms on this site."],
    list: [
      "Applying as a mentee: your name, email, phone or WhatsApp number (optional), the career path you chose, where you are right now, the hours you can give, and what you want to achieve.",
      "Applying as a mentor: your name, email, phone (optional), career path, current role and company, years in tech, and why you want to mentor.",
      "Either way: a portfolio, GitHub or LinkedIn link if you add one.",
      "Contacting us: your name, email, the topic you picked and your message.",
    ],
    after: [
      "The site also remembers whether you chose light or dark mode. That setting stays in your own browser and never reaches us. We don't use advertising or tracking cookies.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    list: [
      "To read and review your application, and to get back to you about it.",
      "To match mentees with the right mentor.",
      "To answer messages you send us.",
      "To send you information about the cohort you applied for.",
    ],
    after: ["We never sell your information, and we don't use it for advertising."],
  },
  {
    id: "who-sees-it",
    title: "Who sees it",
    paragraphs: ["Your information is seen by the FMP team, plus a small number of others where it's needed:"],
    list: [
      "If you're accepted as a mentee, your mentor sees the parts of your application that help them support you, such as your goals, level and career path.",
      "Services that help us run the site and our inbox, such as our website host, the service that delivers form messages, and our email provider. They handle your information only to provide that service to us.",
    ],
    after: ["We'll only share it with anyone else if the law requires us to."],
  },
  {
    id: "how-long",
    title: "How long we keep it",
    paragraphs: [
      "We keep application details for as long as we need them to run the cohort you applied for and to consider you for future cohorts. You can ask us to delete them at any time, and we will.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: ["Depending on where you live, data protection laws give you rights over your information. In practice, you can ask us to:"],
    list: [
      "Show you what information we hold about you.",
      "Correct anything that's wrong.",
      "Delete your information.",
      "Stop contacting you.",
    ],
    after: [
      `Email ${contact.email} and we'll handle it. If you're not happy with how we've dealt with your information, you can also complain to your local data protection authority. In Nigeria, that's the Nigeria Data Protection Commission.`,
    ],
  },
  {
    id: "keeping-it-safe",
    title: "Keeping it safe",
    paragraphs: [
      "We limit who can see applications and use trusted services to store them. No system is perfectly secure, so please don't send passwords, ID numbers or bank details through our forms. We'll never ask for them.",
    ],
  },
  {
    id: "under-18",
    title: "If you're under 18",
    paragraphs: ["Please get a parent's or guardian's permission before you apply or send us your details."],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "If we change how we handle your information, we'll update this page and the date at the top. If it's a big change, we'll let applicants know by email.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Code of conduct                                                     */
/* ------------------------------------------------------------------ */
export const conduct: LegalSection[] = [
  {
    id: "why",
    title: "Why we have this",
    paragraphs: [
      "People learn best when they feel safe enough to ask the question they think is silly. This code is how we protect that. It applies to everyone in FMP: mentees, mentors, volunteers and the team.",
      "It covers every FMP space: one-on-one sessions, group calls, community chats, events, meetups and demo days, online or in person.",
    ],
  },
  {
    id: "everyone",
    title: "What we expect from everyone",
    list: [
      "Show up. If you can't make a session, say so early. Everyone's time matters.",
      "Be kind and be honest. Feedback should help people grow, never make them small.",
      "Ask questions, even the ones that feel basic. And never mock someone else's question.",
      "Respect people's privacy. Don't share someone's work, messages, screen or recordings without asking first.",
      "Do your own work and give credit when you use someone else's.",
      "Keep things professional. FMP is a place to learn, not to sell or recruit.",
    ],
  },
  {
    id: "mentors",
    title: "For mentors",
    paragraphs: ["Mentors hold a lot of trust, so we ask a little more of you."],
    list: [
      "Never ask a mentee for money, gifts or unpaid work for your own projects.",
      "Keep the relationship professional. No romantic or sexual advances, ever.",
      "Don't push mentees into jobs, courses or products you benefit from.",
      "If you can't keep your commitment, tell us so we can make sure your mentee isn't left alone.",
    ],
  },
  {
    id: "mentees",
    title: "For mentees",
    list: [
      "Own your progress. Your mentor guides you, but the work is yours.",
      "Come to sessions with something to show or something to ask.",
      "Tell your mentor, or us, early if you're struggling or falling behind. We can help.",
    ],
  },
  {
    id: "not-okay",
    title: "What's not okay",
    paragraphs: ["We don't tolerate any of these, anywhere in FMP:"],
    list: [
      "Harassment, bullying, threats or intimidation.",
      "Discrimination because of gender, ethnicity, religion, disability, age, background or anything else about who someone is.",
      "Unwanted sexual comments, images or attention.",
      "Scams, spam, or pressuring people to buy or invest in anything.",
      "Sharing someone's personal details or private messages without their permission.",
    ],
  },
  {
    id: "reporting",
    title: "If something goes wrong",
    paragraphs: [
      `If someone makes you uncomfortable or breaks this code, tell us at ${contact.email} with "Code of conduct" in the subject line. You can also talk to any member of the FMP team directly.`,
      "We take every report seriously. We'll listen, keep your report as private as we can, and only share it with the people who need to know to deal with it. You won't be punished for raising a concern in good faith.",
    ],
  },
  {
    id: "what-happens",
    title: "What happens next",
    paragraphs: [
      "Depending on what happened, we may have a conversation with the person, give a warning, end a mentoring match, or remove someone from the program and its spaces. In serious cases, we may also involve the right authorities.",
    ],
  },
];
