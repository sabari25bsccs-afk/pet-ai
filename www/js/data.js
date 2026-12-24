// ============================================================
// Pet & Animal Care — Emergency Content & Reference Data
// ============================================================
// Edit this file to update guide text, add new emergencies,
// update poison control numbers, or change first-aid kit items.
//
// Sections:
//   - guides:        The 5 emergency guides (steps, DO/DO NOT, red flags)
//   - triageOptions: Quick Symptom Checker buttons
//   - helplines:     Verified poison control phone numbers by country
//   - firstAidKit:   Checklist items for the Kit page
// ============================================================

window.PET_CARE_DATA = {
  guides: [
    {
      id: 'choking',
      title: 'Choking',
      severity: 'critical',
      severityLabel: 'Critical',
      timeBadge: 'Act in seconds',
      speciesNote: 'dog-cat',
      summary: 'Airway blockage from food, bones, toys, or small objects. Clear safely without pushing deeper.',
      image: './assets/choking.jpg',
      keywords: ['choke', 'choking', 'gagging', 'coughing', 'pawing mouth', 'bone', 'toy', 'stuck', 'breath', 'blue gums', 'airway'],
      warningBanner: 'If your pet is coughing strongly and still breathing, stay calm and go straight to a vet — do NOT put fingers into a panicked animal’s mouth.',
      steps: {
        dog: [
          {
            title: 'Assess Breathing Immediately',
            text: 'Check whether your dog is coughing air out or silent/gasping with blue-tinged gums or pawing at the mouth. Call someone to dial the vet while you act.',
            tip: 'Loud gagging or coughing = partial airway (let them cough). Silent distress or collapse = complete blockage — act now.',
            svg: 'choking_assess'
          },
          {
            title: 'Look Inside the Mouth Carefully',
            text: 'Gently open the jaw with both hands. Look toward the back of the throat. ONLY sweep out an object you can clearly see and grasp with flat fingers or blunt tweezers.',
            tip: 'Never poke blindly down the throat — that can shove the object deeper or cause a bite.',
            svg: 'choking_mouth'
          },
          {
            title: 'Firm Back Blows (Small–Medium Dogs)',
            text: 'Hold a small dog along your forearm or kneel beside a medium dog with head slightly lower than the hips. Give 4–5 firm pats squarely between the shoulder blades using the heel of your hand.',
            tip: 'Re-check the mouth after every set to see if the object popped loose.',
            svg: 'choking_backblows'
          },
          {
            title: 'Abdominal Thrusts (Heimlich Maneuver)',
            text: 'Place hands just behind the last rib (soft hollow of belly). Small dogs: use 2–3 fingers gently. Large dogs: stand behind or lay on their side and press briskly inward and upward 4–5 times.',
            tip: 'Adjust force strictly to body size to avoid bruising ribs or spleen.',
            svg: 'choking_heimlich'
          },
          {
            title: 'Re-check & Visit Vet Immediately',
            text: 'Open the mouth and remove any loosened object. Even once breathing resumes normally, take your dog to a vet promptly to check for airway swelling, cracked teeth, or aspiration.',
            tip: 'If unconscious and not breathing, transport straight to an emergency vet while giving rescue breaths (1 breath every 4–5 seconds).',
            svg: 'choking_vet'
          }
        ],
        cat: [
          {
            title: 'Check Airway & Calm the Cat',
            text: 'Cats panic intensely when choking. Wrap gently in a towel if safe so you are protected from scratches. Look for silent gagging, extended neck, blue gums, or open-mouth distress.',
            tip: 'If the cat is coughing and getting air, transport directly to a vet without forcing the mouth open.',
            svg: 'choking_assess'
          },
          {
            title: 'Inspect Mouth — Sweep Only If Seen',
            text: 'Gently tilt the head back and open the jaw. Remove string, plastic, or food ONLY if clearly visible and loose. If a string hangs down the throat, do NOT yank it.',
            tip: 'Pulling swallowed string/thread can slice delicate intestines — leave embedded string for a vet!',
            svg: 'choking_mouth'
          },
          {
            title: 'Gentle Gravity Hold & Shoulder Pats',
            text: 'Support your cat’s chest firmly along your forearm with the head tilted slightly downward. Deliver 4–5 firm but gentle pats between the shoulder blades with two fingers or your palm heel.',
            tip: 'Keep your cat’s spine straight and supported during gravity positioning.',
            svg: 'choking_backblows'
          },
          {
            title: 'Gentle Two-Finger Abdominal Thrusts',
            text: 'Using ONLY 2–3 fingers (never a fist on a cat!), press gently inward and upward just behind the rib cage 4–5 times. Pause immediately to inspect the mouth for the dislodged item.',
            tip: 'Cats have delicate rib cages — gentle controlled pressure is essential.',
            svg: 'choking_heimlich'
          },
          {
            title: 'Immediate Emergency Vet Exam',
            text: 'Even after clearing the obstruction, go to an emergency vet. Cats can develop dangerous airway swelling or fluid buildup hours after a choking event.',
            tip: 'Keep the cat warm in a quiet carrier on the way.',
            svg: 'choking_vet'
          }
        ]
      },
      dos: [
        'Keep the pet’s head slightly lower than the hips during back blows',
        'Sweep sideways ONLY if you clearly see the object',
        'Match thrust force carefully to your pet’s weight',
        'Get a vet check even after the object comes out'
      ],
      donts: [
        'Do NOT shove fingers blindly down the throat',
        'Do NOT yank string, yarn, or tinsel hanging out of the mouth/rear',
        'Do NOT use a full fist on cats or toy-breed dogs',
        'Do NOT wait at home if gums turn pale, gray, or blue'
      ],
      redFlags: [
        'Blue, gray, or very pale gums or tongue',
        'Collapse, extreme weakness, or unconsciousness',
        'Unable to make any sound while gasping for air',
        'Heavy wheezing or wet cough after the object is cleared'
      ]
    },
    {
      id: 'snake-bite',
      title: 'Snake Bites',
      severity: 'critical',
      severityLabel: 'Critical',
      timeBadge: 'Urgent antivenom',
      speciesNote: 'all',
      summary: 'Keep pet calm and still, remove collars before swelling, and rush to a vet for antivenom assessment.',
      image: './assets/snake-bite.jpg',
      keywords: ['snake', 'snakebite', 'bite', 'venom', 'fang', 'cobra', 'viper', 'rattlesnake', 'swelling', 'leg', 'puncture'],
      warningBanner: 'Treat EVERY snake bite as potentially venomous until a veterinarian confirms otherwise. Calm stillness slows venom spread — running spreads it fast.',
      steps: {
        all: [
          {
            title: 'Move Pet Safely Away From the Snake',
            text: 'Call or carry your pet away from the area immediately to prevent a second bite. Note the time of the bite.',
            tip: 'Do NOT try to catch, corner, or kill the snake. Only take a zoomed photo from a safe distance if it stays visible.',
            svg: 'snake_distance'
          },
          {
            title: 'Keep Your Pet Calm, Still & Carried',
            text: 'Movement raises heart rate and pumps venom faster. Keep your voice quiet and steady. Carry your pet (or use a blanket stretcher) to the car instead of letting them walk.',
            tip: 'Even large dogs should be assisted into the vehicle gently with minimal exertion.',
            svg: 'snake_calm'
          },
          {
            title: 'Remove Collars & Tight Gear Before Swelling',
            text: 'Bites often happen on the face, nose, neck, or paws. Immediately remove collars, harnesses, bandages, or tight tags before rapid swelling restricts breathing or blood flow.',
            tip: 'If a limb is bitten, keep it at or slightly below heart level while transporting.',
            svg: 'snake_collar'
          },
          {
            title: 'Avoid Harmful First-Aid Myths',
            text: 'Do NOT cut the wound, suck out venom, apply ice, rub herbs/chemicals, or wrap a tourniquet. These worsen tissue death and delay lifesaving vet care.',
            tip: 'Never give human painkillers (ibuprofen, aspirin, paracetamol/acetaminophen) — they are toxic and thin blood.',
            svg: 'snake_dont'
          },
          {
            title: 'Call Ahead & Rush to Nearest Emergency Vet',
            text: 'Have someone call the emergency vet while you drive so the clinic can prepare antivenom, IV fluids, and airway monitoring before you arrive.',
            tip: 'Dry bites can still look mild for hours before severe signs appear — always get checked right away.',
            svg: 'choking_vet'
          }
        ]
      },
      dos: [
        'Note the exact time the bite happened',
        'Carry your pet and keep them quiet and warm',
        'Remove collars and harnesses immediately',
        'Call ahead so the vet can confirm antivenom stock'
      ],
      donts: [
        'Do NOT cut the fang marks or try to suck venom out',
        'Do NOT apply a tight tourniquet or ice pack',
        'Do NOT try to catch or kill the snake (you may be bitten too)',
        'Do NOT give human pain medication or alcohol'
      ],
      redFlags: [
        'Rapid swelling around the face, muzzle, neck, or leg',
        'Sudden collapse, wobbling, or paralysis',
        'Excessive drooling, vomiting, or dilated pupils',
        'Labored breathing or pale/bleeding gums'
      ]
    },
    {
      id: 'heat-stroke',
      title: 'Heat Stroke',
      severity: 'critical',
      severityLabel: 'Critical',
      timeBadge: 'Cool safely now',
      speciesNote: 'all',
      summary: 'Dangerous overheating. Cool gradually with lukewarm-cool water (never ice!) and rush to the vet.',
      image: './assets/heat-stroke.svg',
      keywords: ['heat', 'heatstroke', 'hot', 'overheat', 'panting', 'drool', 'sun', 'car', 'collapse', 'red gums', 'temperature'],
      warningBanner: 'NEVER use ice water or ice packs! Extreme cold clamps skin blood vessels shut, trapping deadly heat inside organs and triggering shock.',
      steps: {
        all: [
          {
            title: 'Move Immediately to Shade or AC',
            text: 'Get your pet out of direct sun, hot pavement, or parked cars right away. Place them in air conditioning or a breezy shaded area on a cool tile floor.',
            tip: 'Remove any harness, sweater, or muzzle immediately so they can pant freely.',
            svg: 'heat_shade'
          },
          {
            title: 'Cool With Lukewarm-to-Cool Water (NOT Ice)',
            text: 'Wet paws, belly, groin, armpits, and neck thoroughly with cool/tepid tap water. Use gentle airflow from a fan or open car window to help evaporation pull heat away.',
            tip: 'Avoid pouring water into the face or mouth where a dizzy pet could inhale it.',
            svg: 'heat_cool',
            timer: { seconds: 300, label: '5-min cooling check timer' }
          },
          {
            title: 'Swap Wet Towels Frequently + Small Sips',
            text: 'If using wet cloths, swap and re-wet them every 1–2 minutes — warm trapped towels act like insulation! Offer small sips of cool water ONLY if alert and able to swallow.',
            tip: 'Never force water down an unresponsive or vomiting pet’s throat.',
            svg: 'heat_towels'
          },
          {
            title: 'Stop Active Cooling at 103°F (39.4°C) & Go to Vet',
            text: 'Stop pouring water once a rectal pet thermometer reads ~103°F (39.4°C), or after ~10–15 minutes once frantic panting slows, to prevent rebound hypothermia. Drive straight to the vet.',
            tip: 'Internal organ damage can develop hours later even if your pet seems to perk up!',
            svg: 'heat_stop'
          }
        ]
      },
      dos: [
        'Use cool/lukewarm running water and steady airflow (fan/AC)',
        'Focus cooling on groin, belly, armpits, neck, and paw pads',
        'Re-wet towels every 1–2 minutes so heat can escape',
        'Always follow up at a vet clinic the same day'
      ],
      donts: [
        'Do NOT plunge your pet into ice water or cover in ice packs',
        'Do NOT leave a heavy wet towel draped without re-wetting it',
        'Do NOT force drinking water into a stumbling or panting mouth',
        'Do NOT skip the vet just because panting slows down'
      ],
      redFlags: [
        'Bright red, brick-red, or purple gums and tongue',
        'Thick sticky drool, vomiting, or bloody diarrhea',
        'Staggering, confusion, seizures, or collapse',
        'Rapid heart rate or unconsciousness'
      ]
    },
    {
      id: 'poisoning',
      title: 'Poisoning',
      severity: 'urgent',
      severityLabel: 'Urgent',
      timeBadge: 'Call vet first',
      speciesNote: 'dog-cat',
      summary: 'Swallowed toxins, plants, meds, or cleaners. Save the packaging and call a vet BEFORE inducing vomiting.',
      image: './assets/poisoning.jpg',
      keywords: ['poison', 'toxic', 'chocolate', 'lily', 'lilies', 'xylitol', 'gum', 'grape', 'raisin', 'onion', 'garlic', 'rat bait', 'bleach', 'cleaner', 'medicine', 'ibuprofen', 'paracetamol', 'vomit', 'seizure'],
      warningBanner: 'NEVER induce vomiting unless a veterinarian explicitly tells you to! Caustic chemicals burn twice coming back up, and drowsy pets can choke.',
      commonToxins: [
        { name: 'Lilies (All Parts & Pollen)', tag: 'Fatal to Cats', desc: 'Even licking pollen off fur causes rapid kidney failure in cats.' },
        { name: 'Chocolate & Caffeine', tag: 'Dogs & Cats', desc: 'Dark/baking chocolate is most dangerous; causes tremors & heart racing.' },
        { name: 'Xylitol (Sugar-Free Gum/Mints)', tag: 'Severe · Dogs', desc: 'Causes life-threatening blood sugar drop & liver failure fast.' },
        { name: 'Grapes, Raisins & Currants', tag: 'Kidney Risk', desc: 'Even small amounts can trigger acute kidney failure in dogs.' },
        { name: 'Human Pain Meds', tag: 'Ibuprofen / Paracetamol', desc: 'Paracetamol is deadly to cats; NSAIDs cause stomach ulcers & kidney injury.' },
        { name: 'Rat Bait & Antifreeze', tag: 'Extreme Emergency', desc: 'Causes internal bleeding, seizures, or fatal kidney damage.' },
        { name: 'Onions, Garlic & Chives', tag: 'Toxic', desc: 'Damages red blood cells (anemia) in both dogs and cats.' },
        { name: 'Bleach / Drain Cleaners', tag: 'Do NOT Induce Vomit', desc: 'Causes severe chemical burns to mouth, throat, and stomach.' }
      ],
      steps: {
        dog: [
          {
            title: 'Remove From Source & Save Evidence',
            text: 'Immediately move your dog away from the toxin. Wearing gloves if chemical, grab the container, wrapper, plant cutting, or a clear photo of the ingredients label.',
            tip: 'If they already vomited, snap a quick photo or bring a small sealed sample to the vet.',
            svg: 'poison_remove'
          },
          {
            title: 'Call Vet or Poison Control FIRST',
            text: 'Give calm, clear facts: WHAT was eaten, estimated HOW MUCH, WHEN it happened, and your dog’s approximate weight and age.',
            tip: 'Use the Vets tab below for one-tap regional poison control hotlines.',
            svg: 'poison_call'
          },
          {
            title: 'Do NOT Induce Vomiting on Your Own',
            text: 'Wait for explicit veterinary instruction. NEVER induce vomiting for bleach, acids, oils, sharp objects, or if your dog is drowsy, trembling, seizing, or unconscious.',
            tip: 'Home remedies like salt water or mustard can cause dangerous salt poisoning.',
            svg: 'poison_novomit'
          },
          {
            title: 'Rinse Fur or Paws If Contact Exposure',
            text: 'If liquid cleaner, oil, or toxic powder got on the coat or paws, rinse gently with lukewarm running water and mild pet soap so they don’t lick more off.',
            tip: 'Wear gloves to protect your own hands during rinsing.',
            svg: 'poison_rinse'
          },
          {
            title: 'Transport Immediately With Packaging',
            text: 'Bring the original package/plant straight to the emergency vet. Early treatment (like activated charcoal or IV fluids) dramatically improves survival.',
            tip: 'Do not wait for symptoms — toxins like xylitol and antifreeze act silently before crisis.',
            svg: 'choking_vet'
          }
        ],
        cat: [
          {
            title: 'Isolate Cat & Identify Toxin (Check Lilies!)',
            text: 'Move your cat to a safe room. Save the package, flea medication tube, or plant stem. Cats are uniquely sensitive to lilies, essential oils, paracetamol, and dog flea meds (permethrin).',
            tip: 'Even tiny drops of lily vase water or pollen brushed onto fur are life-threatening emergencies!',
            svg: 'poison_remove'
          },
          {
            title: 'Call Vet / Poison Hotline Immediately',
            text: 'Report the exact product name/concentration, when exposure occurred, and your cat’s weight.',
            tip: 'Do not give milk, oil, or home remedies — milk can speed absorption of fat-soluble toxins.',
            svg: 'poison_call'
          },
          {
            title: 'NEVER Force Vomiting in a Cat',
            text: 'Common dog vomiting methods (like hydrogen peroxide) can cause severe ulceration and fatal bleeding in cats. Wait strictly for a veterinarian.',
            tip: 'Take them in directly even if they look completely normal right now.',
            svg: 'poison_novomit'
          },
          {
            title: 'Wash Pollen or Topical Toxins Off Fur',
            text: 'If lily pollen, essential oil, or wrong flea medication touched your cat’s fur, gently wash the area with lukewarm water and mild dish soap (to strip oils) so they stop grooming it.',
            tip: 'Wrap in a warm towel afterward so they don’t get chilled on the ride.',
            svg: 'poison_rinse'
          },
          {
            title: 'Rush to Emergency Vet With the Label',
            text: 'Early IV fluid support saves kidneys and reverses many toxicities before permanent organ damage occurs.',
            tip: 'Bring the exact medication box or plant photo with you.',
            svg: 'choking_vet'
          }
        ]
      },
      dos: [
        'Keep the original packaging, ingredient list, or plant sample',
        'Note approximate amount swallowed and time of exposure',
        'Wash off external toxins (pollen, cleaners, wrong flea drops)',
        'Seek care early — waiting for symptoms reduces treatment options'
      ],
      donts: [
        'Do NOT give salt water, milk, oil, or home antidotes',
        'Do NOT induce vomiting without a vet’s direct instruction',
        'Do NOT use dog flea treatments (permethrin) on cats',
        'Do NOT “wait and see” after lily, xylitol, or rat bait exposure'
      ],
      redFlags: [
        'Tremors, muscle twitching, staggering, or seizures',
        'Severe drooling, foaming mouth, or repeated vomiting',
        'Extreme lethargy, collapse, or pale/yellow gums',
        'Swollen face, mouth burns, or difficulty breathing'
      ]
    },
    {
      id: 'wounds',
      title: 'Wounds & Bleeding',
      severity: 'urgent',
      severityLabel: 'Urgent',
      timeBadge: 'Control bleeding',
      speciesNote: 'all',
      summary: 'Apply firm steady pressure with clean gauze, stack fresh pads without peeling, and wrap snugly.',
      image: './assets/wounds.jpg',
      keywords: ['wound', 'bleeding', 'blood', 'cut', 'paw', 'gash', 'bite wound', 'nail', 'scrape', 'puncture', 'bandage', 'glass', 'stick'],
      warningBanner: 'DO NOT pull out deeply embedded objects (sticks, glass, hooks)! Pulling can restart massive bleeding — stabilize gently around them and let a vet remove safely.',
      steps: {
        all: [
          {
            title: 'Stay Calm & Protect Yourself From Bites',
            text: 'Even loving pets can snap when in sudden pain. Speak softly and handle gently. For conscious, non-vomiting dogs breathing normally, a loose soft gauze muzzle adds safety.',
            tip: 'Never muzzle a cat, a vomiting pet, or any short-nosed/panting animal.',
            svg: 'wound_protect'
          },
          {
            title: 'Apply Firm Direct Pressure (3–5 Full Minutes)',
            text: 'Cover the wound with sterile gauze or a clean lint-free cloth and press firmly and continuously for at least 3–5 minutes without lifting to peek.',
            tip: 'Use the built-in countdown timer below to hold steady enough time for clots to form.',
            svg: 'wound_pressure',
            timer: { seconds: 180, label: '3-min direct pressure timer' }
          },
          {
            title: 'If It Soaks Through, Stack a New Pad on Top',
            text: 'If blood saturates the first pad, place another clean pad directly ON TOP and keep pressing. Do NOT peel off the bottom pad — peeling tears fragile new clots.',
            tip: 'If bleeding is on a limb without a fracture, gently elevating the leg helps slow flow.',
            svg: 'wound_stack'
          },
          {
            title: 'Clean Minor Scrapes & Bandage Snugly',
            text: 'Once bleeding slows on minor cuts, gently flush debris with sterile saline or lukewarm clean water. Wrap snugly (not tight!) — you should easily slip 2 fingers beneath the bandage.',
            tip: 'Check toes every hour to make sure they stay warm and unswollen.',
            svg: 'wound_bandage'
          },
          {
            title: 'Get Prompt Vet Care for Serious Wounds',
            text: 'Visit a vet right away for heavy/spurting bleeding, deep cuts, gaping flaps, puncture/bite wounds (high hidden infection risk), or wounds near eyes, chest, or belly.',
            tip: 'Prevent licking with a protective cone or clean sock until a vet examines it.',
            svg: 'choking_vet'
          }
        ]
      },
      dos: [
        'Press firmly with clean gauze for a full 3–5 minutes uninterrupted',
        'Stack fresh gauze on top if the first layer soaks through',
        'Use sterile saline or lukewarm water for minor surface scrapes',
        'Ensure bandages pass the easy 2-finger snugness check'
      ],
      donts: [
        'Do NOT pull out deeply embedded sticks, glass, or metal',
        'Do NOT repeatedly lift the gauze to check if bleeding stopped',
        'Do NOT apply tight rubber bands or tourniquets',
        'Do NOT pour harsh alcohol or strong peroxide into deep wounds'
      ],
      redFlags: [
        'Spurting bright-red blood or bleeding lasting over 5–10 minutes',
        'Pale white gums, cold paws, weakness, or rapid weak pulse (shock)',
        'Deep animal bite punctures, chest/belly wounds, or eye injuries',
        'Swelling, foul smell, heat, or pus appearing hours/days later'
      ]
    }
  ],

  triageOptions: [
    { symptom: 'Gagging, silent gasping, pawing mouth, blue gums', guideId: 'choking', label: 'Open Choking Guide' },
    { symptom: 'Sudden swollen muzzle/leg, puncture marks after yard/walk', guideId: 'snake-bite', label: 'Open Snake Bite Guide' },
    { symptom: 'Heavy frantic panting, bright red gums, wobbling in heat', guideId: 'heat-stroke', label: 'Open Heat Stroke Guide' },
    { symptom: 'Ate chocolate/gum/lilies/meds, sudden tremors or vomiting', guideId: 'poisoning', label: 'Open Poisoning Guide' },
    { symptom: 'Active bleeding, torn paw pad, cut, or animal bite wound', guideId: 'wounds', label: 'Open Wounds Guide' },
    { symptom: 'Unconscious, collapsing, or unsure what happened', guideId: 'vets', label: 'Call Nearest Vet Now' }
  ],

  // Verified official poison control & emergency helpline reference lines
  helplines: {
    IN: {
      country: 'India',
      lines: [
        { name: 'CMC Vellore Poisons Info Centre', phone: '18004251213', display: '1800 425 1213', note: '24/7 Toll-free toxicology guidance (human & animal).' },
        { name: 'AIIMS National Poisons Info Centre', phone: '1800116117', display: '1800 116 117', note: 'Toll-free emergency toxicology guidance (also 011-2658 9391).' }
      ]
    },
    US: {
      country: 'United States',
      lines: [
        { name: 'ASPCA Animal Poison Control', phone: '8884264435', display: '(888) 426-4435', note: '24/7 vet toxicologists (consultation fee may apply).' },
        { name: 'Pet Poison Helpline', phone: '8557647661', display: '(855) 764-7661', note: '24/7 emergency hotline (consultation fee applies).' }
      ]
    },
    CA: {
      country: 'Canada',
      lines: [
        { name: 'Pet Poison Helpline', phone: '18557647661', display: '1-855-764-7661', note: '24/7 veterinary toxicology line (fee applies).' },
        { name: 'ASPCA Animal Poison Control', phone: '18884264435', display: '1-888-426-4435', note: '24/7 North America coverage (fee may apply).' }
      ]
    },
    UK: {
      country: 'United Kingdom',
      lines: [
        { name: 'Animal PoisonLine (VPIS)', phone: '01202509000', display: '01202 509000', note: '24/7 pet owner triage line (triage fee applies per case).' }
      ]
    },
    AU: {
      country: 'Australia',
      lines: [
        { name: 'Animal Poisons Helpline', phone: '1300869738', display: '1300 869 738', note: '24/7 helpline (free standard hours; after-hours fee applies).' }
      ]
    }
  },

  firstAidKit: [
    'Sterile non-stick gauze pads (various sizes)',
    'Self-adhesive cohesive pet wrap (vet wrap)',
    'Sterile saline solution (0.9%) for rinsing eyes & wounds',
    'Blunt-tipped bandage scissors & fine tweezers',
    'Digital rectal pet thermometer + water-based lubricant',
    'Clean lightweight towel & instant cooling cloth',
    'Disposable nitrile gloves (protect yourself & wounds)',
    'Soft strip of gauze/fabric (emergency dog muzzle)',
    'Oral syringe (for flushing wounds or giving prescribed fluids)',
    'Printed copy of your vet’s phone number & vaccination card'
  ]
};
