/**
 * Seeds Firestore with content migrated from utujamii.co.tz.
 *
 * Run:
 *   npx tsx scripts/seed-cms.ts
 *
 * Writes:
 *   - pages/home (extends with new fields; preserves earlier fallback content)
 *   - pages/about (with new fields: philosophy, story, impact stories, principles, full team)
 *   - pages/services (overview chrome only; services live in services/ collection now)
 *   - services/{slug} x 6 (deep per-service content)
 *   - projects/{slug} x 3 (from old portfolio)
 *   - news/{slug} x 3 (from old news)
 *   - legal/terms, legal/privacy (placeholder copy)
 */

import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const SERVICE_ACCOUNT_PATH = resolve(
  process.cwd(),
  "utujamii-cms-49dec-firebase-adminsdk-fbsvc-25c6dc0b6a.json",
);

const credentials = JSON.parse(readFileSync(SERVICE_ACCOUNT_PATH, "utf-8"));

const app =
  getApps().length === 0
    ? initializeApp({ credential: cert(credentials) })
    : getApps()[0];

const db = getFirestore(app);
db.settings({ ignoreUndefinedProperties: true });

const NOW = new Date().toISOString();

async function main() {
  console.log("→ Seeding Firestore for UTU JAMII…\n");

  await seedHomePage();
  await seedAboutPage();
  await seedServicesOverview();
  await seedServices();
  await seedProjects();
  await seedNews();
  await seedLegal();

  console.log("\n✓ Seed complete.");
}

// ────────────────────────────────────────────────────────────────────────────
// pages/home
// ────────────────────────────────────────────────────────────────────────────

async function seedHomePage() {
  console.log("• pages/home");
  await db
    .collection("pages")
    .doc("home")
    .set({
      heroLine1: "Bringing",
      heroLine2: "Communities",
      heroConjunction: "&",
      heroLine3: "Business",
      heroLine4: "Together.",
      heroPlateCaption:
        "The environment for a bright future — where business thrives & community flourishes.",
      heroPrimaryCta: { label: "Join us for a change", href: "/about" },
      heroSecondaryCta: { label: "Services offered", href: "/services" },

      trustBarLabel: "Active across sectors",
      trustBarSectors: [
        "Mining",
        "Infrastructure",
        "Energy",
        "Agriculture",
        "Healthcare",
        "Education",
        "Finance",
        "Manufacturing",
        "Technology",
        "Tourism",
      ],

      aboutHeading: "Weaving threads of social dignity.",
      aboutBody1:
        "UTU JAMII empowers communities and bridges the gap between corporate ambitions and local aspirations, fostering shared prosperity and sustainable progress through collaboration, training, and research.",
      aboutBody2:
        "We provide the key link with communities — effectively engaging, informing and involving them to ensure acceptance of and support for ethical investment and development projects.",
      aboutQuote:
        "If you want to go fast, go alone. If you want to go far, go together.",
      aboutPrinciples: [
        {
          title: "Wide-Ranging Expertise",
          body: "Legal acumen, extensive field experience and research expertise — well-honed skills of community engagement, negotiation, and mediation.",
        },
        {
          title: "Empowerment at the Core",
          body: "We don't just deliver solutions — we equip communities and businesses with the tools and resources they need to thrive together.",
        },
        {
          title: "Dignity in Action",
          body: "We value 'Utu' — the essence of being human — recognising our interconnectedness and working with respect for cultural dignity and inclusivity.",
        },
        {
          title: "Beyond Projects, a Vision",
          body: "Committed to promoting development while ensuring gender equality, youth development, and actively contributing to social change across Tanzania and Africa.",
        },
      ],

      themeBlocks: [
        {
          title: "Stakeholder Engagement",
          body: "Hand in hand, hearts aligned. Stakeholder engagement that builds bridges of trust, one conversation at a time.",
          primaryCta: { label: "Find out more", href: "/services" },
          secondaryCta: { label: "Contact us today", href: "#contact" },
        },
        {
          title: "A Win-Win Model",
          body: "Beyond the mutual misunderstandings, beyond the unnecessary conflicts — finding the formula where business thrives and communities flourish.",
          primaryCta: { label: "Find out more", href: "/services" },
          secondaryCta: { label: "Services offered", href: "/services" },
        },
        {
          title: "Beyond the Textbook",
          body: "Beyond the office, beyond the theories — contextual research that fuels development side by side with social justice, fosters inclusivity, and builds a more equitable tomorrow.",
          primaryCta: { label: "Find out more", href: "/services" },
          secondaryCta: { label: "Services offered", href: "/services" },
        },
      ],

      expertiseHeading: "Our practice areas.",
      expertiseServices: [
        {
          number: "01",
          title: "Training & Facilitation",
          description:
            "Building capacity and collaboration through interactive, participatory training in human rights, community engagement, conflict resolution and sustainable development.",
        },
        {
          number: "02",
          title: "Stakeholder Engagement",
          description:
            "Meaningful dialogue between projects, communities, government, and civil society — engineered for trust and durable consent.",
        },
        {
          number: "03",
          title: "Business & Social Performance",
          description:
            "Bridging financial goals and community well-being via social impact assessments, IFC-aligned planning, and stakeholder strategy.",
        },
        {
          number: "04",
          title: "Participatory Action Research",
          description:
            "Communities as co-creators of knowledge — appreciative inquiry, most-significant-change, and community mapping methodologies.",
        },
      ],

      testimonials: [
        {
          quote:
            "Before UTU JAMII came, there was confusion and anger. The mining project brought uncertainty, and our voices felt unheard. Then, they arrived, listened to our worries, and built bridges between us and the company. They trained our women to fight against violence, helped resolve grievances fairly, and ensured our children weren't forgotten. UTU JAMII isn't just a name; it's a feeling of hope woven into the fabric of our village.",
          author: "Bi Aisha",
          org: "Community Leader",
          project: "Fungoni Mineral Sands Project",
          location: "Coastal Tanzania",
        },
        {
          quote:
            "My people were hesitant about the NPA-VAWC committees. They were new, unfamiliar. But UTU JAMII, with their gentle hands and patient hearts, guided us. They trained our women, empowered them to speak up, and showed us how to fight for justice together. Now, the committees stand strong, a shield against violence, and our community feels safer, more unified. UTU JAMII hasn't just given us tools; they've given us courage.",
          author: "Bwana Hamis",
          org: "Worker and Councilor",
          project: "Community Engagement",
          location: "Tanzania",
        },
        {
          quote:
            "Working in a resource-heavy region like Mwadui presented unique challenges. Community relations were strained, mistrust ran high, and navigating complex social dynamics threatened project progress. That's when we partnered with UTU JAMII. They became our bridge, their facilitation expertise smoothing communication channels and building trust. UTU JAMII wasn't just a consultant; they were a skilled diplomat, weaving threads of understanding between communities and corporations.",
          author: "Mr. Rashid",
          org: "Project Manager",
          project: "Mwadui Resettlement Project",
          location: "Shinyanga, Tanzania",
        },
      ],

      bannerHeadline1: "Beyond profits.",
      bannerHeadline2: "Beyond the textbook.",
      bannerQuote:
        "Africa is rich in resources. Yet, immense challenges persist. Poverty, inequality, environmental degradation, and gender disparities hold back millions.",
      bannerQuoteAttribution: "UTU JAMII — Movement, not just a company",

      stats: [
        {
          end: 10000,
          suffix: "+",
          label: "Women trained",
          caption:
            "On rights, leadership, and gender-based violence protection.",
        },
        {
          end: 11,
          suffix: "",
          label: "Villages with NPA-VAWC committees",
          caption:
            "Empowered to safeguard women's rights around a mining project.",
        },
        {
          end: 1,
          suffix: "st",
          label: "Paralegal network in Tanzania",
          caption: "Established by UTU JAMII to expand access to justice.",
        },
        {
          end: 4,
          suffix: "",
          label: "Countries collaborated with",
          caption: "Tanzania, Kenya, Ethiopia, and Mozambique partnerships.",
        },
      ],

      faqs: [
        {
          question: "What exactly is UTU JAMII?",
          answer:
            "UTU JAMII is a Tanzanian organisation dedicated to empowering communities and building a more just and equitable society. We act as a bridge between communities and their aspirations — between business and dignity.",
        },
        {
          question: "What kind of services does UTU JAMII offer?",
          answer:
            "We offer training and facilitation, business and social performance services, and participatory action research and assessment — plus stakeholder and community engagement specialisms in gender equity, social inclusion, and rights-based development.",
        },
        {
          question: "What makes UTU JAMII unique?",
          answer:
            "We're community-centred, rights-based, participatory, holistic, and evidence-based. Every engagement starts with listening — never with a template.",
        },
        {
          question: "Who does UTU JAMII work with?",
          answer:
            "Marginalised communities, civil society organisations, government agencies, and the private sector — across mining, infrastructure, energy, agriculture, healthcare, finance, education, and more.",
        },
        {
          question: "What are some of UTU JAMII's success stories?",
          answer:
            "Establishing the first paralegal network in Tanzania, training 10,000+ women on rights and GBV protection, advocating for indigenous rights law passage, sustainable natural-resource management planning, and the Fungoni Mineral Sands dialogue facilitation.",
        },
        {
          question: "How does UTU JAMII ensure sustainability?",
          answer:
            "We build community capacity, advocate for policy reform, diversify our funding base, and use monitoring and evaluation to measure what changes and what doesn't.",
        },
        {
          question: "What are UTU JAMII's future goals?",
          answer:
            "Expanding reach across Tanzania, deepening impact in gender equality, human rights, and environmental justice; building local organisational capacity; influencing national and international policy; and developing innovative engagement approaches.",
        },
        {
          question: "How does UTU JAMII measure impact?",
          answer:
            "Quantitative data tracking, qualitative research (interviews, focus groups, case studies), participatory monitoring and evaluation, and impact storytelling that captures change at human scale.",
        },
        {
          question: "Does UTU JAMII work internationally?",
          answer:
            "Our primary focus is Tanzania, but we have collaborated with partners in Ethiopia, Mozambique, and Kenya. We're open to international collaboration that aligns with our mission and expertise.",
        },
        {
          question: "Can I volunteer or intern with UTU JAMII?",
          answer:
            "Yes. We welcome passionate people who want to contribute their skills and time. Depending on our needs and your qualifications, we offer opportunities in research, training, community engagement, and communications.",
        },
      ],

      partners: [],

      contactAddress: "P.O. Box 3661, Kigamboni\nDar es Salaam, Tanzania",
      contactEmail: "info@utujamii.com",
      contactPhone: "+255 712 077 908",
      contactPhoneSecondary: "+255 757 394 254",
      socialTwitterUrl: "https://twitter.com/iGlobalScholars",
      socialInstagramUrl: "https://www.instagram.com/iglobal_scholars/",

      updatedAt: NOW,
    });
}

// ────────────────────────────────────────────────────────────────────────────
// pages/about
// ────────────────────────────────────────────────────────────────────────────

async function seedAboutPage() {
  console.log("• pages/about");
  await db
    .collection("pages")
    .doc("about")
    .set({
      heading: "Utu. Ubuntu. A joint humanity.",
      intro:
        "At UTU JAMII, we believe in the power of utu — a Swahili word similar in meaning to ubuntu that embodies togetherness, a recognition of our joint humanity. We position ourselves as a bridge between businesses, donors, and governments with African communities.",

      philosophyQuote:
        "If you want to go fast, go alone. If you want to go far, go together.",
      philosophyAttribution: "African proverb",

      story:
        "UTU JAMII is not just a company; it's a movement. We bridge the gap between corporate operations and community welfare in a continent where the stakes could not be higher. Africa is rich in resources. Yet immense challenges persist — poverty, inequality, environmental degradation, and gender disparities hold back millions. Our work weaves three threads: facilitation that turns conflict into constructive dialogue, training that equips women and youth with knowledge and rights, and research that ensures development is rooted in lived experience.",

      mission:
        "To contribute to social change and development for all — in particular women and marginalised groups — through providing consultancy services in participatory community engagement and research, workshops and training facilitation, and capacity development to a wide range of clients including investors, government MDAs at national and sub-national level, CSOs, development partners, and community organisations. Areas of specialisation include community engagement, uraghbishi (participatory action research and meaningful engagement), gender and intersectionality, and the human rights-based approach to development.",

      vision:
        "A society where businesses and other stakeholders in Tanzania and across Africa thrive alongside vibrant communities — where economic growth goes hand in hand with social progress and where everyone has the opportunity to flourish. A society in which all people, in particular women and marginalised groups, are fully able to participate in contributing to and benefitting from the development of their families, communities, and society as a whole.",

      values: [
        {
          title: "Utu — Human Dignity",
          description:
            "The essence of being human — recognising our interconnectedness and working with respect for cultural dignity and inclusivity.",
        },
        {
          title: "Jamii — Community",
          description:
            "A win-win model where business thrives and communities flourish — beyond the misunderstandings and the unnecessary conflicts.",
        },
        {
          title: "Wide-Ranging Expertise",
          description:
            "Legal acumen, field experience, research expertise, and skills in community engagement, negotiation, and mediation.",
        },
        {
          title: "Beyond Projects, a Vision",
          description:
            "Committed to promoting development while ensuring gender equality, youth development, and active contribution to social change across Tanzania and Africa.",
        },
      ],

      foundationalPrinciples: [
        "Social dignity",
        "Gender equality",
        "Inclusivity",
        "Empowerment of marginalised communities",
        "Respect for cultural heritage",
      ],

      impactStories: [
        {
          title: "Resettlement with Dignity",
          body: "On projects like Mwadui and Strandline Nyati, we worked to ensure fair compensation, dignified relocation, and community-led development plans — making sure displaced families were heard, not just processed.",
        },
        {
          title: "Women's Empowerment",
          body: "Training programmes on sexual and gender-based violence (SGBV) response, economic rights, and leadership — over 10,000 women equipped with knowledge and skills to advocate for themselves.",
        },
        {
          title: "Dialogue Facilitation",
          body: "Animation workshops and participatory research projects break down barriers between communities, developers, and authorities — turning anger and confusion into constructive dialogue.",
        },
        {
          title: "Alternative Dispute Resolution in Zanzibar",
          body: "Community-based conflict resolution methods serving institutional, community, and household levels — building durable peace from the ground up rather than imposing top-down settlements.",
        },
      ],

      team: [
        {
          name: "Annagrace Felix Rwehumbiza",
          role: "Founder & Managing Director",
          speciality: "Gender Expert & Mediation Specialist",
          featured: true,
          bio: "With a law degree and an LLM in Sexual and Reproductive Rights, Annagrace brings deep legal acumen and extensive field experience to UTU JAMII. She has led work on resettlement projects, human-rights-and-business collaborations, and gender concerns across East Africa. A skilled qualitative researcher using participatory methodologies, she has trained women entrepreneurs and facilitated dialogue with community leaders at every scale. Beyond UTU JAMII, she is actively engaged with feminist movements and organisations promoting women's rights across Tanzania, mentors young activists and researchers, and provides legal counsel to women facing domestic violence.",
          qualifications: [
            "Law degree",
            "LLM in Sexual and Reproductive Rights",
            "Trained mediator and qualitative researcher",
          ],
          beyondProjects:
            "Active in feminist movements and women's rights organisations across Tanzania. Mentors young activists and researchers. Provides pro bono legal counsel to women facing domestic violence.",
        },
        {
          name: "Richard Mabala",
          role: "Community Engagement Mentor",
          speciality: "Practitioner",
          bio: "A seasoned community engagement mentor and practitioner, Richard brings decades of experience in participatory approaches, community dialogue facilitation, and capacity building across Tanzania and the broader East African region.",
        },
        {
          name: "Beata Rutabingwa",
          role: "Community Engagement Specialist",
          speciality: "Disaster Risk Management",
          bio: "Beata specialises in community engagement and disaster risk management, bringing expertise in building community resilience, facilitating stakeholder dialogue, and developing frameworks for managing social risks in complex project environments.",
        },
        {
          name: "Dedi Mwita",
          role: "Social Development Specialist",
          bio: "Dedi is a dedicated social development specialist with expertise in community development programming, social impact assessment, and stakeholder engagement across diverse sectors including mining, infrastructure, and energy.",
        },
      ],

      updatedAt: NOW,
    });
}

// ────────────────────────────────────────────────────────────────────────────
// pages/services (overview chrome only)
// ────────────────────────────────────────────────────────────────────────────

async function seedServicesOverview() {
  console.log("• pages/services (overview)");
  await db
    .collection("pages")
    .doc("services")
    .set({
      heroHeading: "Comprehensive solutions for complex social landscapes.",
      heroIntro:
        "From in-depth social assessments to continuous stakeholder engagement, we provide end-to-end consulting for complex projects. Our practice spans training and facilitation, business and social performance, participatory research, and impact assessment.",

      services: [
        {
          number: "01",
          title: "Training & Facilitation",
          targets: "Communities, Businesses, Governments",
          description:
            "Training and facilitation for building capacity and collaboration. We cover community engagement, conflict resolution, leadership, participatory research, and sustainable development. Our facilitation services include mediation and community dialogue — ensuring projects are informed, collaborative, successful, and sustainable.",
          capabilities: [
            "Community Engagement",
            "Conflict Resolution",
            "Leadership Development",
            "Participatory Research",
            "Mediation",
            "Community Dialogue",
          ],
        },
        {
          number: "02",
          title: "Stakeholder Engagement",
          targets: "Communities, Businesses, Governments, Civil Society",
          description:
            "Communities actively participate in shaping development projects. We address unsustainable development, miscommunication and conflict, exclusion and marginalisation through stakeholder mapping, participatory research, facilitation, capacity building, and ongoing monitoring and evaluation.",
          capabilities: [
            "Stakeholder Mapping",
            "Participatory Research",
            "Facilitation & Dialogue",
            "Capacity Building",
            "Monitoring & Evaluation",
          ],
        },
        {
          number: "03",
          title: "Business & Social Performance",
          targets: "Businesses, Investors, Policymakers, Communities",
          description:
            "Bridging financial goals and community well-being. We help organisations balance profit and purpose, measure impact, identify risks, and engage stakeholders — aligned with SDGs and IFC standards.",
          capabilities: [
            "Social Impact Assessments",
            "Strategic Development",
            "IFC Compliance",
            "Impact Measurement",
            "Risk Management",
          ],
        },
        {
          number: "04",
          title: "Community Engagement",
          targets: "Communities, Businesses, NGOs, Government Agencies",
          description:
            "We don't just consult — we co-create. We tackle miscommunication and mistrust, exclusion and marginalisation, power imbalances, and cultural and social nuances. World Bank research shows projects with strong community engagement are 20% more likely to be completed on time and within budget.",
          capabilities: [
            "Participatory Research",
            "Facilitation Workshops",
            "Capacity Building",
            "Conflict Resolution",
            "Monitoring & Evaluation",
          ],
        },
        {
          number: "05",
          title: "Participatory Action Research & Assessment",
          targets: "Communities, Businesses, Policymakers, Academia",
          description:
            "Communities as co-creators of knowledge and change. We address misrepresentation, lack of ownership, and power imbalances through participatory research design, collaborative data collection (focus groups, community mapping, storytelling), joint analysis, and actionable recommendations.",
          capabilities: [
            "Appreciative Inquiry",
            "Most Significant Change",
            "Community Mapping",
            "Focus Groups",
            "Qualitative Research",
          ],
        },
        {
          number: "06",
          title: "Social Impact Assessment (SIA)",
          targets: "Project Developers, Investors, Governments, CSOs",
          description:
            "Beyond the bottom line — illuminating potential and actual social impacts. We conduct scoping and baseline studies, participatory research, impact identification and analysis, mitigation and enhancement strategies, and monitoring and evaluation. A 2024 IISD study shows projects with robust SIA are 40% more likely to achieve social development objectives.",
          capabilities: [
            "Scoping & Baseline Studies",
            "Impact Analysis",
            "Mitigation Strategies",
            "Enhancement Plans",
            "Monitoring & Evaluation",
          ],
        },
      ],

      sectorsHeading: "Expertise across industries.",
      sectors: [
        "Agriculture",
        "Mining",
        "Manufacturing",
        "Energy",
        "Finance",
        "Healthcare",
        "Education",
        "Infrastructure",
        "Technology",
        "Tourism",
      ],

      uniquenessHeading: "What makes UTU JAMII unique.",
      uniquenessItems: [
        {
          title: "Community-Centred",
          desc: "Every engagement starts with listening — understanding local contexts, cultural nuances, and community aspirations before designing solutions.",
        },
        {
          title: "Rights-Based Focus",
          desc: "We champion the rights of marginalised groups — women, youth, and people with disabilities — ensuring their voices shape development outcomes.",
        },
        {
          title: "Participatory Methodology",
          desc: "Appreciative inquiry, most-significant-change, and community-driven assessments — communities as co-creators, not just beneficiaries.",
        },
        {
          title: "Evidence-Based Practice",
          desc: "Rigorous qualitative and quantitative research underpins every recommendation, from baseline studies to impact evaluations.",
        },
      ],

      updatedAt: NOW,
    });
}

// ────────────────────────────────────────────────────────────────────────────
// services/{slug} — deep per-service detail
// ────────────────────────────────────────────────────────────────────────────

async function seedServices() {
  const services = [
    {
      slug: "training-facilitation",
      title: "Training & Facilitation",
      tagline:
        "Empowering workforces with the knowledge and skills for responsible practice.",
      summary:
        "Designed to help communities and businesses build capacity and collaboration, leading to sustainable and inclusive development. We train your employees on human rights, communication skills, best practices in community engagement and environmental care, ensuring your business aligns with your values and resonates with stakeholders.",
      whyImportant:
        "Training and facilitation are essential for building capacity and collaboration between communities and businesses. When communities and businesses are equipped with the skills and knowledge they need to work together, they are more likely to achieve their shared goals — increasing awareness of development issues, building trust and understanding, resolving conflicts, and developing sustainable solutions that meet the needs of all stakeholders.",
      serviceOfferings:
        "Our services are tailored to each client. Training programmes cover community engagement, conflict resolution, leadership, participatory research, and sustainable development — delivered by experienced facilitators in interactive, participatory formats. Our facilitation services include mediation, conflict resolution, and community dialogue — creating safe and supportive environments where people come together to discuss difficult issues and find common ground.",
      challenges: [
        "Lack of capacity: many communities and businesses in Africa lack the skills they need to participate effectively in development projects",
        "Lack of collaboration: communities and businesses often have different interests, making it difficult to work together without skilled facilitation",
        "Lack of understanding: different understandings of development and its potential impacts lead to miscommunication and conflict",
      ],
      keyTargets: [
        "Communities — understanding rights and responsibilities, participating effectively in development projects, building resilience to change",
        "Businesses — understanding the importance of community engagement, building relationships, and mitigating negative impacts",
        "Governments — developing policies and programmes that promote inclusive and sustainable development",
      ],
      approach: [
        "Participation — all stakeholders have a voice; programmes are interactive and participatory",
        "Appreciative Inquiry — focusing on what's working well and building on strengths",
        "Sustainability — building capacity and relationships that last beyond the engagement",
      ],
      strategicBenefits: [
        "Stronger project legitimacy through demonstrated stakeholder commitment",
        "Reduced risk of conflict and operational disruption",
        "Lasting community capacity that endures after the consultancy ends",
        "Alignment with international standards (IFC, World Bank, SDGs)",
      ],
      order: 1,
    },
    {
      slug: "stakeholder-engagement",
      title: "Stakeholder Engagement",
      tagline:
        "Building bridges of trust and collaboration; one conversation, one meeting, one activity at a time.",
      summary:
        "Communities actively participate in shaping development projects. We address unsustainable development, miscommunication and conflict, exclusion and marginalisation — through stakeholder mapping, participatory research, facilitation and dialogue, capacity building, and ongoing monitoring and evaluation.",
      whyImportant:
        "Hand in hand, hearts aligned. Stakeholder engagement that builds bridges of trust — one conversation at a time. Without it, projects falter, communities resist, and value erodes on all sides.",
      challenges: [
        "Unsustainable development that ignores community voice",
        "Miscommunication and conflict between projects and the people they affect",
        "Exclusion and marginalisation of women, youth, and other underrepresented groups",
      ],
      keyTargets: [
        "Communities — meaningful participation in shaping outcomes",
        "Businesses and investors — durable consent for operations",
        "Governments and regulators — defensible engagement records",
        "Civil society and NGOs — alignment around shared priorities",
      ],
      approach: [
        "Stakeholder mapping to identify everyone who matters",
        "Participatory research to ground decisions in lived experience",
        "Facilitation and dialogue that build trust over time",
        "Capacity building so engagement is sustainable",
        "Monitoring and evaluation to measure what changes",
      ],
      strategicBenefits: [
        "Faster project approvals through demonstrated due diligence",
        "Lower risk of grievances escalating into operational disruption",
        "Stronger social license to operate",
      ],
      order: 2,
    },
    {
      slug: "business-social-performance",
      title: "Business & Social Performance",
      tagline:
        "Weaving the threads of business success with the vibrant tapestry of social good.",
      summary:
        "In a world where profit and people often seem at odds, UTU JAMII emerges as a guiding hand — bridging financial goals and community well-being. We help organisations balance profit and purpose, measure impact, identify risks, and engage stakeholders effectively, aligned with SDGs and IFC performance standards.",
      whyImportant:
        "Business success and social good aren't opposed — they reinforce each other when designed deliberately. Organisations that ignore this leave value on the table and accumulate hidden risks that surface at the worst times.",
      challenges: [
        "Difficulty measuring social impact alongside financial outcomes",
        "Misalignment between corporate strategy and community priorities",
        "Risks (social, environmental, governance) that aren't on the balance sheet",
      ],
      keyTargets: [
        "Businesses — integrating social performance into core strategy",
        "Investors — understanding ESG risks and opportunities",
        "Policymakers — designing frameworks that incentivise good practice",
        "Communities — benefiting from corporate-community partnerships",
      ],
      approach: [
        "Social impact assessment aligned with IFC PS1–PS8",
        "Strategic development that integrates SDG targets",
        "Stakeholder engagement programmes for the long term",
        "Capacity building inside the client organisation",
        "Impact measurement frameworks tailored to context",
      ],
      strategicBenefits: [
        "Demonstrable alignment with global standards and frameworks",
        "Risk identification before issues become public",
        "Stronger ESG reporting that attracts patient capital",
      ],
      order: 3,
    },
    {
      slug: "community-engagement",
      title: "Community Engagement",
      tagline: "Communities and projects dancing in harmony.",
      summary:
        "Imagine a world where communities and projects dance in harmony, their steps guided by genuine dialogue, mutual respect, and shared goals. We don't just consult — we co-create.",
      whyImportant:
        "Community engagement done well isn't a checkbox — it's the foundation of any project that hopes to last. World Bank research shows projects with strong community engagement are 20% more likely to be completed on time and within budget.",
      challenges: [
        "Miscommunication and mistrust between communities and projects",
        "Exclusion and marginalisation of women, youth, and elders",
        "Power imbalances that silence the voices most affected",
        "Cultural and social nuances that outsiders miss without guidance",
      ],
      keyTargets: [
        "Communities — agency in shaping their own future",
        "Businesses — relationships that withstand pressure",
        "NGOs — partners who can mobilise people authentically",
        "Government agencies — credible community feedback loops",
      ],
      approach: [
        "Participatory research that begins with listening",
        "Facilitation workshops designed for the actual context",
        "Capacity building so the community owns the process",
        "Conflict resolution rooted in shared values",
        "Monitoring and evaluation that measures relationship quality, not just activity",
      ],
      strategicBenefits: [
        "Projects 20% more likely to be on-time and on-budget (World Bank)",
        "Reduced grievances and operational interruptions",
        "Stronger reputational standing in the region",
      ],
      researchEvidence:
        "World Bank: projects with strong community engagement are 20% more likely to be completed on time and within budget.",
      order: 4,
    },
    {
      slug: "participatory-action-research",
      title: "Participatory Action Research & Assessment",
      tagline:
        "Communities as co-creators of knowledge and change.",
      summary:
        "Imagine stepping into a space where communities aren't mere subjects of research, but co-creators of knowledge and change. This is the world UTU JAMII unlocks — through participatory research design, collaborative data collection, joint analysis, and actionable recommendations.",
      whyImportant:
        "Traditional research extracts data from communities; participatory action research returns insight, agency, and authorship to them. The outcomes are richer, more accurate, and far more likely to be implemented because the people who lived the research own the conclusions.",
      challenges: [
        "Misrepresentation of community priorities in external reports",
        "Lack of ownership over research outcomes and recommendations",
        "Power imbalances between researchers and the communities studied",
      ],
      keyTargets: [
        "Communities — authors of their own evidence base",
        "Businesses — research that holds up to scrutiny",
        "Policymakers — evidence that reflects ground truth",
        "Academia — methodologies that meet rigour and ethics standards",
      ],
      approach: [
        "Participatory research design — co-built with communities",
        "Collaborative data collection: focus groups, community mapping, storytelling",
        "Joint analysis where findings are interpreted with participants",
        "Actionable recommendations co-authored with stakeholders",
      ],
      strategicBenefits: [
        "Higher implementation rates for research recommendations",
        "Defensible methodology under ethics review",
        "Insights that surface what conventional surveys miss",
      ],
      order: 5,
    },
    {
      slug: "social-impact-assessment-sia",
      title: "Social Impact Assessment (SIA)",
      tagline:
        "Weaving positive social threads into the fabric of communities.",
      summary:
        "Imagine a world where development projects aren't just about profits, but about weaving positive social threads into the fabric of communities. SIA goes beyond financial metrics to illuminate the potential and actual social impacts of projects.",
      whyImportant:
        "Projects that skip rigorous SIA accumulate hidden costs: blind spots in community impact, reactive rather than proactive mitigation, and progress that can't be defended. A 2024 IISD study shows projects with robust SIA processes are 40% more likely to achieve their social development objectives.",
      challenges: [
        "Blind spots and missed opportunities — overlooking positive impacts or failing to identify negative consequences",
        "Reactive mitigation instead of proactive planning — addressing impacts only after they occur",
        "Unaccountable progress — difficulty ensuring projects contribute to sustainable development and respect community rights",
      ],
      keyTargets: [
        "Project developers and investors — understanding the full spectrum of impacts",
        "Communities — empowerment and participation in assessment",
        "Government agencies and policymakers — evidence-based policy insights",
        "Civil society organisations and NGOs — advocacy collaboration",
      ],
      approach: [
        "Scoping and baseline studies",
        "Participatory research — focus groups and interviews",
        "Impact identification and analysis across social, economic, cultural, environmental dimensions",
        "Mitigation and enhancement strategies co-created with stakeholders",
        "Monitoring and evaluation tracking effectiveness over time",
      ],
      strategicBenefits: [
        "Strengthens project resilience and sustainability",
        "Unlocks positive social potential",
        "Builds trust and collaboration between stakeholders",
        "Informs responsible decision-making",
      ],
      researchEvidence:
        "Projects with robust SIA processes are 40% more likely to achieve their social development objectives and build trust with communities. (IISD, 2024)",
      order: 6,
    },
  ];

  for (const s of services) {
    console.log(`• services/${s.slug}`);
    const { slug, ...rest } = s;
    await db
      .collection("services")
      .doc(slug)
      .set({
        ...rest,
        createdAt: NOW,
        updatedAt: NOW,
      });
  }
}

// ────────────────────────────────────────────────────────────────────────────
// projects/{slug}
// ────────────────────────────────────────────────────────────────────────────

async function seedProjects() {
  const projects = [
    {
      slug: "mwadui-resettlement-project-support",
      title: "Mwadui Resettlement Project Support",
      client: "Mwadui Tailing Facility",
      category: "Social Inclusivity",
      summary:
        "UTU JAMII played a significant role in the Mwadui Tailing Facility Resettlement Project, supporting communities affected by the 2022 failure and ensuring their rights and well-being were safeguarded throughout the resettlement process.",
      body: `Working in a resource-heavy region like Mwadui presented unique challenges. Community relations were strained, mistrust ran high, and navigating complex social dynamics threatened project progress.

## Services provided

- **Stakeholder Engagement** — feedback on compensation and resettlement, community engagement, financial literacy training, vulnerable group support, tenant relocation assistance, asset validation
- **Entitlement Framework** development and disclosure
- **Safeguarding** women, children, and families throughout the relocation
- **Vulnerable People's Plan** implementation
- **Compensation Process Support** including financial literacy training
- **Grievance Management** using participatory methodologies

## Approach

We applied Participatory Action Research and Assessment (PARA) principles, employing intercultural communication and conflict resolution to address the deep histories that the resettlement touched.

## Outcomes

- Improved stakeholder engagement and communication
- A fairer, more equitable compensation framework
- Enhanced safeguarding for vulnerable groups
- Project-Affected Persons (PAPs) empowered in resettlement participation
- Grievance resolution through dialogue rather than escalation`,
      impactMetrics: [
        { label: "Approach", value: "PARA principles" },
        { label: "Focus", value: "Vulnerable people's plan" },
      ],
    },
    {
      slug: "fungoni-mineral-sands-project",
      title: "Fungoni Mineral Sands Project",
      client: "Strandline Resources",
      category: "Gender Inclusivity",
      summary:
        "UTU JAMII's involvement in the Fungoni Mineral Sands Project showcases our diverse expertise and commitment to social responsibility — combining women's rights training, dialogue facilitation, and grievance resolution.",
      body: `> "Before UTU JAMII came, there was confusion and anger. The mining project brought uncertainty, and our voices felt unheard. Then, they arrived, listened to our worries, and built bridges between us and the company."
>
> — Bi Aisha, Community Leader

## What we did

We established NPA-VAWC committees across **11 villages** surrounding the mining project, safeguarding women's rights and giving communities a structured channel for raising concerns. Through skilled navigation of complex partnerships between communities, developers, and authorities, constructive dialogue replaced conflict — and fair resolutions blossomed where grievances once festered.

## Approach

- Women's rights and gender-based-violence training
- Establishment and capacity-building of community committees
- Mediation between corporate operations and community concerns
- Inclusion of children and youth in safeguarding frameworks

## Outcomes

- 11 villages with empowered NPA-VAWC committees
- Constructive community-corporate dialogue replacing prior conflict
- Equitable grievance resolution channels`,
      impactMetrics: [
        { label: "Villages", value: "11" },
        { label: "Committees", value: "NPA-VAWC" },
      ],
    },
    {
      slug: "facilitation-training-and-research-works",
      title: "Facilitation, Training, and Research Works",
      client: "Multiple partners",
      category: "Corporate Inclusivity",
      summary:
        "UTU JAMII's expertise extends far beyond project-specific support. We are deeply invested in building capacity, raising awareness, and producing research that shapes practice across the sector.",
      body: `Our standing engagement across the region weaves three persistent threads:

## Threads of Facilitation

Constructive dialogue replaces conflict, thanks to skilled navigation of complex partnerships between communities, developers, and authorities. Fair resolutions blossom where grievances once festered — nurtured by a commitment to equitable development.

## Threads of Training

- Over **10,000 women** stand tall, armed with the knowledge and skills to fight for their own well-being
- Leadership workshops equip women to make their voices heard in political spaces
- Animation training empowers youth to become agents of change, using creativity to tackle social issues like child marriage and sanitation

## Threads of Research

- Appreciative Inquiry and Most Significant Change methodologies celebrating successes and building on them
- Communities as co-creators of knowledge through participatory action research and animation
- Data-driven insights informing policy changes and program interventions`,
      impactMetrics: [
        { label: "Women trained", value: "10,000+" },
        { label: "Methodologies", value: "AI · MSC · PARA" },
      ],
    },
  ];

  for (const p of projects) {
    console.log(`• projects/${p.slug}`);
    const { slug, ...rest } = p;
    await db
      .collection("projects")
      .doc(slug)
      .set({
        ...rest,
        createdAt: NOW,
        updatedAt: NOW,
      });
  }
}

// ────────────────────────────────────────────────────────────────────────────
// news/{slug}
// ────────────────────────────────────────────────────────────────────────────

async function seedNews() {
  const articles = [
    {
      slug: "utu-jamii-weaving-progress-thread-by-thread",
      title: "UTU JAMII: Weaving Progress, Thread by Thread",
      publishedAt: "2024-01-26T09:00:00.000Z",
      excerpt:
        "UTU JAMII stands as a thread of progress, weaving stories of empowerment, collaboration, and impact.",
      tags: [
        "Social and Community Engagement",
        "CSR",
        "Research",
        "Gender Inclusivity",
      ],
      body: `In the vibrant tapestry of Tanzania, UTU JAMII stands as a thread of progress, weaving stories of empowerment, collaboration, and impact. This dynamic organisation isn't just a name; it's a promise — a promise to bridge the gap between communities and corporations, fostering a future where development flourishes alongside social dignity.

Their story isn't just about numbers, but about the faces behind them. Imagine Mama Aisha, a village elder empowered by UTU JAMII to combat gender-based violence, or Bwana Hamis, a community leader whose voice now resonates in the halls of corporate decision-making.

## Threads of Facilitation

- **11 villages** surrounding a mining project, now have empowered NPA-VAWC committees safeguarding women's rights.
- Constructive dialogue replaces conflict, thanks to UTU JAMII's skilled navigation of complex partnerships between communities, developers, and authorities.
- Fair resolutions blossom where grievances once festered, nurtured by UTU JAMII's commitment to equitable development.

## Threads of Training

- Over **10,000 women** stand tall, armed with the knowledge and skills to fight for their own well-being.
- Leadership workshops equip women to make their voices heard in political spaces.
- Animation training empowers youth to become agents of change, using their creativity to tackle social issues like child marriage and sanitation.

## Threads of Research

- Appreciative Inquiry and Most Significant Change guide UTU JAMII's research, celebrating successes and building upon them.
- Communities become co-creators of knowledge through participatory action research and animation.
- Data-driven insights inform policy changes and programme interventions.

UTU JAMII's impact extends beyond individual projects — it's a ripple effect of positive change. Empowered communities become active participants in their own development. Enhanced knowledge and skills equip individuals to navigate complex challenges. Informed decision-making is grounded in evidence that reflects lived reality.

Join us in this tapestry of progress, and together, let's build a Tanzania where social dignity and development become synonymous.`,
    },
    {
      slug: "community-engagement-weaving-a-brighter-future-thread-by-thread",
      title: "Community Engagement: Weaving a Brighter Future, Thread by Thread",
      publishedAt: "2024-01-26T09:00:00.000Z",
      excerpt:
        "Communities are the threads, and community engagement is the art of weaving them together.",
      tags: ["Community Engagement", "Participatory Methodology"],
      body: `Where communities are the threads, and community engagement is the art of weaving them together. At UTU JAMII, we don't just consult — we co-create.

## Why engagement matters

The strongest projects aren't imposed; they're invited. When communities are genuine partners — not just stakeholders to be managed — the work lasts, the trust compounds, and the outcomes outperform expectations.

## How we do it

- **Participatory research** that begins with listening
- **Facilitation workshops** designed for the actual context, not a template
- **Capacity building** so the community owns the process
- **Conflict resolution** rooted in shared values
- **Monitoring and evaluation** that measures relationship quality, not just activity

## The evidence

World Bank research shows projects with strong community engagement are **20% more likely** to be completed on time and within budget. The cost of skipping engagement isn't just reputational — it's measurable, in delays, grievances, and lost productivity.

Weaving a brighter future is slow work. It's the work we choose.`,
    },
    {
      slug: "business-and-social-performance-beyond-profits-building-a-brighter-future",
      title:
        "Business and Social Performance: Beyond Profits, Building a Brighter Future",
      publishedAt: "2024-01-26T09:00:00.000Z",
      excerpt:
        "In the bustling marketplace of our globalised world, businesses face a constant balancing act. On one hand, the pursuit of profit fuels innovation, creates jobs, and drives economic growth.",
      tags: ["CSR", "Business & Social Performance", "Sustainable Development"],
      body: `In the bustling marketplace of our globalised world, businesses face a constant balancing act. On one hand, the pursuit of profit fuels innovation, creates jobs, and drives economic growth. On the other, the imperative for social good — environmental stewardship, equitable opportunity, dignified livelihoods — demands a different lens.

The old story said you had to choose. The newer, truer story is that the choice is false. Companies that understand their social performance is part of their business performance accumulate compounding advantages — better permits, lower grievance costs, stronger talent retention, more durable licences to operate.

## What integrating business and social performance actually looks like

- **Social impact assessments** aligned with IFC Performance Standards 1–8
- **SDG-mapped strategy** so every initiative ties to a measurable goal
- **Stakeholder engagement programmes** that aren't transactional check-ins but ongoing relationships
- **Capacity-building inside the client organisation** so good practice survives staff turnover
- **Impact measurement frameworks** tailored to the actual context, not borrowed from elsewhere

## Beyond reporting

The point isn't to produce a glossier sustainability report. The point is to surface the risks that conventional accounting misses, to build the relationships that conventional procurement can't, and to align corporate strategy with the lived reality of the places where the company operates.

Beyond profits. Toward a brighter future. The two are the same direction.`,
    },
  ];

  for (const a of articles) {
    console.log(`• news/${a.slug}`);
    const { slug, ...rest } = a;
    await db
      .collection("news")
      .doc(slug)
      .set({
        ...rest,
        createdAt: NOW,
        updatedAt: NOW,
      });
  }
}

// ────────────────────────────────────────────────────────────────────────────
// legal/{terms,privacy}
// ────────────────────────────────────────────────────────────────────────────

async function seedLegal() {
  console.log("• legal/terms");
  await db
    .collection("legal")
    .doc("terms")
    .set({
      title: "Terms & Conditions",
      body: `_Last updated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}_

These terms govern your use of utujamii.com. By accessing this website, you agree to be bound by these terms.

## 1. Use of the site

The content of this site is for your general information and use only. We reserve the right to change content without notice.

## 2. Intellectual property

All content — text, images, and design — is owned by or licensed to UTU JAMII unless otherwise stated. You may not reproduce, distribute, or republish content without written consent.

## 3. Limitation of liability

UTU JAMII shall not be liable for any indirect, incidental, or consequential loss arising from your use of this site.

## 4. Governing law

These terms are governed by the laws of the United Republic of Tanzania.

## 5. Contact

Questions about these terms can be sent to info@utujamii.com.`,
      updatedAt: NOW,
    });

  console.log("• legal/privacy");
  await db
    .collection("legal")
    .doc("privacy")
    .set({
      title: "Privacy Policy",
      body: `_Last updated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}_

UTU JAMII is committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.

## What we collect

When you submit our contact form, we collect your name, email address, optional phone number, and the message you send. We do not use cookies for tracking and we do not run third-party advertising scripts.

## How we use it

Your submission is stored securely in our editorial dashboard and sent as an email notification to the team member who responds to enquiries. We use this information only to reply to your message.

## How long we keep it

We retain contact submissions for as long as they're useful for ongoing correspondence. You can request deletion at any time by emailing info@utujamii.com.

## Third parties

We use Resend to deliver notification emails and Firebase Firestore to store submissions. Both providers process data under their own privacy commitments. We do not sell or share your data for marketing.

## Your rights

You can request access to, correction of, or deletion of your personal data by emailing info@utujamii.com.

## Contact

Privacy questions can be sent to info@utujamii.com.`,
      updatedAt: NOW,
    });
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("✗ Seed failed:", err);
    process.exit(1);
  });
