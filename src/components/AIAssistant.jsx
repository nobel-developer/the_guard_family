import React, { useState, useRef, useEffect, useContext } from 'react'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { AI_TRANSLATIONS } from '../i18n/translations'

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const { language } = useContext(LanguageContext)
  const textMap = AI_TRANSLATIONS[language] || AI_TRANSLATIONS.EN
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: textMap.greeting },
  ])
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus()
    }
  }, [open])

  useEffect(() => {
    setMessages([{ id: 1, role: 'bot', text: textMap.greeting }])
  }, [textMap])

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const generateAnswer = (trimmed) => {
    const lower = trimmed.toLowerCase()

    const patterns = [
      {
        keys: ['guard family', 'our story', 'our mission', 'values', 'who are you', 'history', 'about us', 'foundation', 'organisation', 'organization'],
        answer: `The Guard Family Foundation is a passionate, Rwanda-based nonprofit organization founded in 2022 and officially launched in January 2023. Our story began with a deep commitment to address the urgent needs of displaced youth in Rwanda who face significant barriers to education, skills development, and economic opportunities.

Our mission is to empower refugee and vulnerable youth through comprehensive programs that build resilience, foster dignity, and create pathways to brighter futures. We believe in the transformative power of education, mentorship, and community support to break cycles of poverty and displacement.

Our core values include inclusion and belonging, where every young person matters regardless of their background; transparency and accountability in all our operations; local partnership and collaboration with Rwandan communities; and a commitment to dignity, ensuring every interaction respects the inherent worth of each individual.

Since our founding, we've grown from a small initiative to a recognized force for positive change, serving hundreds of youth across Rwanda's refugee-hosting communities. Our work spans education access, digital skills training, livelihood development, and community health initiatives, all designed to help young people not just survive, but thrive and contribute meaningfully to their communities and the broader society.`,
      },
      {
        keys: ['nobel tech cafe', 'tech cafe', 'cafe', 'nobel', 'digital', 'coding', 'technology'],
        answer: `Nobel Tech Cafe represents our exciting vision for the future of youth empowerment in Rwanda. This innovative digital hub will serve as a safe, welcoming space where young refugees and displaced youth can access cutting-edge technology, learn essential digital skills, and discover their potential in the global digital economy.

The cafe will feature modern computers, high-speed internet, and dedicated learning spaces where youth can engage in coding bootcamps, web development workshops, digital entrepreneurship training, and freelancing skill development. Our experienced mentors and tech instructors will guide participants through hands-on projects that build real-world skills.

What makes Nobel Tech Cafe special is our holistic approach - we don't just teach technical skills, we also provide career counseling, networking opportunities, and connections to international job markets. Many of our youth will gain the ability to work remotely for global companies, opening doors to financial independence and international scholarships.

We're currently in the planning and fundraising phase, working with local partners and international tech organizations to bring this vision to life. When complete, Nobel Tech Cafe will be a model for digital inclusion across Africa, proving that with the right resources and support, displaced youth can become leaders in the global tech industry.`,
      },
      {
        keys: ['programs', 'services', 'offer', 'provide', 'activities', 'what do you do', 'initiatives'],
        answer: `At The Guard Family Foundation, we offer a comprehensive suite of interconnected programs designed to address the multifaceted challenges faced by refugee and displaced youth in Rwanda. Each program is built on evidence-based approaches and delivered with deep cultural sensitivity and local partnership.

Our flagship Youth Mentorship Program connects experienced professionals with young people, providing guidance on career development, life skills, and personal growth. Through one-on-one mentoring and group workshops, we help youth build confidence, develop leadership skills, and navigate their educational and professional journeys.

The Education & Scholarships Program is our commitment to breaking down financial barriers to learning. We provide direct scholarship support, connect youth to national and international funding opportunities, and offer academic counseling to help students succeed in secondary and higher education.

Our Community Health & Hygiene initiatives address the often-overlooked health challenges in refugee communities. We conduct health education workshops, distribute essential hygiene supplies, and partner with local health facilities to ensure youth have access to medical care and wellness resources.

The Livelihood Training Program equips young people with practical skills for economic independence. From vocational training in trades and agriculture to business development workshops, we prepare youth for sustainable employment and entrepreneurship opportunities.

Finally, our Free Library serves as a community hub for self-directed learning, stocked with educational materials, books, and digital resources that support academic success and personal development.`,
      },
      {
        keys: ['location', 'where are you', 'address', 'kigali', 'rwanda', 'africa', 'country'],
        answer: `We are proudly based in Kigali, the vibrant capital of Rwanda, a country that has become a global model for post-conflict recovery, reconciliation, and development. Rwanda's story of transformation deeply inspires our work - just as Rwanda rebuilt itself with determination and unity, we help young people rebuild their lives with hope and opportunity.

Our programs operate primarily in refugee-hosting communities across Rwanda, where we work directly with displaced populations from neighboring countries. Kigali serves as our operational headquarters, but our impact extends to rural areas and urban centers throughout the country.

Rwanda's strategic location in East Africa, stable governance, and commitment to innovation make it an ideal base for our work. The country's emphasis on education, technology adoption, and youth empowerment aligns perfectly with our mission. We're proud to contribute to Rwanda's vision of becoming a knowledge-based economy where every citizen, including refugees, can participate fully in national development.

Our local presence allows us to understand the unique challenges and opportunities in Rwandan communities, ensuring our programs are culturally appropriate and sustainable.`,
      },
      {
        keys: ['partners', 'partnership', 'sponsor', 'collaborate', 'ngo', 'corporate'],
        answer: `Partnership is at the heart of everything we do at The Guard Family Foundation. We believe that complex social challenges require collaborative solutions, bringing together diverse stakeholders who share our commitment to youth empowerment and refugee inclusion.

We work closely with local Rwandan NGOs and community-based organizations that have deep roots in refugee communities and understand the local context intimately. These partnerships ensure our programs are culturally sensitive and responsive to community needs.

Our corporate partners include forward-thinking companies that recognize the business case for social investment. Through employee volunteer programs, skills-based volunteering, and financial support, these partners contribute their expertise and resources to amplify our impact.

We collaborate with international organizations and donors who bring global perspectives and funding to support our work. These partnerships help us scale effective programs and learn from best practices around the world.

Educational institutions are also key partners, providing access to facilities, expertise, and networks that enhance our educational programs. Universities and training centers often host our workshops and provide accreditation for our skills training.

Finally, we engage with government agencies at local and national levels to align our work with national development priorities and ensure our programs complement existing social services.`,
      },
      {
        keys: ['donate', 'momo', 'payment', 'support', 'fund', 'give', 'financial'],
        answer: `Your support makes a tangible difference in the lives of young people who are rebuilding their futures in Rwanda. Every donation, no matter the size, contributes directly to our life-changing programs and services.

We accept donations through MTN MoMo, Rwanda's most popular mobile payment system. You can donate securely by sending to our number +250 792 048 080 - The Guard Family Foundation. You'll receive an immediate confirmation SMS, and our team will send you a detailed receipt and impact update.

Beyond financial donations, we welcome in-kind contributions, volunteer time, and partnership opportunities. Many of our supporters choose to become monthly donors, providing predictable funding that allows us to plan and scale our programs effectively.

Your generosity supports everything from scholarship funding and mentorship programs to our community health initiatives and the development of Nobel Tech Cafe. We maintain complete transparency about how funds are used, with regular impact reports and financial updates shared with all donors.

When you donate to The Guard Family Foundation, you're not just giving money - you're investing in human potential, breaking cycles of poverty, and helping create a more inclusive Rwanda where every young person can thrive.`,
      },
      {
        keys: ['refugee', 'displaced', 'vulnerable', 'youth', 'young people', 'who do you help', 'beneficiaries', 'target'],
        answer: `At the heart of our work are refugee and displaced youth aged 15-35 who have fled conflict, persecution, or economic hardship in neighboring countries. These remarkable young people arrive in Rwanda with limited resources, interrupted education, and the trauma of displacement, yet they demonstrate incredible resilience and determination to build better lives.

Many of our beneficiaries are secondary school or university students who lack the financial means to continue their education. Others are recent graduates struggling to find employment in a competitive job market. Some are young parents balancing childcare with education and skills development.

We also serve vulnerable Rwandan youth who face similar challenges - economic disadvantage, limited access to quality education, and lack of mentorship and career guidance. Our inclusive approach ensures that both refugee and local youth benefit from our programs, fostering integration and mutual understanding.

What unites our beneficiaries is their potential and their courage. Despite facing significant obstacles, they show remarkable initiative and a strong desire to contribute positively to their communities. Our programs are designed to meet them where they are, providing the support, skills, and opportunities they need to overcome barriers and achieve their aspirations.

Every young person we serve has a unique story and potential. Through our comprehensive approach, we help them transform challenges into opportunities, building not just individual success stories, but stronger, more inclusive communities.`,
      },
      {
        keys: ['team', 'staff', 'people', 'leadership', 'founders', 'board'],
        answer: `Our team is a diverse group of passionate professionals united by a shared commitment to youth empowerment and social justice. We bring together Rwandan and international expertise, combining local knowledge with global perspectives to deliver effective, culturally appropriate programs.

Our leadership includes experienced development professionals, educators, and community organizers who have dedicated their careers to humanitarian work and youth development. Many team members have personal connections to refugee communities or have worked extensively with displaced populations, bringing authenticity and deep understanding to our work.

We pride ourselves on being a learning organization, continuously improving our approaches based on feedback from youth, partners, and stakeholders. Our team includes program managers, mentors, community mobilizers, and administrative staff who work collaboratively to ensure every aspect of our operations runs smoothly.

What makes our team special is our shared values and commitment to excellence. We operate with transparency, accountability, and a deep respect for the communities we serve. Every team member understands that our work is not just a job, but a calling to create positive change.

We're always growing, welcoming new talent who shares our vision and brings fresh perspectives to our work. Whether through volunteer opportunities or paid positions, we provide meaningful ways for people to contribute to our mission.`,
      },
    ]

    for (const pattern of patterns) {
      if (pattern.keys.some((k) => lower.includes(k))) {
        return pattern.answer
      }
    }

    return `Thank you for your question! I'm here to help you learn more about The Guard Family Foundation and how we support youth in Rwanda. For detailed information about our programs, history, team, or any other aspect of our work, please visit our FAQ page at /faq or contact us directly at theguardfamilyf@gmail.com. We'd love to connect with you and share more about our mission to empower displaced youth through education, mentorship, and community development.`
  }

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const userMessage = { id: Date.now(), role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMessage])

    const faq = textMap.faqs.find((item) =>
      item.triggers.some((trigger) => trimmed.toLowerCase().includes(trigger.toLowerCase())),
    )

    const botReply = faq ? faq.answer : generateAnswer(trimmed)
    setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: botReply }])
  }

  const handleSend = (e) => {
    e.preventDefault()
    sendMessage(question)
    setQuestion('')
  }

  const handleQuickReply = (reply) => {
    sendMessage(reply)
  }

  const hasUserMessages = messages.some((msg) => msg.role === 'user')

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {/* Floating toggle button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant panel' : 'Open assistant panel'}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#1A3C2E] text-white shadow-xl hover:bg-[#2A5A43] focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] focus:ring-offset-2 transition-colors"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="absolute bottom-16 left-0 w-[380px] h-[500px] rounded-2xl border border-gray-200 bg-white shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-labelledby="ai-assistant-heading"
          aria-modal="true"
        >
          {/* Header */}
          <div className="bg-[#1A3C2E] px-4 py-3 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10">
                <Bot size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2
                    id="ai-assistant-heading"
                    className="text-white font-semibold text-sm leading-tight"
                  >
                    {textMap.title}
                  </h2>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                    <span className="text-green-300 text-xs">Online</span>
                  </span>
                </div>
                <p className="text-gray-300 text-xs mt-0.5">{textMap.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center w-7 h-7 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Close assistant"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}
              >
                {msg.role === 'bot' && (
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#1A3C2E] flex items-center justify-center">
                    <Bot size={13} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    msg.role === 'bot'
                      ? 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm'
                      : 'bg-[#1A3C2E] text-white rounded-br-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick reply chips */}
            {!hasUserMessages && (
              <div className="flex flex-wrap gap-2 pt-2">
                {textMap.quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleQuickReply(reply)}
                    className="px-3 py-1.5 bg-white hover:bg-[#1A3C2E] hover:text-white text-gray-700 text-xs font-medium rounded-full border border-gray-200 shadow-sm transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSend}
            className="flex-shrink-0 border-t border-gray-100 bg-white px-3 py-3"
          >
            <label htmlFor="ai-assistant-input" className="sr-only">
              {textMap.inputPlaceholder}
            </label>
            <div className="flex items-center gap-2">
              <input
                id="ai-assistant-input"
                ref={inputRef}
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={textMap.inputPlaceholder}
                className="flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] focus:border-transparent transition-shadow"
              />
              <button
                type="submit"
                disabled={!question.trim()}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1A3C2E] text-white hover:bg-[#2A5A43] focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                aria-label={textMap.sendButton}
              >
                <Send size={15} />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
