import React, { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { COOKIE_TRANSLATIONS } from '../i18n/translations'
import { X } from 'lucide-react'

const STORAGE_KEY = 'cookie-preference'

const MODAL_CONTENT = {
  EN: {
    terms: {
      title: 'Terms of Use',
      content: `These are the Terms of Use for The Guard Family Foundation website. By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. The Guard Family Foundation is a nonprofit organization registered in Rwanda. The content on our website is provided for informational purposes only. We are committed to transparency and accountability in all our operations. All content, including text, graphics, logos, and images, is the property of The Guard Family Foundation or its content suppliers and is protected by international copyright laws. Unauthorized reproduction or distribution is prohibited. Users agree to use this website only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the website. Prohibited behavior includes harassing or causing distress or inconvenience to any person, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within our website. The Guard Family Foundation is committed to serving youth, refugees, and displaced persons in Rwanda with programs in education, health, livelihood, and digital skills.`,
    },
    privacy: {
      title: 'Privacy Policy',
      content: `We respect your privacy and are committed to protecting your personal data. We collect minimal information through our forms — only what is necessary to respond to your inquiries or process your application. Data we collect includes: your name, email address, and phone number when you submit forms for contact, volunteering, or donations. We do NOT sell, trade, or share your personal data with third parties. Your information is used only to: respond to your inquiries, process volunteer applications, send newsletters (only if you opt-in), or process donations. Your data is stored securely on Supabase and is protected by industry-standard security measures. You have the right to access, update, or delete your personal data. For any requests regarding your data, privacy concerns, or to opt-out of communications, please contact us at theguardfamilyf@gmail.com. We may update this privacy policy periodically. Continued use of our website constitutes your acceptance of any changes.`,
    },
  },
  FR: {
    terms: {
      title: 'Conditions d\'utilisation',
      content: `Voici les conditions d'utilisation du site Web de The Guard Family Foundation. En utilisant ce site, vous acceptez et vous engagez à respecter les termes et dispositions de cet accord. The Guard Family Foundation est une organisation à but non lucratif enregistrée au Rwanda. Le contenu de notre site est fourni à titre informatif uniquement. Nous nous engageons à la transparence et à la responsabilité dans toutes nos opérations. Tout contenu, y compris les textes, graphiques, logos et images, est la propriété de The Guard Family Foundation ou de ses fournisseurs de contenu et est protégé par les lois internationales sur le droit d'auteur. La reproduction ou la distribution non autorisée est interdite. Les utilisateurs acceptent d'utiliser ce site uniquement à des fins légales et d'une manière qui ne porte pas atteinte aux droits d'autrui. The Guard Family Foundation s'engage à servir les jeunes, les réfugiés et les personnes déplacées au Rwanda avec des programmes d'éducation, de santé, de moyens de subsistance et de compétences numériques.`,
    },
    privacy: {
      title: 'Politique de confidentialité',
      content: `Nous respectons votre vie privée et nous engageons à protéger vos données personnelles. Nous collectons des informations minimales uniquement lorsque cela est nécessaire pour répondre à vos demandes ou traiter votre candidature. Les données que nous collectons incluent : votre nom, adresse e-mail et numéro de téléphone lorsque vous soumettez des formulaires de contact, de bénévolat ou de donation. Nous ne vendons pas, n'échangeons pas et ne partageons pas vos données personnelles avec des tiers. Vos informations sont utilisées uniquement pour : répondre à vos demandes, traiter les candidatures de volontaires, envoyer des newsletters (uniquement si vous acceptez) ou traiter les donations. Vos données sont stockées de manière sécurisée et protégées par des mesures de sécurité conformes aux normes du secteur. Vous avez le droit d'accéder, de mettre à jour ou de supprimer vos données personnelles. Pour toute demande concernant vos données ou la confidentialité, veuillez nous contacter à theguardfamilyf@gmail.com.`,
    },
  },
  SW: {
    terms: {
      title: 'Masharti ya Matumizi',
      content: `Haya ni masharti ya matumizi ya wavuti ya The Guard Family Foundation. Kwa kutumia wavuti hii, unakubali kukamatia mahitaji yote. The Guard Family Foundation ni shirika lisilo na lengo la faida lililosajiliwa nchini Rwanda. Yaliyomo kwenye wavuti yetu hutolewa kwa madhumuni ya taarifa tu. Tunajitolea kwa uwazi na wajibu katika shughuli zote. Yaliyomo, kama vile maandishi, picha, logi, na taswira, ni mali ya The Guard Family Foundation au watoaji wa maudhui wake na yanalindwa na sheria za kimataifa za hakimiliki. Kunakili au kusambaza bila ruhusa kunafadhaika. Watumiaji wanakubali kutumia wavuti hii kwa madhumuni ya kisheria tu na kwa njia ambayo haipatikani na haki ya wengine. The Guard Family Foundation inajitolea kusadikia vijana, wakimbizi na watu waliohamishwa nchini Rwanda kupitia programu za elimu, afya, njia za kujikomezesha na ujuzi wa kidijitali.`,
    },
    privacy: {
      title: 'Sera ya Faragha',
      content: `Tunarezekamatia faragha yako na tunajitolea kulinda taarifa yako ya kibinafsi. Tunakusanya taarifa kidogo tu inapokamatia kwa kujibu maombi yako au kusindika ombi lako. Taarifa tunaziokusanya ni: jina lako, anwani ya barua pepe, na namba ya simu wakati wa kuji wa fomu za wasiliano, kujitolea, au mchango. Hatusiwezi kuuza, kubadilishana, au kusambaza taarifa yako ya kibinafsi kwa pande tatu. Taarifa yako inatumiwa tu kwa: kujibu maombi yako, kusindika maombi ya kujitolea, kutuma jarida (kama tu ikiwa umakubali), au kusindika mchango. Taarifa yako inahifadhiwa kwa usalama na inaliindwa na hatua za usalama sanifu. Una haki ya kufikia, kubadilisha, au kufuta taarifa yako ya kibinafsi. Kwa maombi yoyote kuhusu taarifa yako au mahitaji ya faragha, tafadhali wasiliana nasi kwa theguardfamilyf@gmail.com.`,
    },
  },
  ES: {
    terms: {
      title: 'Términos de Uso',
      content: `Estos son los Términos de Uso del sitio web de The Guard Family Foundation. Al acceder y usar este sitio web, aceptas estar sujeto a los términos y disposiciones de este acuerdo. The Guard Family Foundation es una organización sin fines de lucro registrada en Ruanda. El contenido de nuestro sitio se proporciona solo con fines informativos. Nos comprometemos con la transparencia y la responsabilidad en todas nuestras operaciones. Todo contenido, incluidos textos, gráficos, logotipos e imágenes, es propiedad de The Guard Family Foundation o de sus proveedores de contenido y está protegido por leyes internacionales de derechos de autor. Se prohíbe la reproducción o distribución no autorizada. Los usuarios aceptan usar este sitio solo para fines lícitos y de manera que no infrinja los derechos de otros. The Guard Family Foundation se compromete a servir a jóvenes, refugiados y personas desplazadas en Ruanda con programas de educación, salud, subsistencia y habilidades digitales.`,
    },
    privacy: {
      title: 'Política de Privacidad',
      content: `Respetamos tu privacidad y nos comprometemos a proteger tus datos personales. Recopilamos información mínima solo cuando es necesario para responder a tus solicitudes o procesar tu solicitud. Los datos que recopilamos incluyen: tu nombre, dirección de correo electrónico y número de teléfono cuando envías formularios de contacto, voluntariado o donación. NO vendemos, compartimos ni intercambiamos tus datos personales con terceros. Tu información se utiliza solo para: responder a tus solicitudes, procesar solicitudes de voluntariado, enviar boletines (solo si aceptas) o procesar donaciones. Tus datos se almacenan de forma segura y se protegen mediante medidas de seguridad estándar de la industria. Tienes derecho a acceder, actualizar o eliminar tus datos personales. Para cualquier solicitud sobre tus datos o privacidad, contáctanos en theguardfamilyf@gmail.com.`,
    },
  },
  AR: {
    terms: {
      title: 'شروط الاستخدام',
      content: `هذه هي شروط الاستخدام لموقع The Guard Family Foundation. بالدخول واستخدام هذا الموقع، فإنك توافق على الالتزام بالشروط والأحكام الواردة في هذا الاتفاق. مؤسسة عائلة الحارس هي منظمة غير ربحية مسجلة في رواندا. يتم توفير محتوى موقعنا لأغراض إعلامية فقط. نحن ملتزمون بالشفافية والمسؤولية في جميع عملياتنا. جميع المحتوى، بما في ذلك النصوص والرسومات والشعارات والصور، هو ملك لمؤسسة عائلة الحارس أو مزودي محتواها ومحمي بموجب قوانين الملكية الفكرية الدولية. يُحظر النسخ أو التوزيع غير المصرح به. يوافق المستخدمون على استخدام هذا الموقع فقط لأغراض قانونية وبطريقة لا تنتهك حقوق الآخرين.`,
    },
    privacy: {
      title: 'سياسة الخصوصية',
      content: `نحن نحترم خصوصيتك والتزمون بحماية بيانات محدودة. نجمع معلومات بحد أدنى فقط عند الحاجة للرد على استفساراتك أو معالجة طلبك. البيانات التي نجمعها تشمل: اسمك وعنوان بريدك الإلكتروني ورقم هاتفك عند تقديم نماذج الاتصال أو التطوع أو التبرع. لا نبيع أو نشارك بيانات محدودة مع أطراف ثالثة. تُستخدم معلوماتك فقط لـ: الرد على استفساراتك ومعالجة طلبات التطوع وإرسال النشرات الإخبارية (فقط إذا وافقت) أو معالجة التبرعات. يتم تخزين بيانات بشكل آمن وحماية بواسطة تدابير أمنية قياسية. لديك الحق في الوصول أو تحديث أو حذف بيانات محدودة. لأي طلب بخصوص بيانات أو الخصوصية، يرجى الاتصال بنا على theguardfamilyf@gmail.com.`,
    },
  },
  PT: {
    terms: {
      title: 'Termos de Uso',
      content: `Estes são os Termos de Uso do site The Guard Family Foundation. Ao acessar e usar este site, você concorda em estar vinculado pelos termos e disposições deste acordo. The Guard Family Foundation é uma organização sem fins lucrativos registrada em Ruanda. O conteúdo do nosso site é fornecido apenas para fins informativos. Estamos comprometidos com a transparência e a prestação de contas em todas as nossas operações. Todo o conteúdo, incluindo textos, gráficos, logotipos e imagens, é propriedade da The Guard Family Foundation ou de seus fornecedores de conteúdo e é protegido pelas leis internacionais de direitos autorais. A reprodução ou distribuição não autorizada é proibida. Os usuários concordam em usar este site apenas para fins legítimos e de uma forma que não infrinja os direitos de terceiros. The Guard Family Foundation está comprometida em servir jovens, refugiados e pessoas deslocadas em Ruanda com programas de educação, saúde, meios de subsistência e habilidades digitais.`,
    },
    privacy: {
      title: 'Política de Privacidade',
      content: `Respeitamos sua privacidade e nos comprometemos a proteger seus dados pessoais. Coletamos informações mínimas apenas quando necessário para responder às suas dúvidas ou processar seu pedido. Os dados que coletamos incluem: seu nome, endereço de e-mail e número de telefone quando você envia formulários de contato, voluntariado ou doação. NÃO vendemos, compartilhamos ou trocamos seus dados pessoais com terceiros. Suas informações são usadas apenas para: responder às suas pergunta, processar inscrições de voluntários, enviar boletins informativos (apenas se você aceitar) ou processar doações. Seus dados são armazenados com segurança e protegidos por medidas de segurança padrão do setor. Você tem o direito de acessar, atualizar ou deletar seus dados pessoais. Para qualquer solicitação sobre seus dados ou privacidade, entre em contato conosco em theguardfamilyf@gmail.com.`,
    },
  },
}

export default function CookieBanner() {
  const { language } = useLanguage()
  const translation = COOKIE_TRANSLATIONS[language] || COOKIE_TRANSLATIONS.EN

  const [preference, setPreference] = useState(null)
  const [activeModal, setActiveModal] = useState(null) // 'cookies', 'terms', or 'privacy'

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'accepted' || saved === 'rejected') {
      setPreference(saved)
    }
  }, [])

  const savePreference = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value)
    setPreference(value)
  }

  const getModalContent = () => {
    const content = MODAL_CONTENT[language] || MODAL_CONTENT.EN
    switch (activeModal) {
      case 'terms':
        return content.terms
      case 'privacy':
        return content.privacy
      case 'cookies':
        return { title: translation.modalTitle, content: translation.modalContent }
      default:
        return null
    }
  }

  const modalData = getModalContent()

  if (preference) {
    return null
  }

  return (
    <>
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-thistle-100 border-t-2 border-thistle text-[#1A1A1A]"
        role="region"
        aria-label="Cookie consent banner"
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm leading-relaxed text-[#1A1A1A]">
            {translation.text}{' '}
            <button
              onClick={() => setActiveModal('terms')}
              className="font-semibold underline text-[#1A3C2E] hover:text-sea-green-600 bg-transparent border-none cursor-pointer"
            >
              {translation.termsLabel}
            </button>
            {' · '}
            <button
              onClick={() => setActiveModal('privacy')}
              className="font-semibold underline text-[#1A3C2E] hover:text-sea-green-600 bg-transparent border-none cursor-pointer"
            >
              {translation.privacyLabel}
            </button>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => savePreference('accepted')}
              className="px-3 py-2 bg-sea-green text-white rounded-full text-xs font-semibold hover:bg-sea-green-lt focus:outline-none focus:ring-2 focus:ring-sea-green shadow-md"
            >
              {translation.accept}
            </button>
            <button
              type="button"
              onClick={() => savePreference('rejected')}
              className="px-3 py-2 bg-gray-400 text-white rounded-full text-xs font-semibold hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-sea-green shadow-md"
            >
              {translation.reject}
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('cookies')}
              className="px-3 py-2 bg-orchid text-white rounded-full text-xs font-semibold hover:bg-orchid-700 focus:outline-none focus:ring-2 focus:ring-orchid shadow-md"
            >
              {translation.learnMore}
            </button>
          </div>
        </div>
      </div>

      {activeModal && modalData && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-lg max-h-[80vh] rounded-xl bg-thistle-100 text-[#1A1A1A] p-6 shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 id="modal-title" className="text-lg font-bold text-[#1A1A1A]">
                {modalData.title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-md text-[#1A3C2E] hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-sea-green flex-shrink-0"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-[#1A1A1A] whitespace-pre-wrap">
              {modalData.content}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-sea-green text-white rounded-full text-xs font-semibold hover:bg-sea-green-lt focus:outline-none focus:ring-2 focus:ring-sea-green"
              >
                {translation.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
