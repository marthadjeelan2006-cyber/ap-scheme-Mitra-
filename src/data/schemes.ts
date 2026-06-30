import { Scheme } from '../types';

export const SCHEMES_DATABASE: Scheme[] = [
  {
    id: 'thalliki-vandanam',
    categories: ['students', 'women'],
    names: {
      en: 'Thalliki Vandanam (Education Assistance)',
      te: 'తల్లికి వందనం (విద్యా సహాయం)'
    },
    benefitsBrief: {
      en: '₹15,000 / Year',
      te: 'రూ. 15,000 / సంవత్సరానికి'
    },
    benefitsDetail: {
      en: '₹15,000 per year directly deposited into the bank account of eligible mothers of school-going children.',
      te: 'బడికి వెళ్లే పిల్లల అర్హులైన తల్లుల బ్యాంకు ఖాతాలో నేరుగా సంవత్సరానికి రూ. 15,000 జమ చేయబడుతుంది.'
    },
    description: {
      en: 'A flagship initiative to support mothers in sending their children to schools (Class 1 to 12), ensuring no child is deprived of education due to financial constraints.',
      te: 'ఆర్థిక ఇబ్బందుల వల్ల ఏ బిడ్డ చదువుకు దూరం కాకూడదనే ఉద్దేశ్యంతో, తమ పిల్లలను పాఠశాలలకు (1 నుండి 12 తరగతులు) పంపే తల్లులకు మద్దతు ఇచ్చే ఒక ప్రతిష్టాత్మక పథకం.'
    },
    eligibilityCriteria: {
      en: [
        'The applicant must be a resident of Andhra Pradesh.',
        'The child must be studying in standard 1 to 12 in a recognized government, private-aided or private unaided school.',
        'Minimum attendance of 75% is mandatory for the student.',
        'Household must possess an active Rice Card of Andhra Pradesh.',
        'The scheme benefit is credited specifically to the mother’s Aadhaar-linked bank account.'
      ],
      te: [
        'దరఖాస్తుదారు తప్పనిసరిగా ఆంధ్రప్రదేశ్ నివాసి అయి ఉండాలి.',
        'పిల్లలు గుర్తింపు పొందిన ప్రభుత్వ, ప్రైవేట్ ఎయిడెడ్ లేదా ప్రైవేట్ అన్-ఎయిడెడ్ పాఠశాలల్లో 1 నుండి 12వ తరగతి చదువుతుండాలి.',
        'విద్యార్థికి కనీసం 75% హాజరు తప్పనిసరి.',
        'కుటుంబం ఆంధ్రప్రదేశ్ రాష్ట్ర క్రియాశీల రైస్ కార్డ్ కలిగి ఉండాలి.',
        'పథకం ప్రయోజనం నేరుగా తల్లి ఆధార్ అనుసంధాన బ్యాంక్ ఖాతాలో మాత్రమే జమ చేయబడుతుంది.'
      ]
    },
    calculatorRules: {
      minAge: 5,
      maxAge: 18,
      gendersAllowed: ['female', 'male', 'other'], // Children of these ages, but benefits go to mothers.
      occupationsAllowed: ['student', 'any'],
      requiresRiceCard: true
    },
    applySteps: {
      en: [
        'Ensure your child’s educational records and Aadhaar details are updated in the school HM portal.',
        'Submit physical copies of Mother’s Aadhaar, Child’s Aadhaar, Bank Details, and Rice Card to the School Principal / Head Master.',
        'The school administration will verify and upload details to the official Jnanabhumi/Thalliki Vandanam portal.',
        'The local Ward/Gram Sachivalayam volunteers will run verification.',
        'Once approved, the funds are deposited directly during the state-wide scheme launch.'
      ],
      te: [
        'పాఠశాల హెచ్.ఎం పోర్టల్ లో మీ బిడ్డ విద్యా వివరాలు మరియు ఆధార్ వివరాలు అప్డేట్ చేయబడ్డాయని నిర్ధారించుకోండి.',
        'తల్లి ఆధార్, బిడ్డ ఆధార్, బ్యాంక్ పాస్ బుక్ కాపీ మరియు రైస్ కార్డ్ నకళ్లను పాఠశాల ప్రధానోపాధ్యాయునికి సమర్పించండి.',
        'పాఠశాల యాజమాన్యం వివరాలను అధికారిక జ్ఞానభూమి/తల్లికి వందనం పోర్టల్ లో అప్లోడ్ చేస్తుంది.',
        'స్థానిక గ్రామ/వార్డు సచివాలయం వాలంటీర్లు ధృవీకరణను పూర్తి చేస్తారు.',
        'ఆమోదం పొందిన తర్వాత, పథకం విడుదల రోజున నేరుగా నిధులు ఖాతాలో జమ చేయబడతాయి.'
      ]
    },
    documentsRequired: {
      en: ['Mother’s Aadhaar Card', 'Student’s Aadhaar Card', 'Active Rice Card / White Ration Card', 'Mother’s Bank Account Passbook (Aadhaar linked)', 'School Identity Card / Study Certificate'],
      te: ['తల్లి ఆధార్ కార్డ్', 'విద్యార్థి ఆధార్ కార్డ్', 'క్రియాశీల రైస్ కార్డ్ / వైట్ రేషన్ కార్డ్', 'తల్లి బ్యాంక్ ఖాతా పాస్‌బుక్ (ఆధార్ అనుసంధానం)', 'పాఠశాల గుర్తింపు కార్డు / స్టడీ సర్టిఫికేట్']
    },
    officialPortal: 'https://jnanabhumi.ap.gov.in/'
  },
  {
    id: 'ntr-bharosa-pension',
    categories: ['citizens', 'women'],
    names: {
      en: 'NTR Bharosa Pension Kanuka',
      te: 'ఎన్టీఆర్ భరోసా పింఛన్ కానుక'
    },
    benefitsBrief: {
      en: '₹3,000 to ₹15,000 / Month',
      te: 'రూ. 3,000 నుండి ₹15,000 / నెలకు'
    },
    benefitsDetail: {
      en: '₹3,000/month for Old Age, Widows, Weavers, Toddy Tappers, and Single Women. Disabled individuals receive ₹6,000/month, and serious medical cases receive up to ₹15,000/month.',
      te: 'వృద్ధులు, వితంతువులు, చేనేత, కల్లుగీత కార్మికులు మరియు ఒంటరి మహిళలకు నెలకు రూ. 3,000. దివ్యాంగులకు రూ. 6,000 మరియు దీర్ఘకాలిక వ్యాధిగ్రస్తులకు రూ. 15,000 వరకు ప్రతి నెలా లభిస్తుంది.'
    },
    description: {
      en: 'A compassionate social security initiative designed to offer financial survival support to the vulnerable, elderly, widows, and disabled citizens of Andhra Pradesh.',
      te: 'ఆంధ్రప్రదేశ్‌లోని పేద, వృద్ధ, వితంతు మరియు దివ్యాంగ పౌరుల జీవన భద్రత కోసం ప్రతి నెల ప్రారంభంలోనే వారి ఇంటి వద్దకే అందించే సామాజిక భద్రతా పింఛన్ పథకం.'
    },
    eligibilityCriteria: {
      en: [
        'Applicant must belong to the economically backward sections.',
        'Age requirement: 60 years or above for Old Age Pension (OAP). No age limit for Widow or Disabled Pensions.',
        'Household income must be under ₹10,000/month in rural areas and ₹12,000/month in urban areas.',
        'Total dry land must be under 3 acres or wet land under 2.5 acres (or combined land under 5 acres).',
        'No family member should be a government employee or government pensioner.'
      ],
      te: [
        'దరఖాస్తుదారు దారిద్య్రరేఖకు దిగువన ఉండాలి.',
        'వయస్సు: వృద్ధాప్య పింఛన్ కోసం 60 సంవత్సరాలు లేదా అంతకంటే ఎక్కువ ఉండాలి. వితంతు లేదా దివ్యాంగుల పింఛన్‌లకు వయోపరిమితి లేదు.',
        'కుటుంబ నెలవారీ ఆదాయం గ్రామీణ ప్రాంతాల్లో రూ.10,000 మరియు పట్టణ ప్రాంతాల్లో రూ.12,000 లోపు ఉండాలి.',
        'కుటుంబానికి మాగాణి భూమి 2.5 ఎకరాలు లేదా మెట్ట భూమి 3 ఎకరాలు (లిమిట్ మొత్తం 5 ఎకరాలలోపు) కలిగి ఉండాలి.',
        'కుటుంబంలో ఎవరూ ప్రభుత్వ ఉద్యోగి లేదా ప్రభుత్వ పెన్షనర్ అయి ఉండకూడదు.'
      ]
    },
    calculatorRules: {
      minAge: 18, // widow/disabled can be younger, old age over 60
      maxAge: 120,
      gendersAllowed: ['male', 'female', 'other'],
      occupationsAllowed: ['any', 'unemployed', 'self_employed'],
      requiresRiceCard: true
    },
    applySteps: {
      en: [
        'Fill up the Pension Application form available at your local Gram/Ward Sachivalayam.',
        'Submit documents to the Digital Assistant or Ward Welfare Development Secretary.',
        'The Sachivalayam Volunteer will visit your home to physically verify age, income, and living status.',
        'The application goes to the MPDO (Rural) or Municipal Commissioner (Urban) for final eligibility checks.',
        'Once approved, a Pension ID is issued, and pension is delivered at your doorstep on the 1st of every month.'
      ],
      te: [
        'మీ స్థానిక గ్రామ/వార్డు సచివాలయంలో అందుబాటులో ఉన్న పింఛన్ దరఖాస్తు ఫారమ్‌ను నింపండి.',
        'డిజిటల్ అసిస్టెంట్ లేదా వార్డు వెల్ఫేర్ డెవలప్మెంట్ సెక్రటరీకి అవసరమైన పత్రాలను సమర్పించండి.',
        'సచివాలయ వాలంటీర్ మీ ఇంటిని సందర్శించి మీ వయస్సు, ఆదాయం మరియు అర్హతలను ధృవీకరిస్తారు.',
        'అర్హత ఆధారంగా ఎంపిడిఓ (గ్రామీణ) లేదా మునిసిపల్ కమిషనర్ (పట్టణ) తుది ఆమోదం తెలుపుతారు.',
        'ఆమోదం పొందిన తర్వాత పింఛన్ ఐడీ జారీ చేయబడుతుంది, ప్రతి నెల ఒకటో తేదీన మీ ఇంటి వద్దకే పింఛన్ అందుతుంది.'
      ]
    },
    documentsRequired: {
      en: ['Applicant’s Aadhaar Card', 'Ration Card / Rice Card', 'Age Proof Document (Birth Certificate/Voter Card/School TC)', 'Income and Caste Certificate', 'Bank Account Details', 'Disability Certificate (SADAREM) for disabled pension category'],
      te: ['దరఖాస్తుదారు ఆధార్ కార్డ్', 'రేషన్ కార్డ్ / రైస్ కార్డ్', 'వయస్సు నిరూపణ పత్రం (పుట్టిన సర్టిఫికేట్/ఓటర్ కార్డ్/స్కూల్ టిసి)', 'ఆదాయ మరియు కుల ధృవీకరణ పత్రాలు', 'బ్యాంక్ ఖాతా వివరాలు', 'దివ్యాంగుల పింఛన్ కోసం సదరం (SADAREM) ధృవీకరణ పత్రం']
    },
    officialPortal: 'https://sspensions.ap.gov.in/'
  },
  {
    id: 'annadata-sukhibhava',
    categories: ['farmers'],
    names: {
      en: 'Annadata Sukhibhava (Farmers Investment Support)',
      te: 'అన్నదాత సుఖీభవ (రైతు పెట్టుబడి సాయం)'
    },
    benefitsBrief: {
      en: '₹20,000 / Year',
      te: 'రూ. 20,000 / సంవత్సరానికి'
    },
    benefitsDetail: {
      en: 'Financial support of ₹20,000 per year provided to agricultural land-holding families, distributed in seasonal installments.',
      te: 'వ్యవసాయ భూమి కలిగిన రైతు కుటుంబాలకు సంవత్సరానికి రూ. 20,000 ఆర్థిక సాయం, సాగు కాలాల్లో విడతల వారీగా అందించబడుతుంది.'
    },
    description: {
      en: 'An investment support scheme intended to cover dynamic costs of seeds, fertilizers, labor, and initial land preparation, keeping farmers away from high-interest private debt.',
      te: 'రైతులు ప్రైవేట్ వడ్డీ వ్యాపారుల అప్పుల ఊబిలో కూరుకుపోకుండా విత్తనాలు, ఎరువులు మరియు పెట్టుబడి ఖర్చుల కోసం ఆంధ్రప్రదేశ్ ప్రభుత్వం అందించే అద్భుత ఆర్థిక మద్దతు పథకం.'
    },
    eligibilityCriteria: {
      en: [
        'The applicant must own registerable agricultural land in Andhra Pradesh.',
        'Tenant farmers (who possess valid tenant agreement/CCRC cards) are also eligible under specific quotas.',
        'Must be verified on the state’s Webland database.',
        'Cultivators of all food crops, commercial crops, and horticulture gardens are covered.'
      ],
      te: [
        'దరఖాస్తుదారు తప్పనిసరిగా ఆంధ్రప్రదేశ్‌లో వ్యవసాయ భూమిని కలిగి ఉండాలి.',
        'కౌలు రైతులు (CCRC కార్డులు కలిగి ఉన్నవారు) కూడా ఈ పథకానికి అర్హులు.',
        'రాష్ట్ర భూ రికార్డుల (వెబ్‌ల్యాండ్) డేటాబేస్ లో పేరు నమోదై ఉండాలి.',
        'ఆహార పంటలు, వాణిజ్య పంటలు మరియు తోటల సాగుదారులు అందరూ అర్హులే.'
      ]
    },
    calculatorRules: {
      gendersAllowed: ['male', 'female', 'other'],
      occupationsAllowed: ['farmer'],
      requiresLandOwnership: true
    },
    applySteps: {
      en: [
        'Ensure land is entered with e-Crop booking and Aadhaar mapping is linked on the Rythu Seva portal.',
        'Submit Pattadhar Passbook, Aadhaar, Bank Details, and Phone number at Rythu Bharosa Kendram (RBK).',
        'The Agriculture Extension Officer (AEO) verifies physical land ownership and electronic booking status.',
        'The list is displayed at the village Sachivalayam for social transparency auditting.',
        'Once cleared, installments are deposited via DBT (Direct Benefit Transfer) into the farmer’s bank account.'
      ],
      te: [
        'రైతు సంఘం/రైతు సేవ పోర్టల్‌లో భూమి ఈ-పంట బుకింగ్ మరియు ఆధార్ అనుసంధానం పూర్తయిందని నిర్ధారించుకోండి.',
        'పట్టాదారు పాస్‌బుక్, ఆధార్, బ్యాంక్ ఖాతా వివరాలను గ్రామ రైతు భరోసా కేంద్రం (RBK) వద్ద సమర్పించండి.',
        'వ్యవసాయ విస్తరణ అధికారి (AEO) మీ భూమి వివరాలు మరియు ఈ-పంట బుకింగ్‌ను ధృవీకరిస్తారు.',
        'అర్హుల జాబితాను పారదర్శకత కోసం గ్రామ సచివాలయంలో ప్రదర్శిస్తారు.',
        'నిర్ణీత విడతల ప్రకారం సాయం నేరుగా రైతుల బ్యాంక్ ఖాతాల్లో జమ అవుతుంది.'
      ]
    },
    documentsRequired: {
      en: ['Pattadhar Passbook (Land Ownership documents)', 'Aadhaar Card of land owner', 'e-Crop Booking receipt', 'Cultivator Identity Card (CCRC) for tenant farmers', 'Active Bank Account Book with e-KYC status completed'],
      te: ['పట్టాదారు పాస్‌బుక్ (భూమి పత్రాలు)', 'రైతు ఆధార్ కార్డు', 'ఈ-పంట బుకింగ్ రసీదు', 'కౌలు రైతులకు అయితే ఉమ్మడి సాగు గుర్తింపు కార్డు (CCRC)', 'ఈ-కేవైసీ పూర్తయిన బ్యాంక్ ఖాతా పాస్‌బుక్']
    },
    officialPortal: 'https://rythubharosa.ap.gov.in/'
  },
  {
    id: 'stree-shakti-bus',
    categories: ['women'],
    names: {
      en: 'Stree Shakti (Free APSRTC Bus Scheme)',
      te: 'స్త్రీ శక్తి (ఉచిత ఆర్టీసీ బస్సు ప్రయాణ పథకం)'
    },
    benefitsBrief: {
      en: 'Free Travel / Save ~₹2,500/Mo',
      te: 'ఉచిత బస్సు ప్రయాణం / పొదుపు ~రూ. 2,500/నెల'
    },
    benefitsDetail: {
      en: '100% free transportation to all women of Andhra Pradesh in Palle Velugu, Express buses run by APSRTC within the state lines, zero cost tickets.',
      te: 'ఆంధ్రప్రదేశ్ రాష్ట్ర పరిధిలో నడిచే పల్లె వెలుగు మరియు ఎక్స్‌ప్రెస్ ఆర్టీసీ బస్సులలో మహిళలందరికీ ఉచిత ప్రయాణ సౌకర్యం, టికెట్ రుసుము పూర్తిగా సున్నా.'
    },
    description: {
      en: 'Empowering women with unlimited free commute access, enabling them to travel easily for livelihood, job searches, college, healthcare, and household tasks.',
      te: 'మహిళల ఆర్థిక స్వావలంబన, ఉపాధి, విద్యా అవకాశాలు మరియు రవాణా భారాన్ని తగ్గించడం కోసం ఆంధ్రప్రదేశ్ ప్రభుత్వం చేపట్టిన చారిత్రాత్మక పథకం.'
    },
    eligibilityCriteria: {
      en: [
        'The passenger must be a woman or girl of any age residing in Andhra Pradesh.',
        'Transgender individuals are also proudly covered under the scheme.',
        'Valid photo ID showing Andhra Pradesh home address is required to reside during journey.',
        'Applicable in Palle Velugu and Express services operated by APSRTC; not applicable in premium luxury buses (Garuda, AC Sleeper).'
      ],
      te: [
        'ప్రయాణీకురాలు ఆంధ్రప్రదేశ్ నివాసి అయి ఉండాలి (మహిళలు/బాలికలు అందరూ వయోపరిమితి లేకుండా అర్హులు).',
        'లింగమార్పిడి పొందిన వ్యక్తులు కూడా ఈ పథకానికి అర్హులు.',
        'ప్రయాణ సమయంలో ఆంధ్రప్రదేశ్ చిరునామా గల గుర్తింపు కార్డు (ఆధార్, ఓటర్ కార్డ్, డ్రైవింగ్ లైసెన్స్ మొదలైనవి) చూపించాల్సి ఉంటుంది.',
        'ఏపీఎస్ఆర్టీసీ నడిపే పల్లె వెలుగు మరియు ఎక్స్‌ప్రెస్ బస్సులలో ప్రయాణానికి వర్తిస్తుంది.'
      ]
    },
    calculatorRules: {
      gendersAllowed: ['female', 'other'],
      occupationsAllowed: ['any', 'student', 'unemployed', 'salaried', 'self_employed']
    },
    applySteps: {
      en: [
        'No prior registrations online are needed. The scheme is open directly in action.',
        'Board any eligible APSRTC Palle Velugu or Express bus.',
        'Show an official photo ID card with an Andhra Pradesh address (such as Aadhaar Card, Voter Identity card) to the bus conductor.',
        'The conductor will scan/verify your ID card and issue a "Zero-Cost Ticket" free of charge.',
        'Make your journey peacefully without paying any money.'
      ],
      te: [
        'ముందస్తు ఆన్‌లైన్ దరఖాస్తులు అవసరం లేదు. ఈ పథకం నేరుగా వర్తిస్తుంది.',
        'ఏదైనా అర్హత ఉన్న ఏపీఎస్ఆర్టీసీ పల్లె వెలుగు లేదా ఎక్స్‌ప్రెస్ బస్సు ఎక్కండి.',
        'కండక్టర్‌కు ఆంధ్రప్రదేశ్ చిరునామా కలిగిన ఆధార్ కార్డు లేదా ఓటరు గుర్తింపు కార్డును చూపించండి.',
        'కండక్టర్ కార్డును పరిశీలించి మీకు ఉచితంగా "సున్నా టికెట్ (Zero Ticket)" అందజేస్తారు.',
        'నయా పైసా చెల్లించకుండా మీ గమ్యస్థానానికి సురక్షితంగా ప్రయాణించవచ్చు.'
      ]
    },
    documentsRequired: {
      en: ['Aadhaar Card with AP address', 'OR Voter ID card / Resident Certificate', 'OR Any government photo ID showing home district within AP'],
      te: ['ఆంధ్రప్రదేశ్ చిరునామా గల ఆధార్ కార్డ్', 'లేదా ఓటర్ ఐడీ కార్డ్ / నివాస ధృవీకరణ పత్రం', 'లేదా ఆంధ్రప్రదేశ్ నివాసిగా నిరూపించే ప్రభుత్వ గుర్తింపు పత్రం']
    },
    officialPortal: 'https://www.apsrtc.ap.gov.in/'
  },
  {
    id: 'deepam-2',
    categories: ['women', 'citizens'],
    names: {
      en: 'Deepam 2.0 (Free LPG Cylinders)',
      te: 'దీపం 2.0 (ఉచిత గ్యాస్ సిలిండర్ల పథకం)'
    },
    benefitsBrief: {
      en: '3 Free Cylinders / Year (~₹3,300)',
      te: 'ఏడాదికి 3 ఉచిత సిలిండర్లు (~రూ. 3,300)'
    },
    benefitsDetail: {
      en: 'Reimbursement for 3 LPG cooking gas cylinders per year, fully funded by the Andhra Pradesh government with money credited post-delivery.',
      te: 'సంవత్సరానికి 3 ఎల్పిజి వంట గ్యాస్ సిలిండర్లు పూర్తిగా ఉచితం. బుక్ చేసుకుని డెలివరీ పొందిన 48 గంటల్లో ప్రభుత్వం పూర్తి మొత్తాన్ని ఖాతాలోకి జమ చేస్తుంది.'
    },
    description: {
      en: 'An environment-friendly health scheme clean fuel initiative transitioning vulnerable women away from biomass smoke, protecting health and family cash reserves.',
      te: 'ఆడపడుచుల ఆరోగ్యాన్ని రక్షించడానికి మరియు పర్యావరణ పరిరక్షణ కోసం సంవత్సరానికి 3 గ్యాస్ సిలిండర్లను ఆంధ్రప్రదేశ్ ప్రభుత్వం ఉచితంగా అందిస్తోంది.'
    },
    eligibilityCriteria: {
      en: [
        'Applicant must be a permanent resident of Andhra Pradesh.',
        'Must possess a valid residential LPG Connection in any Oil agency (HPG, Indane, Bharat Gas).',
        'Must have an active AP Rice Card (White Ration Card).',
        'The mobile number must be linked with both Aadhaar and the gas agency.'
      ],
      te: [
        'దరఖాస్తుదారులు తప్పనిసరిగా ఆంధ్రప్రదేశ్‌లో శాశ్వత నివాసి అయి ఉండాలి.',
        'అర్హురాలైన మహిళ పేరిట గ్యాస్ కనెక్షన్ (HP, Indane, Bharat) కలిగి ఉండాలి.',
        'కుటుంబం తప్పనిసరిగా క్రియాశీల రైస్ కార్డ్ (తెల్ల రేషన్ కార్డు) కలిగి ఉండాలి.',
        'మొబైల్ నంబర్ తప్పనిసరిగా ఆధార్ మరియు గ్యాస్ ఏజెన్సీతో అనుసంధానం అయి ఉండాలి.'
      ]
    },
    calculatorRules: {
      gendersAllowed: ['female'],
      occupationsAllowed: ['any', 'unemployed', 'self_employed'],
      requiresRiceCard: true
    },
    applySteps: {
      en: [
        'Ensure your active LPG connection is verified and mapped with your Rice card at the village Sachivalayam.',
        'Book the cylinder through your usual distributor channels (Interactive Voice Response, SMS, WhatsApp, or local dealer).',
        'Pay the market cylinder price to the delivery personnel upon home delivery. Receipts are printed.',
        'Upon successful delivery, the full subsidy amount is direct-credited to your bank account within 2 to 3 days by the AP government.',
        'Receive WhatsApp/SMS confirmation of subsidy credit.'
      ],
      te: [
        'మీ గ్యాస్ కనెక్షన్ వివరాలు రేషన్ కార్డుతో సచివాలయంలో మ్యాపింగ్ చేయబడ్డాయని నిర్ధారించుకోండి.',
        'సాధారణ గ్యాస్ బుకింగ్ విధానాల ద్వారా (ఐవిఆర్ఎస్, వాట్సాప్ లేదా డీలర్ వద్ద) సిలిండర్ బుక్ చేసుకోండి.',
        'గ్యాస్ డెలివరీ సమయంలో మార్కెట్ ధరను చెల్లించి సరఫరా పొందండి.',
        'గ్యాస్ డెలివరీ విజయవంతంగా పూర్తయిన 48 గంటలలోపు ప్రభుత్వం పూర్తి రాయితీ మొత్తాన్ని నేరుగా మీ బ్యాంక్ ఖాతాలో జమ చేస్తుంది.',
        'సబ్సిడీ క్రెడిట్ అయినట్లు మీ ఫోన్‌కు ఎస్.ఎమ్.ఎస్ మెసేజ్ అందుతుంది.'
      ]
    },
    documentsRequired: {
      en: ['LPG Connection Consumer Number Card', 'Active White Rice Card / Ration Card', 'Valid Aadhaar Card of LPG register owner', 'Aadhaar linked Bank Account details'],
      te: ['ఎల్పిజి గ్యాస్ కనెక్షన్ కన్స్యూమర్ బుక్', 'క్రియాశీల రైస్ కార్డ్ (రేషన్ కార్డ్)', 'గ్యాస్ కనెక్షన్ గల వినియోగదారుని ఆధార్ కార్డు', 'ఆధార్ అనుసంధానించబడిన బ్యాంక్ ఖాతా పాస్‌బుక్']
    },
    officialPortal: 'https://www.civilsupplies.ap.gov.in/'
  },
  {
    id: 'nirudyoga-ruthi',
    categories: ['youth'],
    names: {
      en: 'Nirudyoga Ruthi & Skill Initiatives',
      te: 'నిరుద్యోగ భృతి & ఉపాధి నైపుణ్య పథకం'
    },
    benefitsBrief: {
      en: '₹3,000 / Month + Career Assistance',
      te: 'రూ. 3,000 / నెలకు + నైపుణ్య శిక్షణ'
    },
    benefitsDetail: {
      en: '₹3,000 monthly allowance for unemployed educated youth along with free specialized software, tech, and vocational skill certifications to support career options.',
      te: 'చదువుకున్న నిరుద్యోగ యువతకు నెలకు రూ. 3,000 చొప్పున ఆర్థిక సహాయంతో పాటు ఉపాధి కల్పన కోసం సాఫ్ట్‌వేర్, టెక్నికల్ మరియు ఒకేషనల్ రంగాల లో ఉచిత నైపుణ్య శిక్షణ.'
    },
    description: {
      en: 'A youth empowering benefit supporting educated job seekers from poor backgrounds financially, helping them pay for coaching, exam forms, and accommodation.',
      te: 'ఆర్థికంగా వెనుకబడిన చదువుకున్న యువత పోటీ పరీక్షల శిక్షణ ఫీజులు, దరఖాస్తు ఖర్చులు భరించడానికి ప్రభుత్వం ప్రతి నెలా అందించే నిరుద్యోగ భృతి మరియు స్కిల్ డెవలప్‌మెంట్ శిక్షణా కార్యక్రమం.'
    },
    eligibilityCriteria: {
      en: [
        'Candidate must be a permanent resident of Andhra Pradesh.',
        'Age must be between 18 to 35 years.',
        'Educational status: Must hold a recognized Diploma, Degree, or Post Graduation.',
        'Must be currently registered on the AP Skill Development portal as an active job seeker.',
        'Household income must be under the poverty line (BPL Ration card holder).'
      ],
      te: [
        'అభ్యర్థి తప్పనిసరిగా ఆంధ్రప్రదేశ్ శాశ్వత నివాసి అయి ఉండాలి.',
        'వయస్సు 18 నుండి 35 సంవత్సరాల మధ్య ఉండాలి.',
        'కనీస విద్యార్హత: గుర్తింపు పొందిన సంస్థ నుండి డిప్లొమా, డిగ్రీ లేదా పీజీ పూర్తి చేసి ఉండాలి.',
        'ఆంధ్రప్రదేశ్ నైపుణ్యాభివృద్ధి (APSSDC) పోర్టల్‌లో ఉపాధి అన్వేషకులుగా నమోదై ఉండాలి.',
        'కుటుంబం దారిద్య్రరేఖకు దిగువన (వైట్ రేషన్ కార్డు) కలిగి ఉండాలి.'
      ]
    },
    calculatorRules: {
      minAge: 18,
      maxAge: 35,
      gendersAllowed: ['female', 'male', 'other'],
      occupationsAllowed: ['unemployed'],
      requiresRiceCard: true
    },
    applySteps: {
      en: [
        'Register of the official AP State Skill Development Corporation (APSSDC) portal.',
        'Submit the Unemployed Allowance Form specifying graduation dates and roll numbers.',
        'Provide verification certificates for academic qualifications, residence, and white ration card.',
        'Select skill clusters you want to gain training in (e.g., Python, digital marketing, electrical, welding).',
        'Upon virtual and physical Sachivalayam vetting, unemployment status is confirmed and allowances start monthly.'
      ],
      te: [
        'అధికారిక ఏపీ నైపుణ్యాభివృద్ధి సంస్థ (APSSDC) పోర్టల్‌లో సభ్యత్వాన్ని నమోదు చేసుకోండి.',
        'మీ డిగ్రీ/డిప్లొమా పూర్తయిన రోల్ నంబర్స్ మరియు తేదీలతో కూడిన నిరుద్యోగ ప్రయోజన ఫారమ్‌ను సమర్పించండి.',
        'విద్యార్హత ధృవీకరణ పత్రాలు, నివాస ధ్రువీకరణ మరియు రేషన్ కార్డులను అప్‌లోడ్ చేయండి.',
        'మీకు ఆసక్తి ఉన్న కోర్సును ఎంచుకోండి (ఉదా: పైథాన్, డిజిటల్ మార్కెటింగ్, ఎలక్ట్రికల్ నైపుణ్యాలు మొదలైనవి).',
        'గ్రామ/వార్డు సచివాలయం పరిశీలన పూర్తి చేసి దరఖాస్తును ధ్రువీకరించిన తరువాత ప్రతి నెలా ఖాతాలో భృతి జమ అవుతుంది.'
      ]
    },
    documentsRequired: {
      en: ['Aadhaar Card of youth candidate', 'Active Rice Card / Ration Card', 'Educational Certificate transcripts (Degree/Diploma/PG with TC)', 'APSSDC Registration Slip', 'Active Mobile Number and bank account details for e-transfer'],
      te: ['యువ అభ్యర్థి ఆధార్ కార్డు', 'క్రియాశీల రైస్ కార్డ్ (రేషన్ కార్డ్)', 'విద్యార్హత మార్కుల పత్రాలు (డిగ్రీ/డిప్లొమా/పీజీ మార్క్స్ మెమో)', 'APSSDC రిజిస్ట్రేషన్ రసీదు', 'మొబైల్ నంబర్ మరియు ఆధార్ అనుసంధాన బ్యాంక్ ఖాతా వివరాలు']
    },
    officialPortal: 'https://unemployment.ap.gov.in/'
  }
];
