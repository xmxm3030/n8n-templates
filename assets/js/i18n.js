/* ===========================================================
   Arabian Palm — i18n system
   Client-side translations for Arabic (default, RTL), English,
   and Indonesian. No page reload; persists choice in localStorage.
   =========================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "arabianpalm_lang";
  var DEFAULT_LANG = "ar";
  var SUPPORTED = ["ar", "en", "id"];

  var translations = {
    /* ============================= ENGLISH ============================= */
    en: {
      common: {
        skipToContent: "Skip to main content",
        langSwitchLabel: "Select language",
        menuToggle: "Toggle navigation menu",
        errors: {
          required: "This field is required.",
          email: "Please enter a valid email address."
        }
      },
      nav: {
        home: "Home",
        about: "About Us",
        services: "Services",
        sectors: "Business Sectors",
        certifications: "Certifications",
        blog: "News",
        contact: "Contact",
        requestQuote: "Request a Quote"
      },
      meta: {
        title: {
          home: "Arabian Palm | International General Trading — Import &amp; Export",
          about: "About Us | Arabian Palm",
          services: "Our Services | Arabian Palm",
          sectors: "Business Sectors | Arabian Palm",
          certifications: "Certifications &amp; Partners | Arabian Palm",
          quote: "Request a Quote | Arabian Palm",
          blog: "News &amp; Insights | Arabian Palm",
          contact: "Contact Us | Arabian Palm"
        }
      },
      brand: {
        tagline: "International General Trading"
      },
      footer: {
        about: "Arabian Palm is a diversified international trading house connecting government institutions and enterprises with reliable, compliant sourcing and logistics across six core sectors.",
        quickLinksTitle: "Quick Links",
        sectorsTitle: "Business Sectors",
        contactTitle: "Head Office",
        rights: "All rights reserved.",
        social: {
          facebook: "Facebook",
          linkedin: "LinkedIn",
          twitter: "X (Twitter)",
          instagram: "Instagram"
        }
      },
      partner: {
        slot1: "Government Procurement Authority",
        slot2: "Port &amp; Customs Authority",
        slot3: "Chamber of Commerce",
        slot4: "Logistics Alliance Partner",
        slot5: "Manufacturing Partner Network",
        slot6: "Financial Institution Partner"
      },
      home: {
        hero: {
          eyebrow: "Trusted Trade Partner for Government &amp; Enterprise",
          title: "Connecting Global Supply Chains with Government-Grade Reliability",
          subtitle: "Arabian Palm is a diversified international trading house delivering compliant sourcing, logistics, and procurement support across agriculture, construction, industrial equipment, electronics, textiles, and medical supplies — built for tender-ready institutions and enterprises.",
          ctaQuote: "Request a Quote",
          ctaServices: "Our Services",
          panel: {
            item1: { title: "Regulatory Compliance", desc: "Aligned with Incoterms 2020 and WTO trade standards" },
            item2: { title: "Global Logistics Network", desc: "Sourcing and freight coordination across 34+ countries" },
            item3: { title: "Dedicated Account Teams", desc: "A single point of contact for every institutional client" },
            item4: { title: "Tender-Ready Documentation", desc: "Full support across government bid and procurement cycles" }
          }
        },
        stats: {
          years: { label: "Years of Experience" },
          countries: { label: "Countries Served" },
          sectors: { label: "Trading Sectors" },
          clients: { label: "Institutional Clients" }
        },
        sectors: {
          eyebrow: "What We Trade",
          title: "A Diversified Portfolio Across Six Core Sectors",
          subtitle: "From agriculture to advanced electronics, Arabian Palm sources and delivers with the same standard of compliance and reliability across every sector we serve.",
          cta: "View all sectors"
        },
        why: {
          eyebrow: "Why Governments &amp; Enterprises Choose Us",
          title: "Built for Institutions That Cannot Afford Delay",
          subtitle: "Every engagement is managed with the discipline, documentation, and accountability that public-sector procurement and large enterprises require.",
          point1: { title: "Regulatory Compliance", desc: "Full adherence to Incoterms 2020, WTO trade regulations, and destination-market import requirements." },
          point2: { title: "Proven Reliability", desc: "A track record of on-time, in-specification delivery across multi-year framework agreements." },
          point3: { title: "Global Logistics Network", desc: "Vetted freight, warehousing, and customs partners across major trade corridors." },
          point4: { title: "Dedicated Account Management", desc: "A named relationship manager and technical contact for every institutional account." },
          point5: { title: "Quality Assurance", desc: "Independent inspection and certification checks before goods ever leave origin." },
          point6: { title: "Tender &amp; Bid Support", desc: "End-to-end documentation support for public tenders and enterprise RFQs." }
        },
        partners: {
          eyebrow: "Trusted By",
          title: "Certifications, Standards &amp; Institutional Partners",
          subtitle: "Illustrative placeholders — replace with your organization's actual certification and partner logos."
        },
        cta: {
          title: "Ready to Discuss Your Procurement Requirements?",
          subtitle: "Our trade specialists respond to qualified government and enterprise inquiries within one business day.",
          button: "Request a Quote"
        }
      },
      sectors: {
        hero: {
          title: "Business Sectors &amp; Product Portfolio",
          subtitle: "Arabian Palm operates as a diversified trading house across six core sectors, each supported by dedicated sourcing specialists and quality-assurance protocols."
        },
        agriculture: {
          title: "Agriculture &amp; Food Products",
          desc: "Reliable sourcing of staple and specialty food products, meeting phytosanitary and food-safety requirements for institutional buyers.",
          item1: "Rice, grains &amp; pulses",
          item2: "Edible oils &amp; sugar",
          item3: "Frozen &amp; chilled meat and poultry",
          item4: "Dairy &amp; powdered milk products",
          item5: "Fresh produce &amp; packaged foodstuffs"
        },
        construction: {
          title: "Building &amp; Construction Materials",
          desc: "Bulk supply of construction-grade materials for infrastructure, housing, and public-works projects, sourced to recognized international specifications.",
          item1: "Cement, steel rebar &amp; structural steel",
          item2: "Ceramic tiles, sanitaryware &amp; finishes",
          item3: "Pipes, fittings &amp; waterproofing systems",
          item4: "Aluminum &amp; glass systems",
          item5: "Prefabricated structures &amp; site equipment"
        },
        industrial: {
          title: "Industrial Equipment &amp; Machinery",
          desc: "Procurement and after-sales-ready supply of machinery and industrial equipment for manufacturing, energy, and public infrastructure operators.",
          item1: "Generators &amp; power equipment",
          item2: "Pumps, valves &amp; compressors",
          item3: "Material-handling &amp; construction machinery",
          item4: "Spare parts &amp; maintenance kits",
          item5: "Industrial safety equipment"
        },
        electronics: {
          title: "Electronics &amp; Technology",
          desc: "Sourcing of electronics, IT infrastructure, and communication equipment for government and enterprise technology programs.",
          item1: "IT &amp; networking hardware",
          item2: "Security &amp; surveillance systems",
          item3: "Communication &amp; broadcast equipment",
          item4: "Consumer electronics &amp; appliances",
          item5: "Renewable-energy &amp; power electronics"
        },
        textiles: {
          title: "Textiles &amp; Apparel",
          desc: "Supply of textiles, uniforms, and technical fabrics for institutional, industrial, and retail requirements.",
          item1: "Institutional &amp; workwear uniforms",
          item2: "Technical &amp; industrial fabrics",
          item3: "Home textiles &amp; furnishings",
          item4: "Personal protective clothing",
          item5: "Retail-ready apparel lines"
        },
        medical: {
          title: "Medical &amp; Consumer Supplies",
          desc: "Compliant sourcing of medical consumables, hospital equipment, and everyday consumer supplies for public-health and retail programs.",
          item1: "Medical consumables &amp; PPE",
          item2: "Hospital &amp; diagnostic equipment",
          item3: "Pharmaceutical distribution support",
          item4: "Hygiene &amp; personal-care products",
          item5: "Household &amp; consumer essentials"
        }
      },
      services: {
        hero: {
          title: "Comprehensive Trade &amp; Logistics Services",
          subtitle: "From sourcing to final delivery, Arabian Palm manages every stage of the trade cycle so institutional buyers can procure with confidence."
        },
        s1: {
          title: "Sourcing &amp; Procurement",
          desc: "We identify, vet, and manage qualified suppliers across our six sectors, negotiating on your behalf to secure competitive, compliant terms.",
          point1: "Supplier qualification &amp; auditing",
          point2: "Competitive bid sourcing",
          point3: "Contract &amp; terms negotiation"
        },
        s2: {
          title: "Freight &amp; Logistics Coordination",
          desc: "End-to-end coordination of sea, air, and land freight, backed by a vetted network of carriers and warehousing partners across major trade corridors.",
          point1: "Multimodal freight coordination",
          point2: "Warehousing &amp; consolidation",
          point3: "Real-time shipment tracking"
        },
        s3: {
          title: "Customs &amp; Documentation Support",
          desc: "Full preparation and verification of shipping, customs, and regulatory documentation to keep consignments compliant and moving without delay.",
          point1: "Import / export documentation",
          point2: "Customs clearance coordination",
          point3: "Incoterms 2020 &amp; regulatory compliance"
        },
        s4: {
          title: "Quality Inspection &amp; Assurance",
          desc: "Independent pre-shipment inspection and certification checks to verify that goods meet agreed specifications before they leave origin.",
          point1: "Pre-shipment inspection",
          point2: "Specification &amp; standards verification",
          point3: "Certification &amp; test-report review"
        },
        s5: {
          title: "Tender &amp; Bid Support for Government Contracts",
          desc: "Dedicated support for public-sector tenders, from technical proposal preparation to compliant documentation submission.",
          point1: "Tender documentation preparation",
          point2: "Technical &amp; commercial proposal support",
          point3: "Compliance &amp; eligibility review"
        },
        s6: {
          title: "After-Sales Support",
          desc: "Ongoing support after delivery, including warranty coordination, spare parts sourcing, and account management for repeat institutional orders.",
          point1: "Warranty &amp; claims coordination",
          point2: "Spare parts &amp; replenishment sourcing",
          point3: "Dedicated account follow-up"
        }
      },
      about: {
        hero: {
          title: "About Arabian Palm",
          subtitle: "A diversified international trading house built to serve the exacting standards of government institutions and large enterprises."
        },
        story: {
          eyebrow: "Our Story",
          title: "A Trading House Built on Discipline and Trust",
          p1: "Arabian Palm was founded to close a gap we saw across the region: institutional buyers needed a trading partner that could operate with the same rigor, documentation, and accountability as their own procurement departments — not just a supplier chasing a single shipment.",
          p2: "Today, we operate as a diversified general-trading house across six core sectors, managing sourcing, logistics, and compliance for government institutions and large enterprises that cannot afford delay, ambiguity, or non-conformance."
        },
        mission: { title: "Our Mission", desc: "To deliver compliant, reliable, and cost-effective trade solutions that allow public institutions and enterprises to procure with confidence, on time, and to specification." },
        vision: { title: "Our Vision", desc: "To be the most trusted general-trading partner for government and enterprise procurement across the region, recognized for integrity, compliance, and consistent execution." },
        values: {
          eyebrow: "What Guides Us",
          title: "Our Core Values",
          subtitle: "These principles shape every engagement, from a first inquiry to final delivery.",
          v1: { title: "Integrity", desc: "We represent specifications, timelines, and terms honestly — with no shortcuts on compliance." },
          v2: { title: "Reliability", desc: "We commit to delivery windows that institutional planning can depend on." },
          v3: { title: "Compliance", desc: "We operate within international trade standards and destination-market regulations at every step." },
          v4: { title: "Partnership", desc: "We build long-term relationships with clients and suppliers, not one-off transactions." }
        },
        timeline: {
          eyebrow: "Our Journey",
          title: "Milestones",
          subtitle: "Key stages in building a trading house that institutional clients can rely on.",
          m1: { year: "Year 1–2", title: "Foundation", desc: "Company established; core sourcing relationships built across agriculture and construction materials." },
          m2: { year: "Year 3–5", title: "Sector Expansion", desc: "Portfolio expanded into industrial equipment, electronics, and textiles." },
          m3: { year: "Year 6–9", title: "Institutional Growth", desc: "First multi-year government supply framework agreements secured." },
          m4: { year: "Year 10–14", title: "Regional Network", desc: "Logistics and warehousing partnerships extended across major regional trade corridors." },
          m5: { year: "Today", title: "Diversified Trading House", desc: "Operating across six sectors with a dedicated compliance and quality-assurance function." }
        },
        leadership: {
          eyebrow: "Our People",
          title: "Leadership &amp; Team",
          subtitle: "A senior team with deep experience in international trade, logistics, and public-sector procurement.",
          role1: { title: "Chief Executive Officer", desc: "Sets overall trade strategy and oversees institutional client relationships." },
          role2: { title: "Chief Operating Officer", desc: "Directs sourcing, logistics, and day-to-day execution across all sectors." },
          role3: { title: "Head of Trade Compliance", desc: "Ensures every shipment meets regulatory, customs, and Incoterms requirements." },
          role4: { title: "Director of Logistics", desc: "Manages the freight, warehousing, and delivery network." }
        },
        presence: {
          eyebrow: "Global Reach",
          title: "A Global Sourcing &amp; Delivery Footprint",
          desc: "Arabian Palm sources from and delivers to markets across the Middle East, Asia, Europe, and Africa, supported by regional logistics partners who understand local customs and regulatory requirements.",
          regions: { r1: "Middle East", r2: "Asia", r3: "Europe", r4: "Africa" }
        }
      },
      certifications: {
        hero: {
          title: "Certifications &amp; Accreditations",
          subtitle: "Our compliance framework is built around internationally recognized standards. Certificates shown below are illustrative placeholders to be replaced with verified documentation."
        },
        c1: { title: "ISO 9001:2015", desc: "Quality Management Systems — illustrative placeholder for the client's verified certificate." },
        c2: { title: "ISO 14001:2015", desc: "Environmental Management Systems — illustrative placeholder for the client's verified certificate." },
        c3: { title: "Incoterms 2020 Compliance", desc: "Trade terms applied consistently across all shipping and contractual documentation." },
        c4: { title: "WTO Trade Compliance", desc: "Operations aligned with World Trade Organization trade-facilitation principles." },
        c5: { title: "Chamber of Commerce Registration", desc: "Registered member in good standing — certificate number to be inserted by the client." },
        c6: { title: "ISO 45001:2018", desc: "Occupational Health &amp; Safety Management — illustrative placeholder for the client's verified certificate." },
        placeholderNote: "These certifications are presented as illustrative placeholders. Replace with your organization's actual certificate numbers, issue dates, and scanned documents before publishing.",
        partners: {
          eyebrow: "Our Network",
          title: "Partners &amp; Institutional Clients",
          subtitle: "Placeholder entries — replace with approved partner and client names."
        }
      },
      quote: {
        hero: {
          title: "Request a Quote",
          subtitle: "For government tenders and enterprise procurement. Share your requirements and our trade specialists will respond within one business day."
        },
        form: {
          note: "This form is intended for government institutions and enterprise buyers. All submissions are treated as confidential business inquiries.",
          companyLabel: "Company / Institution Name",
          companyPlaceholder: "e.g. Ministry of Infrastructure",
          contactLabel: "Contact Person",
          contactPlaceholder: "Full name",
          countryLabel: "Country",
          countryPlaceholder: "e.g. Saudi Arabia",
          emailLabel: "Email Address",
          emailPlaceholder: "name@organization.com",
          phoneLabel: "Phone Number",
          phonePlaceholder: "+966 XX XXX XXXX",
          sectorLabel: "Sector / Product of Interest",
          sectorPlaceholder: "Select a sector",
          quantityLabel: "Estimated Quantity / Volume",
          quantityPlaceholder: "e.g. 500 metric tons, or 20 units",
          messageLabel: "Requirements &amp; Message",
          messagePlaceholder: "Describe your requirements, specifications, and timeline",
          submit: "Submit Inquiry",
          successTitle: "Thank You — Your Inquiry Has Been Received",
          successDesc: "A member of our trade team will review your requirements and respond within one business day. (This is a front-end demo form; no data has been transmitted.)"
        }
      },
      blog: {
        hero: {
          title: "News &amp; Insights",
          subtitle: "Updates from Arabian Palm on trade, logistics, and sector developments. Sample content shown below — replace with your organization's published articles."
        },
        sampleTag: "Sample Content",
        readMore: "Read More",
        post1: {
          title: "Understanding Incoterms 2020 for Government Tenders",
          date: "12 Jan 2026",
          excerpt: "A practical overview of how Incoterms 2020 rules affect risk, cost, and delivery obligations in public-sector procurement contracts."
        },
        post2: {
          title: "Building Resilient Supply Chains for Multi-Sector Trade",
          date: "03 Feb 2026",
          excerpt: "How diversified sourcing across sectors helps institutional buyers manage risk and maintain continuity of supply."
        },
        post3: {
          title: "A Buyer's Guide to Pre-Shipment Quality Inspection",
          date: "21 Feb 2026",
          excerpt: "Why independent inspection before shipment matters for compliance, and what institutional buyers should require from suppliers."
        }
      },
      contact: {
        hero: {
          title: "Contact Us",
          subtitle: "Reach our trade team for procurement inquiries, tender support, or general questions."
        },
        form: {
          nameLabel: "Full Name",
          namePlaceholder: "Your name",
          emailLabel: "Email Address",
          emailPlaceholder: "name@organization.com",
          subjectLabel: "Subject",
          subjectPlaceholder: "How can we help?",
          messageLabel: "Message",
          messagePlaceholder: "Write your message here",
          submit: "Send Message",
          successTitle: "Message Sent",
          successDesc: "Thank you for contacting Arabian Palm. Our team will respond shortly. (This is a front-end demo form; no data has been transmitted.)"
        },
        info: {
          title: "Head Office",
          addressLabel: "Address",
          addressValue: "Riyadh, Saudi Arabia",
          phoneLabel: "Phone",
          phoneValue: "+966 XX XXX XXXX",
          emailLabel: "Email",
          emailValue: "info@arabianpalm.com"
        },
        map: {
          title: "Our Location",
          desc: "Map placeholder — replace with an embedded live map once an API key is configured."
        },
        hours: {
          title: "Business Hours",
          weekdays: "Sunday – Thursday",
          weekdaysValue: "8:00 AM – 5:00 PM",
          weekend: "Friday – Saturday",
          weekendValue: "Closed"
        }
      }
    },

    /* ============================= ARABIC ============================= */
    ar: {
      common: {
        skipToContent: "تخطَّ إلى المحتوى الرئيسي",
        langSwitchLabel: "اختر اللغة",
        menuToggle: "فتح/إغلاق قائمة التصفح",
        errors: {
          required: "هذا الحقل مطلوب.",
          email: "يرجى إدخال بريد إلكتروني صحيح."
        }
      },
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        services: "خدماتنا",
        sectors: "القطاعات التجارية",
        certifications: "الشهادات",
        blog: "الأخبار",
        contact: "تواصل معنا",
        requestQuote: "اطلب عرض سعر"
      },
      meta: {
        title: {
          home: "أربيان بالم | تجارة عامة دولية — استيراد وتصدير",
          about: "من نحن | أربيان بالم",
          services: "خدماتنا | أربيان بالم",
          sectors: "القطاعات التجارية | أربيان بالم",
          certifications: "الشهادات والشركاء | أربيان بالم",
          quote: "اطلب عرض سعر | أربيان بالم",
          blog: "الأخبار والمقالات | أربيان بالم",
          contact: "تواصل معنا | أربيان بالم"
        }
      },
      brand: {
        tagline: "تجارة عامة دولية"
      },
      footer: {
        about: "أربيان بالم بيت تجاري دولي متنوع يربط المؤسسات الحكومية والشركات الكبرى بمصادر توريد وخدمات لوجستية موثوقة ومتوافقة مع المعايير عبر ستة قطاعات رئيسية.",
        quickLinksTitle: "روابط سريعة",
        sectorsTitle: "القطاعات التجارية",
        contactTitle: "المكتب الرئيسي",
        rights: "جميع الحقوق محفوظة.",
        social: {
          facebook: "فيسبوك",
          linkedin: "لينكدإن",
          twitter: "إكس (تويتر)",
          instagram: "إنستغرام"
        }
      },
      partner: {
        slot1: "جهة حكومية للمشتريات",
        slot2: "هيئة الموانئ والجمارك",
        slot3: "الغرفة التجارية",
        slot4: "شريك تحالف لوجستي",
        slot5: "شبكة شركاء التصنيع",
        slot6: "شريك مؤسسة مالية"
      },
      home: {
        hero: {
          eyebrow: "شريك تجاري موثوق للحكومات والشركات الكبرى",
          title: "نربط سلاسل الإمداد العالمية بموثوقية بمستوى المؤسسات الحكومية",
          subtitle: "أربيان بالم بيت تجاري دولي متنوع يقدّم خدمات توريد ولوجستيات ودعم مشتريات متوافقة مع المعايير عبر قطاعات الزراعة والبناء والمعدات الصناعية والإلكترونيات والمنسوجات والمستلزمات الطبية — مُصمَّم لمؤسسات وشركات جاهزة للمناقصات.",
          ctaQuote: "اطلب عرض سعر",
          ctaServices: "تعرّف على خدماتنا",
          panel: {
            item1: { title: "الامتثال التنظيمي", desc: "متوافقون مع قواعد إنكوتيرمز 2020 ومعايير منظمة التجارة العالمية" },
            item2: { title: "شبكة لوجستية عالمية", desc: "تنسيق توريد وشحن عبر أكثر من 34 دولة" },
            item3: { title: "فرق حسابات مخصصة", desc: "جهة اتصال واحدة مخصصة لكل عميل مؤسسي" },
            item4: { title: "وثائق جاهزة للمناقصات", desc: "دعم كامل عبر دورات العطاءات والمشتريات الحكومية" }
          }
        },
        stats: {
          years: { label: "سنوات من الخبرة" },
          countries: { label: "دولة نخدمها" },
          sectors: { label: "قطاعات تجارية" },
          clients: { label: "عميل مؤسسي" }
        },
        sectors: {
          eyebrow: "ماذا نتاجر",
          title: "محفظة متنوعة عبر ستة قطاعات رئيسية",
          subtitle: "من الزراعة إلى الإلكترونيات المتقدمة، توفّر أربيان بالم مصادر توريد وتسليمًا بنفس معايير الامتثال والموثوقية في كل قطاع نخدمه.",
          cta: "عرض جميع القطاعات"
        },
        why: {
          eyebrow: "لماذا تختارنا الحكومات والشركات",
          title: "مصمَّمون لخدمة المؤسسات التي لا تحتمل التأخير",
          subtitle: "نُدير كل تعامل بالانضباط والتوثيق والمساءلة التي تتطلبها المشتريات الحكومية والشركات الكبرى.",
          point1: { title: "الامتثال التنظيمي", desc: "التزام كامل بقواعد إنكوتيرمز 2020، ولوائح منظمة التجارة العالمية، ومتطلبات الاستيراد في السوق المستهدف." },
          point2: { title: "موثوقية مثبَتة", desc: "سجل حافل بالتسليم في الوقت المحدد وبالمطابقة الكاملة للمواصفات عبر اتفاقيات إطارية متعددة السنوات." },
          point3: { title: "شبكة لوجستية عالمية", desc: "شركاء شحن وتخزين وتخليص جمركي مُعتمدون عبر أهم الممرات التجارية." },
          point4: { title: "إدارة حسابات مخصصة", desc: "مدير علاقات وجهة اتصال فنية معيّنة لكل حساب مؤسسي." },
          point5: { title: "ضمان الجودة", desc: "فحوصات تفتيش وشهادات مستقلة قبل مغادرة البضائع لبلد المنشأ." },
          point6: { title: "دعم المناقصات والعطاءات", desc: "دعم كامل بالوثائق للمناقصات الحكومية وطلبات عروض الأسعار من الشركات." }
        },
        partners: {
          eyebrow: "موضع ثقة",
          title: "الشهادات والمعايير والشركاء المؤسسيون",
          subtitle: "نماذج توضيحية — يمكن استبدالها بشعارات الشهادات والشركاء الفعلية لمؤسستكم."
        },
        cta: {
          title: "هل أنتم مستعدون لمناقشة احتياجات المشتريات لديكم؟",
          subtitle: "يستجيب متخصصو التجارة لدينا للاستفسارات الحكومية والمؤسسية المؤهّلة خلال يوم عمل واحد.",
          button: "اطلب عرض سعر"
        }
      },
      sectors: {
        hero: {
          title: "القطاعات التجارية ومحفظة المنتجات",
          subtitle: "تعمل أربيان بالم كبيت تجاري متنوع عبر ستة قطاعات رئيسية، يدعم كل منها متخصصو توريد وبروتوكولات ضمان جودة مخصصة."
        },
        agriculture: {
          title: "الزراعة والمنتجات الغذائية",
          desc: "توريد موثوق للمنتجات الغذائية الأساسية والمتخصصة، بما يستوفي متطلبات الصحة النباتية وسلامة الغذاء للمشترين المؤسسيين.",
          item1: "الأرز والحبوب والبقوليات",
          item2: "الزيوت الغذائية والسكر",
          item3: "اللحوم والدواجن المجمّدة والمبرّدة",
          item4: "منتجات الألبان والحليب المجفف",
          item5: "المنتجات الطازجة والمواد الغذائية المعبّأة"
        },
        construction: {
          title: "مواد البناء والتشييد",
          desc: "توريد بالجملة لمواد بناء عالية الجودة لمشاريع البنية التحتية والإسكان والأشغال العامة، وفق مواصفات دولية معتمدة.",
          item1: "الأسمنت وحديد التسليح والصلب الإنشائي",
          item2: "البلاط السيراميكي والأدوات الصحية والتشطيبات",
          item3: "الأنابيب والوصلات وأنظمة العزل المائي",
          item4: "أنظمة الألمنيوم والزجاج",
          item5: "الهياكل الجاهزة ومعدات الموقع"
        },
        industrial: {
          title: "المعدات والآلات الصناعية",
          desc: "توريد آلات ومعدات صناعية مع خدمات ما بعد البيع للمصانع وقطاع الطاقة ومشغّلي البنية التحتية العامة.",
          item1: "المولدات ومعدات الطاقة",
          item2: "المضخات والصمامات والضواغط",
          item3: "معدات المناولة والبناء",
          item4: "قطع الغيار وأطقم الصيانة",
          item5: "معدات السلامة الصناعية"
        },
        electronics: {
          title: "الإلكترونيات والتقنية",
          desc: "توريد الإلكترونيات والبنية التحتية لتقنية المعلومات ومعدات الاتصالات لبرامج التقنية الحكومية والمؤسسية.",
          item1: "أجهزة تقنية المعلومات والشبكات",
          item2: "أنظمة الأمن والمراقبة",
          item3: "معدات الاتصالات والبث",
          item4: "الإلكترونيات الاستهلاكية والأجهزة المنزلية",
          item5: "أنظمة الطاقة المتجددة والإلكترونيات الكهربائية"
        },
        textiles: {
          title: "المنسوجات والألبسة",
          desc: "توريد المنسوجات والأزياء الموحدة والأقمشة التقنية للاحتياجات المؤسسية والصناعية وتجارة التجزئة.",
          item1: "الأزياء الموحدة المؤسسية وملابس العمل",
          item2: "الأقمشة التقنية والصناعية",
          item3: "منسوجات ومفروشات المنزل",
          item4: "ملابس الوقاية الشخصية",
          item5: "خطوط ألبسة جاهزة للبيع بالتجزئة"
        },
        medical: {
          title: "المستلزمات الطبية والاستهلاكية",
          desc: "توريد متوافق مع المعايير للمستهلكات الطبية والمعدات الطبية ومستلزمات المستهلك اليومية لبرامج الصحة العامة والتجزئة.",
          item1: "المستهلكات الطبية ومعدات الوقاية الشخصية",
          item2: "المعدات الطبية والتشخيصية للمستشفيات",
          item3: "دعم توزيع المستحضرات الصيدلانية",
          item4: "منتجات النظافة والعناية الشخصية",
          item5: "المستلزمات المنزلية والاستهلاكية الأساسية"
        }
      },
      services: {
        hero: {
          title: "خدمات تجارية ولوجستية شاملة",
          subtitle: "من التوريد إلى التسليم النهائي، تدير أربيان بالم كل مرحلة من دورة التجارة ليتمكن المشترون المؤسسيون من الشراء بثقة تامة."
        },
        s1: {
          title: "التوريد والمشتريات",
          desc: "نحدد ونؤهل وندير موردين معتمدين عبر قطاعاتنا الستة، ونتفاوض نيابةً عنكم لتأمين شروط تنافسية ومتوافقة مع المعايير.",
          point1: "تأهيل الموردين وتدقيقهم",
          point2: "توريد عبر عروض أسعار تنافسية",
          point3: "التفاوض على العقود والشروط"
        },
        s2: {
          title: "تنسيق الشحن واللوجستيات",
          desc: "تنسيق متكامل للشحن البحري والجوي والبري، مدعوم بشبكة معتمدة من الناقلين وشركاء التخزين عبر أهم الممرات التجارية.",
          point1: "تنسيق شحن متعدد الوسائط",
          point2: "التخزين والتجميع",
          point3: "تتبّع الشحنات لحظيًا"
        },
        s3: {
          title: "دعم الجمارك والوثائق",
          desc: "إعداد وتدقيق كامل لوثائق الشحن والجمارك والوثائق التنظيمية للحفاظ على مطابقة الشحنات وحركتها دون تأخير.",
          point1: "وثائق الاستيراد والتصدير",
          point2: "تنسيق التخليص الجمركي",
          point3: "الامتثال لإنكوتيرمز 2020 واللوائح التنظيمية"
        },
        s4: {
          title: "تفتيش الجودة وضمانها",
          desc: "فحوصات تفتيش وشهادات مستقلة قبل الشحن للتحقق من مطابقة البضائع للمواصفات المتفق عليها قبل مغادرتها بلد المنشأ.",
          point1: "التفتيش قبل الشحن",
          point2: "التحقق من المواصفات والمعايير",
          point3: "مراجعة الشهادات وتقارير الفحص"
        },
        s5: {
          title: "دعم المناقصات والعطاءات الحكومية",
          desc: "دعم مخصص للمناقصات الحكومية، من إعداد العروض الفنية إلى تقديم وثائق متوافقة مع المتطلبات.",
          point1: "إعداد وثائق المناقصات",
          point2: "دعم إعداد العروض الفنية والتجارية",
          point3: "مراجعة الامتثال والأهلية"
        },
        s6: {
          title: "دعم ما بعد البيع",
          desc: "دعم مستمر بعد التسليم، يشمل تنسيق الضمانات وتوريد قطع الغيار وإدارة الحسابات للطلبات المؤسسية المتكررة.",
          point1: "تنسيق الضمانات والمطالبات",
          point2: "توريد قطع الغيار وإعادة التزويد",
          point3: "متابعة مخصصة للحسابات"
        }
      },
      about: {
        hero: {
          title: "عن أربيان بالم",
          subtitle: "بيت تجاري دولي متنوع صُمِّم لخدمة المعايير الدقيقة التي تتطلبها المؤسسات الحكومية والشركات الكبرى."
        },
        story: {
          eyebrow: "قصتنا",
          title: "بيت تجاري قائم على الانضباط والثقة",
          p1: "تأسست أربيان بالم لسد فجوة لاحظناها في المنطقة: احتاج المشترون المؤسسيون شريكًا تجاريًا يعمل بنفس الدقة والتوثيق والمساءلة التي تعتمدها إدارات المشتريات لديهم — لا مجرد مورّد يسعى وراء شحنة واحدة.",
          p2: "اليوم، نعمل كبيت تجارة عامة متنوع عبر ستة قطاعات رئيسية، ندير التوريد واللوجستيات والامتثال للمؤسسات الحكومية والشركات الكبرى التي لا تحتمل التأخير أو الغموض أو عدم المطابقة."
        },
        mission: { title: "رسالتنا", desc: "تقديم حلول تجارية متوافقة مع المعايير وموثوقة وفعّالة من حيث التكلفة، تتيح للمؤسسات العامة والشركات الشراء بثقة، في الوقت المحدد ووفق المواصفات." },
        vision: { title: "رؤيتنا", desc: "أن نكون الشريك التجاري الأكثر ثقة لمشتريات الحكومات والشركات في المنطقة، معروفين بالنزاهة والامتثال والتنفيذ المتسق." },
        values: {
          eyebrow: "ما يوجّهنا",
          title: "قيمنا الأساسية",
          subtitle: "تشكّل هذه المبادئ كل تعامل معنا، من أول استفسار حتى التسليم النهائي.",
          v1: { title: "النزاهة", desc: "نمثّل المواصفات والجداول الزمنية والشروط بصدق — دون أي اختصارات على حساب الامتثال." },
          v2: { title: "الموثوقية", desc: "نلتزم بمواعيد تسليم يمكن للتخطيط المؤسسي الاعتماد عليها." },
          v3: { title: "الامتثال", desc: "نعمل ضمن المعايير التجارية الدولية ولوائح السوق المستهدف في كل خطوة." },
          v4: { title: "الشراكة", desc: "نبني علاقات طويلة الأمد مع العملاء والموردين، لا معاملات لمرة واحدة." }
        },
        timeline: {
          eyebrow: "مسيرتنا",
          title: "أبرز المحطات",
          subtitle: "مراحل رئيسية في بناء بيت تجاري يمكن للعملاء المؤسسيين الاعتماد عليه.",
          m1: { year: "السنة 1–2", title: "التأسيس", desc: "تأسيس الشركة وبناء علاقات التوريد الأساسية في قطاعي الزراعة ومواد البناء." },
          m2: { year: "السنة 3–5", title: "توسيع القطاعات", desc: "توسيع المحفظة لتشمل المعدات الصناعية والإلكترونيات والمنسوجات." },
          m3: { year: "السنة 6–9", title: "نمو مؤسسي", desc: "تأمين أول اتفاقيات إطارية حكومية متعددة السنوات للتوريد." },
          m4: { year: "السنة 10–14", title: "شبكة إقليمية", desc: "توسيع شراكات اللوجستيات والتخزين عبر أهم الممرات التجارية الإقليمية." },
          m5: { year: "اليوم", title: "بيت تجاري متنوع", desc: "نعمل عبر ستة قطاعات مدعومين بوظيفة مخصصة للامتثال وضمان الجودة." }
        },
        leadership: {
          eyebrow: "فريقنا",
          title: "القيادة والفريق",
          subtitle: "فريق إداري عالي الخبرة في التجارة الدولية واللوجستيات ومشتريات القطاع العام.",
          role1: { title: "الرئيس التنفيذي", desc: "يضع استراتيجية التجارة الشاملة ويشرف على علاقات العملاء المؤسسيين." },
          role2: { title: "رئيس العمليات", desc: "يوجّه التوريد واللوجستيات والتنفيذ اليومي عبر جميع القطاعات." },
          role3: { title: "رئيس الامتثال التجاري", desc: "يضمن مطابقة كل شحنة للمتطلبات التنظيمية والجمركية وقواعد إنكوتيرمز." },
          role4: { title: "مدير اللوجستيات", desc: "يدير شبكة الشحن والتخزين والتسليم." }
        },
        presence: {
          eyebrow: "حضور عالمي",
          title: "بصمة عالمية للتوريد والتسليم",
          desc: "تقوم أربيان بالم بالتوريد من أسواق الشرق الأوسط وآسيا وأوروبا وأفريقيا والتسليم إليها، بدعم من شركاء لوجستيين إقليميين يفهمون الأعراف المحلية والمتطلبات التنظيمية.",
          regions: { r1: "الشرق الأوسط", r2: "آسيا", r3: "أوروبا", r4: "أفريقيا" }
        }
      },
      certifications: {
        hero: {
          title: "الشهادات والاعتمادات",
          subtitle: "يُبنى إطار الامتثال لدينا حول معايير معترف بها دوليًا. الشهادات الموضحة أدناه نماذج توضيحية يجب استبدالها بوثائق موثّقة."
        },
        c1: { title: "آيزو 9001:2015", desc: "أنظمة إدارة الجودة — نموذج توضيحي لشهادة العميل الموثّقة." },
        c2: { title: "آيزو 14001:2015", desc: "أنظمة الإدارة البيئية — نموذج توضيحي لشهادة العميل الموثّقة." },
        c3: { title: "الامتثال لإنكوتيرمز 2020", desc: "تطبيق شروط التجارة بشكل متسق عبر جميع وثائق الشحن والعقود." },
        c4: { title: "الامتثال لمنظمة التجارة العالمية", desc: "عمليات متوافقة مع مبادئ تيسير التجارة لمنظمة التجارة العالمية." },
        c5: { title: "تسجيل الغرفة التجارية", desc: "عضو مسجّل بوضع سليم — رقم الشهادة يُدرَج من قبل العميل." },
        c6: { title: "آيزو 45001:2018", desc: "إدارة الصحة والسلامة المهنية — نموذج توضيحي لشهادة العميل الموثّقة." },
        placeholderNote: "تُعرض هذه الشهادات كنماذج توضيحية. يُرجى استبدالها بأرقام الشهادات الفعلية لمؤسستكم وتواريخ الإصدار والمستندات الممسوحة ضوئيًا قبل النشر.",
        partners: {
          eyebrow: "شبكتنا",
          title: "الشركاء والعملاء المؤسسيون",
          subtitle: "بيانات نموذجية — يُرجى استبدالها بأسماء الشركاء والعملاء المعتمدين."
        }
      },
      quote: {
        hero: {
          title: "اطلب عرض سعر",
          subtitle: "للمناقصات الحكومية والمشتريات المؤسسية. شاركونا احتياجاتكم وسيتواصل معكم متخصصو التجارة لدينا خلال يوم عمل واحد."
        },
        form: {
          note: "هذا النموذج مخصص للمؤسسات الحكومية والمشترين من الشركات. تُعامَل جميع الطلبات المُقدَّمة كاستفسارات تجارية سرّية.",
          companyLabel: "اسم الشركة / المؤسسة",
          companyPlaceholder: "مثال: وزارة البنية التحتية",
          contactLabel: "اسم الشخص المسؤول",
          contactPlaceholder: "الاسم الكامل",
          countryLabel: "الدولة",
          countryPlaceholder: "مثال: المملكة العربية السعودية",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@organization.com",
          phoneLabel: "رقم الهاتف",
          phonePlaceholder: "+966 XX XXX XXXX",
          sectorLabel: "القطاع / المنتج محل الاهتمام",
          sectorPlaceholder: "اختر قطاعًا",
          quantityLabel: "الكمية / الحجم التقديري",
          quantityPlaceholder: "مثال: 500 طن متري، أو 20 وحدة",
          messageLabel: "المتطلبات والرسالة",
          messagePlaceholder: "صف احتياجاتكم ومواصفاتكم والجدول الزمني",
          submit: "إرسال الطلب",
          successTitle: "شكرًا لكم — تم استلام طلبكم",
          successDesc: "سيقوم أحد أعضاء فريق التجارة لدينا بمراجعة متطلباتكم والرد خلال يوم عمل واحد. (هذا نموذج تجريبي من جهة العميل فقط؛ لم يتم إرسال أي بيانات.)"
        }
      },
      blog: {
        hero: {
          title: "الأخبار والمقالات",
          subtitle: "مستجدات من أربيان بالم حول التجارة واللوجستيات وتطورات القطاعات. المحتوى أدناه نموذجي — يُرجى استبداله بمقالات مؤسستكم المنشورة."
        },
        sampleTag: "محتوى نموذجي",
        readMore: "اقرأ المزيد",
        post1: {
          title: "فهم قواعد إنكوتيرمز 2020 في المناقصات الحكومية",
          date: "12 يناير 2026",
          excerpt: "نظرة عملية على كيفية تأثير قواعد إنكوتيرمز 2020 على المخاطر والتكلفة والتزامات التسليم في عقود المشتريات الحكومية."
        },
        post2: {
          title: "بناء سلاسل إمداد مرنة للتجارة متعددة القطاعات",
          date: "03 فبراير 2026",
          excerpt: "كيف يساعد التوريد المتنوع عبر القطاعات المشترين المؤسسيين على إدارة المخاطر والحفاظ على استمرارية الإمداد."
        },
        post3: {
          title: "دليل المشتري لتفتيش الجودة قبل الشحن",
          date: "21 فبراير 2026",
          excerpt: "لماذا يُعد التفتيش المستقل قبل الشحن مهمًا للامتثال، وما الذي ينبغي أن يطلبه المشترون المؤسسيون من الموردين."
        }
      },
      contact: {
        hero: {
          title: "تواصل معنا",
          subtitle: "تواصلوا مع فريق التجارة لدينا لاستفسارات المشتريات أو دعم المناقصات أو الأسئلة العامة."
        },
        form: {
          nameLabel: "الاسم الكامل",
          namePlaceholder: "اسمكم",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@organization.com",
          subjectLabel: "الموضوع",
          subjectPlaceholder: "كيف يمكننا مساعدتكم؟",
          messageLabel: "الرسالة",
          messagePlaceholder: "اكتبوا رسالتكم هنا",
          submit: "إرسال الرسالة",
          successTitle: "تم إرسال الرسالة",
          successDesc: "شكرًا لتواصلكم مع أربيان بالم. سيقوم فريقنا بالرد قريبًا. (هذا نموذج تجريبي من جهة العميل فقط؛ لم يتم إرسال أي بيانات.)"
        },
        info: {
          title: "المكتب الرئيسي",
          addressLabel: "العنوان",
          addressValue: "الرياض، المملكة العربية السعودية",
          phoneLabel: "الهاتف",
          phoneValue: "+966 XX XXX XXXX",
          emailLabel: "البريد الإلكتروني",
          emailValue: "info@arabianpalm.com"
        },
        map: {
          title: "موقعنا",
          desc: "نموذج خريطة توضيحي — يُستبدل بخريطة تفاعلية فعلية بعد إعداد مفتاح واجهة برمجية."
        },
        hours: {
          title: "ساعات العمل",
          weekdays: "الأحد – الخميس",
          weekdaysValue: "8:00 صباحًا – 5:00 مساءً",
          weekend: "الجمعة – السبت",
          weekendValue: "مغلق"
        }
      }
    },

    /* ============================= INDONESIAN ============================= */
    id: {
      common: {
        skipToContent: "Langsung ke konten utama",
        langSwitchLabel: "Pilih bahasa",
        menuToggle: "Buka/tutup menu navigasi",
        errors: {
          required: "Kolom ini wajib diisi.",
          email: "Masukkan alamat email yang valid."
        }
      },
      nav: {
        home: "Beranda",
        about: "Tentang Kami",
        services: "Layanan",
        sectors: "Sektor Bisnis",
        certifications: "Sertifikasi",
        blog: "Berita",
        contact: "Kontak",
        requestQuote: "Ajukan Penawaran"
      },
      meta: {
        title: {
          home: "Arabian Palm | Perdagangan Umum Internasional — Impor &amp; Ekspor",
          about: "Tentang Kami | Arabian Palm",
          services: "Layanan Kami | Arabian Palm",
          sectors: "Sektor Bisnis | Arabian Palm",
          certifications: "Sertifikasi &amp; Mitra | Arabian Palm",
          quote: "Ajukan Penawaran | Arabian Palm",
          blog: "Berita &amp; Wawasan | Arabian Palm",
          contact: "Hubungi Kami | Arabian Palm"
        }
      },
      brand: {
        tagline: "Perdagangan Umum Internasional"
      },
      footer: {
        about: "Arabian Palm adalah rumah dagang internasional yang terdiversifikasi, menghubungkan lembaga pemerintah dan perusahaan besar dengan sumber pasokan serta logistik yang andal dan sesuai standar di enam sektor utama.",
        quickLinksTitle: "Tautan Cepat",
        sectorsTitle: "Sektor Bisnis",
        contactTitle: "Kantor Pusat",
        rights: "Hak cipta dilindungi undang-undang.",
        social: {
          facebook: "Facebook",
          linkedin: "LinkedIn",
          twitter: "X (Twitter)",
          instagram: "Instagram"
        }
      },
      partner: {
        slot1: "Lembaga Pengadaan Pemerintah",
        slot2: "Otoritas Pelabuhan &amp; Bea Cukai",
        slot3: "Kamar Dagang",
        slot4: "Mitra Aliansi Logistik",
        slot5: "Jaringan Mitra Manufaktur",
        slot6: "Mitra Lembaga Keuangan"
      },
      home: {
        hero: {
          eyebrow: "Mitra Dagang Tepercaya untuk Pemerintah &amp; Korporasi",
          title: "Menghubungkan Rantai Pasok Global dengan Keandalan Setara Standar Pemerintah",
          subtitle: "Arabian Palm adalah rumah dagang internasional yang terdiversifikasi, menyediakan sumber pasokan, logistik, dan dukungan pengadaan yang sesuai standar di sektor pertanian, konstruksi, peralatan industri, elektronik, tekstil, dan perlengkapan medis — dirancang untuk lembaga dan perusahaan yang siap mengikuti tender.",
          ctaQuote: "Ajukan Penawaran",
          ctaServices: "Lihat Layanan Kami",
          panel: {
            item1: { title: "Kepatuhan Regulasi", desc: "Selaras dengan Incoterms 2020 dan standar perdagangan WTO" },
            item2: { title: "Jaringan Logistik Global", desc: "Koordinasi sumber pasokan dan pengiriman di lebih dari 34 negara" },
            item3: { title: "Tim Akun Khusus", desc: "Satu titik kontak khusus untuk setiap klien institusi" },
            item4: { title: "Dokumentasi Siap Tender", desc: "Dukungan penuh sepanjang siklus tender dan pengadaan pemerintah" }
          }
        },
        stats: {
          years: { label: "Tahun Pengalaman" },
          countries: { label: "Negara yang Dilayani" },
          sectors: { label: "Sektor Perdagangan" },
          clients: { label: "Klien Institusi" }
        },
        sectors: {
          eyebrow: "Yang Kami Perdagangkan",
          title: "Portofolio Terdiversifikasi di Enam Sektor Utama",
          subtitle: "Dari pertanian hingga elektronik canggih, Arabian Palm memasok dan mengirimkan dengan standar kepatuhan dan keandalan yang sama di setiap sektor yang kami layani.",
          cta: "Lihat semua sektor"
        },
        why: {
          eyebrow: "Mengapa Pemerintah &amp; Perusahaan Memilih Kami",
          title: "Dirancang untuk Institusi yang Tidak Boleh Menoleransi Keterlambatan",
          subtitle: "Setiap kerja sama kami kelola dengan disiplin, dokumentasi, dan akuntabilitas yang dibutuhkan pengadaan sektor publik dan perusahaan besar.",
          point1: { title: "Kepatuhan Regulasi", desc: "Kepatuhan penuh terhadap Incoterms 2020, regulasi perdagangan WTO, dan persyaratan impor pasar tujuan." },
          point2: { title: "Keandalan Terbukti", desc: "Rekam jejak pengiriman tepat waktu dan sesuai spesifikasi pada perjanjian kerangka kerja multi-tahun." },
          point3: { title: "Jaringan Logistik Global", desc: "Mitra pengiriman, pergudangan, dan bea cukai terverifikasi di jalur perdagangan utama." },
          point4: { title: "Manajemen Akun Khusus", desc: "Manajer hubungan dan kontak teknis yang ditunjuk untuk setiap akun institusi." },
          point5: { title: "Jaminan Kualitas", desc: "Pemeriksaan inspeksi dan sertifikasi independen sebelum barang meninggalkan negara asal." },
          point6: { title: "Dukungan Tender &amp; Lelang", desc: "Dukungan dokumentasi menyeluruh untuk tender publik dan permintaan penawaran perusahaan." }
        },
        partners: {
          eyebrow: "Dipercaya Oleh",
          title: "Sertifikasi, Standar &amp; Mitra Institusi",
          subtitle: "Contoh ilustratif — ganti dengan logo sertifikasi dan mitra sesungguhnya milik organisasi Anda."
        },
        cta: {
          title: "Siap Mendiskusikan Kebutuhan Pengadaan Anda?",
          subtitle: "Spesialis perdagangan kami merespons pertanyaan pemerintah dan perusahaan yang memenuhi syarat dalam satu hari kerja.",
          button: "Ajukan Penawaran"
        }
      },
      sectors: {
        hero: {
          title: "Sektor Bisnis &amp; Portofolio Produk",
          subtitle: "Arabian Palm beroperasi sebagai rumah dagang terdiversifikasi di enam sektor utama, masing-masing didukung oleh spesialis sumber pasokan dan protokol jaminan kualitas khusus."
        },
        agriculture: {
          title: "Pertanian &amp; Produk Pangan",
          desc: "Sumber pasokan produk pangan pokok dan khusus yang andal, memenuhi persyaratan fitosanitasi dan keamanan pangan bagi pembeli institusi.",
          item1: "Beras, biji-bijian &amp; kacang-kacangan",
          item2: "Minyak goreng &amp; gula",
          item3: "Daging &amp; unggas beku dan dingin",
          item4: "Produk susu &amp; susu bubuk",
          item5: "Produk segar &amp; bahan pangan kemasan"
        },
        construction: {
          title: "Material Bangunan &amp; Konstruksi",
          desc: "Pasokan besar material konstruksi berkualitas untuk proyek infrastruktur, perumahan, dan pekerjaan umum, bersumber sesuai spesifikasi internasional yang diakui.",
          item1: "Semen, besi beton &amp; baja struktural",
          item2: "Ubin keramik, sanitasi &amp; material finishing",
          item3: "Pipa, sambungan &amp; sistem kedap air",
          item4: "Sistem aluminium &amp; kaca",
          item5: "Struktur pracetak &amp; peralatan lapangan"
        },
        industrial: {
          title: "Peralatan &amp; Mesin Industri",
          desc: "Pengadaan dan pasokan mesin serta peralatan industri yang siap didukung layanan purnajual untuk manufaktur, energi, dan operator infrastruktur publik.",
          item1: "Generator &amp; peralatan tenaga listrik",
          item2: "Pompa, katup &amp; kompresor",
          item3: "Alat berat &amp; mesin konstruksi",
          item4: "Suku cadang &amp; kit perawatan",
          item5: "Peralatan keselamatan industri"
        },
        electronics: {
          title: "Elektronik &amp; Teknologi",
          desc: "Sumber pasokan elektronik, infrastruktur TI, dan peralatan komunikasi untuk program teknologi pemerintah dan perusahaan.",
          item1: "Perangkat keras TI &amp; jaringan",
          item2: "Sistem keamanan &amp; pengawasan",
          item3: "Peralatan komunikasi &amp; penyiaran",
          item4: "Elektronik konsumen &amp; peralatan rumah tangga",
          item5: "Energi terbarukan &amp; elektronik daya"
        },
        textiles: {
          title: "Tekstil &amp; Pakaian",
          desc: "Pasokan tekstil, seragam, dan kain teknis untuk kebutuhan institusi, industri, dan ritel.",
          item1: "Seragam institusi &amp; pakaian kerja",
          item2: "Kain teknis &amp; industri",
          item3: "Tekstil &amp; perlengkapan rumah",
          item4: "Pakaian pelindung diri",
          item5: "Lini pakaian siap ritel"
        },
        medical: {
          title: "Perlengkapan Medis &amp; Konsumen",
          desc: "Sumber pasokan yang sesuai standar untuk bahan habis pakai medis, peralatan rumah sakit, dan kebutuhan konsumen sehari-hari untuk program kesehatan publik dan ritel.",
          item1: "Bahan habis pakai medis &amp; APD",
          item2: "Peralatan rumah sakit &amp; diagnostik",
          item3: "Dukungan distribusi farmasi",
          item4: "Produk kebersihan &amp; perawatan diri",
          item5: "Kebutuhan rumah tangga &amp; konsumen"
        }
      },
      services: {
        hero: {
          title: "Layanan Perdagangan &amp; Logistik yang Komprehensif",
          subtitle: "Dari sumber pasokan hingga pengiriman akhir, Arabian Palm mengelola setiap tahap siklus perdagangan agar pembeli institusi dapat melakukan pengadaan dengan percaya diri."
        },
        s1: {
          title: "Sumber Pasokan &amp; Pengadaan",
          desc: "Kami mengidentifikasi, menyeleksi, dan mengelola pemasok berkualitas di enam sektor kami, serta bernegosiasi atas nama Anda untuk mendapatkan persyaratan yang kompetitif dan sesuai standar.",
          point1: "Kualifikasi &amp; audit pemasok",
          point2: "Sumber pasokan melalui tender kompetitif",
          point3: "Negosiasi kontrak &amp; persyaratan"
        },
        s2: {
          title: "Koordinasi Pengiriman &amp; Logistik",
          desc: "Koordinasi menyeluruh pengiriman laut, udara, dan darat, didukung jaringan pengangkut dan mitra pergudangan terverifikasi di jalur perdagangan utama.",
          point1: "Koordinasi pengiriman multimoda",
          point2: "Pergudangan &amp; konsolidasi",
          point3: "Pelacakan pengiriman secara langsung"
        },
        s3: {
          title: "Dukungan Bea Cukai &amp; Dokumentasi",
          desc: "Penyusunan dan verifikasi menyeluruh dokumen pengiriman, bea cukai, dan regulasi agar konsinyasi tetap sesuai standar dan bergerak tanpa hambatan.",
          point1: "Dokumentasi impor / ekspor",
          point2: "Koordinasi pengurusan bea cukai",
          point3: "Kepatuhan terhadap Incoterms 2020 &amp; regulasi"
        },
        s4: {
          title: "Inspeksi &amp; Jaminan Kualitas",
          desc: "Inspeksi pra-pengiriman independen dan pemeriksaan sertifikasi untuk memverifikasi barang memenuhi spesifikasi yang disepakati sebelum meninggalkan negara asal.",
          point1: "Inspeksi pra-pengiriman",
          point2: "Verifikasi spesifikasi &amp; standar",
          point3: "Tinjauan sertifikasi &amp; laporan uji"
        },
        s5: {
          title: "Dukungan Tender &amp; Lelang untuk Kontrak Pemerintah",
          desc: "Dukungan khusus untuk tender sektor publik, mulai dari penyusunan proposal teknis hingga pengajuan dokumen yang sesuai persyaratan.",
          point1: "Penyusunan dokumen tender",
          point2: "Dukungan proposal teknis &amp; komersial",
          point3: "Tinjauan kepatuhan &amp; kelayakan"
        },
        s6: {
          title: "Dukungan Purnajual",
          desc: "Dukungan berkelanjutan setelah pengiriman, termasuk koordinasi garansi, sumber suku cadang, dan manajemen akun untuk pesanan institusi berulang.",
          point1: "Koordinasi garansi &amp; klaim",
          point2: "Sumber suku cadang &amp; pengisian ulang stok",
          point3: "Tindak lanjut akun secara khusus"
        }
      },
      about: {
        hero: {
          title: "Tentang Arabian Palm",
          subtitle: "Rumah dagang internasional yang terdiversifikasi, dibangun untuk memenuhi standar ketat lembaga pemerintah dan perusahaan besar."
        },
        story: {
          eyebrow: "Kisah Kami",
          title: "Rumah Dagang yang Dibangun di Atas Disiplin dan Kepercayaan",
          p1: "Arabian Palm didirikan untuk menjawab kesenjangan yang kami amati di kawasan ini: pembeli institusi membutuhkan mitra dagang yang mampu beroperasi dengan tingkat ketelitian, dokumentasi, dan akuntabilitas yang setara dengan departemen pengadaan mereka sendiri — bukan sekadar pemasok yang mengejar satu pengiriman.",
          p2: "Kini, kami beroperasi sebagai rumah dagang umum yang terdiversifikasi di enam sektor utama, mengelola sumber pasokan, logistik, dan kepatuhan bagi lembaga pemerintah serta perusahaan besar yang tidak dapat menoleransi keterlambatan, ketidakjelasan, maupun ketidaksesuaian."
        },
        mission: { title: "Misi Kami", desc: "Memberikan solusi perdagangan yang sesuai standar, andal, dan hemat biaya, yang memungkinkan lembaga publik dan perusahaan melakukan pengadaan dengan percaya diri, tepat waktu, dan sesuai spesifikasi." },
        vision: { title: "Visi Kami", desc: "Menjadi mitra dagang umum paling tepercaya untuk pengadaan pemerintah dan perusahaan di kawasan ini, dikenal karena integritas, kepatuhan, dan pelaksanaan yang konsisten." },
        values: {
          eyebrow: "Yang Memandu Kami",
          title: "Nilai-Nilai Inti Kami",
          subtitle: "Prinsip-prinsip ini membentuk setiap kerja sama kami, dari pertanyaan pertama hingga pengiriman akhir.",
          v1: { title: "Integritas", desc: "Kami menyampaikan spesifikasi, jadwal, dan persyaratan secara jujur — tanpa jalan pintas dalam hal kepatuhan." },
          v2: { title: "Keandalan", desc: "Kami berkomitmen pada jadwal pengiriman yang dapat diandalkan oleh perencanaan institusi." },
          v3: { title: "Kepatuhan", desc: "Kami beroperasi sesuai standar perdagangan internasional dan regulasi pasar tujuan di setiap tahap." },
          v4: { title: "Kemitraan", desc: "Kami membangun hubungan jangka panjang dengan klien dan pemasok, bukan transaksi sekali jalan." }
        },
        timeline: {
          eyebrow: "Perjalanan Kami",
          title: "Tonggak Pencapaian",
          subtitle: "Tahapan penting dalam membangun rumah dagang yang dapat diandalkan oleh klien institusi.",
          m1: { year: "Tahun 1–2", title: "Fondasi", desc: "Perusahaan didirikan; hubungan sumber pasokan inti dibangun di sektor pertanian dan material konstruksi." },
          m2: { year: "Tahun 3–5", title: "Ekspansi Sektor", desc: "Portofolio diperluas ke peralatan industri, elektronik, dan tekstil." },
          m3: { year: "Tahun 6–9", title: "Pertumbuhan Institusi", desc: "Perjanjian kerangka kerja pasokan pemerintah multi-tahun pertama berhasil diperoleh." },
          m4: { year: "Tahun 10–14", title: "Jaringan Regional", desc: "Kemitraan logistik dan pergudangan diperluas di jalur perdagangan regional utama." },
          m5: { year: "Saat Ini", title: "Rumah Dagang Terdiversifikasi", desc: "Beroperasi di enam sektor dengan fungsi kepatuhan dan jaminan kualitas khusus." }
        },
        leadership: {
          eyebrow: "Tim Kami",
          title: "Kepemimpinan &amp; Tim",
          subtitle: "Tim senior dengan pengalaman mendalam dalam perdagangan internasional, logistik, dan pengadaan sektor publik.",
          role1: { title: "Chief Executive Officer", desc: "Menetapkan strategi perdagangan secara keseluruhan dan mengawasi hubungan dengan klien institusi." },
          role2: { title: "Chief Operating Officer", desc: "Mengarahkan sumber pasokan, logistik, dan pelaksanaan operasional harian di semua sektor." },
          role3: { title: "Kepala Kepatuhan Perdagangan", desc: "Memastikan setiap pengiriman memenuhi persyaratan regulasi, bea cukai, dan Incoterms." },
          role4: { title: "Direktur Logistik", desc: "Mengelola jaringan pengiriman, pergudangan, dan distribusi." }
        },
        presence: {
          eyebrow: "Jangkauan Global",
          title: "Jejak Sumber Pasokan &amp; Pengiriman Global",
          desc: "Arabian Palm memperoleh pasokan dari dan mengirimkan ke pasar di Timur Tengah, Asia, Eropa, dan Afrika, didukung oleh mitra logistik regional yang memahami adat dan persyaratan regulasi setempat.",
          regions: { r1: "Timur Tengah", r2: "Asia", r3: "Eropa", r4: "Afrika" }
        }
      },
      certifications: {
        hero: {
          title: "Sertifikasi &amp; Akreditasi",
          subtitle: "Kerangka kepatuhan kami dibangun berdasarkan standar yang diakui secara internasional. Sertifikat di bawah ini adalah contoh ilustratif yang akan diganti dengan dokumentasi terverifikasi."
        },
        c1: { title: "ISO 9001:2015", desc: "Sistem Manajemen Mutu — contoh ilustratif untuk sertifikat terverifikasi milik klien." },
        c2: { title: "ISO 14001:2015", desc: "Sistem Manajemen Lingkungan — contoh ilustratif untuk sertifikat terverifikasi milik klien." },
        c3: { title: "Kepatuhan Incoterms 2020", desc: "Persyaratan perdagangan diterapkan secara konsisten di seluruh dokumen pengiriman dan kontrak." },
        c4: { title: "Kepatuhan Perdagangan WTO", desc: "Operasional selaras dengan prinsip fasilitasi perdagangan Organisasi Perdagangan Dunia." },
        c5: { title: "Pendaftaran Kamar Dagang", desc: "Anggota terdaftar dengan status baik — nomor sertifikat akan dimasukkan oleh klien." },
        c6: { title: "ISO 45001:2018", desc: "Manajemen Kesehatan &amp; Keselamatan Kerja — contoh ilustratif untuk sertifikat terverifikasi milik klien." },
        placeholderNote: "Sertifikasi ini disajikan sebagai contoh ilustratif. Gantilah dengan nomor sertifikat, tanggal penerbitan, dan dokumen hasil pindai yang sesungguhnya milik organisasi Anda sebelum dipublikasikan.",
        partners: {
          eyebrow: "Jaringan Kami",
          title: "Mitra &amp; Klien Institusi",
          subtitle: "Entri contoh — gantilah dengan nama mitra dan klien yang telah disetujui."
        }
      },
      quote: {
        hero: {
          title: "Ajukan Penawaran",
          subtitle: "Untuk tender pemerintah dan pengadaan perusahaan. Sampaikan kebutuhan Anda dan spesialis perdagangan kami akan merespons dalam satu hari kerja."
        },
        form: {
          note: "Formulir ini ditujukan untuk lembaga pemerintah dan pembeli perusahaan. Semua pengajuan diperlakukan sebagai pertanyaan bisnis yang rahasia.",
          companyLabel: "Nama Perusahaan / Lembaga",
          companyPlaceholder: "misalnya Kementerian Infrastruktur",
          contactLabel: "Nama Kontak",
          contactPlaceholder: "Nama lengkap",
          countryLabel: "Negara",
          countryPlaceholder: "misalnya Arab Saudi",
          emailLabel: "Alamat Email",
          emailPlaceholder: "nama@organisasi.com",
          phoneLabel: "Nomor Telepon",
          phonePlaceholder: "+966 XX XXX XXXX",
          sectorLabel: "Sektor / Produk yang Diminati",
          sectorPlaceholder: "Pilih sektor",
          quantityLabel: "Perkiraan Kuantitas / Volume",
          quantityPlaceholder: "misalnya 500 ton metrik, atau 20 unit",
          messageLabel: "Kebutuhan &amp; Pesan",
          messagePlaceholder: "Jelaskan kebutuhan, spesifikasi, dan jadwal Anda",
          submit: "Kirim Permintaan",
          successTitle: "Terima Kasih — Permintaan Anda Telah Diterima",
          successDesc: "Tim perdagangan kami akan meninjau kebutuhan Anda dan merespons dalam satu hari kerja. (Ini adalah formulir demo front-end; tidak ada data yang dikirimkan.)"
        }
      },
      blog: {
        hero: {
          title: "Berita &amp; Wawasan",
          subtitle: "Pembaruan dari Arabian Palm mengenai perdagangan, logistik, dan perkembangan sektor. Konten contoh ditampilkan di bawah — gantilah dengan artikel resmi organisasi Anda."
        },
        sampleTag: "Konten Contoh",
        readMore: "Baca Selengkapnya",
        post1: {
          title: "Memahami Incoterms 2020 untuk Tender Pemerintah",
          date: "12 Jan 2026",
          excerpt: "Gambaran praktis tentang bagaimana aturan Incoterms 2020 memengaruhi risiko, biaya, dan kewajiban pengiriman dalam kontrak pengadaan sektor publik."
        },
        post2: {
          title: "Membangun Rantai Pasok yang Tangguh untuk Perdagangan Multi-Sektor",
          date: "03 Feb 2026",
          excerpt: "Bagaimana sumber pasokan yang terdiversifikasi di berbagai sektor membantu pembeli institusi mengelola risiko dan menjaga kesinambungan pasokan."
        },
        post3: {
          title: "Panduan Pembeli untuk Inspeksi Kualitas Pra-Pengiriman",
          date: "21 Feb 2026",
          excerpt: "Mengapa inspeksi independen sebelum pengiriman penting untuk kepatuhan, dan apa yang harus diminta pembeli institusi dari pemasok."
        }
      },
      contact: {
        hero: {
          title: "Hubungi Kami",
          subtitle: "Hubungi tim perdagangan kami untuk pertanyaan pengadaan, dukungan tender, atau pertanyaan umum."
        },
        form: {
          nameLabel: "Nama Lengkap",
          namePlaceholder: "Nama Anda",
          emailLabel: "Alamat Email",
          emailPlaceholder: "nama@organisasi.com",
          subjectLabel: "Subjek",
          subjectPlaceholder: "Ada yang bisa kami bantu?",
          messageLabel: "Pesan",
          messagePlaceholder: "Tulis pesan Anda di sini",
          submit: "Kirim Pesan",
          successTitle: "Pesan Terkirim",
          successDesc: "Terima kasih telah menghubungi Arabian Palm. Tim kami akan segera merespons. (Ini adalah formulir demo front-end; tidak ada data yang dikirimkan.)"
        },
        info: {
          title: "Kantor Pusat",
          addressLabel: "Alamat",
          addressValue: "Riyadh, Arab Saudi",
          phoneLabel: "Telepon",
          phoneValue: "+966 XX XXX XXXX",
          emailLabel: "Email",
          emailValue: "info@arabianpalm.com"
        },
        map: {
          title: "Lokasi Kami",
          desc: "Contoh peta — akan diganti dengan peta interaktif sesungguhnya setelah kunci API dikonfigurasi."
        },
        hours: {
          title: "Jam Operasional",
          weekdays: "Minggu – Kamis",
          weekdaysValue: "08.00 – 17.00",
          weekend: "Jumat – Sabtu",
          weekendValue: "Tutup"
        }
      }
    }
  };

  function getByPath(obj, path) {
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;

    var dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Text content
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = getByPath(dict, key);
      if (typeof val === "string") {
        nodes[i].innerHTML = val;
      }
    }

    // Placeholders
    var placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < placeholders.length; p++) {
      var pkey = placeholders[p].getAttribute("data-i18n-placeholder");
      var pval = getByPath(dict, pkey);
      if (typeof pval === "string") placeholders[p].setAttribute("placeholder", pval);
    }

    // aria-label
    var arias = document.querySelectorAll("[data-i18n-aria-label]");
    for (var a = 0; a < arias.length; a++) {
      var akey = arias[a].getAttribute("data-i18n-aria-label");
      var aval = getByPath(dict, akey);
      if (typeof aval === "string") arias[a].setAttribute("aria-label", aval);
    }

    // meta content
    var metas = document.querySelectorAll("[data-i18n-content]");
    for (var m = 0; m < metas.length; m++) {
      var mkey = metas[m].getAttribute("data-i18n-content");
      var mval = getByPath(dict, mkey);
      if (typeof mval === "string") metas[m].setAttribute("content", mval.replace(/&amp;/g, "&"));
    }

    // language switch buttons state
    var langButtons = document.querySelectorAll("[data-lang-option]");
    for (var b = 0; b < langButtons.length; b++) {
      var isActive = langButtons[b].getAttribute("data-lang-option") === lang;
      langButtons[b].setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage unavailable — ignore */
    }

    document.dispatchEvent(new CustomEvent("arabianpalm:langchange", { detail: { lang: lang } }));
  }

  function getInitialLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      saved = null;
    }
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    return DEFAULT_LANG;
  }

  window.ArabianPalmI18n = {
    translations: translations,
    applyLanguage: applyLanguage,
    getInitialLang: getInitialLang,
    SUPPORTED: SUPPORTED
  };

  // Apply as soon as DOM is interactive
  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getInitialLang());

    var switchButtons = document.querySelectorAll("[data-lang-option]");
    for (var i = 0; i < switchButtons.length; i++) {
      switchButtons[i].addEventListener("click", function () {
        applyLanguage(this.getAttribute("data-lang-option"));
      });
    }
  });
})();
