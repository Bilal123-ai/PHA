/* =========================================================
   PharmaCare - script.js
   Vanilla JavaScript Application Logic
   Version: 2.0.0
   ========================================================= */

'use strict';

/* ======================================================
   SECTION 1: APPLICATION STATE
   Central state object for the entire application
   ====================================================== */

const AppState = {
  cart: [],
  consultations: [],
  transactions: [],
  products: [],
  selectedPaymentMethod: null,
  isAdminAuthenticated: false,
  adminCredentials: { username: 'admin', password: 'pharma2025' },
};

/* ======================================================
   SECTION 2: MEDICAL DATABASE
   Comprehensive symptom-to-illness mapping database
   ====================================================== */

const SYMPTOM_CATEGORIES = {
  "Pain & Fever": ["headache", "fever", "body pain", "joint pain", "back pain", "ear pain", "toothache", "sore throat"],
  "Respiratory": ["cough", "cold", "runny nose", "nasal congestion", "sneezing", "shortness of breath", "chest tightness"],
  "Gastrointestinal": ["nausea", "vomiting", "diarrhea", "stomach pain", "bloating", "constipation", "heartburn", "loss of appetite"],
  "Skin & Dermatology": ["rash", "itching", "skin dryness", "acne", "wound", "fungal infection", "eczema"],
  "Eyes & Ears": ["red eyes", "eye discharge", "ear discharge", "hearing difficulty"],
  "General & Systemic": ["fatigue", "dizziness", "insomnia", "weight loss", "sweating", "chills", "malaria symptoms"],
};

const medicalDB = {
  headache: {
    illness: "Tension Headache / Migraine",
    severity: "mild",
    description: "A common condition characterized by dull, aching pain in the head. Can be triggered by stress, dehydration, or muscle tension.",
    medications: [
      { name: "Paracetamol 500mg", dosage: "1-2 tablets every 4-6 hours", price: 350, category: "analgesics" },
      { name: "Ibuprofen 400mg", dosage: "1 tablet every 6-8 hours with food", price: 450, category: "analgesics" },
    ],
    advice: "Rest in a quiet, dark room. Stay hydrated. Consult a doctor if pain is severe or recurring.",
    doctorNeeded: false,
  },
  fever: {
    illness: "Febrile Illness",
    severity: "moderate",
    description: "Elevated body temperature above 38°C, often indicating infection or immune response. Requires proper monitoring.",
    medications: [
      { name: "Paracetamol 500mg", dosage: "1-2 tablets every 4-6 hours", price: 350, category: "analgesics" },
      { name: "Aspirin 300mg", dosage: "1-2 tablets every 4-6 hours (adults only)", price: 300, category: "analgesics" },
    ],
    advice: "Drink plenty of fluids. Use cool compresses. Seek medical attention if fever exceeds 39.5°C or lasts over 3 days.",
    doctorNeeded: false,
  },
  cough: {
    illness: "Upper Respiratory Tract Irritation",
    severity: "mild",
    description: "A reflex action to clear the airways of irritants, mucus, or foreign particles.",
    medications: [
      { name: "Dextromethorphan Syrup", dosage: "10ml every 6-8 hours", price: 1200, category: "analgesics" },
      { name: "Ambroxol 30mg", dosage: "1 tablet three times daily", price: 600, category: "analgesics" },
    ],
    advice: "Stay hydrated. Honey and warm water may soothe symptoms. Avoid cold environments.",
    doctorNeeded: false,
  },
  cold: {
    illness: "Common Cold (Rhinovirus Infection)",
    severity: "mild",
    description: "A viral infection of the upper respiratory tract causing nasal congestion, sneezing, and mild fever.",
    medications: [
      { name: "Paracetamol 500mg", dosage: "1-2 tablets every 6 hours", price: 350, category: "analgesics" },
      { name: "Pseudoephedrine 60mg", dosage: "1 tablet twice daily", price: 800, category: "analgesics" },
      { name: "Loratadine 10mg", dosage: "1 tablet once daily", price: 500, category: "analgesics" },
    ],
    advice: "Rest adequately. Maintain fluid intake. Saline nasal sprays can help with congestion.",
    doctorNeeded: false,
  },
  diarrhea: {
    illness: "Acute Gastroenteritis / Diarrhea",
    severity: "moderate",
    description: "Frequent loose or watery stools, often caused by infection, food poisoning, or dietary changes.",
    medications: [
      { name: "Oral Rehydration Salts (ORS)", dosage: "One sachet dissolved in 1L water, sip continuously", price: 200, category: "gastro" },
      { name: "Loperamide 2mg", dosage: "2 capsules initially, then 1 after each loose stool (max 8/day)", price: 700, category: "gastro" },
      { name: "Activated Charcoal 250mg", dosage: "2 capsules after each loose stool", price: 550, category: "gastro" },
    ],
    advice: "Prioritize hydration. Avoid dairy, fatty, and spicy foods. Seek help if stools contain blood.",
    doctorNeeded: false,
  },
  malaria_symptoms: {
    illness: "Suspected Malaria",
    severity: "severe",
    description: "Malaria is endemic in Cameroon. Symptoms include cyclic fever, chills, headache, muscle aches, and fatigue. This is a medical emergency.",
    medications: [
      { name: "Artemether-Lumefantrine (Coartem)", dosage: "Follow package instructions — take with fatty food", price: 2500, category: "antiparasitics" },
      { name: "Paracetamol 500mg", dosage: "1-2 tablets for symptomatic fever relief", price: 350, category: "analgesics" },
    ],
    advice: "URGENT: Malaria requires prompt diagnosis and treatment. Visit a clinic for a rapid diagnostic test (RDT) immediately.",
    doctorNeeded: true,
  },
  nausea: {
    illness: "Nausea / Motion Sickness",
    severity: "mild",
    description: "An unpleasant sensation of the urge to vomit, often triggered by motion, medications, or gastrointestinal upset.",
    medications: [
      { name: "Metoclopramide 10mg", dosage: "1 tablet 30 minutes before meals", price: 400, category: "gastro" },
      { name: "Domperidone 10mg", dosage: "1 tablet three times daily before meals", price: 500, category: "gastro" },
    ],
    advice: "Eat small, bland meals. Ginger tea may help. Avoid rich, spicy, or fatty foods.",
    doctorNeeded: false,
  },
  rash: {
    illness: "Allergic Dermatitis / Skin Rash",
    severity: "moderate",
    description: "Skin irritation or allergic reaction presenting as redness, bumps, or itching. May be caused by allergens, insect bites, or contact irritants.",
    medications: [
      { name: "Cetirizine 10mg", dosage: "1 tablet once daily at night", price: 450, category: "analgesics" },
      { name: "Hydrocortisone 1% Cream", dosage: "Apply thinly to affected area twice daily", price: 1100, category: "dermatology" },
      { name: "Calamine Lotion", dosage: "Apply to affected area as needed for relief", price: 800, category: "dermatology" },
    ],
    advice: "Identify and avoid the triggering allergen. Do not scratch. Keep skin moisturized.",
    doctorNeeded: false,
  },
  fungal_infection: {
    illness: "Dermatophytosis / Fungal Skin Infection",
    severity: "mild",
    description: "A fungal infection affecting the skin, characterized by itching, scaling, and circular reddish patches.",
    medications: [
      { name: "Clotrimazole 1% Cream", dosage: "Apply to affected area twice daily for 2-4 weeks", price: 950, category: "antifungals" },
      { name: "Miconazole 2% Cream", dosage: "Apply twice daily until symptoms resolve", price: 1050, category: "antifungals" },
    ],
    advice: "Keep affected areas clean and dry. Avoid sharing personal items. Complete the full course of treatment.",
    doctorNeeded: false,
  },
  stomach_pain: {
    illness: "Gastritis / Abdominal Discomfort",
    severity: "moderate",
    description: "Pain or discomfort in the abdominal area, which may be caused by gastritis, ulcers, gas, or indigestion.",
    medications: [
      { name: "Omeprazole 20mg", dosage: "1 capsule before breakfast daily", price: 800, category: "gastro" },
      { name: "Aluminum Hydroxide Suspension", dosage: "10ml after meals and at bedtime", price: 600, category: "gastro" },
      { name: "Mebeverine 135mg", dosage: "1 tablet three times daily before meals", price: 750, category: "gastro" },
    ],
    advice: "Eat smaller, more frequent meals. Avoid NSAIDs on an empty stomach. Consult a doctor for persistent pain.",
    doctorNeeded: false,
  },
  fatigue: {
    illness: "General Fatigue / Asthenia",
    severity: "mild",
    description: "Persistent tiredness or weakness that may be caused by nutritional deficiencies, inadequate sleep, or underlying illness.",
    medications: [
      { name: "Vitamin B-Complex", dosage: "1 tablet daily with a meal", price: 700, category: "vitamins" },
      { name: "Iron + Folic Acid 65mg", dosage: "1 tablet daily", price: 400, category: "vitamins" },
      { name: "Vitamin C 500mg", dosage: "1 tablet daily", price: 350, category: "vitamins" },
    ],
    advice: "Ensure adequate sleep (7-9 hours). Eat a balanced diet. Reduce stress. Consult a doctor to rule out anemia or thyroid issues.",
    doctorNeeded: false,
  },
  sore_throat: {
    illness: "Pharyngitis / Sore Throat",
    severity: "mild",
    description: "Inflammation of the pharynx causing pain, scratchiness, or irritation in the throat, particularly when swallowing.",
    medications: [
      { name: "Benzydamine Gargle 0.15%", dosage: "Gargle 15ml every 1.5-3 hours", price: 1500, category: "analgesics" },
      { name: "Paracetamol 500mg", dosage: "1-2 tablets every 6 hours for pain relief", price: 350, category: "analgesics" },
      { name: "Throat Lozenges (Strepsils)", dosage: "1 lozenge every 2-3 hours", price: 600, category: "analgesics" },
    ],
    advice: "Gargle with warm salt water. Drink warm fluids. Rest your voice. Seek medical care if symptoms worsen after 5 days.",
    doctorNeeded: false,
  },
  insomnia: {
    illness: "Insomnia / Sleep Disorder",
    severity: "moderate",
    description: "Difficulty initiating or maintaining sleep, leading to daytime fatigue and impaired function.",
    medications: [
      { name: "Diphenhydramine 25mg", dosage: "1 tablet 30 minutes before bedtime (short-term use only)", price: 500, category: "analgesics" },
      { name: "Melatonin 3mg", dosage: "1 tablet 1 hour before sleep", price: 900, category: "vitamins" },
    ],
    advice: "Maintain a consistent sleep schedule. Limit screen time before bed. Avoid caffeine in the afternoon. Consult a specialist for chronic insomnia.",
    doctorNeeded: false,
  },
  acne: {
    illness: "Acne Vulgaris",
    severity: "mild",
    description: "A common skin condition involving the clogging or infection of hair follicles and sebaceous glands.",
    medications: [
      { name: "Benzoyl Peroxide 5% Gel", dosage: "Apply thinly to affected area once daily at night", price: 1800, category: "dermatology" },
      { name: "Salicylic Acid 2% Face Wash", dosage: "Use twice daily to cleanse affected areas", price: 2200, category: "dermatology" },
    ],
    advice: "Wash face twice daily with a gentle cleanser. Avoid picking or squeezing pimples. Do not over-moisturize.",
    doctorNeeded: false,
  },
  joint_pain: {
    illness: "Arthralgia / Joint Inflammation",
    severity: "moderate",
    description: "Pain, stiffness, or swelling in one or more joints, which may be caused by overuse, injury, or inflammatory conditions.",
    medications: [
      { name: "Diclofenac 50mg", dosage: "1 tablet two to three times daily with food", price: 600, category: "analgesics" },
      { name: "Ibuprofen 400mg", dosage: "1 tablet every 8 hours with food", price: 450, category: "analgesics" },
      { name: "Diclofenac Gel 1%", dosage: "Apply to the painful joint 3-4 times daily", price: 1400, category: "analgesics" },
    ],
    advice: "Rest the affected joint. Apply ice for 20 minutes several times a day for acute pain. Consult a doctor for persistent or worsening joint pain.",
    doctorNeeded: false,
  },
};

/* ======================================================
   SECTION 3: PRODUCT CATALOG DATA
   Initial product inventory for the pharmacy
   ====================================================== */

const INITIAL_PRODUCTS = [
  { id: 1, name: "Paracetamol 500mg (Strip of 10)", category: "analgesics", price: 350, stock: 240, description: "First-line antipyretic and analgesic. Suitable for all ages.", icon: "A" },
  { id: 2, name: "Ibuprofen 400mg (Strip of 10)", category: "analgesics", price: 450, stock: 180, description: "NSAID for pain relief and fever reduction. Take with food.", icon: "I" },
  { id: 3, name: "Diclofenac 50mg (Strip of 10)", category: "analgesics", price: 600, stock: 130, description: "Effective for joint and muscular pain. Anti-inflammatory.", icon: "D" },
  { id: 4, name: "Aspirin 300mg (Strip of 20)", category: "analgesics", price: 300, stock: 200, description: "Analgesic, anti-inflammatory. Not for children under 12.", icon: "A" },
  { id: 5, name: "Amoxicillin 500mg (Blister 16)", category: "antibiotics", price: 2800, stock: 90, description: "Broad-spectrum antibiotic. Requires prescription.", icon: "A" },
  { id: 6, name: "Amoxicillin-Clavulanate 625mg (14 tabs)", category: "antibiotics", price: 5500, stock: 60, description: "For resistant bacterial infections. Prescription required.", icon: "A" },
  { id: 7, name: "Azithromycin 500mg (3 tabs)", category: "antibiotics", price: 3200, stock: 75, description: "Macrolide antibiotic for respiratory and skin infections.", icon: "Z" },
  { id: 8, name: "Metronidazole 400mg (Strip 14)", category: "antibiotics", price: 1200, stock: 110, description: "Effective against anaerobic bacteria and parasites.", icon: "M" },
  { id: 9, name: "Clotrimazole 1% Cream 30g", category: "antifungals", price: 950, stock: 80, description: "Topical antifungal for ringworm, athlete's foot, thrush.", icon: "C" },
  { id: 10, name: "Miconazole 2% Cream 30g", category: "antifungals", price: 1050, stock: 65, description: "Broad-spectrum antifungal cream for skin infections.", icon: "M" },
  { id: 11, name: "Fluconazole 150mg (2 capsules)", category: "antifungals", price: 1800, stock: 50, description: "Systemic antifungal for candidiasis. Single-dose option.", icon: "F" },
  { id: 12, name: "Artemether-Lumefantrine (Coartem 6 doses)", category: "antiparasitics", price: 2500, stock: 140, description: "First-line antimalarial. Take with food for full absorption.", icon: "C" },
  { id: 13, name: "Artesunate-Amodiaquine (ASAQ) Adult", category: "antiparasitics", price: 1800, stock: 120, description: "WHO-recommended artemisinin combination for malaria.", icon: "A" },
  { id: 14, name: "Mebendazole 500mg (Chewable)", category: "antiparasitics", price: 400, stock: 190, description: "Single-dose treatment for intestinal worms in children and adults.", icon: "M" },
  { id: 15, name: "Albendazole 400mg (Single tab)", category: "antiparasitics", price: 350, stock: 170, description: "Broad-spectrum anthelmintic for worm infestations.", icon: "A" },
  { id: 16, name: "Vitamin C 500mg (Bottle 30 tabs)", category: "vitamins", price: 850, stock: 150, description: "Ascorbic acid. Immune support and antioxidant.", icon: "V" },
  { id: 17, name: "Vitamin B-Complex (Bottle 30 tabs)", category: "vitamins", price: 1100, stock: 130, description: "Full B-vitamin spectrum for energy and nervous system.", icon: "V" },
  { id: 18, name: "Iron + Folic Acid 65mg (Bottle 60)", category: "vitamins", price: 900, stock: 100, description: "Essential for anemia prevention and maternal health.", icon: "F" },
  { id: 19, name: "Vitamin D3 2000IU (Bottle 60)", category: "vitamins", price: 2200, stock: 70, description: "Bone health and immune function support.", icon: "V" },
  { id: 20, name: "Zinc Sulfate 20mg (Bottle 60)", category: "vitamins", price: 750, stock: 120, description: "For immune function, wound healing, and diarrhea treatment.", icon: "Z" },
  { id: 21, name: "Hydrocortisone 1% Cream 30g", category: "dermatology", price: 1100, stock: 85, description: "Mild corticosteroid cream for eczema and dermatitis.", icon: "H" },
  { id: 22, name: "Benzoyl Peroxide 5% Gel 30g", category: "dermatology", price: 1800, stock: 60, description: "First-line topical treatment for acne vulgaris.", icon: "B" },
  { id: 23, name: "Calamine Lotion 120ml", category: "dermatology", price: 800, stock: 95, description: "Soothes skin irritation, rashes, and insect bite reactions.", icon: "C" },
  { id: 24, name: "Omeprazole 20mg (Strip of 14)", category: "gastro", price: 800, stock: 160, description: "Proton pump inhibitor for acidity, ulcers, and GERD.", icon: "O" },
  { id: 25, name: "ORS Sachets (Box of 10)", category: "gastro", price: 600, stock: 210, description: "WHO-formulation oral rehydration salts for diarrhea.", icon: "O" },
  { id: 26, name: "Metoclopramide 10mg (Strip 10)", category: "gastro", price: 400, stock: 140, description: "Antiemetic for nausea, vomiting, and gastroparesis.", icon: "M" },
  { id: 27, name: "Loperamide 2mg (Strip 10)", category: "gastro", price: 700, stock: 115, description: "Effective antidiarrheal for acute and traveler's diarrhea.", icon: "L" },
  { id: 28, name: "Domperidone 10mg (Strip 10)", category: "gastro", price: 500, stock: 125, description: "Controls nausea and vomiting. Safe antiemetic option.", icon: "D" },
];

/* ======================================================
   SECTION 4: PAGE NAVIGATION SYSTEM
   Handles all page transitions and URL-like state
   ====================================================== */

function showPage(pageId) {
  if (pageId === 'admin') {
    if (!AppState.isAdminAuthenticated) {
      document.getElementById('adminLoginModal').classList.remove('hidden');
      return;
    }
  }

  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const targetLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (targetLink) targetLink.classList.add('active');

  // Page-specific initialization
  if (pageId === 'catalog') renderProducts();
  if (pageId === 'checkout') renderCart();
  if (pageId === 'admin') initAdminDashboard();
  if (pageId === 'consultation') renderSymptomTags();

  // Close mobile menu if open
  document.getElementById('navLinks').classList.remove('open');
}

// Initialize nav link click handlers
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    showPage(this.getAttribute('data-page'));
  });
});

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Scroll-based navbar effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ======================================================
   SECTION 5: SCROLL REVEAL ANIMATIONS
   Intersection Observer for scroll-triggered animations
   ====================================================== */

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

/* ======================================================
   SECTION 6: SYMPTOM CONSULTATION ENGINE
   Core algorithm for symptom-to-medication mapping
   ====================================================== */

let selectedSymptoms = [];

function renderSymptomTags() {
  const container = document.getElementById('symptomCategories');
  container.innerHTML = '';

  for (const [category, symptoms] of Object.entries(SYMPTOM_CATEGORIES)) {
    const groupEl = document.createElement('div');
    groupEl.className = 'symptom-category-group';
    groupEl.innerHTML = `<div class="symptom-category-title">${category}</div>`;

    const tagsWrapper = document.createElement('div');
    tagsWrapper.className = 'symptom-tags';

    symptoms.forEach(symptom => {
      const tag = document.createElement('div');
      tag.className = 'symptom-tag' + (selectedSymptoms.includes(symptom) ? ' selected' : '');
      tag.setAttribute('data-symptom', symptom);
      tag.textContent = symptom.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      tag.onclick = () => toggleSymptom(tag, symptom);
      tagsWrapper.appendChild(tag);
    });

    groupEl.appendChild(tagsWrapper);
    container.appendChild(groupEl);
  }
}

function toggleSymptom(tagEl, symptom) {
  if (selectedSymptoms.includes(symptom)) {
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
    tagEl.classList.remove('selected');
  } else {
    selectedSymptoms.push(symptom);
    tagEl.classList.add('selected');
  }
}

function filterSymptoms() {
  const query = document.getElementById('symptomSearch').value.toLowerCase();
  document.querySelectorAll('.symptom-tag').forEach(tag => {
    const matches = tag.textContent.toLowerCase().includes(query);
    tag.style.display = matches ? '' : 'none';
  });
  document.querySelectorAll('.symptom-category-group').forEach(group => {
    const visibleTags = group.querySelectorAll('.symptom-tag:not([style*="none"])');
    group.style.display = visibleTags.length > 0 ? '' : 'none';
  });
}

function runDiagnosis() {
  if (selectedSymptoms.length === 0) {
    showToast('Please select at least one symptom before analyzing.', 'error');
    return;
  }

  const resultsEmpty = document.getElementById('resultsEmpty');
  const diagnosisResults = document.getElementById('diagnosisResults');
  const ageGroup = document.getElementById('patientAge').value;
  const duration = document.getElementById('symptomDuration').value;
  const allergies = document.getElementById('knownAllergies').value.trim().toLowerCase();

  resultsEmpty.classList.add('hidden');
  diagnosisResults.classList.remove('hidden');
  diagnosisResults.innerHTML = '';

  // Normalize selected symptoms to match DB keys
  const dbKeys = selectedSymptoms.map(s => s.toLowerCase().replace(/\s+/g, '_'));
  const matched = [];

  dbKeys.forEach(key => {
    if (medicalDB[key]) {
      matched.push({ symptom: key, data: medicalDB[key] });
    }
  });

  // Also do partial matching
  selectedSymptoms.forEach(symptom => {
    for (const [dbKey, data] of Object.entries(medicalDB)) {
      const dbKeyReadable = dbKey.replace(/_/g, ' ');
      if (symptom.includes(dbKeyReadable) || dbKeyReadable.includes(symptom)) {
        if (!matched.find(m => m.symptom === dbKey)) {
          matched.push({ symptom: dbKey, data });
        }
      }
    }
  });

  if (matched.length === 0) {
    diagnosisResults.innerHTML = `
      <div class="diagnosis-card" style="animation-delay:0s">
        <p style="color:var(--grey-500);font-size:0.9rem;">No specific recommendations found for the selected symptoms. Please consult a licensed pharmacist or physician for personalized advice.</p>
      </div>`;
  } else {
    matched.forEach((match, i) => {
      const card = buildDiagnosisCard(match.data, i * 0.1, ageGroup, allergies, duration);
      diagnosisResults.appendChild(card);
    });
  }

  // Log consultation to state and localStorage
  const consultationRecord = {
    id: 'CON-' + Date.now(),
    date: new Date().toLocaleString('en-GB'),
    symptoms: selectedSymptoms.join(', '),
    ageGroup,
    duration,
    recommendations: matched.map(m => m.data.illness).join(', '),
    timestamp: Date.now(),
  };

  AppState.consultations.push(consultationRecord);
  persistData();
  renderConsultationHistory();
  updateAdminConsultationLog();
  showToast('Analysis complete. Recommendations generated.', 'success');
}

function buildDiagnosisCard(data, delay, ageGroup, allergies, duration) {
  const card = document.createElement('div');
  card.className = 'diagnosis-card';
  card.style.animationDelay = delay + 's';

  const severityClass = `severity-${data.severity}`;
  const severityLabel = data.severity.charAt(0).toUpperCase() + data.severity.slice(1);

  let medsHtml = data.medications.map(med => {
    // Filter by allergen if specified
    const isAllergen = allergies && med.name.toLowerCase().includes(allergies.split(',')[0].trim());
    const warningHtml = isAllergen ? `<div class="doctor-warning">Possible allergen detected. Please consult a pharmacist.</div>` : '';
    // Adjust dosage for children
    const dosageNote = ageGroup === 'child' ? ' <em>(Consult pharmacist for pediatric dosage)</em>' : '';

    return `
      <div class="med-item">
        <div>
          <div class="med-item-name">${med.name}</div>
          <div class="med-item-dosage">${med.dosage}${dosageNote}</div>
          ${warningHtml}
        </div>
        <div class="med-item-actions">
          <button class="btn-add-med" onclick='addToCartFromConsultation(${JSON.stringify(med)})'>
            Add to Cart
          </button>
        </div>
      </div>`;
  }).join('');

  // Urgency warning for long durations
  const durationWarning = duration === 'over7days' ?
    `<div class="doctor-warning"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> Symptoms lasting over 7 days — please consult a physician.</div>` : '';

  const doctorWarning = data.doctorNeeded ?
    `<div class="doctor-warning"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></svg> <strong>Medical attention required.</strong> ${data.advice}</div>` : '';

  card.innerHTML = `
    <div class="diagnosis-card-header">
      <div class="diagnosis-name">${data.illness}</div>
      <span class="diagnosis-severity ${severityClass}">${severityLabel}</span>
    </div>
    <p class="diagnosis-description">${data.description}</p>
    <div class="meds-title">Recommended Medications</div>
    <div class="med-items">${medsHtml}</div>
    ${!data.doctorNeeded ? `<p style="font-size:0.82rem;color:var(--grey-400);margin-top:1rem;line-height:1.5;">${data.advice}</p>` : ''}
    ${doctorWarning}
    ${durationWarning}
  `;

  return card;
}

function addToCartFromConsultation(med) {
  addToCart({
    id: 'med-' + med.name.replace(/\s+/g, '-').toLowerCase(),
    name: med.name,
    price: med.price,
    category: med.category,
    description: med.dosage,
    stock: 100,
    icon: med.name.charAt(0),
  });
  showToast(med.name + ' added to cart.', 'success');
}

function renderConsultationHistory() {
  const listEl = document.getElementById('historyList');
  const history = AppState.consultations.slice().reverse().slice(0, 8);

  if (history.length === 0) {
    listEl.innerHTML = '<p class="empty-state-text">No consultation history yet.</p>';
    return;
  }

  listEl.innerHTML = history.map(c => `
    <div class="history-item">
      <div>
        <strong style="font-size:0.88rem">${c.symptoms}</strong>
        <div class="history-date">${c.recommendations}</div>
      </div>
      <span class="history-date">${c.date}</span>
    </div>
  `).join('');
}

/* ======================================================
   SECTION 7: PRODUCT CATALOG ENGINE
   Rendering, filtering, and sorting product catalog
   ====================================================== */

let catalogFiltered = [];
let currentCategory = 'all';

function renderProducts() {
  AppState.products = loadProductsFromStorage();
  filterCatalog();
}

function filterCatalog() {
  const query = document.getElementById('catalogSearch').value.toLowerCase();

  catalogFiltered = AppState.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
    const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
    return matchesSearch && matchesCategory;
  });

  sortCatalogArray();
  displayProducts();
  document.getElementById('resultCount').textContent =
    `Showing ${catalogFiltered.length} of ${AppState.products.length} products`;
}

function filterByCategory(btnEl, category) {
  currentCategory = category;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  filterCatalog();
}

function sortCatalog() {
  sortCatalogArray();
  displayProducts();
}

function sortCatalogArray() {
  const sortVal = document.getElementById('catalogSort').value;
  catalogFiltered.sort((a, b) => {
    switch (sortVal) {
      case 'name-asc': return a.name.localeCompare(b.name);
      case 'name-desc': return b.name.localeCompare(a.name);
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      default: return 0;
    }
  });
}

function displayProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  if (catalogFiltered.length === 0) {
    grid.innerHTML = '<p style="color:var(--grey-400);grid-column:1/-1;text-align:center;padding:3rem;">No products found matching your search.</p>';
    return;
  }

  catalogFiltered.forEach((product, i) => {
    const card = buildProductCard(product, i);
    grid.appendChild(card);
  });
}

function buildProductCard(product, i) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.style.animationDelay = (i * 0.04) + 's';

  const bgColors = {
    analgesics: '#fff5f5', antibiotics: '#eff6ff', antifungals: '#fdf4ff',
    antiparasitics: '#fffbeb', vitamins: '#f0fdf4', dermatology: '#faf5ff', gastro: '#ecfeff',
  };

  const stockStatus = product.stock <= 0 ?
    '<p class="product-out-stock">Out of Stock</p>' :
    product.stock <= 15 ? `<p class="product-stock-low">Only ${product.stock} left</p>` : '';

  const isOutOfStock = product.stock <= 0;

  card.innerHTML = `
    <div class="product-card-header" style="background:${bgColors[product.category] || '#f8fafc'}">
      <span style="font-family:var(--font-serif);font-size:2.2rem;font-weight:400;color:var(--grey-300)">${product.icon || product.name.charAt(0)}</span>
      <span class="product-category-badge badge-${product.category}">${formatCategory(product.category)}</span>
    </div>
    <div class="product-card-body">
      <div class="product-name">${product.name}</div>
      <div class="product-description">${product.description}</div>
      ${stockStatus}
      <div class="product-card-footer">
        <div class="product-price">${product.price.toLocaleString()} <span>XAF</span></div>
        <button class="btn-add-cart" id="cart-btn-${product.id}" 
          onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})" 
          ${isOutOfStock ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}
          title="${isOutOfStock ? 'Out of stock' : 'Add to cart'}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>
    </div>
  `;

  return card;
}

function formatCategory(cat) {
  const map = {
    analgesics: 'Analgesic', antibiotics: 'Antibiotic', antifungals: 'Antifungal',
    antiparasitics: 'Antiparasitic', vitamins: 'Vitamins', dermatology: 'Dermatology', gastro: 'Gastro',
  };
  return map[cat] || cat;
}

/* ======================================================
   SECTION 8: SHOPPING CART ENGINE
   Cart CRUD operations and localStorage persistence
   ====================================================== */

function addToCart(product) {
  const existing = AppState.cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    AppState.cart.push({ ...product, qty: 1 });
  }

  updateCartBadge();
  persistData();

  // Visual feedback on the button
  const btn = document.getElementById('cart-btn-' + product.id);
  if (btn) {
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 600);
  }

  showToast(product.name.split(' ').slice(0, 3).join(' ') + ' added to cart.', 'success');
}

function removeFromCart(productId) {
  AppState.cart = AppState.cart.filter(item => item.id !== productId);
  updateCartBadge();
  persistData();
  renderCart();
}

function changeQty(productId, delta) {
  const item = AppState.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, (item.qty || 1) + delta);
  persistData();
  renderCart();
}

function updateCartBadge() {
  const total = AppState.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartTotalsEl = document.getElementById('cartTotals');

  cartItemsEl.innerHTML = '';

  if (AppState.cart.length === 0) {
    cartEmptyEl.classList.remove('hidden');
    cartTotalsEl.style.display = 'none';
    return;
  }

  cartEmptyEl.classList.add('hidden');
  cartTotalsEl.style.display = 'block';

  AppState.cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    const itemTotal = item.price * (item.qty || 1);

    el.innerHTML = `
      <div class="cart-item-icon">${item.icon || item.name.charAt(0)}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-unit">${item.price.toLocaleString()} XAF / unit</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id === undefined ? `'${item.id}'` : item.id}, -1)">-</button>
        <span class="qty-display">${item.qty || 1}</span>
        <button class="qty-btn" onclick="changeQty(${item.id === undefined ? `'${item.id}'` : item.id}, 1)">+</button>
      </div>
      <div class="cart-item-price">${itemTotal.toLocaleString()} XAF</div>
      <button class="btn-remove-item" onclick="removeFromCart(${JSON.stringify(item.id)})">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    cartItemsEl.appendChild(el);
  });

  // Calculate totals
  const subtotal = AppState.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const delivery = subtotal > 0 ? 500 : 0;
  const total = subtotal + delivery;

  document.getElementById('subtotalDisplay').textContent = subtotal.toLocaleString() + ' XAF';
  document.getElementById('deliveryFee').textContent = delivery.toLocaleString() + ' XAF';
  document.getElementById('totalDisplay').textContent = total.toLocaleString() + ' XAF';
}

/* ======================================================
   SECTION 9: PAYMENT PROCESSING ENGINE
   Payment method UI and simulation logic
   ====================================================== */

function selectPayment(method) {
  AppState.selectedPaymentMethod = method;

  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
  document.getElementById('pay-' + method).classList.add('selected');

  renderPaymentForm(method);
}

function renderPaymentForm(method) {
  const formArea = document.getElementById('paymentForm');

  if (method === 'mtn') {
    formArea.innerHTML = `
      <div class="mobile-money-form">
        <p style="font-size:0.85rem;font-weight:600;color:#1a1a1a;margin-bottom:0.85rem;background:#ffcc00;padding:0.5rem 0.75rem;border-radius:6px;display:inline-block;">
          MTN Mobile Money Payment
        </p>
        <div class="form-group">
          <label class="form-label">MTN MoMo Phone Number</label>
          <input type="tel" class="form-input" id="mtnPhone" placeholder="e.g., 677 000 000" maxlength="12"/>
        </div>
        <p style="font-size:0.78rem;color:var(--grey-400);margin-top:0.5rem;">A payment prompt will be sent to this number. Enter your MoMo PIN to authorize.</p>
      </div>`;
  } else if (method === 'orange') {
    formArea.innerHTML = `
      <div class="mobile-money-form">
        <p style="font-size:0.85rem;font-weight:600;color:white;margin-bottom:0.85rem;background:#ff6600;padding:0.5rem 0.75rem;border-radius:6px;display:inline-block;">
          Orange Money Payment
        </p>
        <div class="form-group">
          <label class="form-label">Orange Money Number</label>
          <input type="tel" class="form-input" id="orangePhone" placeholder="e.g., 696 000 000" maxlength="12"/>
        </div>
        <p style="font-size:0.78rem;color:var(--grey-400);margin-top:0.5rem;">You will receive an Orange Money notification to authorize this payment.</p>
      </div>`;
  } else if (method === 'card') {
    formArea.innerHTML = `
      <div class="card-form">
        <div class="form-group">
          <label class="form-label">Cardholder Name</label>
          <input type="text" class="form-input" id="cardName" placeholder="As printed on card" />
        </div>
        <div class="form-group">
          <label class="form-label">Card Number</label>
          <input type="text" class="form-input" id="cardNumber" placeholder="XXXX XXXX XXXX XXXX" maxlength="19"
            oninput="formatCardNumber(this)"/>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Expiry Date</label>
            <input type="text" class="form-input" id="cardExpiry" placeholder="MM/YY" maxlength="5"
              oninput="formatExpiry(this)"/>
          </div>
          <div class="form-group">
            <label class="form-label">CVV</label>
            <input type="password" class="form-input" id="cardCVV" placeholder="123" maxlength="4"/>
          </div>
        </div>
      </div>`;
  }
}

function formatCardNumber(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 2) v = v.substring(0, 2) + '/' + v.substring(2);
  input.value = v;
}

function processPayment() {
  if (AppState.cart.length === 0) {
    showToast('Your cart is empty. Add items before checking out.', 'error');
    return;
  }

  if (!AppState.selectedPaymentMethod) {
    showToast('Please select a payment method.', 'error');
    return;
  }

  const deliveryName = document.getElementById('deliveryName').value.trim();
  const deliveryPhone = document.getElementById('deliveryPhone').value.trim();
  const deliveryAddress = document.getElementById('deliveryAddress').value.trim();

  if (!deliveryName || !deliveryPhone || !deliveryAddress) {
    showToast('Please fill in all delivery information.', 'error');
    return;
  }

  // Simulate payment processing
  const payBtn = document.getElementById('payButton');
  payBtn.textContent = 'Processing...';
  payBtn.disabled = true;

  setTimeout(() => {
    completeTransaction(deliveryName, deliveryPhone);
    payBtn.textContent = 'Complete Payment';
    payBtn.disabled = false;
  }, 2000);
}

function completeTransaction(customerName, customerPhone) {
  const subtotal = AppState.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const total = subtotal + 500;

  const transaction = {
    id: 'TXN-' + Date.now(),
    date: new Date().toLocaleString('en-GB'),
    customer: customerName,
    phone: customerPhone,
    items: AppState.cart.map(i => `${i.name} x${i.qty || 1}`).join(', '),
    itemCount: AppState.cart.reduce((sum, i) => sum + (i.qty || 1), 0),
    amount: total,
    method: AppState.selectedPaymentMethod,
    status: 'completed',
    timestamp: Date.now(),
  };

  AppState.transactions.push(transaction);

  // Update product stock in stored products
  AppState.cart.forEach(cartItem => {
    const product = AppState.products.find(p => p.id === cartItem.id);
    if (product) product.stock = Math.max(0, product.stock - (cartItem.qty || 1));
  });

  persistData();
  showPaymentSuccess(transaction, total);

  // Clear cart
  AppState.cart = [];
  updateCartBadge();
  persistData();
}

function showPaymentSuccess(transaction, total) {
  const methodLabels = { mtn: 'MTN Mobile Money', orange: 'Orange Money', card: 'Virtual Card' };
  document.getElementById('successMessage').textContent =
    `Payment of ${total.toLocaleString()} XAF confirmed. Your order will be delivered within 2-4 hours.`;

  document.getElementById('successReceipt').innerHTML = `
    <div style="margin-bottom:0.5rem"><strong>Order ID:</strong> ${transaction.id}</div>
    <div style="margin-bottom:0.5rem"><strong>Customer:</strong> ${transaction.customer}</div>
    <div style="margin-bottom:0.5rem"><strong>Amount Paid:</strong> ${total.toLocaleString()} XAF</div>
    <div style="margin-bottom:0.5rem"><strong>Payment Method:</strong> ${methodLabels[transaction.method] || transaction.method}</div>
    <div><strong>Date:</strong> ${transaction.date}</div>
  `;

  document.getElementById('paymentSuccessModal').classList.remove('hidden');
  updateAdminDashboardKPIs();
}

function closePaymentSuccess() {
  document.getElementById('paymentSuccessModal').classList.add('hidden');
  showPage('catalog');
}

/* ======================================================
   SECTION 10: ADMIN DASHBOARD ENGINE
   KPI calculations, inventory management, and logs
   ====================================================== */

function initAdminDashboard() {
  updateAdminDashboardKPIs();
  renderInventoryTable();
  renderTransactionsTable();
  updateAdminConsultationLog();
  updateAdminClock();
  setInterval(updateAdminClock, 1000);
}

function updateAdminClock() {
  const el = document.getElementById('adminTime');
  if (el) el.textContent = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

function updateAdminDashboardKPIs() {
  const totalRevenue = AppState.transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalOrders = AppState.transactions.length;
  const totalConsultations = AppState.consultations.length;
  const totalProducts = AppState.products.length;

  document.getElementById('kpiRevenue').textContent = totalRevenue.toLocaleString() + ' XAF';
  document.getElementById('kpiOrders').textContent = totalOrders;
  document.getElementById('kpiConsultations').textContent = totalConsultations;
  document.getElementById('kpiProducts').textContent = totalProducts;

  renderRecentOrders();
  renderLowStockAlerts();
}

function renderRecentOrders() {
  const tbody = document.getElementById('recentOrdersBody');
  const recent = AppState.transactions.slice().reverse().slice(0, 6);

  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-table-row">No orders yet.</td></tr>';
    return;
  }

  tbody.innerHTML = recent.map(t => `
    <tr>
      <td><code style="font-size:0.78rem;color:var(--grey-500)">${t.id}</code></td>
      <td>${t.customer}</td>
      <td>${t.amount.toLocaleString()} XAF</td>
      <td>${formatPaymentMethod(t.method)}</td>
      <td><span class="status-badge status-${t.status}">${t.status}</span></td>
    </tr>
  `).join('');
}

function renderLowStockAlerts() {
  const lowStockEl = document.getElementById('lowStockList');
  const lowStockItems = AppState.products.filter(p => p.stock <= 20 && p.stock > 0);
  const outOfStock = AppState.products.filter(p => p.stock <= 0);

  if (lowStockItems.length === 0 && outOfStock.length === 0) {
    lowStockEl.innerHTML = '<p class="empty-state-text">All products sufficiently stocked.</p>';
    return;
  }

  const allAlerts = [
    ...outOfStock.map(p => ({ ...p, urgency: 'out' })),
    ...lowStockItems.map(p => ({ ...p, urgency: 'low' })),
  ];

  lowStockEl.innerHTML = allAlerts.slice(0, 5).map(p => `
    <div class="low-stock-item">
      <span class="low-stock-name">${p.name.split(' ').slice(0, 3).join(' ')}</span>
      <span class="low-stock-qty">${p.stock <= 0 ? 'Out of Stock' : p.stock + ' remaining'}</span>
    </div>
  `).join('');
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventoryTableBody');
  renderInventoryRows(AppState.products, tbody);
}

function renderInventoryRows(products, tbody) {
  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-table-row">No products found.</td></tr>';
    return;
  }

  tbody.innerHTML = products.map(p => {
    const stockStatus = p.stock <= 0 ? 'out' : p.stock <= 15 ? 'low' : 'ok';
    const stockLabel = p.stock <= 0 ? 'Out of Stock' : p.stock <= 15 ? 'Low Stock' : 'In Stock';

    return `
      <tr>
        <td>${p.name}</td>
        <td>${formatCategory(p.category)}</td>
        <td>${p.price.toLocaleString()}</td>
        <td>${p.stock}</td>
        <td>
          <span class="stock-indicator stock-${stockStatus}">
            <div class="stock-dot"></div>
            ${stockLabel}
          </span>
        </td>
        <td>
          <button class="btn-edit-inv" onclick="editProductStock(${p.id})">Restock</button>
          <button class="btn-del-inv" onclick="deleteProduct(${p.id})">Remove</button>
        </td>
      </tr>
    `;
  }).join('');
}

function filterInventory() {
  const query = document.getElementById('inventorySearch').value.toLowerCase();
  const filtered = AppState.products.filter(p =>
    p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
  );
  renderInventoryRows(filtered, document.getElementById('inventoryTableBody'));
}

function editProductStock(productId) {
  const product = AppState.products.find(p => p.id === productId);
  if (!product) return;

  const newQty = prompt(`Restock "${product.name}"\nCurrent stock: ${product.stock}\n\nEnter units to add:`);
  if (newQty === null) return;

  const addQty = parseInt(newQty, 10);
  if (isNaN(addQty) || addQty < 0) {
    showToast('Invalid quantity entered.', 'error');
    return;
  }

  product.stock += addQty;
  persistData();
  renderInventoryTable();
  updateAdminDashboardKPIs();
  showToast(`${product.name.split(' ')[0]} restocked by ${addQty} units.`, 'success');
}

function deleteProduct(productId) {
  const product = AppState.products.find(p => p.id === productId);
  if (!product) return;

  if (!confirm(`Remove "${product.name}" from inventory? This action cannot be undone.`)) return;

  AppState.products = AppState.products.filter(p => p.id !== productId);
  persistData();
  renderInventoryTable();
  updateAdminDashboardKPIs();
  showToast('Product removed from inventory.', 'success');
}

function openAddProductModal() {
  document.getElementById('addProductModal').classList.remove('hidden');
}

function closeAddProductModal() {
  document.getElementById('addProductModal').classList.add('hidden');
  document.getElementById('newProductName').value = '';
  document.getElementById('newProductPrice').value = '';
  document.getElementById('newProductStock').value = '';
  document.getElementById('newProductDescription').value = '';
}

function addNewProduct() {
  const name = document.getElementById('newProductName').value.trim();
  const category = document.getElementById('newProductCategory').value;
  const price = parseInt(document.getElementById('newProductPrice').value, 10);
  const stock = parseInt(document.getElementById('newProductStock').value, 10);
  const description = document.getElementById('newProductDescription').value.trim();

  if (!name || isNaN(price) || isNaN(stock)) {
    showToast('Please fill all required fields.', 'error');
    return;
  }

  const newProduct = {
    id: Date.now(),
    name, category, price, stock,
    description: description || 'No description provided.',
    icon: name.charAt(0).toUpperCase(),
  };

  AppState.products.push(newProduct);
  persistData();
  renderInventoryTable();
  updateAdminDashboardKPIs();
  closeAddProductModal();
  showToast(name + ' added to inventory.', 'success');
}

function renderTransactionsTable() {
  const tbody = document.getElementById('transactionsTableBody');
  const transactions = AppState.transactions.slice().reverse();

  if (transactions.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-table-row">No transactions recorded.</td></tr>';
    return;
  }

  tbody.innerHTML = transactions.map(t => `
    <tr>
      <td><code style="font-size:0.75rem;color:var(--grey-500)">${t.id}</code></td>
      <td style="font-size:0.82rem">${t.date}</td>
      <td>${t.customer}</td>
      <td style="font-size:0.8rem;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.items}</td>
      <td><strong>${t.amount.toLocaleString()} XAF</strong></td>
      <td>${formatPaymentMethod(t.method)}</td>
      <td><span class="status-badge status-${t.status}">${t.status}</span></td>
    </tr>
  `).join('');
}

function updateAdminConsultationLog() {
  const tbody = document.getElementById('consultationLogsBody');
  if (!tbody) return;

  const logs = AppState.consultations.slice().reverse();

  if (logs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-table-row">No consultations recorded.</td></tr>';
    return;
  }

  tbody.innerHTML = logs.map(c => `
    <tr>
      <td style="font-size:0.82rem">${c.date}</td>
      <td>${c.symptoms}</td>
      <td>${c.ageGroup}</td>
      <td>${c.recommendations}</td>
      <td>${formatDuration(c.duration)}</td>
    </tr>
  `).join('');
}

function showAdminTab(tabId, linkEl) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  document.getElementById('admin-tab-' + tabId).classList.remove('hidden');
  linkEl.classList.add('active');

  const titles = { overview: 'Dashboard Overview', inventory: 'Inventory Management', transactions: 'Transactions', consultations: 'Consultation Logs' };
  document.getElementById('adminPageTitle').textContent = titles[tabId] || tabId;

  if (tabId === 'transactions') renderTransactionsTable();
  if (tabId === 'consultations') updateAdminConsultationLog();
  if (tabId === 'inventory') renderInventoryTable();
}

/* ======================================================
   SECTION 11: ADMIN AUTHENTICATION
   Mock admin login flow with session persistence
   ====================================================== */

function attemptAdminLogin() {
  const username = document.getElementById('adminUsername').value.trim();
  const password = document.getElementById('adminPassword').value;
  const errorEl = document.getElementById('loginError');

  if (username === AppState.adminCredentials.username && password === AppState.adminCredentials.password) {
    AppState.isAdminAuthenticated = true;
    sessionStorage.setItem('pharmaAdminAuth', 'true');
    document.getElementById('adminLoginModal').classList.add('hidden');
    errorEl.classList.add('hidden');
    showPage('admin');
  } else {
    errorEl.classList.remove('hidden');
    document.getElementById('adminPassword').value = '';
  }
}

function adminLogout() {
  AppState.isAdminAuthenticated = false;
  sessionStorage.removeItem('pharmaAdminAuth');
  showPage('landing');
  showToast('You have been logged out of the admin portal.', 'success');
}

function toggleAdminPass() {
  const input = document.getElementById('adminPassword');
  input.type = input.type === 'password' ? 'text' : 'password';
}

// Allow Enter key on admin login
document.getElementById('adminPassword').addEventListener('keydown', e => {
  if (e.key === 'Enter') attemptAdminLogin();
});

document.getElementById('adminUsername').addEventListener('keydown', e => {
  if (e.key === 'Enter') attemptAdminLogin();
});

/* ======================================================
   SECTION 12: LOCALSTORAGE PERSISTENCE
   Data persistence layer without a backend
   ====================================================== */

const STORAGE_KEY = 'pharmacare_data';

function persistData() {
  try {
    const data = {
      cart: AppState.cart,
      consultations: AppState.consultations,
      transactions: AppState.transactions,
      products: AppState.products,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('PharmaCare: Could not persist data to localStorage.', e);
  }
}

function loadPersistedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.cart) AppState.cart = data.cart;
    if (data.consultations) AppState.consultations = data.consultations;
    if (data.transactions) AppState.transactions = data.transactions;
    if (data.products && data.products.length > 0) AppState.products = data.products;
  } catch (e) {
    console.warn('PharmaCare: Could not load persisted data.', e);
  }
}

function loadProductsFromStorage() {
  if (AppState.products.length > 0) return AppState.products;
  return INITIAL_PRODUCTS;
}

/* ======================================================
   SECTION 13: UTILITY FUNCTIONS
   Helper functions used throughout the application
   ====================================================== */

function formatPaymentMethod(method) {
  const map = { mtn: 'MTN MoMo', orange: 'Orange Money', card: 'Virtual Card' };
  return map[method] || method;
}

function formatDuration(duration) {
  const map = {
    less24: '< 24 hours',
    '1to3days': '1-3 days',
    '3to7days': '3-7 days',
    over7days: '7+ days',
  };
  return map[duration] || duration;
}

function showToast(message, type) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast toast-' + (type || '');
  toast.classList.remove('hidden');

  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}

/* ======================================================
   SECTION 14: APPLICATION INITIALIZATION
   Bootstrap sequence on page load
   ====================================================== */

function initApp() {
  // Load any persisted data from previous session
  loadPersistedData();

  // Initialize products if none in storage
  if (AppState.products.length === 0) {
    AppState.products = INITIAL_PRODUCTS;
  }

  // Check for existing admin session
  if (sessionStorage.getItem('pharmaAdminAuth') === 'true') {
    AppState.isAdminAuthenticated = true;
  }

  // Update cart badge on load
  updateCartBadge();

  // Show landing page
  showPage('landing');

  // Initialize scroll reveal animations
  requestAnimationFrame(() => {
    initScrollReveal();
    // Trigger visible for elements already in view
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add('visible');
    });
  });

  // Render consultation symptom tags
  renderSymptomTags();

  // Restore any selected symptoms in history
  if (AppState.consultations.length > 0) {
    renderConsultationHistory();
  }

  console.log('%cPharmaCare v2.0.0 — Initialized Successfully', 'color:#059669;font-weight:bold;font-size:1rem;');
}

// Close modal on overlay click
document.getElementById('adminLoginModal').addEventListener('click', function(e) {
  if (e.target === this) this.classList.add('hidden');
});

document.getElementById('addProductModal').addEventListener('click', function(e) {
  if (e.target === this) closeAddProductModal();
});

document.getElementById('paymentSuccessModal').addEventListener('click', function(e) {
  if (e.target === this) closePaymentSuccess();
});

// Start the application
window.addEventListener('DOMContentLoaded', initApp);
