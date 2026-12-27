interface UniqueCardArtProps {
  visualKey: string;
  label: string;
  className?: string;
}

/**
 * Distinct, domain-accurate inline SVG scenes for cards beyond the 12 generated local photographs.
 * Zero external requests, zero broken images, strictly gender-accurate for boys vs girls hostels.
 */
export function UniqueCardArt({
  visualKey,
  label,
  className = "",
}: UniqueCardArtProps) {
  const renderScene = () => {
    switch (visualKey) {
      // --- ROOMS (each with unique palette & interior layout) ---
      case "room-rk-arera":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#EFF6FF" />
            <rect y="215" width="400" height="85" fill="#DBEAFE" />
            <rect x="42" y="45" width="108" height="92" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="4" />
            <line x1="96" y1="45" x2="96" y2="137" stroke="#93C5FD" strokeWidth="3" />
            <line x1="42" y1="91" x2="150" y2="91" stroke="#93C5FD" strokeWidth="3" />
            <circle cx="118" cy="70" r="14" fill="#FDE68A" />
            {/* Cozy bed */}
            <rect x="34" y="166" width="160" height="62" rx="6" fill="#1E3A5F" />
            <rect x="34" y="152" width="160" height="38" rx="6" fill="#60A5FA" />
            <rect x="44" y="146" width="42" height="18" rx="6" fill="#FFFFFF" />
            {/* Compact kitchenette counter */}
            <rect x="236" y="148" width="132" height="80" rx="6" fill="#E2E8F0" />
            <rect x="232" y="140" width="140" height="12" rx="3" fill="#475569" />
            <rect x="255" y="114" width="38" height="26" rx="3" fill="#94A3B8" />
            <rect x="315" y="118" width="22" height="22" rx="11" fill="#38BDF8" />
            <rect x="242" y="54" width="116" height="28" rx="4" fill="#CBD5E1" />
          </svg>
        );
      case "room-shared-indrapuri":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F0FDF4" />
            <rect y="218" width="400" height="82" fill="#DCFCE7" />
            {/* Twin single beds */}
            <rect x="28" y="165" width="122" height="60" rx="5" fill="#14532D" />
            <rect x="28" y="152" width="122" height="36" rx="5" fill="#34D399" />
            <rect x="36" y="145" width="36" height="16" rx="5" fill="#FFFFFF" />
            <rect x="250" y="165" width="122" height="60" rx="5" fill="#14532D" />
            <rect x="250" y="152" width="122" height="36" rx="5" fill="#2DD4BF" />
            <rect x="328" y="145" width="36" height="16" rx="5" fill="#FFFFFF" />
            {/* Center window & desk */}
            <rect x="160" y="42" width="80" height="90" rx="5" fill="#E0F2FE" stroke="#6EE7B7" strokeWidth="4" />
            <rect x="162" y="164" width="76" height="8" rx="2" fill="#78350F" />
            <rect x="172" y="172" width="6" height="50" fill="#78350F" />
            <rect x="222" y="172" width="6" height="50" fill="#78350F" />
            <circle cx="200" cy="24" r="6" fill="#FBBF24" />
            <line x1="200" y1="0" x2="200" y2="20" stroke="#94A3B8" strokeWidth="2" />
          </svg>
        );
      case "room-bhk-kolar":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FFF7ED" />
            <rect y="220" width="400" height="80" fill="#FFEDD5" />
            {/* Balcony glass door */}
            <rect x="240" y="40" width="126" height="180" rx="6" fill="#E0F2FE" stroke="#FDBA74" strokeWidth="4" />
            <line x1="303" y1="40" x2="303" y2="220" stroke="#FDBA74" strokeWidth="3" />
            <circle cx="332" cy="88" r="16" fill="#FDE047" />
            {/* Minimal sofa */}
            <rect x="38" y="164" width="166" height="56" rx="10" fill="#9A3412" />
            <rect x="46" y="148" width="150" height="38" rx="8" fill="#EA580C" />
            <rect x="64" y="152" width="38" height="24" rx="5" fill="#FED7AA" />
            <rect x="138" y="152" width="38" height="24" rx="5" fill="#FED7AA" />
            {/* Framed art */}
            <rect x="78" y="54" width="90" height="62" rx="4" fill="#FFFFFF" stroke="#C2410C" strokeWidth="3" />
            <circle cx="110" cy="82" r="14" fill="#FDBA74" />
            <polygon points="90,108 124,72 156,108" fill="#FB923C" />
          </svg>
        );
      case "room-scholar-shahpura":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F5F3FF" />
            <rect y="218" width="400" height="82" fill="#EDE9FE" />
            {/* Bookshelf */}
            <rect x="36" y="54" width="92" height="164" rx="4" fill="#5B21B6" />
            <rect x="46" y="66" width="72" height="34" fill="#F5F3FF" />
            <rect x="52" y="74" width="12" height="26" fill="#EC4899" />
            <rect x="67" y="70" width="10" height="30" fill="#3B82F6" />
            <rect x="81" y="76" width="14" height="24" fill="#10B981" />
            <rect x="46" y="114" width="72" height="34" fill="#F5F3FF" />
            <rect x="52" y="122" width="14" height="26" fill="#F59E0B" />
            <rect x="70" y="120" width="12" height="28" fill="#6366F1" />
            {/* Study desk + laptop */}
            <rect x="164" y="156" width="198" height="10" rx="3" fill="#4C1D95" />
            <rect x="176" y="166" width="8" height="58" fill="#4C1D95" />
            <rect x="342" y="166" width="8" height="58" fill="#4C1D95" />
            <rect x="228" y="118" width="66" height="38" rx="3" fill="#1E293B" />
            <rect x="233" y="122" width="56" height="28" fill="#93C5FD" />
            {/* Desk lamp */}
            <line x1="330" y1="156" x2="316" y2="116" stroke="#6D28D9" strokeWidth="4" />
            <polygon points="300,116 332,116 322,102 310,102" fill="#FDE047" />
          </svg>
        );
      case "room-budget-lalghati":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F0F9FF" />
            <rect y="220" width="400" height="80" fill="#E0F2FE" />
            <rect x="230" y="54" width="118" height="88" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
            <path d="M232,120 Q270,92 308,118 T348,112 L348,142 L232,142 Z" fill="#0EA5E9" />
            <rect x="46" y="170" width="150" height="52" rx="6" fill="#0369A1" />
            <rect x="46" y="156" width="150" height="32" rx="6" fill="#38BDF8" />
            <rect x="56" y="148" width="40" height="16" rx="5" fill="#FFFFFF" />
            <rect x="260" y="176" width="84" height="46" rx="4" fill="#CBD5E1" />
            <rect x="282" y="156" width="40" height="20" rx="2" fill="#64748B" />
          </svg>
        );
      case "room-indore-bhawarkua":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FEFCE8" />
            <rect y="222" width="400" height="78" fill="#FEF08A" />
            <rect x="40" y="152" width="145" height="70" rx="6" fill="#854D0E" />
            <rect x="40" y="140" width="145" height="34" rx="6" fill="#FACC15" />
            <rect x="50" y="132" width="38" height="16" rx="5" fill="#FFFFFF" />
            <rect x="218" y="48" width="140" height="90" rx="6" fill="#FFFFFF" stroke="#EAB308" strokeWidth="4" />
            <rect x="220" y="166" width="136" height="58" rx="4" fill="#CA8A04" />
            <circle cx="288" cy="194" r="6" fill="#FEF9C3" />
          </svg>
        );
      case "room-jaipur-malviya":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FFF1F2" />
            <rect y="218" width="400" height="82" fill="#FFE4E6" />
            <path d="M52,140 Q52,66 112,66 Q172,66 172,140 Z" fill="#FECDD3" stroke="#E11D48" strokeWidth="3" />
            <rect x="210" y="156" width="152" height="64" rx="8" fill="#9F1239" />
            <rect x="210" y="142" width="152" height="36" rx="8" fill="#FB7185" />
            <rect x="312" y="134" width="40" height="16" rx="5" fill="#FFFFFF" />
            <rect x="58" y="166" width="110" height="52" rx="4" fill="#FDA4AF" />
            <circle cx="112" cy="150" r="14" fill="#10B981" />
          </svg>
        );
      case "room-uk-dehradun":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#ECFEFF" />
            <rect y="220" width="400" height="80" fill="#CFFAFE" />
            {/* Mountain window */}
            <rect x="130" y="38" width="210" height="112" rx="8" fill="#BAE6FD" stroke="#0891B2" strokeWidth="4" />
            <polygon points="134,146 196,74 248,146" fill="#0E7490" />
            <polygon points="212,146 276,64 336,146" fill="#155E75" />
            <polygon points="262,84 276,64 290,84" fill="#FFFFFF" />
            <rect x="34" y="164" width="158" height="58" rx="6" fill="#164E63" />
            <rect x="34" y="150" width="158" height="34" rx="6" fill="#22D3EE" />
            <rect x="44" y="142" width="40" height="16" rx="5" fill="#FFFFFF" />
            <rect x="234" y="176" width="122" height="10" rx="2" fill="#0E7490" />
          </svg>
        );
      case "room-uk-rishikesh":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F0FDFA" />
            <rect y="218" width="400" height="82" fill="#CCFBF1" />
            <rect x="42" y="44" width="180" height="104" rx="8" fill="#E0F2FE" stroke="#0D9488" strokeWidth="4" />
            <polygon points="46,146 108,82 172,146" fill="#14B8A6" />
            <polygon points="118,146 184,74 220,146" fill="#0F766E" />
            <rect x="210" y="168" width="152" height="54" rx="6" fill="#115E59" />
            <rect x="210" y="154" width="152" height="32" rx="6" fill="#5EEAD4" />
            <rect x="312" y="146" width="40" height="16" rx="5" fill="#FFFFFF" />
            <circle cx="80" cy="200" r="18" fill="#10B981" />
            <rect x="72" y="210" width="16" height="20" fill="#B45309" />
          </svg>
        );

      // --- HOSTELS (strictly matching Boys vs Girls vs Co-ed!) ---
      case "hostel-boys-indrapuri":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#EFF6FF" />
            <rect y="224" width="400" height="76" fill="#DBEAFE" />
            {/* Steel bunk bed */}
            <rect x="38" y="64" width="146" height="160" fill="none" stroke="#1E3A8A" strokeWidth="8" rx="4" />
            <rect x="42" y="106" width="138" height="20" rx="4" fill="#3B82F6" />
            <rect x="42" y="176" width="138" height="20" rx="4" fill="#1D4ED8" />
            <rect x="48" y="96" width="34" height="12" rx="4" fill="#FFFFFF" />
            <rect x="48" y="166" width="34" height="12" rx="4" fill="#FFFFFF" />
            {/* Locker bank */}
            <rect x="226" y="76" width="136" height="148" rx="4" fill="#334155" />
            <line x1="271" y1="76" x2="271" y2="224" stroke="#64748B" strokeWidth="2" />
            <line x1="316" y1="76" x2="316" y2="224" stroke="#64748B" strokeWidth="2" />
            <rect x="236" y="90" width="24" height="6" rx="2" fill="#94A3B8" />
            <rect x="281" y="90" width="24" height="6" rx="2" fill="#94A3B8" />
            <rect x="326" y="90" width="24" height="6" rx="2" fill="#94A3B8" />
            <text x="200" y="266" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              Boys Hostel · Triple Sharing
            </text>
          </svg>
        );
      case "hostel-boys-dehradun":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F1F5F9" />
            <rect y="224" width="400" height="76" fill="#E2E8F0" />
            <rect x="112" y="38" width="176" height="92" rx="6" fill="#BAE6FD" stroke="#0F2942" strokeWidth="4" />
            <polygon points="116,128 176,66 232,128" fill="#0F766E" />
            <polygon points="184,128 242,58 286,128" fill="#0E7490" />
            <rect x="42" y="160" width="128" height="64" rx="4" fill="#0F2942" />
            <rect x="42" y="148" width="128" height="32" rx="4" fill="#2563EB" />
            <rect x="230" y="160" width="128" height="64" rx="4" fill="#0F2942" />
            <rect x="230" y="148" width="128" height="32" rx="4" fill="#1D4ED8" />
            <text x="200" y="266" textAnchor="middle" fill="#0F2942" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              Boys Hostel · Himalayan View
            </text>
          </svg>
        );
      case "hostel-girls-indore":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FDF2F8" />
            <rect y="224" width="400" height="76" fill="#FCE7F3" />
            <rect x="136" y="42" width="128" height="86" rx="6" fill="#FFFFFF" stroke="#EC4899" strokeWidth="4" />
            <rect x="38" y="160" width="128" height="62" rx="6" fill="#831843" />
            <rect x="38" y="148" width="128" height="32" rx="6" fill="#F472B6" />
            <rect x="46" y="140" width="34" height="14" rx="4" fill="#FFFFFF" />
            <rect x="234" y="160" width="128" height="62" rx="6" fill="#831843" />
            <rect x="234" y="148" width="128" height="32" rx="6" fill="#FB7185" />
            <rect x="320" y="140" width="34" height="14" rx="4" fill="#FFFFFF" />
            <text x="200" y="266" textAnchor="middle" fill="#9D174D" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              Girls Hostel · Safe Study Dorm
            </text>
          </svg>
        );
      case "hostel-girls-dehradun":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FAF5FF" />
            <rect y="224" width="400" height="76" fill="#F3E8FF" />
            <rect x="48" y="54" width="112" height="168" rx="4" fill="#6B21A8" />
            <rect x="58" y="68" width="92" height="44" rx="3" fill="#F3E8FF" />
            <rect x="196" y="156" width="160" height="66" rx="6" fill="#581C87" />
            <rect x="196" y="142" width="160" height="34" rx="6" fill="#C084FC" />
            <rect x="306" y="134" width="40" height="16" rx="4" fill="#FFFFFF" />
            <circle cx="290" cy="84" r="24" fill="#E9D5FF" />
            <text x="200" y="266" textAnchor="middle" fill="#6B21A8" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              Girls Residency · Private Study
            </text>
          </svg>
        );
      case "hostel-coliving-kolar":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#F0FDF4" />
            <rect y="224" width="400" height="76" fill="#DCFCE7" />
            <rect x="46" y="52" width="308" height="150" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="3" />
            <rect x="74" y="142" width="112" height="50" rx="6" fill="#065F46" />
            <rect x="74" y="132" width="112" height="24" rx="6" fill="#34D399" />
            <rect x="218" y="134" width="108" height="8" rx="2" fill="#064E3B" />
            <rect x="242" y="102" width="60" height="32" rx="3" fill="#1E293B" />
            <rect x="246" y="106" width="52" height="24" fill="#6EE7B7" />
            <text x="200" y="266" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="700" fontFamily="sans-serif">
              Co-Living Studio · Private Desk
            </text>
          </svg>
        );

      // --- TIFFIN CENTRES (unique meals & lunchbox styles) ---
      case "tiffin-jain-arera":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#ECFDF5" />
            <circle cx="200" cy="148" r="108" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="5" />
            <circle cx="152" cy="116" r="32" fill="#FACC15" stroke="#CBD5E1" strokeWidth="4" />
            <circle cx="248" cy="116" r="32" fill="#10B981" stroke="#CBD5E1" strokeWidth="4" />
            <circle cx="156" cy="186" r="34" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
            <circle cx="244" cy="186" r="28" fill="#FDE68A" stroke="#CBD5E1" strokeWidth="4" />
            <text x="200" y="280" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Pure Satvik Jain Thali · No Onion/Garlic
            </text>
          </svg>
        );
      case "tiffin-express-kolar":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FFF7ED" />
            <rect x="82" y="72" width="236" height="156" rx="18" fill="#FFFFFF" stroke="#EA580C" strokeWidth="5" />
            <rect x="98" y="88" width="98" height="62" rx="10" fill="#F97316" />
            <rect x="206" y="88" width="96" height="62" rx="10" fill="#FACC15" />
            <rect x="98" y="160" width="98" height="52" rx="10" fill="#FEF3C7" />
            <rect x="206" y="160" width="96" height="52" rx="10" fill="#86EFAC" />
            <text x="200" y="268" textAnchor="middle" fill="#9A3412" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Express Office Meal Box · Hot Delivery
            </text>
          </svg>
        );
      case "tiffin-shahpura-ghar":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FEF3C7" />
            <circle cx="200" cy="146" r="102" fill="#FFFFFF" stroke="#D97706" strokeWidth="6" />
            <ellipse cx="164" cy="164" rx="46" ry="30" fill="#D97706" />
            <ellipse cx="170" cy="158" rx="44" ry="28" fill="#F59E0B" />
            <circle cx="242" cy="116" r="30" fill="#EF4444" stroke="#FDE68A" strokeWidth="4" />
            <circle cx="158" cy="108" r="24" fill="#FDE047" stroke="#EAB308" strokeWidth="3" />
            <circle cx="248" cy="182" r="22" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
            <text x="200" y="276" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Ghar Ka Swad · Fresh Phulka &amp; Curry
            </text>
          </svg>
        );
      case "tiffin-indore-poha":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FEFCE8" />
            <circle cx="200" cy="146" r="102" fill="#FEF08A" stroke="#CA8A04" strokeWidth="6" />
            <circle cx="200" cy="146" r="76" fill="#FACC15" />
            <circle cx="178" cy="134" r="6" fill="#16A34A" />
            <circle cx="222" cy="156" r="6" fill="#16A34A" />
            <circle cx="212" cy="122" r="8" fill="#DC2626" />
            <circle cx="184" cy="168" r="7" fill="#FFFFFF" />
            <text x="200" y="276" textAnchor="middle" fill="#854D0E" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Indori Poha &amp; Homestyle Thali
            </text>
          </svg>
        );
      case "tiffin-jaipur-rasoi":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FFF1F2" />
            <circle cx="200" cy="146" r="104" fill="#FFE4E6" stroke="#BE123C" strokeWidth="6" />
            <circle cx="156" cy="126" r="28" fill="#D97706" />
            <circle cx="216" cy="120" r="24" fill="#B45309" />
            <circle cx="246" cy="172" r="30" fill="#F59E0B" />
            <circle cx="152" cy="184" r="24" fill="#F1F5F9" />
            <text x="200" y="276" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Rajasthani Dal-Baati &amp; Daily Meal
            </text>
          </svg>
        );
      case "tiffin-uk-pahadi":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#ECFEFF" />
            <rect x="88" y="64" width="224" height="162" rx="14" fill="#FFFFFF" stroke="#0E7490" strokeWidth="5" />
            <circle cx="152" cy="124" r="34" fill="#92400E" />
            <circle cx="246" cy="124" r="34" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="116" y="176" width="168" height="32" rx="8" fill="#22C55E" />
            <text x="200" y="268" textAnchor="middle" fill="#155E75" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Pahadi Rajma-Chawal &amp; Homestyle Tiffin
            </text>
          </svg>
        );

      // --- TOURIST LANDMARKS BEYOND GENERATED 6 ---
      case "tourist-van-vihar":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#DCFCE7" />
            <rect y="185" width="400" height="115" fill="#16A34A" />
            <path d="M0,210 Q120,175 240,215 T400,198 L400,300 L0,300 Z" fill="#0284C7" opacity="0.7" />
            <circle cx="90" cy="150" r="42" fill="#15803D" />
            <rect x="84" y="180" width="12" height="36" fill="#78350F" />
            <circle cx="310" cy="144" r="48" fill="#166534" />
            <rect x="304" y="180" width="12" height="38" fill="#78350F" />
            <circle cx="205" cy="70" r="24" fill="#FEF08A" />
            <text x="200" y="274" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              Van Vihar National Park · Bhopal
            </text>
          </svg>
        );
      case "tourist-birla-mandir":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FEF3C7" />
            <circle cx="322" cy="68" r="28" fill="#FDE047" />
            <path d="M0,235 Q200,195 400,235 L400,300 L0,300 Z" fill="#92400E" />
            {/* Temple shikharas */}
            <polygon points="150,215 200,72 250,215" fill="#EA580C" />
            <polygon points="116,215 144,126 172,215" fill="#F97316" />
            <polygon points="228,215 256,126 284,215" fill="#F97316" />
            <rect x="184" y="176" width="32" height="40" rx="16" fill="#7C2D12" />
            <text x="200" y="276" textAnchor="middle" fill="#FEF3C7" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              Birla Mandir · Arera Hills, Bhopal
            </text>
          </svg>
        );
      case "tourist-rishikesh":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#E0F2FE" />
            <polygon points="0,180 95,88 190,180" fill="#0F766E" />
            <polygon points="150,180 280,74 400,180" fill="#115E59" />
            <rect y="180" width="400" height="120" fill="#0EA5E9" />
            {/* Suspension bridge */}
            <line x1="0" y1="168" x2="400" y2="168" stroke="#FFFFFF" strokeWidth="6" />
            <rect x="86" y="106" width="14" height="78" fill="#F8FAFC" />
            <rect x="300" y="106" width="14" height="78" fill="#F8FAFC" />
            <path d="M0,136 Q93,106 193,168 Q293,106 400,136" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <text x="200" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              Laxman Jhula &amp; Ganga · Rishikesh
            </text>
          </svg>
        );
      case "tourist-dehradun":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#ECFEFF" />
            <polygon points="0,200 120,60 220,200" fill="#334155" />
            <polygon points="180,200 290,52 400,200" fill="#475569" />
            <rect y="200" width="400" height="100" fill="#0891B2" />
            <path d="M168,200 Q198,136 228,200 Z" fill="#0F172A" />
            <text x="200" y="268" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              Robber&apos;s Cave (Guchhupani) · Dehradun
            </text>
          </svg>
        );
      case "tourist-delhi-gate":
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#FFF7ED" />
            <circle cx="96" cy="76" r="30" fill="#FDE047" />
            <rect y="220" width="400" height="80" fill="#15803D" />
            {/* India Gate arch */}
            <rect x="136" y="88" width="128" height="132" fill="#D97706" />
            <rect x="122" y="74" width="156" height="18" fill="#B45309" />
            <path d="M170,220 L170,152 Q200,118 230,152 L230,220 Z" fill="#FFF7ED" />
            <text x="200" y="272" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              India Gate · Kartavya Path, New Delhi
            </text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-label={label}>
            <rect width="400" height="300" fill="#EBF3FB" />
            <circle cx="200" cy="132" r="56" fill="#DBEAFE" />
            <text x="200" y="236" textAnchor="middle" fill="#0F2942" fontSize="15" fontWeight="700" fontFamily="sans-serif">
              {label}
            </text>
          </svg>
        );
    }
  };

  return <div className={`w-full h-full overflow-hidden ${className}`}>{renderScene()}</div>;
}
