/**
 * Comprehensive clinical data for Gut Health & related condition pages
 * Pragmatic Nutrition - Meenu Balaji, M.H.Sc
 */

export const GUT_HERO = {
  badge: 'GUT HEALTH & DIGESTIVE WELLNESS • EVIDENCE-BASED',
  title: 'Meenu Balaji, Gut Health Nutritionist in Vancouver, BC: Personalised Plans for IBS, Bloating & SIBO',
  subtitle:
    "Struggling with bloating, acidity, SIBO, or IBS that keeps coming back? The problem isn't your willpower; every gut is different, and generic diets rarely work.",
  intro:
    "Meenu Balaji is a gut health nutritionist with 14 years of experience across India, the UK, and New Zealand. At Pragmatic Nutrition, we consider digestive comfort, food tolerance and your daily routines when developing personalised nutrition guidance.",
  stats: [
    { value: '4,500+', label: 'Clients', sub: 'Trusted by 4,500+ clients' },
    { value: '14+ Yrs', label: 'Clinical Expertise', sub: 'India, UK & New Zealand' },
    { value: '8–12 Wks', label: 'Results', sub: 'Results vary between individuals' },
    { value: 'Food-First', label: 'Indian Cuisine', sub: 'Zero starvation or generic charts' }
  ],
  locationsNote: 'Based in Vancouver, BC · Online consultations',
  heroImage: '/images/heroes/stock/gut-health-hub.jpg',
  heroImageAlt: 'Probiotic yogurt bowl topped with fresh figs, hemp seeds and toasted coconut',
  heroImageCaption: 'Microbiome-Led Indian Gut Protocols'
}

export const COMMON_SYMPTOMS = [
  {
    id: 'bloating',
    title: 'Post-Meal Bloating & Distension',
    desc: 'Waking up with a flat stomach but looking pregnant by evening. Trapped gas, abdominal tightness, and visible distension after simple meals.',
    tag: 'SIBO / Fermentation'
  },
  {
    id: 'acidity',
    title: 'Chronic Acidity, Heartburn & GERD',
    desc: 'Burning chest sensation, sour regurgitation, throat irritation, and heavy reliance on daily PPI antacids that mask the underlying dysfunction.',
    tag: 'Gastric Motility'
  },
  {
    id: 'ibs',
    title: 'Irritable Bowel Syndrome (IBS)',
    desc: 'Unpredictable bowels—sudden urgency, diarrhea (IBS-D), chronic constipation (IBS-C), or painful alternating patterns with visceral hypersensitivity.',
    tag: 'Gut-Brain Axis'
  },
  {
    id: 'food-intolerances',
    title: 'Food Sensitivities & Post-Meal Fatigue',
    desc: 'Mysterious reactions to gluten, dairy, onions, garlic, or histamine foods. Feeling sluggish, brain-fogged, or exhausted within an hour of eating.',
    tag: 'Enzyme & Barrier Issue'
  },
  {
    id: 'constipation',
    title: 'Sluggish Motility & Incomplete Evacuation',
    desc: 'Straining, hard stools, skipping days without bowel movements, or the persistent feeling that your bowel hasn’t completely emptied.',
    tag: 'Slow Transit & Hydration'
  },
  {
    id: 'leaky-gut',
    title: 'Leaky Gut & Systemic Inflammation',
    desc: 'Intestinal permeability causing widespread inflammation, skin flare-ups (acne, eczema), histamine rushes, and gut-related hormonal or PCOS symptoms.',
    tag: 'Mucosal Barrier'
  }
]

export const WHY_STANDARD_DIETS_FAIL = {
  eyebrow: 'THE PROBLEM WITH GENERIC DIETS',
  heading: 'Why Most Gut Treatments Give Only Temporary Relief',
  lead:
    'Persistent digestive issues can feel overwhelming after trying multiple diets, supplements, or quick fixes. The problem is rarely your willpower—it is almost always a lack of clarity about what is actually driving your gut symptoms.',
  points: [
    {
      title: 'The Elimination Trap',
      desc: 'Cutting out gluten, dairy, lentils, and spices gives short-term calm but starves your microbiome. When you reintroduce food, symptoms return worse than before because the gut lining was never repaired.'
    },
    {
      title: 'Western Diets That Ignore Indian Food Culture',
      desc: 'Standard Western low-FODMAP charts tell you to eat kale and quinoa while banning dal, sambhar, and rasam. We restore gut tolerance using traditional Indian cooking methods, balanced spices, and familiar comfort staples.'
    },
    {
      title: 'Random Probiotics & Blind Cleanses',
      desc: 'Commercial probiotic capsules contain arbitrary bacterial strains that often exacerbate SIBO and histamine reactions. Probiotics must be strategically targeted, not blindly consumed.'
    },
    {
      title: 'Ignoring The Gut-Brain & Stress Axis',
      desc: 'Digestion requires a parasympathetic "rest and digest" state. Without addressing mealtime pace, chewing physiology, and vagal tone, food remains partially fermented in the gut.'
    }
  ]
}

export const THREE_PHASE_ROADMAP = [
  {
    step: '01',
    phase: 'Phase 1: Reset & Calm',
    timeline: 'Weeks 1 – 4',
    badge: 'Immediate Comfort',
    title: 'Soothe Gut Lining & Reduce Acute Inflammation',
    desc: 'We map your specific trigger foods, quiet down visceral nerve hypersensitivity, and introduce easily digestible Indian comfort meals.',
    highlights: [
      'Targeted trigger substitution without starvation',
      'Digestive tea protocols (ajwain, jeera, ginger infusion)',
      'Meal spacing & circadian eating rhythm alignment',
      'Baseline symptom scoring & Bristol stool logging'
    ]
  },
  {
    step: '02',
    phase: 'Phase 2: Restore & Repair',
    timeline: 'Weeks 5 – 12',
    badge: 'Digestive Wellness',
    title: 'Heal Mucosal Barrier & Optimize Digestive Secretions',
    desc: 'We rebuild the gut lining, support natural stomach acid and pancreatic enzyme production, and clear bacterial overgrowth.',
    highlights: [
      'Mucosal barrier support (L-glutamine, zinc carnosine, polyphenol foods)',
      'Microbial balancing (antimicrobial herbal support for SIBO when indicated)',
      'Enzymatic priming for smooth carbohydrate & fat digestion',
      'Regular 10-day video check-ins to monitor mucosal response'
    ]
  },
  {
    step: '03',
    phase: 'Phase 3: Rebuild & Sustain',
    timeline: 'Weeks 13 – 24',
    badge: 'Lasting Food Freedom',
    title: 'Microbial Diversification & Confident Reintroduction',
    desc: 'Systematically reintroduce previously sensitive foods (beans, regional lentils, dairy, fermentable fibers) to expand your microbiome diversity.',
    highlights: [
      'Phased FODMAP, dairy, and gluten reintroduction trials',
      'Prebiotic fiber expansion to nourish beneficial short-chain fatty acids (SCFAs)',
      'Vagus nerve regulation & stress resilience habits',
      'Long-term maintenance toolkit for dining out and travel'
    ]
  }
]

export const DIAGNOSTICS = [
  {
    name: 'GI-MAP Stool DNA Analysis',
    tag: 'Stool Microbiome & Pathogens',
    desc: 'Quantitative PCR analysis measuring commensal bacteria, parasites, fungal candida, digestive elastase, secretory IgA, and zonulin (intestinal permeability).'
  },
  {
    name: 'SIBO Lactulose Breath Test',
    tag: 'Small Intestinal Bacterial Overgrowth',
    desc: 'Non-invasive breath collection measuring hydrogen and methane gases produced by bacteria in the small intestine to diagnose SIBO and intestinal methanogen overgrowth (IMO).'
  },
  {
    name: 'Food Intolerance & Symptom Mapping',
    tag: 'Clinical Food Journaling',
    desc: 'Structured symptom tracking correlating meal timing, spice blends, and cooking methods with digestive responses to distinguish true sensitivities from motility distress.'
  },
  {
    name: 'Targeted Blood Chemistry Review',
    tag: 'Metabolic & Inflammatory Markers',
    desc: 'Evaluating systemic inflammation (hs-CRP), ferritin, Vitamin D, B12, liver enzymes, and thyroid function (TSH/Free T3/Free T4) that govern gut motility.'
  }
]

export const DIGESTIVE_WELLNESS_PROGRAMMES = [
  {
    "title": "Digestive Wellness Foundations",
    "price": "C$375",
    "duration": "3 months · 12 weeks",
    "features": [
      "40-minute initial video consultation",
      "15-minute video review every 10 days",
      "Individualised digestive nutrition assessment",
      "Personalised dietary strategy and meal guidance",
      "Guidance on fibre, hydration and dietary diversity",
      "WhatsApp support when required"
    ]
  },
  {
    "title": "Digestive Wellness Progress",
    "price": "C$650",
    "duration": "6 months · 24 weeks",
    "features": [
      "40-minute initial video consultation",
      "15-minute video review every 10 days",
      "Detailed review of digestive patterns, bowel habits and food tolerance",
      "Individualised dietary adjustments based on progress",
      "Guidance on dietary variety, fibre progression and nutritional adequacy",
      "Review of relevant existing reports where appropriate",
      "WhatsApp support when required"
    ]
  },
  {
    "title": "Advanced Digestive Wellness & Lifestyle Programme",
    "price": "C$850",
    "duration": "6 months · 24 weeks",
    "features": [
      "40-minute initial comprehensive video consultation",
      "15-minute video review every 10 days",
      "Detailed nutrition and lifestyle assessment",
      "More individualised dietary strategies for complex food restrictions and digestive concerns",
      "Ongoing review of food tolerance and dietary adequacy",
      "Review of relevant existing reports",
      "5 guided yoga sessions",
      "2 personalised fitness sessions",
      "WhatsApp support when required"
    ]
  }
]

export const EIGHT_PILLARS = [
  {
    "icon": "Stethoscope",
    "title": "Assessment",
    "desc": "Start with a comprehensive evaluation of gut symptoms, food intolerances, and microbiome imbalances to restore digestive health naturally."
  },
  {
    "icon": "Utensils",
    "title": "Meal Planning",
    "desc": "Get practical gut-friendly meal plans and easy recipes designed to support digestion and promote a healthy microbiome."
  },
  {
    "icon": "UserCheck",
    "title": "Personalized Approach",
    "desc": "Your diet plan is uniquely tailored to your gut’s needs."
  },
  {
    "icon": "Sparkles",
    "title": "Digestive Support",
    "desc": "Discover mindful eating habits and portion control techniques to improve digestion and support gut health naturally."
  },
  {
    "icon": "Apple",
    "title": "Dietary Strategies",
    "desc": "Enjoy guidelines emphasizing fibre, prebiotics and probiotics for a diverse gut microbiome."
  },
  {
    "icon": "Moon",
    "title": "Lifestyle Adjustments",
    "desc": "Manage stress, improve sleep, and incorporate exercise to support a healthy gut and enhance digestive wellness."
  },
  {
    "icon": "Pill",
    "title": "Supplement Guidance",
    "desc": "Get personalized vitamin and supplement recommendations tailored to your gut health needs, based on your test reports."
  },
  {
    "icon": "ShieldCheck",
    "title": "Long-Term Maintenance",
    "desc": "Transition smoothly to a sustainable, healthy lifestyle with a 3-month maintenance plan—exclusively for our 12-month subscribers."
  }
]

export const CLINICAL_DIFFERENTIATORS = [
  "Reviews food preferences, eating patterns and digestive comfort",
  "Has experience with IBS, SIBO, reflux, histamine intolerance and motility disorders",
  "Can interpret gut tests like GI-MAP and microbiome analysis",
  "Designs digestive-friendly food plans using Indian ingredients",
  "Tracks progress using symptom scoring, stool patterns and food response",
  "Adjusts the plan based on your unique gut function, not trends or fads"
]

export const WHO_IS_THIS_FOR = [
  {
    "title": "Individuals with Food Intolerances",
    "desc": "Individuals with food intolerances such as gluten or lactose intolerance."
  },
  {
    "title": "People Dealing with IBS & Acid Reflux",
    "desc": "People dealing with IBS, acid reflux, and various digestive discomforts seeking relief."
  },
  {
    "title": "Those Seeking Lasting Gut Health",
    "desc": "People committed to achieving lasting gut health and enhancing their overall well-being."
  },
  {
    "title": "Leaky Gut & Allergies",
    "desc": "People dealing with leaky gut syndrome and food or environmental allergies."
  }
]

export const GUT_FAQS = [
  {
    "q": "Where is Pragmatic Nutrition based?",
    "a": "Pragmatic Nutrition is based in Vancouver, BC."
  },
  {
    "q": "Are consultations available online?",
    "a": "Yes. Meenu offers online consultations."
  },
  {
    "q": "What gut health conditions can Pragmatic Nutrition help with?",
    "a": "Common issues addressed include IBS, bloating, leaky gut, acid reflux, PCOS-related gut dysfunction, food intolerances and fatigue due to poor digestion."
  },
  {
    "q": "What does online digestive wellness support cover?",
    "a": "Nutrition support can focus on digestive comfort, food tolerance, dietary diversity and practical eating patterns."
  },
  {
    "q": "What are signs of an unhealthy gut?",
    "a": "Common symptoms include bloating, gas, diarrhoea, constipation, fatigue, brain fog, food intolerances, and weakened immunity. Discover the 10 surprising signs your gut health could be off—and what they mean for your overall wellbeing!"
  },
  {
    "q": "Can I keep familiar foods in my plan?",
    "a": "Yes. Nutrition guidance takes your food preferences, everyday routines and dietary needs into account."
  },
  {
    "q": "How are digestive wellness programmes personalised?",
    "a": "The consultation considers your goals, food tolerance and current eating patterns. Guidance is reviewed as the programme progresses."
  },
  {
    "q": "How do I request an online gut health consultation?",
    "a": "Email Meenu or use the enquiry form on the contact page."
  }
]

const digestiveServicesDisclaimer = [
  'Pragmatic Nutrition provides nutrition education, general wellness guidance and food and lifestyle recommendations. Our services do not include medical diagnosis or treatment of digestive disorders. Nutrition guidance is not a substitute for medical assessment or care. Individuals experiencing persistent or concerning digestive symptoms should consult an appropriate healthcare professional.',
  'Individual experiences and responses to dietary changes vary. No specific health outcome is guaranteed.'
]

export const SUB_PAGES_DATA = {
  'ibs-bloating': {
    slug: 'ibs-bloating',
    title: 'IBS & Bloating Nutrition Support',
    heroTitle: 'IBS & Bloating: Understanding Bloating, Gas & Digestive Discomfort with Food-First Science',
    metaTitle: 'IBS & Bloating Nutrition Support | Meenu Balaji, Vancouver, BC',
    metaDesc: 'Personalised nutrition support for IBS and bloating with Meenu Balaji, M.H.Sc., based in Vancouver, BC.',
    heroBadge: 'IBS & BLOATING NUTRITION SUPPORT',
    heroSubtitle:
      'Painful cramping, unpredictable bowel movements, and waking up flat only to look six months pregnant by dinner. IBS can affect bowel habits, digestive comfort and quality of life without extreme elimination.',
    subtitle:
      'IBS can affect bowel habits, digestive comfort and quality of life. Understanding your dietary patterns, fibre intake, and individual food tolerance can help guide practical everyday choices.',
    trustItems: [
      '14+ Years of Nutrition Practice across India, the UK, New Zealand and Canada',
      'Individualised Nutrition Guidance',
      'Review once in 10 days'
    ],
    heroImage: '/images/heroes/stock/ibs-bloating.jpg',
    heroImageAlt: 'Warm ginger and lemon digestive herbal infusion with fresh ginger root',
    heroImageCaption: 'Low-FODMAP & Digestive Comfort',
    causesEyebrow: 'DIGESTIVE WELLNESS',
    causesTitle: 'Understanding Factors That Influence Digestive Comfort',
    causesSubtitle:
      'Digestive symptoms can have several contributing factors. Understanding these factors can help guide appropriate food and lifestyle choices alongside medical care when required.',
    rootCauses: [
      {
        title: 'Visceral Hypersensitivity',
        desc: 'Some people experience discomfort or pain in response to normal intestinal activity, including gas and bowel movements. This heightened sensitivity is recognised in disorders of gut-brain interaction.'
      },
      {
        title: 'Gut Microbiota and Fermentation',
        desc: 'Gut microorganisms ferment certain carbohydrates and produce gases such as hydrogen and carbon dioxide. Differences in fermentation, intestinal sensitivity and gas handling may influence bloating.'
      },
      {
        title: 'Intestinal Motility and Bowel Habits',
        desc: 'Changes in intestinal movement can influence stool consistency, frequency and urgency. These patterns vary between individuals and may contribute to constipation, diarrhoea or alternating bowel habits.'
      },
      {
        title: 'Gut-Brain Interactions',
        desc: 'Stress, sleep, emotional well-being and gut signalling can influence digestive sensations and bowel function. Nutrition is one component of a broader approach to digestive well-being.'
      }
    ],
    protocolEyebrow: 'EVIDENCE-INFORMED NUTRITION',
    protocolTitle: 'Food and Lifestyle Strategies for Digestive Comfort',
    protocolSubtitle:
      'Nutrition guidance considers your existing dietary patterns, food preferences, cultural background and individual tolerance. The objective is to support dietary adequacy and variety without unnecessary food restrictions.',
    protocolPoints: [
      {
        step: '1',
        title: 'Indian Food and Low-FODMAP Education',
        desc: 'Understand how fermentable carbohydrates in common foods can influence symptoms in some individuals. Explore suitable cooking methods, portion considerations and alternatives for commonly used ingredients such as onion, garlic and certain pulses.',
        image: '/images/gut-health/ibs-step-1-low-fodmap.jpg',
        imageAlt: 'Indian low-FODMAP meal on a banana leaf with rice, chapati, yellow dal, green bean sabzi and yogurt alongside oats, lentils, zucchini, carrots, coriander and fresh ginger'
      },
      {
        step: '2',
        title: 'Fibre, Hydration and Eating Patterns',
        desc: 'Explore appropriate fibre sources, meal composition, fluid intake and eating patterns. Fibre choices and amounts should be individualised, particularly when constipation, diarrhoea or bloating are present.',
        image: '/images/gut-health/ibs-step-2-fibre-hydration.jpeg',
        imageAlt: 'Balanced Indian thali with brown rice, whole-wheat rotis, dal, leafy greens, carrot-bean stir-fry, paneer, cucumber-tomato salad, yogurt raita and a glass of water',
        imagePosition: 'right center'
      },
      {
        step: '3',
        title: 'Gradual Food Reintroduction and Dietary Variety',
        desc: 'Avoid unnecessary long-term elimination. Where appropriate, work with a registered dietitian or healthcare professional on structured dietary approaches and food reintroduction, helping maintain nutritional adequacy and dietary variety.',
        image: '/images/gut-health/ibs-step-3-food-reintroduction.jpeg',
        imageAlt: 'Flat lay of diverse foods including vegetables, legumes, rice, fruit, salmon, eggs, cheese and herbs surrounding a food journal notebook and pen'
      }
    ],
    nutritionJourney: {
      eyebrow: 'YOUR NUTRITION JOURNEY',
      title: 'A Progressive Approach to Digestive Wellness',
      intro: 'Nutrition needs and symptom patterns vary. These stages describe possible areas of nutritional support, not a guaranteed treatment or recovery timeline.',
      stages: [
        {
          step: '01',
          title: 'Understanding Your Dietary Patterns',
          description: 'Review food preferences, eating routines, fibre intake, hydration, lifestyle factors and reported digestive experiences. Identify areas where practical dietary adjustments may be useful.'
        },
        {
          step: '02',
          title: 'Individualised Nutrition Guidance',
          description: 'Develop appropriate food choices, meal patterns and strategies to support nutritional adequacy and digestive comfort, taking individual tolerance into account.'
        },
        {
          step: '03',
          title: 'Building Dietary Variety and Confidence',
          description: 'Review progress, reassess food choices and work towards a sustainable, varied eating pattern without unnecessary restrictions.'
        }
      ]
    },
    ctaHeadline: 'Looking for Nutrition Support for Digestive Discomfort?',
    ctaHeadlineHighlight: 'Book Your Discovery Call.',
    consultationItems: [
      { num: '01', title: 'Personalised Nutrition Review', desc: 'Review your goals, food preferences and daily routines.' },
      { num: '02', title: 'Authentic Indian Food Protocol', desc: 'Zero starvation. Balanced, nutrient-dense everyday meals.' },
      { num: '03', title: 'Review once in 10 days', desc: 'Ongoing guidance between consultations.' }
    ],
    disclaimer: digestiveServicesDisclaimer,
    faqTitle: 'Questions About IBS & Bloating',
    faq: [
      {
        q: 'Can IBS symptoms improve with nutrition changes?',
        a: 'Dietary patterns, meal composition, fibre intake and individual food tolerance can influence digestive comfort in some people with IBS. Nutrition strategies may help individuals identify foods and eating patterns that suit their needs. Responses vary, and IBS management may require support from a physician, gastroenterologist or registered dietitian.'
      },
      {
        q: 'Do I have to stop eating Indian food or spices for IBS?',
        a: 'No. Many everyday spices and familiar foods can be adapted to individual tolerance rather than automatically eliminated.'
      }
    ]
  },

  'acidity-gerd': {
    slug: 'acidity-gerd',
    title: 'Acidity & Digestive Discomfort: Food-First Nutrition Guidance',
    metaTitle: 'Acidity & Digestive Discomfort Nutrition Support | Meenu Balaji, Vancouver, BC',
    metaDesc: 'Food-first nutrition guidance for acidity, heartburn, and digestive discomfort with Meenu Balaji, Vancouver, BC.',
    heroBadge: 'ACIDITY & DIGESTIVE COMFORT',
    headline: 'Acidity & Digestive Discomfort: Food-First Nutrition Guidance',
    subtitle:
      'Experiencing a burning sensation after meals, upper abdominal discomfort, sour burps or digestive uneasiness? Understanding your eating patterns, food choices and individual tolerance can help you make more informed decisions about digestive wellness.',
    emailBody: 'Hi Meenu, I would like to discuss nutrition guidance for Acidity & Digestive Discomfort.',
    trustItems: [
      '14+ Years of Nutrition Practice',
      'Evidence-Informed Nutrition',
      'Practical Indian Food Guidance'
    ],
    heroImage: '/images/heroes/stock/acidity-gerd.jpg',
    heroImageAlt: 'Soothing herbal flower infusion in glass mug on natural linen',
    heroImageCaption: 'Digestive Comfort & Eating Patterns',
    causesEyebrow: 'DIGESTIVE WELLNESS',
    causesTitle: 'Factors That Can Influence Digestive Comfort',
    causesSubtitle:
      'Acidity is a commonly used term for different digestive sensations, including upper abdominal burning, heartburn, sour taste and post-meal discomfort. These symptoms can have different causes and should not automatically be attributed to excess or insufficient stomach acid.',
    rootCauses: [
      {
        title: 'Meal Composition and Individual Food Tolerance',
        desc: 'Large meals, high-fat foods and certain beverages may contribute to digestive discomfort in some individuals. Food tolerance varies, and identifying personal patterns is more useful than following extensive elimination lists.'
      },
      {
        title: 'Meal Timing and Eating Habits',
        desc: 'Eating large meals close to bedtime, lying down soon after eating and irregular eating patterns may contribute to discomfort. Meal timing and portion sizes are worth considering.'
      },
      {
        title: 'Digestive Sensitivity',
        desc: 'People can experience different levels of sensitivity to normal digestive processes. The relationship between food intake, digestive sensations and gut-brain signalling can influence how comfortable someone feels after eating.'
      },
      {
        title: 'Lifestyle and Daily Routines',
        desc: 'Sleep, stress, physical activity and eating habits can influence digestive experiences. A broader understanding of daily routines can help identify practical areas for improvement.'
      }
    ],
    protocolEyebrow: 'EVIDENCE-INFORMED NUTRITION',
    protocolTitle: 'Food-First Nutrition Guidance',
    protocolSubtitle:
      'We explore your existing eating patterns, food preferences, cooking methods and daily routines to help you develop a balanced and sustainable approach to digestive wellness.',
    protocolPoints: [
      {
        step: '1',
        title: 'Understanding Food Choices and Tolerance',
        desc: 'Explore how meal composition, portion sizes, cooking methods and individual food preferences relate to your reported digestive experiences. Common dietary triggers can vary considerably between individuals.',
        image: '/images/gut-health/understanding-food-choices-and-tolerance.png',
        imageAlt: 'Person writing in a food journal beside fresh vegetables, cut fruit, yogurt, salad and a glass of water'
      },
      {
        step: '2',
        title: 'Balanced Meal Patterns',
        desc: 'Consider meal timing, portion distribution, food variety and hydration. Practical adjustments can help establish more comfortable and consistent eating routines without unnecessarily restricting familiar foods.',
        image: '/images/gut-health/balanced-meal-patterns.jpg',
        imageAlt: 'Portioned ceramic plate with grain pilaf, spiced chickpeas, grilled protein, fresh salad, yogurt, kiwi and apple beside bowls of nuts, berries, soup and spiced buttermilk'
      },
      {
        step: '3',
        title: 'Indian Food Adaptations',
        desc: 'Retain familiar Indian meals while considering individual food preferences and tolerance. Explore suitable combinations of grains, vegetables, protein sources and cooking methods without automatically eliminating spices or traditional foods.',
        image: '/images/gut-health/indian-food-adaptations.jpg',
        imageAlt: 'Adapted Indian meal spread featuring red rice, whole-wheat roti, yellow dal, vegetable sabzi, fresh salad, raita, steamed idlis with sambar, khichdi, oat bowl, fresh fruit and spiced buttermilk'
      }
    ],
    roadmapEyebrow: 'YOUR NUTRITION JOURNEY',
    roadmapTitle: 'A Progressive Approach to Digestive Wellness',
    roadmapSubtitle:
      'Nutrition needs and digestive experiences vary. Our approach focuses on understanding existing dietary habits and developing sustainable food choices rather than promising a fixed recovery timeline.',
    roadmapPhases: [
      {
        step: '01',
        timeline: 'Phase 1',
        phase: 'Understand Your Eating Patterns',
        desc: 'Review your food preferences, meal timings, portion sizes, hydration and daily routines. Identify areas where practical dietary adjustments may be useful.'
      },
      {
        step: '02',
        timeline: 'Phase 2',
        phase: 'Personalised Nutrition Guidance',
        desc: 'Explore balanced meal composition, suitable food choices and individual eating patterns while maintaining nutritional adequacy and dietary variety.'
      },
      {
        step: '03',
        timeline: 'Phase 3',
        phase: 'Build Sustainable Eating Habits',
        desc: 'Review progress, refine food choices and develop a varied, practical eating pattern that fits your lifestyle and cultural preferences.'
      }
    ],
    programmesTitle: 'Explore Digestive Wellness Programmes',
    programmesSubtitle:
      'Discover our broader gut health nutrition services and practical approaches to food and lifestyle guidance.',
    programmesCtaText: 'View Programmes & Pricing',
    showProgrammeSecondaryCta: false,
    faqTitle: 'Questions About Acidity and Digestive Discomfort',
    faq: [
      {
        q: 'What foods commonly contribute to acidity?',
        a: 'Some people experience increased discomfort with coffee, tea, chocolate, high-fat meals, spicy foods, citrus fruits or certain other foods. However, these are not universal triggers. Individual tolerance and symptom patterns matter more than blanket food restrictions.'
      },
      {
        q: 'Can I drink chai or coffee if I experience acidity?',
        a: 'Not everyone needs to stop drinking chai or coffee. Caffeine may contribute to symptoms in some individuals. Consider the amount, preparation, timing and your personal response rather than eliminating these beverages automatically.'
      },
      {
        q: 'Should I avoid Indian spices if I experience acidity?',
        a: 'No. Spices do not affect everyone in the same way. Certain spicy preparations may aggravate symptoms in some people, while others tolerate them comfortably. The aim is to understand individual preferences and tolerance.'
      },
      {
        q: 'Does acidity always mean excess stomach acid?',
        a: 'No. The term acidity is often used to describe several different digestive sensations. Burning or upper abdominal discomfort alone cannot establish whether someone has excessive or insufficient stomach acid. Persistent symptoms require appropriate medical assessment.'
      },
      {
        q: 'Should I stop taking antacids or acid-suppressing medication?',
        a: 'No. Do not discontinue prescribed medication or change its dosage based on nutrition advice. Discuss medication concerns, prolonged use or recurring symptoms with your physician or pharmacist.'
      },
      {
        q: 'When should I seek medical assessment?',
        a: 'Frequent, persistent or unexplained symptoms should be evaluated by a healthcare professional. Difficulty swallowing, unexplained weight loss, persistent vomiting, blood in vomit or black stools require prompt medical attention. Chest pain or pressure accompanied by breathlessness, sweating or other possible heart attack symptoms requires emergency assessment.'
      }
    ],
    crosslinksEyebrow: 'RELATED AREAS',
    crosslinksTitle: 'Explore Other Areas of Gut Health',
    crosslinksSubtitle:
      'Discover our nutrition education resources covering digestive health, food choices and everyday eating habits.',
    crosslinksItems: [
      {
        to: '/gut-health',
        tag: 'Gut Health Hub',
        title: 'All Gut Health Programmes & Methodology',
        desc: 'Explore our progressive nutrition approach, digestive wellness programmes and core dietary pillars.',
        ctaLabel: 'View Gut Health Programmes',
        isHub: true
      },
      {
        to: '/gut-health/ibs-bloating',
        tag: 'IBS & BLOATING NUTRITION SUPPORT',
        title: 'IBS & Bloating Nutrition Support',
        desc: 'Understanding dietary patterns, fibre intake and individual food tolerance for IBS and bloating.',
        ctaLabel: 'Explore Guidance'
      },
      {
        to: '/gut-health/constipation-digestion',
        tag: 'CONSTIPATION & BOWEL REGULARITY',
        title: 'Constipation & Digestive Wellness',
        desc: 'Food-first nutrition guidance on dietary fibre, hydration and everyday bowel regularity.',
        ctaLabel: 'Explore Guidance'
      },
      {
        to: '/gut-health/sibo-gluten-intolerance',
        tag: 'FOOD SENSITIVITIES & GLUTEN-FREE EATING',
        title: 'Nutrition Education for Food Sensitivities',
        desc: 'Practical food guidance for navigating food sensitivities and balanced gluten-free meals.',
        ctaLabel: 'Explore Guidance'
      }
    ],
    ctaHeadline: 'Looking for Practical Nutrition Guidance?',
    ctaHeadlineHighlight: '',
    ctaText: 'Speak with Meenu Balaji about your food preferences, nutritional goals and lifestyle. Explore practical, evidence-informed nutrition guidance built around your individual needs and familiar foods.',
    ctaPrimaryText: 'Book a Free Discovery Call',
    ctaSecondaryText: '',
    disclaimer: [
      'Pragmatic Nutrition provides nutrition education, general wellness guidance and food and lifestyle recommendations. Our services do not include medical diagnosis or treatment of digestive disorders. Nutrition guidance is not a substitute for medical assessment or care. Individuals experiencing persistent or concerning digestive symptoms should consult an appropriate healthcare professional.',
      'Individual experiences and responses to dietary changes vary. No specific health outcome is guaranteed.'
    ]
  },

  'constipation-digestion': {
    slug: 'constipation-digestion',
    title: 'Constipation & Bowel Regularity: Food-First Nutrition Guidance',
    metaTitle: 'Constipation & Bowel Regularity Nutrition Support | Meenu Balaji, Vancouver, BC',
    metaDesc: 'Food-first nutrition guidance for constipation, dietary fibre, hydration and everyday bowel regularity by Meenu Balaji.',
    heroBadge: 'CONSTIPATION & BOWEL REGULARITY',
    headline: 'Constipation & Bowel Regularity: Food-First Nutrition Guidance',
    subtitle:
      'Hard stools, infrequent bowel movements, straining or a feeling of incomplete evacuation can affect everyday comfort. Understanding your fibre intake, food choices, hydration and daily routines can help you make more informed decisions about bowel health.',
    emailBody: 'Hi Meenu, I would like to discuss nutrition guidance for Constipation & Bowel Regularity.',
    trustItems: [
      '14+ Years of Nutrition Practice',
      'Practical Indian Food Guidance',
      'Individualised Nutrition Education'
    ],
    heroImage: '/images/heroes/stock/constipation-digestion.jpg',
    heroImageAlt: 'High-fibre rolled oats topped with fresh figs and pumpkin seeds',
    heroImageCaption: 'Dietary Fibre & Everyday Bowel Habits',
    causesEyebrow: 'DIGESTIVE WELLNESS',
    causesTitle: 'Factors That Influence Bowel Regularity',
    causesSubtitle:
      'Bowel habits vary between individuals. Frequency alone does not determine whether someone is constipated. Stool consistency, ease of passage and the feeling of complete evacuation are also important.',
    rootCauses: [
      {
        title: 'Dietary Fibre Intake',
        desc: 'Insufficient dietary fibre may contribute to hard stools and reduced bowel regularity. Both soluble and insoluble fibre contribute to digestive health, although individual tolerance and the rate of dietary changes matter.'
      },
      {
        title: 'Fluid Intake',
        desc: 'Inadequate fluid intake can contribute to hard stools, particularly when dietary fibre intake increases. Fluid requirements vary according to individual circumstances, activity and climate.'
      },
      {
        title: 'Eating Patterns and Daily Routines',
        desc: 'Irregular eating habits, frequently ignoring the urge to pass stools and inconsistent daily routines may influence bowel habits.'
      },
      {
        title: 'Physical Activity and Lifestyle',
        desc: 'Physical activity, sleep patterns and daily routines can influence bowel regularity. Prolonged inactivity may contribute to constipation in some individuals.'
      }
    ],
    protocolEyebrow: 'EVIDENCE-INFORMED NUTRITION',
    protocolTitle: 'Food-First Nutrition Guidance',
    protocolSubtitle:
      'We explore practical ways to improve dietary variety, fibre intake and everyday eating habits while retaining familiar Indian foods.',
    protocolPoints: [
      {
        step: '1',
        title: 'Building Dietary Fibre Gradually',
        desc: 'Explore fibre-containing foods such as oats, vegetables, fruits, whole grains, lentils, beans, nuts and seeds. Consider both soluble and insoluble fibre sources, adjusting food choices and portions according to individual tolerance.',
        image: '/images/gut-health/constipation-step-1-fibre.jpeg',
        imageAlt: 'Wooden bowls of fibre-rich whole foods including red lentils, rolled oats, mixed beans, apple, pear, figs, broccoli, sweet potato, nuts and seeds'
      },
      {
        step: '2',
        title: 'Hydration and Balanced Food Choices',
        desc: 'Review fluid intake alongside dietary fibre. Include a variety of water-rich foods, vegetables, fruits and balanced meals. Adequate fluid intake is particularly important when increasing fibre.',
        image: '/images/gut-health/constipation-step-2-fibre.jpeg',
        imageAlt: 'Balanced Indian meal plate with whole-wheat rotis, spinach lentil dal, fresh cucumber, radish and tomato salad, and water'
      },
      {
        step: '3',
        title: 'Consistent Eating and Bowel Habits',
        desc: 'Establish practical daily routines, regular meals and opportunities for comfortable bowel movements. Physical activity and responding to the natural urge to pass stools can also support regular habits.',
        image: '/images/gut-health/constipation-step-3-fibre.jpeg',
        imageAlt: 'Morning bowl of ripe papaya cubes with prunes and chia seeds alongside a glass of water with lemon on a sunlit wooden table'
      }
    ],
    roadmapEyebrow: 'YOUR NUTRITION JOURNEY',
    roadmapTitle: 'A Progressive Approach to Bowel Health',
    roadmapSubtitle:
      'Nutrition needs and bowel habits differ. Our approach focuses on understanding existing food choices and developing sustainable eating patterns rather than promising a fixed recovery timeline.',
    roadmapPhases: [
      {
        step: '01',
        timeline: 'Phase 1',
        phase: 'Review Your Existing Food Patterns',
        desc: 'Explore current fibre intake, fluid consumption, food preferences, meal patterns and lifestyle routines. Identify areas where dietary variety and consistency could be improved.'
      },
      {
        step: '02',
        timeline: 'Phase 2',
        phase: 'Build a Balanced Eating Pattern',
        desc: 'Explore suitable fibre-containing foods, portion sizes, hydration and practical meal combinations that fit your preferences and individual tolerance.'
      },
      {
        step: '03',
        timeline: 'Phase 3',
        phase: 'Maintain Dietary Variety and Consistency',
        desc: 'Develop sustainable eating habits with a varied selection of vegetables, fruits, whole grains, pulses, nuts and seeds, while reviewing individual food tolerance.'
      }
    ],
    programmesTitle: 'Explore Digestive Wellness Programmes',
    programmesSubtitle:
      'Discover our broader gut health nutrition services and practical approaches to food and lifestyle guidance.',
    programmesCtaText: 'View Programmes & Pricing',
    showProgrammeSecondaryCta: false,
    faqTitle: 'Questions About Constipation and Bowel Regularity',
    faq: [
      {
        q: 'Why can eating more raw vegetables sometimes make constipation feel worse?',
        a: 'Increasing fibre suddenly can cause gas, bloating and abdominal discomfort, particularly when someone is not accustomed to a higher-fibre diet. Some individuals find cooked vegetables easier to tolerate. This does not mean raw vegetables are inherently unsuitable. Gradually increasing fibre and including a variety of sources can be more comfortable.'
      },
      {
        q: 'Is psyllium husk (isabgol) safe to consume regularly?',
        a: 'Psyllium is a soluble fibre that absorbs water and helps increase stool bulk. It is commonly used as a fibre supplement. Adequate fluid intake and appropriate use are important. People with swallowing difficulties, suspected bowel obstruction or significant unexplained symptoms should seek medical advice before using fibre supplements.'
      },
      {
        q: 'How much fibre should I consume?',
        a: 'Fibre requirements vary with age, sex and individual circumstances. Increasing fibre gradually through vegetables, fruits, legumes, whole grains, nuts and seeds is a practical starting point. Individual tolerance and adequate fluid intake should also be considered.'
      },
      {
        q: 'Does drinking more water automatically relieve constipation?',
        a: 'Not necessarily. Adequate hydration is important, particularly when fibre intake increases, but drinking excessive amounts of water does not automatically resolve constipation. Fluid requirements should be appropriate to individual needs.'
      },
      {
        q: 'Should I avoid lentils and beans if I have constipation?',
        a: 'Not automatically. Lentils and beans provide dietary fibre and valuable nutrients. Introduce or adjust portions according to individual tolerance, preparation methods and overall dietary intake.'
      },
      {
        q: 'When should I seek medical assessment?',
        a: 'Persistent or unexplained constipation should be discussed with a healthcare professional. Blood in stools, unexplained weight loss, persistent abdominal pain, vomiting, anaemia or a sudden change in bowel habits require medical evaluation.'
      }
    ],
    crosslinksEyebrow: 'RELATED AREAS',
    crosslinksTitle: 'Explore Other Areas of Gut Health',
    crosslinksSubtitle:
      'Discover our nutrition education resources covering digestive health, food choices and everyday eating habits.',
    crosslinksItems: [
      {
        to: '/gut-health',
        tag: 'Gut Health Hub',
        title: 'All Gut Health Programmes & Methodology',
        desc: 'Explore our progressive nutrition approach, digestive wellness programmes and core dietary pillars.',
        ctaLabel: 'View Gut Health Programmes',
        isHub: true
      },
      {
        to: '/gut-health/ibs-bloating',
        tag: 'IBS & BLOATING NUTRITION SUPPORT',
        title: 'IBS & Bloating Nutrition Support',
        desc: 'Understanding dietary patterns, fibre intake and individual food tolerance for IBS and bloating.',
        ctaLabel: 'Explore Guidance'
      },
      {
        to: '/gut-health/acidity-gerd',
        tag: 'ACIDITY & DIGESTIVE COMFORT',
        title: 'Acidity & Digestive Comfort',
        desc: 'Food-first nutrition guidance for heartburn, acidity and post-meal digestive uneasiness.',
        ctaLabel: 'Explore Guidance'
      },
      {
        to: '/gut-health/sibo-gluten-intolerance',
        tag: 'FOOD SENSITIVITIES & GLUTEN-FREE EATING',
        title: 'Nutrition Education for Food Sensitivities',
        desc: 'Practical food guidance for navigating food sensitivities and balanced gluten-free meals.',
        ctaLabel: 'Explore Guidance'
      }
    ],
    ctaHeadline: 'Looking for Practical Nutrition Guidance?',
    ctaHeadlineHighlight: '',
    ctaText: 'Speak with Meenu Balaji about your food preferences, nutritional goals and lifestyle. Explore practical, evidence-informed nutrition guidance built around your individual needs and familiar foods.',
    ctaPrimaryText: 'Book a Free Discovery Call',
    ctaSecondaryText: '',
    disclaimer: [
      'Pragmatic Nutrition provides nutrition education, general wellness guidance and food and lifestyle recommendations. Our services do not include medical diagnosis or treatment of digestive disorders. Persistent, unexplained or concerning bowel symptoms should be assessed by an appropriate healthcare professional.',
      'Individual experiences and responses to dietary changes vary. No particular health outcome is guaranteed.'
    ]
  },

  'sibo-gluten-intolerance': {
    slug: 'sibo-gluten-intolerance',
    title: 'Food Sensitivities & Gluten-Free Nutrition Guidance',
    metaTitle: 'Food Sensitivities & Gluten-Free Nutrition Guidance | Meenu Balaji, Vancouver, BC',
    metaDesc: 'Practical food guidance for food sensitivities and gluten-free eating with Meenu Balaji, Vancouver, BC.',
    heroBadge: 'FOOD SENSITIVITIES & GLUTEN-FREE EATING',
    headline: 'Practical food guidance for greater confidence in everyday eating',
    subtitle:
      'Experiencing discomfort after certain foods or finding it difficult to navigate a gluten-free diet? Understanding food ingredients, dietary patterns and individual tolerance can make everyday food choices less confusing.',
    heroParagraphs: [
      'Experiencing discomfort after certain foods or finding it difficult to navigate a gluten-free diet? Understanding food ingredients, dietary patterns and individual tolerance can make everyday food choices less confusing.',
      'At Pragmatic Nutrition, the focus is on practical nutrition education, balanced food choices and culturally familiar meals. We help you understand food labels, explore suitable alternatives and maintain dietary variety while respecting your preferences and nutritional needs.'
    ],
    heroPrimaryCtaText: 'Book a Free Discovery Call',
    showHeroSecondaryActions: false,
    trustItems: [
      '14+ Years of Nutrition Practice',
      'Evidence-Informed Food Guidance',
      'Practical Indian Food Adaptations'
    ],
    heroImage: '/images/heroes/stock/sibo-gluten.jpg',
    heroImageAlt: 'Naturally gluten-free quinoa, roasted chickpeas and greens in ceramic bowl',
    heroImageCaption: 'Naturally Gluten-Free Whole Foods',
    causesEyebrow: 'FOOD SENSITIVITIES & GLUTEN-FREE EATING',
    causesTitle: 'Understanding Food Choices and Digestive Comfort',
    causesSubtitle:
      'Food-related symptoms can have different explanations. A reaction after eating does not necessarily mean that a particular food is harmful or that you have an intolerance. Understanding the context, frequency and nature of symptoms is important.',
    causesImage: '/images/gut-health/sibo-gluten-food-variety.jpg',
    causesImageAlt: 'Naturally gluten-free food spread with millet flatbreads, quinoa, yellow lentils and chickpeas, sauteed greens with roasted sweet potato and carrots, sesame seeds, almonds, yogurt and fruit',
    rootCauses: [
      {
        title: 'Gluten and Coeliac Disease',
        desc: [
          'Gluten is a group of proteins found in wheat, barley and rye. People with coeliac disease must follow a strict gluten-free diet because gluten triggers an immune response that damages the small intestine.',
          'Coeliac disease requires medical assessment and appropriate testing. If you suspect coeliac disease, speak with your healthcare professional before removing gluten, as dietary changes can affect test results.'
        ]
      },
      {
        title: 'Non-Coeliac Gluten or Wheat Sensitivity',
        desc: [
          'Some people report symptoms after eating wheat or gluten-containing foods despite not having coeliac disease. Similar symptoms can also be associated with other wheat components, including fermentable carbohydrates.',
          'There is no single symptom or food reaction that confirms non-coeliac gluten sensitivity. Medical assessment is important to exclude coeliac disease, wheat allergy and other possible explanations.'
        ]
      },
      {
        title: 'Food Intolerance and Individual Food Responses',
        desc: [
          'Some foods may be difficult for an individual to tolerate in particular quantities or combinations. Responses can vary with portion size, preparation, overall dietary pattern and individual circumstances.',
          'A food causing discomfort on one occasion does not automatically mean it needs to be permanently excluded.'
        ]
      },
      {
        title: 'Maintaining Nutritional Variety',
        desc: [
          'Avoiding multiple food groups can make it harder to obtain adequate fibre, protein, iron, calcium, B vitamins and other nutrients.',
          'A varied diet using suitable alternatives can help maintain nutritional balance while accommodating established dietary restrictions and personal food preferences.'
        ]
      }
    ],
    protocolEyebrow: 'FOOD-FIRST NUTRITION EDUCATION',
    protocolTitle: 'Making Gluten-Free and Food Choices More Practical',
    protocolSubtitle:
      'Our approach focuses on everyday food knowledge rather than restrictive food lists or supplement-led programmes.',
    protocolImage: '/images/gut-health/sibo-gluten-practical-prep.jpg',
    protocolImageAlt: 'Glass pantry jars of basmati rice, millet, quinoa and lentils beside a clean wooden cutting board with stainless knife, measuring spoons, fresh vegetables, chickpeas, nuts, fruit and olive oil',
    protocolPoints: [
      {
        step: '1',
        badge: '01',
        title: 'Food and Ingredient Awareness',
        desc: 'Learn how to identify gluten-containing ingredients, understand food labels and recognise suitable naturally gluten-free foods such as rice, millets, quinoa, pulses, vegetables, fruit and nuts.'
      },
      {
        step: '2',
        badge: '02',
        title: 'Balanced Gluten-Free Meal Choices',
        desc: 'Explore practical ways to combine carbohydrates, protein, vegetables and healthy fats. We consider nutrient variety rather than relying heavily on packaged gluten-free substitutes.'
      },
      {
        step: '3',
        badge: '03',
        title: 'Food Preparation and Cross-Contact Awareness',
        desc: 'For people who need to follow a strict gluten-free diet, understanding food preparation and cross-contact is important. This includes shared cooking surfaces, utensils, storage and food preparation practices.'
      },
      {
        step: '4',
        badge: '04',
        title: 'Dietary Variety and Food Confidence',
        desc: 'Explore suitable food alternatives and ways to maintain variety within your dietary preferences. The aim is to make everyday meals practical, satisfying and nutritionally balanced.'
      }
    ],
    roadmapEyebrow: 'A PRACTICAL, INDIVIDUALISED APPROACH',
    roadmapTitle: 'Building Confidence in Everyday Food Choices',
    roadmapSubtitle:
      'There is no universal elimination or reintroduction schedule that works for everyone. Food choices should reflect the reason for avoiding a food, medical guidance where relevant, nutritional needs and personal preferences.',
    roadmapPhases: [
      {
        step: '01',
        timeline: 'Stage 01',
        phase: 'Understand Your Food Choices',
        desc: 'Discuss your food preferences, dietary restrictions, eating patterns and goals. Where symptoms or a diagnosed condition require medical assessment, we encourage appropriate healthcare support.'
      },
      {
        step: '02',
        timeline: 'Stage 02',
        phase: 'Explore Suitable Food Options',
        desc: 'Identify naturally gluten-free foods, practical alternatives and ways to maintain dietary variety. Consider meal preparation, ingredient choices and nutritional adequacy.'
      },
      {
        step: '03',
        timeline: 'Stage 03',
        phase: 'Maintain a Balanced Eating Pattern',
        desc: 'Build practical meals that fit your routine, food culture and preferences. Review whether your dietary choices remain varied, manageable and nutritionally balanced.'
      }
    ],
    roadmapFootnote:
      'The stages describe areas of nutrition education, not a treatment schedule or a promised recovery timeline.',
    programmesEyebrow: '',
    programmesTitle: 'Explore Digestive Wellness Programmes',
    programmesSubtitle:
      'Looking for broader nutrition guidance for digestive comfort, food choices and everyday eating habits?',
    programmesCtaText: 'View Nutrition Programmes & Pricing',
    programmesSecondaryCtaText: 'Book a Free Discovery Call',
    showProgrammeSecondaryCta: true,
    faqEyebrow: 'COMMON QUESTIONS',
    faqTitle: 'Questions About Food Sensitivities and Gluten-Free Eating',
    faq: [
      {
        q: 'Does bloating after eating wheat mean I have gluten sensitivity?',
        a: 'No. Bloating after wheat-containing foods does not establish gluten sensitivity. Wheat contains several components, including fermentable carbohydrates, that may contribute to symptoms in some people. Coeliac disease and wheat allergy also need to be considered where appropriate. Discuss persistent symptoms with your healthcare professional.'
      },
      {
        q: 'Should I stop eating gluten if I suspect coeliac disease?',
        a: 'Do not remove gluten before discussing testing with your healthcare professional. Coeliac blood tests and investigations are most reliable when you are still consuming gluten. Your doctor can advise on the appropriate testing process.'
      },
      {
        q: 'Is a gluten-free diet automatically healthier?',
        a: 'No. A gluten-free diet is essential for people with coeliac disease, but it is not automatically more nutritious for everyone else. Some packaged gluten-free products contain less fibre or fewer micronutrients than their conventional equivalents. Naturally gluten-free foods such as rice, millets, pulses, vegetables, fruit, nuts and seeds can help provide dietary variety.'
      },
      {
        q: 'Can I eat millets, rice and lentils on a gluten-free diet?',
        a: 'Rice, millets and plain lentils are naturally gluten-free. However, ingredient blends, packaged products, shared equipment and preparation practices can introduce gluten through cross-contact. People with coeliac disease need to pay attention to suitable product labelling and food preparation.'
      },
      {
        q: 'Do I need to avoid dairy, legumes and all fermentable foods?',
        a: 'Not necessarily. Avoiding several food groups without a clear reason can unnecessarily reduce dietary variety. Food tolerance differs between individuals. Persistent symptoms or suspected intolerance should be discussed with an appropriate healthcare professional before making extensive dietary restrictions.'
      },
      {
        q: 'Can nutrition guidance help if I have been diagnosed with SIBO?',
        a: 'SIBO is a medical diagnosis that requires assessment and management by an appropriately qualified healthcare professional. This page does not offer SIBO diagnosis, antimicrobial treatment or a bacterial overgrowth management protocol. General food education and balanced eating guidance should be coordinated with your treating healthcare professional where relevant.'
      }
    ],
    crosslinksEyebrow: '',
    crosslinksTitle: 'Explore Other Gut Health Topics',
    crosslinksItems: [
      {
        to: '/gut-health/ibs-bloating',
        tag: 'IBS & BLOATING',
        title: 'IBS & Bloating',
        desc: 'Learn about food patterns, dietary variety and practical approaches to digestive comfort.',
        ctaLabel: 'Explore IBS & Bloating'
      },
      {
        to: '/gut-health/acidity-gerd',
        tag: 'ACIDITY & DIGESTIVE DISCOMFORT',
        title: 'Acidity & Digestive Discomfort',
        desc: 'Explore food choices and everyday eating habits that may influence upper digestive comfort.',
        ctaLabel: 'Explore Acidity & Digestive Discomfort'
      },
      {
        to: '/gut-health/constipation-digestion',
        tag: 'CONSTIPATION & BOWEL REGULARITY',
        title: 'Constipation & Bowel Regularity',
        desc: 'Read about dietary fibre, hydration, food variety and everyday bowel habits.',
        ctaLabel: 'Explore Constipation & Bowel Regularity'
      },
      {
        to: '/gut-health',
        tag: 'GUT HEALTH HUB',
        title: 'All Gut Health Resources',
        desc: 'Explore all digestive wellness programmes, guidance and nutrition education resources.',
        ctaLabel: 'View All Gut Health Resources',
        isHub: true
      }
    ],
    ctaEyebrow: 'GET STARTED',
    ctaHeadline: 'Practical Nutrition Guidance Starts with Everyday Food Choices',
    ctaHeadlineHighlight: '',
    ctaText: 'Speak with Meenu Balaji about your nutrition goals, dietary preferences and the type of food guidance you are looking for.',
    ctaPrimaryText: 'Book a Free 10-Minute Discovery Call',
    ctaSecondaryText: '',
    whatToExpect: {
      title: 'What to Expect',
      items: [
        {
          step: '01',
          title: 'Personalised Nutrition Discussion',
          desc: 'Discuss your food preferences, dietary habits and nutrition goals.'
        },
        {
          step: '02',
          title: 'Practical Food Guidance',
          desc: 'Explore suitable food choices, ingredient alternatives and balanced meal ideas.'
        },
        {
          step: '03',
          title: 'Ongoing Nutrition Education',
          desc: 'Receive guidance to help make everyday food choices more manageable and sustainable.'
        }
      ]
    },
    aboutSection: {
      title: 'About Pragmatic Nutrition',
      name: 'Meenu Balaji, M.H.Sc. Food Science & Nutrition',
      role: 'Founder & Chief Nutritionist, Pragmatic Nutrition',
      experience: '14+ years of nutrition practice across India, the UK and New Zealand.',
      summary:
        'Pragmatic Nutrition provides evidence-informed nutrition education and practical food guidance, with an emphasis on gut health, sports nutrition and culturally familiar eating patterns.'
    },
    disclaimerTitle: 'Important Information',
    disclaimer: [
      'Pragmatic Nutrition provides general nutrition education and food-related wellness guidance. This service does not diagnose or treat coeliac disease, SIBO, food allergies, intestinal disorders or other medical conditions. It does not replace medical assessment, diagnosis or treatment.',
      'If you experience symptoms that may indicate coeliac disease, a food allergy or another medical condition, consult an appropriately qualified healthcare professional. Do not undertake extensive food exclusions or delay medical testing based on information on this website.'
    ]
  }
}
