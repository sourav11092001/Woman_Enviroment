/**
 * Women Empowerment Website - Main Application Script
 * Pure ES6+ JavaScript (No external frameworks or libraries)
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Verified Content Data for Reusable Card Sections
     ======================================================================== */
  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 2H20V22H6.5A2.5 2.5 0 0 1 4 19.5V4.5A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.8"/><path d="M9 13.5L8 21L12 19L16 21L15 13.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M2 20H22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none"><path d="M14.7 6.3A1 1 0 0 0 13.3 7.7L16.3 10.7A1 1 0 0 0 17.7 9.3L14.7 6.3Z" stroke="currentColor" stroke-width="1.6"/><path d="M12 20H21M16.5 3.5A2.121 2.121 0 0 1 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 7V5A2 2 0 0 1 10 3H14A2 2 0 0 1 16 5V7" stroke="currentColor" stroke-width="1.8"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M3.6 9H20.4M3.6 15H20.4M12 3A14 14 0 0 1 12 21M12 3A14 14 0 0 0 12 21" stroke="currentColor" stroke-width="1.6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none"><path d="M22 16.92V19.92A2 2 0 0 1 19.82 21.92A19.79 19.79 0 0 1 2.08 4.18A2 2 0 0 1 4.08 2H7.08A2 2 0 0 1 9.08 3.72C9.2 4.68 9.44 5.62 9.78 6.52A2 2 0 0 1 9.33 8.63L8.06 9.9A16 16 0 0 0 14.1 15.94L15.37 14.67A2 2 0 0 1 17.48 14.22C18.38 14.56 19.32 14.8 20.28 14.92A2 2 0 0 1 22 16.92Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L4 6.5V12C4 16.8 7.4 20.6 12 22C16.6 20.6 20 16.8 20 12V6.5L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V7A4 4 0 0 1 16 7V11" stroke="currentColor" stroke-width="1.8"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.6A4.5 4.5 0 0 1 20 9.5C20 15.2 12 21 12 21Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M18.5 16L19.3 18.2L21.5 19L19.3 19.8L18.5 22L17.7 19.8L15.5 19L17.7 18.2L18.5 16Z" stroke="currentColor" stroke-width="1.5"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3V20M5 20H19M4 7H20M6 7L3 13A3 3 0 0 0 9 13L6 7ZM18 7L15 13A3 3 0 0 0 21 13L18 7Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const EDUCATION_TOPICS = [
    {
      title: 'Importance of Girls Education',
      tag: 'Foundation',
      icon: ICONS.book,
      accent: 'pink',
      description: 'Educating girls strengthens families, improves community health outcomes, delays early marriage, and expands economic independence.',
      points: [
        'Builds confidence, critical thinking, and informed decision-making.',
        'Supports lifelong financial independence and leadership participation.',
        'Protected as a fundamental right for children aged 6–14 in India.'
      ],
      linkLabel: 'Ministry of Education',
      linkUrl: 'https://www.education.gov.in/'
    },
    {
      title: 'Scholarships for Girls',
      tag: 'Financial Aid',
      icon: ICONS.award,
      accent: 'green',
      description: 'Verified central and state scholarships reduce financial barriers for school, undergraduate, and technical education.',
      points: [
        'Use the National Scholarship Portal (NSP) for verified central and state schemes.',
        'Includes AICTE Pragati Scholarship for girl students pursuing technical education.',
        'Always apply only through official .gov.in portals to avoid third-party scams.'
      ],
      linkLabel: 'National Scholarship Portal',
      linkUrl: 'https://scholarships.gov.in/'
    },
    {
      title: 'Online Education',
      tag: 'Flexible Learning',
      icon: ICONS.laptop,
      accent: 'pink',
      description: 'Free, government-supported digital learning platforms help women study anytime from home at zero tuition cost.',
      points: [
        'SWAYAM offers free online courses from school to postgraduate levels.',
        'DIKSHA provides school curriculum resources across Indian languages.',
        'Ideal for students balancing family responsibilities or remote locations.'
      ],
      linkLabel: 'Visit SWAYAM Portal',
      linkUrl: 'https://swayam.gov.in/'
    },
    {
      title: 'Skill Development',
      tag: 'Career Ready',
      icon: ICONS.tools,
      accent: 'green',
      description: 'Vocational and industry-certified training programs equip women with practical, job-ready capabilities.',
      points: [
        'Explore certified courses on Skill India Digital across IT, textiles, healthcare, and beauty.',
        'Short-term skill certification helps bridge gaps to employment or self-employment.',
        'Encourages participation in non-traditional and emerging technical trades.'
      ],
      linkLabel: 'Skill India Digital',
      linkUrl: 'https://www.skillindiadigital.gov.in/'
    },
    {
      title: 'Career Opportunities',
      tag: 'Growth',
      icon: ICONS.briefcase,
      accent: 'pink',
      description: 'Guidance on STEM careers, civil services, teaching, healthcare, and remote digital work expands professional horizons.',
      points: [
        'National Career Service (NCS) connects job seekers with verified openings and counseling.',
        'Build a focused resume highlighting projects, internships, and certifications.',
        'Mentorship networks help women re-enter the workforce after career breaks.'
      ],
      linkLabel: 'National Career Service',
      linkUrl: 'https://www.ncs.gov.in/'
    },
    {
      title: 'Digital Literacy',
      tag: 'Essential Skill',
      icon: ICONS.globe,
      accent: 'green',
      description: 'Learning safe internet navigation, digital banking, and online documentation empowers women in everyday life.',
      points: [
        'Enables safe use of UPI, DigiLocker, online government services, and email.',
        'Builds awareness against phishing, OTP fraud, and misinformation.',
        'Creates pathways to remote freelancing and digital entrepreneurship.'
      ],
      linkLabel: 'DigiLocker Portal',
      linkUrl: 'https://www.digilocker.gov.in/'
    }
  ];

  const SAFETY_TOPICS = [
    {
      title: 'Women Helpline - 181',
      tag: '24/7 Toll-Free',
      icon: ICONS.phone,
      accent: 'green',
      description: 'Dedicated nationwide 24-hour helpline offering immediate response, counseling, and linkage to One Stop Centres (Sakhi).',
      tel: '181',
      points: [
        'Dial 181 from any mobile or landline in India during distress.',
        'Connects women facing violence or harassment with police, medical, and legal support.',
        'Available free of charge 24 hours a day.'
      ]
    },
    {
      title: 'Emergency Assistance - 112',
      tag: 'National ERSS',
      icon: ICONS.shield,
      accent: 'pink',
      description: 'Single pan-India Emergency Response Support System integrating Police, Fire, and Ambulance services in one number.',
      tel: '112',
      points: [
        'Dial 112 in urgent life-safety, crime, or medical emergencies.',
        'Supports emergency location dispatch through the 112 India mobile app as well.',
        'Works across states and union territories under ERSS.'
      ]
    },
    {
      title: 'Cyber Safety Awareness',
      tag: 'Digital Security',
      icon: ICONS.lock,
      accent: 'green',
      description: 'Stay protected from online stalking, impersonation, blackmail, and non-consensual sharing of images.',
      points: [
        'Use strong, unique passwords and enable two-factor authentication (2FA).',
        'Preserve screenshots, URLs, and chat logs as evidence if harassed online.',
        'Report cybercrimes promptly on the official National Cyber Crime Reporting Portal.'
      ],
      linkLabel: 'cybercrime.gov.in',
      linkUrl: 'https://cybercrime.gov.in/'
    },
    {
      title: 'Self Defence Awareness',
      tag: 'Preparedness',
      icon: ICONS.shield,
      accent: 'pink',
      description: 'Situational awareness, firm verbal boundaries, and basic defensive techniques build confidence in public spaces.',
      points: [
        'Stay alert to surroundings, exits, and well-lit routes while commuting.',
        'Learn basic escape holds targeting vulnerable areas to break free and seek help.',
        'Keep emergency contacts accessible on your lock screen.'
      ]
    },
    {
      title: 'Domestic Violence Awareness',
      tag: 'Support & Care',
      icon: ICONS.heart,
      accent: 'green',
      description: 'Domestic abuse—whether physical, emotional, verbal, or economic—is never acceptable and support services are available.',
      points: [
        'One Stop Centres (Sakhi) provide shelter, counseling, medical aid, and legal help under one roof.',
        'Women can call 181 or approach a Protection Officer under the PWDVA, 2005.',
        'Reach out to trusted family, community workers, or verified helplines early.'
      ]
    },
    {
      title: 'Online Safety Tips',
      tag: 'Prevention',
      icon: ICONS.lock,
      accent: 'pink',
      description: 'Simple privacy habits keep your personal data, location, and social media accounts safe from misuse.',
      points: [
        'Set social profiles to private and restrict who can view phone numbers or home addresses.',
        'Never share OTPs, Aadhaar/banking credentials, or private photos under pressure.',
        'Verify unfamiliar job offers or scholarship links before clicking.'
      ]
    }
  ];

  const HEALTH_TOPICS = [
    {
      title: "Women's Health Awareness",
      tag: 'Lifelong Care',
      icon: ICONS.heart,
      accent: 'pink',
      description: 'Understanding anemia prevention, reproductive health, bone strength, and hormonal balance at every stage of life.',
      points: [
        'Watch for signs of iron deficiency (fatigue, dizziness) and consult a doctor.',
        'Understand normal bodily changes across adolescence, adulthood, and menopause.',
        'Avoid self-medication and rely on qualified healthcare professionals.'
      ]
    },
    {
      title: 'Menstrual Hygiene',
      tag: 'Dignity & Health',
      icon: ICONS.sparkles,
      accent: 'green',
      description: 'Safe, clean menstrual practices prevent infections and remove unnecessary stigma from a natural biological process.',
      points: [
        'Change sanitary pads or clean menstrual products every 4–6 hours.',
        'Wash hands before and after changing, and dispose of used pads safely wrapped.',
        'Consult a doctor for severe pain, unusually heavy bleeding, or irregular cycles.'
      ]
    },
    {
      title: 'Nutrition and Fitness',
      tag: 'Daily Energy',
      icon: ICONS.heart,
      accent: 'pink',
      description: 'Balanced meals rich in iron, protein, calcium, and vitamins paired with daily movement keep mind and body strong.',
      points: [
        'Include leafy greens, lentils, whole grains, fruits, nuts, and dairy or fortified foods.',
        'Pair iron-rich foods with vitamin C (lemon, amla, citrus) for better absorption.',
        'Aim for at least 30 minutes of walking, yoga, or active movement most days.'
      ]
    },
    {
      title: 'Mental Health Awareness',
      tag: 'Emotional Care',
      icon: ICONS.sparkles,
      accent: 'green',
      description: 'Mental wellbeing matters just as much as physical health; speaking openly about stress or anxiety is a sign of strength.',
      points: [
        'Prioritize adequate sleep, healthy boundaries, and supportive conversations.',
        'Seek counseling or Tele-MANAS (Government mental health helpline 14416) if overwhelmed.',
        'Recognize persistent sadness, burnout, or anxiety early and ask for help.'
      ]
    },
    {
      title: 'Regular Health Checkups',
      tag: 'Prevention',
      icon: ICONS.shield,
      accent: 'pink',
      description: 'Routine checkups detect conditions like anemia, thyroid imbalance, diabetes, and cancers early when treatment works best.',
      points: [
        'Schedule periodic hemoglobin, blood pressure, and blood sugar checks.',
        'Discuss age-appropriate breast and cervical cancer screening with a gynecologist.',
        'Utilize government primary health centres and Ayushman Arogya Mandirs.'
      ]
    },
    {
      title: 'Personal Hygiene',
      tag: 'Everyday Wellness',
      icon: ICONS.sparkles,
      accent: 'green',
      description: 'Clean daily hygiene habits protect against urinary tract infections, skin irritation, and preventable illnesses.',
      points: [
        'Drink plenty of clean water throughout the day and avoid holding urine for long periods.',
        'Wear breathable cotton undergarments and keep intimate areas clean and dry.',
        'Wash hands regularly with soap before meals and after using restrooms.'
      ]
    }
  ];

  const GOVERNMENT_SCHEMES = [
    {
      title: 'Beti Bachao Beti Padhao',
      tag: 'Girl Child Welfare',
      description: 'A flagship Government of India initiative focused on preventing gender-biased sex selection, ensuring survival and protection of the girl child, and promoting girls’ education.',
      eligibility: 'Nationwide awareness and multi-sectoral district-level initiative focused on girls and families (no direct cash transfer component under BBBP).',
      benefits: 'Drives community mobilization, improves school enrolment and retention of girls, and strengthens gender equality across districts.',
      linkLabel: 'Ministry of WCD',
      linkUrl: 'https://wcd.gov.in/'
    },
    {
      title: 'Sukanya Samriddhi Yojana',
      tag: 'Savings Scheme',
      description: 'A small-deposit savings scheme backed by the Government of India designed to build long-term financial security for a girl child’s higher education and future.',
      eligibility: 'Parents or legal guardians can open an account for a girl child below 10 years of age (maximum two girls per family, with standard twin/triplet exceptions).',
      benefits: 'Offers government-notified interest rates, tax benefits under Section 80C (as per prevailing tax rules), and partial withdrawal support for higher education after age 18.',
      linkLabel: 'National Savings Institute',
      linkUrl: 'https://www.nsiindia.gov.in/'
    },
    {
      title: 'Pradhan Mantri Matru Vandana Yojana',
      tag: 'Maternity Support',
      description: 'A centrally sponsored maternity benefit program providing direct financial support and promoting improved health and nutrition for pregnant and lactating women.',
      eligibility: 'Pregnant women and lactating mothers (excluding those in regular government/PSU employment or receiving similar statutory benefits) meeting official registration and checkup norms.',
      benefits: 'Provides Direct Benefit Transfer (DBT) maternity cash assistance for the first child (and for a second child if it is a girl under PMMVY 2.0 guidelines) to support nutrition and rest.',
      linkLabel: 'PMMVY Official Portal',
      linkUrl: 'https://pmmvy.wcd.gov.in/'
    },
    {
      title: 'Women Entrepreneurship Schemes',
      tag: 'Self-Reliance',
      description: 'Central initiatives including Stand-Up India and Pradhan Mantri Mudra Yojana (PMMY) help women founders start and scale micro and small enterprises.',
      eligibility: 'Indian women entrepreneurs aged 18+ starting greenfield enterprises (Stand-Up India) or non-farm income-generating micro/small businesses (PMMY) meeting bank norms.',
      benefits: 'Facilitates institutional bank loans (such as ₹10 lakh to ₹1 crore under Stand-Up India, or collateral-free Mudra micro-loans) alongside mentorship and handholding.',
      linkLabel: 'Stand-Up India Portal',
      linkUrl: 'https://www.standupmitra.in/'
    },
    {
      title: 'Women Education Support Schemes',
      tag: 'Education Support',
      description: 'Initiatives such as the AICTE Pragati Scholarship and Kasturba Gandhi Balika Vidyalaya (KGBV) encourage girls to complete schooling and enter technical fields.',
      eligibility: 'Criteria vary by scheme—for example, Pragati supports girl students admitted to AICTE-approved diploma/degree courses meeting family income criteria.',
      benefits: 'Provides annual tuition/contingency scholarship support (Pragati) or residential schooling support for girls from disadvantaged communities (KGBV).',
      linkLabel: 'Check NSP Eligibility',
      linkUrl: 'https://scholarships.gov.in/'
    }
  ];

  const WOMEN_RIGHTS = [
    {
      title: 'Right to Education',
      tag: 'Article 21A & RTE',
      icon: ICONS.book,
      accent: 'green',
      description: 'Every child—including every girl aged 6 to 14—has a fundamental right to free and compulsory elementary education.',
      points: [
        'Guaranteed under Article 21A of the Constitution of India and the RTE Act, 2009.',
        'Schools cannot discriminate on the basis of gender during admission or participation.',
        'Awareness note: For specific school admission grievances, contact local education authorities.'
      ]
    },
    {
      title: 'Right to Equality',
      tag: 'Articles 14, 15 & 16',
      icon: ICONS.scale,
      accent: 'pink',
      description: 'The Constitution guarantees equality before law and prohibits discrimination on grounds of sex in public life and employment.',
      points: [
        'Article 14 ensures equal protection of laws for all citizens.',
        'Article 15 forbids sex-based discrimination while enabling special provisions for women.',
        'Article 16 guarantees equal opportunity in public employment.'
      ]
    },
    {
      title: 'Workplace Rights',
      tag: 'POSH & Maternity',
      icon: ICONS.briefcase,
      accent: 'green',
      description: 'Laws protect women against sexual harassment at work, guarantee maternity leave benefits, and mandate fair remuneration.',
      points: [
        'The POSH Act, 2013 requires workplaces with 10+ employees to maintain an Internal Committee.',
        'The Maternity Benefit (Amendment) Act provides paid maternity leave for eligible employees.',
        'Equal Remuneration laws protect equal pay for equal work.'
      ]
    },
    {
      title: 'Protection Against Domestic Violence',
      tag: 'PWDVA, 2005',
      icon: ICONS.shield,
      accent: 'pink',
      description: 'The Protection of Women from Domestic Violence Act, 2005 protects women from physical, emotional, sexual, verbal, and economic abuse.',
      points: [
        'Covers wives, mothers, daughters, sisters, and women in shared domestic households.',
        'Provides access to protection orders, residence rights, and monetary relief via courts.',
        'Immediate assistance is available via Women Helpline 181 or Protection Officers.'
      ]
    },
    {
      title: 'Legal Awareness',
      tag: 'Free Legal Aid',
      icon: ICONS.scale,
      accent: 'green',
      description: 'Women in India are entitled to free legal aid services regardless of income through Legal Services Authorities.',
      points: [
        'Under Section 12 of the Legal Services Authorities Act, 1987, women qualify for free legal aid.',
        'NALSA (National Legal Services Authority) and State/District authorities assist with legal representation.',
        'General awareness only—always consult a qualified lawyer for specific legal matters.'
      ],
      linkLabel: 'NALSA Official Site',
      linkUrl: 'https://nalsa.gov.in/'
    },
    {
      title: 'Property and Inheritance Rights',
      tag: 'Equal Share',
      icon: ICONS.award,
      accent: 'pink',
      description: 'Daughters have equal birthrights in ancestral coparcenary property under the Hindu Succession (Amendment) Act, 2005.',
      points: [
        'Daughters hold equal rights and liabilities in coparcenary property whether married or unmarried.',
        'Women have full ownership rights over self-acquired property and Stridhan.',
        'Consult a qualified property advocate for personal-law-specific inheritance questions.'
      ]
    }
  ];

  /* ========================================================================
     2. Reusable Card & Scheme Renderers (Safe DOM Construction)
     ======================================================================== */
  function createInfoCard(item, index, categoryName) {
    const card = document.createElement('article');
    card.className = 'info-card reveal';
    card.setAttribute('data-reveal', '');
    card.setAttribute('data-delay', String(index % 3));

    const topRow = document.createElement('div');
    topRow.className = 'card-top-row';

    const iconWrap = document.createElement('div');
    iconWrap.className = `card-icon ${item.accent === 'green' ? 'icon-green' : 'icon-pink'}`;
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = item.icon;

    const tag = document.createElement('span');
    tag.className = `card-tag ${item.accent === 'green' ? 'tag-green' : 'tag-pink'}`;
    tag.textContent = item.tag;

    topRow.append(iconWrap, tag);

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.className = 'card-text';
    desc.textContent = item.description;

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    if (item.tel) {
      const telBtn = document.createElement('a');
      telBtn.href = `tel:${item.tel}`;
      telBtn.className = 'btn btn-primary btn-sm';
      telBtn.textContent = `Call ${item.tel}`;
      actions.appendChild(telBtn);
    }

    const learnBtn = document.createElement('button');
    learnBtn.type = 'button';
    learnBtn.className = item.tel ? 'btn btn-secondary btn-sm' : 'btn btn-secondary btn-sm';
    learnBtn.textContent = 'Learn More';
    learnBtn.addEventListener('click', () => openModal(item, categoryName, learnBtn));
    actions.appendChild(learnBtn);

    card.append(topRow, title, desc, actions);
    return card;
  }

  function createSchemeCard(scheme, index) {
    const card = document.createElement('article');
    card.className = 'scheme-card reveal';
    card.setAttribute('data-reveal', '');
    card.setAttribute('data-delay', String(index % 3));

    const tag = document.createElement('span');
    tag.className = 'card-tag tag-green';
    tag.textContent = scheme.tag;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = scheme.title;

    const desc = document.createElement('p');
    desc.className = 'card-text';
    desc.textContent = scheme.description;

    const metaList = document.createElement('div');
    metaList.className = 'scheme-meta-list';

    const eligItem = document.createElement('p');
    eligItem.className = 'scheme-meta-item';
    const eligStrong = document.createElement('strong');
    eligStrong.textContent = 'Eligibility: ';
    eligItem.append(eligStrong, document.createTextNode(scheme.eligibility));

    const benItem = document.createElement('p');
    benItem.className = 'scheme-meta-item';
    const benStrong = document.createElement('strong');
    benStrong.textContent = 'Benefits: ';
    benItem.append(benStrong, document.createTextNode(scheme.benefits));

    metaList.append(eligItem, benItem);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const learnBtn = document.createElement('button');
    learnBtn.type = 'button';
    learnBtn.className = 'btn btn-primary btn-sm';
    learnBtn.textContent = 'Learn More';
    learnBtn.addEventListener('click', () => openModal({
      title: scheme.title,
      tag: scheme.tag,
      description: scheme.description,
      eligibility: scheme.eligibility,
      benefits: scheme.benefits,
      linkLabel: scheme.linkLabel,
      linkUrl: scheme.linkUrl
    }, 'Government Scheme', learnBtn));

    const portalLink = document.createElement('a');
    portalLink.href = scheme.linkUrl;
    portalLink.target = '_blank';
    portalLink.rel = 'noopener noreferrer';
    portalLink.className = 'btn btn-secondary btn-sm';
    portalLink.textContent = 'Official Site';

    actions.append(learnBtn, portalLink);
    card.append(tag, title, desc, metaList, actions);
    return card;
  }

  function renderGrid(containerId, items, categoryName, builder) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const fragment = document.createDocumentFragment();
    items.forEach((item, index) => {
      fragment.appendChild(builder(item, index, categoryName));
    });
    container.appendChild(fragment);
  }

  renderGrid('education-grid', EDUCATION_TOPICS, 'Women Education', createInfoCard);
  renderGrid('safety-grid', SAFETY_TOPICS, 'Women Safety', createInfoCard);
  renderGrid('health-grid', HEALTH_TOPICS, 'Health & Hygiene', createInfoCard);
  renderGrid('schemes-grid', GOVERNMENT_SCHEMES, 'Government Schemes', createSchemeCard);
  renderGrid('rights-grid', WOMEN_RIGHTS, 'Women Rights', createInfoCard);

  /* ========================================================================
     3. Accessible Detail Modal
     ======================================================================== */
  const modalBackdrop = document.getElementById('detail-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDetails = document.getElementById('modal-details');
  const modalFooter = document.getElementById('modal-footer');
  let lastFocusedTrigger = null;

  function openModal(item, categoryName, triggerEl) {
    if (!modalBackdrop) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalCategory.textContent = `${categoryName} • ${item.tag}`;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.description;

    modalDetails.innerHTML = '';
    modalFooter.innerHTML = '';

    if (Array.isArray(item.points) && item.points.length > 0) {
      const list = document.createElement('ul');
      item.points.forEach((pointText) => {
        const li = document.createElement('li');
        li.textContent = pointText;
        list.appendChild(li);
      });
      modalDetails.appendChild(list);
    }

    if (item.eligibility) {
      const pElig = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = 'Verified Eligibility: ';
      pElig.append(strong, document.createTextNode(item.eligibility));
      modalDetails.appendChild(pElig);
    }

    if (item.benefits) {
      const pBen = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = 'Key Benefits: ';
      pBen.append(strong, document.createTextNode(item.benefits));
      modalDetails.appendChild(pBen);
    }

    if (item.tel) {
      const callLink = document.createElement('a');
      callLink.href = `tel:${item.tel}`;
      callLink.className = 'btn btn-primary btn-sm';
      callLink.textContent = `Call ${item.tel} Now`;
      modalFooter.appendChild(callLink);
    }

    if (item.linkUrl) {
      const extLink = document.createElement('a');
      extLink.href = item.linkUrl;
      extLink.target = '_blank';
      extLink.rel = 'noopener noreferrer';
      extLink.className = 'btn btn-primary btn-sm';
      extLink.textContent = `Visit ${item.linkLabel || 'Official Portal'}`;
      modalFooter.appendChild(extLink);
    }

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn btn-secondary btn-sm';
    doneBtn.textContent = 'Close';
    doneBtn.addEventListener('click', closeModal);
    modalFooter.appendChild(doneBtn);

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      modalBackdrop.classList.add('is-open');
      modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    const finishClose = () => {
      modalBackdrop.hidden = true;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 260);
    }
  }

  if (modalCloseBtn && modalBackdrop) {
    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     4. Sticky Header, Scroll Progress, Back-to-Top & Mobile Navigation
     ======================================================================== */
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMobileMenuState(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    primaryNav.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuState(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 960) {
          setMobileMenuState(false);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (
        window.innerWidth < 960 &&
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMobileMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && primaryNav.classList.contains('is-open')) {
        setMobileMenuState(false);
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeModal();
      } else if (primaryNav && primaryNav.classList.contains('is-open')) {
        setMobileMenuState(false);
        navToggle.focus();
      }
    }
  });

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (scrollProgress) {
      scrollProgress.style.width = `${progress.toFixed(1)}%`;
    }

    if (backToTopBtn) {
      const showBtn = scrollY > 420;
      if (showBtn && backToTopBtn.hidden) {
        backToTopBtn.hidden = false;
        requestAnimationFrame(() => backToTopBtn.classList.add('is-visible'));
      } else if (!showBtn && !backToTopBtn.hidden) {
        backToTopBtn.classList.remove('is-visible');
        window.setTimeout(() => {
          if ((window.scrollY || window.pageYOffset) <= 420) {
            backToTopBtn.hidden = true;
          }
        }, 280);
      }
    }
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     5. Active Navigation Section Highlighting (IntersectionObserver)
     ======================================================================== */
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     6. Scroll Reveal & Verified Counter Animations
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  const counterElements = Array.from(document.querySelectorAll('[data-counter]'));

  function animateCounter(el) {
    const target = Number(el.dataset.target);
    if (!Number.isFinite(target) || el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 700;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = String(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counterElements.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counterElements.forEach((el) => counterObserver.observe(el));
  }

  /* ========================================================================
     7. Contact Form Validation & Accessible Feedback
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const VALIDATORS = {
    fullName: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      return '';
    },
    email: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your email address.';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(trimmed)) return 'Please enter a valid email address (e.g., name@example.com).';
      return '';
    },
    phone: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your phone number.';
      const digitsOnly = trimmed.replace(/[\s\-()+]/g, '');
      if (!/^\d{10,15}$/.test(digitsOnly)) {
        return 'Please enter a valid 10 to 15 digit phone number.';
      }
      return '';
    },
    subject: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    },
    message: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Please write your message.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters long.';
      return '';
    }
  };

  function validateField(field) {
    const validator = VALIDATORS[field.name];
    if (!validator) return true;

    const errorEl = document.getElementById(`${field.id}-error`);
    const errorMsg = validator(field.value);

    if (errorMsg) {
      field.setAttribute('aria-invalid', 'true');
      field.classList.remove('is-valid');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    }

    field.setAttribute('aria-invalid', 'false');
    field.classList.add('is-valid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  function clearFormFeedback() {
    if (!contactForm) return;
    const fields = contactForm.querySelectorAll('.form-input');
    fields.forEach((field) => {
      field.removeAttribute('aria-invalid');
      field.classList.remove('is-valid');
      const errorEl = document.getElementById(`${field.id}-error`);
      if (errorEl) errorEl.textContent = '';
    });

    if (formStatus) {
      formStatus.hidden = true;
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }
  }

  if (contactForm) {
    const fields = Array.from(contactForm.querySelectorAll('.form-input'));

    fields.forEach((field) => {
      field.addEventListener('blur', () => {
        if (field.value.trim() !== '' || field.hasAttribute('aria-invalid')) {
          validateField(field);
        }
      });

      field.addEventListener('input', () => {
        if (field.hasAttribute('aria-invalid')) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalidField = null;
      let isFormValid = true;

      fields.forEach((field) => {
        const valid = validateField(field);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidField) firstInvalidField = field;
        }
      });

      if (!isFormValid) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.className = 'form-status is-error';
          formStatus.textContent = 'Please correct the highlighted fields before submitting.';
        }
        if (firstInvalidField) firstInvalidField.focus();
        return;
      }

      const senderName = contactForm.elements.fullName.value.trim();
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.className = 'form-status is-success';
        formStatus.textContent = `Thank you, ${senderName}! Your message has been validated locally. Note: Because this is a static awareness website without a backend server, no data has been transmitted externally.`;
      }
      contactForm.reset();
      fields.forEach((field) => {
        field.removeAttribute('aria-invalid');
        field.classList.remove('is-valid');
      });
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        window.setTimeout(clearFormFeedback, 0);
      });
    }
  }

  /* ========================================================================
     8. Footer Dynamic Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
