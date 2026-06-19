'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', phone: '', orderType: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') setIsDarkMode(true);

    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-slate-50"></div>;

  const toggleTheme = () => {
    if (isDarkMode) {
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = '966540322007';
    const message = `طلب مياه جديد من الموقع الإلكتروني 💧\n\n` +
                    `👤 الاسم الكريم: ${formData.name}\n` +
                    `📞 رقم الجوال: ${formData.phone}\n` +
                    `📦 حجم العبوات: ${formData.orderType}\n` +
                    `📝 تفاصيل العنوان أو ملاحظات: ${formData.notes || 'لا يوجد'}`;
                    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    setSubmitted(true);
  };

  const navLinks = [
    { href: '#about', label: 'عن فراتا' },
    { href: '#features', label: 'مميزاتنا' },
    { href: '#products', label: 'منتجاتنا' },
    { href: '#contact', label: 'طلب توصيل سريع' },
  ];

  const features = [
    {
      icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>,
      title: 'تنقية متعددة المراحل',
      text: 'نستخدم أحدث أنظمة الفلترة المتطورة عالمياً لضمان إزالة الشوائب المجهرية بدقة متناهية.'
    },
    {
      icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>,
      title: 'توازن مثالي للأملاح',
      text: 'تركيبة صحية مدروسة بعناية فائقة لتوفر للجسم الأملاح والمعادن الأساسية والحيوية النادرة.'
    },
    {
      icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 5h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2z"/></svg>,
      title: 'تعبئة آلية بالكامل',
      text: 'خطوط إنتاج مغلقة ومعقمة بالكامل، تتم عمليات التعبئة دون أي تدخل بشري لضمان سلامة المياه.'
    },
    {
      icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
      title: 'مطابقة تامة للمواصفات',
      text: 'جميع عبواتنا ومنتجاتنا معتمدة ومطابقة لمواصفات الهيئة العامة للغذاء والدواء السعودية (SFDA).'
    },
  ];

  const products = [
    { size: '٢٠٠ مل – ٣٣٠ مل', name: 'عبوات الضيافة والمساجد', desc: 'الحجم المثالي والأكثر طلباً للمجالس والمساجد، والاجتماعات الرسمية والمناسبات الاجتماعية.', featured: false },
    { size: '٦٠٠ مل', name: 'عبوات الاستخدام اليومي', desc: 'رفيقتك المثالية في النادي الرياضي، المكاتب، السيارات، والتنقلات اليومية لتضمن رطوبة جسمك.', featured: true },
    { size: 'كراتين الجملة الاقتصادية', name: 'الخيار العائلي والتوفيري', desc: 'توفير مالي ذكي ومستدام للمنازل، الشركات، والمطاعم الفاخرة بتغليف متين ومحكم التغليف.', featured: false },
  ];

  return (
    <main dir="rtl" className={`min-h-screen relative selection:bg-emerald-500 selection:text-white ${isDarkMode ? 'bg-[#0b1121] text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* شريط الإشعار العلوي */}
      <div className="w-full bg-gradient-to-r from-emerald-600 to-blue-700 text-white text-center py-2 px-4 text-xs font-bold tracking-wide">
        🚀 نوصل لك مياهك مجاناً وبسرعة فائقة لكافة أحياء القطيف والمنطقة الشرقية!
      </div>

      {/* القائمة العلوية الفخمة */}
      <header className={`fixed top-12 left-4 right-4 h-20 rounded-2xl backdrop-blur-md z-50 flex items-center justify-between px-6 md:px-12 border transition-all ${scrolled ? 'shadow-lg' : ''} ${isDarkMode ? 'bg-[#0b1121]/90 border-slate-800 text-white' : 'bg-white/90 border-slate-200/60 text-slate-900'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-emerald-500/20">💧</div>
          <div>
            <h1 className={`text-base font-black leading-none tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>مصنع مياه فراتا</h1>
            <p className={`text-[9px] font-black uppercase tracking-widest mt-1 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>Furata Water</p>
          </div>
        </div>
        
        <nav className="hidden lg:flex gap-8 text-sm font-bold">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={`relative group transition ${isDarkMode ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-600 hover:text-emerald-600'}`}>
              {l.label}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button onClick={toggleTheme} type="button" className={`p-2.5 rounded-xl text-xl hover:scale-105 active:scale-95 shadow-sm ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <a href="tel:0540322007" className={`hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold border transition ${isDarkMode ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'}`}>
            📞 اتصل الآن
          </a>
          <a href="#contact" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-5 py-2.5 rounded-full shadow-md shadow-emerald-600/10 hover:-translate-y-0.5">
            اطلب مياهك
          </a>
        </div>
      </header>

      {/* الواجهة الرئيسية الفخمة */}
      <section className="pt-48 pb-24 px-6 max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center relative">
        <div className="md:col-span-7 text-center md:text-right">
          <span className={`inline-flex items-center gap-2 text-xs font-black px-4 py-2 rounded-full mb-6 border tracking-wide shadow-sm ${isDarkMode ? 'bg-emerald-950/40 text-emerald-300 border-emerald-900/50' : 'bg-emerald-50 text-emerald-800 border-emerald-100'}`}>
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            أرقى مياه معبأة ومفلترة بالمنطقة الشرقية
          </span>
          <h2 className={`text-4xl md:text-6xl font-black leading-tight mb-6 tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
            نقاء متناهي يروي <br />
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${isDarkMode ? 'from-emerald-400 to-teal-300' : 'from-emerald-600 to-blue-700'}`}>تفاصيل وعطش حياتك</span>
          </h2>
          <p className={`text-base md:text-lg leading-relaxed mb-10 max-w-xl ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            مصنع فراتا لتعبئة المياه يوفر لك أحدث تقنيات الفلترة والتنقية المعقمة على مستوى العالم، لنصنع لك مياه صحية تروي عطشك بأمان مطلق ومذاق عذب لا يُنسى.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#contact" className="bg-emerald-600 text-white font-black text-sm px-8 py-4 rounded-xl hover:bg-emerald-700 shadow-xl shadow-emerald-600/20 hover:-translate-y-1">
              الطلب السريع عبر الواتساب ←
            </a>
            <a href="#products" className={`border font-black text-sm px-8 py-4 rounded-xl hover:-translate-y-1 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
              تصفح أحجام العبوات
            </a>
          </div>
        </div>
        <div className="md:col-span-5 hidden md:flex justify-center relative select-none">
          <div className="absolute w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
          <div className="text-[200px] animate-pulse drop-shadow-sm filter">💧</div>
        </div>
      </section>

      {/* الإحصائيات والأرقام المعتمدة */}
      <section className={`py-10 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center rounded-3xl border shadow-xl ${isDarkMode ? 'bg-[#070b14] border-slate-800 text-white' : 'bg-slate-900 border-slate-900 text-white shadow-slate-950/5'}`}>
        <div>
          <p className="text-3xl md:text-4xl font-black text-emerald-400 mb-1.5 tracking-tight">+١,٠٠٠</p>
          <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-300'}`}>عميل راضٍ ومستمر</p>
        </div>
        <div className="border-r border-slate-800/60 dark:border-slate-800/50">
          <p className="text-3xl md:text-4xl font-black text-emerald-400 mb-1.5 tracking-tight">٤ أحجام</p>
          <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-300'}`}>عبوات تناسب احتياجك</p>
        </div>
        <div className="border-r border-slate-800/60 dark:border-slate-800/50">
          <p className="text-3xl md:text-4xl font-black text-emerald-400 mb-1.5 tracking-tight">٧ مراحل</p>
          <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-300'}`}>فلتـرة وتنقية فائقة</p>
        </div>
        <div className="border-r border-slate-800/60 dark:border-slate-800/50">
          <p className="text-3xl md:text-4xl font-black text-emerald-400 mb-1.5 tracking-tight">٢٤/٧</p>
          <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-300'}`}>جاهزية تامة للتوصيل</p>
        </div>
      </section>

      {/* قسم من نحن / About */}
      <section id="about" className={`py-28 px-6 mt-12 transition-all ${isDarkMode ? 'bg-[#0f172a]' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className={`text-xs font-black uppercase tracking-widest block mb-3 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>الالتزام الصحي الصارم</span>
            <h3 className={`text-3xl md:text-4xl font-black leading-tight mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>مياه معبأة ومراقبة بأحدث التقنيات الأوتوماتيكية</h3>
            <p className={`text-sm md:text-base leading-loose mb-6 text-justify ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              تأسس <span className="font-bold text-emerald-500">مصنع فراتا لتعبئة المياه</span> في قلب المنطقة الشرقية بمحافظة القطيف، ليكون النموذج الوطني الرائد في تقديم مياه شرب نقية وعذبة وصحية تماماً. نحن نضع صحة عائلتك كأولوية قصوى، ولذلك تخضع مياهنا لرقابة مخبرية يومية صارمة وتعبأ بالكامل آلياً لحماية نقاء كل قطرة مياه تصل إلى باب منزلك.
            </p>
            <div className={`inline-flex items-center gap-3 text-xs font-black px-5 py-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200/70 text-slate-800'}`}>
              <span className="text-emerald-500 text-lg">✓</span>
              معتمد ومطابق بالكامل لكافة اشتراطات هيئة الغذاء والدواء السعودية (SFDA)
            </div>
          </div>
          <div className="space-y-4">
            <div className={`border-r-4 border-emerald-500 p-6 rounded-2xl shadow-sm ${isDarkMode ? 'bg-[#141d30]' : 'bg-slate-50'}`}>
              <h4 className={`font-black text-sm mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>رؤيتنا المستدامة</h4>
              <p className={`text-xs md:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>أن نكون الخيار والاسم الأول والأكثر ثقة في قطاع إنتاج مياه الشرب النقية على مستوى المنطقة الشرقية والمملكة العربية السعودية بالكامل.</p>
            </div>
            <div className={`border-r-4 border-blue-500 p-6 rounded-2xl shadow-sm ${isDarkMode ? 'bg-[#141d30]' : 'bg-slate-50'}`}>
              <h4 className={`font-black text-sm mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>رسالتنا نحو عملائنا</h4>
              <p className={`text-xs md:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>صناعة وتوريد مياه نقية فائقة الجودة والصحة، وتوفيرها بأسعار تنافسية عادلة مع الالتزام بخدمة عملاء لوجستية ودعم توصيل استثنائي وسريع.</p>
            </div>
          </div>
        </div>
      </section>

      {/* مميزات الجودة والمصنع */}
      <section id="features" className="py-28 px-6 max-w-6xl mx-auto">
        <div className="text-center md:text-right mb-16">
          <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>التميز والجودة</span>
          <h3 className={`text-3xl md:text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>نهتم بأدق معايير الجودة لنصنع النقاء</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`p-6 rounded-2xl border hover:shadow-xl hover:-translate-y-1 transition-all group ${isDarkMode ? 'bg-[#141d30] border-slate-800' : 'bg-white border-slate-200/60 shadow-sm'}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-emerald-600 group-hover:text-white ${isDarkMode ? 'bg-slate-950 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
                {f.icon}
              </div>
              <h4 className={`font-black text-base mb-2.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{f.title}</h4>
              <p className={`text-xs md:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* باقات وأحجام المنتجات */}
      <section id="products" className={`py-28 px-6 transition-all ${isDarkMode ? 'bg-[#0f172a]' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>تشكيلة مصنع فراتا</span>
            <h3 className={`text-3xl md:text-4xl font-black mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>أحجام مختلفة صُممت لتلبي احتياجاتك</h3>
            <p className={`text-sm max-w-md mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>باقة متنوعة لتناسب كلاً من الضيافة الفاخرة، الاحتياج اليومي الفردي، أو التوفير العائلي للمنازل.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {products.map((p, i) => (
              <div key={i} className={`p-8 rounded-3xl border text-center flex flex-col justify-between relative transition-all ${p.featured ? isDarkMode ? 'border-emerald-500 bg-[#172642] ring-4 ring-emerald-500/10 scale-105 shadow-xl md:z-10' : 'border-emerald-500 bg-emerald-50/10 ring-4 ring-emerald-500/5 scale-105 shadow-xl md:z-10' : isDarkMode ? 'border-slate-800 bg-[#141d30] hover:border-emerald-500/30' : 'border-slate-200/80 bg-white hover:border-emerald-500/30 shadow-sm'}`}>
                {p.featured && (
                  <span className="absolute -top-3.5 right-1/2 translate-x-1/2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-black px-4 py-1 rounded-full tracking-wider uppercase shadow-md">
                    الأكثر مبيعاً وطلباً 🔥
                  </span>
                )}
                <div>
                  <div className="text-4xl mb-4 text-emerald-500">💧</div>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mb-1.5 tracking-tight">{p.size}</p>
                  <h4 className={`font-bold text-base mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{p.name}</h4>
                  <p className={`text-xs md:text-sm leading-relaxed mb-6 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{p.desc}</p>
                </div>
                <a href="#contact" className={`w-full py-3 rounded-xl text-xs font-black shadow-sm transition-all ${p.featured ? 'bg-emerald-600 text-white hover:bg-emerald-700' : isDarkMode ? 'bg-slate-900 text-slate-200 hover:bg-slate-700' : 'bg-slate-100 text-slate-800 hover:bg-emerald-600 hover:text-white'}`}>
                  اطلب هذا الحجم الآن
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم استمارة الطلب والاتصال */}
      <section id="contact" className="py-28 px-6 max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className={`text-xs font-black uppercase tracking-widest block mb-2 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>خدمة العملاء والمبيعات</span>
          <h3 className={`text-3xl md:text-4xl font-black mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>اطلب مياهك الآن بضغطة زر</h3>
          <p className={`text-sm leading-relaxed mb-8 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>نوفر لك خيارات تواصل متعددة وسريعة، يمكنك تعبئة استمارة التوصيل الذكية ليقوم موظفنا بالتوجه لعنوانك فوراً أو استخدام أزرار الاتصال أدناه.</p>
          
          <div className="space-y-4 mb-6">
            <a href="tel:0540322007" className={`p-4 rounded-2xl border flex gap-4 hover:shadow-md transition-all group ${isDarkMode ? 'bg-[#141d30] border-slate-800' : 'bg-white border-slate-200/70 shadow-sm'}`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-950 flex items-center justify-center text-emerald-600 text-lg flex-shrink-0">📞</div>
              <div>
                <p className="text-[10px] font-black text-slate-400 mb-0.5 uppercase tracking-wider">الاتصال المباشر بالمبيعات</p>
                <p className={`font-black text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`} dir="ltr">054 032 2007</p>
              </div>
            </a>
            <a href="https://wa.me/966566854022" target="_blank" rel="noopener noreferrer" className={`p-4 rounded-2xl border flex gap-4 hover:shadow-md transition-all group ${isDarkMode ? 'bg-[#141d30] border-slate-800' : 'bg-white border-slate-200/70 shadow-sm'}`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-950 flex items-center justify-center text-emerald-600 text-lg flex-shrink-0">💬</div>
              <div>
                <p className="text-[10px] font-black text-slate-400 mb-0.5 uppercase tracking-wider">الخط الساخن ومحادثة واتساب</p>
                <p className={`font-black text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`} dir="ltr">056 685 4022</p>
              </div>
            </a>
            <div className={`p-4 rounded-2xl border flex gap-4 ${isDarkMode ? 'bg-[#141d30] border-slate-800' : 'bg-white border-slate-200/70 shadow-sm'}`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-950 flex items-center justify-center text-emerald-600 text-lg flex-shrink-0">📍</div>
              <div>
                <p className="text-[10px] font-black text-slate-400 mb-0.5 uppercase tracking-wider">الموقع الجغرافي للمصنع</p>
                <p className={`font-black text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>ابن الحسن، العوامية، القطيف ٣٢٦٦٢</p>
              </div>
            </div>
          </div>
        </div>

        {/* استمارة الطلب */}
        <div className={`p-8 rounded-3xl border shadow-xl lg:col-span-7 ${isDarkMode ? 'bg-[#141d30] border-slate-800' : 'bg-white border-slate-200/70 shadow-sm'}`}>
          <h4 className={`font-black text-lg mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>نموذج التوصيل السريع والذكي</h4>
          {submitted ? (
            <div className={`text-center py-10 rounded-2xl border px-6 ${isDarkMode ? 'bg-emerald-950/40 text-emerald-300 border-emerald-900' : 'bg-emerald-50 text-emerald-800 border-emerald-100'}`}>
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">✓</div>
              <p className="font-black text-base">تم توجيه وإرسال طلبك بنجاح!</p>
              <p className="text-xs md:text-sm mt-1.5 opacity-80">يرجى الضطة على إرسال داخل تطبيق الواتساب لتأكيد ومعالجة الطلب اللوجستي فوراً.</p>
              <button type="button" onClick={() => setSubmitted(false)} className={`mt-6 text-xs font-black underline ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>إرسال طلب جديد آخر</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`text-xs font-bold block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>الاسم الكريم <span className="text-red-500">*</span></label>
                  <input type="text" required placeholder="أدخل اسمك الكامل" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full px-4 py-3 border rounded-xl text-sm outline-none text-right focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all ${isDarkMode ? 'bg-[#0b1121] border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} />
                </div>
                <div>
                  <label className={`text-xs font-bold block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>رقم الجوال <span className="text-red-500">*</span></label>
                  <input type="tel" required placeholder="05xxxxxxxx" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className={`w-full px-4 py-3 border rounded-xl text-sm outline-none text-left focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all ${isDarkMode ? 'bg-[#0b1121] border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} dir="ltr" />
                </div>
              </div>
              <div>
                <label className={`text-xs font-bold block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>الحجم أو نوع الطلب المطلوب <span className="text-red-500">*</span></label>
                <select required value={formData.orderType} onChange={e => setFormData({...formData, orderType: e.target.value})} className={`w-full px-4 py-3 border rounded-xl text-sm outline-none text-right focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all cursor-pointer ${isDarkMode ? 'bg-[#0b1121] border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}>
                  <option value="" className={isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}>اختر حجم العبوات المناسب</option>
                  <option className={isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}>عبوات صغيرة (٢٠٠ مل – ٣٣٠ مل)</option>
                  <option className={isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}>عبوات متوسطة (٦٠٠ مل)</option>
                  <option className={isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}>كراتين الجملة الاقتصادية للمنازل والشركات</option>
                </select>
              </div>
              <div>
                <label className={`text-xs font-bold block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>تفاصيل العنوان أو أي ملاحظات للطلب</label>
                <textarea placeholder="اكتب هنا الحي، اسم الشارع، تفاصيل موقع التوصيل أو أي ملاحظات إضافية للمندوب..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className={`w-full px-4 py-3 border rounded-xl text-sm outline-none text-right focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all h-24 resize-none ${isDarkMode ? 'bg-[#0b1121] border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} />
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl hover:bg-emerald-700 transition shadow-md shadow-emerald-600/10 hover:-translate-y-0.5">
                تأكيد وإرسال الطلب الفوري لمندوب التوصيل ←
              </button>
            </form>
          )}
        </div>
      </section>

      {/* الفوتر */}
      <footer className={`py-16 px-6 border-t text-center text-xs font-medium ${isDarkMode ? 'bg-[#070b14] border-slate-900 text-slate-500' : 'bg-slate-950 text-slate-400 border-slate-900'}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-right mb-12">
          <div>
            <h4 className="text-white font-black text-base mb-4">مياه فراتا 💧</h4>
            <p className="text-slate-500 text-xs md:text-sm leading-loose max-w-xs">مصنع وطني متخصص في تعبئة مياه الشرب الصحية والنقية بمحافظة القطيف، نلتزم بتقديم أعلى مستويات الأمان والجودة لنروي عطش عائلتك.</p>
          </div>
          <div>
            <h4 className="text-white font-black text-sm mb-4">روابط سريعة ومباشرة</h4>
            <div className="space-y-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="block text-slate-400 hover:text-emerald-400 text-xs md:text-sm transition">{l.label}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-sm mb-4">قنوات التوريد والتواصل</h4>
            <div className="space-y-2.5 text-xs md:text-sm text-slate-400" dir="ltr">
              <div className="text-right">📧 sales@furatawater.com</div>
              <div className="text-right">📱 Instagram: @Furatawater.sa</div>
              <div className="text-right">📞 Sales: +966 54 032 2007</div>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-slate-900 dark:border-slate-800/40 pt-6 text-center text-slate-600">
          جميع الحقوق محفوظة لمصنع فراتا لتعبئة المياه © ٢٠٢٦م
        </div>
      </footer>

      {/* زر واتساب عائم */}
      <a href="https://wa.me/966540322007" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl shadow-xl hover:scale-110 hover:bg-green-600 transition z-50 animate-bounce" title="تواصل مباشرة عبر واتساب المبيعات">
        💬
      </a>

    </main>
  );
}