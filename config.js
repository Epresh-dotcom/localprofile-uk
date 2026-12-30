/**
 * ============================================================================
 * UK 48-HOUR GOOGLE BUSINESS PROFILE UPGRADE KIT — CENTRAL CONFIGURATION
 * ============================================================================
 * Edit the values in GBP_DEFAULT_CONFIG below before deploying your storefront
 * (index.html + intake.html) to Netlify, Cloudflare Pages, Vercel, or GitHub Pages.
 *
 * You can also edit all of these visually inside studio.html -> Settings tab
 * and click "Download Updated config.js".
 */

window.GBP_DEFAULT_CONFIG = {
  // 1. Your Brand / Trading Details
  brandName: "LocalProfile UK",
  founderName: "Ebuka",
  contactEmail: "abukaprecious@gmail.com",
  tagline: "Done-For-You Google Business Profile Upgrades for UK Trades",

  // 2. Offer & Pricing
  priceGBP: 79,
  priceDisplay: "£79",
  offerLabel: "Launch Price",
  turnaroundHours: 48,
  freeEditsRounds: 1,

  // 3. Payment Link (Step 1)
  // Connected to Stripe Payment Link (TidyDesk UK sandbox — swap to your Live Mode link when ready for live cards)
  paymentUrl: "https://buy.stripe.com/test_cNiaEYf4IdFg2666s6f7i00",

  // 4. Intake Form Delivery (Step 2)
  // Delivers live 2-minute intake submissions straight to abukaprecious@gmail.com via FormSubmit AJAX
  formEndpoint: "https://formsubmit.co/ajax/abukaprecious@gmail.com",

  // 5. Default Starting UK Niche & Town (Step 4)
  defaultNiche: "Boiler Repair & Heating Engineers",
  defaultTown: "Peterborough",

  // 6. AI Generation Model (Step 3 - Optional Gemini API Key is stored privately in your browser)
  geminiModel: "gemini-2.5-flash"
};

/**
 * Runtime Config Manager (merges config.js defaults with local Studio overrides)
 */
window.GBPConfig = {
  STORAGE_KEY: "gbp_kit_config_v2",
  API_KEY_STORAGE: "gbp_kit_gemini_api_key_v1",
  ORDERS_STORAGE_KEY: "gbp_kit_orders_v1",
  OUTREACH_STORAGE_KEY: "gbp_kit_outreach_leads_v1",

  get() {
    let saved = {};
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {
      console.warn("Could not read saved config from localStorage:", e);
    }
    return Object.assign({}, window.GBP_DEFAULT_CONFIG, saved);
  },

  save(updates) {
    const merged = Object.assign({}, this.get(), updates);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(merged));
    return merged;
  },

  reset() {
    localStorage.removeItem(this.STORAGE_KEY);
    return Object.assign({}, window.GBP_DEFAULT_CONFIG);
  },

  getApiKey() {
    try {
      return localStorage.getItem(this.API_KEY_STORAGE) || "";
    } catch (e) {
      return "";
    }
  },

  setApiKey(key) {
    try {
      if (!key) localStorage.removeItem(this.API_KEY_STORAGE);
      else localStorage.setItem(this.API_KEY_STORAGE, key.trim());
    } catch (e) {
      console.warn("Could not save API key:", e);
    }
  },

  getOrders() {
    try {
      const raw = localStorage.getItem(this.ORDERS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Could not read orders:", e);
    }
    return [];
  },

  saveOrder(order) {
    const orders = this.getOrders();
    const record = Object.assign(
      {
        id: "ORD-" + Date.now().toString(36).toUpperCase(),
        createdAt: new Date().toISOString(),
        status: "New Intake"
      },
      order
    );
    orders.unshift(record);
    localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return record;
  },

  updateOrderStatus(id, status) {
    const orders = this.getOrders().map((o) =>
      o.id === id ? Object.assign({}, o, { status }) : o
    );
    localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return orders;
  },

  deleteOrder(id) {
    const orders = this.getOrders().filter((o) => o.id !== id);
    localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return orders;
  }
};

/**
 * Built-in Realistic UK Trade Presets (Peterborough Heating & Electrical)
 * Ready for 1-click PDF Pack & 1-Page Sample exports right out of the box.
 */
window.GBP_SAMPLE_PACKS = {
  peterborough_heating: {
    label: "Boiler Repair & Heating — Peterborough (Fenland Heating & Gas Ltd)",
    brief: {
      businessName: "Fenland Heating & Gas Ltd",
      mapsLink: "https://maps.google.com/?q=Fenland+Heating+Peterborough+PE1",
      mainServices: "Emergency boiler repair, annual Gas Safe boiler servicing, new combi boiler installations",
      serviceAreas: "Peterborough, Stamford, Market Deeping, Bourne, Whittlesey, Yaxley and within 15 miles",
      trustSignals: "Gas Safe Registered (#584921), 15+ years local experience, fixed-price fault diagnostics, no hidden call-out charges, 12-month parts & labour guarantee, Worcester Bosch & Vaillant accredited",
      weaknesses: "No business description written on Google profile; Services tab only lists category names with zero descriptions; Q&A section is completely empty (0 questions); 19 five-star reviews left without owner replies; no mention of surrounding towns like Stamford or Market Deeping.",
      clientEmail: "info@fenlandheating-example.co.uk"
    },
    pack: {
      auditScore: "54 / 100 — Strong Reputation, Under-Optimised Conversion",
      doingWell: [
        {
          title: "Excellent 4.9-Star Rating From Genuine Local Homeowners",
          detail: "Your 38 reviews mention rapid response times, tidy workmanship, and honest pricing—giving you stronger social proof than most national heating chains in Peterborough."
        },
        {
          title: "Correct Primary Category & Verified Phone Number",
          detail: "Your profile uses 'Heating Contractor' with a working local 01733 / mobile click-to-call button and accurate weekday opening hours."
        },
        {
          title: "Real On-Site Van & Boiler Installation Photos",
          detail: "Uploading genuine photos of your liveried van and neat copper pipework builds instant trust compared with competitors using stock images."
        }
      ],
      highImpactGaps: [
        {
          title: "Blank Business Description Is Costing You High-Intent Searches",
          detail: "Right now Google searchers see no summary of your Gas Safe credentials, no fixed-price diagnostic promise, and no confirmation that you cover towns outside central Peterborough."
        },
        {
          title: "Empty Service Descriptions Miss 'Near Me' & Town Keywords",
          detail: "Adding detailed copy to your 10 core heating and gas services helps your profile surface for specific searches like 'combi boiler repair Peterborough' or 'CP12 landlord certificate Stamford'."
        },
        {
          title: "Zero Local Q&A Entries Answering Pre-Call Objections",
          detail: "Homeowners with a broken boiler want to know call-out charges, response times, and Gas Safe status before ringing. Pre-populating 8 Q&As removes hesitation immediately."
        },
        {
          title: "19 Recent 5-Star Reviews Have No Owner Reply",
          detail: "Replying warmly to every review signals active customer care to both prospective callers and Google's local ranking algorithm."
        }
      ],
      businessDescription:
        "Fenland Heating & Gas Ltd keeps homes across Peterborough, Stamford, Market Deeping, Bourne, Whittlesey and surrounding villages warm and safe all year round. With over 15 years' hands-on experience, our Gas Safe registered engineers (#584921) specialise in fast boiler breakdown repairs, thorough annual servicing, landlord gas safety certificates (CP12), and energy-efficient Worcester Bosch and Vaillant combi installations. You get clear, upfront pricing with no hidden call-out fees and a 12-month workmanship guarantee on every job. Heating off or hot water gone? Ring us today for rapid local assistance or a free, no-obligation quote.",
      services: [
        {
          name: "Emergency Boiler Breakdown Repair",
          description: "Fast fault-finding and repairs for leaking, noisy, or locked-out gas boilers across Peterborough and within 15 miles. Our Gas Safe engineers carry common Worcester Bosch, Vaillant, Ideal, and Baxi parts on the van to get your heating back on first visit wherever possible. Ring now for same-day priority availability and upfront diagnostic pricing."
        },
        {
          name: "Annual Gas Boiler Servicing",
          description: "Keep your manufacturer warranty valid, lower your winter gas bills, and ensure safe combustion with a full strip-down and flue-gas analysis check. We provide a digital Gas Safe service record and annual reminder so you never miss next year's check. Message or call us to book a convenient morning or afternoon slot."
        },
        {
          name: "New Combi Boiler Installations & Upgrades",
          description: "Upgrade your old, inefficient boiler to an A-rated Worcester Bosch or Vaillant combi system backed by up to 10–12 years' manufacturer warranty. Every quote is fixed-price with magnetic system filter protection and smart thermostat set-up included. Request your free home or photo survey in Peterborough, Stamford, or Market Deeping today."
        },
        {
          name: "Landlord Gas Safety Certificates (CP12)",
          description: "Hassle-free annual Gas Safety inspections for landlords and letting agents across PE1–PE9 postcodes. We inspect all gas appliances, flues, and pipework, coordinate directly with your tenants if needed, and email your official digital CP12 certificate the same day. Get in touch to book a single property or portfolio rate."
        },
        {
          name: "Central Heating Powerflushing",
          description: "Cold spots at the bottom of your radiators, noisy pipework, or dirty black system water? Our machine powerflush clears stubborn magnetite sludge to restore full heat output and protect your boiler pump and heat exchanger. Call today for an honest system check and fixed-price quote."
        },
        {
          name: "Smart Thermostat & Heating Controls (Hive / Nest)",
          description: "Take proper control of your home heating from your phone and cut wasted energy with professional installation of Hive, Nest, Tado, or Drayton Wiser controls. We supply, wire, test, and walk you through the app before leaving. Ask us for a bundled price alongside your next boiler service."
        },
        {
          name: "Radiator Replacement & Thermostatic Valves (TRVs)",
          description: "From replacing rusted or leaking radiators to fitting modern designer columns and energy-saving TRVs, we leave every room clean, bled, and balanced. All pipework alterations are pressure-tested and covered by our 12-month guarantee. Send us a quick WhatsApp photo for an estimate."
        },
        {
          name: "Unvented Hot Water Cylinder Servicing & Repair",
          description: "Qualified G3 unvented cylinder servicing and repairs to keep mains-pressure hot water running safely and reliably in larger family homes. We test safety valves, expansion vessels, and immersion elements in full compliance with UK building regulations. Call to schedule your annual G3 check."
        },
        {
          name: "Gas Leak Detection & Pipework Repairs",
          description: "Smell gas or failed a tightness test during a smart meter visit? Once your emergency gas supplier has made the supply safe, our Gas Safe engineers trace leaks, repair or re-run copper pipework, and re-commission your appliances cleanly. Ring us straight away for urgent local attendance."
        },
        {
          name: "Gas Hob & Cooker Installation",
          description: "Safe disconnection of old gas cookers and certified Gas Safe installation of new gas hobs and range cookers across Peterborough and nearby villages. Every connection is soundness-tested and issued with compliance documentation for your home records. Book a quick fitting slot this week."
        }
      ],
      qas: [
        {
          question: "Which areas around Peterborough do you cover?",
          answer: "We cover all of Peterborough (PE1–PE7) plus Stamford, Market Deeping, Bourne, Whittlesey, Yaxley, Oundle, Crowland, and surrounding villages within roughly 15 miles. Give us a quick ring if you're nearby and we'll confirm straight away."
        },
        {
          question: "Are your engineers Gas Safe registered?",
          answer: "Yes, every engineer is fully Gas Safe registered (Reg #584921) and carries their official Gas Safe ID photo card to every job. We're qualified for domestic gas boilers, hobs/cookers, landlord CP12 inspections, and unvented hot water cylinders."
        },
        {
          question: "Do you charge a call-out fee for boiler breakdowns?",
          answer: "We don't charge hidden call-out fees. Instead, we quote a clear, fixed diagnostic fee upfront before visiting, and once we pinpoint the fault we give you an exact price for the repair before carrying out any further work."
        },
        {
          question: "How quickly can you come out if our heating or hot water stops working?",
          answer: "During winter we hold dedicated same-day and next-day emergency slots for households with no heating or hot water—especially families with young children or elderly residents. Ringing us directly is the fastest way to grab the next slot."
        },
        {
          question: "Which boiler brands do you repair and install?",
          answer: "We repair and service all major UK gas boiler makes including Worcester Bosch, Vaillant, Ideal, Baxi, Glow-worm, Viessmann, Potterton, and Main. For new installations we're accredited to offer extended manufacturer warranties on Worcester Bosch and Vaillant."
        },
        {
          question: "How much does an annual boiler service take and what's included?",
          answer: "A proper service takes around 45–60 minutes. Unlike a rushed 10-minute 'poke and go', we check combustion readings with a calibrated flue-gas analyser, clean the magnetic filter and condensate trap, inspect seals and pressures, and issue a digital certificate."
        },
        {
          question: "Can you liaise directly with my tenant for a Landlord Gas Safety (CP12) check?",
          answer: "Absolutely. Just share your tenant's contact details when booking—we'll arrange access directly, email your digital CP12 certificate on the day of inspection, and pop in a free reminder 11 months later so your compliance never lapses."
        },
        {
          question: "Are your repairs and new installations guaranteed?",
          answer: "Yes—all of our workmanship carries a full 12-month guarantee alongside manufacturer parts warranties (up to 10–12 years on new accredited combi boiler installations), and we hold comprehensive public liability insurance."
        }
      ],
      reviews: [
        {
          type: "WhatsApp / SMS Request #1 — Same-Day Repair Follow-Up",
          channel: "WhatsApp / SMS",
          text: "Hi [First Name], thanks again for having us round today to sort your boiler—glad the heating and hot water are back on properly! If you have 30 seconds, a quick Google review really helps local homeowners in Peterborough find us: [Your Google Review Link]. Give us a shout anytime you need a hand. Cheers, [Your Name] – Fenland Heating & Gas"
        },
        {
          type: "WhatsApp / SMS Request #2 — Boiler Install / Annual Service Follow-Up",
          channel: "WhatsApp / SMS",
          text: "Hi [First Name], attached is your Gas Safe record from earlier. As a local independent business, word of mouth on Google makes a huge difference for us. Would you mind leaving a couple of lines on how everything went today? Here's the direct link: [Your Google Review Link]. Many thanks, [Your Name]"
        },
        {
          type: "Reply Template #1 — 5-Star Positive Review",
          channel: "Google Review Reply",
          text: "Thank you very much for the 5-star review, [Reviewer Name]! Being without hot water is never fun, so we're pleased we could get out to you in [Town/Area] quickly and get your [boiler / heating] running smoothly again. We've popped a note in for your annual service reminder next year—don't hesitate to give us a ring if you need anything in the meantime."
        },
        {
          type: "Reply Template #2 — 3–4 Star Neutral Review",
          channel: "Google Review Reply",
          text: "Thanks for taking the time to leave feedback, [Reviewer Name], and we're glad the new [repair / service] is working well for you. We appreciate your honest note regarding [timing / scheduling]—winter emergency call-outs occasionally knock afternoon slots slightly behind, and we're working hard to keep updates even sharper. Please ring me directly on [Phone] if there's anything else we can check for you."
        },
        {
          type: "Reply Template #3 — 1–2 Star Difficult / Unrecognised Review",
          channel: "Google Review Reply",
          text: "Hi [Reviewer Name], we take every piece of feedback seriously as we pride ourselves on transparent pricing and tidy Gas Safe workmanship across Peterborough. Looking through our booking system today, I want to make sure I have the full details of your job so we can put things right promptly. Could you please call or email me directly at [Phone / Email] with your postcode or job date? Kind regards, [Owner Name], Fenland Heating & Gas Ltd"
        }
      ]
    }
  },

  peterborough_electrician: {
    label: "Domestic & Commercial Electrician — Peterborough (Nene Valley Electrical)",
    brief: {
      businessName: "Nene Valley Electrical Services",
      mapsLink: "https://maps.google.com/?q=Nene+Valley+Electrical+Peterborough",
      mainServices: "Consumer unit (fuseboard) upgrades, EICR landlord safety certificates, home EV charger installations",
      serviceAreas: "Peterborough, Oundle, Huntingdon, Whittlesey, Stilton, Stamford and within 15 miles",
      trustSignals: "NICEIC Approved Contractor, Part P Building Regulations certified, £5m public liability insurance, 12+ years experience, free written quotes, 6-year NICEIC Platinum Promise warranty",
      weaknesses: "Very short 1-line description ('Local electrician in Peterborough'); no individual services or EV charger/EICR entries listed; zero Q&As filled out; 11 reviews unanswered.",
      clientEmail: "enquiries@nenevalleyelectrical-example.co.uk"
    },
    pack: {
      auditScore: "58 / 100 — Trusted Local Reviews, Missing High-Value Service Keywords",
      doingWell: [
        {
          title: "Consistent 5.0-Star Rating Across 27 Local Reviews",
          detail: "Customers repeatedly praise punctuality, neat chasing/making-good, and clear explanations of electrical safety reports."
        },
        {
          title: "Verified Service-Area Map Covering Cambridgeshire Villages",
          detail: "Your map boundary accurately covers Peterborough and nearby commuter villages where demand for EV chargers and fuseboard upgrades is high."
        },
        {
          title: "Direct Website & Click-to-Call Configured",
          detail: "Mobile searchers can tap straight through to ring you without hunting through directories."
        }
      ],
      highImpactGaps: [
        {
          title: "1-Line Description Ignores NICEIC Credentials & Core High-Ticket Jobs",
          detail: "Your current 5-word bio doesn't mention NICEIC approval, Part P sign-off, EICRs, consumer units, or EV chargers—the exact phrases homeowners check first."
        },
        {
          title: "No Dedicated Service Entries for EICRs, Fuseboards, or EV Chargers",
          detail: "Adding 10 structured service descriptions unlocks visibility when landlords and homeowners search for specific electrical compliance and installation work."
        },
        {
          title: "Empty Q&A Section Leaves Certifying & Quoting Questions Unanswered",
          detail: "Customers frequently wonder whether Building Control notification is included and how long an EICR takes—answering these upfront converts browsers into enquiries."
        },
        {
          title: "Unanswered Reviews Miss Easy Trust & Keyword Signals",
          detail: "Replying to past clients reinforces your professionalism and naturally highlights the towns and services you cover."
        }
      ],
      businessDescription:
        "Nene Valley Electrical Services provides reliable, fully certified electrical work for homeowners, landlords, and small businesses across Peterborough, Oundle, Huntingdon, Whittlesey, Stamford, and surrounding villages. As NICEIC Approved Contractors with 12+ years' experience, we handle consumer unit (fuseboard) upgrades, Landlord EICR safety inspections, home EV charger installations, fault-finding, rewires, and garden/LED lighting. Every job is completed neatly to BS 7671 standards with Part P Building Regulations certification, clear written quotes, and £5m insurance cover. Ring or message us today for a free, no-obligation quote.",
      services: [
        {
          name: "Consumer Unit (Fuseboard) Upgrades",
          description: "Replace outdated plastic or rewireable fuseboxes with a modern 18th Edition metal consumer unit featuring full SPD surge protection and RCBO safety switches. Every upgrade includes full circuit testing, NICEIC certification, and Part P Building Control notification. Send us a photo of your current fuseboard for a fast fixed-price quote."
        },
        {
          name: "Landlord & Homebuyer EICR Safety Certificates",
          description: "Thorough Electrical Installation Condition Reports (EICRs) for rental properties, HMOs, and house purchases across Peterborough, Huntingdon, and Stamford. You receive clear, plain-English observations with no scaremongering and rapid quotes for any C2 remedial items if required. Call today to book an inspection."
        },
        {
          name: "Home EV Charger Installations",
          description: "Neat, future-proof installation of smart 7kW tethered and untethered EV chargers (Ohme, Zappi, Easee, Wallbox) tailored to your driveway and tariff. We handle DNO notification, load balancing, tidy cable routing, and full app handover. Enquire today for a free photo survey."
        },
        {
          name: "Electrical Fault-Finding & Tripping Circuits",
          description: "RCD keeps tripping, burning smell at a socket, or half your lights out? Using calibrated test instruments, we isolate faults quickly and carry out safe, permanent repairs across Peterborough and within 15 miles. Ring directly for prompt local availability."
        },
        {
          name: "Full & Partial House Rewires",
          description: "Safe, well-planned rewiring for older properties, kitchen extensions, and loft conversions with extra USB-C sockets, data points, and smart switching where you actually need them. We keep dust to a minimum and certify all work through NICEIC. Book a free home visit to plan your project."
        },
        {
          name: "Kitchen & Bathroom Electrical Alterations",
          description: "Certified installation of induction hob supplies, extractor fans, IP-rated bathroom downlights, illuminated mirrors, and shaver sockets in line with UK wet-zone regulations. We coordinate smoothly with your kitchen fitter or plumber to keep your refurb on schedule. Get in touch with your layout plans."
        },
        {
          name: "Indoor LED Downlights & Feature Lighting",
          description: "Upgrade hot, power-hungry halogen spotlights to fire-rated, dimmable warm-white LED downlights that cut lighting bills and freshen up any room. Installed cleanly without damaging your ceilings. Contact us for a per-room price."
        },
        {
          name: "Outdoor Power, Garden Lighting & Outbuilding Supplies",
          description: "Armoured SWA cable runs to garden offices, sheds, hot tubs, and garages, plus weatherproof outdoor sockets and PIR security floodlights. Built safely to handle British weather year-round with full certification. Ask for a free garden electrical quote."
        },
        {
          name: "Smoke, Heat & Carbon Monoxide Alarm Systems",
          description: "Mains-powered, interlinked Aico smoke and heat alarm installations for family homes and full landlord rental compliance. Tested, certificated, and fitted neatly with minimal disruption. Call us to check what your property requires."
        },
        {
          name: "Small Commercial & Shop Electrical Maintenance",
          description: "Responsive electrical repairs, three-phase distribution checks, emergency lighting testing, and additional socket circuits for offices, salons, units, and shops around Peterborough. Flexible scheduling to avoid disrupting your trading hours. Ring to discuss your site."
        }
      ],
      qas: [
        {
          question: "Are you NICEIC registered and able to self-certify Part P work?",
          answer: "Yes—we are NICEIC Approved Contractors. For any notifiable domestic electrical work (such as a new consumer unit, EV charger, or bathroom circuit), we test, issue your Electrical Installation Certificate, and handle Part P Building Control notification automatically."
        },
        {
          question: "Which towns around Peterborough do you cover?",
          answer: "We work across all Peterborough postcodes plus Oundle, Huntingdon, Whittlesey, Stilton, Yaxley, Market Deeping, and Stamford (roughly a 15-mile radius)."
        },
        {
          question: "How long does a Landlord EICR inspection take?",
          answer: "For a typical 2–3 bedroom house or flat, an EICR takes around 2.5 to 3.5 hours on site. Note that power needs to be switched off briefly during testing, and your official digital report is emailed within 24 hours."
        },
        {
          question: "Can I get a quote by sending photos on WhatsApp or email?",
          answer: "Yes! For straightforward jobs like consumer unit upgrades, EV chargers, or outdoor sockets, sending 2–3 quick photos of your fuseboard and meter cupboard allows us to give you an accurate written quote very quickly."
        },
        {
          question: "Which home EV chargers do you supply and install?",
          answer: "We install leading UK smart chargers including Ohme Home Pro (ideal for Intelligent Octopus Go), myenergi Zappi (great if you have solar panels), Easee, and Wallbox—or we can fit a unit you've already purchased."
        },
        {
          question: "What happens if my rental property fails an EICR?",
          answer: "If any C1 or C2 safety items are found, we explain them clearly in plain English with photos and give you a fair, no-obligation quote to put them right. Once completed, we issue the remedial paperwork immediately so your landlord compliance is sorted in one visit wherever possible."
        },
        {
          question: "Do you offer free quotes and are your prices VAT-clear?",
          answer: "All quotes are 100% free and sent in writing with clear itemised pricing before any work starts, so there are never surprise extras on the invoice."
        },
        {
          question: "Is your electrical work insured and guaranteed?",
          answer: "Every job is backed by £5m public liability insurance, our workmanship guarantee, and the NICEIC Platinum Promise for complete peace of mind."
        }
      ],
      reviews: [
        {
          type: "WhatsApp / SMS Request #1 — Domestic Job Follow-Up",
          channel: "WhatsApp / SMS",
          text: "Hi [First Name], thanks again for having Nene Valley Electrical round today—your NICEIC certificate is on its way to your inbox. If you have 30 seconds, a short Google review really helps other homeowners in Peterborough find a reliable sparky: [Your Google Review Link]. Many thanks, [Your Name]"
        },
        {
          type: "WhatsApp / SMS Request #2 — Landlord / EICR Follow-Up",
          channel: "WhatsApp / SMS",
          text: "Hi [First Name], your EICR report for [Property Street] has just been emailed across. If you were happy with how smoothly we arranged things, we'd really appreciate a quick Google review here: [Your Google Review Link]. Give us a shout whenever the next property is due! Cheers, [Your Name]"
        },
        {
          type: "Reply Template #1 — 5-Star Positive Review",
          channel: "Google Review Reply",
          text: "Thanks so much for the brilliant review, [Reviewer Name]! Really pleased you're happy with the neat finish on your [consumer unit upgrade / EV charger / lighting] in [Town]. Let us know whenever you need any electrical help in future."
        },
        {
          type: "Reply Template #2 — 3–4 Star Neutral Review",
          channel: "Google Review Reply",
          text: "Thank you for the helpful feedback, [Reviewer Name]. Glad everything with your electrical work is sorted safely and certified. We appreciate your note on [detail] and always use feedback like this to keep improving our communication. Feel free to ring me directly if you have any questions."
        },
        {
          type: "Reply Template #3 — 1–2 Star Difficult / Unrecognised Review",
          channel: "Google Review Reply",
          text: "Hi [Reviewer Name], as an NICEIC Approved Contractor we take pride in tidy work and clear communication on every job. I'd really like to check our records and resolve any concern promptly—please ring or email me directly at [Phone / Email] with your address or quote reference so I can look into this personally. Kind regards, [Owner Name], Nene Valley Electrical"
        }
      ]
    }
  }
};
