/* ==========================================================================
   GAIN – The Commerce Institute | Shared Course Store & Cart Adapter
   Single source of truth for:
   - Published programmes, years, subjects, modules, and lessons
   - Category metadata
   - Persistent Cart (localStorage) with Complete-Subject deduplication
   - Simulated Auth & Ownership state for frontend UX verification
   ========================================================================== */

(function (global) {
  'use strict';

  var CART_STORAGE_KEY = 'gaintci_cart_v1';
  var AUTH_STORAGE_KEY = 'gaintci_auth_v1';
  var OWNED_STORAGE_KEY = 'gaintci_owned_v1';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInrFromPaise(paise) {
    if (typeof paise !== 'number' || !isFinite(paise) || paise <= 0) {
      return '\u20B90';
    }
    var rupees = Math.round(paise / 100);
    return '\u20B9' + rupees.toLocaleString('en-IN');
  }

  /* ------------------------------------------------------------------------
     Platform Course Catalogue Dataset (Maps to F2 / P4 / P5 Schema)
     Programme -> Year -> Subject -> Module -> Lesson/Chapter
     ------------------------------------------------------------------------ */
  var CATEGORIES = [
    { id: 'higher-secondary', name: 'Higher Secondary' },
    { id: 'undergraduate', name: 'Undergraduate' }
  ];

  var PROGRAMMES = [
    {
      id: 'prog-plus-one',
      slug: 'plus-one-commerce',
      title: '+1 Commerce',
      categoryId: 'higher-secondary',
      levelLabel: 'Higher Secondary',
      shortDescription:
        'Class from the base for Class 11 students: Accountancy, Business Studies, Economics, and Mathematics explained clearly.',
      thumbnailUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrDiwP398xkyetqx80zoVWmFQPhcs-Ffm3AJGd6c3iKsE8Ndpsu6_BsW5tWFDGOJ0aBmGQpYOcIHDzXm-9FMl3VLKyd5cRcwaK6iTb3b8gBmaRamnCIO64G4V44m7Fp0QRBlr1rgvinYJVCkcjaBjtGiux548V0snImKIiXDKYuTPiGCIObfgPnghRUE05M3CFX_JZD0QsL-WBIybdNBVTzLHXO0qwf5T44yb3B79BVcuuf39H2XeEw4x30GTtqOPA',
      thumbnailAlt: 'Laptop and commerce study notebooks on a desk',
      isPublished: true,
      isArchived: false,
      displayOrder: 1,
      years: [
        {
          id: 'yr-plus-one',
          label: '+1 (Class 11)',
          subjects: [
            {
              id: 'sub-p1-accountancy',
              slug: 'accountancy',
              title: 'Accountancy',
              description:
                'Build rock-solid fundamentals in double-entry bookkeeping, journal entries, ledgers, trial balances, and final accounts.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 149900,
              modules: [
                {
                  id: 'mod-p1-acc-1',
                  number: 1,
                  title: 'Introduction to Accounting',
                  pricePaise: 49900,
                  lessons: [
                    {
                      id: 'les-p1-acc-1-1',
                      title: 'Part 1 — Meaning, Objectives & Accounting Terms',
                      duration: '12:30',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-acc-1-2',
                      title: 'Part 2 — Qualitative Characteristics & Users of Accounting',
                      duration: '18:45',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-acc-1-3',
                      title: 'Part 3 — Basic Accounting Equation Walkthrough',
                      duration: '15:20',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-acc-2',
                  number: 2,
                  title: 'Accounting Principles & Standards',
                  pricePaise: 49900,
                  lessons: [
                    {
                      id: 'les-p1-acc-2-1',
                      title: 'Part 1 — GAAP, Entity & Money Measurement Concepts',
                      duration: '16:10',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-acc-2-2',
                      title: 'Part 2 — Accrual, Matching & Conservatism Principles',
                      duration: '19:05',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-acc-3',
                  number: 3,
                  title: 'Journal, Ledger & Trial Balance',
                  pricePaise: 69900,
                  lessons: [
                    {
                      id: 'les-p1-acc-3-1',
                      title: 'Part 1 — Golden Rules & Journalising Transactions',
                      duration: '21:15',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-acc-3-2',
                      title: 'Part 2 — Posting to Ledger Accounts & Balancing',
                      duration: '17:50',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-acc-3-3',
                      title: 'Part 3 — Preparing an Error-Free Trial Balance',
                      duration: '14:40',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            },
            {
              id: 'sub-p1-business-studies',
              slug: 'business-studies',
              title: 'Business Studies',
              description:
                'Clear conceptual coverage of business organisations, public-private enterprises, and emerging modes of business.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 119900,
              modules: [
                {
                  id: 'mod-p1-bs-1',
                  number: 1,
                  title: 'Nature & Purpose of Business',
                  pricePaise: 39900,
                  lessons: [
                    {
                      id: 'les-p1-bs-1-1',
                      title: 'Part 1 — Business, Profession & Employment Compared',
                      duration: '11:45',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-bs-1-2',
                      title: 'Part 2 — Classification of Business Activities',
                      duration: '15:10',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-bs-2',
                  number: 2,
                  title: 'Forms of Business Organisations',
                  pricePaise: 49900,
                  lessons: [
                    {
                      id: 'les-p1-bs-2-1',
                      title: 'Part 1 — Sole Proprietorship & Partnership Essentials',
                      duration: '18:00',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-bs-2-2',
                      title: 'Part 2 — Joint Stock Companies & Cooperative Societies',
                      duration: '20:25',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-bs-3',
                  number: 3,
                  title: 'Business Services & Emerging Modes',
                  pricePaise: 44900,
                  lessons: [
                    {
                      id: 'les-p1-bs-3-1',
                      title: 'Part 1 — Banking, Insurance & Warehousing',
                      duration: '16:30',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            },
            {
              id: 'sub-p1-economics',
              slug: 'economics',
              title: 'Economics',
              description:
                'Statistics for Economics and Indian Economic Development taught with intuitive diagrams and exam-oriented explanations.',
              teacherName: 'GAIN Faculty',
              completePricePaise: 119900,
              modules: [
                {
                  id: 'mod-p1-eco-1',
                  number: 1,
                  title: 'Collection & Organisation of Data',
                  pricePaise: 44900,
                  lessons: [
                    {
                      id: 'les-p1-eco-1-1',
                      title: 'Part 1 — Primary vs. Secondary Data & Sampling',
                      duration: '13:15',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-eco-1-2',
                      title: 'Part 2 — Frequency Distributions & Diagrams',
                      duration: '17:20',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-eco-2',
                  number: 2,
                  title: 'Measures of Central Tendency & Dispersion',
                  pricePaise: 54900,
                  lessons: [
                    {
                      id: 'les-p1-eco-2-1',
                      title: 'Part 1 — Mean, Median & Mode Problem Solving',
                      duration: '22:10',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-eco-2-2',
                      title: 'Part 2 — Standard Deviation & Correlation Basics',
                      duration: '19:40',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            },
            {
              id: 'sub-p1-mathematics',
              slug: 'mathematics',
              title: 'Mathematics',
              description:
                'Core Class 11 commerce-aligned mathematics covering sets, sequences, financial formulas, and probability.',
              teacherName: 'GAIN Faculty',
              completePricePaise: 129900,
              modules: [
                {
                  id: 'mod-p1-math-1',
                  number: 1,
                  title: 'Sets, Relations & Functions',
                  pricePaise: 49900,
                  lessons: [
                    {
                      id: 'les-p1-math-1-1',
                      title: 'Part 1 — Set Operations & Venn Diagrams',
                      duration: '14:05',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p1-math-1-2',
                      title: 'Part 2 — Domain, Range & Real Functions',
                      duration: '18:30',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p1-math-2',
                  number: 2,
                  title: 'Sequences, Series & Permutations',
                  pricePaise: 59900,
                  lessons: [
                    {
                      id: 'les-p1-math-2-1',
                      title: 'Part 1 — Arithmetic & Geometric Progressions',
                      duration: '20:15',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-plus-two',
      slug: 'plus-two-commerce',
      title: '+2 Commerce',
      categoryId: 'higher-secondary',
      levelLabel: 'Higher Secondary',
      shortDescription:
        'Board exam preparation for Class 12 Commerce covering Partnership Accounts, Company Accounts, Management, and Macro Economics.',
      thumbnailUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrDtPVR4C9dIL8RI7NjwklQA3LEyRiuKWdJ1wvLLzFjlX7dnbw1DRh5DVsAf0b1o1ErkST3RyZfgo9bg_aARdlzNtlv_hupprPeE-SpyFjK36yJyF6-3d3qRmek47JbLQkESV0UTPOBsBQh5bSjb0sceWBSeRkec9Ukm0iyU9BfX5Yz1eA7c9hxFTmMHcOuhJb85GCkrmS-pBy78KxfnkHfHQrHl3wr0tuZilHsNtOhZhrGSOn9S0zeTm2R-N5Q',
      thumbnailAlt: 'Open business textbook on a sunlit study desk',
      isPublished: true,
      isArchived: false,
      displayOrder: 2,
      years: [
        {
          id: 'yr-plus-two',
          label: '+2 (Class 12)',
          subjects: [
            {
              id: 'sub-p2-accountancy',
              slug: 'partnership-and-company-accounts',
              title: 'Partnership & Company Accounts',
              description:
                'Step-by-step problem solving on partnership admission, retirement, dissolution, share capital, and cash flow statements.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 179900,
              modules: [
                {
                  id: 'mod-p2-acc-1',
                  number: 1,
                  title: 'Partnership Fundamentals & Goodwill',
                  pricePaise: 59900,
                  lessons: [
                    {
                      id: 'les-p2-acc-1-1',
                      title: 'Part 1 — Profit & Loss Appropriation Account',
                      duration: '15:40',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-p2-acc-1-2',
                      title: 'Part 2 — Valuation & Treatment of Goodwill',
                      duration: '19:15',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p2-acc-2',
                  number: 2,
                  title: 'Admission, Retirement & Dissolution',
                  pricePaise: 69900,
                  lessons: [
                    {
                      id: 'les-p2-acc-2-1',
                      title: 'Part 1 — Revaluation Account & Capital Adjustments',
                      duration: '23:10',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p2-acc-3',
                  number: 3,
                  title: 'Company Accounts & Cash Flow Analysis',
                  pricePaise: 69900,
                  lessons: [
                    {
                      id: 'les-p2-acc-3-1',
                      title: 'Part 1 — Issue & Forfeiture of Shares',
                      duration: '21:05',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            },
            {
              id: 'sub-p2-business-studies',
              slug: 'principles-of-management',
              title: 'Principles & Functions of Management',
              description:
                'Board-focused coverage of planning, organising, staffing, directing, controlling, and financial management.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 129900,
              modules: [
                {
                  id: 'mod-p2-bs-1',
                  number: 1,
                  title: 'Principles of Management (Fayol & Taylor)',
                  pricePaise: 49900,
                  lessons: [
                    {
                      id: 'les-p2-bs-1-1',
                      title: 'Part 1 — 14 Principles of Management Explained',
                      duration: '14:25',
                      isFreePreview: true,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-p2-bs-2',
                  number: 2,
                  title: 'Financial Management & Marketing',
                  pricePaise: 59900,
                  lessons: [
                    {
                      id: 'les-p2-bs-2-1',
                      title: 'Part 1 — Capital Structure & Working Capital Decisions',
                      duration: '18:10',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-bcom',
      slug: 'bcom-kerala-university-fyugp',
      title: 'B.Com (Kerala University FYUGP)',
      categoryId: 'undergraduate',
      levelLabel: 'Undergraduate',
      shortDescription:
        'Semester-wise undergraduate commerce courses covering Financial Accounting, Corporate Law, and Income Tax with PYQ discussions.',
      thumbnailUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrC_xqaS0nHyBn9pHUpwFfP0Cmy-9I8i4Dl69AnHwHF6EKnnOAzCrGLew9h9d1kjlE-ZtwGMUOvpYEeVbSOG9UihIv1KbjBc2y9RPFBxc-Roxw_Tw3ummwVvoHk7Y8X1h4j2pQuhC38G1F--KTLqhIQVxO_PduZB0xKuPSwtHqLolBevGjZcl4Pd1IUbLj4zMfESPhCy-OxiAc6keoQpPOkddoofBsf9zEPakFCqjai6VXSMHGW0EkV2nO4',
      thumbnailAlt: 'Commerce textbooks and calculator on a study desk',
      isPublished: true,
      isArchived: false,
      displayOrder: 3,
      years: [
        {
          id: 'yr-bcom-1',
          label: 'Year 1 (Semesters 1 & 2)',
          subjects: [
            {
              id: 'sub-bcom-fin-acc',
              slug: 'financial-accounting-fundamentals',
              title: 'Financial Accounting Fundamentals',
              description:
                'Build strong fundamentals in double-entry bookkeeping, trial balances, depreciation, and final accounts with recorded lessons and notes.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 249900,
              modules: [
                {
                  id: 'mod-bcom-fa-1',
                  number: 1,
                  title: 'Accounting Framework & Double-Entry System',
                  pricePaise: 89900,
                  lessons: [
                    {
                      id: 'les-bcom-fa-1-1',
                      title: 'Part 1 — Conceptual Framework & Accounting Standards',
                      duration: '16:20',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-bcom-fa-1-2',
                      title: 'Part 2 — Journal, Ledger & Subsidiary Books',
                      duration: '20:45',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bcom-fa-2',
                  number: 2,
                  title: 'Depreciation, Provisions & Reserves',
                  pricePaise: 89900,
                  lessons: [
                    {
                      id: 'les-bcom-fa-2-1',
                      title: 'Part 1 — Straight Line vs. Written Down Value Methods',
                      duration: '19:30',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bcom-fa-3',
                  number: 3,
                  title: 'Final Accounts with Adjustments',
                  pricePaise: 99900,
                  lessons: [
                    {
                      id: 'les-bcom-fa-3-1',
                      title: 'Part 1 — Trading, P&L Account & Balance Sheet Problems',
                      duration: '24:50',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            },
            {
              id: 'sub-bcom-corp-law',
              slug: 'corporate-and-business-law',
              title: 'Corporate & Business Law',
              description:
                'Structured, module-by-module recorded lectures covering company law, contracts, and statutory frameworks.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 199900,
              modules: [
                {
                  id: 'mod-bcom-cl-1',
                  number: 1,
                  title: 'Indian Contract Act Essentials',
                  pricePaise: 79900,
                  lessons: [
                    {
                      id: 'les-bcom-cl-1-1',
                      title: 'Part 1 — Offer, Acceptance & Valid Consideration',
                      duration: '15:10',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-bcom-cl-1-2',
                      title: 'Part 2 — Free Consent, Void Agreements & Remedies',
                      duration: '18:55',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bcom-cl-2',
                  number: 2,
                  title: 'Companies Act & Corporate Governance',
                  pricePaise: 99900,
                  lessons: [
                    {
                      id: 'les-bcom-cl-2-1',
                      title: 'Part 1 — Incorporation, MOA, AOA & Share Capital',
                      duration: '22:00',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'yr-bcom-2',
          label: 'Year 2 (Semesters 3 & 4)',
          subjects: [
            {
              id: 'sub-bcom-income-tax',
              slug: 'fundamentals-of-income-tax',
              title: 'Fundamentals of Income Tax',
              description:
                'Step-by-step tax computation from the base, covering residential status and all five heads of income with exam-oriented practice.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 299900,
              modules: [
                {
                  id: 'mod-bcom-it-1',
                  number: 1,
                  title: 'Basic Concepts & Residential Status',
                  pricePaise: 99900,
                  lessons: [
                    {
                      id: 'les-bcom-it-1-1',
                      title: 'Part 1 — Assessment Year, Previous Year & Scope of Income',
                      duration: '17:00',
                      isFreePreview: true,
                      youtubeId: ''
                    },
                    {
                      id: 'les-bcom-it-1-2',
                      title: 'Part 2 — Determining Residential Status Problems',
                      duration: '21:30',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bcom-it-2',
                  number: 2,
                  title: 'Five Heads of Income Computation',
                  pricePaise: 129900,
                  lessons: [
                    {
                      id: 'les-bcom-it-2-1',
                      title: 'Part 1 — Income from Salary & House Property',
                      duration: '25:15',
                      isFreePreview: false,
                      youtubeId: ''
                    },
                    {
                      id: 'les-bcom-it-2-2',
                      title: 'Part 2 — PGBP, Capital Gains & Other Sources',
                      duration: '26:40',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-bba',
      slug: 'bba-commerce-management',
      title: 'BBA (Calicut & MG University)',
      categoryId: 'undergraduate',
      levelLabel: 'Undergraduate',
      shortDescription:
        'Core management and accounting subjects for BBA students, including Cost Accounting, Management Accounting, and Business Regulations.',
      thumbnailUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrDtPVR4C9dIL8RI7NjwklQA3LEyRiuKWdJ1wvLLzFjlX7dnbw1DRh5DVsAf0b1o1ErkST3RyZfgo9bg_aARdlzNtlv_hupprPeE-SpyFjK36yJyF6-3d3qRmek47JbLQkESV0UTPOBsBQh5bSjb0sceWBSeRkec9Ukm0iyU9BfX5Yz1eA7c9hxFTmMHcOuhJb85GCkrmS-pBy78KxfnkHfHQrHl3wr0tuZilHsNtOhZhrGSOn9S0zeTm2R-N5Q',
      thumbnailAlt: 'Business management textbooks on desk',
      isPublished: true,
      isArchived: false,
      displayOrder: 4,
      years: [
        {
          id: 'yr-bba-1',
          label: 'Year 1',
          subjects: [
            {
              id: 'sub-bba-cost',
              slug: 'cost-and-management-accounting',
              title: 'Cost & Management Accounting',
              description:
                'Cost sheet preparation, material & labour variance, marginal costing, and decision-making problems.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 219900,
              modules: [
                {
                  id: 'mod-bba-cost-1',
                  number: 1,
                  title: 'Cost Concepts & Cost Sheet',
                  pricePaise: 89900,
                  lessons: [
                    {
                      id: 'les-bba-cost-1-1',
                      title: 'Part 1 — Elements of Cost & Cost Sheet Format',
                      duration: '14:50',
                      isFreePreview: true,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bba-cost-2',
                  number: 2,
                  title: 'Marginal Costing & Break-Even Analysis',
                  pricePaise: 99900,
                  lessons: [
                    {
                      id: 'les-bba-cost-2-1',
                      title: 'Part 1 — P/V Ratio, BEP & Margin of Safety',
                      duration: '20:10',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'yr-bba-2',
          label: 'Year 2',
          subjects: [
            {
              id: 'sub-bba-reg',
              slug: 'business-regulatory-framework',
              title: 'Business Regulatory Framework',
              description:
                'Legal foundations for managers covering Sale of Goods Act, Consumer Protection, and Negotiable Instruments.',
              teacherName: 'GAIN Faculty',
              completePricePaise: 179900,
              modules: [
                {
                  id: 'mod-bba-reg-1',
                  number: 1,
                  title: 'Sale of Goods & Consumer Protection',
                  pricePaise: 79900,
                  lessons: [
                    {
                      id: 'les-bba-reg-1-1',
                      title: 'Part 1 — Conditions, Warranties & Unpaid Seller',
                      duration: '16:15',
                      isFreePreview: true,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-bca',
      slug: 'bca-commerce-and-computing',
      title: 'BCA (Commerce & Computing)',
      categoryId: 'undergraduate',
      levelLabel: 'Undergraduate',
      shortDescription:
        'Commerce-aligned undergraduate papers for BCA students covering Financial Accounting basics and E-Commerce Business Systems.',
      thumbnailUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrDiwP398xkyetqx80zoVWmFQPhcs-Ffm3AJGd6c3iKsE8Ndpsu6_BsW5tWFDGOJ0aBmGQpYOcIHDzXm-9FMl3VLKyd5cRcwaK6iTb3b8gBmaRamnCIO64G4V44m7Fp0QRBlr1rgvinYJVCkcjaBjtGiux548V0snImKIiXDKYuTPiGCIObfgPnghRUE05M3CFX_JZD0QsL-WBIybdNBVTzLHXO0qwf5T44yb3B79BVcuuf39H2XeEw4x30GTtqOPA',
      thumbnailAlt: 'Laptop and accounting study setup',
      isPublished: true,
      isArchived: false,
      displayOrder: 5,
      years: [
        {
          id: 'yr-bca-1',
          label: 'Core Commerce Papers',
          subjects: [
            {
              id: 'sub-bca-acc',
              slug: 'accounting-for-computing',
              title: 'Financial Accounting for Computing',
              description:
                'Practical accounting concepts tailored for BCA students and computerised accounting workflows.',
              teacherName: 'Sreedevi Siddarth (CA Inter)',
              completePricePaise: 169900,
              modules: [
                {
                  id: 'mod-bca-acc-1',
                  number: 1,
                  title: 'Bookkeeping & Financial Statements',
                  pricePaise: 69900,
                  lessons: [
                    {
                      id: 'les-bca-acc-1-1',
                      title: 'Part 1 — Accounting Cycle & Ledger Overview',
                      duration: '13:45',
                      isFreePreview: true,
                      youtubeId: ''
                    }
                  ]
                },
                {
                  id: 'mod-bca-acc-2',
                  number: 2,
                  title: 'Computerised Accounting Workflows',
                  pricePaise: 79900,
                  lessons: [
                    {
                      id: 'les-bca-acc-2-1',
                      title: 'Part 1 — Vouchers, Trial Balance & Reports',
                      duration: '17:30',
                      isFreePreview: false,
                      youtubeId: ''
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'prog-draft',
      slug: 'unpublished-draft-programme',
      title: 'Unpublished Draft (Hidden)',
      categoryId: 'undergraduate',
      levelLabel: 'Draft',
      shortDescription: 'Must never appear on public pages.',
      thumbnailUrl: '',
      thumbnailAlt: '',
      isPublished: false,
      isArchived: false,
      displayOrder: 99,
      years: []
    }
  ];

  /* ------------------------------------------------------------------------
     Query Helpers
     ------------------------------------------------------------------------ */
  function getPublishedProgrammes() {
    return PROGRAMMES
      .filter(function (p) { return p.isPublished === true && p.isArchived !== true; })
      .sort(function (a, b) { return (a.displayOrder || 0) - (b.displayOrder || 0); });
  }

  function getProgrammeBySlug(slug) {
    if (!slug) return null;
    return getPublishedProgrammes().find(function (p) { return p.slug === slug; }) || null;
  }

  function getSubjectInProgramme(programme, subjectSlug) {
    if (!programme || !subjectSlug) return null;
    var years = programme.years || [];
    for (var i = 0; i < years.length; i += 1) {
      var subjects = years[i].subjects || [];
      for (var j = 0; j < subjects.length; j += 1) {
        if (subjects[j].slug === subjectSlug) {
          return { year: years[i], subject: subjects[j] };
        }
      }
    }
    return null;
  }

  function countProgrammeSubjects(programme) {
    var total = 0;
    (programme.years || []).forEach(function (y) {
      total += (y.subjects || []).length;
    });
    return total;
  }

  function getCategoriesForPublished() {
    var used = {};
    getPublishedProgrammes().forEach(function (p) {
      if (p.categoryId) used[p.categoryId] = true;
    });
    return CATEGORIES.filter(function (c) { return Boolean(used[c.id]); });
  }

  /* ------------------------------------------------------------------------
     Cart, Auth & Ownership Persistence (Safe localStorage Wrapper)
     ------------------------------------------------------------------------ */
  function readJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }

  function getCart() {
    var list = readJson(CART_STORAGE_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveCart(items) {
    writeJson(CART_STORAGE_KEY, items);
    syncCartBadges();
  }

  function getOwnedIds() {
    var list = readJson(OWNED_STORAGE_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function setOwnedIds(ids) {
    writeJson(OWNED_STORAGE_KEY, Array.isArray(ids) ? ids : []);
  }

  function isItemOwned(itemId, subjectId) {
    var owned = getOwnedIds();
    return owned.indexOf(itemId) !== -1 || (subjectId && owned.indexOf(subjectId) !== -1);
  }

  function getAuthState() {
    var state = readJson(AUTH_STORAGE_KEY, { isLoggedIn: false, name: 'Student' });
    return state && typeof state.isLoggedIn === 'boolean'
      ? state
      : { isLoggedIn: false, name: 'Student' };
  }

  function setAuthState(isLoggedIn, name) {
    writeJson(AUTH_STORAGE_KEY, {
      isLoggedIn: Boolean(isLoggedIn),
      name: name || 'Student'
    });
  }

  /**
   * Adds selected items to cart while enforcing GAINTCI deduplication:
   * - Prevents duplicate entries
   * - Adding a complete subject automatically removes any previously added
   *   modules belonging to that subject
   * - Skips modules if their complete subject is already in the cart
   */
  function addItemsToCart(newItems) {
    var cart = getCart().slice();
    var replacedModulesCount = 0;

    (newItems || []).forEach(function (incoming) {
      if (!incoming || !incoming.itemId) return;

      if (incoming.type === 'subject') {
        var beforeLen = cart.length;
        cart = cart.filter(function (existing) {
          return !(existing.type === 'module' && existing.subjectId === incoming.subjectId);
        });
        replacedModulesCount += beforeLen - cart.length;
      }

      if (incoming.type === 'module') {
        var parentSubjectInCart = cart.some(function (existing) {
          return existing.type === 'subject' && existing.subjectId === incoming.subjectId;
        });
        if (parentSubjectInCart) {
          return;
        }
      }

      var alreadyExists = cart.some(function (existing) {
        return existing.itemId === incoming.itemId;
      });
      if (!alreadyExists) {
        cart.push(incoming);
      }
    });

    saveCart(cart);
    return { cart: cart, replacedModulesCount: replacedModulesCount };
  }

  function removeCartItem(itemId) {
    var next = getCart().filter(function (item) {
      return item.itemId !== itemId;
    });
    saveCart(next);
    return next;
  }

  function clearCart() {
    saveCart([]);
  }

  function syncCartBadges() {
    var count = getCart().length;
    var badges = document.querySelectorAll('[data-cart-badge]');
    badges.forEach(function (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('is-hidden', count === 0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncCartBadges);
  } else {
    syncCartBadges();
  }

  global.GainStore = {
    escapeHtml: escapeHtml,
    formatInrFromPaise: formatInrFromPaise,
    getPublishedProgrammes: getPublishedProgrammes,
    getProgrammeBySlug: getProgrammeBySlug,
    getSubjectInProgramme: getSubjectInProgramme,
    countProgrammeSubjects: countProgrammeSubjects,
    getCategoriesForPublished: getCategoriesForPublished,
    getCart: getCart,
    saveCart: saveCart,
    addItemsToCart: addItemsToCart,
    removeCartItem: removeCartItem,
    clearCart: clearCart,
    getOwnedIds: getOwnedIds,
    setOwnedIds: setOwnedIds,
    isItemOwned: isItemOwned,
    getAuthState: getAuthState,
    setAuthState: setAuthState,
    syncCartBadges: syncCartBadges
  };
})(window);
