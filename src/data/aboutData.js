import {
  Activity,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Ear,
  Eye,
  HeartHandshake,
  Layers,
  Map,
  MessageCircle,
  RefreshCw,
  Target,
  TrendingUp,
} from 'lucide-react'

export const missionVisionItems = [
  {
    id: 'mission',
    variant: 'light',
    label: 'Our Mission',
    title: 'Thoughtful care for confident everyday movement.',
    description:
      'To provide thoughtful, personalized physiotherapy that supports recovery, improves movement, and helps individuals participate more confidently in everyday life.',
    icon: Target,
  },
  {
    id: 'vision',
    variant: 'dark',
    label: 'Our Vision',
    title: 'A supportive environment built around progress.',
    description:
      'To create a supportive rehabilitation environment where evidence-informed care, individual attention, and continuous improvement come together.',
    icon: Eye,
  },
]

export const philosophyStages = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Assessment & Listening',
    description:
      'Initial consultation and movement assessment focused on hearing your story, identifying limitations, and understanding daily demands.',
  },
  {
    number: '02',
    title: 'Personalize',
    subtitle: 'Tailored Planning',
    description:
      'Developing an individual treatment plan based on patient needs and goals, with clear priorities that fit naturally into your routine.',
  },
  {
    number: '03',
    title: 'Rehabilitate',
    subtitle: 'Active Recovery',
    description:
      'Guided exercises, appropriate therapy techniques, and progressive rehabilitation designed to rebuild mobility, control, and strength.',
  },
  {
    number: '04',
    title: 'Progress',
    subtitle: 'Ongoing Adaptation',
    description:
      'Monitoring improvements and adapting the treatment plan steadily as your capacity, comfort, and movement confidence grow.',
  },
]

export const whyChooseItems = [
  {
    id: 'plans',
    title: 'Personalized treatment plans',
    description:
      'Programs tailored to individual goals, movement patterns, and daily responsibilities rather than standardized sheets.',
    icon: ClipboardCheck,
  },
  {
    id: 'communication',
    title: 'Patient-centered communication',
    description:
      'Clear, unhurried explanations so you always understand what we are working toward and why each step matters.',
    icon: MessageCircle,
  },
  {
    id: 'functional',
    title: 'Focus on functional movement',
    description:
      'Practical rehabilitation oriented around real-life tasks—walking, lifting, working, and staying active comfortably.',
    icon: Activity,
  },
  {
    id: 'guided',
    title: 'Guided rehabilitation',
    description:
      'Hands-on guidance and coached exercise progressions in a calm studio setting to support confident technique.',
    icon: Compass,
  },
  {
    id: 'monitoring',
    title: 'Progress monitoring',
    description:
      'Thoughtful check-ins along the way to review milestones, adjust intensity, and keep recovery moving steadily.',
    icon: TrendingUp,
  },
  {
    id: 'environment',
    title: 'Supportive treatment environment',
    description:
      'Quiet, daylight-filled treatment suites and movement floors crafted to help you focus without distractions.',
    icon: HeartHandshake,
  },
]

export const patientCareCommitments = [
  {
    id: 'listen',
    title: 'Listening to patient concerns',
    description:
      'Every appointment starts with space to describe symptoms, routines, and questions without feeling rushed.',
    icon: Ear,
  },
  {
    id: 'goals',
    title: 'Understanding individual goals',
    description:
      'Recovery looks different for everyone—we anchor care around the activities that matter most in your daily life.',
    icon: Map,
  },
  {
    id: 'explain',
    title: 'Explaining treatment plans',
    description:
      'We outline findings and next steps in plain language so decisions about your care always feel collaborative.',
    icon: Layers,
  },
  {
    id: 'participate',
    title: 'Encouraging active participation',
    description:
      'Guided movement and simple home strategies help you build lasting understanding and ownership over your recovery.',
    icon: CheckCircle2,
  },
  {
    id: 'review',
    title: 'Reviewing progress',
    description:
      'Regular reflection allows us to celebrate meaningful changes and adapt your plan thoughtfully as your needs evolve.',
    icon: RefreshCw,
  },
]
