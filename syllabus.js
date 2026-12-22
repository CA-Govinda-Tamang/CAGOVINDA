/* =====================================================================
   SYLLABUS APPLICABILITY – which Act is in which course, and which sections
   ---------------------------------------------------------------------
   Used by: the CAP III / Advisory switch, the Application / old CAP II switch,
   the "Syllabus" tab (applicability table) and the "Translations" tab.

   One line per Act:
     id       short code (do not change once published)
     name     English name as shown on the site
     np       Nepali name (shown on the Translations tab – helps search)
     year     year of the Act in BS (used for sorting by year)
     alias    short names and other words people may type in a search box
     page     address of the Act page (acts/<page>); leave out when the Act has no material yet.
              Do not change once published. After adding one, run: node build.js
     match    words that identify this Act in card names / file labels
     cap3     current CAP III syllabus (Paper 4 Corporate Laws)        – true or text
     adv      Advisory Level (Paper 4 Advanced Law, exams from June 2028) – text or null
     cap2old  old CAP II syllabus (Paper 3 Corporate and Other Laws)  – text or null
     app      Application Level (Paper 3 Applied Law, exams from Dec 2026) – text or null
     beyond   shown in "Nepal Laws – Beyond CA course"                 – true or false
     matrix   false = do not show as its own row in the Syllabus table
   null / false = not in that course.

   Sources: ICAN Tutor Guides – Advisory Level Advanced Law (June 2028) and
   Application Level Applied Law (Dec 2026); ICAN study materials for CAP III
   Corporate Laws and CAP II Corporate and Other Laws (old syllabus).
   ===================================================================== */

window.SYLLABUS_INFO = {
  checked: "2026-12-19",
  modality: "https://en.ican.org.np/_browsable/file/general/Modality_of_New_CA_Syllabus_V_2_-_Website.pdf",
  // Exam sessions in the ICAN transition table: "old", "both", "new". first/last mark the first new / last old sitting.
  sessions: ["Jun 2025","Dec 2025","Jun 2026","Dec 2026","Jun 2027","Dec 2027","Jun 2028","Dec 2028","Jun 2029","Dec 2029","Jun 2030","Dec 2030"],
  levels: [
    { name: "CAP I → Foundation",  attempts: 3, regFrom: "2025-05-15", firstNew: "Dec 2025", lastOld: "Dec 2026",
      grid: ["old","both","both","both","new","new","new","new","new","new","new","new"] },
    { name: "CAP II → Application", attempts: 3, regFrom: "2025-11-01", firstNew: "Dec 2026", lastOld: "Dec 2027",
      grid: ["old","old","old","both","both","both","new","new","new","new","new","new"] },
    { name: "CAP III → Advisory",  attempts: 5, regFrom: "2026-03-01", firstNew: "Jun 2028", lastOld: "Jun 2030",
      grid: ["old","old","old","old","old","old","both","both","both","both","both","new"] }
  ]
};

window.SYLLABUS = [
  { id:"nca", name:"Nepal Chartered Accountants Act, 2053", alias:"NCA Act, CA Act, CA Regulations 2061, ICAN Act, chartered accountant", page:"nepal-chartered-accountants-act-2053", np:"नेपाल चार्टर्ड एकाउन्टेन्ट्स ऐन, २०५३", year:2053,
    match:"Chartered Accountants Act|CA Act",
    cap3:true, adv:"LO1 – disciplinary committee, complaints, misconduct and punishment (s.14, 34, 35, 41) and the Regulation",
    cap2old:"Ch. 12 – with Rules, 2061", app:"LO1 – s.2, 7–15F, 26–41, 43–49 and the Regulation", beyond:false },
  { id:"nca-reg", name:"Nepal Chartered Accountants Regulations, 2061", np:"नेपाल चार्टर्ड एकाउन्टेन्ट्स नियमावली, २०६१", year:2061,
    match:"Regulations?, 2061", cap3:true, adv:"With LO1", cap2old:"With Ch. 12", app:"With LO1", beyond:false, matrix:false },
  { id:"companies", name:"Companies Act, 2063", alias:"Company Act, company law", page:"companies-act-2063", np:"कम्पनी ऐन, २०६३", year:2063, match:"^Companies Act",
    cap3:true, adv:"LO2 – s.120–125, 138–141, 154–163, 172–173, 175–177, 179, 181–187 and prescribed judicial decisions",
    cap2old:"Ch. 1", app:"LO2 – lifting the corporate veil; s.7–119, 126–137, 142–153, 164–167", beyond:false },
  { id:"securities", name:"Securities Act, 2063", alias:"SEBON, share, stock exchange, IPO", page:"securities-act-2063", np:"धितोपत्र सम्बन्धी ऐन, २०६३", year:2063, match:"^Securities Act",
    cap3:true, adv:"LO3 – s.71–109 (collective investment schemes, securities business, regulation, insider trading, takeover) and the Rules",
    cap2old:"Ch. 2", app:"LO3 – s.1–70 and the Rules", beyond:false },
  { id:"bafia", name:"Banks and Financial Institutions Act, 2073", alias:"BAFIA, BFI, bank act", page:"banks-and-financial-institutions-act-2073", np:"बैंक तथा वित्तीय संस्था सम्बन्धी ऐन, २०७३", year:2073,
    match:"Banks and Financial Institutions|BAFIA",
    cap3:true, adv:"LO4 – s.69–134 (merger, liquidation, offences, miscellaneous) and NRB Directives on loans and deposits",
    cap2old:"Ch. 3", app:"LO4 – s.1–68", beyond:false },
  { id:"nrb", name:"Nepal Rastra Bank Act, 2058", alias:"NRB, NRB Act, central bank", page:"nepal-rastra-bank-act-2058", np:"नेपाल राष्ट्र बैंक ऐन, २०५८", year:2058, match:"Rastra Bank|NRB Act",
    cap3:true, adv:"LO5 – s.69–112, including resolution (s.88A–88O)", cap2old:"Ch. 4", app:"LO5 – s.1–68", beyond:false },
  { id:"iea", name:"Industrial Enterprises Act, 2076", alias:"IEA, industry act, industrial business", page:"industrial-enterprises-act-2076", np:"औद्योगिक व्यवसाय ऐन, २०७६", year:2076, match:"Industrial Enterprises",
    cap3:true, adv:"LO6 – s.24–36, 39–46, 47–69", cap2old:"Ch. 5", app:"LO6 – s.3–23, 37–56", beyond:false },
  { id:"fitta", name:"Foreign Investment and Technology Transfer Act, 2075", alias:"FITTA, FDI, foreign investor", page:"foreign-investment-and-technology-transfer-act-2075", np:"विदेशी लगानी तथा प्रविधि हस्तान्तरण ऐन, २०७५", year:2075,
    match:"Foreign Investment|FITTA", cap3:true, adv:"LO7 – whole Act (s.1–53)", cap2old:null, app:"LO6e – s.1–3 only", beyond:false },
  { id:"labour", name:"Labour Act, 2074", alias:"labor act, employee, worker", page:"labour-act-2074", np:"श्रम ऐन, २०७४", year:2074, match:"Labou?r Act",
    cap3:true, adv:"LO8 – s.113–183, the Rules, and dispute settlement / arbitration", cap2old:"Ch. 9",
    app:"LO7 – s.15, 22–27, 38–67, 84–101, 111–112", beyond:false },
  { id:"ssa", name:"Contribution-based Social Security Act, 2074", alias:"SSF, SSA, social security fund", page:"contribution-based-social-security-act-2074", np:"योगदानमा आधारित सामाजिक सुरक्षा ऐन, २०७४", year:2074,
    match:"Social Security", cap3:null, adv:null, cap2old:null, app:"LO7h – s.3–10", beyond:false },
  { id:"epf", name:"Employee Provident Fund Act, 2019", alias:"EPF, KSK, employees provident fund", page:"employee-provident-fund-act-2019", np:"कर्मचारी सञ्चय कोष ऐन, २०१९", year:2019, match:"Provident Fund",
    cap3:null, adv:null, cap2old:null, app:"LO7i – s.3, 12–15", beyond:false },
  { id:"cit", name:"Citizens Investment Trust Act, 2047", alias:"CIT, citizen investment trust, nagarik lagani kosh", page:"citizens-investment-trust-act-2047", np:"नागरिक लगानी कोष ऐन, २०४७", year:2047, match:"Citizens? Investment",
    cap3:null, adv:null, cap2old:null, app:"LO7j – s.15–19", beyond:false },
  { id:"bonus", name:"Bonus Act, 2030", alias:"bonus", page:"bonus-act-2030", np:"बोनस ऐन, २०३०", year:2030, match:"Bonus Act",
    cap3:null, adv:null, cap2old:"Ch. 6", app:"LO7k – whole Act", beyond:false },
  { id:"insurance", name:"Insurance Act, 2079", alias:"beema, NIA, insurer", page:"insurance-act-2079", np:"बीमा ऐन, २०७९", year:2079, match:"Insurance Act",
    cap3:true, adv:"LO9 – s.98–172", cap2old:"Ch. 7", app:"LO8 – s.1–97 and s.137", beyond:false },
  { id:"coop", name:"Cooperatives Act, 2074", alias:"co-operative, coop, sahakari, cooperative act", page:"cooperatives-act-2074", np:"सहकारी ऐन, २०७४", year:2074, match:"Co-?operatives? Act",
    cap3:true, adv:"LO10 – s.1–26, 30–78, 103", cap2old:null, app:null, beyond:false },
  { id:"insolvency", name:"Insolvency Act, 2063", alias:"liquidation, winding up, damasahi", page:"insolvency-act-2063", np:"दामासाही सम्बन्धी ऐन, २०६३", year:2063, match:"Insolvency",
    cap3:true, adv:"LO11 – s.1–77", cap2old:null, app:null, beyond:false },
  { id:"mlpa", name:"Money Laundering Prevention Act, 2064", alias:"AML, ALPA, MLPA, CFT, assets laundering, anti money laundering", page:"money-laundering-prevention-act-2064", np:"सम्पत्ति शुद्धीकरण (मनी लाउन्डरिङ्ग) निवारण ऐन, २०६४", year:2064,
    match:"Money Laundering|AML", cap3:true, adv:"LO12 – s.1–46", cap2old:null, app:null, beyond:false },
  { id:"ppa", name:"Public Procurement Act, 2063", alias:"PPA, PPMO, tender, bidding, kharid", page:"public-procurement-act-2063", np:"सार्वजनिक खरिद ऐन, २०६३", year:2063, match:"Public Procurement",
    cap3:true, adv:"LO13 – s.4–46, 52–63, 66–76 and the Regulation", cap2old:null, app:"LO12 – s.1–3 and 67 only", beyond:false },
  { id:"audit", name:"Audit Act, 2075", alias:"auditor general, OAG, mahalekha", page:"audit-act-2075", np:"लेखापरीक्षण ऐन, २०७५", year:2075, match:"\\bAudit Act",
    cap3:true, adv:"LO14 – s.1–9, 12–30", cap2old:null, app:"LO1g – s.3, 10, 11 (with Article 240 of the Constitution)", beyond:false },
  { id:"bopa", name:"Banking Offence and Punishment Act, 2064", alias:"BOPA, BOAP, cheque bounce, banking offense, banking kasur", page:"banking-offence-and-punishment-act-2064", np:"बैंकिङ्ग कसुर तथा सजाय ऐन, २०६४", year:2064, match:"Banking Offen[cs]e",
    cap3:true, adv:"LO15 – s.1–29", cap2old:null, app:null, beyond:false },
  { id:"fera", name:"Foreign Exchange (Regulation) Act, 2019", alias:"FERA, FEMA, forex", page:"foreign-exchange-regulation-act-2019", np:"विदेशी विनिमय (नियमित गर्ने) ऐन, २०१९", year:2019, match:"Foreign Exchange",
    cap3:true, adv:"LO16 – s.1–24", cap2old:null, app:null, beyond:false },
  { id:"ifta", name:"International Financial Transactions Act, 2054", alias:"IFTA, IFT", page:"international-financial-transactions-act-2054", np:"अन्तर्राष्ट्रिय वित्तीय कारोबार ऐन, २०५४", year:2054,
    match:"International Financial", cap3:true, adv:null, cap2old:null, app:null, beyond:false },
  { id:"fis", name:"Financial Intermediary Societies Act, 2055", alias:"FIS, microfinance, microcredit, FINGO", page:"financial-intermediary-societies-act-2055", np:"वित्तीय मध्यस्थताको काम गर्ने संस्था सम्बन्धी ऐन, २०५५", year:2055,
    match:"Financial Intermediary", cap3:true, adv:null, cap2old:null, app:null, beyond:false },
  { id:"arbitration", name:"Arbitration Act, 2055", alias:"arbitrator, madhyasthata", page:"arbitration-act-2055", np:"मध्यस्थता ऐन, २०५५", year:2055, match:"Arbitration Act",
    cap3:true, adv:"Partly – only arbitration and dispute settlement, inside Labour LO8f", cap2old:null, app:null, beyond:false },
  { id:"ppp", name:"Public Private Partnership and Investment Act, 2075", alias:"PPP, PPPIA, investment board, IBN", page:"public-private-partnership-and-investment-act-2075", np:"सार्वजनिक-निजी साझेदारी तथा लगानी ऐन, २०७५", year:2075,
    match:"Public[- ]Private Partnership", cap3:null, adv:"LO17 – s.1–35 (new)", cap2old:null, app:null, beyond:true },
  { id:"eta", name:"Electronic Transactions Act, 2063", alias:"ETA, cyber law, cyber crime, digital signature, electronic transaction", page:"electronic-transactions-act-2063", np:"विद्युतीय कारोबार ऐन, २०६३", year:2063, match:"Electronic Transactions",
    cap3:null, adv:"LO18 – s.1–9, 13–41 (new)", cap2old:null, app:null, beyond:true },
  { id:"pns", name:"Payment and Settlement Act, 2075", alias:"PSP, PSO, payment system, PSA", page:"payment-and-settlement-act-2075", np:"भुक्तानी तथा फछ्र्यौट ऐन, २०७५", year:2075, match:"Payment and Settlement",
    cap3:null, adv:"LO18c – s.5–16, 21–34 (new)", cap2old:null, app:null, beyond:true },
  { id:"sta", name:"Secured Transactions Act, 2063", alias:"STA, secured transaction, STRO", page:"secured-transactions-act-2063", np:"सुरक्षित कारोबार ऐन, २०६३", year:2063, match:"Secured Transactions",
    cap3:null, adv:"LO19 – s.1–54 (new)", cap2old:null, app:null, beyond:true },
  { id:"civil", name:"National Civil (Code), 2074 – Part V (Contract)", alias:"contract act, contract law, muluki, code, civil code", page:"national-civil-code-2074-contract", np:"मुलुकी देवानी संहिता, २०७४ (भाग ५)", year:2074, match:"Civil Code",
    cap3:null, adv:null,
    cap2old:"Ch. 10 – wider than Application: also essentials of a contract, indemnity, guarantee, bailment, pledge, sale of goods, agency and carriage of goods",
    app:"LO9 – s.521–544, 648–671, 685–691", beyond:false },
  { id:"assoc", name:"Associations Registration Act, 2034", alias:"NGO, society, association registration, sanstha darta", page:"associations-registration-act-2034", np:"संस्था दर्ता ऐन, २०३४", year:2034, match:"Associations Registration",
    cap3:null, adv:null, cap2old:null, app:"LO10 – s.1–5, 14", beyond:false },
  { id:"swa", name:"Social Welfare Act, 2049", alias:"SWC, NGO, INGO, social welfare council", page:"social-welfare-act-2049", np:"समाज कल्याण ऐन, २०४९", year:2049, match:"Social Welfare",
    cap3:null, adv:null, cap2old:"Ch. 11", app:"LO11 – s.1–23", beyond:false },
  { id:"ni", name:"Negotiable Instruments Act, 2034", alias:"NI Act, cheque, bill of exchange, promissory note", page:"negotiable-instruments-act-2034", np:"विनिमेय अधिकारपत्र ऐन, २०३४", year:2034, match:"Negotiable Instruments",
    cap3:null, adv:null, cap2old:"Ch. 8", app:null, beyond:true },
  { id:"rti", name:"Right to Information Act, 2064", alias:"RTI, information commission, suchana", page:"right-to-information-act-2064", np:"सूचनाको हक सम्बन्धी ऐन, २०६४", year:2064, match:"Right to Information",
    cap3:null, adv:null, cap2old:null, app:null, beyond:true },
  { id:"wto", name:"World Trade Organization and Nepalese laws (topic)", np:"", year:null, match:"World Trade Organization",
    cap3:null, adv:null, cap2old:"Ch. 13 – not covered on this site", app:null, beyond:false }
];
