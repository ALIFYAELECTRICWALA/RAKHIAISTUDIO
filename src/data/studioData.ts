import { PortfolioCategory, ProductCategory, ProductItem, ProjectItem, ScreeningMedia, ServiceItem } from '../types';

export const HERO_MEDIA = {
  image:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCwre7WwCssZxmcM0drTufBd7fWvPU5T7SGitikNwRuBNMg2FH70sFR7nv6mLzhw5Bn44hO0BBSRpdzStmX33HmQY2NL0tToIICd4joW6u9bJkXnrix_VVjKDRPdH1xyJ-qbo3NC0Z5qgYhwtf3WWWyMwmXrMQEZXiTSLzjQ-tzF6PLQqT4xRTRfxp1u6JwVJuXV44U-i4kVWw9NBQ1g_HBGQiYRKvAsapaX9968OfV',
  alt: 'Film director silhouetted against a volumetric projection beam inside a darkened cinema soundstage',
};

export const STUDIO_CONTACT = {
  founder: 'Alifya Electricwala',
  studioName: 'My Creative World Studio',
  email: 'amazingapp12345678@gmail.com',
  phoneDisplay: '+91 91365 90052',
  phoneHref: 'tel:+919136590052',
  location: 'Mumbai, Maharashtra, India',
  instagramHandle: '@alifya_electricwala',
  instagramUrl: 'https://www.instagram.com/alifya_electricwala/',
  availability: 'Open for Q2',
  callCardImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCw8IoEFnDvHGz48gjlWgKsZq_1fEICUz6FIXixv6mrkk-ZZoc0jifrHoEgASAgzfODh9qDhRzy1hPt6Yfj69UcKK4l_rmxph2EWehuwCngKpE04OH6ePTHrV13LwTCBD83B5gQVpVJHIcYBW9Gfq4_CoLBcS0CgtVsnT_nO8U1DLvf4VRybKNZ8yTMz_1nZaxAxGNqt8eqfEw5soF3sOuR9WWvzSQRTQxjuHQOhweY',
  callCardAlt: 'Cinema camera rig and anamorphic lens inside a dimly lit private screening room',
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'AI Filmmaking',
  'UGC Advertisements',
  'Brand Films & Product Ads',
  'VFX & Visual Effects',
  'Micro Dramas',
  'YouTube Content Creation',
  'AI Filmmaking Education',
];

export const HOME_PROJECTS: ProjectItem[] = [
  {
    id: 'chronicles-of-obsidian',
    title: 'Chronicles of Obsidian',
    category: 'AI Filmmaking',
    description: 'Anamorphic AI-directed sci-fi short exploring memory, architecture, and synthetic consciousness.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9H5BCA5ymy1ViworyNbtwWaWlQ67qGW3TqjiE4onesKlyVKLus_KHWV0gAAN1Vi0Om0zCH37bCFkDY_fjcGSUUxLkJWfDkhZWfAJrbcDL6aLYLotFQlpa1ZwB4J1yH-jjPCUSBwUSAw1DReTzDEfPWBjOU3NSvLLR_YrKr9XVvtgaMAN0KO_VRdbDyYOFFKTeJIcB0fWPTItSGQx1MM8A_HuE7Ztek4O2rozzlS0d',
    alt: 'Astronaut standing before a monolithic obsidian portal in a desert at twilight',
    duration: '02:18',
    year: '2025',
    format: '2.39:1 Anamorphic · 4K',
  },
  {
    id: 'aurelia-horology',
    title: 'Aurelia Horology',
    category: 'Brand Films & Product Ads',
    description: 'Luxury timepiece commercial blending macro cinematography with bespoke generative environments.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHSRcfv1ntds-MTLJdllRyReLz2eXJMBibrckUFnrAZNn3Br9OVc5ty9kKQ4w-_7onzKzRi07k2_rdEFZ_fYrvClHKvLve8WA0S4SCZXWwOslGTk5Zxn_gg1Da_3VNxnISKhF9gNV1t_FwEemy4_bfrrAF7QaIZsj-wOUKmJcNaR9JGltxWPQcDInoobb4_KqIaZhWvr7NoFsqypc-V4v_hDuuLoFtXO30goKMrwA3',
    alt: 'Brushed gold mechanical timepiece resting on wet black volcanic stone with warm studio rim lighting',
    duration: '00:54',
    year: '2025',
    format: '16:9 Commercial · 4K',
  },
  {
    id: 'velocity-noir',
    title: 'Velocity Noir',
    category: 'VFX & Visual Effects',
    description: 'Full-CG environment extension, dynamic fluid simulation, and photorealistic compositing reel.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDOv5WwNHhm9wbehNM3cBcx2awNyUd979OzW25Ve52B7FPRolWKHKYSjGghtKdXbaT8m8TeNi21oWRNA4xJ9y7ge9B2clOmbktucOXgE3DkCemZKaxUlD_jrnh1Q0EzUxGU9s8tMH9N_GqK7mRjCFBAhR54nDHBwH7mA46axZrDXcLhaWuezgpIQEbb2xMdnR1Bc3lp_8EXskg6qqt2blWC_iP0Z-aOkPUvV8xHptAk',
    alt: 'Dark hypercar speeding through a rain-slicked metropolis surrounded by volumetric light trails',
    duration: '01:32',
    year: '2025',
    format: 'VFX Breakdown · EXR',
  },
  {
    id: 'the-midnight-table',
    title: 'The Midnight Table',
    category: 'Micro Dramas',
    description: 'A 90-second tension-driven micro drama crafted for vertical and widescreen festival circuits.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBY1UGzpXNiHLr-piid_98eycfTlp-dw86wP1_9wy5PZGxnQN0Dx-i_5h4DZG7n-HNb00MrS2RYrXJjzTEjG-fmAQ8F3O6O6tx61ND7keL0zgGfFpPituZkOf_Ee3qimwwpZnfAjQJMlt5I1H1V9k9KWVSuXhQ4y9jP-ff-Pusv3KjHU6ui5y4MjBX3mHsCUi5P0HJ-Bz_LKZfNFUdn6Ydd5BYaWDOUnLDn63uc2BaQ',
    alt: 'Two characters seated across a dimly lit Parisian velvet booth under warm tungsten lamps',
    duration: '01:30',
    year: '2025',
    format: '9:16 & 16:9 · Stereo',
  },
  {
    id: 'studio-acoustics-campaign',
    title: 'Studio Acoustics Campaign',
    category: 'UGC Advertisements',
    description: 'High-converting creator-style narrative ads engineered for modern luxury tech brands.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBtm5PwFEttojNG3NfbSH8GGXzLp_xdVGBDWSYFaAafBWimdy7b5FWSqJS_1lWwGRsJkiQA6z9h_d-b0SsQ094ttPvZsQac4ragw1wSk4frpC01TaV40ObOW3GU5QK3ENG3EpTduYinvmzf6umoOhnVBaDTtsxjsNhkXuQRL_ED0qkMGnb3N818d_Tz29LARUW_pEploXAA3vAEOIDwz3DG_-ccjfBra-Q0GtsKyxOQ',
    alt: 'Matte-black audio interface and condenser microphone on a minimalist dark desk with soft key lighting',
    duration: '00:45',
    year: '2025',
    format: 'Creator Suite · 6 Cutdowns',
  },
  {
    id: 'the-generative-director',
    title: 'The Generative Director',
    category: 'AI Filmmaking Education',
    description: 'Masterclass series on consistent character pipelines, AI cinematography, and editorial pacing.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBnWxz-PEzxde7bR6k0yU0MDg8_WcWznSGLl6UtjHDanOmAB2zOEc3fb88QBo6Btq4Qhr_uONLB83MY7DCSeEvi2PXHXUNAgEdzUOhVDBNWt-U2JCO30SjmRGsGgGLUa3dy2z0qRrdth42jSDrLTdn01RVPasV4JRIC7R1QKK_4fAtKsM8jxu1cNcdoBIu71CT0tP4qV78Slpm8yN-uI-W0Ptw1weHApXoA5LdJEdz',
    alt: 'Dual calibrated reference monitors inside a darkened color-grading suite displaying anamorphic frames',
    duration: '03:10',
    year: '2025',
    format: 'Masterclass Series · 4K',
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'the-monolith-protocol',
    title: 'The Monolith Protocol',
    category: 'AI Filmmaking',
    description: 'Futuristic sci-fi short film exploring first contact through anamorphic AI cinematography.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD_oYRkE0NotHz6HH5s71WlpwXvftp97bPa-Eo6GOcp_aiuq7ot2wFyuBTJ8Z-yqsySSzEBnvTnQutdPl6i67pUkNxPuAbaF9pL_c3y3EwL18DZPAoRuezPuk6jgSSpkTlLpgSSb_F6NJ_gkuDSmlGFG4KeSkzL_sIfzXIXf9I5R_J8fbQmWYLMn1WBfJd-2zH2K9N_ycTbjvv4mqfpvYuNkOajBsD9WYacFNArz-2R',
    alt: 'The Monolith Protocol sci-fi short film still',
    duration: '02:24',
    year: '2025',
    format: 'Anamorphic 4K',
    isSample: true,
  },
  {
    id: 'aura-botanicals',
    title: 'Aura Botanicals — Creator Review',
    category: 'UGC Advertisements',
    description: 'Authentic lifestyle UGC skincare campaign filmed in a sunlit minimalist studio.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAHH-6__N696_l68rcBHpqyd1SBvVeVWHxYKgNBjlOiLGo0XkS2yVG26f3fUOEMBC5w_23hncGSEcBFf5v2xBlF3VkJTRV3JTZXVBRuwxQBbTWRUxHawEQ0kisa0DtLH8_lpPnwd8Rdx2hd2w36NL_2tW62axIqophUD7m7m-LkyF7z8p9_RisQiTDHwPIbFcnTQeLyiwYiQs_uVkF_46jKgucYc_S0ZxfOWm5t16oa',
    alt: 'Aura Botanicals creator review skincare campaign still',
    duration: '00:48',
    year: '2025',
    format: 'Vertical & 16:9',
    isSample: true,
  },
  {
    id: 'aurelia-nuit-ambree',
    title: 'Aurélia Nuit Ambrée',
    category: 'Brand Films & Product Ads',
    description: 'Luxury perfume commercial photography with sculpted obsidian lighting and gold rim highlights.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBbsxU-t0Pjt6ERs_De9EAvruJeS1VaRVSV3_eFdWnyk2WHe6LkFKrEST40nJViHst6QbiN4KQ1mixTkgWgJ4Un-dKDKpi4Jy9rzXcT3vXCTgnSJ592NYJYLtqcJ7hWE_1qOT4RDO0L2aya4fJ6-6Uxnv6SHaEF7qePQ_ozOm5322ptCKW0SYnp5NiLM1o1Q7rRp31zt0KvguOL2q7LmUNDwFli5FNporSOioK8tp5',
    alt: 'Aurélia Nuit Ambrée luxury perfume commercial still',
    duration: '01:05',
    year: '2025',
    format: 'Cinema Macro',
    isSample: true,
  },
  {
    id: 'citadel-of-aether',
    title: 'Citadel of Aether',
    category: 'VFX & Visual Effects',
    description: 'Blockbuster fantasy environment compositing with volumetric light rays and energy portals.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClACObSkx2JQIm5ka-LuuPuZiknM-xDSHvN7CVZLXN6_cwWukkc5Upz-PHbn7ynBpVpYSrtM33mmcLZ9p5U_Ez3vixEY9Pmpsfn3FrXkEurVAaWESY-0lWzUfSLkbuBzte6FICyJiieykFNcfrmfHuxTc0YJEnj1WyZk8bDjGxZuarXDjODrJWD07Lm8jbhhKrV7e-PvSpNNsLan5ZrDYt1O7XPatxeHwi5Q_lMw8X',
    alt: 'Citadel of Aether fantasy VFX compositing still',
    duration: '01:48',
    year: '2025',
    format: 'Houdini · Nuke EXR',
    isSample: true,
  },
  {
    id: 'midnight-rue-saint-honore',
    title: 'Midnight on Rue Saint-Honoré',
    category: 'Micro Dramas',
    description: 'Emotional micro-drama still captured in rain-slicked film noir lighting.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAILY2hYDiw7NDpBCnIbfNcxmQbJYQ6l-WEHtuCvOxdKOiqjeVwZKP1z2xh4oud_1e-nQa2DIDCDDhMSBU7de14a8d0b-rP9QFP3WV-o2I2BjQiD59LcSXmedhCKpYsM0d_fmXGYtqvsszNDSqRgj8__fGuV5PnFqIOWtLJmXSC_IrqsoW0Uw-Z6Iq8eadgMeWVr-7ZRqLZ1RwSKi_XBAfJP6tnpgDQGlD0bvCwk1br',
    alt: 'Midnight on Rue Saint-Honoré micro drama still',
    duration: '01:28',
    year: '2025',
    format: 'Episodic Pilot',
    isSample: true,
  },
  {
    id: 'directors-desk',
    title: "Director's Desk — Studio Setup",
    category: 'YouTube Content Creation',
    description: 'High-retention YouTube production workflow with cinema rig and practical gold lighting.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgDidWWtF8g3vSyoZapX03q6YmXneEO6JGjXL_gZ2McBQC4beaQn8LWxsbLNBXSjjtItP77Ehhf3HUKCGXIVNxcqnZgjL0hTOUcva5AC-aWnbLD-WBCG8h6DpCSA4eSmI3nF1cNy5af2Q2cj7dNl4LNsXuonJ_suh6bZkWKQyAMg603i9LBEgbFqapuYZv2d5NP45IK1HYBnbB7WjQtE-BYFRmn2XH-GCLNxWY96_0',
    alt: "Director's Desk YouTube studio setup still",
    duration: '14:22',
    year: '2025',
    format: '4K Multi-Cam',
    isSample: true,
  },
  {
    id: 'next-gen-cinema-workshop',
    title: 'Next-Gen Cinema Workshop',
    category: 'AI Filmmaking Education',
    description: 'Hands-on AI filmmaking and color grading mentorship in a dual-monitor creative lab.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9yAFeYmji_dgRLj9JXlhbcOXGPdfzM-lMTOjfcVZcIVfNrzqDG2Vo4UaCqrYY7vgBAVC2himGl-EpIYDnV4VGe8CyYweSOWqPcfcF0vsKTXdJiBr3s637LS3z9rP07ybtB-GkZyn4y0_fBB4lOTT7h_4sKh0fYG3Oi8akq5gG8yJJ1P6opsRbvbcO5tFYz8ID_ebr1tDjhd6T-dFCmGNV43fOsZosnBktlCQfxuWM',
    alt: 'Next-Gen Cinema Workshop mentoring lab still',
    duration: '04:05',
    year: '2025',
    format: 'Lab Curriculum',
    isSample: true,
  },
];

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'ai-filmmaking-trailers',
    kicker: 'Generative Cinema',
    title: 'AI Filmmaking & Concept Trailers',
    description:
      'Full-scale pitch trailers, proof-of-concept shorts, and world-building visuals combining custom-trained AI models, consistent character pipelines, and theatrical sound design.',
    deliverables: '4K Master · Sound Design · Pitch Deck',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBJKEOBJ7ivyKU_rjySGyPRxk1pG0nkghMjKIwizemZ5vOFr-yZauFu0wiknT4g3ZPQwdvd8iCd2Hzdw23q4knYQxOqKA17RlOMLgqJ75v_6PImrBct28VSJA7aOV6znbTg6CxAu2R2VjoyeQHndChGlXlC9atOZc9-7VqbscX4qStpEFFwBEKbX2IzBpT7XNfr3kb37IEalzUDg5lQUdnKeSHUnr4Vf9C3UOv3QZL',
    alt: 'Futuristic traveler on a rain-slicked rooftop overlooking an illuminated metropolis',
    actionType: 'watch',
    colSpanClass: 'lg:col-span-7',
    duration: '02:14',
    inquiryServiceValue: 'AI Filmmaking',
  },
  {
    id: 'ugc-creator-campaigns',
    kicker: 'Social Campaigns',
    title: 'UGC Advertisements & Creator Campaigns',
    description:
      'High-converting, story-driven vertical and widescreen ad suites engineered for modern social algorithms without sacrificing luxury brand aesthetics.',
    deliverables: '9:16 & 16:9 · Hook Variations',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1uqNMu-_zEKE9X8CCZgUPfQ5VVfXxvzMPWNJ5hj5w4q8A9Es6eRqChe3iB8ySG9QyYApXhE5RdktJ4X0JD9HY2g_YaMZuRte-RAr18_HaZvHAIqJ6VOyY0J65WJ_0ZD9vhAjFuKDJwdmpOpUGtkWbAFXOOeNfLKZ31PU4XkZ0WUPe97Cs9IH47AATzG8LK4gKEThMe7rkDw4xruMDB5bWGRLWZyN4wIOjUYblrCxl',
    alt: 'High-fashion editorial portrait of a creator in a dimly lit studio',
    actionType: 'book',
    colSpanClass: 'lg:col-span-5',
    duration: '00:52',
    inquiryServiceValue: 'UGC Ads',
  },
  {
    id: 'brand-films-commercials',
    kicker: 'Commercial',
    title: 'Brand Films & Luxury Product Commercials',
    description:
      'Bespoke hero films and tactile product macro cinematography crafted for fashion houses, horology, automotive, and fragrance labels.',
    deliverables: 'Hero Film · Cutdowns',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoJOp_Ec1_JLWIEGl0vI621rm03644d0QDh-QsGyt6zr9Lmuj5tijQ7LA74RbPHzUrQ1KFkypZR8L9-0Mo253rtG7daMpyf8JQp--QfnesNMDRILFVTvqys_PuD2wQ_V8V6bSUp3EbAWVSzCXLn9WaaZZBVK-ldjEjVyiOjc5BMy2mBU_9IOpNEi-ZMApoNRfNfpzIiYrT750u5TCS0AOzqagswtwypy4fonKTzOrI',
    alt: 'Sculptural gold and dark glass perfume bottle resting on volcanic stone',
    actionType: 'watch',
    colSpanClass: 'lg:col-span-4',
    duration: '01:08',
    inquiryServiceValue: 'Brand Film',
  },
  {
    id: 'vfx-compositing',
    kicker: 'Post & VFX',
    title: 'VFX, Digital Compositing & Atmospheric Effects',
    description:
      'Seamless set extensions, particle simulations, clean-up, and atmospheric enhancement that elevate live-action plates into theatrical spectacles.',
    deliverables: 'Nuke · Houdini · EXR',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBiZ85wkEYoVonEwwa6BCAbALMvlqkkKKPisZ_uEM0t8pHnzhvsIoMdrkDMy6KUuMVhYcWZUD-uDw00qU0KbCz0ARriLIFuS-bKNiaICRCszSV_guLYlALqjPGuaxZ4QTQYzboMfVuu_no9GaRG5srMtNND9gTp9ZOZUfnm07ZY2_ildSDXtRylppSIanuwmnjIMj2WKcJeCOfliBhjNKJ6Z5zboDQtRFtdTawq-7Aa',
    alt: 'Swirling golden embers and volumetric smoke particle simulations in a dark soundstage',
    actionType: 'watch',
    colSpanClass: 'lg:col-span-4',
    duration: '01:36',
    inquiryServiceValue: 'VFX',
  },
  {
    id: 'micro-dramas',
    kicker: 'Episodic',
    title: 'Micro Dramas & Episodic Storytelling',
    description:
      'Serialized, cliffhanger-driven narrative arcs designed for vertical streaming platforms and branded anthology series.',
    deliverables: 'Script to Screen · 10–30 Eps',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBC55HEdFLCPk110fVxbAOR5QRqG-uTOLidg6UtXHp00CXF_sfiO9UCp9HPYh4PnEwGoPPan7ZO79KVgu-Un6WFy-wm9enK29G4j_SFZY0GNSoRKxFAwpxJVqNEv-LwOQXIE407OjQSCKtHhyrkm6vE37PczEP19Un5rPGCEKur4pNG5tf8CWpcpTg3b9XfOpTv9MFAUra6AtBMJauj9cW69iA986SOV3uM3P_GUUDh',
    alt: 'Two silhouettes conversing inside a mahogany and brass train compartment at night',
    actionType: 'book',
    colSpanClass: 'lg:col-span-4',
    duration: '01:40',
    inquiryServiceValue: 'Micro Drama',
  },
  {
    id: 'youtube-production',
    kicker: 'Creator Studio',
    title: 'YouTube Content Creation & Studio Production',
    description:
      'Documentary-grade long-form video essays, studio podcasts, and flagship channel productions with cinema-camera lighting, pacing, and retention editing.',
    deliverables: '4K Multi-Cam · Thumbnail Direction',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDR9KyUY42KE471HbrKrGkTt3mKzuZGUjSdMvNgvvVSHbF1NeJHKBXzQOtYWJerdLslDPm16BG6kJGBBmA5caIwzVxzMWEoTfGw5320MZB-0EIpd-Yf5xrzzp1tSGndosShKMGn6wBCPPiMWjS0Fnk2Ky2GTLeAbZz0Ul_BWcUHlmxqwP74OxnEvq5ZUaxzfGBdwNQPX3AZxY_SQVC2j1hiLvDU6JNuGcUz4gWG2kxh',
    alt: 'Filmmaker seated at a calibrated color-grading and camera rig desk',
    actionType: 'watch',
    colSpanClass: 'lg:col-span-6',
    duration: '02:55',
    inquiryServiceValue: 'YouTube',
  },
  {
    id: 'ai-filmmaking-education',
    kicker: 'Mentorship',
    title: 'AI Filmmaking Education & Mentorship',
    description:
      'Private 1-on-1 directorial coaching, agency workshops, and hands-on curriculum covering prompt cinematography, LoRA consistency, and post-production workflows.',
    deliverables: '1-on-1 Cohort · Agency Training',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIfkTdwIFnZdiZFd5quAfuULJGwR5auE_xFNNY3eQz5gDEaQ9gsmQDsvFDGUIkggmG0cL0mloQpzCnpZOQ-TpvDZp43aSvwnmUeawYDU1W5lo9Ehdu3hrQxvA19T10zL1zCn149kOGKSSHDNv1FL_e1godX4latKyj_jJP4dcK7oMS3h8TcBZTCB36VRP0A40WgVKH_eqplAj5kda9sbU1899N_sNnaD-jycxnMbZ9',
    alt: 'Director mentoring filmmakers in front of a luminous widescreen projection',
    actionType: 'book',
    colSpanClass: 'lg:col-span-6',
    duration: '02:10',
    inquiryServiceValue: 'Education',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Concept & Script',
    description:
      'Narrative architecture, visual lookbooks, shot lists, and directorial treatments tailored to your brand voice.',
    icon: 'edit' as const,
  },
  {
    number: '02.',
    title: 'AI & Live Production',
    description:
      'Hybrid principal photography, generative scene synthesis, and controlled lighting for cohesive cinematic plates.',
    icon: 'camera' as const,
  },
  {
    number: '03.',
    title: 'Color & VFX',
    description:
      'Filmic DaVinci Resolve color grading, digital compositing, atmospheric depth, and bespoke spatial sound design.',
    icon: 'palette' as const,
  },
  {
    number: '04.',
    title: 'Final Delivery',
    description:
      'Multi-aspect theatrical masters, social cutdowns, and archival project files ready for global launch.',
    icon: 'clapper' as const,
  },
];

export const PRODUCT_CATEGORIES: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'luts', label: 'Cinematic LUTs' },
  { id: 'prompts', label: 'AI Prompt Packs' },
  { id: 'masterclasses', label: 'Masterclasses' },
  { id: 'templates', label: 'Production Templates' },
];

export const STUDIO_PRODUCTS: ProductItem[] = [
  {
    id: 'nocturne-35mm-luts',
    title: 'Nocturne 35mm LUTs Collection',
    category: 'luts',
    categoryLabel: 'Cinematic LUTs',
    description:
      '24 film-emulation LUTs calibrated for ARRI LogC, RED IPP2, and Sony S-Log3 with rich obsidian shadows.',
    price: 89,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdpwN46u31KXjrfExOcZe9Ia__5gomPq1yRPu36JKlElhPs3lhch24redf_gbiA5DRluSMC8cQIaoAA1Oo7hXqx3GkqmkR8HLz2hk8IjzcSQe5whph_OB0v2nR_NcB4twRvvRyWvvCft75fOOdvA0i4OEUZkzDh5owNUQM2Y_GDO0rB9TiU6m4lIOdOri91rsUp9KIX9YKMNtPCGQ4obzO99siu9ZgXwESGSqSB76y',
    alt: 'Moody 35mm film still on a rain-slicked cobblestone street at midnight',
    previewSubtitle: 'Before/after color grading breakdown across LogC4 and S-Log3',
    previewDuration: '01:45',
    highlights: ['24 .CUBE files (33 & 65 point)', 'ARRI, RED & Sony transforms', 'DaVinci Resolve PowerGrade'],
  },
  {
    id: 'ai-cinema-prompt-bible',
    title: 'AI Cinema Prompt Bible',
    category: 'prompts',
    categoryLabel: 'AI Prompt Packs',
    description:
      '350+ structured camera, lens, lighting, and film-stock prompts engineered for modern generative cinema tools.',
    price: 49,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQsg1BHOVVWYMfVSw7eH-qcWuMIosy2Ah5lJexRcqV__zBEHBQ2hVO6aVNTQgjsOhV7CzBH0cbJdjS_thElzhqu63MT6VApjPFfTvY6hM3AzgKCO7OMxaPRWf-dSksK9y6tUU8JMmjy8CeyfLVabyJhiUM5q0BvebvSoBt0gN2JgI6cbGpbqq50YGXj5vSMfTkv7Bdzg_NHAanNvPmJm8rOmjk-rWVxukjcpZ5AvvA',
    alt: 'Minimalist brutalist interior bathed in shafts of warm golden sunlight',
    previewSubtitle: 'Sample prompt taxonomy: Anamorphic 40mm, Tungsten Key, 500T Grain',
    previewDuration: '01:12',
    highlights: ['350+ categorized shot formulas', 'Notion database & PDF edition', 'Lighting & lens lookup matrix'],
  },
  {
    id: 'next-gen-ai-masterclass',
    title: 'Next-Gen AI Filmmaking Masterclass',
    category: 'masterclasses',
    categoryLabel: 'Masterclasses',
    description:
      '6-hour studio curriculum covering generative pre-vis, consistent character locking, and hybrid 4K finishing.',
    price: 199,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeCq4PhQTqxLsMGodABohz22O20J3xVgqvhPlbRm1yLUN-p_0zdUxYKp0HMQ3ybdm4JrUuIGjYvsZSnJ14xKPxeOmWnFcpxy6UrQJt54dvlJCny4a9cMc4qIRT_30cvveH7mTNLm4FiwiuntEobQNH04ww6TDCri9aaYtwiOn3wnzMFPSO4f4QQHo4Efa49rHHIJzN9t5qCMniwYj9SEAUXJbcrIRHJR9e3vj22Usm',
    alt: 'Director working inside a darkened private screening room and color grading suite',
    previewSubtitle: 'Module 01: Directing Latent Space with Optical Precision',
    previewDuration: '03:20',
    highlights: ['18 structured 4K lessons', 'Project plates & LUT bonus', 'Lifetime curriculum updates'],
  },
  {
    id: 'luxury-storyboard-kit',
    title: 'Luxury Commercial Storyboard Kit',
    category: 'templates',
    categoryLabel: 'Production Templates',
    description:
      'Modular Keynote, Figma, and Notion director treatment decks built for high-fashion and automotive pitches.',
    price: 65,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBj-iDlCWxqoWTiMX2NZ0PR1-qBfBP0xJOlptvrFQt3WPRVpcM0vAid6meN8vxU-lb08h1W4sS5BlhCQCR-MtmF1NNfM7c2MMtI8s1VU8fVQCpnXjAe8sGBa8jm8tl2vwKVIH4YV0WUrFLIiGaR2cW16nYhFod3BkoLJPldQ2toxdNtjhKAdTMN3oqTBB6mDQp6JBAwFwmxZ2ECoKiQnSy2KFaCHU9azouseBAbxCOT',
    alt: 'Overhead flat-lay of director treatment book and matte storyboard cards on slate table',
    previewSubtitle: 'Interactive walkthrough of our 40-slide agency pitch deck',
    previewDuration: '01:50',
    highlights: ['40 editorial pitch layouts', 'Figma, Keynote & Notion formats', '2.39:1 frame guide overlays'],
  },
  {
    id: 'anamorphic-sound-foley',
    title: 'Anamorphic Sound & Foley Pack',
    category: 'luts',
    categoryLabel: 'Cinematic LUTs & Audio',
    description:
      '180+ uncompressed 96kHz/24-bit sub-bass risers, mechanical shutter clicks, and atmospheric room tones.',
    price: 79,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDLV7K35V0OMKheI3FFVZzpuVQpEgZxpoo6aD4debtVTeGWkr_ue_R0kFMxgI-cW2jucAyQxtJ-eWlKQ-xKw8fJGwDiNjYaCsVKzRZBSLxTiBNBFcSn0ekuZRuWSepfy6JMkZMZDF-ohIfagkFG3BBuwEi7BC4mLkCbF2DykBxKJPGxlKpTSxluR6q4H2R_l3tWPm6aKuowkzHh0rugjfbfOZ48i6_SrKZbURWzdzBz',
    alt: 'Macro close-up of analog audio mastering faders and condenser microphone in foley studio',
    previewSubtitle: 'Spatial audio stems & sub-harmonic riser showcase',
    previewDuration: '01:30',
    highlights: ['180+ royalty-free WAV assets', '96kHz / 24-bit stereo masters', 'Commercial license included'],
  },
  {
    id: 'creator-lighting-blueprint',
    title: 'Creator Studio Lighting Blueprint',
    category: 'templates',
    categoryLabel: 'Production Templates',
    description:
      '20 overhead lighting plots, DMX ratios, and gear schematics for sculptural interview and product setups.',
    price: 120,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIApcfnYgPobmdlU_c7cEhDWbNOomEX0BtcQNrjvjCsBbHDWG24FjaDmeQOds4q6b7g9O3LRrsIDOXjwpzu5E2lqLT4-9gIvfej1JtF-GWVRqPRYcQCHkx-JjMeqCkgeVcnIeKkjr_pcYRCrguhKyeSsFAhuVXr4Psy9NihleDHw0xH31CCYI_K_-1EYkA8110W1QTJ60YLI_IrHnKhLxA19wwrSYDmRtS0i9Ie2Pq',
    alt: 'Minimalist black-box soundstage with overhead softbox and tungsten rim light',
    previewSubtitle: 'Overhead DMX plot breakdown for high-contrast key lighting',
    previewDuration: '02:05',
    highlights: ['20 top-down lighting diagrams', 'Budget to cinema gear lists', 'Contrast ratio reference cards'],
  },
];

export const VAULT_BUNDLE: ProductItem = {
  id: 'complete-filmmakers-vault',
  title: 'The Complete Filmmaker’s Vault',
  category: 'masterclasses',
  categoryLabel: 'Studio All-Access Pass',
  description:
    'Unlock every LUT collection, AI prompt bible, masterclass, and production template—plus lifetime updates as new studio tools are released.',
  price: 349,
  image:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA9tavJLnxphtPEhrAWfGt7il5JcEjkjMP4tWEpVdin6pLtap5H8OdlEzis3u5tmVOTCgZXr--oJ2CYHsvKdAle2Ra83KbKK-s4Gex4sRsz5Cm_t6wICedJ58FdrraMAF7Un-jDTyKVFrYt5uwzEpNnMOWy6rlW2l6mnhWqnjz6p2U8hfoALpR2nEe3707zI-2c2Pgat_BgEptJby3c4BQEeE5yaX7sq4UnZ_sbGaql',
  alt: "Collector's edition matte black cinema archive box containing film canisters and monograph",
  previewSubtitle: 'Complete tour of all 6 studio products included in the Vault',
  previewDuration: '02:45',
  highlights: [
    'All 6 studio collections ($601 total value)',
    'Commercial & agency licensing',
    'Lifetime access to future releases',
  ],
};

export const STUDIO_SHOWREEL: ScreeningMedia = {
  title: 'Official Studio Showreel 2025',
  category: 'Private Screening Room',
  description:
    'A curated private screening of our flagship AI filmmaking, luxury brand commercials, high-impact visual effects, and creator storytelling.',
  image: HERO_MEDIA.image,
  durationSeconds: 134,
  durationLabel: '02:14',
  chapters: [
    {
      label: '01. Opening Sequence',
      timeSeconds: 0,
      image: HERO_MEDIA.image,
      note: 'Soundstage anamorphic projection & studio manifesto.',
    },
    {
      label: '02. AI Cinema',
      timeSeconds: 32,
      image: HOME_PROJECTS[0].image,
      note: 'Chronicles of Obsidian — generative world-building in 2.39:1.',
    },
    {
      label: '03. Luxury Product Film',
      timeSeconds: 68,
      image: HOME_PROJECTS[1].image,
      note: 'Aurelia Horology — macro cinematography & sculpted rim lighting.',
    },
    {
      label: '04. VFX & Compositing',
      timeSeconds: 98,
      image: HOME_PROJECTS[2].image,
      note: 'Velocity Noir — full-CG environment extension & simulation.',
    },
  ],
};

export function parseDurationToSeconds(duration: string): number {
  const parts = duration.split(':').map((n) => parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 90;
}

export function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
