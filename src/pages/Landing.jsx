import { useEffect, useRef, useState } from 'react'
import { Player } from '@lottiefiles/react-lottie-player';
import { useTranslation } from 'react-i18next'
import {
  IconToolsKitchen2, IconMapPin, IconPhone, IconMail,
  IconClock, IconArmchair, IconQrcode, IconSalad,
  IconBrandInstagram, IconBrandFacebook, IconBrandTiktok,
  IconChevronDown, IconX
} from '@tabler/icons-react'

const menuItems = [
  { name: 'Mixed Grill Platter', nameAr: 'مشاوي مشكلة', desc: 'A generous mix of grilled meats with fresh herbs', descAr: 'تشكيلة غنية من اللحوم المشوية مع الأعشاب الطازجة', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80' },
  { name: 'Crispy Shawarma', nameAr: 'شاورما مقرمشة', desc: 'Slow-roasted with our secret spice blend', descAr: 'محمصة ببطء مع خلطة بهاراتنا السرية', img: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&q=80' },
  { name: 'Hummus & Pita', nameAr: 'حمص وخبز بيتا', desc: 'House-made hummus, warm pita, olive oil drizzle', descAr: 'حمص محضر طازجاً، خبز بيتا دافئ مع زيت الزيتون', img: 'https://images.unsplash.com/photo-1593001872095-7d5b3868fb1d?w=400&q=80' },
  { name: 'Grilled Chicken', nameAr: 'دجاج مشوي', desc: 'Marinated overnight, charcoal grilled to perfection', descAr: 'متبل طوال الليل، مشوي على الفحم بإتقان', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80' },
  { name: 'Fattoush Salad', nameAr: 'سلطة فتوش', desc: 'Fresh garden vegetables with crispy bread chips', descAr: 'خضار طازجة مع قطع الخبز المقرمش', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80' },
  { name: 'Knafeh Dessert', nameAr: 'كنافة', desc: 'Traditional cheese pastry with sweet syrup', descAr: 'معجنات الجبن التقليدية مع القطر الحلو', img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80' },
  { name: 'Fresh Juices', nameAr: 'عصائر طازجة', desc: 'Seasonal fruits, freshly squeezed daily', descAr: 'فواكه موسمية، معصورة طازجة يومياً', img: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&q=80' },
  { name: 'Kebab Skewers', nameAr: 'أسياخ كباب', desc: 'Minced meat with onions and parsley, grilled fresh', descAr: 'لحم مفروم مع البصل والبقدونس، مشوي طازجاً', img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80' },
]

const steps = [
  { icon: IconArmchair,   step: '01', title: 'Grab a Table',    titleAr: 'احجز طاولة', desc: 'Walk in and our team will seat you at the perfect spot.', descAr: 'تفضل بالدخول وسيقوم فريقنا بإجلاسك في المكان المثالي.' },
  { icon: IconQrcode,     step: '02', title: 'Scan QR Code',    titleAr: 'امسح الكود', desc: 'Scan the QR code on your table to browse our smart digital menu.', descAr: 'امسح رمز الاستجابة السريعة على طاولتك لتصفح قائمتنا الرقمية.' },
  { icon: IconSalad,      step: '03', title: 'Order & Enjoy',   titleAr: 'اطلب واستمتع', desc: "Place your order and we'll bring it fresh to your table.", descAr: 'اطلب طلبك وسنحضره طازجاً إلى طاولتك.' },
]

export default function Landing() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'
  const menuRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  const toggleLanguage = () => {
    i18n.changeLanguage(isAr ? 'en' : 'ar')
  }

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const scrollToMenu = () => menuRef.current?.scrollIntoView({ behavior: 'smooth' })

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#1E1410] z-[9999] flex items-center justify-center">
        <Player
          autoplay
          loop
          src="/loader_landing.json"
          style={{ height: '300px', width: '300px' }}
        />
      </div>
    )
  }

  return (
    <div className={`font-sans text-[#111110] ${isAr ? 'dir-rtl' : 'dir-ltr'}`} dir={isAr ? 'rtl' : 'ltr'}>

      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-[#E5E3DE]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo2.png" alt="restohot Logo" className="h-20 w-auto object-contain xl:scale-110" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-[#4A4845]">
            {[
              { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية' },
              { id: 'about-us', labelEn: 'About Us', labelAr: 'من نحن' },
              { id: 'our-menu', labelEn: 'Our Menu', labelAr: 'قائمة الطعام' },
              { id: 'experience', labelEn: 'Experience', labelAr: 'تجربتنا' },
              { id: 'contact-us', labelEn: 'Contact Us', labelAr: 'تواصل معنا' }
            ].map(link => (
              <a key={link.id} href={`#${link.id}`}
                className="hover:text-[#D95F2B] font-medium transition-colors cursor-pointer">
                {isAr ? link.labelAr : link.labelEn}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleLanguage}
              className="text-[#4A4845] hover:text-[#D95F2B] font-medium text-sm transition-colors border border-[#E5E3DE] hover:border-[#D95F2B] px-3 py-1.5 rounded-lg"
            >
              {isAr ? 'EN' : 'AR'}
            </button>
            <a href="#contact-us"
              className="border border-[#D95F2B] bg-[#D95F2B] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#C04E1F] transition-colors hidden sm:block">
              {isAr ? 'موقعنا على الخريطة' : 'Find Us on Map'}
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
          alt="Restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1E1410]/60"></div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-semibold text-white mb-4 leading-tight">
            {isAr ? <>المذاق الأصيل،<br />بخدمة ذكية.</> : <>Authentic Taste,<br />Served Smart.</>}
          </h1>
          <p className="text-[#F0E8E0] text-lg mb-8 max-w-xl mx-auto">
            {isAr ? 'اكتشف تجربة طعام جديدة حيث تلتقي التقاليد مع التكنولوجيا.' : 'Discover a new dining experience where tradition meets technology.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={scrollToMenu}
              className="bg-[#D95F2B] hover:bg-[#C04E1F] text-white px-8 py-3.5 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2">
              {isAr ? 'استكشف أطباقنا' : 'Explore Our Dishes'}
              <IconChevronDown size={18} />
            </button>
            <button onClick={() => setIsVideoOpen(true)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2">
              {isAr ? 'شاهد قصة مطعمنا 🎥' : 'Watch Our Story 🎥'}
            </button>
          </div>
        </div>
      </section>

      {/* ===== ABOUT US ===== */}
      <section id="about-us" className="bg-[#F8F7F4] py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* Images Collage */}
          <div className="grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80"
              alt="Restaurant interior" className="rounded-2xl w-full h-56 object-cover col-span-2" />
            <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&q=80"
              alt="Chef at work" className="rounded-2xl w-full h-40 object-cover" />
            <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=400&q=80"
              alt="Kitchen" className="rounded-2xl w-full h-40 object-cover" />
          </div>

          {/* Text */}
          <div>
            <p className="text-xs font-medium text-[#8A8785] uppercase tracking-widest mb-3">
              {isAr ? 'قصتنا' : 'Our Story'}
            </p>
            <h2 className="text-3xl font-semibold text-[#111110] mb-5 leading-snug">
              {isAr ? <>شغف بالطعام<br />وخدمة سريعة</> : <>Passion for Food<br />& Fast Service</>}
            </h2>
            <p className="text-[#4A4845] leading-relaxed mb-6">
              {isAr ? 'في restohot، نؤمن أن الطعام الرائع يجب ألا يجعلك تنتظر. وُلدنا من حب النكهات الأصيلة وشغفنا بالخدمة الذكية، لنجمع بين الوصفات التقليدية والتكنولوجيا الحديثة ونمنحك تجربة طعام لا تُنسى وبلا مجهود.' : 'At restohot, we believe great food should never keep you waiting. Born from a love of authentic flavors and a passion for smart service, we combine traditional recipes with modern technology to give you a dining experience that\'s both memorable and effortless.'}
            </p>
            <p className="text-[#4A4845] leading-relaxed mb-8">
              {isAr ? 'يتم تحضير كل طبق طازجاً يومياً باستخدام مكونات محلية. يفخر فريق مطبخنا بتقديم جودة ثابتة — من اللقمة الأولى وحتى الأخيرة. النظافة، السرعة، والمحبة هي جوهر كل ما نقوم به.' : 'Every dish is prepared fresh daily using locally sourced ingredients. Our kitchen team takes pride in delivering consistent quality — from the first bite to the last. Cleanliness, speed, and heart are at the core of everything we do.'}
            </p>
            <div className="flex gap-8">
              {[
                ['10+', isAr?'سنوات خبرة':'Years Experience'],
                ['50+', isAr?'طبق مميز':'Signature Dishes'],
                ['1K+', isAr?'عميل سعيد':'Happy Customers']
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="text-2xl font-semibold text-[#D95F2B]">{num}</p>
                  <p className="text-xs text-[#8A8785]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOD SHOWCASE ===== */}
      <section id="our-menu" ref={menuRef} className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-[#8A8785] uppercase tracking-widest mb-2">
              {isAr ? 'ما نقدمه' : 'What We Serve'}
            </p>
            <h2 className="text-3xl font-semibold text-[#111110]">
              {isAr ? 'مذاق من قائمتنا' : 'A Taste of Our Menu'}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {menuItems.map(item => (
              <div key={item.name}
                className="border border-[#E5E3DE] rounded-xl overflow-hidden group hover:border-[#D95F2B] transition-all hover:shadow-lg cursor-pointer">
                <div className="overflow-hidden h-44">
                  <img src={item.img} alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <p className="text-[#111110] font-medium text-sm mb-1">{isAr ? item.nameAr : item.name}</p>
                  <p className="text-[#8A8785] text-xs leading-relaxed">{isAr ? item.descAr : item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SMART EXPERIENCE ===== */}
      <section id="experience" className="bg-[#1E1410] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-[#D95F2B] uppercase tracking-widest mb-2">
              {isAr ? 'تجربة ذكية' : 'Smart Dining'}
            </p>
            <h2 className="text-3xl font-semibold text-white">
              {isAr ? 'كيف تطلب عندما تزورنا' : 'How to Order When You Visit'}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4">
                {s.title === 'Scan QR Code' || s.titleAr === 'امسح الكود' ? (
                  <div className="relative">
                    <div className="w-24 h-24 bg-white p-2 rounded-2xl shadow-sm flex items-center justify-center transition-transform hover:scale-105 cursor-pointer" onClick={() => window.location.href = '/menu'}>
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(window.location.origin + '/menu')}&color=1E1410`} 
                        alt="Menu QR" className="w-full h-full object-contain" 
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <div className="w-16 h-16 bg-[#D95F2B]/20 rounded-2xl flex items-center justify-center">
                      <s.icon size={28} className="text-[#D95F2B]" />
                    </div>
                  </div>
                )}
                <h3 className="text-white font-semibold text-lg">{isAr ? s.titleAr : s.title}</h3>
                <p className="text-[#F0E8E0] text-sm leading-relaxed opacity-80">{isAr ? s.descAr : s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact-us" className="bg-[#F8F7F4] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-[#8A8785] uppercase tracking-widest mb-2">
              {isAr ? 'أين نحن' : 'Find Us'}
            </p>
            <h2 className="text-3xl font-semibold text-[#111110]">
              {isAr ? 'التواصل والموقع' : 'Contact & Location'}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-start">

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E5E3DE] h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353!3d-37.8172099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAyLjAiUyAxNDTCsDU3JzEzLjUiRQ!5e0!3m2!1sen!2s!4v1234567890"
                width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"
                title="Restaurant Location">
              </iframe>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-[#E5E3DE] p-6 flex flex-col gap-5">
                {[
                  { icon: IconPhone, label: isAr ? 'الهاتف' : 'Phone',         value: '+963 11 234 5678' },
                  { icon: IconMail,  label: isAr ? 'البريد الإلكتروني' : 'Email',         value: 'hello@restohot.com' },
                  { icon: IconClock, label: isAr ? 'ساعات العمل' : 'Opening Hours', value: isAr ? 'يومياً: 12:00 ظهراً – 12:00 منتصف الليل' : 'Open Daily: 12:00 PM – 12:00 AM' },
                  { icon: IconMapPin,label: isAr ? 'العنوان' : 'Address',       value: isAr ? 'الشارع الرئيسي، وسط البلد، دمشق، سوريا' : 'Main Street, Downtown, Damascus, Syria' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#FBF0EB] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#D95F2B]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8A8785] mb-0.5">{label}</p>
                      <p className="text-[#111110] font-medium text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#1E1410] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center">
            <img src="/logo2.png" alt="restohot Logo" className="h-24 w-auto object-contain bg-white rounded-full p-2" />
          </div>
          <p className="text-[#F0E8E0] text-xs opacity-50">
            {isAr ? `© ${new Date().getFullYear()} restohot. جميع الحقوق محفوظة.` : `© ${new Date().getFullYear()} restohot. All rights reserved.`}
          </p>
          <div className="flex items-center gap-4">
            {[IconBrandInstagram, IconBrandFacebook, IconBrandTiktok].map((Icon, i) => (
              <a key={i} href="#"
                className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-[#F0E8E0] hover:border-[#D95F2B] hover:text-[#D95F2B] transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* ===== VIDEO MODAL ===== */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4">
          <button 
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-6 end-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-sm transition-colors"
          >
            <IconX size={24} />
          </button>
          <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
            <video 
              src="/promo_video.mp4" 
              controls 
              autoPlay 
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}

    </div>
  )
}