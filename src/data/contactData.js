import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import contactReceptionImg from '../assets/contact-reception.jpg'
import facilityMovementImg from '../assets/facility-movement.jpg'

/**
 * Configurable studio contact details.
 * Replace placeholder strings and set real `href` / `directionsUrl` values
 * when deploying for an actual clinic.
 */
export const studioContact = {
  phoneLabel: '[Clinic Phone Number]',
  phoneHref: null, // Example: 'tel:+919876543210'
  emailLabel: '[Clinic Email Address]',
  emailHref: null, // Example: 'mailto:hello@yourdomain.com'
  addressLabel: '[Complete Studio Address]',
  hoursLabel: '[Clinic Working Hours]',
  directionsUrl: null, // Example: 'https://maps.google.com/?q=...'
}

export const contactDetails = [
  {
    id: 'phone',
    label: 'Phone',
    value: studioContact.phoneLabel,
    href: studioContact.phoneHref,
    note: 'Configure phone number in contactData.js',
    icon: Phone,
  },
  {
    id: 'email',
    label: 'Email',
    value: studioContact.emailLabel,
    href: studioContact.emailHref,
    note: 'Configure email address in contactData.js',
    icon: Mail,
  },
  {
    id: 'address',
    label: 'Address',
    value: studioContact.addressLabel,
    href: studioContact.directionsUrl,
    note: 'Configure street address in contactData.js',
    icon: MapPin,
  },
  {
    id: 'hours',
    label: 'Working Hours',
    value: studioContact.hoursLabel,
    href: null,
    note: 'Configure clinic schedule in contactData.js',
    icon: Clock,
  },
]

export const contactMedia = {
  hero: {
    src: contactReceptionImg,
    alt: 'Empty sunlit KINETIQ reception interior with a pale oak and travertine desk, sculpted sand armchairs, sheer linen curtains, and olive branches in a matte ceramic vase.',
  },
  studio: {
    src: facilityMovementImg,
    alt: 'Empty sunlit KINETIQ movement and gait studio featuring European oak flooring, a wooden reformer, mats, balance equipment, and sheer curtains.',
  },
}

export const enquiryTypes = [
  'General Enquiry',
  'Book an Appointment',
  'Physiotherapy Services',
  'Treatment Information',
]

export const contactFaqs = [
  {
    id: 'referral',
    question: "Do I need a doctor's referral before visiting?",
    answer:
      'In many cases, you can schedule an initial physiotherapy consultation directly without a referral. However, if you have recent imaging, surgical notes, or a physician referral, bringing them along helps provide helpful context for your assessment.',
  },
  {
    id: 'duration',
    question: 'How long does a physiotherapy session usually take?',
    answer:
      'Initial consultations generally allow extra time for listening, movement assessment, and care planning—typically around 45 to 60 minutes. Follow-up sessions vary depending on individual needs and the type of rehabilitation being guided.',
  },
  {
    id: 'first-visit',
    question: 'What should I bring to my first appointment?',
    answer:
      'Comfortable clothing that allows easy movement is recommended. You are also welcome to bring any relevant medical reports, prescriptions, or footwear you normally wear during daily activity or exercise.',
  },
  {
    id: 'specific-date',
    question: 'Can I book an appointment for a specific date?',
    answer:
      'You can indicate a preferred date in the enquiry form to help express your availability. Please note that this website is a frontend demonstration project, so submitting the form validates your details locally without scheduling a real appointment.',
  },
]

/**
 * Placeholder social links using RFC 2606 example URLs.
 * Replace with verified clinic profile URLs before going live.
 */
export const socialProfiles = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@kinetiq.placeholder',
    href: 'https://example.com/kinetiq-instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'KINETIQ Studio (Placeholder)',
    href: 'https://example.com/kinetiq-facebook',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'KINETIQ Movement Studio (Placeholder)',
    href: 'https://example.com/kinetiq-linkedin',
  },
]
