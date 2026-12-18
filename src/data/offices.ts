// Office-specific landing pages for the two physical offices. Content here is deliberately
// different per office (address, focus, neighborhoods, FAQs) so the pages are not templates.
// Only verifiable local references are used: no drive times, statistics or awards.
import { SITE } from './site';

export interface OfficeFaq { q: string; a: string }
export interface OfficeData {
  id: 'aliso-viejo' | 'newport-beach';
  city: string;
  path: string;
  officeName: string;
  address: { street: string; city: string; region: string; postal: string; country: string };
  directionsUrl: string;
  geo: { lat: number; lng: number };
  title: string;
  description: string;
  h1: string;
  h1Accent: string;
  eyebrow: string;
  pill: string;
  lede: string;
  breadcrumbName: string;
  keywords: string[];
  officeBlurb: string;
  visitNotes: string[];
  houseCall: { title: string; intro: string; goodFor: string[]; note: string };
  officeVisit: { title: string; intro: string; goodFor: string[]; note: string };
  availabilityIntro: string;
  focus: { eyebrow: string; title: string; intro: string; items: { label: string; href: string }[]; extraTitle?: string; extra?: string[] };
  hoodsTitle: string;
  hoodsIntro: string;
  hoodGroups: { title: string; text: string; items: string[] }[];
  nearby: { name: string; path: string }[];
  schemaAreas: string[];
  faqs: OfficeFaq[];
  otherOffice: { city: string; path: string; line: string };
}

const phone = SITE.phone;
const phoneLink = `<a href="${SITE.phoneHref}">${phone}</a>`;
const hours = SITE.hours.label;

export const OFFICES: Record<'aliso-viejo' | 'newport-beach', OfficeData> = {
  'aliso-viejo': {
    id: 'aliso-viejo',
    city: 'Aliso Viejo',
    path: '/aliso-viejo-ca/',
    officeName: `${SITE.name} — Aliso Viejo Office`,
    address: SITE.address,
    directionsUrl: SITE.directionsUrl,
    geo: SITE.geo,
    title: 'House Call Doctor & Primary Care Physician in Aliso Viejo, CA',
    description: `Dr. Sina Khaneki, MD, MPH offers house calls and office visits in Aliso Viejo, 7 days a week. Same-day or next-day when possible. Call ${phone}.`,
    h1: 'House Call Doctor & Primary Care Physician',
    h1Accent: 'in Aliso Viejo, CA',
    eyebrow: 'Aliso Viejo Office · 15 Mareblu',
    pill: 'Office on Mareblu · House Calls · 7 Days a Week',
    lede: 'Dr. Sina Khaneki, MD, MPH is a board-certified Internal Medicine physician who cares for adults 18 and older, in person at his Aliso Viejo office on Mareblu or at your home. Appointments are available seven days a week, with same-day and next-day visits whenever the schedule allows.',
    breadcrumbName: 'Aliso Viejo Office & House Calls',
    keywords: ['House Call Doctor Aliso Viejo', 'Primary Care Physician Aliso Viejo'],
    officeBlurb: 'Our Aliso Viejo office is where Dr. Khaneki sees patients in person for physicals, follow-ups, and ongoing primary care. If getting out of the house is hard, or your day is simply full, the same physician can come to you.',
    visitNotes: [
      'Visits are by appointment, so please call or request a visit before you come.',
      'Telemedicine is available when an in-person exam is not needed.',
      'Adults 18 and older.',
    ],
    houseCall: {
      title: 'House calls in Aliso Viejo',
      intro: 'Dr. Khaneki travels to your home, workplace, or senior living community in Aliso Viejo, so you can be seen without the drive or the waiting room.',
      goodFor: [
        'Recovering from an illness or procedure and not up to travel',
        'Older adults, or adults caring for an aging parent',
        'Patients with limited mobility',
        'Busy schedules, including working from home',
      ],
      note: 'Tell us about any gate, building, or visitor instructions when you book so your visit starts smoothly.',
    },
    officeVisit: {
      title: 'Office visits on Mareblu',
      intro: 'Come to our Aliso Viejo office at 15 Mareblu, Suite 230A, for an unhurried visit with Dr. Khaneki.',
      goodFor: [
        'Annual physical exams and preventive care',
        'Follow-ups for blood pressure, cholesterol, diabetes, and other chronic conditions',
        'Medication reviews and lab or imaging results',
        'Medical weight loss visits',
      ],
      note: 'If a concern is better handled at home or by video, Dr. Khaneki will tell you.',
    },
    availabilityIntro: 'Aliso Viejo patients can reach us every day of the week.',
    focus: {
      eyebrow: 'Primary Care in Aliso Viejo',
      title: 'Your Primary Care Physician in Aliso Viejo',
      intro: 'Dr. Khaneki is an Internal Medicine physician, so one doctor can follow your whole health picture over time: prevention, ongoing conditions, and the everyday problems that come up in between.',
      items: [
        { label: 'Primary Care', href: '/aliso-viejo-ca/primary-care/' },
        { label: 'Concierge Medicine', href: '/aliso-viejo-ca/concierge-medicine/' },
        { label: 'Preventive Medicine', href: '/aliso-viejo-ca/preventive-medicine/' },
        { label: 'Physical Exams', href: '/aliso-viejo-ca/physical-exams/' },
        { label: 'Chronic Disease Management', href: '/aliso-viejo-ca/chronic-disease-management/' },
        { label: 'Geriatric Medicine', href: '/aliso-viejo-ca/geriatric-medicine/' },
        { label: 'Medical Weight Loss', href: '/aliso-viejo-ca/weight-loss-treatment/' },
        { label: 'Sick Visits', href: '/aliso-viejo-ca/sick-visits/' },
        { label: 'Telemedicine', href: '/aliso-viejo-ca/telemedicine/' },
        { label: 'Personal Injury & Auto Accident Care', href: '/aliso-viejo-ca/personal-injury-auto-accident-care/' },
      ],
    },
    hoodsTitle: 'House Calls Across Aliso Viejo and Nearby Laguna Communities',
    hoodsIntro: 'House calls are available throughout Aliso Viejo (ZIP 92656), and our office also sees patients from neighboring cities. Availability depends on location and the day’s schedule, so please call to confirm.',
    hoodGroups: [
      {
        title: 'Town Center and central Aliso Viejo',
        text: 'Neighborhoods in and around the Aliso Viejo Town Center.',
        items: ['Aliso Viejo Town Center area', 'Vantis', 'Westridge', 'Heather Ridge'],
      },
      {
        title: 'Glenwood and northern Aliso Viejo',
        text: 'The residential area around the Aliso Viejo Country Club.',
        items: ['Glenwood'],
      },
      {
        title: 'Hillside neighborhoods',
        text: 'Hillside and canyon-edge communities in the city.',
        items: ['Pacific Ridge', 'Canyon Vistas', 'Canyon View Estates'],
      },
      {
        title: 'Senior living',
        text: 'Visits at senior living communities in Aliso Viejo, arranged with you and the community.',
        items: ['Senior living communities'],
      },
    ],
    nearby: [
      { name: 'Laguna Niguel', path: '/laguna-niguel-ca/' },
      { name: 'Laguna Hills', path: '/laguna-hills-ca/' },
      { name: 'Laguna Beach', path: '/laguna-beach-ca/' },
      { name: 'Mission Viejo', path: '/mission-viejo-ca/' },
    ],
    schemaAreas: ['Aliso Viejo', 'Laguna Niguel', 'Laguna Hills', 'Laguna Beach', 'Mission Viejo'],
    faqs: [
      {
        q: 'Where is your Aliso Viejo office?',
        a: `Our Aliso Viejo office is at ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postal}. You can <a href="${SITE.directionsUrl}" target="_blank" rel="noopener">get directions on Google Maps</a>. Visits are by appointment, so please call ${phoneLink} or request a visit first.`,
      },
      {
        q: 'Do you make house calls in Aliso Viejo, or do I have to come to the office?',
        a: 'Either. Dr. Khaneki sees patients at the Aliso Viejo office and also visits homes, workplaces, and senior living communities in Aliso Viejo. When you call, tell us what is going on and we will help you choose, and Dr. Khaneki will let you know if a concern needs an in-person exam.',
      },
      {
        q: 'How soon can I be seen as a primary care patient in Aliso Viejo?',
        a: `We offer appointments seven days a week, ${hours}, and aim for same-day or next-day visits whenever the schedule allows. The quickest way to find an opening is to call ${phoneLink}.`,
      },
      {
        q: 'Can Dr. Khaneki be my primary care physician?',
        a: 'Dr. Khaneki provides concierge primary care to adults 18 and older, including preventive care, chronic condition management, and medication review. See the <a href="/membership/">membership page</a> for how it works, or read about <a href="/aliso-viejo-ca/concierge-medicine/">concierge medicine</a>.',
      },
      {
        q: 'Do you visit Laguna Niguel and Laguna Hills from the Aliso Viejo office?',
        a: 'Yes. Our Aliso Viejo office is a neighbor to both cities, and we provide house calls in <a href="/laguna-niguel-ca/">Laguna Niguel</a> and <a href="/laguna-hills-ca/">Laguna Hills</a>. Availability depends on your location and the day’s schedule, so please call to confirm.',
      },
      {
        q: 'What does a visit cost?',
        a: 'A single visit is $500 with no membership required, or you can join Premier Membership at $500 per month with a 1-year membership. Fees are paid directly to the practice by check, cash, or credit card. Details are on the <a href="/membership/">membership page</a>.',
      },
      {
        q: 'Do you see patients under 18?',
        a: 'No. Orange County House Calls cares for adults 18 and older.',
      },
      {
        q: 'Is there another office I can use?',
        a: 'Yes. Dr. Khaneki also sees patients at our <a href="/newport-beach-ca/">Newport Beach office</a> at 1501 Superior Ave, Suite 111. It is the same physician and the same phone number, so choose whichever is more convenient.',
      },
    ],
    otherOffice: {
      city: 'Newport Beach',
      path: '/newport-beach-ca/',
      line: 'Closer to the coast? Dr. Khaneki also sees patients at 1501 Superior Ave, Suite 111, Newport Beach.',
    },
  },

  'newport-beach': {
    id: 'newport-beach',
    city: 'Newport Beach',
    path: '/newport-beach-ca/',
    officeName: `${SITE.name} — Newport Beach Office`,
    address: SITE.address2,
    directionsUrl: SITE.directionsUrl2,
    geo: { lat: 33.6292, lng: -117.9315 },
    title: 'Concierge Doctor in Newport Beach | Concierge Medicine',
    description: `Concierge medicine in Newport Beach: office visits at 1501 Superior Ave and house calls with Dr. Sina Khaneki, MD, MPH. 7 days a week. Call ${phone}.`,
    h1: 'Concierge Doctor',
    h1Accent: 'in Newport Beach, CA',
    eyebrow: 'Newport Beach Office · 1501 Superior Ave',
    pill: 'Concierge Medicine · Office & House Calls · 7 Days a Week',
    lede: 'Concierge medicine in Newport Beach with Dr. Sina Khaneki, MD, MPH, a board-certified Internal Medicine physician who cares for adults 18 and older. See him at our Superior Avenue office or have him come to your home, with same-day and next-day appointments whenever the schedule allows, seven days a week.',
    breadcrumbName: 'Newport Beach Office & Concierge Medicine',
    keywords: ['Concierge Medicine Newport Beach', 'Concierge Doctor Newport Beach'],
    officeBlurb: 'Our Newport Beach office on Superior Avenue gives Newport Beach patients an in-person home base for concierge primary care. For days when you would rather stay put, Dr. Khaneki can come to you across Newport Beach.',
    visitNotes: [
      'Visits are by appointment, so please call or request a visit before you come.',
      'Telemedicine is available when an in-person exam is not needed.',
      'Adults 18 and older.',
    ],
    houseCall: {
      title: 'House calls in Newport Beach',
      intro: 'Dr. Khaneki visits homes, hotels, workplaces, and senior living communities in Newport Beach, including the harbor islands and the hillside communities.',
      goodFor: [
        'Patients who would rather not leave home, the boat, or the office',
        'Visitors staying at a Newport Beach hotel or rental',
        'Older adults and their families',
        'Busy professionals who want care built around their day',
      ],
      note: 'Many Newport Beach neighborhoods have gates or harbor access. Share those details when you book and we will plan your visit around them.',
    },
    officeVisit: {
      title: 'Office visits on Superior Avenue',
      intro: 'Our Newport Beach office is at 1501 Superior Ave, Suite 111, where Dr. Khaneki sees concierge patients in person.',
      goodFor: [
        'Comprehensive annual exams and screenings',
        'Preventive and longevity-focused care planning',
        'Ongoing management of blood pressure, cholesterol, diabetes, and other conditions',
        'Coordinating referrals and specialist appointments',
      ],
      note: 'If a concern is better handled at home or by video, Dr. Khaneki will tell you.',
    },
    availabilityIntro: 'Newport Beach patients can reach us every day of the week.',
    focus: {
      eyebrow: 'Concierge Medicine in Newport Beach',
      title: 'What Concierge Medicine Looks Like With Dr. Khaneki',
      intro: 'Concierge medicine is a membership approach to primary care built around more time and easier access to your physician. These are some of the things Premier Membership is designed to provide.',
      items: [
        { label: 'Concierge Medicine', href: '/aliso-viejo-ca/concierge-medicine/' },
        { label: 'Premier Membership', href: '/membership/' },
        { label: 'Primary Care', href: '/aliso-viejo-ca/primary-care/' },
        { label: 'Preventive Medicine', href: '/aliso-viejo-ca/preventive-medicine/' },
        { label: 'Chronic Disease Management', href: '/aliso-viejo-ca/chronic-disease-management/' },
        { label: 'Geriatric Medicine', href: '/aliso-viejo-ca/geriatric-medicine/' },
        { label: 'Medical Weight Loss', href: '/aliso-viejo-ca/weight-loss-treatment/' },
        { label: 'Telemedicine', href: '/aliso-viejo-ca/telemedicine/' },
        { label: 'Personal Injury & Auto Accident Care', href: '/aliso-viejo-ca/personal-injury-auto-accident-care/' },
      ],
      extraTitle: 'Premier Membership is designed to include',
      extra: [
        'Longer, more personalized appointment times',
        'Same-day or next-day appointments with your physician whenever possible',
        'Comprehensive annual exams that go beyond the basics',
        'In-office visits, telemedicine, and house calls when medically appropriate',
        'Care coordination while you travel',
        'Help coordinating referrals and specialist appointments',
      ],
    },
    hoodsTitle: 'House Calls Across Newport Beach, From the Harbor to Newport Coast',
    hoodsIntro: 'House calls are available throughout Newport Beach, including Newport Coast and Corona del Mar. Availability depends on location and the day’s schedule, so please call to confirm.',
    hoodGroups: [
      {
        title: 'Newport Coast and Crystal Cove',
        text: 'The hillside communities above Crystal Cove State Park, including the Pelican Hill area.',
        items: ['Newport Coast', 'Crystal Cove', 'Pelican Hill area'],
      },
      {
        title: 'Corona del Mar',
        text: 'Corona del Mar village and the surrounding coastal neighborhoods. See our dedicated Corona del Mar page.',
        items: ['Corona del Mar'],
      },
      {
        title: 'Harbor islands and the Peninsula',
        text: 'Island and waterfront communities around Newport Harbor.',
        items: ['Balboa Island', 'Balboa Peninsula', 'Lido Isle', 'Linda Isle', 'Bayshores'],
      },
      {
        title: 'Central and upper Newport Beach',
        text: 'Established residential neighborhoods inland from the harbor and along Upper Newport Bay.',
        items: ['Eastbluff', 'Newport Heights', 'Westcliff', 'Dover Shores', 'Big Canyon', 'Harbor Ridge'],
      },
    ],
    nearby: [
      { name: 'Corona del Mar', path: '/corona-del-mar-ca/' },
      { name: 'Irvine', path: '/irvine-ca/' },
      { name: 'Laguna Beach', path: '/laguna-beach-ca/' },
    ],
    schemaAreas: ['Newport Beach', 'Newport Coast', 'Corona del Mar', 'Balboa Island', 'Lido Isle', 'Irvine'],
    faqs: [
      {
        q: 'Where is your Newport Beach office?',
        a: `Our Newport Beach office is at ${SITE.address2.street}, ${SITE.address2.city}, ${SITE.address2.region} ${SITE.address2.postal}. You can <a href="${SITE.directionsUrl2}" target="_blank" rel="noopener">get directions on Google Maps</a>. Visits are by appointment, so please call ${phoneLink} or request a visit first.`,
      },
      {
        q: 'What is concierge medicine, and how does it work in Newport Beach?',
        a: 'Concierge medicine is a membership approach to primary care that is built around longer visits and easier access to your physician. With Dr. Khaneki, membership can include in-office visits, telemedicine, and house calls when medically appropriate. Read more on our <a href="/aliso-viejo-ca/concierge-medicine/">concierge medicine page</a> or the <a href="/membership/">membership page</a>.',
      },
      {
        q: 'Do you make house calls in Newport Coast, Corona del Mar, and Balboa Island?',
        a: 'Yes. We provide house calls across Newport Beach, including Newport Coast, <a href="/corona-del-mar-ca/">Corona del Mar</a>, Balboa Island, Lido Isle, and the central neighborhoods. Availability depends on your location and the day’s schedule, so please call to confirm.',
      },
      {
        q: 'Can you see me at a hotel or on a visit to Newport Beach?',
        a: 'Yes, house calls can take place at a hotel or other place you are staying in Newport Beach. Call us with the location and the best time and we will confirm what is possible.',
      },
      {
        q: 'How soon can I be seen?',
        a: `We offer appointments seven days a week, ${hours}, and aim for same-day or next-day visits whenever the schedule allows. The quickest way to find an opening is to call ${phoneLink}.`,
      },
      {
        q: 'What does concierge care cost?',
        a: 'A single visit is $500 with no membership required, or you can join Premier Membership at $500 per month with a 1-year membership. Fees are paid directly to the practice by check, cash, or credit card. Membership plans are personalized, and not every plan is available to every patient.',
      },
      {
        q: 'Will I see the same doctor at both of your offices?',
        a: 'Yes. Dr. Khaneki sees patients at both the Newport Beach and <a href="/aliso-viejo-ca/">Aliso Viejo</a> offices and on house calls, and you reach the same team at the same number either way.',
      },
      {
        q: 'Do you see patients under 18?',
        a: 'No. Orange County House Calls cares for adults 18 and older.',
      },
    ],
    otherOffice: {
      city: 'Aliso Viejo',
      path: '/aliso-viejo-ca/',
      line: 'Dr. Khaneki also sees patients at 15 Mareblu, Suite 230A, Aliso Viejo.',
    },
  },
};
