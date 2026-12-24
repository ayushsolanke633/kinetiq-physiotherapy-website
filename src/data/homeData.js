import {
  Activity,
  Brain,
  Building2,
  Compass,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Waves,
} from 'lucide-react'

import heroStudioImg from '../assets/hero-studio.jpg'
import aboutStudioImg from '../assets/about-studio.jpg'
import facilityMovementImg from '../assets/facility-movement.jpg'
import facilityManualImg from '../assets/facility-manual.jpg'
import facilityStrengthImg from '../assets/facility-strength.jpg'
import specialtyOrthopedicImg from '../assets/specialty-orthopedic.jpg'
import specialtySportsImg from '../assets/specialty-sports.jpg'
import specialtyNeuroImg from '../assets/specialty-neuro.jpg'

export const heroMedia = {
  src: heroStudioImg,
  alt: 'Empty sunlit KINETIQ physiotherapy studio with a pale oak treatment plinth, folded sage linen throw, travertine stool, rolled forest green exercise mat, and olive branch in a stoneware vase.',
}

export const aboutMedia = {
  src: aboutStudioImg,
  alt: 'Sunlit KINETIQ rehabilitation room featuring an oak treatment plinth, folded sage linen, and wooden wall stall bars.',
}

export const trustItems = [
  {
    id: 'personalized',
    title: 'Personalized Treatment',
    description:
      'Every session is shaped around your mobility goals, movement history, and pace of recovery.',
    icon: UserCheck,
  },
  {
    id: 'expert-care',
    title: 'Expert Care',
    description:
      'Thoughtful, one-on-one clinical guidance grounded in contemporary movement science.',
    icon: Sparkles,
  },
  {
    id: 'modern-facilities',
    title: 'Modern Facilities',
    description:
      'Quiet, daylight-filled treatment suites paired with dedicated space for progressive movement.',
    icon: Building2,
  },
  {
    id: 'patient-first',
    title: 'Patient-First Approach',
    description:
      'Clear communication, unhurried appointments, and practical support between clinic visits.',
    icon: HeartHandshake,
  },
]

export const servicesList = [
  {
    id: 'orthopedic',
    title: 'Orthopedic Physiotherapy',
    description:
      'Targeted care for joint stiffness, muscle strain, spinal discomfort, and everyday musculoskeletal limitations.',
    icon: Activity,
  },
  {
    id: 'sports',
    title: 'Sports Injury Rehabilitation',
    description:
      'Structured recovery programs focused on restoring strength, agility, and confident return to training or play.',
    icon: HeartPulse,
  },
  {
    id: 'neurological',
    title: 'Neurological Rehabilitation',
    description:
      'Supportive, task-oriented movement therapy designed to improve balance, coordination, and functional independence.',
    icon: Brain,
  },
  {
    id: 'post-surgical',
    title: 'Post-Surgical Rehabilitation',
    description:
      'Phased recovery planning following orthopedic procedures to gently rebuild range of motion and stability.',
    icon: ShieldCheck,
  },
  {
    id: 'pain-management',
    title: 'Pain Management',
    description:
      'Calm, active strategies combining manual therapy, breathwork, and graded movement to reduce persistent discomfort.',
    icon: Waves,
  },
  {
    id: 'posture-movement',
    title: 'Posture & Movement Correction',
    description:
      'Detailed movement screening and corrective exercises tailored to desk work, daily habits, and long-term ease.',
    icon: Compass,
  },
]

export const approachSteps = [
  {
    number: '01',
    title: 'Initial Assessment',
    description:
      'An unhurried conversation and full movement evaluation to understand what hurts, what matters most, and how your body moves.',
  },
  {
    number: '02',
    title: 'Personalized Treatment Planning',
    description:
      'Together we outline a clear, realistic roadmap tailored to your lifestyle, recovery stage, and functional milestones.',
  },
  {
    number: '03',
    title: 'Guided Rehabilitation',
    description:
      'Hands-on therapy paired with coached mobility and strength sessions that build lasting confidence in your movement.',
  },
  {
    number: '04',
    title: 'Progress Tracking',
    description:
      'Regular check-ins and measurable movement benchmarks so your program evolves smoothly as your capacity grows.',
  },
]

export const sampleExperts = [
  {
    id: 'claire-bennett',
    name: 'Dr. Claire Bennett',
    role: 'Orthopedic & Spine Specialist',
    bio: 'Fictional sample profile illustrating a senior practitioner focused on manual therapy, spinal mobility, and long-term joint resilience.',
    image: specialtyOrthopedicImg,
    imageAlt: 'Orthopedic and spinal mobility equipment featuring pale oak wall stall bars, stacked sage and forest green linen bolsters, and a cork roller.',
  },
  {
    id: 'daniel-cho',
    name: 'Daniel Cho',
    role: 'Sports & Performance Rehab',
    bio: 'Fictional sample profile highlighting return-to-run programming, load management, and progressive strength rehabilitation.',
    image: specialtySportsImg,
    imageAlt: 'Sports rehabilitation equipment featuring a curved wooden balance board, matte charcoal kettlebells on a dark forest green mat, and coiled fabric resistance bands.',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Neuro & Posture Rehabilitation',
    bio: 'Fictional sample profile dedicated to balance training, postural retraining, and gentle post-surgical movement restoration.',
    image: specialtyNeuroImg,
    imageAlt: 'Balance and posture rehabilitation setup featuring a sand-toned stability ball, stacked cork yoga blocks, oak alignment dowels, and eucalyptus in a ceramic vase.',
  },
]

export const sampleTestimonials = [
  {
    id: 'sample-1',
    quote:
      'Placeholder quote illustrating feedback on unhurried assessment, clear communication, and steady progress after recurring shoulder tension.',
    author: 'Maya R. (Sample Name)',
    context: 'Illustrative placeholder · Orthopedic care',
  },
  {
    id: 'sample-2',
    quote:
      'Placeholder quote representing a patient experience returning gradually to running with structured strength guidance and milestone tracking.',
    author: 'Tomas L. (Sample Name)',
    context: 'Illustrative placeholder · Sports rehabilitation',
  },
  {
    id: 'sample-3',
    quote:
      'Placeholder quote demonstrating calm studio atmosphere notes and practical daily movement habits designed around a busy desk schedule.',
    author: 'Hannah K. (Sample Name)',
    context: 'Illustrative placeholder · Posture & movement',
  },
]

export const facilitiesList = [
  {
    id: 'movement-studio',
    title: 'Movement & Gait Studio',
    description:
      'A sunlit open floor equipped with European oak flooring, a timber reformer, balance work tools, and mirrored wall space for unhurried movement screening and active retraining.',
    image: facilityMovementImg,
    imageAlt: 'Spacious sunlit KINETIQ movement and gait studio with wooden reformer, mats, and arch mirror.',
    featured: true,
  },
  {
    id: 'manual-suites',
    title: 'Private Manual Therapy Suites',
    description:
      'Acoustic, daylight-softened treatment rooms designed for calm one-on-one assessments, hands-on therapy, and focused recovery conversations.',
    image: facilityManualImg,
    imageAlt: 'Private manual therapy room with oak treatment table, folded sage towels, and soft daylight.',
    featured: false,
  },
  {
    id: 'strength-bay',
    title: 'Strength & Recovery Bay',
    description:
      'An understated rehabilitation zone outfitted with kettlebells, resistance systems, and cork recovery mats to bridge the gap from early rehab to daily strength.',
    image: facilityStrengthImg,
    imageAlt: 'Minimalist clinical strength and recovery bay with oak wall storage, kettlebells, and cork mats.',
    featured: false,
  },
]
