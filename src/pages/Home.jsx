import Hero from '../components/Hero'
import { useSEO } from '../hooks/useSEO'

export default function Home() {
  useSEO(
    'Guard Family Foundation — Empowering Displaced Youth in Rwanda',
    'The Guard Family Foundation empowers displaced and refugee youth in Rwanda through education, mentorship, scholarships, and community support. Founded 2022, Kigali.'
  )
  return <Hero />
}
