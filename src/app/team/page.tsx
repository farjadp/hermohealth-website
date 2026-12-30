import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './team.css';

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the founders developing HermoHealth, a clinician-led workspace for tinnitus care.',
  alternates: { canonical: '/team' }
};

const team = [
  {
    name: 'Saeidreza Babaei Ashkezari', role: 'Founder and Chief Executive Officer', photo: 'saeidreza-babaei-ashkezari',
    bio: 'Leads HermoHealth. Has more than 10 years of experience in digital health and telemedicine, mental health and wellbeing, and medical devices.',
    linkedin: 'https://www.linkedin.com/in/saeidreza-babaei-ashkezari-54a1701a6/'
  },
  {
    name: 'Dr. Hamid Jalilvand', role: 'Co-founder, Research and Development', photo: 'hamid-jalilvand',
    bio: 'Leads research and development. Has more than 10 years of experience in medical devices, digital health and telemedicine.',
    linkedin: 'https://www.linkedin.com/in/hamid-jalilvand-ba523667/'
  },
  {
    name: 'Zahra Sadeghi Aghbash', role: 'Co-founder and Chief Marketing Officer', photo: 'zahra-sadeghi-aghbash',
    bio: 'Leads marketing. Has 3 to 5 years of experience in mental health and wellbeing.'
  },
  {
    name: 'Neda Sahebi Bazaz', role: 'Co-founder and Chief Operating Officer', photo: 'neda-sahebi-bazaz',
    bio: 'Leads operations. Has more than 10 years of experience in digital health, telemedicine and medical devices.'
  }
];

export default function Team() {
  return <main id="main-content" className="shell inner-page">
    <p className="eyebrow">Our team</p>
    <h1>The people behind HermoHealth.</h1>
    <p className="intro">Four founders with backgrounds in digital health, medical devices, and mental health and wellbeing. Each has worked on this project for more than two years.</p>
    <ul className="team-list">
      {team.map(person => <li key={person.name}>
        <Image src={`/images/team/${person.photo}.webp`} alt={`Portrait of ${person.name}`} width={640} height={640} sizes="(max-width: 640px) 90vw, 280px" />
        <div>
          <h2>{person.name}</h2>
          <p className="team-role">{person.role}</p>
          <p>{person.bio}</p>
          {person.linkedin && <a className="text-link" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>LinkedIn ↗</a>}
        </div>
      </li>)}
    </ul>
    <div className="inner-cta"><Link className="button button-primary" href="/about">About HermoHealth <span aria-hidden="true">→</span></Link></div>
  </main>;
}
