export const STUDY_COURSES = ['All', 'B.Sc. Nursing', 'GNM', 'ANM', 'Post Basic']

export const COURSE_FULL_NAMES = {
  'B.Sc. Nursing': 'B.Sc. Nursing',
  GNM: 'GNM (General Nursing & Midwifery)',
  ANM: 'ANM (Auxiliary Nurse Midwifery)',
  'Post Basic': 'Post Basic B.Sc. Nursing',
}

export const STUDY_TERMS = [
  'All',
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
]

export const STUDY_SUBJECTS = [
  'All',
  'Anatomy & Physiology',
  'Fundamentals of Nursing',
  'Medical-Surgical Nursing (MSN)',
  'OBG',
  'Child Health Nursing',
  'Community Health Nursing',
  'Mental Health Nursing',
  'Pharmacology',
  'Nursing Research',
]

export const STUDY_ITEMS = [
  // ================= NOTES =================
  {
    id: 'note-anat-cvs',
    type: 'note',
    title: 'Cardiovascular & Respiratory System: High-Yield Exam Notes',
    course: 'B.Sc. Nursing',
    term: 'Semester 1',
    subject: 'Anatomy & Physiology',
    pattern: 'ABVMU Pattern',
    sizeInfo: '18 Pages • 1.2 MB',
    summary:
      'Conduction system of the heart, cardiac cycle phases, lung volumes/capacities, and ABVMU 10-mark diagram checklists.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Conduction System of Heart (High-Yield Long Question)',
        points: [
          'SA Node (Sinoatrial Node): Natural pacemaker located in the upper right atrium near SVC opening; intrinsic rate 60–100 bpm.',
          'AV Node (Atrioventricular Node): Delays impulse (~0.1 sec) allowing complete ventricular filling before systole.',
          'Bundle of His -> Right & Left Bundle Branches -> Purkinje Fibers: Rapid ventricular depolarization (intrinsic rate 20–40 bpm).',
          'Exam Tip: Always draw a labelled schematic of the heart chambers showing SA node, AV node, and Purkinje fibers for full marks.',
        ],
      },
      {
        heading: '2. Respiratory Volumes & Capacities (Short Notes / MCQs)',
        points: [
          'Tidal Volume (TV): ~500 mL (air inspired or expired during quiet breathing).',
          'Inspiratory Reserve Volume (IRV): ~2500–3000 mL; Expiratory Reserve Volume (ERV): ~1000–1100 mL.',
          'Residual Volume (RV): ~1100–1200 mL (cannot be measured by simple spirometry).',
          'Vital Capacity (VC = TV + IRV + ERV): ~4500–4800 mL in healthy adults.',
        ],
      },
    ],
    examTips: [
      'Highlight normal physiological values in a summary box at the end of your answer.',
      'Practice neat pencil diagrams for Heart Valves and Bronchopulmonary Segments.',
    ],
  },
  {
    id: 'note-fon-vitals-asepsis',
    type: 'note',
    title: 'Vital Signs, Biomedical Waste & Infection Control Procedures',
    course: 'B.Sc. Nursing',
    term: 'Semester 2',
    subject: 'Fundamentals of Nursing',
    pattern: 'ABVMU Pattern',
    sizeInfo: '22 Pages • 1.5 MB',
    summary:
      'Stepwise nursing procedures for TPR/BP, 5 Moments of Hand Hygiene, BMW color-coded segregation, and nursing care plans.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Normal Vital Sign Ranges & Clinical Variations',
        points: [
          'Oral Temperature: 37°C (98.6°F); Axillary is ~0.5°C lower; Rectal is ~0.5°C higher (contraindicated in cardiac/rectal surgery).',
          'Pulse: 60–100 bpm; Tachycardia >100 bpm, Bradycardia <60 bpm. Assess rate, rhythm, and volume.',
          'Respiration: 12–20 breaths/min in adults; observe chest rise without alerting the patient.',
          'Blood Pressure: Normal ~120/80 mmHg; cuff bladder should cover ~80% of arm circumference.',
        ],
      },
      {
        heading: '2. Biomedical Waste (BMW) Segregation (Viva & Exam Favorite)',
        points: [
          'Yellow Bag: Human anatomical waste, soiled dressings, cotton swabs, expired medicines.',
          'Red Bag: Contaminated recyclable plastics (IV tubing, catheters, syringes without needles, gloves).',
          'White Translucent Puncture-Proof Container: Needles, scalpels, blades, sharp metals.',
          'Blue Cardboard Box: Broken/unbroken glassware, metallic body implants, medicine vials.',
        ],
      },
    ],
    examTips: [
      'Write nursing procedures under standard headings: Definition, Purposes, Articles, Steps, Aftercare, and Recording.',
    ],
  },
  {
    id: 'note-pharma-ans-antibiotics',
    type: 'note',
    title: 'Autonomic Pharmacology & Antimicrobials Nursing Implications',
    course: 'B.Sc. Nursing',
    term: 'Semester 3',
    subject: 'Pharmacology',
    pattern: 'KGMU / ABVMU',
    sizeInfo: '16 Pages • 1.1 MB',
    summary:
      'Cholinergic vs. adrenergic drugs, emergency tray drugs (Adrenaline, Atropine), and nurse responsibilities during IV antibiotics.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Emergency Crash-Cart Drugs Every Nurse Must Know',
        points: [
          'Adrenaline (Epinephrine): Used in cardiac arrest and anaphylactic shock; monitor ECG, BP, and urine output.',
          'Atropine Sulfate: Anticholinergic used in symptomatic bradycardia and organophosphate poisoning.',
          'Dopamine / Noradrenaline: Vasopressors for shock; always administer via infusion pump and monitor IV site for extravasation.',
        ],
      },
      {
        heading: '2. Safe Administration of Antimicrobials',
        points: [
          'Check allergy history and perform intradermal test dose (AST) where ordered (e.g., Beta-lactams).',
          'Aminoglycosides (Gentamicin, Amikacin): Monitor renal function (creatinine) and signs of ototoxicity.',
          'Vancomycin: Infuse slowly over 60+ minutes to prevent Red Man Syndrome.',
        ],
      },
    ],
    examTips: [
      'In ABVMU Pharmacology papers, always include Mechanism of Action, Indications, Side Effects, and Nursing Responsibilities.',
    ],
  },
  {
    id: 'note-msn-fluids-shock',
    type: 'note',
    title: 'Fluid-Electrolyte Imbalance, Shock & Perioperative Nursing',
    course: 'B.Sc. Nursing',
    term: 'Semester 4',
    subject: 'Medical-Surgical Nursing (MSN)',
    pattern: 'ABVMU Pattern',
    sizeInfo: '26 Pages • 1.8 MB',
    summary:
      'Hypovolemic/septic shock stages, IV fluid types (isotonic/hypotonic/hypertonic), and NANDA nursing diagnoses.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Classification of IV Fluids',
        points: [
          'Isotonic (0.9% NS, Ringer Lactate): Expands intravascular volume without shifting water into/out of cells; RL is preferred in burns/trauma.',
          'Hypotonic (0.45% NS): Hydrates cells; avoid in patients with increased intracranial pressure (ICP).',
          'Hypertonic (3% NS, D5NS): Draws fluid out of cells into intravascular space; infuse slowly and monitor for fluid overload.',
        ],
      },
      {
        heading: '2. Stages & Nursing Management of Shock',
        points: [
          'Compensatory Stage: Tachycardia, mild tachypnea, cool clammy skin, normal/slightly low BP.',
          'Progressive Stage: Hypotension (MAP <65 mmHg), oliguria (<30 mL/hr), metabolic acidosis.',
          'Priority Nursing Care: Airway & high-flow O2, two large-bore IV lines, isotonic crystalloid resuscitation, hourly urine output monitoring.',
        ],
      },
    ],
    examTips: [
      'Add at least 3 prioritized Nursing Diagnoses (Actual + Risk) with Goals and Interventions for 15-mark MSN questions.',
    ],
  },
  {
    id: 'note-chn-immunization-nhp',
    type: 'note',
    title: 'National Immunization Schedule, Cold Chain & Primary Health Care',
    course: 'ANM',
    term: '1st Year',
    subject: 'Community Health Nursing',
    pattern: 'UPSMF Pattern',
    sizeInfo: '15 Pages • 980 KB',
    summary:
      'Updated UIP vaccine doses, routes, sites, ILR/deep freezer temperatures (+2°C to +8°C), and ASHA/ANM sub-center duties.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Universal Immunization Programme (UIP) Key Schedule',
        points: [
          'At Birth: BCG (0.05 mL ID left upper arm), OPV-0 (2 drops oral), Hepatitis B birth dose (0.5 mL IM anterolateral thigh).',
          '6, 10, 14 Weeks: Pentavalent (DPT+HepB+Hib), OPV 1-2-3, Rotavirus, fIPV (6 & 14 wks), PCV (6 & 14 wks + booster).',
          '9–12 Months: MR-1 (0.5 mL SC right upper arm), Vitamin A 1st dose (1 lakh IU), JE-1 (in endemic UP districts).',
        ],
      },
      {
        heading: '2. Cold Chain Essentials',
        points: [
          'Ice Lined Refrigerator (ILR): Maintained strictly at +2°C to +8°C for storing vaccines at PHC/CHC.',
          'Open Vial Policy: Applies to DPT, TT/Td, Hep-B, Pentavalent, OPV (28 days if stored properly); NOT valid for BCG, Measles/MR, JE.',
        ],
      },
    ],
    examTips: [
      'Memorize route + site + dose for BCG, Pentavalent, MR, and Td—almost guaranteed in ANM/GNM/B.Sc. CHN exams.',
    ],
  },
  {
    id: 'note-peds-imnci-neonatal',
    type: 'note',
    title: 'Newborn Resuscitation, APGAR Score & IMNCI Guidelines',
    course: 'GNM',
    term: '2nd Year',
    subject: 'Child Health Nursing',
    pattern: 'INC / UPSMF',
    sizeInfo: '19 Pages • 1.3 MB',
    summary:
      'APGAR scoring at 1 & 5 minutes, neonatal jaundice (physiological vs. pathological), Kangaroo Mother Care, and dehydration plans.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. APGAR Scoring System (1 & 5 Minutes)',
        points: [
          '5 Parameters (0–2 each, max 10): Appearance (color), Pulse (heart rate), Grimace (reflex), Activity (muscle tone), Respiration.',
          '7–10: Normal newborn; 4–6: Moderate depression (needs tactile stimulation/O2); 0–3: Severe depression (immediate resuscitation).',
        ],
      },
      {
        heading: '2. Kangaroo Mother Care (KMC) & Thermal Protection',
        points: [
          'Indicated for Low Birth Weight (<2500 g) stable neonates: prolonged skin-to-skin contact on mother/caregiver chest.',
          'Benefits: Prevents hypothermia, promotes exclusive breastfeeding, reduces neonatal infection risk, improves weight gain.',
        ],
      },
    ],
    examTips: [
      'Draw the APGAR 0-1-2 table neatly whenever asked about Immediate Newborn Care.',
    ],
  },
  {
    id: 'note-obg-labour-pph',
    type: 'note',
    title: 'Normal Labour Stages, Partograph & Postpartum Hemorrhage (PPH)',
    course: 'B.Sc. Nursing',
    term: 'Semester 6',
    subject: 'OBG',
    pattern: 'ABVMU Pattern',
    sizeInfo: '24 Pages • 1.7 MB',
    summary:
      'Mechanism of normal labour, AMTSL protocol, Alert/Action lines on Partograph, and 4 Ts causes of PPH.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Four Stages of Labour & AMTSL',
        points: [
          'Stage 1: Onset of true labour pains to full cervical dilation (10 cm); latent phase and active phase.',
          'Stage 2: Full dilation to delivery of fetus; monitor fetal heart rate every 15 min (normal 110–160 bpm).',
          'Stage 3: Delivery of fetus to expulsion of placenta; Active Management (AMTSL) = Oxytocin 10 IU IM within 1 min + Controlled Cord Traction + Uterine massage.',
          'Stage 4: First 1–4 hours post-delivery (golden observation hour for vitals, bleeding, and uterine tone).',
        ],
      },
      {
        heading: '2. Postpartum Hemorrhage (PPH) — The 4 Ts',
        points: [
          'Definition: Blood loss >500 mL after vaginal delivery or >1000 mL after CS (or any loss causing hemodynamic instability).',
          '4 Ts: Tone (uterine atony — most common, ~70%), Trauma (cervical/vaginal tears), Tissue (retained placenta), Thrombin (coagulopathy).',
        ],
      },
    ],
    examTips: [
      'Always mention Alert Line and Action Line (4 hours apart) when writing on Partograph.',
    ],
  },
  {
    id: 'note-mhn-therapeutic-schizo',
    type: 'note',
    title: 'Therapeutic Communication, MSE & Schizophrenia Nursing Care',
    course: 'B.Sc. Nursing',
    term: 'Semester 5',
    subject: 'Mental Health Nursing',
    pattern: 'ABVMU Pattern',
    sizeInfo: '17 Pages • 1.1 MB',
    summary:
      'Mental Status Examination (MSE) format, Bleuler 4 As, positive vs. negative symptoms, and antipsychotic EPS management.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Mental Status Examination (MSE) Components',
        points: [
          'General Appearance & Behavior, Speech, Mood & Affect, Thought (form & content), Perception (hallucinations/illusions).',
          'Cognition: Consciousness, Orientation (Time, Place, Person), Attention/Concentration, Memory, Intelligence, Insight & Judgment.',
        ],
      },
      {
        heading: '2. Schizophrenia & Antipsychotic Side Effects',
        points: [
          'Positive Symptoms: Delusions, hallucinations, disorganized speech/behavior (respond well to antipsychotics).',
          'Extrapyramidal Symptoms (EPS): Acute dystonia, akathisia, pseudoparkinsonism, tardive dyskinesia — managed with anticholinergics like Trihexyphenidyl/Benztropine.',
        ],
      },
    ],
    examTips: [
      'Never argue with or validate a patient’s delusion—acknowledge the feeling and redirect to reality.',
    ],
  },
  {
    id: 'note-research-designs-sampling',
    type: 'note',
    title: 'Nursing Research Designs, Sampling Techniques & Ethics',
    course: 'Post Basic',
    term: '2nd Year',
    subject: 'Nursing Research',
    pattern: 'ABVMU / KGMU',
    sizeInfo: '20 Pages • 1.4 MB',
    summary:
      'Quantitative vs. qualitative designs, probability vs. non-probability sampling, pilot study, and informed consent principles.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Probability vs. Non-Probability Sampling',
        points: [
          'Probability (Equal chance): Simple Random, Stratified Random, Systematic, Cluster Sampling — reduces selection bias.',
          'Non-Probability: Convenience, Purposive, Quota, Snowball Sampling — useful when sampling frame is unavailable.',
        ],
      },
      {
        heading: '2. Experimental Research Pillars',
        points: [
          'True Experimental Design requires 3 elements: Manipulation (intervention), Control group, and Randomization.',
          'Quasi-Experimental Design lacks either randomization or a control group (e.g., non-equivalent control group design).',
        ],
      },
    ],
    examTips: [
      'Use a clean comparison table for True Experimental vs. Quasi-Experimental vs. Non-Experimental designs.',
    ],
  },
  {
    id: 'note-msn-renal-dialysis',
    type: 'note',
    title: 'Chronic Kidney Disease, Hemodialysis & Electrolyte Nursing Care',
    course: 'B.Sc. Nursing',
    term: 'Semester 7',
    subject: 'Medical-Surgical Nursing (MSN)',
    pattern: 'ABVMU Pattern',
    sizeInfo: '19 Pages • 1.3 MB',
    summary:
      'AKI vs. CKD stages, AV fistula care ("No BP/IV/Venipuncture"), hyperkalemia emergency care, and peritoneal dialysis complications.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. AV Fistula Nursing Precautions (High-Yield)',
        points: [
          'Assess thrill (palpation) and bruit (auscultation) every shift to confirm patency.',
          'NEVER measure BP, draw blood, or insert IV cannula in the AV fistula arm.',
          'Monitor for steal syndrome (cold, pale, numb fingers distal to fistula).',
        ],
      },
      {
        heading: '2. Emergency Hyperkalemia Management in Renal Failure',
        points: [
          'Calcium Gluconate 10% IV: Stabilizes cardiac membrane immediately (does not lower serum K+).',
          'Insulin + Dextrose IV / Salbutamol nebulization: Shifts K+ intracellularly.',
          'Kayexalate / Hemodialysis: Removes potassium from the body.',
        ],
      },
    ],
    examTips: [
      'Mention dietary restrictions clearly in CKD care plans: low potassium, low sodium, controlled protein & fluid.',
    ],
  },
  {
    id: 'note-chn-epidemiology-disaster',
    type: 'note',
    title: 'Epidemiological Triad, Screening & Disaster Triage Nursing',
    course: 'B.Sc. Nursing',
    term: 'Semester 8',
    subject: 'Community Health Nursing',
    pattern: 'ABVMU Pattern',
    sizeInfo: '16 Pages • 1.0 MB',
    summary:
      'Levels of prevention, sensitivity vs. specificity formulas, disease surveillance, and color-coded START disaster triage.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: '1. Levels of Prevention (Leavell & Clark)',
        points: [
          'Primordial: Preventing emergence of risk factors (e.g., school health education against smoking/junk food).',
          'Primary: Health promotion & specific protection before disease occurs (immunization, chlorination).',
          'Secondary: Early diagnosis and prompt treatment (Pap smear, sputum microscopy, BP screening).',
          'Tertiary: Disability limitation and rehabilitation (physiotherapy after stroke).',
        ],
      },
      {
        heading: '2. Disaster Triage Color Coding',
        points: [
          'Red (Immediate): Life-threatening but treatable with immediate intervention (airway obstruction, tension pneumothorax).',
          'Yellow (Delayed): Serious injuries that can wait 1–2 hours (stable fractures).',
          'Green (Minor / Walking Wounded): Minor lacerations/sprains.',
          'Black (Expectant / Deceased): Dead or unsurvivable injuries.',
        ],
      },
    ],
    examTips: [
      'Give one real Indian community health example for every level of prevention.',
    ],
  },

  // ================= PYQs =================
  {
    id: 'pyq-abvmu-sem1-anat',
    type: 'pyq',
    title: 'ABVMU Sem 1 Applied Anatomy & Physiology Solved Paper (2023–2025)',
    course: 'B.Sc. Nursing',
    term: 'Semester 1',
    subject: 'Anatomy & Physiology',
    pattern: 'ABVMU PYQ',
    sizeInfo: 'Solved • 14 Pages',
    summary:
      'Repeated 15-mark, 5-mark, and MCQ questions from ABVMU Lucknow exams covering Nephron, Heart, Brain meninges, and Liver.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks — Repeated 2023, 2024): Describe the Structure of Nephron & Urine Formation',
        points: [
          'Structure: Renal corpuscle (Glomerulus + Bowman’s capsule) + Renal tubule (PCT, Loop of Henle, DCT, Collecting Duct).',
          '3 Steps of Urine Formation: (1) Glomerular filtration (~125 mL/min GFR), (2) Tubular reabsorption (glucose, amino acids, Na+, water), (3) Tubular secretion (H+, K+, drugs).',
          'Key Diagram: Labelled Nephron + Juxtaglomerular Apparatus.',
        ],
      },
      {
        heading: 'Q2 (5 Marks Each — Short Notes Bank)',
        points: [
          'Functions of Cerebellum & Meninges of Brain.',
          'Structure and functions of Synovial Joint with examples.',
          'Composition and functions of Blood & Erythropoiesis.',
        ],
      },
    ],
    examTips: [
      'ABVMU strictly splits Applied Anatomy (37.5 marks) & Applied Physiology (37.5 marks) in Section A & Section B—attempt them in separate booklets if instructed.',
    ],
  },
  {
    id: 'pyq-abvmu-sem2-fon',
    type: 'pyq',
    title: 'ABVMU Sem 2 Nursing Foundations I & II Question Bank (2022–2025)',
    course: 'B.Sc. Nursing',
    term: 'Semester 2',
    subject: 'Fundamentals of Nursing',
    pattern: 'ABVMU PYQ',
    sizeInfo: 'Solved • 16 Pages',
    summary:
      'Past essay & short-answer solutions on Nursing Process, Oxygenation, Pressure Ulcer (Braden Scale), and Sterilization.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks): Define Pressure Ulcer. Discuss Risk Factors, Stages & Nursing Care',
        points: [
          'Stages: Stage I (non-blanchable erythema), Stage II (partial-thickness skin loss), Stage III (full-thickness skin loss), Stage IV (exposed bone/tendon/muscle).',
          'Prevention: 2-hourly position turning, Braden Scale assessment, wrinkle-free bed, high-protein diet, barrier creams.',
        ],
      },
      {
        heading: 'Q2 (5 Marks Each — Frequently Asked)',
        points: [
          'Steps of Nursing Process (ADPIE: Assessment, Diagnosis, Planning, Implementation, Evaluation).',
          'Autoclaving principle (121°C, 15 psi, 15–30 min) vs. Chemical sterilization.',
          'Routes of Drug Administration & 10 Rights of Medication Administration.',
        ],
      },
    ],
    examTips: [
      'Use bulleted action verbs and clinical rationales in Nursing Foundations answers to score 75%+.',
    ],
  },
  {
    id: 'pyq-kgmu-pharma-msn',
    type: 'pyq',
    title: 'KGMU & ABVMU Sem 3–4 Pharmacology & MSN-I Past Papers',
    course: 'B.Sc. Nursing',
    term: 'Semester 4',
    subject: 'Pharmacology',
    pattern: 'KGMU PYQ',
    sizeInfo: 'Solved • 15 Pages',
    summary:
      'Antihypertensives, Insulin types, Bronchodilators, Digoxin toxicity, and Bronchial Asthma / COPD exam questions.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (10 Marks): Classify Antihypertensive Drugs & Nurse Role in Digoxin Therapy',
        points: [
          'Classes: ACE Inhibitors (-pril), ARBs (-sartan), Beta-blockers (-olol), Calcium Channel Blockers (Amlodipine), Diuretics (Furosemide).',
          'Digoxin Check: Always count apical pulse for 1 full minute; HOLD dose if adult HR <60 bpm and report to physician.',
          'Signs of Digoxin Toxicity: Nausea, vomiting, yellow-green halos (xanthopsia), bradycardia/arrhythmias.',
        ],
      },
      {
        heading: 'Q2 (5 Marks Each): High-Yield Pharmacology Short Notes',
        points: [
          'Types of Insulin & Peak/Duration comparison (Rapid, Short/Regular, Intermediate/NPH, Long-acting/Glargine).',
          'DOTS Category & First-Line Anti-TB Drugs (RIPE: Rifampicin, Isoniazid, Pyrazinamide, Ethambutol).',
        ],
      },
    ],
    examTips: [
      'Always write major side effects of RIPE: Rifampicin (orange urine), Isoniazid (peripheral neuropathy — give Vit B6), Ethambutol (optic neuritis).',
    ],
  },
  {
    id: 'pyq-upsmf-gnm-msn',
    type: 'pyq',
    title: 'UPSMF GNM 2nd Year Medical-Surgical Nursing Past Papers (2021–2025)',
    course: 'GNM',
    term: '2nd Year',
    subject: 'Medical-Surgical Nursing (MSN)',
    pattern: 'UPSMF PYQ',
    sizeInfo: 'Solved • 18 Pages',
    summary:
      'Solved long questions on Myocardial Infarction, Diabetes Mellitus (DKA), Peptic Ulcer, and Burns Fluid Resuscitation.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks): Myocardial Infarction — Pathophysiology, ECG Changes & MONA Care',
        points: [
          'Classic Pain: Crushing substernal chest pain radiating to left arm/jaw >20–30 min, unrelieved by rest or NTG.',
          'Investigations: Troponin I/T (most specific cardiac biomarker), CK-MB, 12-lead ECG (ST-elevation).',
          'Emergency Management (MONA): Morphine, Oxygen (if SpO2 <90%), Nitroglycerin, Aspirin (chewable) + Thrombolytics/PCI.',
        ],
      },
      {
        heading: 'Q2 (5 Marks): Parkland Formula for Burns Resuscitation',
        points: [
          'Formula: 4 mL × Body Weight (kg) × % TBSA burned (using Ringer Lactate).',
          'Schedule: Give 50% in the first 8 hours (from time of burn) and remaining 50% over next 16 hours.',
        ],
      },
    ],
    examTips: [
      'In UPSMF GNM exams, write clean English/bilingual medical terminology with clear underlined headings.',
    ],
  },
  {
    id: 'pyq-abvmu-obg-peds',
    type: 'pyq',
    title: 'ABVMU & KGMU OBG and Child Health Nursing PYQ Compendium',
    course: 'B.Sc. Nursing',
    term: 'Semester 6',
    subject: 'OBG',
    pattern: 'ABVMU / KGMU PYQ',
    sizeInfo: 'Solved • 20 Pages',
    summary:
      'Eclampsia/Pre-eclampsia (MgSO4 Pritchard regimen), Placenta Previa vs. Abruptio, Ectopic Pregnancy, and PEM/SAM questions.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks): Pre-Eclampsia & Eclampsia — Pritchard Regimen Monitoring',
        points: [
          'Pre-eclampsia Triad: Hypertension (≥140/90 mmHg after 20 wks) + Proteinuria / End-organ dysfunction.',
          'Drug of Choice: Magnesium Sulfate (MgSO4) — Loading dose 4 g IV + 5 g IM in each buttock (total 14 g).',
          'Nurse Safety Checks Before Each Maintenance Dose: Respiratory rate >16/min, Patellar reflex present, Urine output >30 mL/hr (Antidote: Calcium Gluconate 10%).',
        ],
      },
      {
        heading: 'Q2 (5 Marks): Placenta Previa vs. Abruptio Placentae',
        points: [
          'Placenta Previa: Painless, bright red, recurrent vaginal bleeding; soft relaxed uterus; NO vaginal exam (PV contraindicated).',
          'Abruptio Placentae: Painful, dark red/concealed bleeding; tense, tender, woody-hard uterus; fetal distress common.',
        ],
      },
    ],
    examTips: [
      'Writing the 3 MgSO4 toxicity checks and its antidote (10% Calcium Gluconate) earns instant examiner confidence.',
    ],
  },
  {
    id: 'pyq-gnm-anm-mhn-chn',
    type: 'pyq',
    title: 'GNM 3rd Year & ANM Community / Mental Health Question Set',
    course: 'GNM',
    term: '3rd Year',
    subject: 'Mental Health Nursing',
    pattern: 'UPSMF PYQ',
    sizeInfo: 'Solved • 12 Pages',
    summary:
      'ECT nursing care, Alcohol Withdrawal (Delirium Tremens), National Health Programmes, and RCH/Janani Suraksha Yojana PYQs.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (10 Marks): Electroconvulsive Therapy (ECT) — Pre & Post Nursing Care',
        points: [
          'Pre-ECT: Informed consent, NPO 6–8 hours, remove dentures/jewelry/hairpins, empty bladder, withhold anticonvulsants/benzodiazepines.',
          'Modified ECT Meds: Short-acting anesthetic (Thiopental/Propofol) + Muscle relaxant (Succinylcholine) + Atropine.',
          'Post-ECT: Side-lying (recovery) position until gag reflex returns, monitor vitals, reorient patient gently (temporary short-term memory loss is common).',
        ],
      },
    ],
    examTips: [
      'List pre-ECT, intra-ECT, and post-ECT nursing care in distinct chronological boxes.',
    ],
  },
  {
    id: 'pyq-postbasic-research-year2',
    type: 'pyq',
    title: 'Post Basic B.Sc. Nursing Nursing Research & Statistics PYQs',
    course: 'Post Basic',
    term: '2nd Year',
    subject: 'Nursing Research',
    pattern: 'ABVMU PYQ',
    sizeInfo: 'Solved • 14 Pages',
    summary:
      'Research problem statement, hypothesis types, validity vs. reliability, Mean/Median/Mode, SD, and Chi-square test questions.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (10 Marks): Define Validity & Reliability with Types',
        points: [
          'Validity (Accuracy): Does the tool measure what it intends to measure? Types: Face, Content, Criterion (concurrent/predictive), Construct.',
          'Reliability (Consistency): Stability and repeatability of measurement. Types: Test-retest, Parallel-form, Split-half (Cronbach’s alpha), Inter-rater.',
        ],
      },
      {
        heading: 'Q2 (5 Marks): Null vs. Research Hypothesis & Type I / Type II Errors',
        points: [
          'Type I Error (Alpha): Rejecting a true Null Hypothesis (false positive).',
          'Type II Error (Beta): Failing to reject a false Null Hypothesis (false negative).',
        ],
      },
    ],
    examTips: [
      'Always state at least one nursing example when differentiating Null (H0) and Alternative (H1) hypotheses.',
    ],
  },
  {
    id: 'pyq-anm-year2-peds-midwifery',
    type: 'pyq',
    title: 'ANM 2nd Year Midwifery & Child Health Solved Question Bank',
    course: 'ANM',
    term: '2nd Year',
    subject: 'Child Health Nursing',
    pattern: 'UPSMF PYQ',
    sizeInfo: 'Solved • 13 Pages',
    summary:
      'High-risk pregnancy danger signs, Breastfeeding benefits, PEM (Kwashiorkor vs. Marasmus), and ORS preparation steps.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (10 Marks): Differentiate Kwashiorkor vs. Marasmus & Prevention of PEM',
        points: [
          'Kwashiorkor (Protein deficiency): Bilateral pitting edema, moon face, sparse/discolored hair (flag sign), apathy, fatty liver.',
          'Marasmus (Total calorie + protein deficiency): Severe muscle & subcutaneous fat wasting ("skin and bones"), old-man face, alert/irritable, no edema.',
        ],
      },
      {
        heading: 'Q2 (5 Marks): Danger Signs During Pregnancy (Referral Checklist)',
        points: [
          'Vaginal bleeding, severe headache with blurred vision, convulsions, high fever, severe abdominal pain, reduced fetal movements.',
        ],
      },
    ],
    examTips: [
      'For ANM papers, highlight community-level referral criteria and ASHA/ANM home-visit counseling points.',
    ],
  },
  {
    id: 'pyq-abvmu-chn-sem5',
    type: 'pyq',
    title: 'ABVMU Community Health Nursing-I & Epidemiology PYQs (2022–2025)',
    course: 'B.Sc. Nursing',
    term: 'Semester 5',
    subject: 'Community Health Nursing',
    pattern: 'ABVMU PYQ',
    sizeInfo: 'Solved • 13 Pages',
    summary:
      'National Health Programmes (NTEP, NVBDCP, NACP), RCH, Home Visiting Bag Technique, and Water Purification exam questions.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks): Home Visiting Principles & Bag Technique',
        points: [
          'Purposes: Family-centered health assessment, antenatal/postnatal follow-up, immunization tracking, health teaching.',
          'Bag Technique Principle: Prevent cross-infection (wash hands before opening bag, spread clean newspaper, place contaminated items away from clean compartment).',
        ],
      },
      {
        heading: 'Q2 (5 Marks Each): National Health Programmes Short Notes',
        points: [
          'NTEP (National Tuberculosis Elimination Programme): Nikshay portal, DOTS, 4-drug FDC regimen.',
          'Vector-Borne Disease Control & Malaria/Dengue community prevention.',
        ],
      },
    ],
    examTips: [
      'Always mention ASHA, ANM, and CHO roles at Ayushman Arogya Mandir (HWC) in CHN answers.',
    ],
  },
  {
    id: 'pyq-bsc-year4-research-chn',
    type: 'pyq',
    title: 'B.Sc. Nursing 4th Year Legacy Pattern: OBG, CHN-II & Research PYQs',
    course: 'B.Sc. Nursing',
    term: '4th Year',
    subject: 'Nursing Research',
    pattern: 'KGMU PYQ',
    sizeInfo: 'Solved • 15 Pages',
    summary:
      'Annual-pattern university PYQs useful for 4th Year students and revision across Research steps, Literature Review, and Management.',
    videoUrl: null,
    playlistId: null,
    sections: [
      {
        heading: 'Q1 (15 Marks): Steps of Quantitative Nursing Research Process',
        points: [
          'Phase 1 (Conceptual): Formulate problem, literature review, theoretical framework, hypothesis.',
          'Phase 2 (Design & Planning): Select design, population & sampling, data collection tools, pilot study.',
          'Phase 3–5 (Empirical, Analytic, Dissemination): Data collection, descriptive/inferential analysis, interpretation, and publication.',
        ],
      },
    ],
    examTips: [
      'Flowcharts showing the 5 phases of research score well in both annual (4th Year) and semester (Sem 7–8) exams.',
    ],
  },
]
