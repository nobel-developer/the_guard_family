export const SUPPORTED_LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'FR', label: `Français` },
  { code: 'SW', label: 'Kiswahili' },
  { code: 'ES', label: `Español` },
  { code: 'AR', label: 'العربية' },
  { code: 'PT', label: `Português` },
]

export const NAV_TRANSLATIONS = {
  EN: {
    home: 'Home',
    impact: 'Story of Impacts',
    organisation: 'Our Organisation',
    team: 'Our Team',
    projects: 'Projects',
    newsletter: 'Newsletter',
    scholarships: 'Scholarships',
    volunteer: 'Volunteer',
    gallery: 'Gallery',
    donate: 'Donate',
    contact: 'Contact Us',
  },
  FR: {
    home: 'Accueil',
    impact: `Histoire d'Impacts`,
    organisation: 'Notre Organisation',
    team: `Notre Équipe`,
    projects: 'Projets',
    newsletter: 'Bulletin',
    scholarships: 'Bourses',
    volunteer: `Bénévolat`,
    gallery: `Galerie`,
    donate: 'Faire un don',
    contact: 'Contactez-nous',
  },
  SW: {
    home: 'Nyumbani',
    impact: 'Hadithi za Mengi',
    organisation: 'Shirika Letu',
    team: 'Timu Yetu',
    projects: 'Miradi',
    newsletter: 'Jarida',
    scholarships: 'Vyeti',
    volunteer: 'Utani',
    gallery: 'Matunzio',
    donate: 'Toa',
    contact: 'Wasiliana nasi',
  },
  ES: {
    home: 'Inicio',
    impact: 'Historias de Impacto',
    organisation: `Nuestra Organización`,
    team: 'Nuestro Equipo',
    projects: 'Proyectos',
    newsletter: `Boletín`,
    scholarships: 'Becas',
    volunteer: 'Voluntariado',
    gallery: `Galería`,
    donate: 'Donar',
    contact: `Contáctanos`,
  },
  AR: {
    home: 'الرئيسية',
    impact: 'قصة التأثير',
    organisation: 'منظمتنا',
    team: 'فريقنا',
    projects: 'المشاريع',
    newsletter: 'النشرة',
    scholarships: 'المنح الدراسية',
    volunteer: 'التطوع',
    gallery: 'معرض',
    donate: 'تبرع',
    contact: 'اتصل بنا',
  },
  PT: {
    home: 'Início',
    impact: 'Histórias de Impacto',
    organisation: 'Nossa Organização',
    team: 'Nossa Equipe',
    projects: 'Projetos',
    newsletter: 'Newsletter',
    scholarships: 'Bolsas',
    volunteer: 'Voluntário',
    gallery: 'Galeria',
    donate: 'Doar',
    contact: 'Fale Conosco',
  },
}

export const AI_TRANSLATIONS = {
  EN: {
    greeting: `Hello! I'm your assistant for The Guard Family Foundation. Ask me anything — programs, scholarships, volunteering, our vision, and more.`,
    fallback: `I'm not sure about that yet. Try asking about our programs, scholarships, volunteering, donating, Nobel Tech Cafe, our vision, refugees, or contact details.`,
    title: 'Foundation Assistant',
    subtitle: 'Ask me anything',
    quickReplies: ['Our Programs', 'Scholarships', 'Volunteer', 'Donate', 'Our Vision', 'Nobel Tech Cafe'],
    inputPlaceholder: 'Type your question...',
    sendButton: 'Send',
    faqs: [
      { triggers: ['who', 'what is', 'about', 'tell me', 'foundation', 'organisation', 'organization'], answer: `We are The Guard Family Foundation: a Rwanda-based NGO founded in 2022 and launched January 2023. We focus on youth empowerment, education access, and community development — mainly for refugees and displaced youth in Rwanda.` },
      { triggers: ['donate', 'donation', 'money', 'momo', 'payment', 'fund', 'give', 'support financially'], answer: `Support us via our donation page /donate. We accept MTN MoMo payments. We also welcome corporate partnerships. Every donation goes directly to our youth programs.` },
      { triggers: ['volunteer', 'join', 'apply', 'application', 'get involved'], answer: `Visit /volunteer to apply. We welcome mentors, program assistants, community mobilizers, and digital skills trainers.` },
      { triggers: ['contact', 'email', 'phone', 'reach', 'message', 'details'], answer: `Contact us: theguardfamilyf@gmail.com or +250 792 048 080. Also use the contact form at /contact. We are based in Kigali, Rwanda.` },
      { triggers: ['vision', 'future', 'plan', 'goal', 'mission', 'long term', 'ambition', 'dream', 'direction'], answer: `Our long-term vision is a Rwanda — and Africa — where every displaced young person has equal access to education, skills, and opportunities. We are expanding programs, launching Nobel Tech Cafe, and building strategic partnerships.` },
      { triggers: ['children', 'youth', 'young people', 'students', 'graduates', 'who do you help', 'target', 'beneficiaries'], answer: `We serve mainly refugees and displaced youth in Rwanda, including recent graduates aged 15-35 who lack access to education, digital skills, and mentorship.` },
      { triggers: ['scholarship', 'education', 'school', 'study', 'university', 'college', 'academic', 'learning'], answer: `We offer scholarship guidance and connect youth to national and international funding opportunities. Visit /scholarships to explore available opportunities and eligibility criteria.` },
      { triggers: ['program', 'initiative', 'service', 'activities', 'what do you do', 'how do you help', 'projects'], answer: `Our main programs include: Education & Scholarships, Youth Mentorship, Community Health & Hygiene, Livelihood Training, and the upcoming Nobel Tech Cafe digital hub.` },
      { triggers: ['where', 'location', 'based', 'rwanda', 'kigali', 'africa', 'country', 'address'], answer: `We are based in Kigali, Rwanda, and operate in refugee-hosting communities. Our digital programs also connect youth to global opportunities.` },
      { triggers: ['refugee', 'displaced', 'asylum', 'camp', 'stateless', 'migrant'], answer: `Refugees and displaced youth are at the heart of everything we do. We work directly in refugee-hosting communities in Rwanda, providing education, skills, and opportunities.` },
      { triggers: ['tech', 'technology', 'digital', 'coding', 'computer', 'nobel', 'cafe', 'software', 'internet', 'freelance', 'entrepreneurship'], answer: `Nobel Tech Cafe is our upcoming tech hub dedicated to equipping young refugees with coding, web development, freelancing, and digital entrepreneurship skills, opening doors to remote work and international scholarships.` },
      { triggers: ['newsletter', 'subscribe', 'news', 'updates', 'mailing list', 'notify'], answer: `Subscribe to our newsletter at /newsletter to receive updates on our programs, impact stories, and new scholarship opportunities. You can unsubscribe anytime.` },
      { triggers: ['impact', 'results', 'success', 'stories', 'achievement', 'change', 'difference', 'lives'], answer: `Since launching in January 2023, our work has reached hundreds of youth in Rwanda. Read detailed impact stories at /impact-stories to see the real change we are creating.` },
      { triggers: ['gallery', 'photos', 'pictures', 'media', 'visual', 'see'], answer: `Visit our Gallery at /gallery to see photos from our programs and community events.` },
      { triggers: ['history', 'founded', 'started', 'when', '2022', '2023', 'how long', 'established', 'origin'], answer: `The Guard Family Foundation was founded in 2022 and officially launched in January 2023 in Rwanda to urgently address the needs of displaced youth without access to education, skills, and support networks.` },
      { triggers: ['partner', 'sponsor', 'collaborate', 'corporate', 'grant', 'ngo', 'work together', 'funding'], answer: `We welcome partnerships with corporations, NGOs, international organizations, and individuals who share our mission. Write to theguardfamilyf@gmail.com to discuss partnership opportunities.` },
      { triggers: ['mentor', 'coach', 'training', 'skill', 'teach', 'guide', 'leadership', 'professional'], answer: `Our mentorship program connects experienced professionals with young refugees to build life skills, career readiness, and confidence. Apply as a mentor at /volunteer.` },
      { triggers: ['help', 'support', 'assistance', 'crisis', 'need', 'resources', 'difficulty', 'emergency'], answer: `If you or someone you know needs support, contact us at theguardfamilyf@gmail.com or call +250 792 048 080. We can connect you to educational resources and community programs in Rwanda.` },
      { triggers: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'greetings'], answer: `Hello! Welcome to The Guard Family Foundation. How can I help you today? You can ask me about our programs, scholarships, volunteering, Nobel Tech Cafe, or anything else!` },
      { triggers: ['offer', 'provide', 'services', 'what do you do', 'programs', 'activities'], answer: `We offer multiple programs and services: Youth Mentorship for guidance and support, Education & Scholarships for access to learning opportunities, Community Health initiatives, Livelihood Training for job skills, our Free Library with educational resources, Nobel Tech Cafe (coming soon) for digital skills and coding, a Gallery to showcase community work, and an Opportunities board with scholarships and jobs. Everything is designed to help young people, especially refugees and displaced youth, build better futures.` },
      { triggers: ['library', 'books', 'resources', 'read', 'free'], answer: `We have a Free Library at /library with educational resources, books, and learning materials available to all youth in our community. It's designed to support self-directed learning and academic success. Visit /library to explore what's available.` },
      { triggers: ['opportunities', 'jobs', 'internships', 'scholarships available'], answer: `We maintain an active Opportunities board at /opportunities with current scholarships, internships, job listings, and skill-building programs. These are carefully curated opportunities we've vetted or partnered with. Check back regularly — new opportunities are added every month!` },
    ],
  },
  FR: {
    greeting: `Bonjour ! Je suis votre assistant pour The Guard Family Foundation. Posez-moi toutes vos questions — programmes, bourses, bénévolat, notre vision et plus encore.`,
    fallback: `Je ne suis pas sûr de cela. Demandez nos programmes, bourses, bénévolat, dons, Nobel Tech Cafe, notre vision ou nos coordonnées.`,
    title: 'Assistant Fondation',
    subtitle: `Demandez-moi n'importe quoi`,
    quickReplies: ['Nos Programmes', 'Bourses', `Bénévolat`, 'Faire un Don', 'Notre Vision', 'Nobel Tech Cafe'],
    inputPlaceholder: 'Tapez votre question...',
    sendButton: 'Envoyer',
    faqs: [
      { triggers: ['qui', 'quoi', 'propos', 'fondation', 'organisation'], answer: `The Guard Family Foundation est une ONG rwandaise fondée en 2022 et lancée en janvier 2023. Nous nous concentrons sur l'autonomisation des jeunes, l'accès à l'éducation et le développement communautaire.` },
      { triggers: ['donner', 'don', 'contribuer', 'argent', 'momo', 'financer'], answer: `Soutenez-nous via notre page de don /donate. Nous acceptons les paiements MTN MoMo. Chaque don va directement à nos programmes pour les jeunes.` },
      { triggers: ['bénévol', 'postuler', 'rejoindre', 'inscription'], answer: `Visitez /volunteer pour postuler. Nous accueillons des mentors, assistants de programme et mobilisateurs communautaires.` },
      { triggers: ['contact', 'email', 'téléphone', 'joindre'], answer: `Contactez-nous à theguardfamilyf@gmail.com ou appelez le +250 792 048 080. Nous sommes basés à Kigali, Rwanda.` },
      { triggers: ['vision', 'avenir', 'plan', 'objectif', 'mission'], answer: `Notre vision est un Rwanda où chaque jeune déplacé a accès à l'éducation, aux compétences et aux opportunités.` },
      { triggers: ['tech', 'technologie', 'numérique', 'codage', 'nobel', 'cafe'], answer: `Nobel Tech Cafe est notre futur hub technologique pour équiper les jeunes réfugiés en compétences de codage et entrepreneuriat numérique.` },
      { triggers: ['bonjour', 'salut', 'bonsoir'], answer: `Bonjour ! Bienvenue à The Guard Family Foundation. Comment puis-je vous aider aujourd'hui ?` },
      { triggers: ['offrir', 'fournir', 'services', 'que faites-vous', 'programmes', 'activités'], answer: `Nous proposons plusieurs programmes et services : Mentorat Jeunesse pour l'orientation et le soutien, Éducation & Bourses pour l'accès aux opportunités d'apprentissage, initiatives Santé Communautaire, Formation aux Moyens de Subsistance, notre Bibliothèque Gratuite avec des ressources éducatives, Nobel Tech Cafe (bientôt) pour les compétences numériques et la programmation, une Galerie, et un tableau d'Opportunités avec bourses et emplois.` },
      { triggers: ['bibliothèque', 'livres', 'ressources', 'lire', 'gratuit'], answer: `Nous avons une Bibliothèque Gratuite à /library avec des ressources éducatives, des livres et des matériaux d'apprentissage disponibles pour tous les jeunes. Visitez /library pour explorer ce qui est disponible.` },
      { triggers: ['opportunités', 'emplois', 'stages', 'bourses disponibles'], answer: `Nous maintenons un tableau actif d'Opportunités à /opportunities avec les bourses, stages, offres d'emploi et programmes. Consultez régulièrement — de nouvelles opportunités sont ajoutées chaque mois !` },
    ],
  },
  SW: {
    greeting: `Habari! Mimi ni msaidizi wako wa The Guard Family Foundation. Niulize chochote kuhusu programu, ufadhili, kujitolea au maono yetu.`,
    fallback: `Sijui kuhusu hilo bado. Jaribu kuuliza kuhusu programu zetu, masomo, kujitolea, kuchangia, Nobel Tech Cafe, maono yetu, au mawasiliano.`,
    title: 'Msaidizi wa Foundation',
    subtitle: 'Niulize chochote',
    quickReplies: ['Programu Zetu', 'Masomo', 'Kujitolea', 'Kuchangia', 'Maono Yetu', 'Nobel Tech Cafe'],
    inputPlaceholder: 'Andika swali lako...',
    sendButton: 'Tuma',
    faqs: [
      { triggers: ['nani', 'nini', 'kuhusu', 'foundation', 'shirika'], answer: `The Guard Family Foundation ni NGO ya Rwanda iliyoanzishwa mwaka 2022. Tunazingatia uwezeshaji wa vijana, ufikiaji wa elimu, na maendeleo ya jamii kwa wakimbizi.` },
      { triggers: ['changia', 'mchango', 'pesa', 'momo', 'toa'], answer: `Tuchangie kupitia ukurasa wetu /donate. Tunakubali malipo ya MTN MoMo.` },
      { triggers: ['jitolea', 'omba', 'jiunge'], answer: `Tembelea /volunteer kuomba. Tunakaribisha washauri na wasaidizi wa programu.` },
      { triggers: ['wasiliana', 'barua pepe', 'simu'], answer: `Wasiliana nasi kwa theguardfamilyf@gmail.com au piga simu +250 792 048 080. Tuko Kigali, Rwanda.` },
      { triggers: ['maono', 'mustakabali', 'mpango', 'lengo'], answer: `Maono yetu ni Rwanda ambapo kila kijana aliyehamishwa ana ufikiaji sawa wa elimu, ujuzi, na fursa.` },
      { triggers: ['tech', 'teknolojia', 'kidijitali', 'kodeshi', 'nobel', 'cafe'], answer: `Nobel Tech Cafe ni kituo chetu cha teknolojia kinachokuja kwa vijana wakimbizi kujifunza kodeshi na ujasiriamali wa kidijitali.` },
      { triggers: ['habari', 'salamu', 'mambo'], answer: `Habari! Karibu kwenye The Guard Family Foundation. Ninaweza kukusaidiaje leo?` },
      { triggers: ['kutoa', 'kuteka', 'huduma', 'kile unachofanya', 'programu', 'shughuli'], answer: `Tunatoa programu na huduma nyingi: Ushauri wa Vijana kwa mwongozo na msaada, Elimu & Vyeti kwa fursa za kujifunza, mipango ya Afya ya Jamii, Mafunzo ya Kujikomezesha, Maktaba Yetu ya Bure na rasilimali za kielimu, Nobel Tech Cafe (inakuja) kwa ujuzi wa dijitali na programu, Matunzio, na bao la Fursa na vyeti na kazi.` },
      { triggers: ['maktaba', 'vitabu', 'rasilimali', 'kusoma', 'bure'], answer: `Tuna Maktaba ya Bure kwenye /library na rasilimali za kielimu, vitabu, na vyanzo vya kujifunza inapatikana kwa vijana wote. Tembelea /library kuchunguza kinachopo kwako.` },
      { triggers: ['fursa', 'kazi', 'mafunzo', 'vyeti vnavyopatikana'], answer: `Tunaendelea na bao la Fursa kwenye /opportunities na vyeti, mafunzo, ofa za kazi, na programu. Angalia kila mara — fursa mpya huongezwa kila mwezi!` },
    ],
  },
  ES: {
    greeting: `¡Hola! Soy tu asistente de The Guard Family Foundation. Pregúntame cualquier cosa — programas, becas, voluntariado, nuestra visión y más.`,
    fallback: `No estoy seguro de eso todavía. Intenta preguntar sobre nuestros programas, becas, voluntariado, donaciones, Nobel Tech Cafe o nuestra visión.`,
    title: `Asistente de Fundación`,
    subtitle: `Pregúntame cualquier cosa`,
    quickReplies: ['Nuestros Programas', 'Becas', 'Voluntariado', 'Donar', 'Nuestra Visión', 'Nobel Tech Cafe'],
    inputPlaceholder: 'Escribe tu pregunta...',
    sendButton: 'Enviar',
    faqs: [
      { triggers: ['quién', 'qué es', 'sobre', 'fundación'], answer: `The Guard Family Foundation es una ONG de Ruanda fundada en 2022 y lanzada en enero de 2023. Nos centramos en el empoderamiento juvenil y el acceso a la educación para refugiados.` },
      { triggers: ['donar', 'donación', 'dinero', 'momo', 'financiar'], answer: `Apóyanos en /donate. Aceptamos pagos MTN MoMo. Cada donación va directamente a nuestros programas juveniles.` },
      { triggers: ['voluntario', 'voluntariado', 'postular', 'unirse'], answer: `Visita /volunteer para postularte. Buscamos mentores, asistentes de programas y movilizadores comunitarios.` },
      { triggers: ['contacto', 'email', 'teléfono'], answer: `Contáctanos en theguardfamilyf@gmail.com o llama al +250 792 048 080. Estamos en Kigali, Ruanda.` },
      { triggers: ['visión', 'futuro', 'plan', 'objetivo', 'misión'], answer: `Nuestra visión es una Ruanda donde cada joven desplazado tenga igual acceso a educación, habilidades y oportunidades.` },
      { triggers: ['tech', 'tecnología', 'digital', 'codificación', 'nobel', 'cafe'], answer: `Nobel Tech Cafe es nuestro próximo hub tecnológico para equipar a jóvenes refugiados con habilidades de codificación y emprendimiento digital.` },
      { triggers: ['hola', 'buenos días', 'buenas'], answer: `¡Hola! Bienvenido/a a The Guard Family Foundation. ¿En qué puedo ayudarte hoy?` },
      { triggers: ['ofrecen', 'proporcionan', 'servicios', 'qué hacen', 'programas', 'actividades'], answer: `Ofrecemos varios programas y servicios: Mentoría Juvenil para orientación y apoyo, Educación & Becas para oportunidades de aprendizaje, iniciativas de Salud Comunitaria, Capacitación en Medios de Vida, nuestra Biblioteca Gratuita con recursos educativos, Nobel Tech Cafe (próximamente) para habilidades digitales y codificación, una Galería, y un tablero de Oportunidades con becas y empleos.` },
      { triggers: ['biblioteca', 'libros', 'recursos', 'leer', 'gratuito'], answer: `Tenemos una Biblioteca Gratuita en /library con recursos educativos, libros y materiales de aprendizaje disponibles para todos los jóvenes. Visita /library para explorar lo que está disponible.` },
      { triggers: ['oportunidades', 'empleos', 'pasantías', 'becas disponibles'], answer: `Mantenemos un tablero activo de Oportunidades en /opportunities con becas, pasantías, ofertas de empleo y programas. Consulta regularmente — ¡se agregan nuevas oportunidades cada mes!` },
    ],
  },
  AR: {
    greeting: `مرحبًا! أنا مساعدك في The Guard Family Foundation. اسألني أي شيء — البرامج، المنح، التطوع، رؤيتنا والمزيد.`,
    fallback: `لست متأكدًا من ذلك بعد. جرب السؤال عن برامجنا أو المنح أو التطوع أو التبرعات أو Nobel Tech Cafe أو رؤيتنا.`,
    title: 'مساعد المؤسسة',
    subtitle: 'اسألني أي شيء',
    quickReplies: ['برامجنا', 'المنح الدراسية', 'التطوع', 'التبرع', 'رؤيتنا', 'Nobel Tech Cafe'],
    inputPlaceholder: 'اكتب سؤالك...',
    sendButton: 'إرسال',
    faqs: [
      { triggers: ['من نحن', 'ما هي', 'حول', 'مؤسسة', 'منظمة'], answer: `The Guard Family Foundation منظمة غير ربحية مقرها رواندا، تأسست عام 2022 وأُطلقت في يناير 2023. نركز على تمكين الشباب والوصول إلى التعليم للاجئين.` },
      { triggers: ['تبرع', 'تبرعات', 'دعم مالي', 'مال', 'مدفوعات'], answer: `ادعمنا عبر صفحة التبرع /donate. نقبل مدفوعات MTN MoMo. كل تبرع يذهب مباشرة لبرامج الشباب.` },
      { triggers: ['تطوع', 'متطوع', 'تقديم طلب', 'انضمام'], answer: `زر /volunteer لتقديم طلبك. نرحب بالمرشدين ومساعدي البرامج والمحركين المجتمعيين.` },
      { triggers: ['اتصال', 'بريد إلكتروني', 'هاتف', 'التواصل'], answer: `تواصل معنا على theguardfamilyf@gmail.com أو اتصل بـ +250 792 048 080. مقرنا في كيغالي، رواندا.` },
      { triggers: ['رؤية', 'مستقبل', 'خطة', 'هدف', 'مهمة'], answer: `رؤيتنا هي رواندا وأفريقيا حيث يتمتع كل شاب مهجّر بحق متساوٍ في التعليم والمهارات والفرص.` },
      { triggers: ['تقنية', 'رقمي', 'برمجة', 'كمبيوتر', 'نوبل', 'كافيه'], answer: `Nobel Tech Cafe هو مركزنا التقني القادم لتزويد اللاجئين الشباب بمهارات البرمجة وريادة الأعمال الرقمية.` },
      { triggers: ['مرحبا', 'أهلا', 'السلام'], answer: `مرحبًا! أهلاً بك في The Guard Family Foundation. كيف يمكنني مساعدتك اليوم؟` },
      { triggers: ['عرض', 'توفير', 'خدمات', 'ماذا تفعلون', 'برامج', 'أنشطة'], answer: `نحن نقدم برامج وخدمات متعددة: الإرشاد الشبابي للتوجيه والدعم، التعليم والمنح للوصول إلى فرص التعلم، مبادرات الصحة المجتمعية، تدريب سبل العيش، مكتبتنا المجانية مع الموارد التعليمية، Nobel Tech Cafe (قريباً) لمهارات رقمية والبرمجة، معرض، ولوحة الفرص مع المنح والوظائف.` },
      { triggers: ['مكتبة', 'كتب', 'موارد', 'قراءة', 'مجاني'], answer: `لدينا مكتبة مجانية في /library مع موارد تعليمية وكتب ومواد تعليمية متاحة لجميع الشباب. قم بزيارة /library لاستكشاف ما هو متوفر.` },
      { triggers: ['فرص', 'وظائف', 'تدريبات', 'منح متاحة'], answer: `نحتفظ بلوحة فرص نشطة في /opportunities مع منح وتدريبات وعروض وظائف وبرامج. تحقق بانتظام — تُضاف فرص جديدة كل شهر!` },
    ],
  },
  PT: {
    greeting: `Olá! Sou o seu assistente para The Guard Family Foundation. Pergunte-me qualquer coisa — programas, bolsas, voluntariado, nossa visão e muito mais.`,
    fallback: `Não tenho certeza sobre isso ainda. Tente perguntar sobre nossos programas, bolsas, voluntariado, doações, Nobel Tech Cafe ou nossa visão.`,
    title: `Assistente da Fundação`,
    subtitle: `Pergunte-me qualquer coisa`,
    quickReplies: ['Nossos Programas', 'Bolsas', 'Voluntariado', `Doação`, 'Nossa Visão', 'Nobel Tech Cafe'],
    inputPlaceholder: `Escreva a sua pergunta...`,
    sendButton: 'Enviar',
    faqs: [
      { triggers: ['quem', 'o que é', 'sobre', 'fundação'], answer: `The Guard Family Foundation é uma ONG baseada no Ruanda, fundada em 2022 e lançada em janeiro de 2023. Focamo-nos no empoderamento juvenil e acesso à educação para refugiados.` },
      { triggers: ['doar', 'doação', 'dinheiro', 'momo', 'financiar'], answer: `Apoie-nos através da nossa página de doações /donate. Aceitamos pagamentos MTN MoMo. Cada doação vai diretamente para os nossos programas juvenis.` },
      { triggers: ['voluntário', 'voluntariado', 'candidatura', 'juntar'], answer: `Visite /volunteer para se candidatar. Procuramos mentores, assistentes de programas e mobilizadores comunitários.` },
      { triggers: ['contacto', 'email', 'telefone'], answer: `Contacte-nos em theguardfamilyf@gmail.com ou ligue para +250 792 048 080. Estamos em Kigali, Ruanda.` },
      { triggers: ['visão', 'futuro', 'plano', 'objetivo', 'missão'], answer: `A nossa visão é um Ruanda onde cada jovem deslocado tenha igual acesso à educação, competências e oportunidades.` },
      { triggers: ['tech', 'tecnologia', 'digital', 'programação', 'nobel', 'cafe'], answer: `Nobel Tech Cafe é o nosso próximo hub tecnológico para equipar jovens refugiados com competências de programação e empreendedorismo digital.` },
      { triggers: ['olá', 'oi', 'bom dia', 'boa tarde'], answer: `Olá! Bem-vindo/a à The Guard Family Foundation. Como posso ajudá-lo/a hoje?` },
      { triggers: ['oferecer', 'oferecem', 'serviços', 'o que vocês fazem', 'programas', 'atividades'], answer: `Oferecemos vários programas e serviços: Mentoria Juvenil para orientação e apoio, Educação & Bolsas para oportunidades de aprendizagem, iniciativas de Saúde Comunitária, Treinamento de Meios de Subsistência, nossa Biblioteca Gratuita com recursos educacionais, Nobel Tech Cafe (em breve) para habilidades digitais e programação, uma Galeria, e um quadro de Oportunidades com bolsas e empregos.` },
      { triggers: ['biblioteca', 'livros', 'recursos', 'ler', 'grátis'], answer: `Temos uma Biblioteca Gratuita em /library com recursos educacionais, livros e materiais de aprendizagem disponíveis para todos os jovens. Visite /library para explorar o que está disponível.` },
      { triggers: ['oportunidades', 'empregos', 'estágios', 'bolsas disponíveis'], answer: `Mantemos um quadro ativo de Oportunidades em /opportunities com bolsas, estágios, ofertas de emprego e programas. Consulte regularmente — novas oportunidades são adicionadas a cada mês!` },
    ],
  },
}

export const COOKIE_TRANSLATIONS = {
  EN: {
    text: 'We use cookies to improve your experience on our website. By continuing to browse, you agree to our Cookie Policy.',
    accept: 'Accept All',
    reject: 'Reject All',
    learnMore: 'Learn More',
    modalTitle: 'Cookie Policy',
    modalContent: 'We use essential cookies to make the site work. Optional cookies are used for analytics and to improve user experience. You can change preferences in your browser settings.',
    close: 'Close',
    termsLabel: 'Terms',
    privacyLabel: 'Privacy Policy',
  },
  FR: {
    text: `Nous utilisons des cookies pour améliorer votre expérience sur notre site Web. En continuant à naviguer, vous acceptez notre politique en matière de cookies.`,
    accept: 'Tout accepter',
    reject: 'Tout refuser',
    learnMore: 'En savoir plus',
    modalTitle: 'Politique de cookies',
    modalContent: `Nous utilisons des cookies essentiels pour assurer le fonctionnement du site. Les cookies facultatifs servent à l'analyse et à améliorer l'expérience utilisateur. Vous pouvez modifier vos préférences dans les paramètres du navigateur.`,
    close: 'Fermer',
    termsLabel: 'Conditions',
    privacyLabel: 'Politique de confidentialité',
  },
  SW: {
    text: `Tunatumia kuki kuboresha uzoefu wako kwenye wavuti yetu. Kwa kuendelea kuvinjari, unakubali Sera yetu ya Kuki.`,
    accept: 'Kubali Yote',
    reject: 'Kataa Yote',
    learnMore: 'Jifunze Zaidi',
    modalTitle: 'Sera ya Kuki',
    modalContent: `Tunatumia kuki muhimu kufanya tovuti ifanye kazi. Kuki za hiari hutumika kwa uchambuzi na kuboresha uzoefu wa mtumiaji. Unaweza kubadilisha mapendeleo katika mipangilio ya kivinjari.`,
    close: 'Funga',
    termsLabel: 'Masharti',
    privacyLabel: 'Sera ya Faragha',
  },
  ES: {
    text: `Utilizamos cookies para mejorar tu experiencia en nuestro sitio web. Al continuar navegando, aceptas nuestra Política de Cookies.`,
    accept: 'Aceptar todo',
    reject: 'Rechazar todo',
    learnMore: `Más información`,
    modalTitle: 'Política de cookies',
    modalContent: `Usamos cookies esenciales para que el sitio funcione. Las cookies opcionales se usan para análisis y para mejorar la experiencia del usuario. Puedes cambiar tus preferencias en la configuración del navegador.`,
    close: 'Cerrar',
    termsLabel: `Términos`,
    privacyLabel: 'Política de privacidad',
  },
  AR: {
    text: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. بالاستمرار في التصفح، فإنك توافق على سياسة ملفات تعريف الارتباط لدينا.',
    accept: 'قبول الكل',
    reject: 'رفض الكل',
    learnMore: 'تعرف أكثر',
    modalTitle: 'سياسة ملفات تعريف الارتباط',
    modalContent: 'نستخدم ملفات تعريف الارتباط الأساسية لتشغيل الموقع. تُستخدم ملفات تعريف الارتباط الاختيارية للتحليلات ولتحسين تجربة المستخدم. يمكنك تغيير التفضيلات في إعدادات المتصفح.',
    close: 'إغلاق',
    termsLabel: 'الشروط',
    privacyLabel: 'سياسة الخصوصية',
  },
  PT: {
    text: `Usamos cookies para melhorar sua experiência no nosso site. Ao continuar a navegar, você concorda com nossa Política de Cookies.`,
    accept: 'Aceitar tudo',
    reject: 'Rejeitar tudo',
    learnMore: 'Saiba mais',
    modalTitle: 'Política de cookies',
    modalContent: `Usamos cookies essenciais para o funcionamento do site. Cookies opcionais são usados para análises e para melhorar a experiência do usuário. Você pode alterar suas preferências nas configurações do navegador.`,
    close: 'Fechar',
    termsLabel: 'Termos',
    privacyLabel: 'Política de Privacidade',
  },
}

export const HERO_TRANSLATIONS = {
  EN: {
    tagline: 'EST. 2022 • YOUTH • COMMUNITY • PURPOSE',
    title1: 'Guard the',
    title2: 'next generation.',
    title3: 'Together.',
    description: `The Guard Family Foundation walks alongside youth — not above them. We build safe spaces, strong mentors, and lasting purpose for every young person who deserves more.`,
    cta1: 'Join the Movement',
    cta2: 'Our Story',
    foundation: 'The Guard Family Foundation',
    subtitle: 'Protecting Futures • Building Generations',
    stat1Label: 'Youth Reached',
    stat2Label: 'Communities',
    stat3Label: 'Stay in School',
    stat4Label: 'Official Launch',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
  FR: {
    tagline: `FONDÉE EN 2022 • JEUNESSE • COMMUNAUTÉ • OBJECTIF`,
    title1: 'Protéger la',
    title2: `prochaine génération.`,
    title3: 'Ensemble.',
    description: `La Fondation Famille Gardienne marche aux côtés des jeunes — pas au-dessus d'eux. Nous créons des espaces sûrs, des mentors solides et un but durable pour chaque jeune qui mérite plus.`,
    cta1: 'Rejoignez le Mouvement',
    cta2: 'Notre Histoire',
    foundation: 'The Guard Family Foundation',
    subtitle: `Protéger les Futurs • Construire les Générations`,
    stat1Label: `Jeunes Atteints`,
    stat2Label: `Communautés`,
    stat3Label: `Restent à l'École`,
    stat4Label: 'Lancement Officiel',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
  SW: {
    tagline: 'IMEANZISHWA 2022 • VIJANA • JAMII • LENGWA',
    title1: 'Kulinda',
    title2: 'kizazi kijacho.',
    title3: 'Pamoja.',
    description: `The Guard Family Foundation inatembea kando ya vijana — sio juu yao. Tunajenga nafasi salama, wakufunzi hodari, na kusudi la kudumu kwa kila kijana anayestahili zaidi.`,
    cta1: 'Jiunge na Harakati',
    cta2: 'Hadithi Yetu',
    foundation: 'The Guard Family Foundation',
    subtitle: 'Kulinda Mustakabali • Kujenga Vizazi',
    stat1Label: 'Vijana Waliofikiwa',
    stat2Label: 'Jamii',
    stat3Label: 'Wakae Shuleni',
    stat4Label: 'Uzinduzi Rasmi',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
  ES: {
    tagline: `FUNDADA EN 2022 • JUVENTUD • COMUNIDAD • PROPÓSITO`,
    title1: 'Proteger la',
    title2: `próxima generación.`,
    title3: 'Juntos.',
    description: `La Fundación Familia Guardián camina junto a los jóvenes — no por encima de ellos. Construimos espacios seguros, mentores fuertes y un propósito duradero para cada joven que merece más.`,
    cta1: 'Únete al Movimiento',
    cta2: 'Nuestra Historia',
    foundation: 'The Guard Family Foundation',
    subtitle: `Protegiendo Futuros • Construyendo Generaciones`,
    stat1Label: `Jóvenes Alcanzados`,
    stat2Label: 'Comunidades',
    stat3Label: 'Permanecen en la Escuela',
    stat4Label: 'Lanzamiento Oficial',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
  AR: {
    tagline: 'تأسست 2022 • الشباب • المجتمع • الغرض',
    title1: 'حماية',
    title2: 'الجيل التالي.',
    title3: 'معًا.',
    description: `مؤسسة عائلة الحارس تمشي إلى جانب الشباب — ليس فوقهم. نبني مساحات آمنة، مرشدين قويين، وغرضًا دائمًا لكل شاب يستحق المزيد.`,
    cta1: 'انضم إلى الحركة',
    cta2: 'قصتنا',
    foundation: 'The Guard Family Foundation',
    subtitle: 'حماية المستقبل • بناء الأجيال',
    stat1Label: 'الشباب المستهدف',
    stat2Label: 'المجتمعات',
    stat3Label: 'البقاء في المدرسة',
    stat4Label: 'الإطلاق الرسمي',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
  PT: {
    tagline: `FUNDADA EM 2022 • JUVENTUDE • COMUNIDADE • PROPÓSITO`,
    title1: 'Guardar a',
    title2: `próxima geração.`,
    title3: 'Juntos.',
    description: `A Fundação Família Guardiã caminha ao lado dos jovens — não acima deles. Construímos espaços seguros, mentores fortes e um propósito duradouro para cada jovem que merece mais.`,
    cta1: 'Junte-se ao Movimento',
    cta2: 'Nossa História',
    foundation: 'The Guard Family Foundation',
    subtitle: `Protegendo Futuros • Construindo Gerações`,
    stat1Label: `Jovens Alcançados`,
    stat2Label: 'Comunidades',
    stat3Label: 'Permanecem na Escola',
    stat4Label: 'Lançamento Oficial',
    stat1Value: '800+',
    stat2Value: '6',
    stat3Value: '88%',
    stat4Value: '2023',
  },
}

export const ABOUT_TRANSLATIONS = {
  EN: {
    sectionEye: 'OUR STORY',
    title1: 'Built from the',
    title2: 'ground up.',
    description: `The Guard Family Foundation did not start in a boardroom. It started in a community losing its young people to streets, silence, and systems that did not see them. A handful of mentors decided enough was enough.`,
    paragraph2: `Today we are a family. Not a program. Not a brand. We show up because real transformation happens in relationship — when someone trusts you enough to grow alongside them.`,
    timeline: '2022 — Present',
    launch: 'Launched January 2023',
    protectionTitle: 'Protection Without Control',
    protectionDesc: `We create safety, not surveillance. Youth lead their own paths; we keep the road clear.`,
    rootTitle: 'Root Before Branch',
    rootDesc: `Deep identity, strong community. We invest in who someone is before what they produce.`,
    noLeftBehindTitle: 'No Youth Left Behind',
    noLeftBehindDesc: `Every young person — including refugees and displaced youth — deserves a champion in their corner.`,
  },
  FR: {
    sectionEye: 'NOTRE HISTOIRE',
    title1: 'Construit à partir de',
    title2: 'la base.',
    description: `The Guard Family Foundation n'a pas commencé dans une salle de réunion. Elle a commencé dans une communauté perdant ses jeunes aux rues, au silence et aux systèmes qui ne les voyaient pas. Une poignée de mentors a décidé que c'était assez.`,
    paragraph2: `Aujourd'hui, nous sommes une famille. Pas un programme. Pas une marque. Nous nous présentons parce que la vraie transformation se produit dans la relation.`,
    timeline: '2022 — Présent',
    launch: 'Lancée en janvier 2023',
    protectionTitle: 'Protection Sans Contrôle',
    protectionDesc: `Nous créons la sécurité, pas la surveillance. Les jeunes mènent leurs propres chemins ; nous gardons la route claire.`,
    rootTitle: 'Racine Avant Branche',
    rootDesc: `Identité profonde, communauté forte. Nous investissons dans qui quelqu'un est avant ce qu'il produit.`,
    noLeftBehindTitle: 'Aucun Jeune Laissé Derrière',
    noLeftBehindDesc: `Chaque jeune — y compris les réfugiés et les jeunes déplacés — mérite un champion dans son coin.`,
  },
  SW: {
    sectionEye: 'HADITHI YETU',
    title1: 'Imejengwa kutoka',
    title2: 'chini.',
    description: `The Guard Family Foundation haikuanza katika chumba cha mikutano. Ilianzia katika jamii iliyopoteza vijana wake kwa mitaa, kimya, na mifumo ambayo haikuwaona.`,
    paragraph2: `Leo sisi ni familia. Sio mpango. Sio chapa. Tunajitokeza kwa sababu mabadiliko ya kweli hutokea katika uhusiano.`,
    timeline: '2022 — Sasa',
    launch: 'Ilizinduliwa Januari 2023',
    protectionTitle: 'Ulinzi Bila Udhibiti',
    protectionDesc: `Tunajenga usalama, sio ufuatiliaji. Vijana vinaongoza njia zao; tunafanya njia iwe wazi.`,
    rootTitle: 'Mzizi Kabla ya Tawi',
    rootDesc: `Utambulisho wa kina, jamii imara. Tunajitolea kwa yule mtu ni nani kabla ya kile anachozalisha.`,
    noLeftBehindTitle: 'Hakuna Kijana Aliyeachwa Nyuma',
    noLeftBehindDesc: `Kila kijana — ikiwa ni pamoja na wakimbizi na vijana waliohamishwa — anastahili bingwa katika kona yake.`,
  },
  ES: {
    sectionEye: 'NUESTRA HISTORIA',
    title1: 'Construido desde',
    title2: 'el suelo.',
    description: `La Fundación Familia Guardián no comenzó en una sala de juntas. Comenzó en una comunidad perdiendo a sus jóvenes en las calles, el silencio y los sistemas que no los veían.`,
    paragraph2: `Hoy somos una familia. No un programa. No una marca. Aparecemos porque la transformación real ocurre en la relación.`,
    timeline: '2022 — Presente',
    launch: 'Lanzada en enero 2023',
    protectionTitle: 'Protección Sin Control',
    protectionDesc: `Creamos seguridad, no vigilancia. Los jóvenes lideran sus propios caminos; mantenemos el camino claro.`,
    rootTitle: 'Raíz Antes de Rama',
    rootDesc: `Identidad profunda, comunidad fuerte. Invertimos en quién es alguien antes de lo que produce.`,
    noLeftBehindTitle: 'Ningún Joven Dejado Atrás',
    noLeftBehindDesc: `Cada joven — incluyendo refugiados y jóvenes desplazados — merece un campeón en su esquina.`,
  },
  AR: {
    sectionEye: 'قصتنا',
    title1: 'بنيت من',
    title2: 'الأرض.',
    description: `مؤسسة عائلة الحارس لم تبدأ في غرفة اجتماعات. بدأت في مجتمع يفقد شبابه في الشوارع، الصمت، والأنظمة التي لم تراهم.`,
    paragraph2: `اليوم نحن عائلة. ليس برنامجًا. ليس علامة تجارية. نحضر لأن التحول الحقيقي يحدث في العلاقة.`,
    timeline: '2022 — الحاضر',
    launch: 'أطلقت في يناير 2023',
    protectionTitle: 'حماية بدون سيطرة',
    protectionDesc: `نحن نخلق الأمان، لا المراقبة. الشباب يقودون طرقهم الخاصة.`,
    rootTitle: 'الجذر قبل الفرع',
    rootDesc: `هوية عميقة، مجتمع قوي. نستثمر في من هو الشخص قبل ما ينتجه.`,
    noLeftBehindTitle: 'لا شاب متروك خلفه',
    noLeftBehindDesc: `كل شاب — بما في ذلك اللاجئين والشباب المشردين — يستحق بطلًا في زاويته.`,
  },
  PT: {
    sectionEye: 'NOSSA HISTÓRIA',
    title1: 'Construída do',
    title2: 'chão para cima.',
    description: `A Fundação Família Guardiã não começou numa sala de reuniões. Começou numa comunidade a perder os seus jovens para as ruas, o silêncio e os sistemas que não os viam.`,
    paragraph2: `Hoje somos uma família. Não um programa. Não uma marca. Aparecemos porque a transformação real acontece na relação.`,
    timeline: '2022 — Presente',
    launch: 'Lançada em janeiro de 2023',
    protectionTitle: 'Proteção Sem Controlo',
    protectionDesc: `Criamos segurança, não vigilância. Os jovens lideram os seus próprios caminhos; mantemos o caminho livre.`,
    rootTitle: 'Raiz Antes do Ramo',
    rootDesc: `Identidade profunda, comunidade forte. Investimos em quem alguém é antes do que produz.`,
    noLeftBehindTitle: 'Nenhum Jovem Deixado Para Trás',
    noLeftBehindDesc: `Cada jovem — incluindo refugiados e jovens deslocados — merece um campeão no seu canto.`,
  },
}

export const FOOTER_TRANSLATIONS = {
  EN: { ourOrganisation: 'Our Organisation', ourTeam: 'Our Team', impactStories: 'Story of Impacts', ourProjects: 'Projects' },
  FR: { ourOrganisation: 'Notre Organisation', ourTeam: `Notre Équipe`, impactStories: `Histoire d'Impacts`, ourProjects: 'Projets' },
  SW: { ourOrganisation: 'Shirika Letu', ourTeam: 'Timu Yetu', impactStories: 'Hadithi za Matokeo', ourProjects: 'Miradi' },
  ES: { ourOrganisation: `Nuestra Organización`, ourTeam: 'Nuestro Equipo', impactStories: 'Historias de Impacto', ourProjects: 'Proyectos' },
  AR: { ourOrganisation: 'منظمتنا', ourTeam: 'فريقنا', impactStories: 'قصص التأثير', ourProjects: 'المشاريع' },
  PT: { ourOrganisation: 'Nossa Organização', ourTeam: 'Nossa Equipe', impactStories: 'Histórias de Impacto', ourProjects: 'Projetos' },
}

export const ACCESSIBILITY_TRANSLATIONS = {
  EN: {
    buttonLabel: 'Accessibility',
    title: 'Accessibility',
    closeBtn: 'Close',
    textSize: 'Text Size',
    decreaseText: 'Decrease text size',
    increaseText: 'Increase text size',
    highContrast: 'High Contrast',
    enabled: 'Enabled',
    disabled: 'Disabled',
    underlineLinks: 'Underline Links',
    dyslexiaFont: 'Dyslexia Font',
    readingGuide: 'Reading Guide',
    resetBtn: 'Reset All',
  },
  FR: {
    buttonLabel: `Accessibilité`,
    title: `Accessibilité`,
    closeBtn: 'Fermer',
    textSize: 'Taille du texte',
    decreaseText: 'Diminuer la taille du texte',
    increaseText: 'Augmenter la taille du texte',
    highContrast: `Contraste élevé`,
    enabled: `Activé`,
    disabled: `Désactivé`,
    underlineLinks: 'Souligner les liens',
    dyslexiaFont: 'Police dyslexie',
    readingGuide: 'Guide de lecture',
    resetBtn: 'Tout réinitialiser',
  },
  SW: {
    buttonLabel: 'Ufikiaji',
    title: 'Ufikiaji',
    closeBtn: 'Funga',
    textSize: 'Ukubwa wa Maandishi',
    decreaseText: 'Punguza ukubwa wa maandishi',
    increaseText: 'Ongeza ukubwa wa maandishi',
    highContrast: 'Tofauti ya Juu',
    enabled: 'Imewezeshwa',
    disabled: 'Imezimwa',
    underlineLinks: 'Pigia mistari viungo',
    dyslexiaFont: 'Fonti ya Dyslexia',
    readingGuide: 'Mwongozo wa Kusoma',
    resetBtn: 'Weka upya Yote',
  },
  ES: {
    buttonLabel: 'Accesibilidad',
    title: 'Accesibilidad',
    closeBtn: 'Cerrar',
    textSize: 'Tamaño del texto',
    decreaseText: 'Disminuir tamaño del texto',
    increaseText: 'Aumentar tamaño del texto',
    highContrast: 'Alto contraste',
    enabled: 'Activado',
    disabled: 'Desactivado',
    underlineLinks: 'Subrayar enlaces',
    dyslexiaFont: 'Fuente para dislexia',
    readingGuide: 'Guía de lectura',
    resetBtn: 'Restablecer todo',
  },
  AR: {
    buttonLabel: 'إمكانية الوصول',
    title: 'إمكانية الوصول',
    closeBtn: 'إغلاق',
    textSize: 'حجم النص',
    decreaseText: 'تقليل حجم النص',
    increaseText: 'زيادة حجم النص',
    highContrast: 'تباين عالٍ',
    enabled: 'مفعّل',
    disabled: 'معطّل',
    underlineLinks: 'تسطير الروابط',
    dyslexiaFont: 'خط عسر القراءة',
    readingGuide: 'دليل القراءة',
    resetBtn: 'إعادة تعيين الكل',
  },
  PT: {
    buttonLabel: 'Acessibilidade',
    title: 'Acessibilidade',
    closeBtn: 'Fechar',
    textSize: 'Tamanho do texto',
    decreaseText: 'Diminuir tamanho do texto',
    increaseText: 'Aumentar tamanho do texto',
    highContrast: 'Alto contraste',
    enabled: 'Ativado',
    disabled: 'Desativado',
    underlineLinks: 'Sublinhar links',
    dyslexiaFont: 'Fonte para dislexia',
    readingGuide: 'Guia de leitura',
    resetBtn: 'Redefinir tudo',
  },
}

export const CONTACT_TRANSLATIONS = {
  EN: {
    whereWeOperate: 'Where We Operate',
    onlineVirtual: 'Online (Virtual)',
    callOrWhatsApp: 'Call or WhatsApp',
    phone: '+250 792 048 080',
    emailUs: 'Email Us',
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'Response Time',
    responseDesc: 'Usually within 48 hours',
    sectionEye: 'GET IN TOUCH',
    title1: `Let's Get`,
    title2: 'in touch',
    description: 'We would love to hear from you. Whether you have a question about our programs, want to get involved, or simply want to say hello — we are here.',
    reachUsNow: 'REACH US NOW',
    whatsapp: 'WhatsApp',
    emailLabel: 'Email',
    firstName: 'FIRST NAME',
    firstNamePlaceholder: 'Jane',
    lastName: 'LAST NAME',
    lastNamePlaceholder: 'Doe',
    emailAddress: 'EMAIL ADDRESS',
    emailPlaceholder: 'you@example.com',
    reachingOut: 'WHAT ARE YOU REACHING OUT ABOUT?',
    message: 'MESSAGE',
    messagePlaceholder: 'Tell us how we can help...',
  },
  FR: {
    whereWeOperate: `Où nous opérons`,
    onlineVirtual: 'En ligne (virtuel)',
    callOrWhatsApp: 'Appel ou WhatsApp',
    phone: '+250 792 048 080',
    emailUs: `Envoyez-nous un e-mail`,
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'Temps de réponse',
    responseDesc: `Généralement dans les 48 heures`,
    sectionEye: 'CONTACTEZ-NOUS',
    title1: 'Entrons en',
    title2: 'contact',
    description: `Nous serions ravis de vous entendre. Que vous ayez une question sur nos programmes, souhaitiez vous impliquer, ou simplement dire bonjour — nous sommes là.`,
    reachUsNow: 'NOUS REJOINDRE',
    whatsapp: 'WhatsApp',
    emailLabel: 'E-mail',
    firstName: 'PRÉNOM',
    firstNamePlaceholder: 'Jane',
    lastName: 'NOM',
    lastNamePlaceholder: 'Dupont',
    emailAddress: 'ADRESSE E-MAIL',
    emailPlaceholder: 'vous@exemple.com',
    reachingOut: 'POURQUOI NOUS CONTACTEZ-VOUS ?',
    message: 'MESSAGE',
    messagePlaceholder: 'Dites-nous comment nous pouvons vous aider...',
  },
  SW: {
    whereWeOperate: 'Tunafanya kazi wapi',
    onlineVirtual: 'Mtandaoni (Pepe)',
    callOrWhatsApp: 'Piga simu au WhatsApp',
    phone: '+250 792 048 080',
    emailUs: 'Tutumie barua pepe',
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'Muda wa Majibu',
    responseDesc: 'Kawaida ndani ya masaa 48',
    sectionEye: 'WASILIANA NASI',
    title1: 'Wasiliana',
    title2: 'nasi',
    description: 'Tungependa kukusikia. Iwe una swali kuhusu programu zetu, unataka kushiriki, au tu kusema habari — tuko hapa.',
    reachUsNow: 'WASILIANA SASA',
    whatsapp: 'WhatsApp',
    emailLabel: 'Barua pepe',
    firstName: 'JINA LA KWANZA',
    firstNamePlaceholder: 'Jane',
    lastName: 'JINA LA UKOO',
    lastNamePlaceholder: 'Doe',
    emailAddress: 'ANWANI YA BARUA PEPE',
    emailPlaceholder: 'wewe@mfano.com',
    reachingOut: 'UNAWASILIANA KUHUSU NINI?',
    message: 'UJUMBE',
    messagePlaceholder: 'Tuambie jinsi tunavyoweza kukusaidia...',
  },
  ES: {
    whereWeOperate: 'Donde operamos',
    onlineVirtual: 'En línea (Virtual)',
    callOrWhatsApp: 'Llama o WhatsApp',
    phone: '+250 792 048 080',
    emailUs: `Escríbenos`,
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'Tiempo de respuesta',
    responseDesc: 'Generalmente en 48 horas',
    sectionEye: `CONTÁCTANOS`,
    title1: `Pongámonos en`,
    title2: 'contacto',
    description: `Nos encantaría saber de ti. Ya sea que tengas una pregunta sobre nuestros programas, quieras involucrarte, o simplemente decir hola — estamos aquí.`,
    reachUsNow: `CONTÁCTANOS AHORA`,
    whatsapp: 'WhatsApp',
    emailLabel: 'Correo',
    firstName: 'NOMBRE',
    firstNamePlaceholder: 'Jane',
    lastName: 'APELLIDO',
    lastNamePlaceholder: 'Doe',
    emailAddress: 'CORREO ELECTRÓNICO',
    emailPlaceholder: 'tu@ejemplo.com',
    reachingOut: `¿SOBRE QUÉ NOS CONTACTAS?`,
    message: 'MENSAJE',
    messagePlaceholder: `Dinos cómo podemos ayudarte...`,
  },
  AR: {
    whereWeOperate: 'أين نعمل',
    onlineVirtual: 'عبر الإنترنت (افتراضي)',
    callOrWhatsApp: 'اتصل أو WhatsApp',
    phone: '+250 792 048 080',
    emailUs: 'راسلنا عبر البريد الإلكتروني',
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'وقت الاستجابة',
    responseDesc: 'عادةً خلال 48 ساعة',
    sectionEye: 'تواصل معنا',
    title1: 'لنبقى على',
    title2: 'تواصل',
    description: 'يسعدنا سماعك. سواء كان لديك سؤال حول برامجنا، أو تريد المشاركة، أو مجرد قول مرحباً — نحن هنا.',
    reachUsNow: 'تواصل معنا الآن',
    whatsapp: 'واتساب',
    emailLabel: 'البريد الإلكتروني',
    firstName: 'الاسم الأول',
    firstNamePlaceholder: 'جين',
    lastName: 'اسم العائلة',
    lastNamePlaceholder: 'دو',
    emailAddress: 'عنوان البريد الإلكتروني',
    emailPlaceholder: 'you@example.com',
    reachingOut: 'بماذا تتواصل معنا؟',
    message: 'الرسالة',
    messagePlaceholder: 'أخبرنا كيف يمكننا مساعدتك...',
  },
  PT: {
    whereWeOperate: 'Onde operamos',
    onlineVirtual: 'Online (Virtual)',
    callOrWhatsApp: 'Ligue ou WhatsApp',
    phone: '+250 792 048 080',
    emailUs: 'Envie-nos um e-mail',
    email: 'theguardfamilyf@gmail.com',
    responseTime: 'Tempo de resposta',
    responseDesc: 'Geralmente em 48 horas',
    sectionEye: 'ENTRE EM CONTATO',
    title1: `Vamos entrar em`,
    title2: 'contato',
    description: `Adoraríamos ouvir de você. Seja para perguntar sobre nossos programas, participar ou simplesmente dizer olá — estamos aqui.`,
    reachUsNow: 'CONTACTE-NOS AGORA',
    whatsapp: 'WhatsApp',
    emailLabel: 'E-mail',
    firstName: 'NOME',
    firstNamePlaceholder: 'Jane',
    lastName: 'SOBRENOME',
    lastNamePlaceholder: 'Doe',
    emailAddress: 'ENDEREÇO DE E-MAIL',
    emailPlaceholder: 'voce@exemplo.com',
    reachingOut: 'SOBRE O QUE VOCÊ ESTÁ ENTRANDO EM CONTATO?',
    message: 'MENSAGEM',
    messagePlaceholder: 'Diga-nos como podemos ajudar...',
  },
}

export const GET_INVOLVED_TRANSLATIONS = {
  EN: {
    sectionEye: 'TAKE ACTION',
    title1: 'Get',
    title2: 'Involved',
    actions: [
      { title: 'Volunteer With Us', description: 'Join our team of dedicated volunteers. Whether you are a mentor, a trainer, or a community mobilizer — your skills can change a life.', buttonText: 'Apply to Volunteer' },
      { title: 'Make a Donation', description: 'Your financial support helps us expand programs, provide scholarships, and build digital skills for young refugees across Rwanda.', buttonText: 'Donate Now' },
      { title: 'Corporate Partnership', description: 'Bring your organisation alongside ours. Together we can create shared value, amplify impact, and invest in the next generation of African leaders.', buttonText: 'Become a Partner' },
      { title: 'Spread the Word', description: 'Share our story on social media, in your networks, and in your community. Every conversation about youth empowerment helps us reach more young people.', buttonText: 'Share Our Mission' },
    ],
  },
  FR: {
    sectionEye: `PASSEZ À L'ACTION`,
    title1: `S'impliquer`,
    title2: 'maintenant',
    actions: [
      { title: `Bénévolat`, description: `Rejoignez notre équipe de bénévoles. Que vous soyez mentor, formateur ou mobilisateur communautaire — vos compétences peuvent changer une vie.`, buttonText: `Postuler comme bénévole` },
      { title: 'Faire un don', description: `Votre soutien financier nous aide à développer nos programmes, offrir des bourses et développer les compétences numériques des jeunes réfugiés.`, buttonText: 'Faire un don' },
      { title: 'Partenariat', description: `Associez votre organisation à la nôtre. Ensemble, nous pouvons créer de la valeur partagée et investir dans la prochaine génération de leaders africains.`, buttonText: 'Devenir partenaire' },
      { title: 'Partagez notre mission', description: `Partagez notre histoire sur les réseaux sociaux et dans votre communauté. Chaque conversation sur l'autonomisation des jeunes nous aide.`, buttonText: 'Partager notre mission' },
    ],
  },
  SW: {
    sectionEye: 'CHUKUA HATUA',
    title1: 'Shiriki',
    title2: 'Nasi',
    actions: [
      { title: 'Jitolea Nasi', description: 'Jiunge na timu yetu ya wajitolea. Iwe wewe ni mshauri, mwalimu, au mhamasishaji wa jamii — ujuzi wako unaweza kubadilisha maisha.', buttonText: 'Omba Kujitolea' },
      { title: 'Toa Mchango', description: 'Msaada wako wa kifedha unatusaidia kupanua programu, kutoa masomo, na kujenga ujuzi wa kidijitali kwa vijana wakimbizi.', buttonText: 'Changia Sasa' },
      { title: 'Ushirikiano wa Biashara', description: 'Unganisha shirika lako na letu. Pamoja tunaweza kuunda thamani ya pamoja na kuwekeza katika kizazi kijacho cha viongozi wa Afrika.', buttonText: 'Kuwa Mshirika' },
      { title: 'Sambaza Habari', description: 'Shiriki hadithi yetu kwenye mitandao ya kijamii na katika jamii yako. Kila mazungumzo kuhusu uwezeshaji wa vijana yanatufikia zaidi.', buttonText: 'Shiriki Dhamira Yetu' },
    ],
  },
  ES: {
    sectionEye: 'TOMA ACCIÓN',
    title1: `Involúcrate`,
    title2: 'ahora',
    actions: [
      { title: 'Voluntariado', description: `Únete a nuestro equipo de voluntarios. Ya seas mentor, formador o movilizador comunitario — tus habilidades pueden cambiar una vida.`, buttonText: 'Postularse como voluntario' },
      { title: 'Haz una donación', description: `Tu apoyo financiero nos ayuda a expandir programas, otorgar becas y desarrollar habilidades digitales para jóvenes refugiados en Ruanda.`, buttonText: 'Donar ahora' },
      { title: 'Asociación corporativa', description: `Une tu organización a la nuestra. Juntos podemos crear valor compartido e invertir en la próxima generación de líderes africanos.`, buttonText: 'Convertirse en socio' },
      { title: 'Corre la voz', description: `Comparte nuestra historia en redes sociales y en tu comunidad. Cada conversación sobre el empoderamiento juvenil nos ayuda a llegar a más jóvenes.`, buttonText: 'Compartir nuestra misión' },
    ],
  },
  AR: {
    sectionEye: 'اتخذ إجراءً',
    title1: 'انضم',
    title2: 'إلينا',
    actions: [
      { title: 'تطوع معنا', description: 'انضم إلى فريق المتطوعين. سواء كنت مرشداً أو مدرباً أو محركاً مجتمعياً — مهاراتك يمكن أن تغير حياة.', buttonText: 'تقدم للتطوع' },
      { title: 'تبرع الآن', description: 'دعمك المالي يساعدنا على توسيع البرامج وتقديم المنح وبناء المهارات الرقمية للاجئين الشباب في رواندا.', buttonText: 'تبرع الآن' },
      { title: 'شراكة مؤسسية', description: 'أحضر منظمتك إلى جانبنا. معاً يمكننا خلق قيمة مشتركة والاستثمار في الجيل القادم من القادة الأفارقة.', buttonText: 'كن شريكاً' },
      { title: 'انشر الكلمة', description: 'شارك قصتنا على وسائل التواصل الاجتماعي وفي مجتمعك. كل محادثة حول تمكين الشباب تساعدنا على الوصول إلى المزيد.', buttonText: 'شارك مهمتنا' },
    ],
  },
  PT: {
    sectionEye: 'TOME AÇÃO',
    title1: 'Envolva-se',
    title2: 'conosco',
    actions: [
      { title: 'Voluntariado', description: `Junte-se à nossa equipe de voluntários. Seja como mentor, formador ou mobilizador comunitário — suas habilidades podem mudar uma vida.`, buttonText: 'Candidatar-se como voluntário' },
      { title: 'Faça uma doação', description: `Seu apoio financeiro nos ajuda a expandir programas, conceder bolsas e desenvolver habilidades digitais para jovens refugiados em Ruanda.`, buttonText: 'Doar agora' },
      { title: 'Parceria corporativa', description: `Una sua organização à nossa. Juntos podemos criar valor compartilhado e investir na próxima geração de líderes africanos.`, buttonText: 'Torne-se parceiro' },
      { title: 'Espalhe a palavra', description: `Compartilhe nossa história nas redes sociais e em sua comunidade. Cada conversa sobre empoderamento juvenil nos ajuda a alcançar mais jovens.`, buttonText: 'Compartilhar nossa missão' },
    ],
  },
}

export const IMPACT_TRANSLATIONS = {
  EN: {
    sectionEye: 'OUR IMPACT', title1: 'Our', title2: 'Impact',
    quote: `"Every young person deserves a champion — someone who shows up, stays, and believes before the youth believes in themselves."`,
    quoteAttribution: '— Guard Family Foundation',
    stats: [
      { number: '800+', label: 'Youth Reached' },
      { number: '6', label: 'Communities Served' },
      { number: '88%', label: 'Stay in School Rate' },
      { number: '2023', label: 'Official Launch Year' },
    ],
    stories: [
      { icon: '📚', type: 'EDUCATION', title: 'Scholarship Pathways', description: 'We guide youth through scholarship applications and connect them to national and international funding opportunities that transform their futures.' },
      { icon: '💻', type: 'DIGITAL SKILLS', title: 'Nobel Tech Cafe', description: 'Our upcoming digital hub equips young refugees with coding, freelancing, and digital entrepreneurship skills — opening doors to remote work worldwide.' },
      { icon: '❤️', type: 'MENTORSHIP', title: 'One-on-One Mentorship', description: 'Experienced professionals walk alongside young refugees to build life skills, career readiness, and confidence for every step of their journey.' },
    ],
  },
  FR: {
    sectionEye: 'NOTRE IMPACT', title1: 'Notre', title2: 'Impact',
    quote: `"Chaque jeune mérite un champion — quelqu'un qui se présente, reste, et croit avant que le jeune croie en lui-même."`,
    quoteAttribution: '— Guard Family Foundation',
    stats: [
      { number: '800+', label: 'Jeunes touchés' },
      { number: '6', label: 'Communautés servies' },
      { number: '88%', label: `Taux de maintien à l'école` },
      { number: '2023', label: 'Lancement officiel' },
    ],
    stories: [
      { icon: '📚', type: `ÉDUCATION`, title: 'Voies de bourses', description: `Nous guidons les jeunes dans leurs candidatures aux bourses et les connectons aux opportunités de financement nationales et internationales.` },
      { icon: '💻', type: `COMPÉTENCES NUMÉRIQUES`, title: 'Nobel Tech Cafe', description: `Notre futur hub numérique équipera les jeunes réfugiés en compétences de codage, freelance et entrepreneuriat numérique.` },
      { icon: '❤️', type: 'MENTORAT', title: 'Mentorat individuel', description: `Des professionnels expérimentés marchent aux côtés des jeunes réfugiés pour construire leurs compétences de vie et leur confiance.` },
    ],
  },
  SW: {
    sectionEye: 'MATOKEO YETU', title1: 'Matokeo', title2: 'Yetu',
    quote: '"Kila kijana anastahili mtu wa kumsaidia — mtu anayejitokeza, anayekaa, na anayeamini kabla kijana hajaamini nafsi yake."',
    quoteAttribution: '— Guard Family Foundation',
    stats: [
      { number: '800+', label: 'Vijana Waliofikiwa' },
      { number: '6', label: 'Jamii Zilizohudumishwa' },
      { number: '88%', label: 'Kiwango cha Kubaki Shuleni' },
      { number: '2023', label: 'Mwaka wa Uzinduzi' },
    ],
    stories: [
      { icon: '📚', type: 'ELIMU', title: 'Njia za Ufadhili', description: 'Tunawaongoza vijana katika maombi ya ufadhili na kuwasiliana na fursa za ufadhili wa kitaifa na kimataifa.' },
      { icon: '💻', type: 'UJUZI WA KIDIJITALI', title: 'Nobel Tech Cafe', description: 'Kituo chetu cha kidijitali kitawapatia vijana wakimbizi ujuzi wa kodeshi, kazi ya huru, na ujasiriamali wa kidijitali.' },
      { icon: '❤️', type: 'USHAURI', title: 'Ushauri wa Mtu Mmoja', description: 'Wataalamu wenye uzoefu wanaenda pamoja na vijana wakimbizi kujenga ujuzi wa maisha na ujasiri.' },
    ],
  },
  ES: {
    sectionEye: 'NUESTRO IMPACTO', title1: 'Nuestro', title2: 'Impacto',
    quote: '"Cada joven merece un campeón — alguien que aparezca, se quede y crea antes de que el joven crea en sí mismo."',
    quoteAttribution: '— Guard Family Foundation',
    stats: [
      { number: '800+', label: 'Jóvenes alcanzados' },
      { number: '6', label: 'Comunidades servidas' },
      { number: '88%', label: 'Tasa de permanencia escolar' },
      { number: '2023', label: 'Lanzamiento oficial' },
    ],
    stories: [
      { icon: '📚', type: `EDUCACIÓN`, title: 'Vías de becas', description: `Guiamos a los jóvenes en sus solicitudes de becas y los conectamos con oportunidades de financiamiento nacionales e internacionales.` },
      { icon: '💻', type: 'HABILIDADES DIGITALES', title: 'Nobel Tech Cafe', description: `Nuestro futuro hub digital equipará a jóvenes refugiados con habilidades de codificación, freelancing y emprendimiento digital.` },
      { icon: '❤️', type: `MENTORÍA`, title: `Mentoría individual`, description: `Profesionales experimentados caminan junto a jóvenes refugiados para desarrollar habilidades de vida y confianza.` },
    ],
  },
  AR: {
    sectionEye: 'تأثيرنا', title1: 'تأثيرنا', title2: 'الحقيقي',
    quote: '"كل شاب يستحق بطلاً — شخصاً يظهر ويبقى ويؤمن قبل أن يؤمن الشاب بنفسه."',
    quoteAttribution: '— مؤسسة عائلة الحارس',
    stats: [
      { number: '+800', label: 'شاب وصلنا إليه' },
      { number: '6', label: 'مجتمعات خدمناها' },
      { number: '88%', label: 'معدل البقاء في المدرسة' },
      { number: '2023', label: 'سنة الإطلاق الرسمي' },
    ],
    stories: [
      { icon: '📚', type: 'التعليم', title: 'مسارات المنح الدراسية', description: 'نرشد الشباب خلال طلبات المنح ونربطهم بفرص التمويل الوطنية والدولية.' },
      { icon: '💻', type: 'المهارات الرقمية', title: 'Nobel Tech Cafe', description: 'سيزود مركزنا الرقمي القادم اللاجئين الشباب بمهارات البرمجة والعمل الحر وريادة الأعمال الرقمية.' },
      { icon: '❤️', type: 'الإرشاد', title: 'إرشاد فردي', description: 'يسير المهنيون ذوو الخبرة جنباً إلى جنب مع اللاجئين الشباب لبناء مهارات الحياة والثقة بالنفس.' },
    ],
  },
  PT: {
    sectionEye: 'NOSSO IMPACTO', title1: 'Nosso', title2: 'Impacto',
    quote: '"Todo jovem merece um campeão — alguém que apareça, fique e acredite antes que o jovem acredite em si mesmo."',
    quoteAttribution: '— Guard Family Foundation',
    stats: [
      { number: '800+', label: 'Jovens alcançados' },
      { number: '6', label: 'Comunidades servidas' },
      { number: '88%', label: 'Taxa de permanência escolar' },
      { number: '2023', label: 'Lançamento oficial' },
    ],
    stories: [
      { icon: '📚', type: `EDUCAÇÃO`, title: 'Caminhos de bolsas', description: `Orientamos os jovens em suas candidaturas a bolsas e os conectamos a oportunidades de financiamento nacionais e internacionais.` },
      { icon: '💻', type: 'HABILIDADES DIGITAIS', title: 'Nobel Tech Cafe', description: `Nosso futuro hub digital equipará jovens refugiados com habilidades de programação, freelancing e empreendedorismo digital.` },
      { icon: '❤️', type: 'MENTORIA', title: 'Mentoria individual', description: `Profissionais experientes caminham ao lado de jovens refugiados para desenvolver habilidades de vida e confiança.` },
    ],
  },
}

export const NOBEL_TECH_CAFE_TRANSLATIONS = {
  EN: {
    sectionEye: 'COMING SOON', title: 'Nobel Tech Cafe', badge: 'Live Initiative',
    tagline: 'Where innovation meets opportunity',
    description1: 'Nobel Tech Cafe is our upcoming digital hub designed to equip young refugees and displaced youth in Rwanda with the digital skills needed for the modern economy.',
    description2: 'From web development and coding to freelancing and digital entrepreneurship — we provide hands-on training, mentorship, and access to global opportunities.',
    description3: 'Located in Kigali, Nobel Tech Cafe will serve as a safe, creative space where curiosity meets purpose.',
    features: [
      { title: 'Web Development', description: 'HTML, CSS, JavaScript and modern frameworks' },
      { title: 'Digital Skills', description: 'Freelancing, digital marketing and online tools' },
      { title: 'Innovation Hub', description: 'A space for ideas, projects and collaboration' },
      { title: 'Online Learning', description: 'Access to international courses and scholarships' },
    ],
    by: 'By The Guard Family Foundation',
    stats: [
      { label: 'Est. Launch', value: '2025' },
      { label: 'Seats', value: '50+' },
      { label: 'Duration', value: '6 Months' },
      { label: 'Cost', value: 'Free' },
    ],
  },
  FR: {
    sectionEye: `BIENTÔT DISPONIBLE`, title: 'Nobel Tech Cafe', badge: `Initiative en cours`,
    tagline: `Là où l'innovation rencontre l'opportunité`,
    description1: `Nobel Tech Cafe est notre futur hub numérique conçu pour équiper les jeunes réfugiés au Rwanda avec les compétences numériques nécessaires à l'économie moderne.`,
    description2: `Du développement web au codage, en passant par le freelance — nous offrons formation pratique, mentorat et accès à des opportunités mondiales.`,
    description3: `Situé à Kigali, Nobel Tech Cafe sera un espace créatif et sûr où la curiosité rencontre le but.`,
    features: [
      { title: 'Développement web', description: 'HTML, CSS, JavaScript et frameworks modernes' },
      { title: `Compétences numériques`, description: `Freelance, marketing numérique et outils en ligne` },
      { title: `Hub d'innovation`, description: `Un espace pour les idées, projets et collaboration` },
      { title: `Apprentissage en ligne`, description: `Accès aux cours internationaux et bourses` },
    ],
    by: 'Par The Guard Family Foundation',
    stats: [
      { label: 'Lancement prévu', value: '2025' },
      { label: 'Places', value: '50+' },
      { label: `Durée`, value: '6 mois' },
      { label: 'Coût', value: 'Gratuit' },
    ],
  },
  SW: {
    sectionEye: 'INAKUJA HIVI KARIBUNI', title: 'Nobel Tech Cafe', badge: 'Mpango Unaoendelea',
    tagline: 'Mahali ambapo uvumbuzi unakutana na fursa',
    description1: 'Nobel Tech Cafe ni kituo chetu cha kidijitali kinachokuja, kilichoundwa kuwapatia vijana wakimbizi Rwanda ujuzi wa kidijitali unaohitajika katika uchumi wa kisasa.',
    description2: 'Kutoka ukuzaji wa wavuti na kodeshi hadi kazi ya huru na ujasiriamali wa kidijitali — tunatoa mafunzo ya vitendo, ushauri, na ufikiaji wa fursa za kimataifa.',
    description3: 'Ikiwa Kigali, Nobel Tech Cafe itakuwa nafasi salama na ya ubunifu ambapo udadisi unakutana na kusudi.',
    features: [
      { title: 'Ukuzaji wa Wavuti', description: 'HTML, CSS, JavaScript na mifumo ya kisasa' },
      { title: 'Ujuzi wa Kidijitali', description: 'Kazi ya huru, masoko ya kidijitali na zana za mtandaoni' },
      { title: 'Kituo cha Uvumbuzi', description: 'Nafasi ya mawazo, miradi na ushirikiano' },
      { title: 'Mafunzo ya Mtandaoni', description: 'Ufikiaji wa kozi za kimataifa na ufadhili' },
    ],
    by: 'Na The Guard Family Foundation',
    stats: [
      { label: 'Uzinduzi Uliopangwa', value: '2025' },
      { label: 'Nafasi', value: '50+' },
      { label: 'Muda', value: 'Miezi 6' },
      { label: 'Gharama', value: 'Bila Malipo' },
    ],
  },
  ES: {
    sectionEye: 'PRÓXIMAMENTE', title: 'Nobel Tech Cafe', badge: 'Iniciativa en marcha',
    tagline: 'Donde la innovación se encuentra con la oportunidad',
    description1: `Nobel Tech Cafe es nuestro próximo hub digital diseñado para equipar a jóvenes refugiados en Ruanda con las habilidades digitales necesarias para la economía moderna.`,
    description2: `Desde el desarrollo web y la programación hasta el freelancing — ofrecemos formación práctica, mentoría y acceso a oportunidades globales.`,
    description3: `Ubicado en Kigali, Nobel Tech Cafe será un espacio creativo y seguro donde la curiosidad se encuentra con el propósito.`,
    features: [
      { title: 'Desarrollo web', description: 'HTML, CSS, JavaScript y frameworks modernos' },
      { title: 'Habilidades digitales', description: 'Freelancing, marketing digital y herramientas online' },
      { title: `Hub de innovación`, description: 'Un espacio para ideas, proyectos y colaboración' },
      { title: 'Aprendizaje online', description: 'Acceso a cursos internacionales y becas' },
    ],
    by: 'Por The Guard Family Foundation',
    stats: [
      { label: 'Lanzamiento est.', value: '2025' },
      { label: 'Plazas', value: '50+' },
      { label: `Duración`, value: '6 meses' },
      { label: 'Costo', value: 'Gratuito' },
    ],
  },
  AR: {
    sectionEye: 'قريباً', title: 'Nobel Tech Cafe', badge: 'مبادرة قائمة',
    tagline: 'حيث يلتقي الابتكار بالفرصة',
    description1: 'Nobel Tech Cafe هو مركزنا الرقمي القادم المصمم لتزويد الشباب اللاجئين في رواندا بالمهارات الرقمية اللازمة للاقتصاد الحديث.',
    description2: 'من تطوير الويب والبرمجة إلى العمل الحر وريادة الأعمال الرقمية — نقدم تدريباً عملياً وإرشاداً وصولاً إلى الفرص العالمية.',
    description3: 'يقع في كيغالي، Nobel Tech Cafe سيكون مساحة إبداعية آمنة حيث يلتقي الفضول بالغرض.',
    features: [
      { title: 'تطوير الويب', description: 'HTML وCSS وJavaScript والأطر الحديثة' },
      { title: 'المهارات الرقمية', description: 'العمل الحر والتسويق الرقمي والأدوات الإلكترونية' },
      { title: 'مركز الابتكار', description: 'مساحة للأفكار والمشاريع والتعاون' },
      { title: 'التعلم الإلكتروني', description: 'الوصول إلى الدورات الدولية والمنح الدراسية' },
    ],
    by: 'من مؤسسة عائلة الحارس',
    stats: [
      { label: 'الإطلاق المتوقع', value: '2025' },
      { label: 'المقاعد', value: '+50' },
      { label: 'المدة', value: '6 أشهر' },
      { label: 'التكلفة', value: 'مجاني' },
    ],
  },
  PT: {
    sectionEye: 'EM BREVE', title: 'Nobel Tech Cafe', badge: 'Iniciativa em andamento',
    tagline: 'Onde a inovação encontra a oportunidade',
    description1: `Nobel Tech Cafe é nosso próximo hub digital projetado para equipar jovens refugiados em Ruanda com as habilidades digitais necessárias para a economia moderna.`,
    description2: `Do desenvolvimento web e programação ao freelancing — oferecemos treinamento prático, mentoria e acesso a oportunidades globais.`,
    description3: `Localizado em Kigali, Nobel Tech Cafe será um espaço criativo e seguro onde a curiosidade encontra o propósito.`,
    features: [
      { title: 'Desenvolvimento web', description: 'HTML, CSS, JavaScript e frameworks modernos' },
      { title: 'Habilidades digitais', description: 'Freelancing, marketing digital e ferramentas online' },
      { title: `Hub de inovação`, description: 'Um espaço para ideias, projetos e colaboração' },
      { title: 'Aprendizado online', description: 'Acesso a cursos internacionais e bolsas' },
    ],
    by: 'Por The Guard Family Foundation',
    stats: [
      { label: 'Lançamento prev.', value: '2025' },
      { label: 'Vagas', value: '50+' },
      { label: `Duração`, value: '6 meses' },
      { label: 'Custo', value: 'Gratuito' },
    ],
  },
}

export const PROGRAMS_TRANSLATIONS = {
  EN: {
    sectionEye: 'WHAT WE DO', title1: 'Our', title2: 'Key', title3: 'Programs',
    description: 'From education access to digital skills, our programs meet youth where they are and build the foundation they need to thrive.',
    programs: [
      { number: '01', icon: '📚', title: 'Education & Scholarships', description: 'We connect youth to national and international scholarship opportunities, provide guidance through the application process, and advocate for equal access to quality education.' },
      { number: '02', icon: '🤝', title: 'Youth Mentorship', description: 'Experienced professionals are paired with young people to build life skills, career readiness, confidence, and a sense of belonging.' },
      { number: '03', icon: '💧', title: 'Community Health & Hygiene', description: 'We run health education workshops and distribute hygiene kits to improve the wellbeing of youth and families in underserved communities.' },
      { number: '04', icon: '🌱', title: 'Livelihood Training', description: 'Practical skills training in tailoring, small business development, and agriculture helps youth become economically self-reliant.' },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: 'Our upcoming digital hub will equip young refugees with coding, web development, freelancing, and digital entrepreneurship skills.' },
    ],
  },
  FR: {
    sectionEye: 'CE QUE NOUS FAISONS', title1: 'Nos', title2: 'Programmes', title3: `Clés`,
    description: `De l'accès à l'éducation aux compétences numériques, nos programmes rencontrent les jeunes là où ils sont.`,
    programs: [
      { number: '01', icon: '📚', title: `Éducation et bourses`, description: `Nous connectons les jeunes aux opportunités de bourses nationales et internationales et les guidons dans le processus de candidature.` },
      { number: '02', icon: '🤝', title: 'Mentorat des jeunes', description: `Des professionnels expérimentés sont associés à des jeunes pour développer leurs compétences de vie, leur confiance et leur sentiment d'appartenance.` },
      { number: '03', icon: '💧', title: 'Santé et hygiène communautaires', description: `Nous organisons des ateliers d'éducation à la santé et distribuons des kits d'hygiène pour améliorer le bien-être des jeunes et des familles.` },
      { number: '04', icon: '🌱', title: 'Formation aux moyens de subsistance', description: `La formation pratique en couture, développement de petites entreprises et agriculture aide les jeunes à devenir économiquement autonomes.` },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: `Notre futur hub numérique équipera les jeunes réfugiés en compétences de codage, développement web, freelance et entrepreneuriat numérique.` },
    ],
  },
  SW: {
    sectionEye: 'TUNACHOFANYA', title1: 'Programu', title2: 'Zetu', title3: 'Kuu',
    description: 'Kutoka ufikiaji wa elimu hadi ujuzi wa kidijitali, programu zetu zinakutana na vijana mahali walipo na kujenga msingi wanaohitaji kustawi.',
    programs: [
      { number: '01', icon: '📚', title: 'Elimu na Ufadhili', description: 'Tunawasiliana vijana na fursa za ufadhili wa kitaifa na kimataifa na kuwasaidia katika mchakato wa maombi.' },
      { number: '02', icon: '🤝', title: 'Ushauri wa Vijana', description: 'Wataalamu wenye uzoefu wanaoanishwa na vijana kujenga ujuzi wa maisha, utayari wa kazi, ujasiri, na hisia ya mali.' },
      { number: '03', icon: '💧', title: 'Afya na Usafi wa Jamii', description: 'Tunaendesha warsha za elimu ya afya na kusambaza vifaa vya usafi kuboresha ustawi wa vijana na familia.' },
      { number: '04', icon: '🌱', title: 'Mafunzo ya Maisha', description: 'Mafunzo ya vitendo ya ushonaji, ukuzaji wa biashara ndogo, na kilimo husaidia vijana kuwa na uhuru wa kiuchumi.' },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: 'Kituo chetu cha kidijitali kitawapatia vijana wakimbizi ujuzi wa kodeshi, ukuzaji wa wavuti, kazi ya huru, na ujasiriamali wa kidijitali.' },
    ],
  },
  ES: {
    sectionEye: 'LO QUE HACEMOS', title1: 'Nuestros', title2: 'Programas', title3: 'Clave',
    description: `Desde el acceso a la educación hasta las habilidades digitales, nuestros programas se encuentran con los jóvenes donde están.`,
    programs: [
      { number: '01', icon: '📚', title: `Educación y becas`, description: `Conectamos a los jóvenes con oportunidades de becas nacionales e internacionales y los guiamos a través del proceso de solicitud.` },
      { number: '02', icon: '🤝', title: `Mentoría juvenil`, description: `Profesionales experimentados se emparejan con jóvenes para desarrollar habilidades de vida, preparación profesional y confianza.` },
      { number: '03', icon: '💧', title: 'Salud e higiene comunitaria', description: `Realizamos talleres de educación en salud y distribuimos kits de higiene para mejorar el bienestar de los jóvenes y familias.` },
      { number: '04', icon: '🌱', title: `Formación para el sustento`, description: `La formación práctica en costura, desarrollo de pequeños negocios y agricultura ayuda a los jóvenes a ser económicamente autosuficientes.` },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: `Nuestro próximo hub digital equipará a jóvenes refugiados con habilidades de programación, desarrollo web, freelancing y emprendimiento digital.` },
    ],
  },
  AR: {
    sectionEye: 'ما نفعله', title1: 'برامجنا', title2: 'الرئيسية', title3: '',
    description: 'من الوصول إلى التعليم إلى المهارات الرقمية، تلتقي برامجنا بالشباب حيث هم وتبني الأساس الذي يحتاجونه للازدهار.',
    programs: [
      { number: '01', icon: '📚', title: 'التعليم والمنح الدراسية', description: 'نربط الشباب بفرص المنح الدراسية الوطنية والدولية ونرشدهم خلال عملية التقديم.' },
      { number: '02', icon: '🤝', title: 'إرشاد الشباب', description: 'يتم إقران المهنيين ذوي الخبرة مع الشباب لبناء مهارات الحياة والاستعداد المهني والثقة.' },
      { number: '03', icon: '💧', title: 'الصحة والنظافة المجتمعية', description: 'نقوم بورش عمل للتثقيف الصحي وتوزيع أدوات النظافة لتحسين رفاهية الشباب والعائلات.' },
      { number: '04', icon: '🌱', title: 'التدريب على سبل العيش', description: 'التدريب العملي في الخياطة وتطوير الأعمال الصغيرة والزراعة يساعد الشباب على الاعتماد على أنفسهم.' },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: 'سيزود مركزنا الرقمي القادم اللاجئين الشباب بمهارات البرمجة وتطوير الويب والعمل الحر وريادة الأعمال الرقمية.' },
    ],
  },
  PT: {
    sectionEye: 'O QUE FAZEMOS', title1: 'Nossos', title2: 'Principais', title3: 'Programas',
    description: `Do acesso à educação às habilidades digitais, nossos programas encontram os jovens onde estão.`,
    programs: [
      { number: '01', icon: '📚', title: `Educação e bolsas`, description: `Conectamos os jovens a oportunidades de bolsas nacionais e internacionais e os orientamos durante o processo de candidatura.` },
      { number: '02', icon: '🤝', title: 'Mentoria juvenil', description: `Profissionais experientes são emparelhados com jovens para desenvolver habilidades de vida, prontidão profissional e confiança.` },
      { number: '03', icon: '💧', title: `Saúde e higiene comunitária`, description: `Realizamos workshops de educação em saúde e distribuímos kits de higiene para melhorar o bem-estar de jovens e famílias.` },
      { number: '04', icon: '🌱', title: `Formação para o sustento`, description: `O treinamento prático em costura, desenvolvimento de pequenos negócios e agricultura ajuda os jovens a se tornarem economicamente autossuficientes.` },
      { number: '05', icon: '💻', title: 'Nobel Tech Cafe', description: `Nosso próximo hub digital equipará jovens refugiados com habilidades de programação, desenvolvimento web, freelancing e empreendedorismo digital.` },
    ],
  },
}

export const TEAM_TRANSLATIONS = {
  EN: {
    sectionEye: 'WHO WE ARE', title1: 'Meet Our', title2: 'Team',
    comingSoon: 'Full profiles coming soon.',
    team: [
      { initials: 'GF', bio: 'A visionary leader dedicated to creating opportunities for displaced youth in Rwanda.', name: 'Guard Family', role: 'FOUNDER & DIRECTOR' },
      { initials: 'PL', bio: 'Passionate about youth empowerment and community development across East Africa.', name: 'Programs Lead', role: 'HEAD OF PROGRAMS' },
      { initials: 'CM', bio: 'Drives our communications, partnerships, and digital outreach strategy.', name: 'Comms Lead', role: 'COMMUNICATIONS' },
      { initials: 'FA', bio: 'Manages financial operations and ensures transparent stewardship of resources.', name: 'Finance Lead', role: 'FINANCE & ADMIN' },
    ],
  },
  FR: {
    sectionEye: 'QUI NOUS SOMMES', title1: `Rencontrez notre`, title2: `Équipe`,
    comingSoon: `Profils complets bientôt disponibles.`,
    team: [
      { initials: 'GF', bio: `Un leader visionnaire dévoué à créer des opportunités pour les jeunes déplacés au Rwanda.`, name: 'Guard Family', role: 'FONDATEUR & DIRECTEUR' },
      { initials: 'PL', bio: `Passionné par l'autonomisation des jeunes et le développement communautaire en Afrique de l'Est.`, name: `Responsable Programmes`, role: 'CHEF DES PROGRAMMES' },
      { initials: 'CM', bio: `Dirige notre stratégie de communications, partenariats et rayonnement numérique.`, name: `Responsable Communication`, role: 'COMMUNICATIONS' },
      { initials: 'FA', bio: `Gère les opérations financières et assure une gestion transparente des ressources.`, name: `Responsable Finances`, role: 'FINANCES & ADMIN' },
    ],
  },
  SW: {
    sectionEye: 'SISI NI NANI', title1: 'Kutana na', title2: 'Timu Yetu',
    comingSoon: 'Wasifu kamili unakuja hivi karibuni.',
    team: [
      { initials: 'GF', bio: 'Kiongozi mwenye maono anayejitolea kuunda fursa kwa vijana waliohamishwa Rwanda.', name: 'Guard Family', role: 'MWANZILISHI & MKURUGENZI' },
      { initials: 'PL', bio: 'Mwenye shauku ya uwezeshaji wa vijana na maendeleo ya jamii Afrika Mashariki.', name: 'Kiongozi wa Programu', role: 'MKUU WA PROGRAMU' },
      { initials: 'CM', bio: 'Anaongoza mkakati wetu wa mawasiliano, ushirikiano, na ufikiaji wa kidijitali.', name: 'Kiongozi wa Mawasiliano', role: 'MAWASILIANO' },
      { initials: 'FA', bio: 'Anasimamia shughuli za fedha na kuhakikisha uwazi katika usimamizi wa rasilimali.', name: 'Kiongozi wa Fedha', role: 'FEDHA & UTAWALA' },
    ],
  },
  ES: {
    sectionEye: 'QUIÉNES SOMOS', title1: 'Conoce a nuestro', title2: 'Equipo',
    comingSoon: 'Perfiles completos próximamente.',
    team: [
      { initials: 'GF', bio: `Un líder visionario dedicado a crear oportunidades para jóvenes desplazados en Ruanda.`, name: 'Guard Family', role: 'FUNDADOR Y DIRECTOR' },
      { initials: 'PL', bio: `Apasionado por el empoderamiento juvenil y el desarrollo comunitario en África Oriental.`, name: `Líder de Programas`, role: 'JEFE DE PROGRAMAS' },
      { initials: 'CM', bio: `Lidera nuestra estrategia de comunicaciones, alianzas y alcance digital.`, name: `Líder de Comunicaciones`, role: 'COMUNICACIONES' },
      { initials: 'FA', bio: `Gestiona las operaciones financieras y garantiza la administración transparente de los recursos.`, name: `Líder de Finanzas`, role: 'FINANZAS Y ADMIN' },
    ],
  },
  AR: {
    sectionEye: 'من نحن', title1: 'تعرف على', title2: 'فريقنا',
    comingSoon: 'الملفات الشخصية الكاملة قريباً.',
    team: [
      { initials: 'GF', bio: 'قائد ذو رؤية مكرس لخلق الفرص للشباب المشرد في رواندا.', name: 'Guard Family', role: 'المؤسس والمدير' },
      { initials: 'PL', bio: 'شغوف بتمكين الشباب والتنمية المجتمعية في شرق أفريقيا.', name: 'قائد البرامج', role: 'رئيس البرامج' },
      { initials: 'CM', bio: 'يقود استراتيجية اتصالاتنا والشراكات والتواصل الرقمي.', name: 'قائد الاتصالات', role: 'الاتصالات' },
      { initials: 'FA', bio: 'يدير العمليات المالية ويضمن الإشراف الشفاف على الموارد.', name: 'قائد المالية', role: 'المالية والإدارة' },
    ],
  },
  PT: {
    sectionEye: 'QUEM SOMOS', title1: 'Conheça nossa', title2: 'Equipe',
    comingSoon: 'Perfis completos em breve.',
    team: [
      { initials: 'GF', bio: `Um líder visionário dedicado a criar oportunidades para jovens deslocados em Ruanda.`, name: 'Guard Family', role: 'FUNDADOR E DIRETOR' },
      { initials: 'PL', bio: `Apaixonado pelo empoderamento juvenil e desenvolvimento comunitário na África Oriental.`, name: `Líder de Programas`, role: 'CHEFE DE PROGRAMAS' },
      { initials: 'CM', bio: `Lidera nossa estratégia de comunicações, parcerias e alcance digital.`, name: `Líder de Comunicações`, role: 'COMUNICAÇÕES' },
      { initials: 'FA', bio: `Gerencia as operações financeiras e garante a administração transparente dos recursos.`, name: `Líder de Finanças`, role: 'FINANÇAS E ADMIN' },
    ],
  },
}

export const DONATE_TRANSLATIONS = {
  EN: {
    pendingMsg: 'Processing your donation... Please approve the payment prompt on your phone.',
    timeoutMsg: 'Payment timed out. Please try again or contact us.',
    successMsg: 'Thank you! Your donation was received successfully.',
    failedMsg: 'Payment failed. Please try again or contact us.',
    errorGeneral: 'Something went wrong. Please try again.',
    errorNetwork: 'Could not reach the server. Please check your connection.',
    sectionEye: 'MAKE A DIFFERENCE', title1: 'Make', title2: 'A Difference', title3: 'Today',
    description: 'Your donation directly supports youth in Rwanda — funding scholarships, mentorship, and digital skills programs for those who need it most.',
    impactStats: [
      { number: '800+', label: 'Youth supported' },
      { number: '6', label: 'Communities reached' },
      { number: '88%', label: 'School retention rate' },
      { number: '2023', label: 'Year launched' },
    ],
    chooseLevelTitle1: 'Choose Your', chooseLevelTitle2: 'Impact', chooseLevelTitle3: 'Level',
    mostImpactful: 'Most Impactful',
    tiers: [
      { amount: '10', label: 'SUPPORTER', impact: 'Covers one month of stationery and learning materials for a youth in our program.', featured: false },
      { amount: '25', label: 'CHAMPION', impact: 'Funds a mentorship session connecting a refugee youth with a professional mentor.', featured: false },
      { amount: '50', label: 'BUILDER', impact: 'Sponsors a full hygiene kit and community health workshop for a family.', featured: true },
      { amount: '100', label: 'GUARDIAN', impact: 'Contributes toward a scholarship application fee and guidance session for a deserving student.', featured: false },
    ],
    formTitle: 'Your Donation',
    amountLabel: 'AMOUNT (RWF)', amountPlaceholder: 'Enter amount',
    phoneLabel: 'PHONE NUMBER', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'Rwanda MTN MoMo number for payment confirmation',
    nameLabel: 'DONOR NAME', nameOptional: '(optional)', namePlaceholder: 'Your name',
    emailLabel: 'EMAIL ADDRESS', emailOptional: '(optional)', emailPlaceholder: 'you@example.com',
    initiatingBtn: 'Initiating...', donateBtn: 'Donate Now',
    paymentNote: 'Payments are processed securely via MTN MoMo. You will receive a prompt on your phone to confirm.',
    quote: `"A small gift from you is a life-changing opportunity for someone who has nothing but potential."`,
    quoteAttribution: '— Guard Family Foundation',
  },
  FR: {
    pendingMsg: `Traitement de votre don... Veuillez approuver la demande de paiement sur votre téléphone.`,
    timeoutMsg: `Le paiement a expiré. Veuillez réessayer ou nous contacter.`,
    successMsg: `Merci ! Votre don a été reçu avec succès.`,
    failedMsg: `Le paiement a échoué. Veuillez réessayer ou nous contacter.`,
    errorGeneral: `Quelque chose s'est mal passé. Veuillez réessayer.`,
    errorNetwork: `Impossible d'atteindre le serveur. Vérifiez votre connexion.`,
    sectionEye: 'FAIRE UNE DIFFÉRENCE', title1: 'Faire', title2: 'Une Différence', title3: `Aujourd'hui`,
    description: `Votre don soutient directement les jeunes au Rwanda — finançant des bourses, du mentorat et des programmes de compétences numériques.`,
    impactStats: [
      { number: '800+', label: 'Jeunes soutenus' },
      { number: '6', label: 'Communautés atteintes' },
      { number: '88%', label: `Taux de maintien à l'école` },
      { number: '2023', label: 'Lancement' },
    ],
    chooseLevelTitle1: 'Choisissez votre', chooseLevelTitle2: 'Niveau', chooseLevelTitle3: `d'Impact`,
    mostImpactful: 'Le plus impactant',
    tiers: [
      { amount: '10', label: 'SOUTIEN', impact: `Couvre un mois de fournitures scolaires pour un jeune dans notre programme.`, featured: false },
      { amount: '25', label: 'CHAMPION', impact: `Finance une session de mentorat connectant un jeune réfugié avec un mentor professionnel.`, featured: false },
      { amount: '50', label: 'BÂTISSEUR', impact: `Sponsorise un kit d'hygiène complet et un atelier de santé communautaire pour une famille.`, featured: true },
      { amount: '100', label: 'GARDIEN', impact: `Contribue aux frais de candidature à une bourse et une session de conseils pour un étudiant méritant.`, featured: false },
    ],
    formTitle: 'Votre Don',
    amountLabel: 'MONTANT (RWF)', amountPlaceholder: 'Entrez le montant',
    phoneLabel: `NUMÉRO DE TÉLÉPHONE`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Numéro Rwanda MTN MoMo pour la confirmation du paiement`,
    nameLabel: 'NOM DU DONATEUR', nameOptional: '(facultatif)', namePlaceholder: 'Votre nom',
    emailLabel: `ADRESSE E-MAIL`, emailOptional: '(facultatif)', emailPlaceholder: 'vous@exemple.com',
    initiatingBtn: `Initiation...`, donateBtn: 'Faire un don',
    paymentNote: `Les paiements sont traités de manière sécurisée via MTN MoMo. Vous recevrez une demande sur votre téléphone.`,
    quote: `"Un petit don de votre part est une opportunité qui change la vie de quelqu'un qui n'a rien d'autre que du potentiel."`,
    quoteAttribution: '— Guard Family Foundation',
  },
  SW: {
    pendingMsg: 'Inashughulikia mchango wako... Tafadhali thibitisha malipo kwenye simu yako.',
    timeoutMsg: 'Muda wa malipo umeisha. Tafadhali jaribu tena au wasiliana nasi.',
    successMsg: 'Asante! Mchango wako umepokelewa kwa mafanikio.',
    failedMsg: 'Malipo yameshindwa. Tafadhali jaribu tena au wasiliana nasi.',
    errorGeneral: 'Kitu kimeenda vibaya. Tafadhali jaribu tena.',
    errorNetwork: 'Haikuweza kufikia seva. Tafadhali angalia muunganisho wako.',
    sectionEye: 'FANYA TOFAUTI', title1: 'Fanya', title2: 'Tofauti', title3: 'Leo',
    description: 'Mchango wako unasaidia moja kwa moja vijana Rwanda — ukifadhili masomo, ushauri, na programu za ujuzi wa kidijitali kwa wanaohitaji zaidi.',
    impactStats: [
      { number: '800+', label: 'Vijana waliosaidiwa' },
      { number: '6', label: 'Jamii zilizofikiwa' },
      { number: '88%', label: 'Kiwango cha kubaki shuleni' },
      { number: '2023', label: 'Mwaka wa uzinduzi' },
    ],
    chooseLevelTitle1: 'Chagua', chooseLevelTitle2: 'Kiwango', chooseLevelTitle3: 'Chako',
    mostImpactful: 'Chenye Athari Zaidi',
    tiers: [
      { amount: '10', label: 'MSAIDIZI', impact: 'Inafunika mwezi mmoja wa vifaa vya kujifunzia kwa kijana katika programu yetu.', featured: false },
      { amount: '25', label: 'SHUJAA', impact: 'Inafadhili kikao cha ushauri kinachounganisha kijana mkimbizi na mshauri mtaalamu.', featured: false },
      { amount: '50', label: 'MJENZI', impact: 'Inasaidia kifaa kamili cha usafi na warsha ya afya ya jamii kwa familia.', featured: true },
      { amount: '100', label: 'MLINDA', impact: 'Inachangia ada ya maombi ya ufadhili na kikao cha mwongozo kwa mwanafunzi mstahili.', featured: false },
    ],
    formTitle: 'Mchango Wako',
    amountLabel: 'KIASI (RWF)', amountPlaceholder: 'Ingiza kiasi',
    phoneLabel: 'NAMBARI YA SIMU', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'Nambari ya Rwanda MTN MoMo kwa uthibitisho wa malipo',
    nameLabel: 'JINA LA MCHANGIAJI', nameOptional: '(hiari)', namePlaceholder: 'Jina lako',
    emailLabel: 'ANWANI YA BARUA PEPE', emailOptional: '(hiari)', emailPlaceholder: 'wewe@mfano.com',
    initiatingBtn: 'Inaanzisha...', donateBtn: 'Changia Sasa',
    paymentNote: 'Malipo yanashughulikiwa kwa usalama kupitia MTN MoMo. Utapata ombi kwenye simu yako kuthibitisha.',
    quote: '"Zawadi ndogo kutoka kwako ni fursa inayobadilisha maisha ya mtu ambaye hana kitu kingine ila uwezo."',
    quoteAttribution: '— Guard Family Foundation',
  },
  ES: {
    pendingMsg: 'Procesando tu donación... Por favor aprueba el pago en tu teléfono.',
    timeoutMsg: 'El pago expiró. Por favor intenta de nuevo o contáctanos.',
    successMsg: 'Gracias! Tu donación fue recibida exitosamente.',
    failedMsg: 'El pago falló. Por favor intenta de nuevo o contáctanos.',
    errorGeneral: 'Algo salió mal. Por favor intenta de nuevo.',
    errorNetwork: 'No se pudo llegar al servidor. Por favor verifica tu conexión.',
    sectionEye: 'MARCA LA DIFERENCIA', title1: 'Marca', title2: 'La Diferencia', title3: 'Hoy',
    description: `Tu donación apoya directamente a los jóvenes en Ruanda — financiando becas, mentoría y programas de habilidades digitales para quienes más lo necesitan.`,
    impactStats: [
      { number: '800+', label: 'Jóvenes apoyados' },
      { number: '6', label: 'Comunidades alcanzadas' },
      { number: '88%', label: 'Tasa de retención escolar' },
      { number: '2023', label: 'Año de lanzamiento' },
    ],
    chooseLevelTitle1: 'Elige tu', chooseLevelTitle2: 'Nivel de', chooseLevelTitle3: 'Impacto',
    mostImpactful: 'Más impactante',
    tiers: [
      { amount: '10', label: 'COLABORADOR', impact: `Cubre un mes de material escolar para un joven en nuestro programa.`, featured: false },
      { amount: '25', label: 'CAMPEÓN', impact: `Financia una sesión de mentoría que conecta a un joven refugiado con un mentor profesional.`, featured: false },
      { amount: '50', label: 'CONSTRUCTOR', impact: `Patrocina un kit de higiene completo y un taller de salud comunitaria para una familia.`, featured: true },
      { amount: '100', label: 'GUARDIÁN', impact: `Contribuye a los gastos de solicitud de beca y una sesión de orientación para un estudiante merecedor.`, featured: false },
    ],
    formTitle: 'Tu Donación',
    amountLabel: 'MONTO (RWF)', amountPlaceholder: 'Ingresa el monto',
    phoneLabel: `NÚMERO DE TELÉFONO`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Número Rwanda MTN MoMo para confirmación de pago`,
    nameLabel: 'NOMBRE DEL DONANTE', nameOptional: '(opcional)', namePlaceholder: 'Tu nombre',
    emailLabel: 'CORREO ELECTRÓNICO', emailOptional: '(opcional)', emailPlaceholder: 'tu@ejemplo.com',
    initiatingBtn: 'Iniciando...', donateBtn: 'Donar Ahora',
    paymentNote: `Los pagos se procesan de forma segura a través de MTN MoMo. Recibirás una solicitud en tu teléfono para confirmar.`,
    quote: `"Un pequeño regalo tuyo es una oportunidad que cambia la vida de alguien que no tiene nada más que potencial."`,
    quoteAttribution: '— Guard Family Foundation',
  },
  AR: {
    pendingMsg: 'جاري معالجة تبرعك... يرجى الموافقة على طلب الدفع في هاتفك.',
    timeoutMsg: 'انتهت مهلة الدفع. يرجى المحاولة مرة أخرى أو الاتصال بنا.',
    successMsg: 'شكراً! تم استلام تبرعك بنجاح.',
    failedMsg: 'فشل الدفع. يرجى المحاولة مرة أخرى أو الاتصال بنا.',
    errorGeneral: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    errorNetwork: 'تعذر الوصول إلى الخادم. يرجى التحقق من اتصالك.',
    sectionEye: 'اصنع فرقاً', title1: 'اصنع', title2: 'فرقاً', title3: 'اليوم',
    description: 'تبرعك يدعم مباشرة الشباب في رواندا — تمويل المنح الدراسية والإرشاد وبرامج المهارات الرقمية لمن يحتاجونها أكثر.',
    impactStats: [
      { number: '+800', label: 'شاب مدعوم' },
      { number: '6', label: 'مجتمعات وصلنا إليها' },
      { number: '88%', label: 'معدل الاحتفاظ بالمدرسة' },
      { number: '2023', label: 'سنة الإطلاق' },
    ],
    chooseLevelTitle1: 'اختر', chooseLevelTitle2: 'مستوى', chooseLevelTitle3: 'تأثيرك',
    mostImpactful: 'الأكثر تأثيراً',
    tiers: [
      { amount: '10', label: 'داعم', impact: 'يغطي شهراً من القرطاسية والمواد التعليمية لشاب في برنامجنا.', featured: false },
      { amount: '25', label: 'بطل', impact: 'يمول جلسة إرشاد تربط شاباً لاجئاً بمرشد مهني.', featured: false },
      { amount: '50', label: 'بانٍ', impact: 'يرعى مجموعة نظافة كاملة وورشة صحة مجتمعية لعائلة.', featured: true },
      { amount: '100', label: 'حارس', impact: 'يساهم في رسوم طلب المنحة الدراسية وجلسة إرشاد لطالب مستحق.', featured: false },
    ],
    formTitle: 'تبرعك',
    amountLabel: 'المبلغ (RWF)', amountPlaceholder: 'أدخل المبلغ',
    phoneLabel: 'رقم الهاتف', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'رقم Rwanda MTN MoMo لتأكيد الدفع',
    nameLabel: 'اسم المتبرع', nameOptional: '(اختياري)', namePlaceholder: 'اسمك',
    emailLabel: 'عنوان البريد الإلكتروني', emailOptional: '(اختياري)', emailPlaceholder: 'you@example.com',
    initiatingBtn: 'جاري البدء...', donateBtn: 'تبرع الآن',
    paymentNote: 'تتم معالجة المدفوعات بشكل آمن عبر MTN MoMo. ستتلقى طلباً على هاتفك للتأكيد.',
    quote: '"هديتك الصغيرة هي فرصة تغير حياة شخص ليس لديه شيء سوى الإمكانات."',
    quoteAttribution: '— مؤسسة عائلة الحارس',
  },
  PT: {
    pendingMsg: `Processando sua doação... Por favor aprove o prompt de pagamento no seu telefone.`,
    timeoutMsg: 'O pagamento expirou. Por favor tente novamente ou entre em contato conosco.',
    successMsg: 'Obrigado! Sua doação foi recebida com sucesso.',
    failedMsg: 'O pagamento falhou. Por favor tente novamente ou entre em contato conosco.',
    errorGeneral: 'Algo deu errado. Por favor tente novamente.',
    errorNetwork: `Não foi possível alcançar o servidor. Por favor verifique sua conexão.`,
    sectionEye: 'FAÇA A DIFERENÇA', title1: 'Faça', title2: 'A Diferença', title3: 'Hoje',
    description: `Sua doação apoia diretamente os jovens em Ruanda — financiando bolsas, mentoria e programas de habilidades digitais para quem mais precisa.`,
    impactStats: [
      { number: '800+', label: 'Jovens apoiados' },
      { number: '6', label: 'Comunidades alcançadas' },
      { number: '88%', label: 'Taxa de retenção escolar' },
      { number: '2023', label: 'Ano de lançamento' },
    ],
    chooseLevelTitle1: 'Escolha seu', chooseLevelTitle2: 'Nível de', chooseLevelTitle3: 'Impacto',
    mostImpactful: 'Mais impactante',
    tiers: [
      { amount: '10', label: 'APOIADOR', impact: `Cobre um mês de material escolar para um jovem em nosso programa.`, featured: false },
      { amount: '25', label: 'CAMPEÃO', impact: `Financia uma sessão de mentoria conectando um jovem refugiado com um mentor profissional.`, featured: false },
      { amount: '50', label: 'CONSTRUTOR', impact: `Patrocina um kit de higiene completo e um workshop de saúde comunitária para uma família.`, featured: true },
      { amount: '100', label: 'GUARDIÃO', impact: `Contribui para a taxa de candidatura a bolsas e uma sessão de orientação para um estudante merecedor.`, featured: false },
    ],
    formTitle: 'Sua Doação',
    amountLabel: 'VALOR (RWF)', amountPlaceholder: 'Digite o valor',
    phoneLabel: `NÚMERO DE TELEFONE`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Número Rwanda MTN MoMo para confirmação do pagamento`,
    nameLabel: 'NOME DO DOADOR', nameOptional: '(opcional)', namePlaceholder: 'Seu nome',
    emailLabel: 'ENDEREÇO DE E-MAIL', emailOptional: '(opcional)', emailPlaceholder: 'voce@exemplo.com',
    initiatingBtn: 'Iniciando...', donateBtn: 'Doar Agora',
    paymentNote: `Os pagamentos são processados com segurança via MTN MoMo. Você receberá uma solicitação no seu telefone para confirmar.`,
    quote: `"Um pequeno presente seu é uma oportunidade que muda a vida de alguém que não tem nada além de potencial."`,
    quoteAttribution: '— Guard Family Foundation',
  },
}

export const GALLERY_TRANSLATIONS = {
  EN: {
    allCategory: 'All', eventsCategory: 'Events', familyCategory: 'Family',
    projectsCategory: 'Projects', communityCategory: 'Community',
    sectionEye: 'VISUAL STORIES',
    title: 'Visual impact',
    description: 'Moments from our programs, events, and community activities across Rwanda.',
    filterLabel: 'Filter by category', searchLabel: 'Search gallery',
    searchPlaceholder: 'Search photos...',
    photosCount: 'photos', photosCountFiltered: 'of',
    galleryAriaLabel: 'Photo gallery',
    openLightbox: 'Open image',
    noImages: 'No images match your filters.',
    resetFilters: 'Reset filters',
    dialogAriaLabel: 'Image viewer',
    closeLabel: 'Close image viewer',
    prevLabel: 'Previous image',
    nextLabel: 'Next image',
  },
  FR: {
    allCategory: 'Tout', eventsCategory: `Événements`, familyCategory: 'Famille',
    projectsCategory: 'Projets', communityCategory: `Communauté`,
    sectionEye: 'HISTOIRES VISUELLES',
    title: 'Impact visuel',
    description: `Moments de nos programmes, événements et activités communautaires à travers le Rwanda.`,
    filterLabel: `Filtrer par catégorie`, searchLabel: `Rechercher dans la galerie`,
    searchPlaceholder: 'Rechercher des photos...',
    photosCount: 'photos', photosCountFiltered: 'sur',
    galleryAriaLabel: 'Galerie de photos',
    openLightbox: `Ouvrir l'image`,
    noImages: `Aucune image ne correspond à vos filtres.`,
    resetFilters: 'Réinitialiser les filtres',
    dialogAriaLabel: `Visionneuse d'images`,
    closeLabel: `Fermer la visionneuse d'images`,
    prevLabel: `Image précédente`,
    nextLabel: `Image suivante`,
  },
  SW: {
    allCategory: 'Zote', eventsCategory: 'Matukio', familyCategory: 'Familia',
    projectsCategory: 'Miradi', communityCategory: 'Jamii',
    sectionEye: 'HADITHI ZA PICHA',
    title: 'Athari ya kuona',
    description: 'Nyakati kutoka kwa programu zetu, matukio, na shughuli za jamii kote Rwanda.',
    filterLabel: 'Chuja kwa aina', searchLabel: 'Tafuta matunzio',
    searchPlaceholder: 'Tafuta picha...',
    photosCount: 'picha', photosCountFiltered: 'kati ya',
    galleryAriaLabel: 'Matunzio ya picha',
    openLightbox: 'Fungua picha',
    noImages: 'Hakuna picha zinazolingana na vichujio vyako.',
    resetFilters: 'Weka upya vichujio',
    dialogAriaLabel: 'Kitazamaji cha picha',
    closeLabel: 'Funga kitazamaji cha picha',
    prevLabel: 'Picha iliyopita',
    nextLabel: 'Picha inayofuata',
  },
  ES: {
    allCategory: 'Todos', eventsCategory: 'Eventos', familyCategory: 'Familia',
    projectsCategory: 'Proyectos', communityCategory: 'Comunidad',
    sectionEye: 'HISTORIAS VISUALES',
    title: 'Impacto visual',
    description: 'Momentos de nuestros programas, eventos y actividades comunitarias en Ruanda.',
    filterLabel: 'Filtrar por categoría', searchLabel: 'Buscar en la galería',
    searchPlaceholder: 'Buscar fotos...',
    photosCount: 'fotos', photosCountFiltered: 'de',
    galleryAriaLabel: 'Galería de fotos',
    openLightbox: 'Abrir imagen',
    noImages: 'Ninguna imagen coincide con tus filtros.',
    resetFilters: 'Restablecer filtros',
    dialogAriaLabel: 'Visor de imágenes',
    closeLabel: 'Cerrar visor de imágenes',
    prevLabel: 'Imagen anterior',
    nextLabel: 'Imagen siguiente',
  },
  AR: {
    allCategory: 'الكل', eventsCategory: 'الفعاليات', familyCategory: 'العائلة',
    projectsCategory: 'المشاريع', communityCategory: 'المجتمع',
    sectionEye: 'قصص بصرية',
    title: 'تأثير بصري',
    description: 'لحظات من برامجنا وفعالياتنا وأنشطتنا المجتمعية في جميع أنحاء رواندا.',
    filterLabel: 'تصفية حسب الفئة', searchLabel: 'البحث في المعرض',
    searchPlaceholder: 'ابحث عن الصور...',
    photosCount: 'صور', photosCountFiltered: 'من',
    galleryAriaLabel: 'معرض الصور',
    openLightbox: 'فتح الصورة',
    noImages: 'لا توجد صور تطابق الفلاتر.',
    resetFilters: 'إعادة تعيين الفلاتر',
    dialogAriaLabel: 'عارض الصور',
    closeLabel: 'إغلاق عارض الصور',
    prevLabel: 'الصورة السابقة',
    nextLabel: 'الصورة التالية',
  },
  PT: {
    allCategory: 'Todos', eventsCategory: 'Eventos', familyCategory: 'Família',
    projectsCategory: 'Projetos', communityCategory: 'Comunidade',
    sectionEye: 'HISTÓRIAS VISUAIS',
    title: 'Impacto visual',
    description: 'Momentos dos nossos programas, eventos e atividades comunitárias em Ruanda.',
    filterLabel: 'Filtrar por categoria', searchLabel: 'Pesquisar na galeria',
    searchPlaceholder: 'Pesquisar fotos...',
    photosCount: 'fotos', photosCountFiltered: 'de',
    galleryAriaLabel: 'Galeria de fotos',
    openLightbox: 'Abrir imagem',
    noImages: 'Nenhuma imagem corresponde aos seus filtros.',
    resetFilters: 'Redefinir filtros',
    dialogAriaLabel: 'Visualizador de imagens',
    closeLabel: 'Fechar visualizador de imagens',
    prevLabel: 'Imagem anterior',
    nextLabel: 'Próxima imagem',
  },
}

export const NEWSLETTER_TRANSLATIONS = {
  EN: {
    errorGeneral: 'Something went wrong. Please try again.',
    errorNetwork: 'Could not reach the server. Please check your connection.',
    sectionEye: 'STAY CONNECTED', title1: 'Stay', title2: 'Updated',
    description1: 'Subscribe to our newsletter and be the first to hear about new programs, impact stories, and scholarship opportunities.',
    description2: 'We send updates monthly. No spam — ever.',
    formHeading: 'Subscribe',
    successNew: 'Welcome! You have been subscribed successfully.',
    successExisting: 'You are already subscribed. Thank you for your continued support!',
    nameLabel: 'NAME', namePlaceholder: 'Your name',
    emailLabel: 'EMAIL ADDRESS', emailPlaceholder: 'you@example.com',
    subscribeBtn: 'Subscribe', subscribingBtn: 'Subscribing...',
    privacyNote: 'We respect your privacy. Unsubscribe anytime.',
    pastIssuesSectionEye: 'PAST ISSUES',
    pastIssuesTitle1: 'Past', pastIssuesTitle2: 'Issues',
    pastIssues: [
      { vol: 'VOL. 01', date: 'Jan 2024', title: 'A New Year, A New Chapter', summary: 'Our first newsletter of 2024 — reflecting on 2023 milestones, introducing new programs, and sharing stories of youth who changed their paths.' },
      { vol: 'VOL. 02', date: 'Mar 2024', title: 'Nobel Tech Cafe: The Vision', summary: 'An inside look at our upcoming digital hub — what we are building, who it will serve, and how you can support the launch.' },
      { vol: 'VOL. 03', date: 'Jun 2024', title: 'Scholarship Season Success', summary: 'Celebrating the youth who secured scholarships this cycle, and sharing tips for the next round of applications.' },
    ],
    archiveSoon: 'Full archive coming soon',
  },
  FR: {
    errorGeneral: `Quelque chose s'est mal passé. Veuillez réessayer.`,
    errorNetwork: `Impossible d'atteindre le serveur. Vérifiez votre connexion.`,
    sectionEye: 'RESTEZ CONNECTÉ', title1: `Restez`, title2: `Informé`,
    description1: `Abonnez-vous à notre newsletter et soyez le premier à entendre parler de nouveaux programmes, histoires d'impact et opportunités de bourses.`,
    description2: `Nous envoyons des mises à jour mensuellement. Pas de spam — jamais.`,
    formHeading: `S'abonner`,
    successNew: `Bienvenue ! Vous vous êtes abonné avec succès.`,
    successExisting: `Vous êtes déjà abonné. Merci pour votre soutien continu !`,
    nameLabel: 'NOM', namePlaceholder: 'Votre nom',
    emailLabel: `ADRESSE E-MAIL`, emailPlaceholder: 'vous@exemple.com',
    subscribeBtn: `S'abonner`, subscribingBtn: `Abonnement en cours...`,
    privacyNote: `Nous respectons votre vie privée. Désabonnez-vous à tout moment.`,
    pastIssuesSectionEye: 'NUMÉROS PASSÉS',
    pastIssuesTitle1: `Numéros`, pastIssuesTitle2: `Passés`,
    pastIssues: [
      { vol: 'VOL. 01', date: 'Jan 2024', title: `Une nouvelle année, un nouveau chapitre`, summary: `Notre premier bulletin de 2024 — réflexions sur les jalons de 2023, nouveaux programmes et histoires de jeunes.` },
      { vol: 'VOL. 02', date: 'Mar 2024', title: `Nobel Tech Cafe : La Vision`, summary: `Un aperçu de notre prochain hub numérique — ce que nous construisons, qui il servira et comment vous pouvez soutenir le lancement.` },
      { vol: 'VOL. 03', date: 'Jun 2024', title: `Succès de la saison des bourses`, summary: `Célébration des jeunes qui ont obtenu des bourses ce cycle et partage de conseils pour le prochain cycle.` },
    ],
    archiveSoon: `Archive complète bientôt disponible`,
  },
  SW: {
    errorGeneral: 'Kitu kimeenda vibaya. Tafadhali jaribu tena.',
    errorNetwork: 'Haikuweza kufikia seva. Tafadhali angalia muunganisho wako.',
    sectionEye: 'KAA ULIOUNGANA', title1: 'Kaa', title2: 'Ukijua',
    description1: 'Jiandikishe kwa jarida letu na uwe wa kwanza kusikia kuhusu programu mpya, hadithi za matokeo, na fursa za ufadhili.',
    description2: 'Tunatuma masasisho kila mwezi. Hakuna barua taka — kamwe.',
    formHeading: 'Jiandikishe',
    successNew: 'Karibu! Umejiandikisha kwa mafanikio.',
    successExisting: 'Tayari umejiandikisha. Asante kwa msaada wako unaoendelea!',
    nameLabel: 'JINA', namePlaceholder: 'Jina lako',
    emailLabel: 'ANWANI YA BARUA PEPE', emailPlaceholder: 'wewe@mfano.com',
    subscribeBtn: 'Jiandikishe', subscribingBtn: 'Inajisajili...',
    privacyNote: 'Tunaheshimu faragha yako. Jiondoe wakati wowote.',
    pastIssuesSectionEye: 'MATOKEZO YA ZAMANI',
    pastIssuesTitle1: 'Matokezo', pastIssuesTitle2: 'Yaliyopita',
    pastIssues: [
      { vol: 'JUZ. 01', date: 'Jan 2024', title: 'Mwaka Mpya, Sura Mpya', summary: 'Jarida letu la kwanza la 2024 — kuakisi mafanikio ya 2023, kuanzisha programu mpya, na kushiriki hadithi za vijana.' },
      { vol: 'JUZ. 02', date: 'Mar 2024', title: 'Nobel Tech Cafe: Maono', summary: 'Mtazamo wa ndani wa kituo chetu cha kidijitali kinachokuja — tunachokujenga, kitakachohudumia nani, na jinsi unavyoweza kusaidia uzinduzi.' },
      { vol: 'JUZ. 03', date: 'Jun 2024', title: 'Mafanikio ya Msimu wa Ufadhili', summary: 'Kusherehekea vijana waliopata ufadhili katika mzunguko huu, na kushiriki vidokezo vya mzunguko ujao.' },
    ],
    archiveSoon: 'Hifadhi kamili inakuja hivi karibuni',
  },
  ES: {
    errorGeneral: 'Algo salió mal. Por favor intenta de nuevo.',
    errorNetwork: 'No se pudo llegar al servidor. Por favor verifica tu conexión.',
    sectionEye: 'MANTENTE CONECTADO', title1: 'Mantente', title2: 'Actualizado',
    description1: `Suscríbete a nuestro boletín y sé el primero en conocer nuevos programas, historias de impacto y oportunidades de becas.`,
    description2: 'Enviamos actualizaciones mensualmente. Sin spam — nunca.',
    formHeading: 'Suscribirse',
    successNew: `¡Bienvenido! Te has suscrito exitosamente.`,
    successExisting: `¡Ya estás suscrito. Gracias por tu apoyo continuo!`,
    nameLabel: 'NOMBRE', namePlaceholder: 'Tu nombre',
    emailLabel: 'CORREO ELECTRÓNICO', emailPlaceholder: 'tu@ejemplo.com',
    subscribeBtn: 'Suscribirse', subscribingBtn: 'Suscribiendo...',
    privacyNote: 'Respetamos tu privacidad. Cancela la suscripción en cualquier momento.',
    pastIssuesSectionEye: 'NÚMEROS ANTERIORES',
    pastIssuesTitle1: 'Números', pastIssuesTitle2: 'Anteriores',
    pastIssues: [
      { vol: 'VOL. 01', date: 'Jan 2024', title: 'Un Nuevo Año, Un Nuevo Capítulo', summary: `Nuestro primer boletín de 2024 — reflexionando sobre los hitos de 2023, presentando nuevos programas y compartiendo historias de jóvenes.` },
      { vol: 'VOL. 02', date: 'Mar 2024', title: 'Nobel Tech Cafe: La Visión', summary: `Una mirada interna a nuestro próximo hub digital — qué estamos construyendo, a quién servirá y cómo puedes apoyar el lanzamiento.` },
      { vol: 'VOL. 03', date: 'Jun 2024', title: `Éxito de la Temporada de Becas`, summary: `Celebrando a los jóvenes que obtuvieron becas en este ciclo y compartiendo consejos para la próxima ronda.` },
    ],
    archiveSoon: 'Archivo completo próximamente',
  },
  AR: {
    errorGeneral: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    errorNetwork: 'تعذر الوصول إلى الخادم. يرجى التحقق من اتصالك.',
    sectionEye: 'ابق على تواصل', title1: 'ابق', title2: 'مطلعاً',
    description1: 'اشترك في نشرتنا الإخبارية وكن أول من يسمع عن البرامج الجديدة وقصص التأثير وفرص المنح الدراسية.',
    description2: 'نرسل تحديثات شهرياً. لا رسائل مزعجة — أبداً.',
    formHeading: 'اشترك',
    successNew: 'مرحباً! تم اشتراكك بنجاح.',
    successExisting: 'أنت مشترك بالفعل. شكراً على دعمك المستمر!',
    nameLabel: 'الاسم', namePlaceholder: 'اسمك',
    emailLabel: 'عنوان البريد الإلكتروني', emailPlaceholder: 'you@example.com',
    subscribeBtn: 'اشترك', subscribingBtn: 'جاري الاشتراك...',
    privacyNote: 'نحترم خصوصيتك. يمكنك إلغاء الاشتراك في أي وقت.',
    pastIssuesSectionEye: 'الأعداد السابقة',
    pastIssuesTitle1: 'الأعداد', pastIssuesTitle2: 'السابقة',
    pastIssues: [
      { vol: 'عدد 01', date: 'يناير 2024', title: 'عام جديد، فصل جديد', summary: 'نشرتنا الإخبارية الأولى لعام 2024 — مراجعة معالم 2023، تقديم برامج جديدة، ومشاركة قصص الشباب.' },
      { vol: 'عدد 02', date: 'مارس 2024', title: 'Nobel Tech Cafe: الرؤية', summary: 'نظرة داخلية على مركزنا الرقمي القادم — ما نبنيه، من سيخدمه، وكيف يمكنك دعم الإطلاق.' },
      { vol: 'عدد 03', date: 'يونيو 2024', title: 'نجاح موسم المنح الدراسية', summary: 'الاحتفال بالشباب الذين حصلوا على منح في هذه الدورة، ومشاركة نصائح للجولة القادمة.' },
    ],
    archiveSoon: 'الأرشيف الكامل قريباً',
  },
  PT: {
    errorGeneral: 'Algo deu errado. Por favor tente novamente.',
    errorNetwork: `Não foi possível alcançar o servidor. Por favor verifique sua conexão.`,
    sectionEye: 'FIQUE CONECTADO', title1: 'Fique', title2: 'Atualizado',
    description1: `Assine nossa newsletter e seja o primeiro a saber sobre novos programas, histórias de impacto e oportunidades de bolsas.`,
    description2: 'Enviamos atualizações mensalmente. Sem spam — nunca.',
    formHeading: 'Assinar',
    successNew: 'Bem-vindo! Você foi inscrito com sucesso.',
    successExisting: 'Você já está inscrito. Obrigado pelo seu apoio contínuo!',
    nameLabel: 'NOME', namePlaceholder: 'Seu nome',
    emailLabel: 'ENDEREÇO DE E-MAIL', emailPlaceholder: 'voce@exemplo.com',
    subscribeBtn: 'Assinar', subscribingBtn: 'Assinando...',
    privacyNote: 'Respeitamos sua privacidade. Cancele a assinatura a qualquer momento.',
    pastIssuesSectionEye: 'EDIÇÕES ANTERIORES',
    pastIssuesTitle1: 'Edições', pastIssuesTitle2: 'Anteriores',
    pastIssues: [
      { vol: 'VOL. 01', date: 'Jan 2024', title: 'Um Novo Ano, Um Novo Capítulo', summary: `Nossa primeira newsletter de 2024 — refletindo sobre os marcos de 2023, apresentando novos programas e compartilhando histórias de jovens.` },
      { vol: 'VOL. 02', date: 'Mar 2024', title: 'Nobel Tech Cafe: A Visão', summary: `Uma visão interna do nosso próximo hub digital — o que estamos construindo, quem vai servir e como você pode apoiar o lançamento.` },
      { vol: 'VOL. 03', date: 'Jun 2024', title: 'Sucesso da Temporada de Bolsas', summary: `Celebrando os jovens que obtiveram bolsas neste ciclo e compartilhando dicas para a próxima rodada.` },
    ],
    archiveSoon: 'Arquivo completo em breve',
  },
}

export const SCHOLARSHIPS_TRANSLATIONS = {
  EN: {
    sectionEye: 'OPPORTUNITIES', title1: 'Opportunities for', title2: 'Growth',
    description: 'We curate scholarship, internship, job, and program opportunities for youth in Rwanda — especially refugees and displaced youth.',
    filters: ['All', 'Scholarship', 'Internship', 'Job', 'Program'],
    opportunities: [
      { type: 'Scholarship', deadline: 'Varies', title: 'Mastercard Foundation Scholars Program', organization: 'Mastercard Foundation', description: 'Full scholarships for academically talented yet economically disadvantaged young Africans to study at leading African and international universities.', eligibility: 'African youth, strong academic record, demonstrated leadership' },
      { type: 'Internship', deadline: 'Rolling', title: 'UNHCR Rwanda Youth Internship', organization: 'UNHCR Rwanda', description: 'Internship opportunities within UNHCR operations in Rwanda, covering protection, legal, communications, and field operations.', eligibility: 'University students or recent graduates, residing in Rwanda' },
      { type: 'Scholarship', deadline: 'Annual — check website', title: 'DAFI Tertiary Education Scholarship', organization: 'UNHCR / German Government', description: 'Scholarships enabling refugees to access tertiary education in their country of asylum. Covers tuition, living allowance, and study materials.', eligibility: 'Registered refugees in Rwanda with strong secondary grades' },
      { type: 'Job', deadline: '2026-05-15', title: 'NGO Sector Youth Jobs — Kigali', organization: 'Various NGOs', description: 'A curated list of entry-level roles at NGOs operating in Rwanda, refreshed monthly. Focus on youth empowerment, health, and education sectors.', eligibility: 'Open to Rwandan nationals and registered refugees where permitted' },
      { type: 'Program', deadline: 'Rolling', title: 'ALX Africa — Digital Skills Program', organization: 'ALX Africa', description: 'Intensive training programs in software engineering, data science, and business leadership — fully funded for qualifying African youth.', eligibility: 'African youth 18–35, internet access, commitment to full program' },
    ],
    deadlineLabel: 'Deadline:',
    eligibilityLabel: 'Eligibility:',
    getSupportBtn: 'Get Support',
    ctaTitle1: 'Ready to', ctaTitle2: 'Apply',
    ctaDesc: 'Our team can help you identify the right opportunity, prepare a strong application, and navigate the process. Reach out today.',
    ctaBtn: 'Get In Touch',
  },
  FR: {
    sectionEye: `OPPORTUNITÉS`, title1: `Opportunités de`, title2: `Croissance`,
    description: `Nous compilons des opportunités de bourses, stages, emplois et programmes pour les jeunes au Rwanda — en particulier les réfugiés et déplacés.`,
    filters: ['Tous', 'Bourse', 'Stage', 'Emploi', 'Programme'],
    opportunities: [
      { type: 'Bourse', deadline: 'Variable', title: 'Programme de Boursiers Mastercard Foundation', organization: 'Mastercard Foundation', description: `Bourses complètes pour des jeunes Africains talentueux mais économiquement défavorisés pour étudier dans des universités africaines et internationales de premier plan.`, eligibility: `Jeunes africains, excellent dossier académique, leadership démontré` },
      { type: 'Stage', deadline: 'En continu', title: 'Stage UNHCR Rwanda Jeunes', organization: 'UNHCR Rwanda', description: `Opportunités de stage au sein des opérations du HCR au Rwanda, couvrant la protection, le juridique, les communications et les opérations de terrain.`, eligibility: `Étudiants universitaires ou jeunes diplômés résidant au Rwanda` },
      { type: 'Bourse', deadline: `Annuel — voir site web`, title: `Bourse DAFI pour l'enseignement supérieur`, organization: 'UNHCR / Gouvernement allemand', description: `Bourses permettant aux réfugiés d'accéder à l'enseignement supérieur dans leur pays d'asile.`, eligibility: `Réfugiés enregistrés au Rwanda avec de bons résultats scolaires` },
      { type: 'Emploi', deadline: '2026-05-15', title: `Emplois jeunes secteur ONG — Kigali`, organization: `Diverses ONG`, description: `Une liste sélectionnée de postes d'entrée dans des ONG opérant au Rwanda, actualisée mensuellement.`, eligibility: `Ouvert aux ressortissants rwandais et aux réfugiés enregistrés` },
      { type: 'Programme', deadline: 'En continu', title: `ALX Africa — Programme de compétences numériques`, organization: 'ALX Africa', description: `Programmes de formation intensive en génie logiciel, science des données et leadership — entièrement financés pour les jeunes africains éligibles.`, eligibility: `Jeunes africains 18–35 ans, accès à internet, engagement envers le programme complet` },
    ],
    deadlineLabel: `Date limite :`,
    eligibilityLabel: `Éligibilité :`,
    getSupportBtn: `Obtenir du soutien`,
    ctaTitle1: `Prêt à`, ctaTitle2: `Postuler`,
    ctaDesc: `Notre équipe peut vous aider à identifier la bonne opportunité, préparer une candidature solide et naviguer dans le processus.`,
    ctaBtn: 'Nous contacter',
  },
  SW: {
    sectionEye: 'FURSA', title1: 'Fursa za', title2: 'Ukuaji',
    description: 'Tunakusanya fursa za ufadhili, mafunzo, kazi, na programu kwa vijana Rwanda — hasa wakimbizi na waliohamishwa.',
    filters: ['Zote', 'Ufadhili', 'Mafunzo', 'Kazi', 'Programu'],
    opportunities: [
      { type: 'Ufadhili', deadline: 'Inatofautiana', title: 'Programu ya Wanafunzi wa Mastercard Foundation', organization: 'Mastercard Foundation', description: 'Ufadhili kamili kwa vijana wa Afrika wenye vipaji lakini walio na hali ngumu kiuchumi kusomea katika vyuo vikuu vya kuongoza.', eligibility: 'Vijana wa Afrika, rekodi nzuri ya kitaaluma, uongozi uliothibitishwa' },
      { type: 'Mafunzo', deadline: 'Wakati wowote', title: 'Mafunzo ya UNHCR Rwanda kwa Vijana', organization: 'UNHCR Rwanda', description: 'Fursa za mafunzo ndani ya shughuli za UNHCR Rwanda, zinazojumuisha ulinzi, kisheria, mawasiliano, na shughuli za uwanjani.', eligibility: 'Wanafunzi wa chuo kikuu au wahitimu wa hivi karibuni wanaoishi Rwanda' },
      { type: 'Ufadhili', deadline: 'Kila mwaka — angalia tovuti', title: 'Ufadhili wa Elimu ya Juu wa DAFI', organization: 'UNHCR / Serikali ya Ujerumani', description: 'Ufadhili unaoruhusu wakimbizi kupata elimu ya juu katika nchi yao ya hifadhi. Inajumuisha ada, posho ya maisha, na vifaa vya kujifunzia.', eligibility: 'Wakimbizi waliosajiliwa Rwanda wenye alama nzuri za sekondari' },
      { type: 'Kazi', deadline: '2026-05-15', title: 'Kazi za Vijana Sekta ya NGO — Kigali', organization: 'NGO Mbalimbali', description: 'Orodha iliyochaguliwa ya nafasi za ngazi ya mwanzo katika NGO zinazofanya kazi Rwanda, inayosasishwa kila mwezi.', eligibility: 'Wazi kwa raia wa Rwanda na wakimbizi waliosajiliwa inaporuhusiwa' },
      { type: 'Programu', deadline: 'Wakati wowote', title: 'ALX Africa — Programu ya Ujuzi wa Kidijitali', organization: 'ALX Africa', description: 'Programu za mafunzo ya kina katika uhandisi wa programu, sayansi ya data, na uongozi wa biashara — zikifadhiliwa kikamilifu kwa vijana wa Afrika wanaostahili.', eligibility: 'Vijana wa Afrika 18–35, ufikiaji wa intaneti, kujitolea kwa programu kamili' },
    ],
    deadlineLabel: 'Tarehe ya mwisho:',
    eligibilityLabel: 'Sifa:',
    getSupportBtn: 'Pata Msaada',
    ctaTitle1: 'Uko Tayari', ctaTitle2: 'Kuomba',
    ctaDesc: 'Timu yetu inaweza kukusaidia kutambua fursa sahihi, kuandaa maombi imara, na kuvinjari mchakato. Wasiliana nasi leo.',
    ctaBtn: 'Wasiliana Nasi',
  },
  ES: {
    sectionEye: 'OPORTUNIDADES', title1: 'Oportunidades de', title2: 'Crecimiento',
    description: `Compilamos oportunidades de becas, pasantías, empleos y programas para jóvenes en Ruanda — especialmente refugiados y desplazados.`,
    filters: ['Todos', 'Beca', 'Pasantía', 'Empleo', 'Programa'],
    opportunities: [
      { type: 'Beca', deadline: 'Variable', title: 'Programa de Becarios Mastercard Foundation', organization: 'Mastercard Foundation', description: `Becas completas para jóvenes africanos talentosos pero económicamente desfavorecidos para estudiar en universidades africanas e internacionales líderes.`, eligibility: `Jóvenes africanos, excelente expediente académico, liderazgo demostrado` },
      { type: `Pasantía`, deadline: 'Continuo', title: 'Pasantía ACNUR Rwanda Jóvenes', organization: 'ACNUR Rwanda', description: `Oportunidades de pasantía dentro de las operaciones de ACNUR en Ruanda, cubriendo protección, legal, comunicaciones y operaciones de campo.`, eligibility: `Estudiantes universitarios o recién graduados residiendo en Ruanda` },
      { type: 'Beca', deadline: `Anual — ver sitio web`, title: `Beca DAFI para Educación Superior`, organization: 'ACNUR / Gobierno alemán', description: `Becas que permiten a los refugiados acceder a la educación superior en su país de asilo.`, eligibility: `Refugiados registrados en Ruanda con buenas calificaciones de secundaria` },
      { type: 'Empleo', deadline: '2026-05-15', title: `Empleos Juveniles Sector ONG — Kigali`, organization: `Varias ONGs`, description: `Una lista curada de puestos de nivel inicial en ONGs que operan en Ruanda, actualizada mensualmente.`, eligibility: `Abierto a nacionales rwandeses y refugiados registrados donde esté permitido` },
      { type: 'Programa', deadline: 'Continuo', title: `ALX Africa — Programa de Habilidades Digitales`, organization: 'ALX Africa', description: `Programas de formación intensiva en ingeniería de software, ciencia de datos y liderazgo empresarial — completamente financiados para jóvenes africanos elegibles.`, eligibility: `Jóvenes africanos 18–35, acceso a internet, compromiso con el programa completo` },
    ],
    deadlineLabel: 'Fecha límite:',
    eligibilityLabel: 'Elegibilidad:',
    getSupportBtn: 'Obtener apoyo',
    ctaTitle1: 'Listo para', ctaTitle2: 'Postular',
    ctaDesc: `Nuestro equipo puede ayudarte a identificar la oportunidad correcta, preparar una solicitud sólida y navegar el proceso.`,
    ctaBtn: 'Ponerse en contacto',
  },
  AR: {
    sectionEye: 'الفرص', title1: 'فرص', title2: 'للنمو',
    description: 'نجمع فرص المنح الدراسية والتدريب والوظائف والبرامج للشباب في رواندا — خاصة اللاجئين والمشردين.',
    filters: ['الكل', 'منحة دراسية', 'تدريب', 'وظيفة', 'برنامج'],
    opportunities: [
      { type: 'منحة دراسية', deadline: 'يتفاوت', title: 'برنامج علماء مؤسسة ماستركارد', organization: 'Mastercard Foundation', description: 'منح دراسية كاملة للشباب الأفارقة الموهوبين ذوي الاحتياجات الاقتصادية للدراسة في جامعات أفريقية ودولية رائدة.', eligibility: 'شباب أفريقي، سجل أكاديمي قوي، قيادة موثقة' },
      { type: 'تدريب', deadline: 'متجدد', title: 'تدريب شباب UNHCR رواندا', organization: 'UNHCR Rwanda', description: 'فرص تدريبية ضمن عمليات UNHCR في رواندا تشمل الحماية والقانونية والاتصالات والعمليات الميدانية.', eligibility: 'طلاب جامعيون أو خريجون حديثون يقيمون في رواندا' },
      { type: 'منحة دراسية', deadline: 'سنوي — راجع الموقع', title: 'منحة DAFI للتعليم العالي', organization: 'UNHCR / الحكومة الألمانية', description: 'منح تتيح للاجئين الوصول إلى التعليم العالي في بلد لجوئهم. تشمل الرسوم الدراسية وبدل المعيشة والمواد الدراسية.', eligibility: 'لاجئون مسجلون في رواندا بدرجات ثانوية جيدة' },
      { type: 'وظيفة', deadline: '2026-05-15', title: 'وظائف شباب قطاع المنظمات غير الحكومية — كيغالي', organization: 'منظمات غير حكومية متعددة', description: 'قائمة منسقة من الوظائف المبتدئة في المنظمات غير الحكومية العاملة في رواندا، يتم تحديثها شهرياً.', eligibility: 'مفتوح للمواطنين الروانديين واللاجئين المسجلين حيث يُسمح بذلك' },
      { type: 'برنامج', deadline: 'متجدد', title: 'ALX Africa — برنامج المهارات الرقمية', organization: 'ALX Africa', description: 'برامج تدريب مكثف في هندسة البرمجيات وعلم البيانات وقيادة الأعمال — ممولة بالكامل للشباب الأفريقي المؤهل.', eligibility: 'شباب أفريقي 18–35 سنة، إمكانية الوصول إلى الإنترنت، الالتزام بالبرنامج الكامل' },
    ],
    deadlineLabel: 'الموعد النهائي:',
    eligibilityLabel: 'معايير الأهلية:',
    getSupportBtn: 'احصل على دعم',
    ctaTitle1: 'مستعد', ctaTitle2: 'للتقديم',
    ctaDesc: 'يمكن لفريقنا مساعدتك في تحديد الفرصة المناسبة وإعداد طلب قوي والتنقل في العملية. تواصل معنا اليوم.',
    ctaBtn: 'تواصل معنا',
  },
  PT: {
    sectionEye: 'OPORTUNIDADES', title1: 'Oportunidades de', title2: 'Crescimento',
    description: `Compilamos oportunidades de bolsas, estágios, empregos e programas para jovens em Ruanda — especialmente refugiados e deslocados.`,
    filters: ['Todos', 'Bolsa', 'Estágio', 'Emprego', 'Programa'],
    opportunities: [
      { type: 'Bolsa', deadline: 'Varia', title: 'Programa de Bolsistas Mastercard Foundation', organization: 'Mastercard Foundation', description: `Bolsas completas para jovens africanos talentosos mas economicamente desfavorecidos para estudar em universidades africanas e internacionais líderes.`, eligibility: `Jovens africanos, excelente histórico acadêmico, liderança demonstrada` },
      { type: `Estágio`, deadline: 'Contínuo', title: 'Estágio ACNUR Rwanda Jovens', organization: 'ACNUR Rwanda', description: `Oportunidades de estágio dentro das operações do ACNUR em Ruanda, cobrindo proteção, jurídico, comunicações e operações de campo.`, eligibility: `Estudantes universitários ou recém-formados residindo em Ruanda` },
      { type: 'Bolsa', deadline: `Anual — veja o site`, title: `Bolsa DAFI para Ensino Superior`, organization: 'ACNUR / Governo alemão', description: `Bolsas que permitem aos refugiados acessar o ensino superior em seu país de asilo.`, eligibility: `Refugiados registrados em Ruanda com boas notas no ensino médio` },
      { type: 'Emprego', deadline: '2026-05-15', title: `Empregos Juvenis Setor ONG — Kigali`, organization: `Várias ONGs`, description: `Uma lista selecionada de vagas de nível inicial em ONGs que operam em Ruanda, atualizada mensalmente.`, eligibility: `Aberto a cidadãos rwandeses e refugiados registrados onde permitido` },
      { type: 'Programa', deadline: 'Contínuo', title: `ALX Africa — Programa de Habilidades Digitais`, organization: 'ALX Africa', description: `Programas de treinamento intensivo em engenharia de software, ciência de dados e liderança empresarial — totalmente financiados para jovens africanos elegíveis.`, eligibility: `Jovens africanos 18–35, acesso à internet, compromisso com o programa completo` },
    ],
    deadlineLabel: 'Prazo:',
    eligibilityLabel: 'Elegibilidade:',
    getSupportBtn: 'Obter apoio',
    ctaTitle1: 'Pronto para', ctaTitle2: 'Candidatar-se',
    ctaDesc: `Nossa equipe pode ajudá-lo a identificar a oportunidade certa, preparar uma candidatura sólida e navegar no processo.`,
    ctaBtn: 'Entre em contato',
  },
}

export const VOLUNTEER_TRANSLATIONS = {
  EN: {
    errorGeneral: 'Something went wrong. Please try again.',
    errorNetwork: 'Could not reach the server. Please check your connection.',
    rolesSectionEye: 'OPEN ROLES', rolesTitle1: 'Volunteer', rolesTitle2: 'Roles',
    rolesDesc: 'We have a range of volunteer roles suited to different skills, schedules, and passions. All roles make a direct difference.',
    roles: [
      { title: 'Youth Mentor', commitment: '4 hrs/week', description: 'Walk alongside a young refugee to build confidence, career readiness, and life skills through regular one-on-one sessions.', skills: ['Communication', 'Empathy', 'Coaching'] },
      { title: 'Program Assistant', commitment: '6 hrs/week', description: 'Support program coordinators in planning, logistics, and delivery of workshops and community activities.', skills: ['Organisation', 'Teamwork', 'Initiative'] },
      { title: 'Community Mobiliser', commitment: '5 hrs/week', description: 'Build relationships within refugee communities, identify youth in need, and connect them to our programs.', skills: ['Community work', 'Languages', 'Trust-building'] },
      { title: 'Digital Skills Trainer', commitment: '4 hrs/week', description: 'Facilitate coding, digital literacy, or freelancing workshops for youth at Nobel Tech Cafe or online.', skills: ['Tech skills', 'Teaching', 'Patience'] },
      { title: 'Communications Volunteer', commitment: '3 hrs/week', description: 'Help us tell our story — write content, manage social media, capture photos, or produce short videos.', skills: ['Writing', 'Social media', 'Creativity'] },
      { title: 'Admin & Data Support', commitment: '4 hrs/week', description: 'Assist with data entry, report writing, and operational tasks that keep programs running smoothly.', skills: ['Excel', 'Attention to detail', 'Discretion'] },
    ],
    applySectionEye: 'APPLY NOW', applyTitle1: 'Ready to', applyTitle2: 'Apply',
    applyDesc: 'Fill in the form below and we will be in touch within 48 hours to discuss next steps.',
    nameLabel: 'FULL NAME', namePlaceholder: 'Your full name',
    emailLabel: 'EMAIL ADDRESS', emailPlaceholder: 'you@example.com',
    roleLabel: 'SELECT VOLUNTEER ROLE', roleDefault: 'Select a role...',
    availabilityLabel: 'AVAILABILITY', availabilityPlaceholder: 'e.g. Weekends, Monday evenings',
    motivationLabel: 'TELL US YOUR MOTIVATION', motivationOptional: '(Optional)',
    motivationPlaceholder: 'Why do you want to volunteer with us?',
    successMsg: `Thank you! We'll be in touch soon.`,
    sendingBtn: 'Sending...', submitBtn: 'Submit Application',
  },
  FR: {
    errorGeneral: `Quelque chose s'est mal passé. Veuillez réessayer.`,
    errorNetwork: `Impossible d'atteindre le serveur. Vérifiez votre connexion.`,
    rolesSectionEye: `RÔLES DISPONIBLES`, rolesTitle1: `Rôles de`, rolesTitle2: `Bénévolat`,
    rolesDesc: `Nous avons une gamme de rôles bénévoles adaptés à différentes compétences, horaires et passions. Tous les rôles font une vraie différence.`,
    roles: [
      { title: 'Mentor jeunesse', commitment: '4 h/semaine', description: `Accompagnez un jeune réfugié pour renforcer sa confiance, sa préparation professionnelle et ses compétences de vie.`, skills: ['Communication', 'Empathie', 'Coaching'] },
      { title: `Assistant de programme`, commitment: '6 h/semaine', description: `Soutenez les coordinateurs de programmes dans la planification, la logistique et la prestation d'ateliers et d'activités communautaires.`, skills: ['Organisation', `Travail d'équipe`, 'Initiative'] },
      { title: 'Mobilisateur communautaire', commitment: '5 h/semaine', description: `Construisez des relations au sein des communautés de réfugiés, identifiez les jeunes dans le besoin et connectez-les à nos programmes.`, skills: ['Travail communautaire', 'Langues', 'Construction de confiance'] },
      { title: `Formateur compétences numériques`, commitment: '4 h/semaine', description: `Animez des ateliers de codage, littératie numérique ou freelance pour les jeunes au Nobel Tech Cafe ou en ligne.`, skills: ['Compétences tech', 'Enseignement', 'Patience'] },
      { title: `Bénévole communications`, commitment: '3 h/semaine', description: `Aidez-nous à raconter notre histoire — rédigez du contenu, gérez les réseaux sociaux, capturez des photos ou produisez des vidéos.`, skills: ['Rédaction', `Réseaux sociaux`, `Créativité`] },
      { title: 'Support admin & données', commitment: '4 h/semaine', description: `Aidez à la saisie de données, à la rédaction de rapports et aux tâches opérationnelles qui maintiennent les programmes en cours.`, skills: ['Excel', `Attention aux détails`, 'Discrétion'] },
    ],
    applySectionEye: 'POSTULER MAINTENANT', applyTitle1: `Prêt à`, applyTitle2: 'Postuler',
    applyDesc: `Remplissez le formulaire ci-dessous et nous vous contacterons dans les 48 heures pour discuter des prochaines étapes.`,
    nameLabel: 'NOM COMPLET', namePlaceholder: 'Votre nom complet',
    emailLabel: `ADRESSE E-MAIL`, emailPlaceholder: 'vous@exemple.com',
    roleLabel: `SÉLECTIONNER UN RÔLE DE BÉNÉVOLE`, roleDefault: `Sélectionner un rôle...`,
    availabilityLabel: `DISPONIBILITÉ`, availabilityPlaceholder: 'ex. Week-ends, lundis soir',
    motivationLabel: 'DITES-NOUS VOTRE MOTIVATION', motivationOptional: '(Facultatif)',
    motivationPlaceholder: `Pourquoi voulez-vous faire du bénévolat avec nous ?`,
    successMsg: `Merci ! Nous vous contacterons bientôt.`,
    sendingBtn: `Envoi en cours...`, submitBtn: 'Soumettre la candidature',
  },
  SW: {
    errorGeneral: 'Kitu kimeenda vibaya. Tafadhali jaribu tena.',
    errorNetwork: 'Haikuweza kufikia seva. Tafadhali angalia muunganisho wako.',
    rolesSectionEye: 'NAFASI WAZI', rolesTitle1: 'Majukumu ya', rolesTitle2: 'Ujitolea',
    rolesDesc: 'Tuna anuwai ya majukumu ya ujitolea yanayofaa kwa ujuzi tofauti, ratiba, na shauku. Majukumu yote yanafanya tofauti ya moja kwa moja.',
    roles: [
      { title: 'Mshauri wa Vijana', commitment: 'Masaa 4/wiki', description: 'Tembea pamoja na kijana mkimbizi kujenga ujasiri, utayari wa kazi, na ujuzi wa maisha kupitia vikao vya mara kwa mara vya mtu mmoja.', skills: ['Mawasiliano', 'Huruma', 'Kocha'] },
      { title: 'Msaidizi wa Programu', commitment: 'Masaa 6/wiki', description: 'Saidia waratibu wa programu katika kupanga, vifaa, na utoaji wa warsha na shughuli za jamii.', skills: ['Shirika', 'Ushirikiano', 'Mpango'] },
      { title: 'Mhamasishaji wa Jamii', commitment: 'Masaa 5/wiki', description: 'Jenga mahusiano ndani ya jamii za wakimbizi, tambua vijana wanaohitaji, na wasilisha kwa programu zetu.', skills: ['Kazi ya jamii', 'Lugha', 'Kujenga imani'] },
      { title: 'Mwalimu wa Ujuzi wa Kidijitali', commitment: 'Masaa 4/wiki', description: 'Wezesha warsha za kodeshi, ujuzi wa kidijitali, au kazi ya huru kwa vijana kwenye Nobel Tech Cafe au mtandaoni.', skills: ['Ujuzi wa teknolojia', 'Kufundisha', 'Uvumilivu'] },
      { title: 'Mjitolea wa Mawasiliano', commitment: 'Masaa 3/wiki', description: 'Tusaidie kusimulia hadithi yetu — andika maudhui, simamia mitandao ya kijamii, piga picha, au tengeneza video fupi.', skills: ['Uandishi', 'Mitandao ya kijamii', 'Ubunifu'] },
      { title: 'Msaada wa Utawala & Data', commitment: 'Masaa 4/wiki', description: 'Saidia na uingizaji wa data, uandishi wa ripoti, na kazi za uendeshaji zinazoiwezesha programu kuendelea vizuri.', skills: ['Excel', 'Makini kwa undani', 'Busara'] },
    ],
    applySectionEye: 'OMBA SASA', applyTitle1: 'Uko Tayari', applyTitle2: 'Kuomba',
    applyDesc: 'Jaza fomu hapa chini na tutawasiliana nawe ndani ya masaa 48 kujadili hatua zinazofuata.',
    nameLabel: 'JINA KAMILI', namePlaceholder: 'Jina lako kamili',
    emailLabel: 'ANWANI YA BARUA PEPE', emailPlaceholder: 'wewe@mfano.com',
    roleLabel: 'CHAGUA JUKUMU LA UJITOLEA', roleDefault: 'Chagua jukumu...',
    availabilityLabel: 'UPATIKANAJI', availabilityPlaceholder: 'Mfano: Wikendi, Jumatatu jioni',
    motivationLabel: 'TUAMBIE MSUKUMO WAKO', motivationOptional: '(Hiari)',
    motivationPlaceholder: 'Kwa nini unataka kujitolea nasi?',
    successMsg: 'Asante! Tutawasiliana nawe hivi karibuni.',
    sendingBtn: 'Inatuma...', submitBtn: 'Tuma Maombi',
  },
  ES: {
    errorGeneral: 'Algo salió mal. Por favor intenta de nuevo.',
    errorNetwork: 'No se pudo llegar al servidor. Por favor verifica tu conexión.',
    rolesSectionEye: 'ROLES DISPONIBLES', rolesTitle1: 'Roles de', rolesTitle2: 'Voluntariado',
    rolesDesc: `Tenemos una variedad de roles de voluntariado adaptados a diferentes habilidades, horarios y pasiones. Todos los roles hacen una diferencia directa.`,
    roles: [
      { title: 'Mentor Juvenil', commitment: '4 hrs/semana', description: `Camina junto a un joven refugiado para construir confianza, preparación profesional y habilidades de vida a través de sesiones individuales regulares.`, skills: ['Comunicación', 'Empatía', 'Coaching'] },
      { title: 'Asistente de Programa', commitment: '6 hrs/semana', description: `Apoya a los coordinadores de programas en la planificación, logística y ejecución de talleres y actividades comunitarias.`, skills: ['Organización', 'Trabajo en equipo', 'Iniciativa'] },
      { title: 'Movilizador Comunitario', commitment: '5 hrs/semana', description: `Construye relaciones dentro de las comunidades de refugiados, identifica jóvenes en necesidad y los conecta con nuestros programas.`, skills: ['Trabajo comunitario', 'Idiomas', 'Construcción de confianza'] },
      { title: 'Formador de Habilidades Digitales', commitment: '4 hrs/semana', description: `Facilita talleres de programación, alfabetización digital o freelancing para jóvenes en Nobel Tech Cafe o en línea.`, skills: ['Habilidades tech', `Enseñanza`, 'Paciencia'] },
      { title: 'Voluntario de Comunicaciones', commitment: '3 hrs/semana', description: `Ayúdanos a contar nuestra historia — escribe contenido, gestiona redes sociales, toma fotos o produce videos cortos.`, skills: ['Escritura', 'Redes sociales', 'Creatividad'] },
      { title: 'Apoyo Admin y Datos', commitment: '4 hrs/semana', description: `Ayuda con la entrada de datos, redacción de informes y tareas operativas que mantienen los programas funcionando sin problemas.`, skills: ['Excel', 'Atención al detalle', `Discreción`] },
    ],
    applySectionEye: 'POSTULAR AHORA', applyTitle1: 'Listo para', applyTitle2: 'Postular',
    applyDesc: `Completa el formulario a continuación y nos pondremos en contacto en 48 horas para discutir los próximos pasos.`,
    nameLabel: 'NOMBRE COMPLETO', namePlaceholder: 'Tu nombre completo',
    emailLabel: 'CORREO ELECTRÓNICO', emailPlaceholder: 'tu@ejemplo.com',
    roleLabel: 'SELECCIONA UN ROL DE VOLUNTARIADO', roleDefault: 'Selecciona un rol...',
    availabilityLabel: 'DISPONIBILIDAD', availabilityPlaceholder: 'Ej. Fines de semana, lunes por la noche',
    motivationLabel: 'CUÉNTANOS TU MOTIVACIÓN', motivationOptional: '(Opcional)',
    motivationPlaceholder: `¿Por qué quieres hacer voluntariado con nosotros?`,
    successMsg: `¡Gracias! Estaremos en contacto pronto.`,
    sendingBtn: 'Enviando...', submitBtn: 'Enviar Solicitud',
  },
  AR: {
    errorGeneral: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    errorNetwork: 'تعذر الوصول إلى الخادم. يرجى التحقق من اتصالك.',
    rolesSectionEye: 'الأدوار المتاحة', rolesTitle1: 'أدوار', rolesTitle2: 'التطوع',
    rolesDesc: 'لدينا مجموعة من أدوار التطوع المناسبة لمهارات وجداول وشغف مختلفة. جميع الأدوار تحدث فرقاً مباشراً.',
    roles: [
      { title: 'مرشد الشباب', commitment: '4 ساعات/أسبوع', description: 'امشِ جنباً إلى جنب مع شاب لاجئ لبناء الثقة والاستعداد المهني ومهارات الحياة من خلال جلسات فردية منتظمة.', skills: ['التواصل', 'التعاطف', 'التدريب'] },
      { title: 'مساعد برنامج', commitment: '6 ساعات/أسبوع', description: 'دعم منسقي البرامج في التخطيط والخدمات اللوجستية وتقديم ورش العمل والأنشطة المجتمعية.', skills: ['التنظيم', 'العمل الجماعي', 'المبادرة'] },
      { title: 'محرك مجتمعي', commitment: '5 ساعات/أسبوع', description: 'بناء علاقات داخل مجتمعات اللاجئين وتحديد الشباب المحتاج وربطهم ببرامجنا.', skills: ['العمل المجتمعي', 'اللغات', 'بناء الثقة'] },
      { title: 'مدرب المهارات الرقمية', commitment: '4 ساعات/أسبوع', description: 'تيسير ورش العمل في البرمجة ومحو الأمية الرقمية أو العمل الحر للشباب في Nobel Tech Cafe أو عبر الإنترنت.', skills: ['مهارات التقنية', 'التدريس', 'الصبر'] },
      { title: 'متطوع الاتصالات', commitment: '3 ساعات/أسبوع', description: 'ساعدنا في رواية قصتنا — اكتب المحتوى، أدر وسائل التواصل الاجتماعي، التقط الصور، أو أنتج مقاطع فيديو قصيرة.', skills: ['الكتابة', 'وسائل التواصل الاجتماعي', 'الإبداع'] },
      { title: 'دعم الإدارة والبيانات', commitment: '4 ساعات/أسبوع', description: 'المساعدة في إدخال البيانات وكتابة التقارير والمهام التشغيلية التي تبقي البرامج تسير بسلاسة.', skills: ['Excel', 'الانتباه للتفاصيل', 'السرية'] },
    ],
    applySectionEye: 'قدّم الآن', applyTitle1: 'مستعد', applyTitle2: 'للتقديم',
    applyDesc: 'أكمل النموذج أدناه وسنتواصل معك خلال 48 ساعة لمناقشة الخطوات التالية.',
    nameLabel: 'الاسم الكامل', namePlaceholder: 'اسمك الكامل',
    emailLabel: 'عنوان البريد الإلكتروني', emailPlaceholder: 'you@example.com',
    roleLabel: 'اختر دور التطوع', roleDefault: 'اختر دوراً...',
    availabilityLabel: 'التوفر', availabilityPlaceholder: 'مثل: عطلات نهاية الأسبوع، مساء الاثنين',
    motivationLabel: 'أخبرنا عن دافعك', motivationOptional: '(اختياري)',
    motivationPlaceholder: 'لماذا تريد التطوع معنا؟',
    successMsg: 'شكراً! سنتواصل معك قريباً.',
    sendingBtn: 'جاري الإرسال...', submitBtn: 'إرسال الطلب',
  },
  PT: {
    errorGeneral: 'Algo deu errado. Por favor tente novamente.',
    errorNetwork: `Não foi possível alcançar o servidor. Por favor verifique sua conexão.`,
    rolesSectionEye: 'VAGAS DISPONÍVEIS', rolesTitle1: 'Funções de', rolesTitle2: 'Voluntariado',
    rolesDesc: `Temos uma variedade de funções de voluntariado adequadas a diferentes habilidades, horários e paixões. Todas as funções fazem uma diferença direta.`,
    roles: [
      { title: 'Mentor Juvenil', commitment: '4 hrs/semana', description: `Caminhe ao lado de um jovem refugiado para construir confiança, prontidão profissional e habilidades de vida através de sessões individuais regulares.`, skills: ['Comunicação', 'Empatia', 'Coaching'] },
      { title: 'Assistente de Programa', commitment: '6 hrs/semana', description: `Apoie os coordenadores de programas no planejamento, logística e entrega de workshops e atividades comunitárias.`, skills: ['Organização', 'Trabalho em equipe', 'Iniciativa'] },
      { title: 'Mobilizador Comunitário', commitment: '5 hrs/semana', description: `Construa relacionamentos dentro das comunidades de refugiados, identifique jovens em necessidade e os conecte aos nossos programas.`, skills: ['Trabalho comunitário', 'Idiomas', 'Construção de confiança'] },
      { title: 'Formador de Habilidades Digitais', commitment: '4 hrs/semana', description: `Facilite workshops de programação, alfabetização digital ou freelancing para jovens no Nobel Tech Cafe ou online.`, skills: ['Habilidades tech', 'Ensino', 'Paciência'] },
      { title: `Voluntário de Comunicações`, commitment: '3 hrs/semana', description: `Ajude-nos a contar nossa história — escreva conteúdo, gerencie redes sociais, capture fotos ou produza vídeos curtos.`, skills: ['Escrita', 'Redes sociais', 'Criatividade'] },
      { title: 'Suporte Admin e Dados', commitment: '4 hrs/semana', description: `Ajude com entrada de dados, redação de relatórios e tarefas operacionais que mantêm os programas funcionando sem problemas.`, skills: ['Excel', 'Atenção aos detalhes', `Discrição`] },
    ],
    applySectionEye: 'CANDIDATAR-SE AGORA', applyTitle1: 'Pronto para', applyTitle2: 'Candidatar-se',
    applyDesc: `Preencha o formulário abaixo e entraremos em contato em 48 horas para discutir os próximos passos.`,
    nameLabel: 'NOME COMPLETO', namePlaceholder: 'Seu nome completo',
    emailLabel: 'ENDEREÇO DE E-MAIL', emailPlaceholder: 'voce@exemplo.com',
    roleLabel: 'SELECIONE UMA FUNÇÃO DE VOLUNTARIADO', roleDefault: 'Selecione uma função...',
    availabilityLabel: 'DISPONIBILIDADE', availabilityPlaceholder: 'Ex. Fins de semana, segundas à noite',
    motivationLabel: 'CONTE-NOS SUA MOTIVAÇÃO', motivationOptional: '(Opcional)',
    motivationPlaceholder: 'Por que você quer ser voluntário conosco?',
    successMsg: `Obrigado! Entraremos em contato em breve.`,
    sendingBtn: 'Enviando...', submitBtn: 'Enviar Candidatura',
  },
}

export const PROJECTS_TRANSLATIONS = {
  EN: {
    sectionEye: 'WHAT WE BUILD', title1: 'Our', title2: 'Projects',
    description: 'Long-term initiatives that create lasting change for youth and communities across Rwanda.',
    projects: [
      { status: 'In Progress', title: 'Nobel Tech Cafe', subtitle: 'Digital Skills Hub for Refugees', description: 'A physical and digital space where young refugees gain coding, web development, and freelancing skills — opening doors to remote work and international opportunities.', tags: ['Technology', 'Youth', 'Refugees', 'Digital Skills'], progressLabel: 'Launch Progress' },
      { status: 'Active', title: 'Scholarship Pipeline', subtitle: 'From Application to Enrollment', description: 'A structured program guiding youth through scholarship discovery, essay writing, document preparation, and interview coaching — dramatically increasing success rates.', tags: ['Education', 'Scholarships', 'Mentorship'], progressLabel: 'Annual Target' },
      { status: 'Active', title: 'Community Health Initiative', subtitle: 'Hygiene, Wellness & Awareness', description: 'Regular health and hygiene workshops delivered in partnership with community health workers. Includes kit distribution, menstrual health education, and mental health awareness.', tags: ['Health', 'Community', 'Wellbeing'], progressLabel: 'Communities Reached' },
      { status: 'Planning', title: 'Livelihood Training Program', subtitle: 'Skills for Economic Independence', description: 'Vocational training in tailoring, entrepreneurship, and small business development. Designed to help youth create sustainable income streams in their communities.', tags: ['Livelihoods', 'Training', 'Economic Empowerment'], progressLabel: 'Participants Enrolled' },
    ],
    ctaTitle1: 'Ready to', ctaTitle2: 'Make', ctaTitle3: 'an Impact',
    ctaDesc: 'Support our projects through a donation or partnership. Every contribution helps us build a better future for youth in Rwanda.',
    ctaDonate: 'Donate to Support', ctaPartner: 'Become a Partner',
  },
  FR: {
    sectionEye: 'CE QUE NOUS CONSTRUISONS', title1: 'Nos', title2: 'Projets',
    description: `Initiatives à long terme qui créent un changement durable pour les jeunes et les communautés à travers le Rwanda.`,
    projects: [
      { status: 'En cours', title: 'Nobel Tech Cafe', subtitle: `Hub de compétences numériques pour les réfugiés`, description: `Un espace physique et numérique où les jeunes réfugiés acquièrent des compétences en codage, développement web et freelance.`, tags: ['Technologie', 'Jeunesse', `Réfugiés`, `Compétences numériques`], progressLabel: `Progression du lancement` },
      { status: 'Actif', title: 'Pipeline de bourses', subtitle: `De la candidature à l'inscription`, description: `Un programme structuré guidant les jeunes dans la découverte de bourses, la rédaction d'essais, la préparation de documents et le coaching d'entretien.`, tags: ['Education', 'Bourses', 'Mentorat'], progressLabel: `Objectif annuel` },
      { status: 'Actif', title: `Initiative de santé communautaire`, subtitle: `Hygiène, bien-être et sensibilisation`, description: `Des ateliers réguliers de santé et d'hygiène dispensés en partenariat avec des agents de santé communautaires.`, tags: ['Santé', `Communauté`, `Bien-être`], progressLabel: `Communautés atteintes` },
      { status: 'Planification', title: `Programme de formation aux moyens de subsistance`, subtitle: `Compétences pour l'indépendance économique`, description: `Formation professionnelle en couture, entrepreneuriat et développement de petites entreprises.`, tags: ['Moyens de subsistance', 'Formation', `Autonomisation économique`], progressLabel: `Participants inscrits` },
    ],
    ctaTitle1: `Prêt à`, ctaTitle2: 'Faire', ctaTitle3: 'Une Différence',
    ctaDesc: `Soutenez nos projets par un don ou un partenariat. Chaque contribution nous aide à construire un meilleur avenir pour les jeunes au Rwanda.`,
    ctaDonate: 'Faire un don', ctaPartner: 'Devenir partenaire',
  },
  SW: {
    sectionEye: 'TUNACHOKUJENGA', title1: 'Miradi', title2: 'Yetu',
    description: 'Mipango ya muda mrefu inayounda mabadiliko ya kudumu kwa vijana na jamii kote Rwanda.',
    projects: [
      { status: 'Inaendelea', title: 'Nobel Tech Cafe', subtitle: 'Kituo cha Ujuzi wa Kidijitali kwa Wakimbizi', description: 'Nafasi ya kimwili na kidijitali ambapo vijana wakimbizi wanapata ujuzi wa kodeshi, ukuzaji wa wavuti, na kazi ya huru.', tags: ['Teknolojia', 'Vijana', 'Wakimbizi', 'Ujuzi wa Kidijitali'], progressLabel: 'Maendeleo ya Uzinduzi' },
      { status: 'Inafanya kazi', title: 'Mfumo wa Ufadhili', subtitle: 'Kutoka Maombi hadi Usajili', description: 'Programu iliyoundwa kuwaongoza vijana kupitia kutafuta ufadhili, uandishi wa insha, maandalizi ya hati, na kocha wa mahojiano.', tags: ['Elimu', 'Ufadhili', 'Ushauri'], progressLabel: 'Lengo la Kila Mwaka' },
      { status: 'Inafanya kazi', title: 'Mpango wa Afya ya Jamii', subtitle: 'Usafi, Ustawi na Uhamasishaji', description: 'Warsha za kawaida za afya na usafi zinazotolewa kwa ushirikiano na wafanyakazi wa afya wa jamii.', tags: ['Afya', 'Jamii', 'Ustawi'], progressLabel: 'Jamii Zilizofikiwa' },
      { status: 'Inapangwa', title: 'Programu ya Mafunzo ya Maisha', subtitle: 'Ujuzi wa Uhuru wa Kiuchumi', description: 'Mafunzo ya ufundi katika ushonaji, ujasiriamali, na ukuzaji wa biashara ndogo.', tags: ['Maisha', 'Mafunzo', 'Uwezeshaji wa Kiuchumi'], progressLabel: 'Washiriki Waliojisajili' },
    ],
    ctaTitle1: 'Uko Tayari', ctaTitle2: 'Kufanya', ctaTitle3: 'Tofauti',
    ctaDesc: 'Saidia miradi yetu kupitia mchango au ushirikiano. Kila mchango unatusaidia kujenga mustakabali bora kwa vijana Rwanda.',
    ctaDonate: 'Changia Kusaidia', ctaPartner: 'Kuwa Mshirika',
  },
  ES: {
    sectionEye: 'LO QUE CONSTRUIMOS', title1: 'Nuestros', title2: 'Proyectos',
    description: `Iniciativas a largo plazo que crean un cambio duradero para los jóvenes y comunidades en Ruanda.`,
    projects: [
      { status: 'En progreso', title: 'Nobel Tech Cafe', subtitle: `Hub de habilidades digitales para refugiados`, description: `Un espacio físico y digital donde los jóvenes refugiados adquieren habilidades de programación, desarrollo web y freelancing.`, tags: ['Tecnología', 'Juventud', `Refugiados`, 'Habilidades digitales'], progressLabel: 'Progreso de lanzamiento' },
      { status: 'Activo', title: `Pipeline de Becas`, subtitle: `De la solicitud a la inscripción`, description: `Un programa estructurado que guía a los jóvenes a través del descubrimiento de becas, redacción de ensayos, preparación de documentos y coaching de entrevistas.`, tags: [`Educación`, 'Becas', `Mentoría`], progressLabel: 'Objetivo anual' },
      { status: 'Activo', title: `Iniciativa de Salud Comunitaria`, subtitle: `Higiene, bienestar y concienciación`, description: `Talleres regulares de salud e higiene impartidos en asociación con trabajadores de salud comunitarios.`, tags: ['Salud', 'Comunidad', 'Bienestar'], progressLabel: 'Comunidades alcanzadas' },
      { status: `Planificación`, title: `Programa de Formación para el Sustento`, subtitle: `Habilidades para la independencia económica`, description: `Formación vocacional en costura, emprendimiento y desarrollo de pequeños negocios.`, tags: ['Sustento', `Formación`, 'Empoderamiento económico'], progressLabel: 'Participantes inscritos' },
    ],
    ctaTitle1: 'Listo para', ctaTitle2: 'Hacer', ctaTitle3: 'un Impacto',
    ctaDesc: `Apoya nuestros proyectos a través de una donación o asociación. Cada contribución nos ayuda a construir un mejor futuro para los jóvenes en Ruanda.`,
    ctaDonate: 'Donar para apoyar', ctaPartner: 'Convertirse en socio',
  },
  AR: {
    sectionEye: 'ما نبنيه', title1: 'مشاريعنا', title2: '',
    description: 'مبادرات طويلة الأمد تخلق تغييراً دائماً للشباب والمجتمعات في جميع أنحاء رواندا.',
    projects: [
      { status: 'قيد التنفيذ', title: 'Nobel Tech Cafe', subtitle: 'مركز المهارات الرقمية للاجئين', description: 'مساحة مادية ورقمية حيث يكتسب اللاجئون الشباب مهارات البرمجة وتطوير الويب والعمل الحر.', tags: ['التكنولوجيا', 'الشباب', 'اللاجئون', 'المهارات الرقمية'], progressLabel: 'تقدم الإطلاق' },
      { status: 'نشط', title: 'خط منح المنح الدراسية', subtitle: 'من التقديم إلى التسجيل', description: 'برنامج منظم يرشد الشباب خلال اكتشاف المنح الدراسية وكتابة المقالات وإعداد الوثائق وتدريب المقابلات.', tags: ['التعليم', 'المنح الدراسية', 'الإرشاد'], progressLabel: 'الهدف السنوي' },
      { status: 'نشط', title: 'مبادرة الصحة المجتمعية', subtitle: 'النظافة والعافية والتوعية', description: 'ورش عمل منتظمة للصحة والنظافة تُقدَّم بالشراكة مع العمال الصحيين المجتمعيين.', tags: ['الصحة', 'المجتمع', 'الرفاهية'], progressLabel: 'المجتمعات التي تم الوصول إليها' },
      { status: 'تخطيط', title: 'برنامج التدريب على سبل العيش', subtitle: 'مهارات للاستقلال الاقتصادي', description: 'تدريب مهني في الخياطة وريادة الأعمال وتطوير الأعمال الصغيرة.', tags: ['سبل العيش', 'التدريب', 'التمكين الاقتصادي'], progressLabel: 'المشاركون المسجلون' },
    ],
    ctaTitle1: 'مستعد', ctaTitle2: 'لصنع', ctaTitle3: 'تأثير',
    ctaDesc: 'ادعم مشاريعنا من خلال التبرع أو الشراكة. كل مساهمة تساعدنا في بناء مستقبل أفضل للشباب في رواندا.',
    ctaDonate: 'تبرع للدعم', ctaPartner: 'كن شريكاً',
  },
  PT: {
    sectionEye: 'O QUE CONSTRUÍMOS', title1: 'Nossos', title2: 'Projetos',
    description: `Iniciativas de longo prazo que criam mudanças duradouras para jovens e comunidades em Ruanda.`,
    projects: [
      { status: 'Em andamento', title: 'Nobel Tech Cafe', subtitle: `Hub de habilidades digitais para refugiados`, description: `Um espaço físico e digital onde jovens refugiados adquirem habilidades de programação, desenvolvimento web e freelancing.`, tags: ['Tecnologia', 'Juventude', 'Refugiados', 'Habilidades digitais'], progressLabel: 'Progresso de lançamento' },
      { status: 'Ativo', title: `Pipeline de Bolsas`, subtitle: `Da candidatura à matrícula`, description: `Um programa estruturado que guia os jovens na descoberta de bolsas, redação de ensaios, preparação de documentos e coaching de entrevistas.`, tags: [`Educação`, 'Bolsas', 'Mentoria'], progressLabel: 'Meta anual' },
      { status: 'Ativo', title: `Iniciativa de Saúde Comunitária`, subtitle: `Higiene, bem-estar e conscientização`, description: `Workshops regulares de saúde e higiene realizados em parceria com agentes de saúde comunitários.`, tags: ['Saúde', 'Comunidade', 'Bem-estar'], progressLabel: 'Comunidades alcançadas' },
      { status: 'Planejamento', title: `Programa de Formação para o Sustento`, subtitle: `Habilidades para a independência econômica`, description: `Formação vocacional em costura, empreendedorismo e desenvolvimento de pequenos negócios.`, tags: ['Sustento', 'Formação', 'Empoderamento econômico'], progressLabel: 'Participantes inscritos' },
    ],
    ctaTitle1: 'Pronto para', ctaTitle2: 'Fazer', ctaTitle3: 'um Impacto',
    ctaDesc: `Apoie nossos projetos através de uma doação ou parceria. Cada contribuição nos ajuda a construir um futuro melhor para os jovens em Ruanda.`,
    ctaDonate: 'Doar para apoiar', ctaPartner: 'Torne-se parceiro',
  },
}

export const IMPACT_STORIES_TRANSLATIONS = {
  EN: {
    sectionEye: 'MORE STORIES', title: 'More Stories',
    stories: [
      { type: 'EDUCATION', title: 'From Refugee Camp to University', description: 'After years of interrupted schooling, one young woman secured a full scholarship to a Rwandan university through our guidance program — becoming the first in her family to pursue higher education.' },
      { type: 'DIGITAL SKILLS', title: 'Coding His Way to Freelance Work', description: 'A young man displaced from the DRC discovered programming through our tech workshops. Within six months, he landed his first freelance project and is now building a client base online.' },
      { type: 'MENTORSHIP', title: 'A Mentor Who Changed Everything', description: 'A teenage girl who had dropped out of school was matched with a female mentor in her community. Within one year she re-enrolled, improved her grades, and now mentors younger students herself.' },
      { type: 'COMMUNITY', title: 'Health Workshops That Reached 200 Families', description: 'Our community health initiative delivered hygiene kits and education sessions to over 200 families in two districts — reducing preventable illnesses and breaking the cycle of stigma.' },
    ],
  },
  FR: {
    sectionEye: 'PLUS D\'HISTOIRES', title: `Plus d'histoires`,
    stories: [
      { type: `ÉDUCATION`, title: `Du camp de réfugiés à l'université`, description: `Après des années de scolarité interrompue, une jeune femme a obtenu une bourse complète pour une université rwandaise — devenant la première de sa famille à poursuivre des études supérieures.` },
      { type: `COMPÉTENCES NUMÉRIQUES`, title: 'Le codage comme voie vers le freelance', description: `Un jeune homme déplacé du RDC a découvert la programmation grâce à nos ateliers technologiques. En six mois, il a décroché son premier projet freelance.` },
      { type: 'MENTORAT', title: `Un mentor qui a tout changé`, description: `Une adolescente qui avait abandonné l'école a été jumelée avec une mentor féminine. En un an, elle s'est réinscrite, a amélioré ses notes et guide maintenant de jeunes élèves.` },
      { type: `COMMUNAUTÉ`, title: `Des ateliers de santé qui ont touché 200 familles`, description: `Notre initiative de santé communautaire a distribué des kits d'hygiène et des sessions éducatives à plus de 200 familles dans deux districts.` },
    ],
  },
  SW: {
    sectionEye: 'HADITHI ZAIDI', title: 'Hadithi Zaidi',
    stories: [
      { type: 'ELIMU', title: 'Kutoka Kambi ya Wakimbizi hadi Chuo Kikuu', description: 'Baada ya miaka ya masomo yaliyokatizwa, mwanamke mmoja mdogo alipata ufadhili kamili wa chuo kikuu cha Rwanda kupitia programu yetu ya mwongozo — akiwa wa kwanza katika familia yake kupata elimu ya juu.' },
      { type: 'UJUZI WA KIDIJITALI', title: 'Kodeshi kama Njia ya Kazi ya Huru', description: 'Kijana aliyehamishwa kutoka DRC aligundua programu kupitia warsha zetu za teknolojia. Ndani ya miezi sita, alipata mradi wake wa kwanza wa kazi ya huru.' },
      { type: 'USHAURI', title: 'Mshauri Aliyebadilisha Kila Kitu', description: 'Msichana mdogo aliyeacha shule alioanishwa na mshauri wa kike katika jamii yake. Ndani ya mwaka mmoja alirudi shuleni, aliboresha alama zake, na sasa anawaongoza wanafunzi wadogo wenyewe.' },
      { type: 'JAMII', title: 'Warsha za Afya Zilizofika Familia 200', description: 'Mpango wetu wa afya ya jamii ulisambaza vifaa vya usafi na vikao vya elimu kwa zaidi ya familia 200 katika wilaya mbili.' },
    ],
  },
  ES: {
    sectionEye: 'MÁS HISTORIAS', title: 'Más Historias',
    stories: [
      { type: `EDUCACIÓN`, title: 'Del campo de refugiados a la universidad', description: `Después de años de escolaridad interrumpida, una joven obtuvo una beca completa para una universidad rwandesa — convirtiéndose en la primera de su familia en acceder a la educación superior.` },
      { type: 'HABILIDADES DIGITALES', title: 'La programación como camino al trabajo freelance', description: `Un joven desplazado del Congo descubrió la programación en nuestros talleres tecnológicos. En seis meses consiguió su primer proyecto freelance.` },
      { type: `MENTORÍA`, title: `Una mentora que cambió todo`, description: `Una adolescente que había abandonado la escuela fue emparejada con una mentora en su comunidad. En un año se reincorporó, mejoró sus calificaciones y ahora mentora a estudiantes más jóvenes.` },
      { type: 'COMUNIDAD', title: 'Talleres de salud que llegaron a 200 familias', description: `Nuestra iniciativa de salud comunitaria distribuyó kits de higiene y sesiones educativas a más de 200 familias en dos distritos.` },
    ],
  },
  AR: {
    sectionEye: 'المزيد من القصص', title: 'المزيد من القصص',
    stories: [
      { type: 'التعليم', title: 'من مخيم اللاجئين إلى الجامعة', description: 'بعد سنوات من الدراسة المتقطعة، حصلت شابة على منحة دراسية كاملة في جامعة رواندية من خلال برنامجنا التوجيهي — لتكون الأولى في عائلتها التي تلتحق بالتعليم العالي.' },
      { type: 'المهارات الرقمية', title: 'البرمجة طريقه إلى العمل الحر', description: 'اكتشف شاب نازح من الكونغو البرمجة من خلال ورش عملنا التقنية. في غضون ستة أشهر، نال أول مشروع عمل حر له.' },
      { type: 'الإرشاد', title: 'مرشدة غيّرت كل شيء', description: 'تشابكت فتاة مراهقة تركت المدرسة مع مرشدة أنثى في مجتمعها. في غضون عام عادت للمدرسة وحسّنت درجاتها وأصبحت هي تُرشد الطلاب الأصغر.' },
      { type: 'المجتمع', title: 'ورش صحية وصلت إلى 200 عائلة', description: 'قدّمت مبادرتنا الصحية المجتمعية حقق النظافة وجلسات تعليمية لأكثر من 200 عائلة في منطقتين.' },
    ],
  },
  PT: {
    sectionEye: 'MAIS HISTÓRIAS', title: 'Mais Histórias',
    stories: [
      { type: `EDUCAÇÃO`, title: 'Do campo de refugiados à universidade', description: `Após anos de escolaridade interrompida, uma jovem conseguiu uma bolsa completa para uma universidade ruandesa — tornando-se a primeira da sua família a acessar o ensino superior.` },
      { type: 'HABILIDADES DIGITAIS', title: 'A programação como caminho para o freelance', description: `Um jovem deslocado do Congo descobriu a programação em nossos workshops tecnológicos. Em seis meses conseguiu seu primeiro projeto freelance.` },
      { type: 'MENTORIA', title: `Uma mentora que mudou tudo`, description: `Uma adolescente que havia abandonado a escola foi emparelhada com uma mentora em sua comunidade. Em um ano ela se reinscreveu, melhorou suas notas e agora mentora estudantes mais jovens.` },
      { type: 'COMUNIDADE', title: 'Workshops de saúde que alcançaram 200 famílias', description: `Nossa iniciativa de saúde comunitária distribuiu kits de higiene e sessões educativas para mais de 200 famílias em dois distritos.` },
    ],
  },
}

export const OUR_TEAM_TRANSLATIONS = {
  EN: { sectionEye: 'JOIN US', title1: 'Join', title2: 'Our Team', description: 'We are always looking for passionate people to join our mission. Whether you want to volunteer, partner, or bring your professional skills — there is a place for you here.', cta: 'Join Us As A Volunteer' },
  FR: { sectionEye: 'REJOIGNEZ-NOUS', title1: 'Rejoignez', title2: `Notre Équipe`, description: `Nous cherchons toujours des personnes passionnées pour rejoindre notre mission. Que vous souhaitiez faire du bénévolat, un partenariat ou apporter vos compétences — il y a une place pour vous ici.`, cta: `Rejoignez-nous comme bénévole` },
  SW: { sectionEye: 'JIUNGE NASI', title1: 'Jiunge na', title2: 'Timu Yetu', description: 'Daima tunatafuta watu wenye shauku ya kujiunga na dhamira yetu. Iwe unataka kujitolea, kushirikiana, au kuleta ujuzi wako wa kitaalamu — kuna nafasi kwa ajili yako hapa.', cta: 'Jiunge Nasi kama Mjitolea' },
  ES: { sectionEye: 'ÚNETE A NOSOTROS', title1: `Únete a`, title2: 'Nuestro Equipo', description: `Siempre estamos buscando personas apasionadas para unirse a nuestra misión. Ya sea que quieras hacer voluntariado, asociarte o aportar tus habilidades profesionales — hay un lugar para ti aquí.`, cta: `Únete como Voluntario` },
  AR: { sectionEye: 'انضم إلينا', title1: 'انضم إلى', title2: 'فريقنا', description: 'نبحث دائماً عن أشخاص متحمسين للانضمام إلى مهمتنا. سواء أردت التطوع أو الشراكة أو تقديم مهاراتك المهنية — هناك مكان لك هنا.', cta: 'انضم إلينا كمتطوع' },
  PT: { sectionEye: 'JUNTE-SE A NÓS', title1: 'Junte-se à', title2: 'Nossa Equipe', description: `Estamos sempre procurando pessoas apaixonadas para se juntar à nossa missão. Se você quer ser voluntário, parceiro ou trazer suas habilidades profissionais — há um lugar para você aqui.`, cta: 'Junte-se como Voluntário' },
}

export const JOINUS_TRANSLATIONS = {
  EN: {
    sectionEye: 'GET INVOLVED',
    title: 'Be part of something',
    description: 'Whether you have time, money, expertise, or just a heart for youth — there is a way for you to contribute to our mission in Rwanda.',
    volunteer: 'Volunteer', volunteerDesc: 'Give your time and skills to directly support our youth programmes.',
    donor: 'Donor', donorDesc: 'Fund the work that keeps young people in school and on track.',
    partner: 'Partner', partnerDesc: 'Bring your organisation alongside ours for shared impact.',
    boardMember: 'Board Member', boardMemberDesc: 'Help govern and grow the Foundation at a strategic level.',
    formHeading: 'Tell us about yourself',
    successHeading: 'Thank you!', successMessage: 'We have received your message and will be in touch within 48 hours.',
    fullNameLabel: 'FULL NAME', fullNamePlaceholder: 'Your full name',
    emailLabel: 'EMAIL ADDRESS', emailPlaceholder: 'you@example.com',
    phoneLabel: 'PHONE NUMBER', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'We may call or WhatsApp you about your interest.',
    roleLabel: 'I WOULD LIKE TO', selectRolePlaceholder: 'Select your interest...',
    messageLabel: 'MESSAGE', optional: 'Optional',
    messagePlaceholder: 'Tell us more about how you would like to get involved...',
    messageHint: 'Optional: Any additional details about your interest or availability.',
    sendingBtn: 'Sending...', submitBtn: 'Send Message',
    privacyNote: 'We respect your privacy. Your details will not be shared.',
    errorGeneral: 'Something went wrong. Please try again.',
    errorNetwork: 'Could not reach the server. Please check your connection.',
  },
  FR: {
    sectionEye: `IMPLIQUEZ-VOUS`,
    title: 'Faites partie de quelque chose',
    description: `Que vous ayez du temps, de l'argent, de l'expertise ou simplement un cœur pour les jeunes — il y a une façon de contribuer à notre mission au Rwanda.`,
    volunteer: `Bénévole`, volunteerDesc: `Donnez votre temps et vos compétences pour soutenir directement nos programmes jeunesse.`,
    donor: 'Donateur', donorDesc: `Financez le travail qui maintient les jeunes à l'école et sur la bonne voie.`,
    partner: 'Partenaire', partnerDesc: `Associez votre organisation à la nôtre pour un impact partagé.`,
    boardMember: `Membre du conseil`, boardMemberDesc: `Aidez à gouverner et développer la Fondation à un niveau stratégique.`,
    formHeading: `Parlez-nous de vous`,
    successHeading: `Merci !`, successMessage: `Nous avons reçu votre message et vous contacterons dans les 48 heures.`,
    fullNameLabel: 'NOM COMPLET', fullNamePlaceholder: 'Votre nom complet',
    emailLabel: `ADRESSE E-MAIL`, emailPlaceholder: 'vous@exemple.com',
    phoneLabel: `NUMÉRO DE TÉLÉPHONE`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Nous pouvons vous appeler ou vous contacter via WhatsApp à propos de votre intérêt.`,
    roleLabel: `JE VOUDRAIS`, selectRolePlaceholder: `Sélectionnez votre intérêt...`,
    messageLabel: 'MESSAGE', optional: 'Facultatif',
    messagePlaceholder: `Dites-nous en plus sur la façon dont vous souhaitez vous impliquer...`,
    messageHint: `Facultatif : Tout détail supplémentaire sur votre intérêt ou disponibilité.`,
    sendingBtn: `Envoi en cours...`, submitBtn: 'Envoyer le message',
    privacyNote: `Nous respectons votre vie privée. Vos coordonnées ne seront pas partagées.`,
    errorGeneral: `Quelque chose s'est mal passé. Veuillez réessayer.`,
    errorNetwork: `Impossible d'atteindre le serveur. Vérifiez votre connexion.`,
  },
  SW: {
    sectionEye: 'SHIRIKI',
    title: 'Kuwa sehemu ya kitu',
    description: 'Iwe una muda, pesa, utaalamu, au tu moyo kwa vijana — kuna njia ya kuchangia dhamira yetu Rwanda.',
    volunteer: 'Mjitolea', volunteerDesc: 'Toa wakati na ujuzi wako kusaidia moja kwa moja programu zetu za vijana.',
    donor: 'Mchangiaji', donorDesc: 'Fadhili kazi inayoweka vijana shuleni na kwenye njia sahihi.',
    partner: 'Mshirika', partnerDesc: 'Unganisha shirika lako na letu kwa athari ya pamoja.',
    boardMember: 'Mwanabodi', boardMemberDesc: 'Saidia kusimamia na kukuza Msingi katika ngazi ya kimkakati.',
    formHeading: 'Tuambie kuhusu wewe',
    successHeading: 'Asante!', successMessage: 'Tumepokea ujumbe wako na tutawasiliana nawe ndani ya masaa 48.',
    fullNameLabel: 'JINA KAMILI', fullNamePlaceholder: 'Jina lako kamili',
    emailLabel: 'ANWANI YA BARUA PEPE', emailPlaceholder: 'wewe@mfano.com',
    phoneLabel: 'NAMBARI YA SIMU', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'Tunaweza kukupigia simu au WhatsApp kuhusu nia yako.',
    roleLabel: 'NINGEPENDA', selectRolePlaceholder: 'Chagua nia yako...',
    messageLabel: 'UJUMBE', optional: 'Hiari',
    messagePlaceholder: 'Tuambie zaidi kuhusu jinsi unavyotaka kushiriki...',
    messageHint: 'Hiari: Maelezo yoyote ya ziada kuhusu nia yako au upatikanaji.',
    sendingBtn: 'Inatuma...', submitBtn: 'Tuma Ujumbe',
    privacyNote: 'Tunaheshimu faragha yako. Maelezo yako hayatashirikiwa.',
    errorGeneral: 'Kitu kimeenda vibaya. Tafadhali jaribu tena.',
    errorNetwork: 'Haikuweza kufikia seva. Tafadhali angalia muunganisho wako.',
  },
  ES: {
    sectionEye: `INVOLÚCRATE`,
    title: 'Sé parte de algo',
    description: `Ya sea que tengas tiempo, dinero, experiencia o simplemente un corazón para los jóvenes — hay una manera de contribuir a nuestra misión en Ruanda.`,
    volunteer: 'Voluntario', volunteerDesc: `Da tu tiempo y habilidades para apoyar directamente nuestros programas juveniles.`,
    donor: 'Donante', donorDesc: `Financia el trabajo que mantiene a los jóvenes en la escuela y en el camino correcto.`,
    partner: 'Socio', partnerDesc: `Une tu organización a la nuestra para un impacto compartido.`,
    boardMember: 'Miembro de junta', boardMemberDesc: `Ayuda a gobernar y hacer crecer la Fundación a nivel estratégico.`,
    formHeading: `Cuéntanos sobre ti`,
    successHeading: `¡Gracias!`, successMessage: `Hemos recibido tu mensaje y nos pondremos en contacto en 48 horas.`,
    fullNameLabel: 'NOMBRE COMPLETO', fullNamePlaceholder: 'Tu nombre completo',
    emailLabel: 'CORREO ELECTRÓNICO', emailPlaceholder: 'tu@ejemplo.com',
    phoneLabel: `NÚMERO DE TELÉFONO`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Podemos llamarte o contactarte por WhatsApp sobre tu interés.`,
    roleLabel: `ME GUSTARÍA`, selectRolePlaceholder: 'Selecciona tu interés...',
    messageLabel: 'MENSAJE', optional: 'Opcional',
    messagePlaceholder: `Cuéntanos más sobre cómo te gustaría participar...`,
    messageHint: `Opcional: Cualquier detalle adicional sobre tu interés o disponibilidad.`,
    sendingBtn: 'Enviando...', submitBtn: 'Enviar mensaje',
    privacyNote: 'Respetamos tu privacidad. Tus datos no serán compartidos.',
    errorGeneral: 'Algo salió mal. Por favor intenta de nuevo.',
    errorNetwork: 'No se pudo llegar al servidor. Por favor verifica tu conexión.',
  },
  AR: {
    sectionEye: 'شارك معنا',
    title: 'كن جزءاً من شيء',
    description: 'سواء كان لديك وقت أو مال أو خبرة أو مجرد قلب للشباب — هناك طريقة للمساهمة في مهمتنا في رواندا.',
    volunteer: 'متطوع', volunteerDesc: 'أعطِ وقتك ومهاراتك لدعم برامج الشباب لدينا مباشرةً.',
    donor: 'متبرع', donorDesc: 'موّل العمل الذي يبقي الشباب في المدرسة وعلى المسار الصحيح.',
    partner: 'شريك', partnerDesc: 'أحضر منظمتك إلى جانب منظمتنا لتأثير مشترك.',
    boardMember: 'عضو مجلس إدارة', boardMemberDesc: 'ساعد في حوكمة المؤسسة وتنميتها على المستوى الاستراتيجي.',
    formHeading: 'أخبرنا عنك',
    successHeading: 'شكراً!', successMessage: 'لقد تلقينا رسالتك وسنتواصل معك خلال 48 ساعة.',
    fullNameLabel: 'الاسم الكامل', fullNamePlaceholder: 'اسمك الكامل',
    emailLabel: 'عنوان البريد الإلكتروني', emailPlaceholder: 'you@example.com',
    phoneLabel: 'رقم الهاتف', phonePlaceholder: '07XXXXXXXX',
    phoneHint: 'قد نتصل بك أو نتواصل معك عبر WhatsApp بشأن اهتمامك.',
    roleLabel: 'أودّ أن', selectRolePlaceholder: 'اختر اهتمامك...',
    messageLabel: 'الرسالة', optional: 'اختياري',
    messagePlaceholder: 'أخبرنا المزيد عن كيفية رغبتك في المشاركة...',
    messageHint: 'اختياري: أي تفاصيل إضافية حول اهتمامك أو توفرك.',
    sendingBtn: 'جاري الإرسال...', submitBtn: 'إرسال الرسالة',
    privacyNote: 'نحترم خصوصيتك. لن تتم مشاركة بياناتك.',
    errorGeneral: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    errorNetwork: 'تعذر الوصول إلى الخادم. يرجى التحقق من اتصالك.',
  },
  PT: {
    sectionEye: 'ENVOLVA-SE',
    title: 'Faça parte de algo',
    description: `Seja com tempo, dinheiro, experiência ou apenas um coração para os jovens — há uma maneira de contribuir para nossa missão em Ruanda.`,
    volunteer: 'Voluntário', volunteerDesc: `Dê seu tempo e habilidades para apoiar diretamente nossos programas juvenis.`,
    donor: 'Doador', donorDesc: `Financie o trabalho que mantém os jovens na escola e no caminho certo.`,
    partner: 'Parceiro', partnerDesc: `Una sua organização à nossa para um impacto compartilhado.`,
    boardMember: 'Membro do conselho', boardMemberDesc: `Ajude a governar e desenvolver a Fundação em nível estratégico.`,
    formHeading: 'Nos fale sobre você',
    successHeading: 'Obrigado!', successMessage: 'Recebemos sua mensagem e entraremos em contato em 48 horas.',
    fullNameLabel: 'NOME COMPLETO', fullNamePlaceholder: 'Seu nome completo',
    emailLabel: 'ENDEREÇO DE E-MAIL', emailPlaceholder: 'voce@exemplo.com',
    phoneLabel: `NÚMERO DE TELEFONE`, phonePlaceholder: '07XXXXXXXX',
    phoneHint: `Podemos ligar ou entrar em contato pelo WhatsApp sobre seu interesse.`,
    roleLabel: 'EU GOSTARIA DE', selectRolePlaceholder: 'Selecione seu interesse...',
    messageLabel: 'MENSAGEM', optional: 'Opcional',
    messagePlaceholder: `Conte-nos mais sobre como você gostaria de se envolver...`,
    messageHint: `Opcional: Quaisquer detalhes adicionais sobre seu interesse ou disponibilidade.`,
    sendingBtn: 'Enviando...', submitBtn: 'Enviar mensagem',
    privacyNote: 'Respeitamos sua privacidade. Seus dados não serão compartilhados.',
    errorGeneral: 'Algo deu errado. Por favor tente novamente.',
    errorNetwork: `Não foi possível alcançar o servidor. Por favor verifique sua conexão.`,
  },
}

export const LIBRARY_TRANSLATIONS = {
  EN: {
    sectionEye: 'FREE RESOURCES', title: 'Stay curious', description: 'A curated library of free books, guides, and online courses selected for youth growth, learning, and leadership.',
    searchLabel: 'Search the library', searchPlaceholder: 'Search by title, author, or topic...',
    clearSearch: 'Clear search', filterLabel: 'Filter by category',
    resultsCount: 'resources', resultsCountFiltered: 'of',
    noResults: 'No resources match your search.', noResultsHint: 'Try different keywords or clear the filters.',
    clearFilters: 'Clear filters', resourceNote: 'All resources are freely available online. Links open in a new tab.',
    allCategory: 'All', fictionCategory: 'Fiction', nonfictionCategory: 'Non-Fiction',
    educationCategory: 'Education', healthCategory: 'Health', technologyCategory: 'Technology', leadershipCategory: 'Leadership',
  },
  FR: {
    sectionEye: 'RESSOURCES GRATUITES', title: 'Restez curieux', description: `Une bibliothèque sélectionnée de livres gratuits, guides et cours en ligne sélectionnés pour la croissance, l'apprentissage et le leadership des jeunes.`,
    searchLabel: 'Rechercher dans la bibliothèque', searchPlaceholder: `Rechercher par titre, auteur ou sujet...`,
    clearSearch: 'Effacer la recherche', filterLabel: 'Filtrer par catégorie',
    resultsCount: 'ressources', resultsCountFiltered: 'sur',
    noResults: `Aucune ressource ne correspond à votre recherche.`, noResultsHint: `Essayez des mots-clés différents ou effacez les filtres.`,
    clearFilters: 'Effacer les filtres', resourceNote: `Toutes les ressources sont gratuitement disponibles en ligne. Les liens s'ouvrent dans un nouvel onglet.`,
    allCategory: 'Tous', fictionCategory: 'Fiction', nonfictionCategory: 'Non-fiction',
    educationCategory: `Éducation`, healthCategory: 'Santé', technologyCategory: 'Technologie', leadershipCategory: 'Leadership',
  },
  SW: {
    sectionEye: 'RASILIMALI ZA BURE', title: 'Kaa na udadisi', description: 'Maktaba iliyochaguliwa ya vitabu vya bure, miongozo, na kozi za mtandaoni zilizochaguliwa kwa ukuaji wa vijana, kujifunza, na uongozi.',
    searchLabel: 'Tafuta katika maktaba', searchPlaceholder: 'Tafuta kwa kichwa, mwandishi, au mada...',
    clearSearch: 'Futa utafutaji', filterLabel: 'Chuja kwa aina',
    resultsCount: 'rasilimali', resultsCountFiltered: 'kati ya',
    noResults: 'Hakuna rasilimali zinazolingana na utafutaji wako.', noResultsHint: 'Jaribu maneno tofauti ya utafutaji au futa vichujio.',
    clearFilters: 'Futa vichujio', resourceNote: 'Rasilimali zote zinapatikana bure mtandaoni. Viungo vinavyofungua katika kichupo kipya.',
    allCategory: 'Zote', fictionCategory: 'Hadithi', nonfictionCategory: 'Isiyo Hadithi',
    educationCategory: 'Elimu', healthCategory: 'Afya', technologyCategory: 'Teknolojia', leadershipCategory: 'Uongozi',
  },
  ES: {
    sectionEye: 'RECURSOS GRATUITOS', title: 'Mantente curioso', description: `Una biblioteca curada de libros gratuitos, guías y cursos en línea seleccionados para el crecimiento, aprendizaje y liderazgo juvenil.`,
    searchLabel: 'Buscar en la biblioteca', searchPlaceholder: 'Buscar por título, autor o tema...',
    clearSearch: 'Borrar búsqueda', filterLabel: 'Filtrar por categoría',
    resultsCount: 'recursos', resultsCountFiltered: 'de',
    noResults: 'Ningún recurso coincide con tu búsqueda.', noResultsHint: 'Prueba diferentes palabras clave o borra los filtros.',
    clearFilters: 'Borrar filtros', resourceNote: `Todos los recursos están disponibles gratuitamente en línea. Los enlaces se abren en una nueva pestaña.`,
    allCategory: 'Todos', fictionCategory: `Ficción`, nonfictionCategory: 'No ficción',
    educationCategory: `Educación`, healthCategory: 'Salud', technologyCategory: `Tecnología`, leadershipCategory: 'Liderazgo',
  },
  AR: {
    sectionEye: 'موارد مجانية', title: 'ابق فضولياً', description: 'مكتبة منسقة من الكتب والأدلة والدورات الإلكترونية المجانية المختارة لنمو الشباب والتعلم والقيادة.',
    searchLabel: 'البحث في المكتبة', searchPlaceholder: 'ابحث بالعنوان أو المؤلف أو الموضوع...',
    clearSearch: 'مسح البحث', filterLabel: 'تصفية حسب الفئة',
    resultsCount: 'موارد', resultsCountFiltered: 'من',
    noResults: 'لا توجد موارد تطابق بحثك.', noResultsHint: 'جرب كلمات مفتاحية مختلفة أو امسح الفلاتر.',
    clearFilters: 'مسح الفلاتر', resourceNote: 'جميع الموارد متاحة مجاناً عبر الإنترنت. الروابط تفتح في تبويب جديد.',
    allCategory: 'الكل', fictionCategory: 'خيال', nonfictionCategory: 'غير خيالي',
    educationCategory: 'التعليم', healthCategory: 'الصحة', technologyCategory: 'التكنولوجيا', leadershipCategory: 'القيادة',
  },
  PT: {
    sectionEye: 'RECURSOS GRATUITOS', title: 'Fique curioso', description: `Uma biblioteca curada de livros gratuitos, guias e cursos online selecionados para o crescimento, aprendizado e liderança juvenil.`,
    searchLabel: 'Pesquisar na biblioteca', searchPlaceholder: 'Pesquisar por título, autor ou tópico...',
    clearSearch: 'Limpar pesquisa', filterLabel: 'Filtrar por categoria',
    resultsCount: 'recursos', resultsCountFiltered: 'de',
    noResults: 'Nenhum recurso corresponde à sua pesquisa.', noResultsHint: 'Tente palavras-chave diferentes ou limpe os filtros.',
    clearFilters: 'Limpar filtros', resourceNote: `Todos os recursos estão disponíveis gratuitamente online. Os links abrem em uma nova aba.`,
    allCategory: 'Todos', fictionCategory: `Ficção`, nonfictionCategory: `Não ficção`,
    educationCategory: `Educação`, healthCategory: 'Saúde', technologyCategory: `Tecnologia`, leadershipCategory: 'Liderança',
  },
}

export const OPPORTUNITIES_TRANSLATIONS = {
  EN: {
    sectionEye: 'OPEN POSITIONS', title: 'Create impact', description: 'Explore job, internship, and volunteer opportunities with The Guard Family Foundation and our partner organizations in Rwanda.',
    filterLabel: 'Filter by type', searchLabel: 'Search opportunities', searchPlaceholder: 'Search opportunities...',
    opportunitiesCount: 'opportunities', opportunitiesCountFiltered: 'of',
    deadlineLabel: 'Deadline:', applyLabel: 'Apply for', applyBtn: 'Apply Now',
    noResults: 'No opportunities match your search.', resetFilters: 'Reset filters',
    allCategory: 'All', jobCategory: 'Job', internshipCategory: 'Internship', volunteerCategory: 'Volunteer',
  },
  FR: {
    sectionEye: 'POSTES OUVERTS', title: `Créer un impact`, description: `Explorez les opportunités d'emploi, de stage et de bénévolat avec The Guard Family Foundation et nos organisations partenaires au Rwanda.`,
    filterLabel: 'Filtrer par type', searchLabel: `Rechercher des opportunités`, searchPlaceholder: `Rechercher des opportunités...`,
    opportunitiesCount: `opportunités`, opportunitiesCountFiltered: 'sur',
    deadlineLabel: `Date limite :`, applyLabel: 'Postuler pour', applyBtn: 'Postuler maintenant',
    noResults: `Aucune opportunité ne correspond à votre recherche.`, resetFilters: `Réinitialiser les filtres`,
    allCategory: 'Tous', jobCategory: 'Emploi', internshipCategory: 'Stage', volunteerCategory: `Bénévolat`,
  },
  SW: {
    sectionEye: 'NAFASI WAZI', title: 'Unda athari', description: 'Gundua fursa za kazi, mafunzo, na ujitolea na The Guard Family Foundation na mashirika yetu ya washirika Rwanda.',
    filterLabel: 'Chuja kwa aina', searchLabel: 'Tafuta fursa', searchPlaceholder: 'Tafuta fursa...',
    opportunitiesCount: 'fursa', opportunitiesCountFiltered: 'kati ya',
    deadlineLabel: 'Tarehe ya mwisho:', applyLabel: 'Omba kwa', applyBtn: 'Omba Sasa',
    noResults: 'Hakuna fursa zinazolingana na utafutaji wako.', resetFilters: 'Weka upya vichujio',
    allCategory: 'Zote', jobCategory: 'Kazi', internshipCategory: 'Mafunzo', volunteerCategory: 'Ujitolea',
  },
  ES: {
    sectionEye: 'POSICIONES ABIERTAS', title: 'Crea impacto', description: `Explora oportunidades de empleo, pasantías y voluntariado con The Guard Family Foundation y nuestras organizaciones asociadas en Ruanda.`,
    filterLabel: 'Filtrar por tipo', searchLabel: 'Buscar oportunidades', searchPlaceholder: 'Buscar oportunidades...',
    opportunitiesCount: 'oportunidades', opportunitiesCountFiltered: 'de',
    deadlineLabel: 'Fecha límite:', applyLabel: 'Postularse para', applyBtn: 'Postularse ahora',
    noResults: 'Ninguna oportunidad coincide con tu búsqueda.', resetFilters: 'Restablecer filtros',
    allCategory: 'Todos', jobCategory: 'Empleo', internshipCategory: `Pasantía`, volunteerCategory: 'Voluntariado',
  },
  AR: {
    sectionEye: 'الوظائف المتاحة', title: 'أصنع تأثيراً', description: 'استكشف فرص العمل والتدريب والتطوع مع مؤسسة عائلة الحارس ومنظماتنا الشريكة في رواندا.',
    filterLabel: 'تصفية حسب النوع', searchLabel: 'البحث عن الفرص', searchPlaceholder: 'ابحث عن الفرص...',
    opportunitiesCount: 'فرصة', opportunitiesCountFiltered: 'من',
    deadlineLabel: 'الموعد النهائي:', applyLabel: 'قدّم لـ', applyBtn: 'قدّم الآن',
    noResults: 'لا توجد فرص تطابق بحثك.', resetFilters: 'إعادة تعيين الفلاتر',
    allCategory: 'الكل', jobCategory: 'وظيفة', internshipCategory: 'تدريب', volunteerCategory: 'تطوع',
  },
  PT: {
    sectionEye: 'VAGAS ABERTAS', title: 'Crie impacto', description: `Explore oportunidades de emprego, estágio e voluntariado com The Guard Family Foundation e nossas organizações parceiras em Ruanda.`,
    filterLabel: 'Filtrar por tipo', searchLabel: 'Pesquisar oportunidades', searchPlaceholder: 'Pesquisar oportunidades...',
    opportunitiesCount: 'oportunidades', opportunitiesCountFiltered: 'de',
    deadlineLabel: 'Prazo:', applyLabel: 'Candidatar-se para', applyBtn: 'Candidatar-se agora',
    noResults: 'Nenhuma oportunidade corresponde à sua pesquisa.', resetFilters: 'Redefinir filtros',
    allCategory: 'Todos', jobCategory: 'Emprego', internshipCategory: `Estágio`, volunteerCategory: 'Voluntariado',
  },
}

export const FAQ_TRANSLATIONS = {
  EN: {
    sectionEye: 'Frequently Asked Questions',
    title1: 'Frequently Asked',
    title2: 'Questions',
    description: 'Find detailed answers to common questions about The Guard Family Foundation, our programs, and how you can get involved in supporting youth empowerment in Rwanda.',
    contactTitle: 'Still have questions?',
    contactInfo: 'Contact us at theguardfamilyf@gmail.com or call +250 792 048 080',
    ctaTitle: 'Ready to Get Involved?',
    ctaDescription: 'Join us in our mission to empower displaced youth through education, mentorship, and community development.',
    emailButton: 'Email Us',
    whatsappButton: 'Message on WhatsApp',
    categories: [
      {
        title: 'About Us',
        questions: [
          {
            question: 'What is The Guard Family Foundation?',
            answer: `The Guard Family Foundation is a Rwanda-based nonprofit organization founded in 2022 and officially launched in January 2023. We are dedicated to empowering refugee and displaced youth through comprehensive programs that address education, skills development, economic opportunities, and community health.

Our work is rooted in the belief that every young person, regardless of their displacement status, deserves access to quality education, mentorship, and the tools needed to build a sustainable future. We operate primarily in Rwanda's refugee-hosting communities, working directly with youth who have fled conflict, persecution, or economic hardship from neighboring countries.

Since our founding, we've served hundreds of young people through our integrated approach that combines immediate support with long-term development strategies. Our programs are designed to not only meet immediate needs but also build resilience, foster leadership, and create pathways to economic independence and social integration.`
          },
          {
            question: 'What is our mission and vision?',
            answer: `Our mission is to empower displaced youth in Rwanda by providing comprehensive support that addresses their educational, economic, and social needs. We believe that with the right resources and opportunities, refugee youth can become leaders, innovators, and active contributors to their communities and the broader society.

Our vision is a Rwanda—and indeed an Africa—where every displaced young person has equal access to quality education, digital skills, mentorship, and economic opportunities. We envision a future where displacement is not a barrier to success, but rather a chapter in a story of resilience, growth, and achievement.

We work toward this vision through evidence-based programs that are culturally sensitive, locally driven, and scalable. Our approach recognizes that sustainable change requires addressing root causes while building on the strengths and aspirations of the youth we serve. Every program we develop is designed with long-term impact in mind, creating ripple effects that benefit not just individual youth, but their families and communities as well.`
          },
          {
            question: 'What are our core values?',
            answer: `At The Guard Family Foundation, our work is guided by four core values that shape everything we do: inclusion and belonging, transparency and accountability, local partnership, and dignity.

Inclusion and belonging means we believe every young person matters, regardless of their background, displacement status, or circumstances. We create welcoming spaces where all youth feel valued and have equal opportunities to participate and succeed.

Transparency and accountability are fundamental to our operations. We maintain open communication with our stakeholders, provide regular impact reports, and ensure that every dollar donated is used effectively and efficiently to serve our mission.

Local partnership reflects our commitment to working collaboratively with Rwandan communities, NGOs, and institutions. We believe that sustainable solutions come from deep understanding of local contexts and strong relationships with community stakeholders.

Finally, dignity guides how we interact with everyone we serve. We treat all youth with respect, recognizing their inherent worth and potential, and ensuring that our programs empower rather than create dependency.`
          },
          {
            question: 'When was the foundation founded?',
            answer: `The Guard Family Foundation was founded in 2022 with a clear vision to address the growing needs of displaced youth in Rwanda. Our official launch took place in January 2023, marking the beginning of our active operations and program implementation.

The timing of our founding reflects a critical moment in Rwanda's development and the increasing recognition of the potential of refugee youth as contributors to national development. Rwanda has become a global leader in refugee inclusion, hosting one of the highest numbers of refugees per capita in Africa, and our foundation was established to support this progressive approach.

Since our launch, we've rapidly expanded our programs and impact. What began as a small initiative has grown into a comprehensive organization serving hundreds of youth across multiple communities. Our growth has been driven by the clear need we address and the measurable impact we've achieved in transforming young lives.

Looking ahead, we continue to build on our foundation year by year, learning from our experiences and scaling successful programs to reach more youth in need.`
          },
          {
            question: 'Where is the foundation based?',
            answer: `We are proudly based in Kigali, Rwanda's vibrant and rapidly developing capital city. Kigali serves as our operational headquarters, where our core team works and our administrative functions are coordinated. However, our impact extends far beyond the capital to refugee-hosting communities throughout Rwanda.

Rwanda's strategic location in East Africa and its stable, progressive governance make it an ideal base for our work. The country's commitment to innovation, education, and inclusive development aligns perfectly with our mission to empower displaced youth.

Our programs operate in various locations across Rwanda, focusing on areas with significant refugee populations. We work directly in these communities, ensuring our services are accessible and culturally appropriate. While our physical presence is concentrated in certain areas, our digital programs and partnerships extend our reach nationally and even internationally.

Being based in Rwanda allows us to maintain close connections with local communities, government agencies, and partner organizations, ensuring our work is responsive to real needs and aligned with national development priorities.`
          },
          {
            question: 'Who leads the foundation?',
            answer: `The Guard Family Foundation is led by a dedicated team of professionals with extensive experience in humanitarian work, youth development, and community organizing. Our leadership brings together Rwandan and international expertise, combining deep local knowledge with global perspectives on refugee inclusion and youth empowerment.

Our executive team includes experienced development professionals who have worked extensively with displaced populations across Africa. They bring technical expertise in program design, monitoring and evaluation, and partnership development. Our leadership is committed to transparency, accountability, and continuous learning.

We also benefit from a board of advisors that includes experts in education, technology, and social entrepreneurship. These advisors provide strategic guidance and help us stay at the forefront of best practices in our field.

What unites our leadership is a shared passion for our mission and a deep understanding of the challenges faced by displaced youth. Our team operates with humility, recognizing that the youth we serve are the true experts in their own lives and aspirations.`
          },
          {
            question: 'How is the foundation funded?',
            answer: `The Guard Family Foundation is funded through a combination of individual donations, corporate partnerships, foundation grants, and community contributions. We maintain financial transparency and provide regular reports to our donors and stakeholders about how funds are used.

Individual donors form the backbone of our support, with many choosing to become monthly contributors to provide predictable funding for our programs. We also work with corporate partners who support our work through employee volunteer programs, skills-based volunteering, and financial contributions.

Foundation grants from international donors help us scale our most impactful programs and pilot innovative approaches. We are grateful for the trust these organizations place in our work and their commitment to refugee inclusion.

Community contributions, including in-kind donations and local partnerships, also play an important role in sustaining our operations. We believe in building local ownership and ensuring that our work benefits both refugee and host communities.

All funding decisions prioritize program impact and sustainability, ensuring that every dollar contributes to meaningful change in young people's lives.`
          },
          {
            question: 'What makes us different from other organizations?',
            answer: `What sets The Guard Family Foundation apart is our holistic, youth-centered approach that combines immediate support with long-term development strategies. We don't just address symptoms; we work to build sustainable solutions that empower youth to become self-sufficient leaders in their communities.

Our deep integration with local Rwandan communities ensures that our programs are culturally appropriate and responsive to real needs. We work closely with local partners, understanding that sustainable change requires local ownership and strong community relationships.

We prioritize digital inclusion and skills development, recognizing that in today's world, access to technology and digital literacy are essential for economic participation. Our upcoming Nobel Tech Cafe represents our commitment to equipping youth with 21st-century skills.

Finally, our commitment to dignity and empowerment means we design programs that build confidence, foster leadership, and create opportunities rather than dependency. We measure success not just by the services we provide, but by the extent to which youth are able to take control of their futures.`
          },
          {
            question: 'How do we measure our impact?',
            answer: `We measure our impact through a comprehensive monitoring and evaluation framework that tracks both quantitative and qualitative outcomes. Our approach recognizes that true change goes beyond numbers to include personal growth, community integration, and long-term sustainability.

Quantitatively, we track metrics such as the number of youth served, educational outcomes, employment rates, and program completion rates. We use standardized tools to measure skill development, confidence levels, and economic indicators.

Qualitatively, we collect stories and testimonials from the youth we serve, documenting personal transformations and community impact. Regular feedback sessions help us understand what's working and where we can improve.

We conduct annual impact assessments and share detailed reports with our donors, partners, and the communities we serve. These reports include case studies, success stories, and data-driven analysis of our effectiveness.

Ultimately, our impact is measured by the extent to which youth are able to build stable, fulfilling lives and contribute positively to their communities. We celebrate both individual achievements and broader systemic changes that create more inclusive societies.`
          },
          {
            question: 'What is our long-term vision?',
            answer: `Our long-term vision is a world where displacement is not a barrier to opportunity, but rather a chapter in a story of resilience and achievement. We envision a Rwanda—and an Africa—where every young person, regardless of their background or displacement status, has access to quality education, digital skills, mentorship, and economic opportunities.

We see ourselves as part of a broader movement toward refugee inclusion and youth empowerment. Our goal is to contribute to systemic change that addresses the root causes of displacement while supporting those who are already affected.

In the coming years, we plan to expand our Nobel Tech Cafe model across Rwanda and potentially other countries, creating a network of digital inclusion hubs. We aim to influence policy and practice in refugee education and youth development, sharing our learnings with other organizations and governments.

Ultimately, we envision a future where the youth we serve become leaders, innovators, and change-makers in their communities and beyond. Our success will be measured not just by the lives we transform, but by the ripple effects that create more just and inclusive societies for everyone.`
          }
        ]
      },
      {
        title: 'Programs & Services',
        questions: [
          {
            question: 'What programs do you offer?',
            answer: `The Guard Family Foundation offers a comprehensive suite of interconnected programs designed to address the multifaceted needs of displaced youth. Our flagship Youth Mentorship Program connects experienced professionals with young people, providing guidance on career development, life skills, and personal growth through one-on-one mentoring and group workshops.

Our Education & Scholarships Program breaks down financial barriers to learning by providing direct scholarship support and connecting youth to national and international funding opportunities. We offer academic counseling and support services to help students succeed in secondary and higher education.

The Community Health & Hygiene Program addresses the often-overlooked health challenges in refugee communities through health education workshops, distribution of essential hygiene supplies, and partnerships with local health facilities to ensure access to medical care.

Our Livelihood Training Program equips young people with practical skills for economic independence, offering vocational training in trades and agriculture, as well as business development workshops to prepare youth for sustainable employment and entrepreneurship.

Finally, our Free Library serves as a community hub for self-directed learning, stocked with educational materials, books, and digital resources that support academic success and personal development.`
          },
          {
            question: 'How does the mentorship program work?',
            answer: `Our Youth Mentorship Program is designed to provide personalized guidance and support to help young people navigate their educational and professional journeys. We carefully match mentors and mentees based on interests, goals, and backgrounds to ensure meaningful connections.

Mentors are experienced professionals from various fields who volunteer their time to share knowledge, provide career advice, and offer emotional support. Our program includes both one-on-one mentoring sessions and group workshops on topics like resume building, interview skills, and personal development.

We provide training and support for both mentors and mentees to ensure productive relationships. Regular check-ins and program coordinators help facilitate communication and address any challenges that arise.

The program extends beyond career guidance to include life skills development, confidence building, and leadership training. Many of our mentees go on to become mentors themselves, creating a sustainable cycle of support within their communities.

Success stories from our mentorship program demonstrate how these relationships can transform lives, opening doors to educational opportunities, internships, and professional networks that might otherwise be inaccessible.`
          },
          {
            question: 'What educational support do you provide?',
            answer: `Our Education & Scholarships Program is comprehensive, addressing both immediate and long-term educational needs of displaced youth. We provide direct financial support for school fees, uniforms, and learning materials for students who cannot afford these essentials.

Beyond financial aid, we offer academic counseling and tutoring services to help students overcome learning gaps and build study skills. Our educational advisors work with youth to develop personalized learning plans and connect them with appropriate educational pathways.

We maintain an active scholarships database and help youth apply for national and international funding opportunities. Our team provides application support, including essay writing assistance and interview preparation.

For youth who have missed significant schooling due to displacement, we offer catch-up programs and alternative learning pathways. We also provide information and guidance about university admissions, vocational training options, and certification programs.

Our educational support extends to families, helping parents understand the importance of education and how to support their children's learning at home. We believe that education is transformative and work tirelessly to ensure every young person has access to quality learning opportunities.`
          },
          {
            question: 'How do you support health and well-being?',
            answer: `Health and well-being are fundamental to our holistic approach to youth empowerment. Our Community Health & Hygiene Program addresses both physical and mental health needs in refugee communities, where access to healthcare can be limited.

We conduct regular health education workshops covering topics like nutrition, hygiene, reproductive health, and disease prevention. These sessions are culturally sensitive and delivered by trained health educators who understand the unique challenges faced by displaced populations.

Mental health support is a key component of our program. We provide counseling services and support groups where youth can discuss trauma, stress, and adjustment challenges in a safe, confidential environment.

We distribute essential hygiene supplies and work with local health facilities to ensure youth have access to medical care. Our partnerships with healthcare providers help us identify and address health issues early.

Beyond direct health services, we promote overall well-being through sports, recreational activities, and community building events. We believe that healthy, supported youth are better able to engage in education and skills development.

Our health programs also include family support components, recognizing that parental well-being directly impacts children's development and success.`
          },
          {
            question: 'What livelihood training do you offer?',
            answer: `Our Livelihood Training Program is designed to equip young people with practical skills and knowledge for economic independence and sustainable employment. We offer vocational training in high-demand trades such as carpentry, tailoring, electrical work, and agriculture.

Business development workshops teach entrepreneurship skills, including business planning, marketing, and financial management. Participants learn how to start and manage small businesses, with many going on to establish successful enterprises.

Digital skills training prepares youth for the modern economy, covering computer literacy, basic coding, and online freelancing. We also provide training in customer service, communication skills, and workplace readiness.

Our training programs include both theoretical learning and hands-on practice. We partner with local businesses and organizations to provide real-world experience through internships and apprenticeships.

We offer career counseling and job placement assistance, helping youth identify suitable employment opportunities and navigate the job market. Our success is measured not just by skills acquired, but by sustainable employment and economic stability achieved.

The program also addresses soft skills development, including time management, teamwork, and professional communication, ensuring youth are well-rounded and ready for the workplace.`
          },
          {
            question: 'What is the Free Library program?',
            answer: `Our Free Library is more than just a collection of books—it's a vibrant community hub for learning and personal development. Located in accessible community spaces, the library provides free access to educational materials, books, and digital resources for youth and their families.

The library collection includes textbooks, reference materials, fiction, and educational games, all carefully selected to support academic success and personal growth. We regularly update our collection based on community needs and feedback.

Digital resources include computers, internet access, and educational software. Youth can use these facilities for research, online learning, and digital skills development.

The library hosts regular reading groups, study sessions, and educational workshops. Our librarians provide guidance and support, helping youth develop research skills and a love of learning.

Beyond academics, the library serves as a safe space for youth to gather, socialize, and build community. Many of our programs, including mentorship sessions and workshops, are held in the library space.

We believe that access to knowledge is transformative, and our Free Library program ensures that every young person, regardless of their circumstances, has the opportunity to learn and grow.`
          },
          {
            question: 'How do you ensure program quality?',
            answer: `Quality assurance is fundamental to everything we do at The Guard Family Foundation. We maintain rigorous standards through comprehensive monitoring and evaluation systems that track program effectiveness and impact.

Each program has clearly defined objectives, measurable outcomes, and evaluation criteria. We use both quantitative metrics (like completion rates and skill assessments) and qualitative feedback (through surveys and focus groups) to assess our work.

Regular program reviews and stakeholder consultations help us identify areas for improvement and ensure our services remain relevant and effective. We adapt our approaches based on evidence and community input.

Our team undergoes continuous professional development, staying current with best practices in youth development, education, and humanitarian work. We participate in learning networks and collaborate with other organizations to share knowledge and improve our methods.

Participant feedback is central to our quality assurance process. We regularly survey youth, mentors, and community members to understand their experiences and gather suggestions for improvement.

Finally, we maintain transparency by sharing impact reports and evaluation findings with our donors, partners, and the communities we serve, demonstrating our commitment to accountability and continuous improvement.`
          },
          {
            question: 'How can youth access your programs?',
            answer: `Accessing our programs is designed to be as straightforward as possible for the youth we serve. We work directly in refugee-hosting communities, maintaining a physical presence that makes our services easily accessible.

Youth can learn about our programs through community outreach, word-of-mouth, and partnerships with local organizations. We also maintain an online presence where interested youth can find information about our services.

For most programs, participation begins with an intake process where we assess needs, interests, and goals. This helps us provide personalized support and ensure youth are placed in programs that best match their aspirations.

We offer flexible scheduling to accommodate school, work, and family commitments. Many of our programs include transportation support or are held in community locations to reduce barriers to participation.

Language support is available for youth who speak different languages, ensuring that communication barriers don't prevent access to our services.

Our community mobilizers work directly in neighborhoods to identify and encourage participation from youth who might not otherwise seek out our services. We believe that every young person deserves the opportunity to benefit from our programs, and we work actively to reach those who need us most.`
          }
        ]
      },
      {
        title: 'How to Help',
        questions: [
          {
            question: 'How can I donate to support your work?',
            answer: `Your financial support makes a tangible difference in the lives of displaced youth in Rwanda. We accept donations through MTN MoMo, Rwanda's most popular and secure mobile payment system. Simply send your donation to +250 792 048 080 - The Guard Family Foundation, and you'll receive an immediate confirmation SMS.

Beyond one-time donations, we encourage monthly giving, which provides predictable funding for our programs and allows us to plan more effectively. Monthly donors receive regular impact updates and have the satisfaction of knowing their support creates lasting change.

We also welcome in-kind donations, such as educational materials, computers, or hygiene supplies. If you're interested in donating goods, please contact us to discuss logistics and current needs.

Corporate partnerships are another way to support our work. Companies can engage through employee volunteer programs, matching gift programs, or cause-related marketing initiatives.

All donations are tax-deductible where applicable, and we provide detailed receipts and impact reports. Your generosity supports everything from scholarship funding and mentorship programs to community health initiatives and the development of Nobel Tech Cafe.`
          },
          {
            question: 'What volunteer opportunities are available?',
            answer: `Volunteering with The Guard Family Foundation offers meaningful ways to contribute to youth empowerment in Rwanda. We welcome volunteers with diverse skills and backgrounds who are passionate about education, youth development, and refugee inclusion.

Our most in-demand volunteer roles include professional mentors who provide career guidance and life skills support to young people. We also need volunteers for tutoring, teaching digital skills, and facilitating workshops.

Community mobilizers help us reach more youth and organize local events. Administrative volunteers support our operations through tasks like data entry, communications, and event planning.

We offer both short-term and long-term volunteer opportunities, with flexible commitments to accommodate different schedules. International volunteers can participate remotely or through in-country placements.

All volunteers receive orientation and training to ensure they can contribute effectively. We provide ongoing support and create opportunities for volunteers to learn about Rwandan culture and the refugee experience.

Volunteering with us not only supports our mission but also provides volunteers with cross-cultural experiences, professional development, and the satisfaction of making a real difference in young people's lives.`
          },
          {
            question: 'How can I become a mentor?',
            answer: `Becoming a mentor with The Guard Family Foundation is a rewarding way to share your knowledge and experience while making a lasting impact on a young person's life. Our mentorship program connects experienced professionals with refugee and displaced youth seeking guidance in education and career development.

To become a mentor, you'll need to complete our application process, which includes sharing your professional background, interests, and availability. We look for mentors who are committed, culturally sensitive, and willing to build long-term relationships.

Once accepted, you'll receive comprehensive training on mentoring best practices, cultural awareness, and the unique challenges faced by displaced youth. We carefully match mentors with mentees based on shared interests, goals, and backgrounds.

Mentoring sessions can be conducted in person or virtually, depending on location and preference. We provide resources and support to help you navigate the mentoring relationship successfully.

Many of our mentors find the experience transformative, gaining new perspectives on global issues while developing their own leadership and communication skills. The relationships often extend beyond the formal program, creating lasting connections between mentors and mentees.

If you're interested in mentoring, we encourage you to apply and join our community of changemakers.`
          },
          {
            question: 'Can I volunteer remotely?',
            answer: `Yes, we offer several remote volunteering opportunities that allow you to contribute to our mission from anywhere in the world. Remote volunteering is particularly valuable for professionals with specialized skills who cannot travel to Rwanda.

Remote mentors can provide career guidance, resume review, and interview preparation through video calls and email. Online tutors can support youth with academic subjects or digital skills development.

We also need remote volunteers for content creation, such as developing educational materials, creating online resources, or managing our social media presence. Technical volunteers can help with website development, data analysis, or digital tool implementation.

Translation and interpretation services are another important remote volunteering opportunity, helping us communicate effectively with our multilingual community.

Remote volunteers typically commit 5-10 hours per month, with flexible scheduling. We provide training, resources, and regular check-ins to ensure you can contribute effectively.

The beauty of remote volunteering is that it allows people from diverse backgrounds and locations to support our work, creating a truly global community dedicated to youth empowerment in Rwanda.`
          },
          {
            question: 'How can my organization partner with you?',
            answer: `Organizational partnerships are essential to scaling our impact and creating sustainable change for displaced youth. We welcome partnerships with corporations, foundations, NGOs, educational institutions, and government agencies that share our commitment to refugee inclusion and youth development.

Corporate partners can engage through employee volunteer programs, where staff provide professional mentoring or skills training. Matching gift programs and cause-related marketing initiatives also allow companies to amplify their social impact.

Foundations and grant-making organizations can support our work through financial contributions, enabling us to expand successful programs and pilot innovative approaches.

NGO partnerships allow us to coordinate services, share resources, and avoid duplication of efforts. We particularly value partnerships with organizations working in education, health, and livelihood development.

Educational institutions can partner through student exchange programs, research collaborations, or by providing facilities for our programs.

Government partnerships help align our work with national development priorities and ensure our programs complement existing social services.

All partnerships begin with a conversation about shared goals and mutual benefits. We work collaboratively to develop partnership agreements that maximize impact and ensure accountability.`
          },
          {
            question: 'What in-kind donations do you need?',
            answer: `In-kind donations are a vital part of our operations, helping us stretch our resources further and provide more comprehensive support to the youth we serve. We always need educational materials, including textbooks, notebooks, pens, and backpacks for students.

Computer equipment and digital devices are particularly valuable as we expand our technology programs. Laptops, tablets, and even smartphones can make a significant difference in digital literacy training.

Hygiene and health supplies, such as soap, toothpaste, sanitary products, and first aid kits, support our community health programs and help maintain basic standards of living.

Sports equipment and recreational items contribute to youth well-being and community building. Books, games, and art supplies for our Free Library are always appreciated.

Professional services donated by companies, such as accounting, legal, or marketing expertise, help us operate more efficiently and effectively.

We also welcome donations of office supplies, furniture, and equipment that support our day-to-day operations.

Before donating items, please contact us to discuss current needs, shipping logistics, and how best to ensure your donation reaches those who need it most. We provide tax receipts for in-kind donations where applicable.`
          }
        ]
      },
      {
        title: 'Nobel Tech Cafe',
        questions: [
          {
            question: 'What is Nobel Tech Cafe?',
            answer: `Nobel Tech Cafe represents our ambitious vision for digital inclusion and youth empowerment in Rwanda. This innovative technology hub will serve as a comprehensive center where displaced youth can access cutting-edge technology, develop essential digital skills, and discover pathways to economic independence in the global digital economy.

The cafe will feature modern computer labs, high-speed internet access, and dedicated learning spaces equipped with the latest software and development tools. Our experienced instructors will guide youth through structured learning programs covering coding, web development, digital design, and data analysis.

What makes Nobel Tech Cafe unique is our holistic approach that combines technical training with career development and entrepreneurship support. Youth will learn not just how to code, but how to build portfolios, network with potential employers, and launch digital businesses.

The space will also serve as a community hub where youth can collaborate on projects, attend workshops, and connect with mentors from the tech industry. We envision Nobel Tech Cafe becoming a model for digital inclusion across Africa, proving that with access to technology and quality training, displaced youth can become leaders in the global tech sector.

Currently in the planning and fundraising phase, Nobel Tech Cafe represents our commitment to preparing youth for 21st-century careers and ensuring that no one is left behind in the digital revolution.`
          },
          {
            question: 'What skills will youth learn at Nobel Tech Cafe?',
            answer: `Nobel Tech Cafe will offer comprehensive digital skills training designed to prepare youth for careers in technology and equip them with tools for economic independence. Our curriculum covers fundamental computer literacy, including operating systems, file management, and internet navigation.

Youth will learn programming languages such as Python, JavaScript, and HTML/CSS, gaining the ability to build websites, mobile applications, and software solutions. Web development courses will cover both front-end and back-end technologies, preparing students for full-stack development roles.

Digital design skills will include graphic design, user interface design, and video editing using industry-standard tools. Data analysis and visualization courses will teach youth how to work with data, create compelling presentations, and make data-driven decisions.

Entrepreneurship training will complement technical skills, teaching youth how to identify market opportunities, develop business plans, and launch digital startups. Online freelancing courses will prepare youth for remote work opportunities on global platforms.

Soft skills development will include digital communication, project management, and professional presentation skills. Our instructors will also provide guidance on building professional portfolios and navigating online job markets.

The curriculum is designed to be progressive, starting with foundational skills and building to advanced topics. Regular assessments and project-based learning ensure that youth can apply their skills in real-world contexts.`
          },
          {
            question: 'How will Nobel Tech Cafe help with job placement?',
            answer: `Job placement and career development are integral components of Nobel Tech Cafe's mission. We recognize that skills training alone is not enough—youth need support in transitioning from learning to employment.

Our career services team will work with youth to build professional portfolios showcasing their projects and achievements. We'll provide training in resume writing, LinkedIn optimization, and professional networking.

Partnerships with tech companies, both in Rwanda and internationally, will create internship and apprenticeship opportunities. We'll facilitate connections between trained youth and potential employers, organizing job fairs and recruitment events.

Remote work preparation is a key focus, with courses on freelancing platforms, international job markets, and virtual collaboration tools. Many of our graduates will find opportunities working for global companies from Rwanda.

We'll also support youth in starting their own digital businesses, providing mentorship and access to incubation programs. Success stories from our entrepreneurship track will inspire others and demonstrate viable career paths.

Regular career counseling sessions will help youth identify their strengths, set goals, and navigate their professional journeys. Our ultimate goal is not just employment, but meaningful careers that provide financial stability and personal fulfillment.

Tracking employment outcomes and maintaining relationships with graduates will allow us to continuously improve our job placement services and expand our professional network.`
          },
          {
            question: 'When will Nobel Tech Cafe open?',
            answer: `Nobel Tech Cafe is currently in the development and fundraising phase, with an anticipated opening in the coming year. Our team is working diligently to secure the necessary funding, partnerships, and resources to bring this vision to life.

The timeline for opening depends on several factors, including fundraising progress, partnership development, and facility preparation. We're actively seeking donations, grants, and corporate sponsorships to accelerate our timeline.

Once funding is secured, we'll begin the facility setup, equipment procurement, and curriculum development. Our experienced team will oversee the construction and outfitting of the space to meet international standards for technology education.

Staff recruitment and training will follow, ensuring we have qualified instructors and support personnel ready for launch. We'll also conduct community outreach to build excitement and ensure youth are prepared to take advantage of the new opportunities.

While we work toward the full opening, we're already offering some digital skills training through our existing programs. This allows us to test approaches and build demand for the comprehensive services Nobel Tech Cafe will provide.

We appreciate the patience of our community as we work to create this transformative resource. The opening of Nobel Tech Cafe will mark a significant milestone in our mission to empower displaced youth through technology and innovation.`
          },
          {
            question: 'How can I support Nobel Tech Cafe?',
            answer: `There are many ways to support the development of Nobel Tech Cafe and ensure its success in empowering displaced youth. Financial donations are crucial for covering construction, equipment, and operational costs. Your contribution will directly fund the technology infrastructure and educational programs that will transform young lives.

Technology donations are particularly valuable—computers, software licenses, servers, and networking equipment can significantly reduce our startup costs. If you have access to surplus or upgraded tech equipment, please consider donating it to our cause.

Corporate partnerships can provide not just funding, but also expertise, mentorship, and job opportunities for our students. Tech companies can sponsor specific programs or equipment, gaining visibility while supporting a worthy cause.

Volunteer instructors and mentors from the technology field are essential for delivering high-quality education. If you have technical expertise, consider volunteering your time to teach courses or provide career guidance.

Advocacy and awareness-raising help us reach more potential supporters. Share our story with your networks and encourage others to get involved.

Finally, spreading the word about Nobel Tech Cafe and our mission helps build community support and excitement. Every person who learns about our work becomes a potential advocate for digital inclusion in Rwanda.

Your support, in any form, brings us closer to opening Nobel Tech Cafe and creating a brighter future for displaced youth through technology and education.`
          }
        ]
      },
      {
        title: 'For Youth',
        questions: [
          {
            question: 'Who can join The Guard Family Foundation programs?',
            answer: `Our programs are open to refugee and displaced youth aged 15-35 who are committed to personal growth and community development. We serve young people who have fled conflict, persecution, or economic hardship from neighboring countries and are now rebuilding their lives in Rwanda.

We also welcome vulnerable Rwandan youth facing similar challenges, including economic disadvantage, limited access to quality education, and lack of mentorship. Our inclusive approach ensures that both refugee and local youth benefit from our services.

There are no strict eligibility criteria beyond age and a willingness to participate. We believe that every young person has potential and deserves access to opportunities for growth and development.

Youth can join our programs regardless of their current educational or employment status. Whether you're in school, seeking employment, or developing new skills, our programs are designed to meet you where you are and support your journey forward.

Language is not a barrier—we provide support in multiple languages and work with interpreters when needed. Our community mobilizers actively reach out to youth who might not otherwise know about our services.

We encourage applications from young people who are motivated to learn, grow, and contribute to their communities. Our programs are most effective for those who are ready to commit to their personal development and engage actively in the learning process.`
          },
          {
            question: 'How do I apply for programs?',
            answer: `Applying for our programs is straightforward and designed to be accessible for all youth. The first step is to contact us through our community outreach or visit one of our program locations. Our friendly staff will guide you through the process and answer any questions.

For most programs, you'll complete a simple application form that asks about your background, interests, goals, and availability. This helps us understand your needs and match you with the most appropriate services.

Some programs, like our mentorship initiative, involve an interview process to ensure good matches between youth and mentors. Don't worry—this is a supportive conversation, not a formal examination.

We also offer walk-in registration for many of our services. If you're interested in joining a workshop or accessing our Free Library, you can simply visit during operating hours.

For youth who prefer digital communication, we accept applications through email or our online forms. Our team responds promptly and provides guidance throughout the application process.

Once accepted, you'll receive an orientation session to help you get started and make the most of your participation. We believe that the application process should be encouraging, not intimidating, and we're here to support you every step of the way.`
          },
          {
            question: 'What if I missed school due to displacement?',
            answer: `Many of the youth we serve have experienced interrupted education due to displacement, and we have specialized programs to help you catch up and continue your learning journey. Our Education Support Program includes catch-up courses and alternative learning pathways designed specifically for youth who have missed schooling.

We offer individualized learning plans that assess your current knowledge and create a personalized path forward. Whether you need to complete primary education, prepare for secondary school, or develop vocational skills, we can help.

Our tutors and educators work with you at your own pace, providing the support and encouragement you need to succeed. We understand that catching up can be challenging, and our approach is patient and supportive.

For youth interested in higher education, we provide guidance on university admissions, scholarship applications, and alternative certification programs. Many universities recognize the resilience and life experience of displaced youth.

We also offer life skills and practical knowledge that complement formal education. These skills are valuable for employment and personal development, even if traditional schooling pathways aren't immediately available.

Remember, it's never too late to continue your education. Many of our participants successfully return to formal schooling or pursue vocational training after participating in our programs. We're here to support you every step of the way.`
          },
          {
            question: 'How can I get a scholarship?',
            answer: `Securing educational funding is a key focus of our work, and we help youth access scholarships through multiple pathways. Our Scholarships Program maintains a comprehensive database of opportunities from Rwandan institutions, international organizations, and private foundations.

We provide personalized guidance to help you identify scholarships that match your background, field of study, and career goals. Our team assists with application processes, including essay writing, recommendation letters, and interview preparation.

Many scholarships are specifically designed for refugee and displaced youth, recognizing the additional challenges you may face. We help you navigate these opportunities and present your story effectively.

Beyond direct scholarships, we connect youth with sponsors who provide ongoing financial support for education and living expenses. These relationships often extend beyond financial aid to include mentorship and career guidance.

We also help youth explore alternative funding options, such as work-study programs, part-time employment, and community support networks.

Success in securing scholarships often comes down to persistence and presentation. Our advisors work with you to build compelling applications that highlight your resilience, aspirations, and potential contributions to your community.

Remember that scholarships are competitive, and while we can't guarantee outcomes, we provide the tools and support to maximize your chances of success. Many of our participants have gone on to receive significant scholarship funding for their education.`
          },
          {
            question: 'What career support do you offer?',
            answer: `Career development is central to our mission of empowering youth for economic independence. Our comprehensive career support includes personal career counseling to help you identify your interests, strengths, and goals.

We offer resume writing and job application assistance, teaching you how to present your skills and experience effectively. Interview preparation workshops build your confidence and communication skills for job interviews.

Our professional network provides connections to employers, internships, and job opportunities. We organize job fairs and recruitment events where you can meet potential employers and learn about available positions.

Skills training programs prepare you for in-demand careers through vocational courses and digital literacy training. Our upcoming Nobel Tech Cafe will provide advanced technology skills for careers in the digital economy.

Entrepreneurship support helps youth who want to start their own businesses, with training in business planning, marketing, and financial management.

We also provide ongoing career guidance, helping you navigate workplace challenges and plan for long-term professional growth.

Our success is measured by the employment and economic stability our participants achieve. Many youth transition from our programs to sustainable careers that provide financial security and personal fulfillment.`
          },
          {
            question: 'How do I stay connected with the community?',
            answer: `Building and maintaining community connections is essential for your ongoing development and support. Our programs are designed to foster lasting relationships and create networks of support that extend beyond formal program participation.

Regular community events, workshops, and social gatherings provide opportunities to connect with other youth facing similar challenges and experiences. These events build a sense of belonging and mutual support.

Our alumni network keeps graduates connected, providing ongoing mentorship, job opportunities, and peer support. Many of our participants find lifelong friends and professional contacts through our community.

Online platforms and social media groups allow youth to stay connected even after moving or changing circumstances. We facilitate these digital communities to maintain support networks.

Community leaders and mentors often become long-term supporters, providing guidance and opportunities well beyond the formal program period.

We also encourage youth to give back to the community through volunteer opportunities, creating a cycle of support where today's participants become tomorrow's leaders and mentors.

Staying connected with our community provides not just practical support, but also a sense of belonging and purpose. We believe that strong community ties are essential for long-term success and well-being.`
          }
        ]
      }
    ]
  },
}
