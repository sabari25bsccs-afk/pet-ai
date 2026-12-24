// ============================================================
// Step-by-Step Instructional SVG Diagrams
// ============================================================
// Each entry below is a simple inline vector drawing (SVG)
// displayed beside its step inside the emergency guides.
// Because they are built in code, they load instantly offline
// and stay sharp on any phone or computer screen.
// ============================================================

window.STEP_SVGS = {
  // ---- CHOKING ----
  choking_assess: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Assess pet breathing and coughing">
      <rect width="240" height="180" fill="#FDF8F3"/>
      <circle cx="120" cy="90" r="68" fill="#FEE2E2" opacity="0.55"/>
      <!-- Dog head silhouette -->
      <path d="M72 122 C65 92, 82 54, 120 54 C144 54, 162 66, 170 84 L188 92 C192 96, 188 108, 176 110 L158 112 C152 126, 138 134, 118 134 Z" fill="#D4A373" stroke="#78350F" stroke-width="3" stroke-linejoin="round"/>
      <path d="M92 56 C78 62, 68 82, 74 102 C82 96, 94 78, 98 58 Z" fill="#A47148" stroke="#78350F" stroke-width="2.5"/>
      <circle cx="136" cy="80" r="5" fill="#1C1917"/>
      <circle cx="138" cy="78" r="1.8" fill="#FFF"/>
      <ellipse cx="184" cy="94" rx="5.5" ry="4" fill="#1C1917"/>
      <!-- Airway check wave -->
      <path d="M196 96 Q208 88, 214 96 Q208 104, 196 96" fill="none" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      <path d="M204 82 Q218 82, 222 96 Q218 110, 204 110" fill="none" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
      <!-- Alert Badge -->
      <circle cx="62" cy="46" r="18" fill="#DC2626"/>
      <text x="62" y="52" text-anchor="middle" fill="#FFF" font-size="18" font-weight="800" font-family="system-ui">!</text>
      <text x="120" y="162" text-anchor="middle" fill="#57534E" font-size="12" font-weight="700" font-family="system-ui">Check: Coughing or Silent?</text>
    </svg>`,

  choking_mouth: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Look inside mouth and sweep visible object only">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <!-- Gentle open jaws -->
      <path d="M58 92 C66 56, 108 42, 146 58 L182 70 C186 76, 180 86, 168 88 L128 84 L128 106 L168 102 C180 104, 184 116, 174 122 L134 126 C92 132, 62 118, 58 92 Z" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <path d="M124 85 L168 88 L166 102 L124 106 Z" fill="#FCA5A5"/>
      <!-- Visible object -->
      <circle cx="152" cy="95" r="9" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
      <!-- Curved finger sweep arrow -->
      <path d="M188 74 C202 82, 200 104, 166 98" fill="none" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>
      <polygon points="160,97 170,92 169,103" fill="#0F766E"/>
      <!-- Magnifier lens ring -->
      <circle cx="152" cy="95" r="24" fill="none" stroke="#0F766E" stroke-width="3" stroke-dasharray="5 3"/>
      <text x="120" y="160" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Sweep ONLY if clearly visible</text>
    </svg>`,

  choking_backblows: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Firm pats between shoulder blades with head lower than chest">
      <rect width="240" height="180" fill="#FFFBEB"/>
      <!-- Tilted pet body (head slightly lower) -->
      <g transform="rotate(14 120 96)">
        <ellipse cx="122" cy="98" rx="46" ry="23" fill="#C49A6C" stroke="#78350F" stroke-width="3"/>
        <circle cx="72" cy="92" r="19" fill="#C49A6C" stroke="#78350F" stroke-width="3"/>
        <ellipse cx="52" cy="97" rx="9" ry="6" fill="#C49A6C" stroke="#78350F" stroke-width="2.5"/>
        <circle cx="67" cy="88" r="3" fill="#1C1917"/>
        <path d="M166 94 Q182 82, 186 90" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
        <rect x="86" y="114" width="10" height="26" rx="4" fill="#C49A6C" stroke="#78350F" stroke-width="2.5"/>
        <rect x="144" y="114" width="10" height="26" rx="4" fill="#C49A6C" stroke="#78350F" stroke-width="2.5"/>
      </g>
      <!-- Hand tapping between shoulder blades -->
      <path d="M108 32 L108 62" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
      <polygon points="108,70 100,56 116,56" fill="#DC2626"/>
      <rect x="92" y="18" width="32" height="18" rx="8" fill="#0F766E"/>
      <text x="120" y="162" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700" font-family="system-ui">4–5 firm pats between shoulders</text>
    </svg>`,

  choking_heimlich: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abdominal thrusts inward and upward behind rib cage">
      <rect width="240" height="180" fill="#FEF2F2"/>
      <!-- Standing dog silhouette -->
      <ellipse cx="126" cy="88" rx="52" ry="26" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <circle cx="72" cy="70" r="20" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <ellipse cx="52" cy="75" rx="9" ry="6" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <circle cx="67" cy="66" r="3" fill="#1C1917"/>
      <rect x="88" y="108" width="11" height="34" rx="4" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <rect x="152" y="108" width="11" height="34" rx="4" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <path d="M176 80 Q194 64, 196 76" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <!-- Dashed ribcage guide -->
      <path d="M106 64 C118 76, 120 100, 108 112" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="4 3"/>
      <!-- Upward/inward thrust arrows behind ribs -->
      <circle cx="126" cy="112" r="10" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M126 112 L106 88" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="100,81 114,85 104,95" fill="#DC2626"/>
      <text x="120" y="164" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700" font-family="system-ui">In &amp; Up just behind rib cage</text>
    </svg>`,

  choking_vet: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Call and transport to emergency vet">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <rect x="74" y="42" width="92" height="86" rx="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
      <rect x="110" y="60" width="20" height="50" rx="4" fill="#DC2626"/>
      <rect x="95" y="75" width="50" height="20" rx="4" fill="#DC2626"/>
      <circle cx="174" cy="52" r="20" fill="#0F766E"/>
      <path d="M167 47 c2 6 8 12 14 14 l3-4 l-5-3 l-2 2 c-3-1-5-3-6-6 l2-2 l-3-5 z" fill="#FFF"/>
      <text x="120" y="156" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Vet check even after clearing</text>
    </svg>`,

  // ---- SNAKE BITE ----
  snake_distance: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Move pet safely away from snake">
      <rect width="240" height="180" fill="#F4F9F7"/>
      <!-- Dashed safe barrier -->
      <line x1="120" y1="24" x2="120" y2="140" stroke="#DC2626" stroke-width="3" stroke-dasharray="6 5"/>
      <!-- Retreating snake -->
      <path d="M144 108 Q160 88, 176 108 T206 102" fill="none" stroke="#15803D" stroke-width="9" stroke-linecap="round"/>
      <circle cx="208" cy="100" r="6" fill="#15803D"/>
      <!-- Arrow pulling pet away -->
      <path d="M98 90 L44 90" stroke="#0F766E" stroke-width="5" stroke-linecap="round"/>
      <polygon points="34,90 50,81 50,99" fill="#0F766E"/>
      <circle cx="82" cy="90" r="14" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <text x="120" y="162" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Move away — do NOT catch snake</text>
    </svg>`,

  snake_calm: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Keep pet calm, still, and carry them">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <!-- Soft blanket -->
      <rect x="34" y="106" width="172" height="24" rx="12" fill="#99F6E4" stroke="#0F766E" stroke-width="2.5"/>
      <!-- Resting calm dog -->
      <ellipse cx="122" cy="94" rx="46" ry="20" fill="#C49A6C" stroke="#78350F" stroke-width="2.5"/>
      <circle cx="72" cy="88" r="16" fill="#C49A6C" stroke="#78350F" stroke-width="2.5"/>
      <path d="M64 88 Q68 92, 72 88" fill="none" stroke="#1C1917" stroke-width="2" stroke-linecap="round"/>
      <!-- Low heart rate calm badge -->
      <circle cx="176" cy="52" r="22" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <path d="M161 52 L169 52 L173 42 L178 62 L182 52 L191 52" fill="none" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="120" y="160" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Keep calm &amp; carry — no walking</text>
    </svg>`,

  snake_collar: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Remove tight collars before swelling starts">
      <rect width="240" height="180" fill="#FFFBEB"/>
      <!-- Neck silhouette -->
      <circle cx="120" cy="78" r="36" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <!-- Open collar pulled off -->
      <path d="M70 108 C92 128, 148 128, 170 108" fill="none" stroke="#DC2626" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 6"/>
      <path d="M174 108 L196 108" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>
      <polygon points="204,108 192,102 192,114" fill="#0F766E"/>
      <circle cx="120" cy="118" r="8" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
      <text x="120" y="160" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700" font-family="system-ui">Remove collars before swelling</text>
    </svg>`,

  snake_dont: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Do not cut, suck, ice, or apply tourniquet">
      <rect width="240" height="180" fill="#FEF2F2"/>
      <!-- Three crossed icons: knife, tourniquet, ice -->
      <g transform="translate(46,72)">
        <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DC2626" stroke-width="3"/>
        <path d="M-8 10 L10 -10" stroke="#57534E" stroke-width="4" stroke-linecap="round"/>
        <line x1="-17" y1="-17" x2="17" y2="17" stroke="#DC2626" stroke-width="4"/>
        <text x="0" y="42" text-anchor="middle" fill="#991B1B" font-size="10.5" font-weight="700" font-family="system-ui">No Cut</text>
      </g>
      <g transform="translate(120,72)">
        <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DC2626" stroke-width="3"/>
        <rect x="-12" y="-6" width="24" height="12" rx="6" fill="none" stroke="#57534E" stroke-width="3"/>
        <line x1="-17" y1="-17" x2="17" y2="17" stroke="#DC2626" stroke-width="4"/>
        <text x="0" y="42" text-anchor="middle" fill="#991B1B" font-size="10.5" font-weight="700" font-family="system-ui">No Tourniquet</text>
      </g>
      <g transform="translate(194,72)">
        <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#DC2626" stroke-width="3"/>
        <rect x="-9" y="-9" width="18" height="18" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
        <line x1="-17" y1="-17" x2="17" y2="17" stroke="#DC2626" stroke-width="4"/>
        <text x="0" y="42" text-anchor="middle" fill="#991B1B" font-size="10.5" font-weight="700" font-family="system-ui">No Ice</text>
      </g>
      <text x="120" y="156" text-anchor="middle" fill="#7F1D1D" font-size="12" font-weight="800" font-family="system-ui">Keep limb LOW &amp; rush for antivenom</text>
    </svg>`,

  // ---- HEAT STROKE ----
  heat_shade: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Move pet immediately into shade or air conditioning">
      <rect width="240" height="180" fill="#F0F9FF"/>
      <!-- Hot sun left -->
      <circle cx="48" cy="54" r="22" fill="#F59E0B"/>
      <line x1="82" y1="68" x2="132" y2="86" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
      <polygon points="140,89 126,90 130,78" fill="#0284C7"/>
      <!-- Cool shade roof right -->
      <path d="M132 54 L178 28 L224 54 Z" fill="#0F766E"/>
      <rect x="142" y="54" width="72" height="72" fill="#CCFBF1" stroke="#0F766E" stroke-width="2.5"/>
      <!-- Cool air lines -->
      <path d="M154 80 Q168 74, 180 80 T204 80" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M154 96 Q168 90, 180 96 T204 96" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>
      <text x="120" y="158" text-anchor="middle" fill="#0C4A6E" font-size="12" font-weight="700" font-family="system-ui">Move to shade / AC + airflow</text>
    </svg>`,

  heat_cool: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cool paws, belly, groin, and neck with lukewarm-cool water">
      <rect width="240" height="180" fill="#F0F9FF"/>
      <!-- Dog silhouette -->
      <ellipse cx="122" cy="88" rx="48" ry="24" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <circle cx="70" cy="70" r="19" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <rect x="86" y="106" width="10" height="30" rx="4" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <rect x="148" y="106" width="10" height="30" rx="4" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <!-- Highlighted cooling zones: neck, belly, paws -->
      <circle cx="88" cy="82" r="9" fill="#0EA5E9" opacity="0.8"/>
      <ellipse cx="122" cy="108" rx="22" ry="7" fill="#0EA5E9" opacity="0.8"/>
      <circle cx="91" cy="134" r="7" fill="#0EA5E9" opacity="0.8"/>
      <circle cx="153" cy="134" r="7" fill="#0EA5E9" opacity="0.8"/>
      <!-- Water drops -->
      <path d="M122 30 C114 44, 130 44, 122 30 Z" fill="#0284C7"/>
      <path d="M150 38 C143 50, 157 50, 150 38 Z" fill="#38BDF8"/>
      <path d="M96 36 C89 48, 103 48, 96 36 Z" fill="#38BDF8"/>
      <text x="120" y="164" text-anchor="middle" fill="#0C4A6E" font-size="12" font-weight="700" font-family="system-ui">Cool (NOT ice!) water on belly &amp; paws</text>
    </svg>`,

  heat_towels: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Change wet towels frequently and offer small sips of water">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <!-- Fan icon left -->
      <circle cx="62" cy="76" r="24" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <circle cx="62" cy="76" r="5" fill="#0F766E"/>
      <path d="M62 71 C54 56, 70 56, 62 71 M67 76 C82 68, 82 84, 67 76 M62 81 C70 96, 54 96, 62 81 M57 76 C42 84, 42 68, 57 76" fill="#5EEAD4" stroke="#0F766E" stroke-width="1.5"/>
      <!-- Water bowl right -->
      <path d="M138 92 L198 92 L190 120 L146 120 Z" fill="#0F766E"/>
      <ellipse cx="168" cy="92" rx="30" ry="7" fill="#38BDF8" stroke="#0F766E" stroke-width="2"/>
      <!-- Cycle refresh arrow -->
      <path d="M100 54 A22 22 0 1 1 100 94" fill="none" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
      <polygon points="104,48 94,54 104,60" fill="#0284C7"/>
      <text x="120" y="158" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Re-wet towels + small sips if alert</text>
    </svg>`,

  heat_stop: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thermometer target around 103 F / 39.4 C then vet check">
      <rect width="240" height="180" fill="#FFFBEB"/>
      <!-- Thermometer -->
      <rect x="64" y="28" width="24" height="84" rx="12" fill="#FFFFFF" stroke="#57534E" stroke-width="3"/>
      <circle cx="76" cy="116" r="20" fill="#DC2626" stroke="#57534E" stroke-width="3"/>
      <rect x="70" y="64" width="12" height="52" rx="6" fill="#DC2626"/>
      <line x1="94" y1="68" x2="112" y2="68" stroke="#0F766E" stroke-width="3"/>
      <text x="118" y="66" fill="#0F766E" font-size="14" font-weight="800" font-family="system-ui">103°F / 39.4°C</text>
      <text x="118" y="84" fill="#57534E" font-size="11.5" font-weight="600" font-family="system-ui">Stop active cooling here</text>
      <text x="118" y="102" fill="#92400E" font-size="11.5" font-weight="700" font-family="system-ui">&amp; go to vet immediately</text>
      <text x="120" y="162" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700" font-family="system-ui">Prevent shivering / hypothermia</text>
    </svg>`,

  // ---- POISONING ----
  poison_remove: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Remove pet from toxin and save packaging">
      <rect width="240" height="180" fill="#FEF2F2"/>
      <!-- Toxin bottle -->
      <rect x="148" y="54" width="44" height="66" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="3"/>
      <rect x="158" y="42" width="24" height="12" rx="3" fill="#DC2626"/>
      <text x="170" y="96" text-anchor="middle" fill="#DC2626" font-size="22" font-weight="900" font-family="system-ui">!</text>
      <!-- Camera / phone saving info -->
      <rect x="44" y="58" width="66" height="58" rx="10" fill="#0F766E"/>
      <circle cx="77" cy="87" r="14" fill="#FFFFFF"/>
      <circle cx="77" cy="87" r="8" fill="#0F766E"/>
      <path d="M116 86 L140 86" stroke="#0F766E" stroke-width="3" stroke-dasharray="4 3"/>
      <text x="120" y="158" text-anchor="middle" fill="#7F1D1D" font-size="12" font-weight="700" font-family="system-ui">Save label, wrapper or photo</text>
    </svg>`,

  poison_call: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Call vet or poison control first with weight and amount">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <rect x="52" y="34" width="136" height="98" rx="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
      <text x="120" y="60" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="800" font-family="system-ui">TELL THE VET:</text>
      <text x="72" y="82" fill="#1C1917" font-size="11.5" font-weight="700" font-family="system-ui">• What toxin?</text>
      <text x="72" y="100" fill="#1C1917" font-size="11.5" font-weight="700" font-family="system-ui">• How much &amp; when?</text>
      <text x="72" y="118" fill="#1C1917" font-size="11.5" font-weight="700" font-family="system-ui">• Pet weight &amp; age</text>
      <text x="120" y="160" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Call BEFORE doing anything else</text>
    </svg>`,

  poison_novomit: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Do not induce vomiting without vet approval">
      <rect width="240" height="180" fill="#FEF2F2"/>
      <circle cx="120" cy="80" r="46" fill="#FFFFFF" stroke="#DC2626" stroke-width="6"/>
      <line x1="88" y1="48" x2="152" y2="112" stroke="#DC2626" stroke-width="6"/>
      <text x="120" y="76" text-anchor="middle" fill="#1C1917" font-size="13" font-weight="800" font-family="system-ui">NO FORCED</text>
      <text x="120" y="94" text-anchor="middle" fill="#1C1917" font-size="13" font-weight="800" font-family="system-ui">VOMITING</text>
      <text x="120" y="154" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700" font-family="system-ui">Unless a vet explicitly instructs</text>
    </svg>`,

  poison_rinse: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rinse skin or paws gently with lukewarm water if contact toxin">
      <rect width="240" height="180" fill="#F0F9FF"/>
      <!-- Water stream -->
      <path d="M120 26 L120 82" stroke="#0284C7" stroke-width="10" stroke-linecap="round"/>
      <path d="M104 42 L100 74" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <path d="M136 42 L140 74" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <!-- Paw shape -->
      <circle cx="120" cy="112" r="22" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <circle cx="100" cy="88" r="8" fill="#D4A373" stroke="#78350F" stroke-width="2"/>
      <circle cx="120" cy="82" r="8" fill="#D4A373" stroke="#78350F" stroke-width="2"/>
      <circle cx="140" cy="88" r="8" fill="#D4A373" stroke="#78350F" stroke-width="2"/>
      <text x="120" y="160" text-anchor="middle" fill="#0C4A6E" font-size="12" font-weight="700" font-family="system-ui">Rinse fur/paws if chemical contact</text>
    </svg>`,

  // ---- WOUNDS & BLEEDING ----
  wound_protect: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stay calm and protect yourself from pain bites">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <!-- Shield icon -->
      <path d="M120 30 L170 48 L166 96 C162 120, 140 136, 120 144 C100 136, 78 120, 74 96 L70 48 Z" fill="#0F766E" stroke="#115E59" stroke-width="3"/>
      <path d="M100 88 L114 102 L142 72" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="120" y="165" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Stay calm &amp; guard from pain bites</text>
    </svg>`,

  wound_pressure: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Apply firm continuous direct pressure with clean gauze">
      <rect width="240" height="180" fill="#FEF2F2"/>
      <!-- Limb -->
      <rect x="38" y="96" width="164" height="32" rx="16" fill="#D4A373" stroke="#78350F" stroke-width="3"/>
      <!-- Clean gauze pad -->
      <rect x="86" y="74" width="68" height="28" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
      <!-- Downward steady pressure arrows -->
      <path d="M104 34 L104 62" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
      <polygon points="104,70 96,56 112,56" fill="#DC2626"/>
      <path d="M136 34 L136 62" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
      <polygon points="136,70 128,56 144,56" fill="#DC2626"/>
      <text x="120" y="158" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700" font-family="system-ui">Hold firm pressure 3–5 min (no peek!)</text>
    </svg>`,

  wound_stack: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Add fresh pad on top without removing soaked pad">
      <rect width="240" height="180" fill="#FFFBEB"/>
      <rect x="44" y="108" width="152" height="24" rx="12" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <!-- Bottom pad (spotted) -->
      <rect x="82" y="88" width="76" height="20" rx="5" fill="#FECACA" stroke="#DC2626" stroke-width="2"/>
      <!-- New clean pad stacked on top -->
      <rect x="82" y="54" width="76" height="22" rx="5" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
      <path d="M120 26 L120 46" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>
      <polygon points="120,52 112,42 128,42" fill="#0F766E"/>
      <text x="120" y="158" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700" font-family="system-ui">Stack NEW pad — keep bottom pad</text>
    </svg>`,

  wound_bandage: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wrap bandage snugly so two fingers fit underneath">
      <rect width="240" height="180" fill="#F0FDFA"/>
      <!-- Bandaged paw -->
      <rect x="78" y="42" width="44" height="84" rx="14" fill="#D4A373" stroke="#78350F" stroke-width="2.5"/>
      <rect x="75" y="64" width="50" height="42" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
      <line x1="76" y1="78" x2="124" y2="70" stroke="#99F6E4" stroke-width="5"/>
      <line x1="76" y1="94" x2="124" y2="86" stroke="#99F6E4" stroke-width="5"/>
      <!-- 2-finger check badge -->
      <circle cx="172" cy="84" r="28" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <text x="172" y="81" text-anchor="middle" fill="#0F766E" font-size="18" font-weight="900" font-family="system-ui">2</text>
      <text x="172" y="98" text-anchor="middle" fill="#115E59" font-size="9.5" font-weight="700" font-family="system-ui">FINGERS</text>
      <text x="120" y="158" text-anchor="middle" fill="#115E59" font-size="12" font-weight="700" font-family="system-ui">Snug wrap — toes stay warm</text>
    </svg>`
};
