/**
 * seedCMSContent.js
 * Seeds the site_content table with default English content.
 * CRITICAL: Never overwrites non-empty rows — only fills missing/empty values.
 *
 * Usage: node backend/scripts/seedCMSContent.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') })
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

let seeded = 0
let skipped = 0
let errored = 0

async function seed(section, key, value, type = 'text') {
  try {
    const { data } = await supabase
      .from('site_content')
      .select('value')
      .eq('section', section)
      .eq('key', key)
      .single()

    if (
      data &&
      data.value !== null &&
      data.value !== '' &&
      data.value !== '[]' &&
      data.value !== '{}'
    ) {
      console.log(`  SKIP  ${section}.${key}`)
      skipped++
      return
    }

    const { error } = await supabase
      .from('site_content')
      .upsert({ section, key, value, type }, { onConflict: 'section,key' })

    if (error) throw error
    console.log(`  SEED  ${section}.${key}`)
    seeded++
  } catch (err) {
    console.error(`  ERR   ${section}.${key} — ${err.message}`)
    errored++
  }
}

async function main() {
  console.log('\n=== CMS Seed Script ===\n')

  // ── NAVBAR ──────────────────────────────────────────────────────────────────
  console.log('[navbar]')
  await seed('navbar', 'brand_name', 'THE GUARD FAMILY')
  await seed('navbar', 'brand_tagline', 'Protecting Futures')
  await seed('navbar', 'cta_text', 'Join Us')
  await seed('navbar', 'cta_link', '/join-us')

  // ── HERO ─────────────────────────────────────────────────────────────────────
  console.log('\n[hero]')
  await seed('hero', 'tagline', 'EST. 2022 • YOUTH • COMMUNITY • PURPOSE')
  await seed('hero', 'title1', 'Guard the')
  await seed('hero', 'title2', 'next generation.')
  await seed('hero', 'title3', 'Together.')
  await seed('hero', 'description', 'The Guard Family Foundation walks alongside youth — not above them. We build safe spaces, strong mentors, and lasting purpose for every young person who deserves more.')
  await seed('hero', 'cta1_text', 'Join the Movement')
  await seed('hero', 'cta1_link', '/join-us')
  await seed('hero', 'cta2_text', 'Our Story')
  await seed('hero', 'cta2_link', '/our-organisation')
  await seed('hero', 'foundation_label', 'The Guard Family Foundation')
  await seed('hero', 'subtitle', 'Protecting Futures • Building Generations')
  await seed('hero', 'stat1_value', '800+')
  await seed('hero', 'stat1_label', 'Youth Reached')
  await seed('hero', 'stat2_value', '6')
  await seed('hero', 'stat2_label', 'Communities')
  await seed('hero', 'stat3_value', '88%')
  await seed('hero', 'stat3_label', 'Stay in School')
  await seed('hero', 'stat4_value', '2023')
  await seed('hero', 'stat4_label', 'Official Launch')

  // ── ABOUT ────────────────────────────────────────────────────────────────────
  console.log('\n[about]')
  await seed('about', 'section_eye', 'OUR STORY')
  await seed('about', 'title1', 'Built from the')
  await seed('about', 'title2', 'ground up.')
  await seed('about', 'description', 'The Guard Family Foundation did not start in a boardroom. It started in a community losing its young people to streets, silence, and systems that did not see them. A handful of mentors decided enough was enough.')
  await seed('about', 'paragraph2', 'Today we are a family. Not a program. Not a brand. We show up because real transformation happens in relationship — when someone trusts you enough to grow alongside them.')
  await seed('about', 'timeline', '2022 — Present')
  await seed('about', 'launch', 'Launched January 2023')
  await seed('about', 'value1_title', 'Protection Without Control')
  await seed('about', 'value1_desc', 'We create safety, not surveillance. Youth lead their own paths; we keep the road clear.')
  await seed('about', 'value2_title', 'Root Before Branch')
  await seed('about', 'value2_desc', 'Deep identity, strong community. We invest in who someone is before what they produce.')
  await seed('about', 'value3_title', 'No Youth Left Behind')
  await seed('about', 'value3_desc', 'Every young person — including refugees and displaced youth — deserves a champion in their corner.')
  await seed('about', 'stat1_value', '800+')
  await seed('about', 'stat1_label', 'Youth Reached')
  await seed('about', 'stat2_value', '6')
  await seed('about', 'stat2_label', 'Communities')
  await seed('about', 'stat3_value', '88%')
  await seed('about', 'stat3_label', 'Stay in School')
  await seed('about', 'stat4_value', '2023')
  await seed('about', 'stat4_label', 'Official Launch')
  await seed('about', 'cta_title', 'Ready to make a difference?')
  await seed('about', 'cta_desc', 'Join our movement to protect, empower, and uplift the next generation of youth across Rwanda.')
  await seed('about', 'cta_btn1_text', 'Volunteer With Us')
  await seed('about', 'cta_btn1_link', '/volunteer')
  await seed('about', 'cta_btn2_text', 'Donate Now')
  await seed('about', 'cta_btn2_link', '/donate')

  // ── IMPACT ───────────────────────────────────────────────────────────────────
  console.log('\n[impact]')
  await seed('impact', 'section_eye', 'OUR IMPACT')
  await seed('impact', 'title1', 'Our')
  await seed('impact', 'title2', 'Impact')
  await seed('impact', 'quote', '"Every young person deserves a champion — someone who shows up, stays, and believes before the youth believes in themselves."')
  await seed('impact', 'quote_attribution', '— Guard Family Foundation')
  await seed('impact', 'quote_author', '— Guard Family Foundation')
  await seed('impact', 'stat1_value', '800+')
  await seed('impact', 'stat1_label', 'Youth Reached')
  await seed('impact', 'stat2_value', '6')
  await seed('impact', 'stat2_label', 'Communities Served')
  await seed('impact', 'stat3_value', '88%')
  await seed('impact', 'stat3_label', 'Stay in School Rate')
  await seed('impact', 'stat4_value', '2023')
  await seed('impact', 'stat4_label', 'Official Launch Year')
  await seed('impact', 'stories_eye', 'WHAT WE DO')
  await seed('impact', 'stories_title', 'How We Create Impact')
  await seed('impact', 'stories', JSON.stringify([
    { icon: '📚', type: 'EDUCATION', title: 'Scholarship Pathways', description: 'We guide youth through scholarship applications and connect them to national and international funding opportunities that transform their futures.' },
    { icon: '💻', type: 'DIGITAL SKILLS', title: 'Nobel Tech Cafe', description: 'Our upcoming digital hub equips young refugees with coding, freelancing, and digital entrepreneurship skills — opening doors to remote work worldwide.' },
    { icon: '❤️', type: 'MENTORSHIP', title: 'One-on-One Mentorship', description: 'Experienced professionals walk alongside young refugees to build life skills, career readiness, and confidence for every step of their journey.' },
  ]), 'json')

  // ── PROGRAMS ─────────────────────────────────────────────────────────────────
  console.log('\n[programs]')
  await seed('programs', 'section_eye', 'WHAT WE DO')
  await seed('programs', 'title1', 'Our')
  await seed('programs', 'title2', 'Key')
  await seed('programs', 'title3', 'Programs')
  await seed('programs', 'description', 'From education access to digital skills, our programs meet youth where they are and build the foundation they need to thrive.')
  await seed('programs', 'cards', JSON.stringify([
    { number: '01', icon: '📚', title: 'Education & Scholarships', description: 'We connect youth to national and international scholarship opportunities, provide guidance through the application process, and advocate for equal access to quality education.' },
    { number: '02', icon: '🤝', title: 'Youth Mentorship', description: 'Experienced professionals are paired with young people to build life skills, career readiness, confidence, and a sense of belonging.' },
    { number: '03', icon: '💧', title: 'Community Health & Hygiene', description: 'We run health education workshops and distribute hygiene kits to improve the wellbeing of youth and families in underserved communities.' },
    { number: '04', icon: '🌱', title: 'Livelihood Training', description: 'Practical skills training in tailoring, small business development, and agriculture helps youth become economically self-reliant.' },
    { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: 'Our upcoming digital hub will equip young refugees with coding, web development, freelancing, and digital entrepreneurship skills.' },
  ]), 'json')
  // Projects JSON lives under programs.projects — this is what Projects.jsx reads (programsCms?.projects)
  await seed('programs', 'projects', JSON.stringify([
    { status: 'In Progress', title: 'Nobel Tech Cafe', subtitle: 'Digital Skills Hub for Refugees', description: 'A physical and digital space where young refugees gain coding, web development, and freelancing skills — opening doors to remote work and international opportunities.', tags: ['Technology', 'Youth', 'Refugees', 'Digital Skills'], progressLabel: 'Launch Progress' },
    { status: 'Active', title: 'Scholarship Pipeline', subtitle: 'From Application to Enrollment', description: 'A structured program guiding youth through scholarship discovery, essay writing, document preparation, and interview coaching — dramatically increasing success rates.', tags: ['Education', 'Scholarships', 'Mentorship'], progressLabel: 'Annual Target' },
    { status: 'Active', title: 'Community Health Initiative', subtitle: 'Hygiene, Wellness & Awareness', description: 'Regular health and hygiene workshops delivered in partnership with community health workers. Includes kit distribution, menstrual health education, and mental health awareness.', tags: ['Health', 'Community', 'Wellbeing'], progressLabel: 'Communities Reached' },
    { status: 'Planning', title: 'Livelihood Training Program', subtitle: 'Skills for Economic Independence', description: 'Vocational training in tailoring, entrepreneurship, and small business development. Designed to help youth create sustainable income streams in their communities.', tags: ['Livelihoods', 'Training', 'Economic Empowerment'], progressLabel: 'Participants Enrolled' },
  ]), 'json')

  // ── PROJECTS ─────────────────────────────────────────────────────────────────
  console.log('\n[projects]')
  await seed('projects', 'section_eye', 'WHAT WE BUILD')
  await seed('projects', 'title1', 'Our')
  await seed('projects', 'title2', 'Projects')
  await seed('projects', 'description', 'Long-term initiatives that create lasting change for youth and communities across Rwanda.')
  await seed('projects', 'cta_title1', 'Ready to')
  await seed('projects', 'cta_title2', 'Make')
  await seed('projects', 'cta_title3', 'an Impact')
  await seed('projects', 'cta_desc', 'Support our projects through a donation or partnership. Every contribution helps us build a better future for youth in Rwanda.')
  await seed('projects', 'cta_donate', 'Donate to Support')
  await seed('projects', 'cta_partner', 'Become a Partner')
  await seed('projects', 'projects', JSON.stringify([
    { status: 'In Progress', title: 'Nobel Tech Cafe', subtitle: 'Digital Skills Hub for Refugees', description: 'A physical and digital space where young refugees gain coding, web development, and freelancing skills — opening doors to remote work and international opportunities.', tags: ['Technology', 'Youth', 'Refugees', 'Digital Skills'], progressLabel: 'Launch Progress' },
    { status: 'Active', title: 'Scholarship Pipeline', subtitle: 'From Application to Enrollment', description: 'A structured program guiding youth through scholarship discovery, essay writing, document preparation, and interview coaching — dramatically increasing success rates.', tags: ['Education', 'Scholarships', 'Mentorship'], progressLabel: 'Annual Target' },
    { status: 'Active', title: 'Community Health Initiative', subtitle: 'Hygiene, Wellness & Awareness', description: 'Regular health and hygiene workshops delivered in partnership with community health workers. Includes kit distribution, menstrual health education, and mental health awareness.', tags: ['Health', 'Community', 'Wellbeing'], progressLabel: 'Communities Reached' },
    { status: 'Planning', title: 'Livelihood Training Program', subtitle: 'Skills for Economic Independence', description: 'Vocational training in tailoring, entrepreneurship, and small business development. Designed to help youth create sustainable income streams in their communities.', tags: ['Livelihoods', 'Training', 'Economic Empowerment'], progressLabel: 'Participants Enrolled' },
  ]), 'json')

  // ── SCHOLARSHIP (Opportunities page) ─────────────────────────────────────────
  console.log('\n[scholarship]')
  await seed('scholarship', 'section_eye', 'OPPORTUNITIES')
  await seed('scholarship', 'title1', 'Opportunities for')
  await seed('scholarship', 'title2', 'Growth')
  await seed('scholarship', 'description', 'We curate scholarship, internship, job, and program opportunities for youth in Rwanda — especially refugees and displaced youth.')
  await seed('scholarship', 'deadline_label', 'Deadline:')
  await seed('scholarship', 'eligibility_label', 'Eligibility:')
  await seed('scholarship', 'apply_btn', 'Get Support')
  await seed('scholarship', 'cta_title1', 'Ready to')
  await seed('scholarship', 'cta_title2', 'Apply')
  await seed('scholarship', 'cta_desc', 'Our team can help you identify the right opportunity, prepare a strong application, and navigate the process. Reach out today.')
  await seed('scholarship', 'cta_btn', 'Get In Touch')
  await seed('scholarship', 'cta_btn_link', '/contact')
  await seed('scholarship', 'items', JSON.stringify([
    { type: 'Scholarship', deadline: 'Varies', title: 'Mastercard Foundation Scholars Program', organization: 'Mastercard Foundation', description: 'Full scholarships for academically talented yet economically disadvantaged young Africans to study at leading African and international universities.', eligibility: 'African youth, strong academic record, demonstrated leadership' },
    { type: 'Internship', deadline: 'Rolling', title: 'UNHCR Rwanda Youth Internship', organization: 'UNHCR Rwanda', description: 'Internship opportunities within UNHCR operations in Rwanda, covering protection, legal, communications, and field operations.', eligibility: 'University students or recent graduates, residing in Rwanda' },
    { type: 'Scholarship', deadline: 'Annual — check website', title: 'DAFI Tertiary Education Scholarship', organization: 'UNHCR / German Government', description: 'Scholarships enabling refugees to access tertiary education in their country of asylum. Covers tuition, living allowance, and study materials.', eligibility: 'Registered refugees in Rwanda with strong secondary grades' },
    { type: 'Job', deadline: '2026-05-15', title: 'NGO Sector Youth Jobs — Kigali', organization: 'Various NGOs', description: 'A curated list of entry-level roles at NGOs operating in Rwanda, refreshed monthly. Focus on youth empowerment, health, and education sectors.', eligibility: 'Open to Rwandan nationals and registered refugees where permitted' },
    { type: 'Program', deadline: 'Rolling', title: 'ALX Africa — Digital Skills Program', organization: 'ALX Africa', description: 'Intensive training programs in software engineering, data science, and business leadership — fully funded for qualifying African youth.', eligibility: 'African youth 18–35, internet access, commitment to full program' },
  ]), 'json')

  // ── VOLUNTEER ────────────────────────────────────────────────────────────────
  console.log('\n[volunteer]')
  await seed('volunteer', 'roles_section_eye', 'OPEN ROLES')
  await seed('volunteer', 'roles_title1', 'Volunteer')
  await seed('volunteer', 'roles_title2', 'Roles')
  await seed('volunteer', 'roles_desc', 'We have a range of volunteer roles suited to different skills, schedules, and passions. All roles make a direct difference.')
  await seed('volunteer', 'apply_section_eye', 'APPLY NOW')
  await seed('volunteer', 'apply_title1', 'Ready to')
  await seed('volunteer', 'apply_title2', 'Apply')
  await seed('volunteer', 'apply_desc', 'Fill in the form below and we will be in touch within 48 hours to discuss next steps.')
  await seed('volunteer', 'roles', JSON.stringify([
    { title: 'Youth Mentor', commitment: '4 hrs/week', description: 'Walk alongside a young refugee to build confidence, career readiness, and life skills through regular one-on-one sessions.', skills: ['Communication', 'Empathy', 'Coaching'] },
    { title: 'Program Assistant', commitment: '6 hrs/week', description: 'Support program coordinators in planning, logistics, and delivery of workshops and community activities.', skills: ['Organisation', 'Teamwork', 'Initiative'] },
    { title: 'Community Mobiliser', commitment: '5 hrs/week', description: 'Build relationships within refugee communities, identify youth in need, and connect them to our programs.', skills: ['Community work', 'Languages', 'Trust-building'] },
    { title: 'Digital Skills Trainer', commitment: '4 hrs/week', description: 'Facilitate coding, digital literacy, or freelancing workshops for youth at Nobel Tech Cafe or online.', skills: ['Tech skills', 'Teaching', 'Patience'] },
    { title: 'Communications Volunteer', commitment: '3 hrs/week', description: 'Help us tell our story — write content, manage social media, capture photos, or produce short videos.', skills: ['Writing', 'Social media', 'Creativity'] },
    { title: 'Admin & Data Support', commitment: '4 hrs/week', description: 'Assist with data entry, report writing, and operational tasks that keep programs running smoothly.', skills: ['Excel', 'Attention to detail', 'Discretion'] },
  ]), 'json')

  // ── GALLERY ──────────────────────────────────────────────────────────────────
  console.log('\n[gallery]')
  await seed('gallery', 'section_eye', 'VISUAL STORIES')
  await seed('gallery', 'title', 'Visual impact')
  await seed('gallery', 'description', 'Moments from our programs, events, and community activities across Rwanda.')

  // ── LIBRARY ──────────────────────────────────────────────────────────────────
  console.log('\n[library]')
  await seed('library', 'section_eye', 'FREE LIBRARY')
  await seed('library', 'title', 'Our Library')
  await seed('library', 'description', 'Free educational resources, books, and learning materials available for all youth.')
  await seed('library', 'search_placeholder', 'Search by title, author or category...')
  await seed('library', 'footer_note', 'All resources are free and publicly available.')

  // ── OPPORTUNITIES ────────────────────────────────────────────────────────────
  console.log('\n[opportunities]')
  await seed('opportunities', 'section_eye', 'OPPORTUNITIES BOARD')
  await seed('opportunities', 'title', 'Opportunities Board')
  await seed('opportunities', 'subtitle', 'Scholarships, jobs, internships, and programs for youth in Rwanda.')
  await seed('opportunities', 'empty_message', 'No opportunities available right now. Check back soon.')
  await seed('opportunities', 'submit_cta', 'Submit an Opportunity')

  // ── NEWSLETTER ───────────────────────────────────────────────────────────────
  console.log('\n[newsletter]')
  await seed('newsletter', 'section_eye', 'STAY CONNECTED')
  await seed('newsletter', 'title1', 'Stay')
  await seed('newsletter', 'title2', 'Updated')
  await seed('newsletter', 'description1', 'Subscribe to our newsletter and be the first to hear about new programs, impact stories, and scholarship opportunities.')
  await seed('newsletter', 'description2', 'We send updates monthly. No spam — ever.')
  await seed('newsletter', 'form_heading', 'Subscribe')
  await seed('newsletter', 'privacy_note', 'We respect your privacy. Unsubscribe anytime.')
  await seed('newsletter', 'issues', JSON.stringify([
    { vol: 'VOL. 01', date: 'Jan 2024', title: 'A New Year, A New Chapter', summary: 'Our first newsletter of 2024 — reflecting on 2023 milestones, introducing new programs, and sharing stories of youth who changed their paths.' },
    { vol: 'VOL. 02', date: 'Mar 2024', title: 'Nobel Tech Cafe: The Vision', summary: 'An inside look at our upcoming digital hub — what we are building, who it will serve, and how you can support the launch.' },
    { vol: 'VOL. 03', date: 'Jun 2024', title: 'Scholarship Season Success', summary: 'Celebrating the youth who secured scholarships this cycle, and sharing tips for the next round of applications.' },
  ]), 'json')

  // ── DONATE ───────────────────────────────────────────────────────────────────
  console.log('\n[donate]')
  await seed('donate', 'section_eye', 'MAKE A DIFFERENCE')
  await seed('donate', 'title1', 'Make')
  await seed('donate', 'title2', 'A Difference')
  await seed('donate', 'title3', 'Today')
  await seed('donate', 'description', 'Your donation directly supports youth in Rwanda — funding scholarships, mentorship, and digital skills programs for those who need it most.')
  await seed('donate', 'quote', '"A small gift from you is a life-changing opportunity for someone who has nothing but potential."')
  await seed('donate', 'quote_attribution', '— Guard Family Foundation')

  // ── CONTACT ──────────────────────────────────────────────────────────────────
  console.log('\n[contact]')
  await seed('contact', 'section_eye', 'GET IN TOUCH')
  await seed('contact', 'title1', "Let's Get")
  await seed('contact', 'title2', 'in touch')
  await seed('contact', 'description', 'We would love to hear from you. Whether you have a question about our programs, want to get involved, or simply want to say hello — we are here.')
  await seed('contact', 'email', 'theguardfamilyf@gmail.com')
  await seed('contact', 'phone', '+250 792 048 080')
  await seed('contact', 'address', 'Kigali, Rwanda')
  await seed('contact', 'response_time', 'Usually within 48 hours')

  // ── FAQ ──────────────────────────────────────────────────────────────────────
  console.log('\n[faq]')
  await seed('faq', 'section_eye', 'Frequently Asked Questions')
  await seed('faq', 'title1', 'Got')
  await seed('faq', 'title2', 'Questions?')
  await seed('faq', 'description', 'Find answers to the most common questions about The Guard Family Foundation.')

  // ── JOIN US ──────────────────────────────────────────────────────────────────
  console.log('\n[joinus]')
  await seed('joinus', 'section_eye', 'GET INVOLVED')
  await seed('joinus', 'title', 'Be part of something')
  await seed('joinus', 'description', 'There are many ways to support the mission of The Guard Family Foundation.')
  await seed('joinus', 'roles', JSON.stringify([
    { title: 'Volunteer With Us', description: 'Join our team of dedicated volunteers. Whether you are a mentor, a trainer, or a community mobilizer — your skills can change a life.', buttonText: 'Apply to Volunteer', link: '/volunteer' },
    { title: 'Make a Donation', description: 'Your financial support helps us expand programs, provide scholarships, and build digital skills for young refugees across Rwanda.', buttonText: 'Donate Now', link: '/donate' },
    { title: 'Corporate Partnership', description: 'Bring your organisation alongside ours. Together we can create shared value, amplify impact, and invest in the next generation of African leaders.', buttonText: 'Become a Partner', link: '/contact' },
    { title: 'Spread the Word', description: 'Share our story on social media, in your networks, and in your community. Every conversation about youth empowerment helps us reach more young people.', buttonText: 'Share Our Mission', link: '/contact' },
  ]), 'json')

  // ── FOOTER ───────────────────────────────────────────────────────────────────
  console.log('\n[footer]')
  await seed('footer', 'tagline', 'A Rwanda-based NGO fostering fair access to education, youth empowerment, and community resilience through mentorship, scholarships, and sustainable projects.')
  await seed('footer', 'copyright', `© ${new Date().getFullYear()} The Guard Family Foundation. All rights reserved.`)
  await seed('footer', 'made_with', 'Made with purpose in Rwanda')
  await seed('footer', 'facebook_url', '')
  await seed('footer', 'instagram_url', '')
  await seed('footer', 'twitter_url', '')
  await seed('footer', 'linkedin_url', '')
  await seed('footer', 'youtube_url', '')
  await seed('footer', 'tiktok_url', '')

  // ── SUGGEST ──────────────────────────────────────────────────────────────────
  console.log('\n[suggest]')
  await seed('suggest', 'section_eye', 'SUGGEST A RESOURCE')
  await seed('suggest', 'title', 'Suggest a Resource')
  await seed('suggest', 'subtitle', 'Know a great book, article, or learning resource?')
  await seed('suggest', 'description', 'Help us grow the library by suggesting resources that could benefit youth in Rwanda.')
  await seed('suggest', 'submit_btn', 'Submit Suggestion')
  await seed('suggest', 'success_heading', 'Thank you!')
  await seed('suggest', 'success_message', 'Your suggestion has been received. We will review it and add it to the library if it meets our criteria.')

  // ── IMPACT STORIES ───────────────────────────────────────────────────────────
  console.log('\n[impact_stories]')
  await seed('impact_stories', 'section_eye', 'MORE STORIES')
  await seed('impact_stories', 'title1', 'Stories of')
  await seed('impact_stories', 'title2', 'Impact')
  await seed('impact_stories', 'description', 'Real stories from the youth and communities we serve across Rwanda.')

  // ── LEGAL ────────────────────────────────────────────────────────────────────
  console.log('\n[legal]')
  await seed('legal', 'privacy_title', 'Privacy Policy')
  await seed('legal', 'privacy_content',
    'The Guard Family Foundation is committed to protecting ' +
    'your personal information. We collect only the data ' +
    'necessary to provide our services. We never sell or ' +
    'share your personal data with third parties without ' +
    'your consent. Data collected includes name, email, and ' +
    'phone number when you contact us or sign up. You may ' +
    'request deletion of your data at any time by emailing ' +
    'theguardfamilyf@gmail.com.')
  await seed('legal', 'terms_title', 'Terms of Service')
  await seed('legal', 'terms_content',
    'By accessing The Guard Family Foundation website, you ' +
    'agree to these terms. Our content is provided for ' +
    'informational and educational purposes. You may not ' +
    'reproduce or redistribute our content without permission. ' +
    'We reserve the right to update these terms at any time.')
  await seed('legal', 'cookie_title', 'Cookie Policy')
  await seed('legal', 'cookie_content',
    'We use essential cookies to ensure our website functions ' +
    'correctly. We do not use tracking or advertising cookies.')

  // ── ORGANISATION ─────────────────────────────────────────────────────────────
  console.log('\n[organisation]')
  await seed('organisation', 'eyebrow', 'OUR ORGANISATION')
  await seed('organisation', 'headline', 'Who We')
  await seed('organisation', 'headline2', 'Are')
  await seed('organisation', 'subtitle',
    'The Guard Family Foundation is a Rwanda-based nonprofit ' +
    'dedicated to empowering refugee and displaced youth ' +
    'through education, mentorship, and community support.')
  await seed('organisation', 'mission_eyebrow', 'OUR MISSION')
  await seed('organisation', 'mission_headline', 'Why We Exist')
  await seed('organisation', 'mission_text',
    'To empower refugee and displaced youth through quality ' +
    'education, mentorship, and sustainable programs that ' +
    'create lasting change in their communities.')
  await seed('organisation', 'vision_eyebrow', 'OUR VISION')
  await seed('organisation', 'vision_headline', 'Where We Are Going')
  await seed('organisation', 'vision_text',
    'A world where every displaced young person has access ' +
    'to the education and tools they need to build a ' +
    'dignified and self-reliant future.')
  await seed('organisation', 'values_headline', 'Our Core Values')
  await seed('organisation', 'values', JSON.stringify([
    { icon: '🤝', title: 'Community', description: 'We believe in the power of community to transform lives.' },
    { icon: '💎', title: 'Integrity', description: 'We act with honesty and transparency in everything we do.' },
    { icon: '🌟', title: 'Excellence', description: 'We pursue the highest standards in all our programs.' },
    { icon: '🕊️', title: 'Compassion', description: 'We approach every person with empathy and dignity.' },
  ]), 'json')
  await seed('organisation', 'founded_year', '2023')
  await seed('organisation', 'location', 'Kigali, Rwanda')
  await seed('organisation', 'stat1_number', '800+')
  await seed('organisation', 'stat1_label', 'Youth Supported')
  await seed('organisation', 'stat2_number', '6')
  await seed('organisation', 'stat2_label', 'Communities Reached')
  await seed('organisation', 'stat3_number', '2023')
  await seed('organisation', 'stat3_label', 'Year Founded')

  // ── SCHOLARSHIP (extended) ───────────────────────────────────────────────────
  console.log('\n[scholarship extended]')
  await seed('scholarship', 'eyebrow', 'SCHOLARSHIPS')
  await seed('scholarship', 'headline', 'Scholarship')
  await seed('scholarship', 'headline2', 'Pipeline')
  await seed('scholarship', 'subtitle',
    'From Application to Enrollment — we connect youth to national and international scholarship opportunities and guide them through the entire process.')
  await seed('scholarship', 'intro_headline', 'Your Path to Higher Education')
  await seed('scholarship', 'intro_body',
    'We connect youth to national and international scholarship opportunities, provide guidance through the application process, and advocate for equal access to quality education.')
  await seed('scholarship', 'how_it_works_headline', 'How It Works')
  await seed('scholarship', 'steps', JSON.stringify([
    { number: '01', title: 'Discovery', description: 'We identify scholarships that match your background, skills, and goals.' },
    { number: '02', title: 'Preparation', description: 'We help you prepare documents, write essays, and practice interviews.' },
    { number: '03', title: 'Application', description: 'We guide you through every step of the application submission.' },
    { number: '04', title: 'Enrollment', description: 'We support you until you are fully enrolled in your program.' },
  ]), 'json')
  await seed('scholarship', 'eligibility_headline', 'Who Can Apply')
  await seed('scholarship', 'eligibility_items', JSON.stringify([
    'Refugee or displaced youth living in Rwanda',
    'Age 16-30 years old',
    'Completed secondary school or equivalent',
    'Demonstrated academic potential or vocational skills',
    'Committed to community development',
  ]), 'json')
  await seed('scholarship', 'cta_headline', 'Ready to Apply?')
  await seed('scholarship', 'cta_text', 'Contact us to start your scholarship journey today.')
  await seed('scholarship', 'cta_button', 'Get Started')

  // ── PROJECTS (extended) ──────────────────────────────────────────────────────
  console.log('\n[projects extended]')
  await seed('projects', 'eyebrow', 'OUR INITIATIVES')
  await seed('projects', 'headline', 'Current &')
  await seed('projects', 'headline2', 'Upcoming Projects')
  await seed('projects', 'subtitle',
    'From digital hubs to community health initiatives, we are constantly building new ways to serve refugee and displaced youth across Rwanda and beyond.')
  await seed('projects', 'cards', JSON.stringify([
    { title: 'Nobel Tech Cafe', tagline: 'Digital Skills Hub for Refugees', status: 'In Progress', description: 'A physical and digital space where young refugees gain coding, web development, and freelancing skills — opening doors to remote work and international opportunities.', image: '' },
    { title: 'Scholarship Pipeline', tagline: 'From Application to Enrollment', status: 'Active', description: 'A structured program guiding youth through scholarship discovery, essay writing, document preparation, and interview coaching.', image: '' },
    { title: 'Community Health Initiative', tagline: 'Hygiene, Wellness & Awareness', status: 'Active', description: 'Regular health and hygiene workshops delivered in partnership with community health workers. Includes kit distribution and mental health awareness.', image: '' },
    { title: 'Livelihood Training Program', tagline: 'Skills for Economic Independence', status: 'Planning', description: 'Vocational training in tailoring, entrepreneurship, and small business development. Designed to help youth create sustainable income streams.', image: '' },
  ]), 'json')
  await seed('projects', 'cta_headline', 'Ready to Make an Impact?')
  await seed('projects', 'cta_text', 'Support our projects through a donation or partnership.')
  await seed('projects', 'cta_button', 'Donate to Support')

  // ── GET INVOLVED ─────────────────────────────────────────────────────────────
  console.log('\n[get_involved]')
  await seed('get_involved', 'eyebrow', 'GET INVOLVED')
  await seed('get_involved', 'headline', 'Be Part Of')
  await seed('get_involved', 'headline2', 'Something')
  await seed('get_involved', 'subtitle',
    'Whether you have time, money, expertise, or just a heart for youth — there is a way for you to contribute to our mission in Rwanda.')
  await seed('get_involved', 'ways', JSON.stringify([
    { icon: '🤝', title: 'Volunteer With Us', description: 'Give your time and skills to directly support our youth programmes.', link: '/volunteer', button: 'Volunteer Now' },
    { icon: '❤️', title: 'Make a Donation', description: 'Your financial support helps us expand programs, provide scholarships, and build digital skills for young refugees across Rwanda.', link: '/donate', button: 'Donate Now' },
    { icon: '🏢', title: 'Corporate Partnership', description: 'Bring your organisation alongside ours. Together we can create shared value and invest in the next generation.', link: '/contact', button: 'Become a Partner' },
    { icon: '📢', title: 'Spread the Word', description: 'Share our story on social media, in your networks, and in your community.', link: '#', button: 'Share Our Story' },
  ]), 'json')

  // ── FAQ (extended) ───────────────────────────────────────────────────────────
  console.log('\n[faq extended]')
  await seed('faq', 'eyebrow', 'FREQUENTLY ASKED QUESTIONS')
  await seed('faq', 'headline', 'Frequently Asked')
  await seed('faq', 'headline2', 'Questions')
  await seed('faq', 'subtitle',
    'Find detailed answers to common questions about The Guard Family Foundation, our programs, and how you can get involved in supporting youth empowerment.')
  await seed('faq', 'categories', JSON.stringify([
    {
      title: 'About Us',
      questions: [
        { q: 'What is The Guard Family Foundation?', a: 'We are a Rwanda-based nonprofit empowering refugee and displaced youth through education, mentorship, and community programs.' },
        { q: 'What is our mission and vision?', a: 'Our mission is to empower youth through education and mentorship. Our vision is a world where every displaced youth can build a dignified future.' },
        { q: 'What are our core values?', a: 'Community, Integrity, Excellence, and Compassion guide everything we do.' },
        { q: 'When was the foundation founded?', a: 'The Guard Family Foundation was founded in 2023.' },
        { q: 'Where is the foundation based?', a: 'We are based in Kigali, Rwanda.' },
        { q: 'Who leads the foundation?', a: 'Guy Nobel Irakoze co-founded and leads the foundation as Executive Director.' },
        { q: 'How is the foundation funded?', a: 'Through donations, partnerships, and grants from individuals and organizations.' },
      ],
    },
    {
      title: 'Programs & Services',
      questions: [
        { q: 'What programs do you offer?', a: 'We offer scholarship guidance, digital skills training, mentorship, health initiatives, and livelihood programs.' },
        { q: 'How can I get a scholarship?', a: 'Contact us at theguardfamilyf@gmail.com or visit our Scholarship page to start the process.' },
        { q: 'What career support do you offer?', a: 'We provide mentorship, CV writing, interview coaching, and connections to job opportunities.' },
        { q: 'How do I stay connected with the community?', a: 'Subscribe to our newsletter, follow us on social media, or join one of our programs.' },
      ],
    },
  ]), 'json')

  // ── GALLERY (extended) ───────────────────────────────────────────────────────
  console.log('\n[gallery extended]')
  await seed('gallery', 'eyebrow', 'OUR GALLERY')
  await seed('gallery', 'headline', 'Photos &')
  await seed('gallery', 'headline2', 'Videos')
  await seed('gallery', 'subtitle', 'Moments from our programs, events, and the community we serve across Rwanda.')
  await seed('gallery', 'items', JSON.stringify([]), 'json')

  // ── GLOBAL ───────────────────────────────────────────────────────────────────
  console.log('\n[global]')
  await seed('global', 'primary_color', '#1C3D2E')
  await seed('global', 'accent_color', '#cc60c8')
  await seed('global', 'site_title', 'The Guard Family Foundation')
  await seed('global', 'site_description', 'Empowering youth, protecting futures — The Guard Family Foundation serves displaced and refugee youth in Rwanda through education, mentorship, and community programs.')

  // ── SUMMARY ──────────────────────────────────────────────────────────────────
  console.log('\n=== Seed Complete ===')
  console.log(`  Seeded : ${seeded}`)
  console.log(`  Skipped: ${skipped} (already had content)`)
  console.log(`  Errors : ${errored}`)
  console.log('')
}

main().catch(err => {
  console.error('Fatal error:', err)
  process.exit(1)
})
