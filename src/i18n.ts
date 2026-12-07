// Generated from locales/en/common.json and locales/ar/common.json. Do not edit by hand.
export const en = {
  "meta": {
    "title": "Bracket — The tools you reach for at 2am",
    "description": "Bracket is one place for API request replay, webhook inspection, schema diffing and log search, with the CLI and the dashboard sharing the same state."
  },
  "nav": {
    "product": "Tools",
    "features": "Why Bracket",
    "how": "How it works",
    "pricing": "Pricing",
    "faq": "FAQ",
    "cta": "Install the CLI",
    "menu": "Menu",
    "close": "Close",
    "skip": "Skip to content",
    "lang": "العربية"
  },
  "hero": {
    "eyebrow": "Developer tools",
    "title": "The tools you reach for at 2am",
    "subtitle": "Replay an API request, inspect a webhook, diff a schema and search a week of logs from the same place. The CLI and the dashboard share one state, so the fix you found in the terminal is on screen when you hand it over.",
    "proof": "Free for one workspace · CLI in one line · No card",
    "trust": "12,600 developers use Bracket weekly",
    "photoAlt": "A developer working through logs on two screens",
    "caption": "Debugging a webhook retry in the Bracket CLI"
  },
  "code": {
    "label": "Terminal",
    "title": "bracket replay",
    "lines": [
      "$ bracket replay req_9f2c --env staging",
      "→ POST https://api.northwind.dev/v2/orders",
      "  200 OK · 184 ms · 2 retries",
      "  diff vs req_9f1a: body.items[3].qty 1 → 2",
      "$ bracket webhooks tail --since 15m",
      "  stripe.invoice.paid  ✓ 202 · 61 ms"
    ]
  },
  "stats": {
    "items": [
      {
        "value": "184 ms",
        "label": "median replay round trip"
      },
      {
        "value": "12,600",
        "label": "developers each week"
      },
      {
        "value": "31",
        "label": "webhook providers parsed out of the box"
      },
      {
        "value": "0",
        "label": "agents to install on your server"
      }
    ],
    "note": "Replay and webhook figures from the last 30 days."
  },
  "problem": {
    "eyebrow": "Why one tool",
    "title": "Five tabs and a shared clipboard",
    "text": "Curl in one window, a webhook inspector in another, a schema diff in a third, and a log query you will retype tomorrow because it never got saved.",
    "items": [
      {
        "title": "Replay with a diff",
        "text": "Send a past request again and see exactly what changed in the body, headers and timing."
      },
      {
        "title": "Webhooks parsed properly",
        "text": "31 providers recognised, with signatures verified and failed deliveries queued for a retry you trigger."
      },
      {
        "title": "Shareable state",
        "text": "Every request, query and diff has a link. Paste it in the incident channel and a teammate sees the same screen."
      }
    ]
  },
  "features": {
    "eyebrow": "In the box",
    "title": "Four tools, one workspace",
    "items": [
      {
        "title": "Request replay",
        "text": "Edit headers and body, replay against staging or production, and keep the response as a fixture."
      },
      {
        "title": "Webhook inspector",
        "text": "Signature check, payload diff between deliveries and a manual retry that logs the result."
      },
      {
        "title": "Schema diff",
        "text": "Compare two OpenAPI or GraphQL schemas and see breaking changes before the deploy, not after."
      },
      {
        "title": "Log search",
        "text": "Structured queries over the last 30 days, saved and shared as a link with the time range inside."
      },
      {
        "title": "CLI first",
        "text": "Everything the dashboard does has a command, and every command prints JSON when you pipe it."
      },
      {
        "title": "Environments kept apart",
        "text": "Staging and production credentials never share a view. A replay is labelled with the environment it hit."
      }
    ]
  },
  "steps": {
    "eyebrow": "How it works",
    "title": "Installed in a minute",
    "items": [
      {
        "title": "Install the CLI",
        "text": "One line, a single binary, and bracket login opens the browser once to link the workspace."
      },
      {
        "title": "Point it at your API",
        "text": "Import an OpenAPI file or let Bracket record the first ten requests. Nothing is installed on your servers."
      },
      {
        "title": "Replay and share",
        "text": "Replay the failing call, copy the link into the incident, and the next person starts where you stopped."
      }
    ]
  },
  "social": {
    "eyebrow": "Developers",
    "title": "What people say after an incident",
    "items": [
      {
        "quote": "The replay diff showed a quantity field flipping between retries. We had been staring at the wrong service for two hours.",
        "name": "Nour El Din",
        "role": "Backend engineer, Northwind Tools",
        "avatar": "avatar-1.jpg"
      },
      {
        "quote": "Webhook retries used to mean a script and a prayer. Now it is one command and the payload diff is in the ticket.",
        "name": "Priya Raghavan",
        "role": "Platform lead, Lumen Labs",
        "avatar": "avatar-2.jpg"
      },
      {
        "quote": "The schema diff caught a removed field in review. That would have been a Saturday deploy otherwise.",
        "name": "Jonas Weber",
        "role": "Staff engineer, Berlin",
        "avatar": "avatar-3.jpg"
      }
    ]
  },
  "pricing": {
    "eyebrow": "Pricing",
    "title": "Free for one workspace",
    "subtitle": "Teams pay per seat, and the CLI is the same binary on every plan.",
    "monthly": "Monthly",
    "yearly": "Yearly",
    "yearlyNote": "Save 20%",
    "note": "Prices in USD per seat. Self-hosted runners available on Enterprise.",
    "popular": "Most teams pick this",
    "tiers": [
      {
        "name": "Solo",
        "desc": "One workspace, one person",
        "priceMonthly": "Free",
        "priceYearly": "Free",
        "period": "forever",
        "features": [
          "Request replay",
          "Webhook inspector",
          "7 days of logs",
          "CLI"
        ],
        "cta": "Install the CLI"
      },
      {
        "name": "Team",
        "desc": "Shared workspace and links",
        "priceMonthly": "$24",
        "priceYearly": "$19",
        "period": "per seat",
        "features": [
          "30 days of logs",
          "Schema diff",
          "Shared links",
          "Slack alerts",
          "Environments"
        ],
        "cta": "Start free trial"
      },
      {
        "name": "Enterprise",
        "desc": "Self-hosted and audited",
        "priceMonthly": "Custom",
        "priceYearly": "Custom",
        "period": "per year",
        "features": [
          "Self-hosted runners",
          "SSO and SCIM",
          "Audit log",
          "Named support",
          "Custom retention"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "Before you install",
    "items": [
      {
        "q": "Does anything run on my servers?",
        "a": "No. Bracket talks to your API from outside, and the optional self-hosted runner on Enterprise is a container you control."
      },
      {
        "q": "Where are my requests stored?",
        "a": "In the region you pick at setup, encrypted at rest, with a 7 or 30 day retention depending on your plan. You can delete any request by link."
      },
      {
        "q": "Can I use it without the dashboard?",
        "a": "Yes. The CLI covers replay, webhook tail and schema diff, and prints JSON so it fits in a script."
      },
      {
        "q": "Do you support GraphQL?",
        "a": "Schema diff and replay work with GraphQL today. Log search understands GraphQL operation names as a field."
      }
    ]
  },
  "final": {
    "title": "Install it before the next incident",
    "text": "One line for the CLI, one workspace free forever.",
    "cta": "Install the CLI",
    "note": "Free workspace · CLI in one line · No card",
    "photoAlt": "A terminal window with API requests on a dark screen"
  },
  "form": {
    "label": "Work email",
    "placeholder": "you@company.dev",
    "button": "Get the install link",
    "errorRequired": "Enter your work email to continue.",
    "errorEmail": "That address does not look right. Check it and try again.",
    "success": "Thanks. The install link is on the way.",
    "privacyNote": "We use your email only to send the install link."
  },
  "footer": {
    "tagline": "Replay, inspect, diff and search, from one workspace.",
    "product": "Product",
    "company": "Company",
    "privacy": "Privacy policy",
    "terms": "Terms of service",
    "rights": "All rights reserved.",
    "privacyText": "This is a demo privacy notice. Bracket stores request payloads for your retention window and deletes them on request.",
    "termsText": "This is a demo terms notice. Team plans are billed per seat and can be cancelled any time."
  },
  "cookie": {
    "text": "We use cookies to remember your language and keep you signed in.",
    "accept": "Accept",
    "decline": "Decline"
  },
  "misc": {
    "demo": "Demo data",
    "backTop": "Back to top"
  }
} as const
export const ar = {
  "meta": {
    "title": "براكِت — الأدوات التي تفتحها الثانية صباحًا",
    "description": "براكِت مكان واحد لإعادة إرسال طلبات API وفحص الويب هوك ومقارنة المخططات والبحث في السجلات، والأداة السطرية ولوحة التحكم بحالة واحدة."
  },
  "nav": {
    "product": "الأدوات",
    "features": "لماذا براكِت",
    "how": "كيف يعمل",
    "pricing": "الأسعار",
    "faq": "أسئلة",
    "cta": "ثبّت الأداة",
    "menu": "القائمة",
    "close": "إغلاق",
    "skip": "تخطَّ إلى المحتوى",
    "lang": "English"
  },
  "hero": {
    "eyebrow": "أدوات المطورين",
    "title": "الأدوات التي تفتحها الثانية صباحًا",
    "subtitle": "أعد إرسال طلب API، افحص ويب هوك، قارن مخططين وابحث في أسبوع من السجلات من مكان واحد. الأداة السطرية ولوحة التحكم بحالة واحدة، فيظهر الإصلاح الذي وجدته في الطرفية على الشاشة عند التسليم.",
    "proof": "مجاني لمساحة عمل واحدة · الأداة في سطر واحد · بلا بطاقة",
    "trust": "١٢٦٠٠ مطور يستخدمون براكِت أسبوعيًا",
    "photoAlt": "مطور يراجع السجلات على شاشتين",
    "caption": "تصحيح إعادة ويب هوك في أداة براكِت"
  },
  "code": {
    "label": "الطرفية",
    "title": "bracket replay",
    "lines": [
      "$ bracket replay req_9f2c --env staging",
      "→ POST https://api.northwind.dev/v2/orders",
      "  200 OK · 184 ms · 2 retries",
      "  diff vs req_9f1a: body.items[3].qty 1 → 2",
      "$ bracket webhooks tail --since 15m",
      "  stripe.invoice.paid  ✓ 202 · 61 ms"
    ]
  },
  "stats": {
    "items": [
      {
        "value": "١٨٤ مللي",
        "label": "وسيط زمن إعادة الإرسال"
      },
      {
        "value": "١٢٦٠٠",
        "label": "مطور كل أسبوع"
      },
      {
        "value": "٣١",
        "label": "مزوّد ويب هوك مدعوم جاهزًا"
      },
      {
        "value": "٠",
        "label": "وكلاء تُثبَّت على خادمك"
      }
    ],
    "note": "أرقام إعادة الإرسال والويب هوك لآخر ٣٠ يومًا."
  },
  "problem": {
    "eyebrow": "لماذا أداة واحدة",
    "title": "خمسة تبويبات وحافظة مشتركة",
    "text": "curl في نافذة وفحص ويب هوك في أخرى ومقارنة مخطط في ثالثة واستعلام سجلات ستعيد كتابته غدًا لأنه لم يُحفظ.",
    "items": [
      {
        "title": "إعادة إرسال مع مقارنة",
        "text": "أعد إرسال طلب سابق واعرف بالضبط ما تغيّر في الجسم والترويسات والتوقيت."
      },
      {
        "title": "ويب هوك مقروء فعلًا",
        "text": "٣١ مزوّدًا معروفًا مع تحقق من التوقيع، والتسليمات الفاشلة تُصفّ لإعادة محاولة تطلقها أنت."
      },
      {
        "title": "حالة قابلة للمشاركة",
        "text": "لكل طلب واستعلام ومقارنة رابط. ألصقه في قناة الحادث ويرى زميلك الشاشة نفسها."
      }
    ]
  },
  "features": {
    "eyebrow": "في الصندوق",
    "title": "أربع أدوات ومساحة عمل واحدة",
    "items": [
      {
        "title": "إعادة إرسال الطلبات",
        "text": "عدّل الترويسات والجسم وأعد الإرسال إلى التجربة أو الإنتاج واحفظ الرد كحالة اختبار."
      },
      {
        "title": "فاحص الويب هوك",
        "text": "تحقق من التوقيع ومقارنة الحمولة بين التسليمات وإعادة محاولة يدوية تُسجّل النتيجة."
      },
      {
        "title": "مقارنة المخططات",
        "text": "قارن مخططي OpenAPI أو GraphQL واعرف التغييرات الكاسرة قبل النشر لا بعده."
      },
      {
        "title": "البحث في السجلات",
        "text": "استعلامات منظمة على آخر ٣٠ يومًا، محفوظة ومشاركة برابط يحمل المدى الزمني."
      },
      {
        "title": "الأداة السطرية أولًا",
        "text": "كل ما تفعله اللوحة له أمر، وكل أمر يطبع JSON عند التمرير."
      },
      {
        "title": "بيئات منفصلة",
        "text": "بيانات التجربة والإنتاج لا تتشارك عرضًا. وكل إعادة إرسال تحمل اسم البيئة التي أصابتها."
      }
    ]
  },
  "steps": {
    "eyebrow": "كيف يعمل",
    "title": "مثبت في دقيقة",
    "items": [
      {
        "title": "ثبّت الأداة",
        "text": "سطر واحد وملف تنفيذي واحد، وbracket login يفتح المتصفح مرة لربط المساحة."
      },
      {
        "title": "وجّهها إلى واجهتك",
        "text": "استورد ملف OpenAPI أو دع براكِت تسجل أول عشرة طلبات. لا شيء يُثبَّت على خوادمك."
      },
      {
        "title": "أعد الإرسال وشارك",
        "text": "أعد إرسال النداء الفاشل وانسخ الرابط في الحادث، فيبدأ التالي من حيث توقفت."
      }
    ]
  },
  "social": {
    "eyebrow": "المطورون",
    "title": "ما يقوله الناس بعد حادث",
    "items": [
      {
        "quote": "مقارنة إعادة الإرسال أظهرت حقل كمية يتغير بين المحاولات. كنا نحدق في الخدمة الخطأ ساعتين.",
        "name": "نور الدين",
        "role": "مهندس باك إند، نورث ويند تولز",
        "avatar": "avatar-1.jpg"
      },
      {
        "quote": "إعادة محاولة الويب هوك كانت تعني سكربتًا ودعاءً. الآن أمر واحد ومقارنة الحمولة في التذكرة.",
        "name": "بريا راغافان",
        "role": "قائدة منصة، لومِن لابز",
        "avatar": "avatar-2.jpg"
      },
      {
        "quote": "مقارنة المخططات أمسكت بحقل محذوف في المراجعة. لولاها كان النشر يوم سبت.",
        "name": "يوناس فيبر",
        "role": "مهندس أول، برلين",
        "avatar": "avatar-3.jpg"
      }
    ]
  },
  "pricing": {
    "eyebrow": "الأسعار",
    "title": "مجاني لمساحة عمل واحدة",
    "subtitle": "الفرق تدفع لكل مقعد، والأداة السطرية نفسها في كل خطة.",
    "monthly": "شهري",
    "yearly": "سنوي",
    "yearlyNote": "وفّر ٢٠٪",
    "note": "الأسعار بالدولار لكل مقعد. مشغلات مستضافة ذاتيًا في خطة المؤسسات.",
    "popular": "معظم الفرق تختارها",
    "tiers": [
      {
        "name": "فردي",
        "desc": "مساحة واحدة وشخص واحد",
        "priceMonthly": "مجانًا",
        "priceYearly": "مجانًا",
        "period": "دائمًا",
        "features": [
          "إعادة إرسال الطلبات",
          "فاحص الويب هوك",
          "٧ أيام سجلات",
          "الأداة السطرية"
        ],
        "cta": "ثبّت الأداة"
      },
      {
        "name": "الفريق",
        "desc": "مساحة مشتركة وروابط",
        "priceMonthly": "٢٤$",
        "priceYearly": "١٩$",
        "period": "لكل مقعد",
        "features": [
          "٣٠ يومًا من السجلات",
          "مقارنة المخططات",
          "روابط مشتركة",
          "تنبيهات سلاك",
          "بيئات متعددة"
        ],
        "cta": "ابدأ التجربة"
      },
      {
        "name": "المؤسسات",
        "desc": "استضافة ذاتية وتدقيق",
        "priceMonthly": "حسب الطلب",
        "priceYearly": "حسب الطلب",
        "period": "سنويًا",
        "features": [
          "مشغلات ذاتية",
          "SSO وSCIM",
          "سجل تدقيق",
          "دعم بالاسم",
          "مدة حفظ مخصصة"
        ],
        "cta": "تواصل معنا"
      }
    ]
  },
  "faq": {
    "eyebrow": "أسئلة",
    "title": "قبل أن تثبّت",
    "items": [
      {
        "q": "هل يعمل شيء على خوادمي؟",
        "a": "لا. براكِت يتحدث إلى واجهتك من الخارج، والمشغل الذاتي الاختياري في خطة المؤسسات حاوية تديرها أنت."
      },
      {
        "q": "أين تُحفظ طلباتي؟",
        "a": "في المنطقة التي تختارها عند الإعداد، مشفرة عند الراحة، مع حفظ ٧ أو ٣٠ يومًا حسب خطتك. ويمكنك حذف أي طلب برابطه."
      },
      {
        "q": "هل أستخدمها بلا لوحة تحكم؟",
        "a": "نعم. الأداة السطرية تغطي الإعادة والويب هوك والمخطط، وتطبع JSON لتناسب أي سكربت."
      },
      {
        "q": "هل تدعمون GraphQL؟",
        "a": "المقارنة والإعادة تعملان مع GraphQL اليوم، والبحث في السجلات يفهم اسم العملية كحقل."
      }
    ]
  },
  "final": {
    "title": "ثبّتها قبل الحادث القادم",
    "text": "سطر واحد للأداة ومساحة عمل مجانية دائمًا.",
    "cta": "ثبّت الأداة",
    "note": "مساحة مجانية · سطر واحد · بلا بطاقة",
    "photoAlt": "نافذة طرفية تعرض طلبات API على شاشة داكنة"
  },
  "form": {
    "label": "بريد العمل",
    "placeholder": "you@company.dev",
    "button": "احصل على رابط التثبيت",
    "errorRequired": "أدخل بريد العمل للمتابعة.",
    "errorEmail": "هذا العنوان لا يبدو صحيحًا. تحقق منه وحاول مرة أخرى.",
    "success": "شكرًا. رابط التثبيت في طريقه إليك.",
    "privacyNote": "نستخدم بريدك لإرسال رابط التثبيت فقط."
  },
  "footer": {
    "tagline": "إعادة إرسال وفحص ومقارنة وبحث من مساحة واحدة.",
    "product": "المنتج",
    "company": "الشركة",
    "privacy": "سياسة الخصوصية",
    "terms": "شروط الخدمة",
    "rights": "جميع الحقوق محفوظة.",
    "privacyText": "هذا إشعار خصوصية تجريبي. يحفظ براكِت حمولات الطلبات لمدة الحفظ المحددة ويحذفها عند الطلب.",
    "termsText": "هذا إشعار شروط تجريبي. خطط الفريق تُحسب لكل مقعد ويمكن إلغاؤها في أي وقت."
  },
  "cookie": {
    "text": "نستخدم ملفات تعريف الارتباط لتذكّر لغتك وإبقائك مسجلًا.",
    "accept": "قبول",
    "decline": "رفض"
  },
  "misc": {
    "demo": "بيانات تجريبية",
    "backTop": "إلى الأعلى"
  }
} as const
export type Lang = 'en' | 'ar'
export const dicts: Record<Lang, unknown> = { en, ar }
export function getText(dict: unknown, path: string): string {
  const parts = path.split('.')
  let cur: unknown = dict
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[p]
    else return path
  }
  return typeof cur === 'string' ? cur : path
}
export function getList<T = unknown>(dict: unknown, path: string): T[] {
  const parts = path.split('.')
  let cur: unknown = dict
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[p]
    else return []
  }
  return Array.isArray(cur) ? (cur as T[]) : []
}
export function loadLang(storageKey: string): Lang {
  try { const v = localStorage.getItem(storageKey); return v === 'ar' ? 'ar' : 'en' } catch { return 'en' }
}
export function saveLang(storageKey: string, lang: Lang): void {
  try { localStorage.setItem(storageKey, lang) } catch { /* storage unavailable */ }
}
