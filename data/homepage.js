// Server-side content loader for the InvestoXpert homepage.
// Keeping copy and asset paths out of JSX makes sections easy to maintain.

export async function getHomepageData() {
  return {
    brand: {
      name: "InvestoXpert",
      logoLight: "/assets/f6e5dcf4fb20cc68.svg",
      tagline: "India's #1 Real Estate Partner",
    },
    header: {
      ctaLabel: "Contact Us",
      ctaHref: "#contact",
      navLinks: [
        { label: "Projects", href: "#projects" },
        { label: "Markets", href: "#markets" },
        { label: "Insights", href: "#insights" },
        { label: "Presence", href: "#presence" },
        { label: "FAQs", href: "#faq" },
      ],
    },
    hero: {
      eyebrow: "Trusted by 10,000+ Property Buyers",
      titleTop: "India’s",
      titleAccent: "#1",
      titleRest: "Real Estate Partner",
      description:
        "We don't just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.",
      backgroundImage: "/assets/12ae42408018fad7.png",
      search: {
        tabs: ["Buy", "Rent", "AI"],
        propertyTypes: ["Residential", "Commercial", "Plots", "Luxury Villas"],
        placeholder:
          "Search by location, project, builder, PIN code, or ask AI...",
        ctaLabel: "Browse Properties",
      },
    },
    trustedDevelopers: {
      label: "Our Trusted Developers",
      moreBadge: "& 50+ More",
      logos: [
        { name: "M3M", src: "/assets/1d61173c51e037f0.svg", width: 67, height: 33 },
        { name: "Lodha", src: "/assets/0300d28920f5ef23.svg", width: 92, height: 15 },
        { name: "DLF", src: "/assets/bd23dfa224992acd.svg", width: 83, height: 30 },
        { name: "Sobha", src: "/assets/bbd89219f3274ce3.svg", width: 91, height: 33 },
        { name: "Omaxe", src: "/assets/260bdb1d9f16c220.svg", width: 105, height: 30 },
        { name: "Emaar", src: "/assets/a252740e25257ea0.svg", width: 64, height: 25 },
      ],
    },
    featuredProjects: {
      eyebrow: "Feature Projects",
      titlePrefix: "Featured Project in",
      cities: ["Gurgaon", "Noida", "Pune", "Mumbai", "Bangalore"],
      subtitle: "Curated opportunities matching your search.",
      filters: [
        "Newest",
        "Highest ROI",
        "Luxury",
        "Ready To Move",
        "Under construction",
      ],
      viewAllLabel: "View All Projects",
      projects: [
        {
          id: "samsara-vilasa",
          name: "Samsara Vilasa 2.0",
          location: "Sector 63, Gurgaon",
          city: "Gurgaon",
          price: "₹ 4.97 Cr*",
          priceSuffix: "Onwards",
          config: "3,4 BHK",
          possession: "Possession: Dec 2027",
          score: "Increment Score : 9.2/10",
          tag: "Luxury",
          category: "Luxury",
          featured: true,
          image: "/assets/aaecf569ecf7a59a.png",
          developerLogo: "/assets/d1d7494cc320fb46.png",
          developerLogoMask: "/assets/445c88da391387aa.svg",
          developerName: "Adani Realty",
        },
        {
          id: "ace-the-nest",
          name: "Ace The Nest Noida",
          location: "Sector 22A, Greater Noida",
          city: "Noida",
          price: "₹ 55 Lakhs*",
          priceSuffix: "Onwards",
          config: "1 BHK residences",
          possession: "Possession: Dec 2026",
          score: "Increment Score : 9.5/10",
          tag: "New Launch",
          category: "Newest",
          featured: false,
          image: "/assets/e49997e6bc44224c.png",
          developerLogo: "/assets/ecbf942ad8b984e1.png",
          developerName: "ACE Group",
        },
        {
          id: "m3m-capital",
          name: "M3M Capital Gurgaon",
          location: "Sector 113, Gurugram",
          city: "Gurgaon",
          price: "₹ 2.93 Cr*",
          priceSuffix: "Onwards",
          config: "2,4 BHK residences",
          possession: "Possession: Dec 2026",
          score: "Increment Score : 9.8/10",
          tag: "Premium",
          category: "Under construction",
          featured: false,
          image: "/assets/e9b2dfb9fea44ed0.png",
          developerLogo: "/assets/afc2939529372582.svg",
          developerName: "M3M India",
        },
        {
          id: "emaar-urban-oasis",
          name: "Emaar Urban Oasis",
          location: "Sector 71, Gurgaon",
          city: "Gurgaon",
          price: "₹ 4 Cr*",
          priceSuffix: "Onwards",
          config: "3,4 BHK residences",
          possession: "Possession: Dec 2027",
          score: "Increment Score : 9.5/10",
          tag: "High ROI",
          category: "Highest ROI",
          featured: false,
          image: "/assets/acbf983a9a051065.png",
          developerLogo: "/assets/afc2939529372582.svg",
          developerName: "Emaar India",
        },
      ],
    },
    exploreMarkets: {
      eyebrow: "Explore Market",
      title: "Fastest Growing Real Estate Markets in India",
      subtitle:
        "Explore high potential cities driving India’s real estate growth and investment returns.",
      cities: [
        {
          name: "Gurgaon",
          avgPrice: "16,500/",
          image: "/assets/fddad0e8a62a7c4e.png",
        },
        {
          name: "Noida",
          avgPrice: "6,250/",
          image: "/assets/af26d755e87288e8.png",
        },
        {
          name: "Pune",
          avgPrice: "9,200/",
          image: "/assets/332d25946c09764e.png",
        },
        {
          name: "Mumbai",
          avgPrice: "27,000/",
          image: "/assets/a2b0ea0cb571d7fc.png",
        },
        {
          name: "Bangalore",
          avgPrice: "11,000/",
          image: "/assets/492691d9d97a6a98.png",
        },
      ],
    },
    marketIntelligence: {
      eyebrow: "Market Intelligence",
      title: "Insights That Move Markets",
      subtitle:
        "Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate.",
      items: [
        {
          id: "regional-plan-2041",
          badge: "Market Insights",
          kicker: "AS FEATURED ON UNI",
          headline: "Regional Plan 2041: A New Era for NCR",
          excerpt:
            "Featured by United News of India on how NCR's Regional Plan 2041 drives long-term infrastructure corridors.",
          source: "UNI",
          theme: "dark",
          image: "/assets/6053ed0f958dc468.png",
        },
        {
          id: "real-estate-returns",
          badge: "Market Insights",
          kicker: "AS FEATURED ON OUTLOOK",
          headline: "What Really Determines Real Estate Returns Today",
          excerpt:
            "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
          source: "Outlook",
          theme: "slate",
          image: "/assets/2ff0cbc6a097ed59.png",
        },
        {
          id: "jewar-airport-corridor",
          badge: "Market Insights",
          kicker: "JEWAR AIRPORT CORRIDOR",
          headline:
            "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
          excerpt:
            "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into NCR's fastest-growing belt.",
          source: "ABP News",
          theme: "light",
          image: "/assets/e6fc6f8a3592e0b6.png",
        },
        {
          id: "north-chennai-momentum",
          badge: "Market Insights",
          kicker: "TIMES PROPERTY FEATURE",
          headline: "North Chennai's New Momentum",
          excerpt:
            "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
          source: "Times Property",
          theme: "navy",
          image: "/assets/82f36175d8ccd638.png",
        },
      ],
    },
    awards: {
      eyebrow: "Award & Recognition",
      title: "A Decade of Trust. A Legacy of Excellence.",
      subtitle:
        "Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards.",
      ctaLabel: "Click Here To View All",
      items: [
        {
          badge: "Award",
          title: "Excellent Iconic Real Estate Consultancy",
          subtitle: "Awarded at ET Now Business Conclave & Awards",
          source: "Economic Times",
          image: "/assets/6053ed0f958dc468.png",
        },
        {
          badge: "Award",
          title: "Excellence in Real Estate Consultancy (2025)",
          subtitle: "Awarded in ET Leadership Excellence Awards (North)",
          source: "Media Coverage",
          image: "/assets/2ff0cbc6a097ed59.png",
        },
        {
          badge: "Award",
          title: "Emerging Proptech Brand of the Year",
          subtitle: "Awarded at ET Young Industry Leaders Awards 2025",
          source: "Economic Times",
          image: "/assets/e6fc6f8a3592e0b6.png",
        },
        {
          badge: "Media Coverage",
          title: "Excellence in Real Estate Advisory Services (2024)",
          subtitle: "Awarded in Times Realty & Infrastructure Conclave",
          source: "Times Group",
          image: "/assets/ac43302dd14a377d.png",
        },
      ],
    },
    consultationBanner: {
      eyebrow: "Your Journey Starts Here",
      title: "Schedule a Free Consultation",
      description:
        "A home is more than just a place, it's where your story begins. We're here to listen, guide, and make your dream home a reality, step by step.",
      ctaLabel: "Contact Us",
      image: "/assets/562ab0f9dd9835c2.png",
    },
    whyInvestoxpert: {
      eyebrow: "WHY INVESTOXPERT",
      title: "Why Thousands Trust InvestoXpert",
      description:
        "Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.",
      linkLabel: "Know more about us",
      features: [
        {
          title: "Verified Network",
          description:
            "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
          bgColor: "#fae8f3",
          icon: "/assets/6d867ad0f1cd42ce.svg",
        },
        {
          title: "Strategic Advisory",
          description:
            "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
          bgColor: "#d8ffe4",
          icon: "/assets/a8e19ee85bf024cd.svg",
        },
        {
          title: "Research-Led Insights",
          description:
            "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance",
          bgColor: "#e8f8ff",
          icon: "/assets/1fbeb975746e3624.svg",
        },
        {
          title: "End-to-End Assistance",
          description:
            "From property selection to post-sales support, we stay with you throughout your investment journey.",
          bgColor: "#fff2dd",
          icon: "/assets/e7eaf351c1a32ee0.svg",
        },
      ],
    },
    ourPresence: {
      eyebrow: "OUR PRESENCE",
      title: "Across Cities. United by Expertise.",
      subtitle:
        "Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.",
      offices: [
        {
          badge: "Head Office",
          city: "Noida HQ",
          address:
            "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/8aca1a7882f97f19.png",
        },
        {
          badge: "Experience Centre",
          city: "Gurgaon",
          address:
            "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/16d2acde91c71f7a.png",
        },
        {
          badge: "Experience Centre",
          city: "Dubai",
          address:
            "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/6c81c25ef1793a2b.png",
        },
        {
          badge: "Experience Centre",
          city: "Mumbai (Thane West)",
          address:
            "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/82c6b96b5ac88a87.png",
        },
        {
          badge: "Head Office",
          city: "Pune",
          address:
            "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/457be19e26124c1f.png",
        },
        {
          badge: "Head Office",
          city: "Bangalore",
          address:
            "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/e9aa233cad70433a.png",
        },
        {
          badge: "Head Office",
          city: "Hyderabad",
          address:
            "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/65c6da95f412643c.png",
        },
        {
          badge: "Head Office",
          city: "Kolkata",
          address:
            "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
          hours: "Mon - Fri: 9:30 AM - 6:30 PM",
          phone: "+91 98800 83870",
          email: "info@investoxpert.com",
          image: "/assets/8a38c2fc0c15beba.png",
        },
      ],
      stats: [
        {
          value: "8",
          label: "Experience Centres",
          sublabel: "Across India's key markets",
          icon: "/assets/160877a4328f2ea7.svg",
        },
        {
          value: "200+",
          label: "Investment Advisors",
          sublabel: "Certified real estate experts",
          icon: "/assets/caa4894141d74f24.svg",
        },
        {
          value: "5,000+",
          label: "Client Meetings",
          sublabel: "Successful consultations",
          icon: "/assets/9bdf7e5e3f64a903.svg",
        },
        {
          value: "",
          label: "Pan India Presence",
          sublabel: "",
          icon: "/assets/a3bd80e7a9077d5f.svg",
        },
      ],
    },
    videoTestimonials: {
      eyebrow: "Video Testimonials",
      title: "Their Stories Say It Best",
      description:
        "Hear from the families and investors who trusted us with one of life's most important decisions.",
      ctaLabel: "Watch All Stories",
      stories: [
        {
          id: "rahul-nisha",
          name: "Rahul & Nisha Malhotra",
          location: "Homebuyers, Noida",
          city: "Noida",
          quote:
            "“Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.”",
          image: "/assets/8ff28c85e3a65170.png",
        },
        {
          id: "vikram-mehta",
          name: "Vikram Mehta",
          location: "Homebuyer, Mumbai",
          city: "Mumbai",
          quote:
            "“Their market research helped us shortlist verified Grade-A projects in Thane within our budget and timeline. Zero hidden charges and complete clarity.”",
          image: "/assets/c7282fc7d8f1bd5b.png",
        },
        {
          id: "rahul-sharma",
          name: "Rahul Sharma",
          location: "Investor, Gurugram",
          city: "Gurugram",
          quote:
            "“InvestoXpert walked us through ROI projections, RERA checks, and home loan options seamlessly. We closed our Gurugram apartment with total confidence.”",
          image: "/assets/e5bfdaf0cbf68e1e.png",
        },
        {
          id: "rajeev-mehta",
          name: "Rajeev Mehta",
          location: "Homebuyer, Pune",
          city: "Pune",
          quote:
            "“From our first site visit in Baner to registration and post-sales support, the advisory team stood by us at every milestone.”",
          image: "/assets/3ef3f607248784cb.png",
        },
      ],
    },
    events: {
      eyebrow: "Past Events",
      title: "Meet, Learn & Grow Together",
      description:
        "We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.",
      ctaLabel: "View All Events",
      items: [
        {
          title: "Mappic 2025",
          city: "Delhi",
          attendees: "150+ Attendees",
          image: "/assets/36affc7e54c2ea26.png",
          featured: true,
        },
        {
          title: "InvestoXpert Property Expo",
          city: "Noida",
          attendees: "350+ Attendees",
          image: "/assets/f69c3163e0237565.png",
          featured: false,
        },
        {
          title: "Maha Property Day 2024",
          city: "Noida",
          attendees: "500+ Attendees",
          image: "/assets/aaa3898a7f359765.png",
          featured: false,
        },
        {
          title: "Maha Property Day",
          city: "Noida",
          attendees: "500+ Attendees",
          image: "/assets/f3860742c82fce34.png",
          featured: false,
        },
      ],
    },
    investmentJourney: {
      eyebrow: "OUR INVESTMENT JOURNEY",
      title: "Buy Your Dream Home with Confidence",
      description:
        "Finding the right home doesn't have to be complicated. Our team guides you from property search to home ownership.",
      bannerImage: "/assets/647a9ad64f922579.png",
      commitmentTitle: "OUR COMMITMENT. YOUR GROWTH.",
      commitmentSubtitle:
        "Our experts guide you through every stage with clear advice, honest support, and complete transparency.",
      steps: [
        {
          number: "01",
          title: "Select Property",
          subtitle: "Find Your Perfect Match",
          description:
            "Browse verified properties and choose the one that fits your needs and budget.",
          icon: "/assets/9f68944008b88e23.svg",
          image: "/assets/a2f8e889612202ad.png",
        },
        {
          number: "02",
          title: "Meet Our Expert",
          subtitle: "Guidance Every Step of the Way",
          description:
            "Get expert advice to help you make the right decision with confidence.",
          icon: "/assets/9160d8a70c8293a0.svg",
          image: "/assets/7956072a08e0861e.png",
        },
        {
          number: "03",
          title: "Visit Property",
          subtitle: "See It for Yourself",
          description:
            "Schedule a visit and experience the property firsthand before making your choice.",
          icon: "/assets/85c2b67c4c01cbc6.svg",
          image: "/assets/605e95aef17ec615.png",
        },
        {
          number: "04",
          title: "Loan Assistance",
          subtitle: "Easy Financing Options",
          description:
            "We help you find the right home loan with guidance throughout the process.",
          icon: "/assets/e9e8a7164dd180fb.svg",
          image: "/assets/1facdc5723ebdfe4.png",
        },
        {
          number: "05",
          title: "Book Your Home",
          subtitle: "Make It Yours",
          description:
            "Complete the paperwork with our support and book your new home.",
          icon: "/assets/1b9ed7fc4387529e.svg",
          image: "/assets/112b216f3ee2d929.png",
        },
        {
          number: "06",
          title: "Customer Support",
          subtitle: "We’re Here for You",
          description:
            "Even after your purchase, we're here to help with any questions or assistance you need.",
          icon: "/assets/ce15da1f5c86acf3.svg",
          image: "/assets/f083e402155bf643.png",
        },
      ],
    },
    values: {
      title: "What We Stand For",
      subtitle: "Guiding every interaction, every relationship, every outcome.",
      teamImage: "/assets/3f1692faa27de9ad.png",
      items: [
        {
          title: "Integrity",
          description:
            "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
          icon: "/assets/f49267606578534e.svg",
        },
        {
          title: "Accountability",
          description:
            "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
          icon: "/assets/2154d31bf0003da2.svg",
        },
        {
          title: "Client Commitment",
          description:
            "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
          icon: "/assets/5b2703945dea2f4c.svg",
        },
        {
          title: "Excellence",
          description:
            "We continuously raise our standards and strive for exceptional execution in everything we do.",
          icon: "/assets/060ececc9f884ac5.svg",
        },
      ],
    },
    connectionBanner: {
      title: "Your dream home is just one connection away",
      description:
        "A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.",
      ctaLabel: "Connect With Us Now",
      image: "/assets/ca85f17a31c7b81b.png",
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      titleStart: "Every Great Investment Starts with",
      titleAccent: "a Conversation",
      description:
        "Whether you're buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.",
      primaryCta: "Schedule a Free Consultation",
      secondaryCta: "Talk to an Investment Advisor",
      image: "/assets/7724fd4f8469c46f.png",
      cardTitle: "Still have questions?",
      cardSubtitle:
        "Explore answers to some of the most common queries from investors like you.",
      viewAllLabel: "VIEW ALL FAQs",
      items: [
        {
          question: "How does InvestoXpert help me choose the right property?",
          answer:
            "Our certified advisors match your budget, lifestyle, and investment horizon with RERA-verified Grade-A developments, backing every recommendation with micro-market price trends and site visits.",
        },
        {
          question: "Do you charge any fees for consultation?",
          answer:
            "No. Buyer advisory, project shortlisting, escorted site visits, and home-loan coordination are offered at zero consultation cost to homebuyers.",
        },
        {
          question: "Can I get expert guidance for NRI investments?",
          answer:
            "Yes. Our dedicated NRI desk handles virtual site tours, FEMA-compliant documentation, power-of-attorney guidance, and end-to-end transaction support across India and Dubai.",
        },
        {
          question: "How do I schedule a site visit or consultation?",
          answer:
            "Use any Schedule Consultation or Book Appointment button on this page, or call our advisory desk at +91 98800 83870 to pick a preferred date and experience centre.",
        },
        {
          question: "What documents are required to book a property?",
          answer:
            "Typically you need a PAN card, Aadhaar or passport for KYC, recent passport-sized photographs, and an initial booking cheque or bank transfer along with the signed allotment form.",
        },
      ],
    },
    footer: {
      description:
        "InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.",
      address: "C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)",
      phone: "9880083870",
      email: "info@investoxpert.com",
      companyLinks: [
        { label: "Home", href: "#top" },
        { label: "Careers", href: "#values" },
        { label: "About Us", href: "#why-investoxpert" },
        { label: "Contact Us", href: "#contact" },
      ],
      resourceLinks: [
        { label: "Privacy Policy", href: "#faq" },
        { label: "Blog", href: "#insights" },
      ],
    },
  };
}
