export const DEFAULT_SETTINGS = {
  announcements: {
    enabled: true,
    interval_ms: 4000,
    items: [
      { id: 'a1', text: 'Bannu Masala — Khushboo Aur Zaiqa, Har Ghar Ke Naam', enabled: true },
      { id: 'a2', text: 'Shop Your Favourite Masalay Online', enabled: true },
      { id: 'a3', text: 'Fresh Flavour. Behtareen Zaiqa. Bannu Masala.', enabled: true },
      { id: 'a4', text: 'Special Deals Available — Explore Our Offers', enabled: true },
      { id: 'a5', text: 'Delivery Across Pakistan', enabled: true },
    ],
  },
  hero: {
    enabled: true,
    badge: 'Premium Handcrafted Quality',
    headline: 'Har Pakwan Ka Asal Zaiqa',
    highlight: 'Bannu Masala',
    subheading: 'Apne khanay mein laayein lajawab khushboo aur bharpoor zaiqa.',
    primary_label: 'Shop Now',
    primary_link: '/products',
    secondary_label: 'Explore Deals',
    secondary_link: '/deals',
    desktop_image: '',
    mobile_image: '',
  },
  store: {
    whatsapp: '923099907713',
    phone: '+92 309 9907713',
    email: 'info@bannumasala.pk',
    address: 'Dalazak Road, Main Gujar, Peshawar, Pakistan',
    founded: 1988,
    hours: 'Mon – Sat: 9:00 AM – 9:00 PM',
    facebook: 'https://www.facebook.com/bannumasala',
    instagram: 'https://www.instagram.com/bannumasala786/',
    tiktok: 'https://www.tiktok.com/@bannumasala786',
  },
  shipping: {
    flat_rate: 200,
    free_threshold: 0,
    areas: 'Across Pakistan',
    delivery_days: '2 to 4 working days',
    note: 'Safe and secure packaging with reliable courier partners across Pakistan.',
  },
  payment: {
    cod_enabled: true,
    methods: ['Cash on Delivery (COD)', 'EasyPaisa / JazzCash (on request)', 'Bank Transfer'],
  },
  homepage: {
    show_categories: true,
    show_deals: true,
    show_reviews: true,
    show_brand_story: true,
    reviews_limit: 6,
  },
  pixel: {
    enabled: true,
    meta_pixel_id: '',
  },
  deal_popup: {
    enabled: true,
    badge_text: 'Famous Deal • Save Money',
    button_text: 'Claim Deal & Add to Cart',
    inline_text: 'Save more with our Combo Deal:',
    dismiss_text: 'No thanks, continue with single item',
    delay_seconds: 3.5,
  },
  policies: {
    shipping: `### Delivery Timelines
• Major Cities (Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Multan, Faisalabad): 2 to 4 working days.
• Other Cities & Towns: 3 to 5 working days.
• Remote / Rural Areas: 4 to 6 working days depending on courier accessibility.

### Shipping Rates & Free Delivery
• Standard Flat Rate: Rs 200 delivery charges across Pakistan.
• Free Delivery: Applicable on promotional deals or orders exceeding the free shipping threshold.

### Order Processing & Dispatch
• Orders confirmed before 3:00 PM are dispatched on the same or next working day.
• You will receive SMS & WhatsApp tracking updates as soon as your parcel is dispatched.
• Courier Partners: TCS, Trax, Call Courier, and Leopards.

### Parcel Inspection & Delivery
• Please ensure your phone is active and address is complete with nearest landmarks.
• In case of delivery delays or failed attempts, courier will re-attempt delivery or contact you via phone.`,

    returns: `### 7-Day Satisfaction Guarantee
At Bannu Masala, customer satisfaction and quality are our top priorities. If you receive a damaged, leaked, expired, or incorrect item, we offer an immediate replacement or full refund within 7 days of delivery.

### Return Conditions
• Unopened & Sealed: Spices must be in original condition with seal intact.
• Damaged / Quality Issue: If the parcel was damaged during transit or quality is compromised, take a quick photo or video and share with us on WhatsApp.

### How to Request a Return or Replacement
1. Message us on WhatsApp (+92 309 9907713) with your Order ID (#BM-XXX) and photos of the item.
2. Our customer service team will respond within 24 hours.
3. If approved, we will arrange a replacement parcel dispatched immediately at no additional shipping cost.

### Refund Method & Timeline
• Refunds are transferred directly via EasyPaisa, JazzCash, or Direct Bank Transfer.
• Refund processing takes 2 to 3 business days after verification.`,

    privacy: `### Information We Collect
When you order from Bannu Masala, we collect essential delivery details:
• Full Name
• Delivery Address & City
• Active Phone Number & WhatsApp
• Email Address (optional)

### How We Use Your Information
• Processing and dispatching your spice orders.
• Sending order confirmation, WhatsApp tracking updates, and delivery alerts.
• Responding to your questions, feedback, and customer support queries.

### 100% Privacy Protection & Confidentiality
• We NEVER sell, lease, trade, or distribute your personal details to any marketing agencies or third parties.
• Your data is kept strictly confidential within Bannu Masala's internal fulfillment team.
• Payment details are handled securely; we never store bank credentials or credit card numbers.

### Contact Us Regarding Your Privacy
If you wish to view, update, or permanently delete your contact data from our system, please reach out to us on WhatsApp (+92 309 9907713).`,

    terms: `### Authenticity & Purity Guarantee
Every pack of Bannu Masala is handcrafted from authentic, whole, and fresh ground spices sourced directly from Bannu, KPK. We guarantee pure ingredients without artificial colors, chemical preservatives, or fillers.

### Pricing & Taxes
• All prices on the website are displayed in Pakistani Rupees (PKR) and include all applicable taxes.
• Prices are subject to change without notice in line with raw spice market fluctuations.
• In the event of a technical pricing error, we will contact you before processing the order.

### Order Placement & Verification
• Placing an order constitutes an offer to purchase.
• All Cash on Delivery (COD) orders may be verified via WhatsApp message or quick phone call before dispatch.
• Bannu Masala reserves the right to cancel orders with unverified contact information or suspected fraudulent details.

### Cancellation Policy
• You may cancel your order at any time before it is marked as 'Dispatched' by contacting our WhatsApp hotline (+92 309 9907713).
• Once dispatched, orders cannot be cancelled mid-transit.

### Customer Support
For any disputes, bulk wholesale queries, or assistance, please contact Hassan Irfan and the Bannu Masala team via WhatsApp or phone at +92 309 9907713.`,

    faq: `### Frequently Asked Questions

#### Q1: What makes Bannu Masala different from commercial boxed spices?
Our spices are freshly ground in small artisanal batches from authentic whole spices sourced directly from Bannu, KPK. Unlike mass-manufactured commercial spices, we use zero preservatives, zero artificial food colouring, and zero starch fillers — giving you the true aroma and robust taste of authentic homemade cooking.

#### Q2: How long does delivery take across Pakistan?
Most orders to major cities (Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Multan) arrive within 2 to 4 working days. Remote or rural towns typically take 3 to 5 working days.

#### Q3: What payment options do you offer?
We offer Cash on Delivery (COD) across Pakistan so you only pay when your parcel is delivered into your hands. If you prefer advance payment, we also accept EasyPaisa, JazzCash, and direct online bank transfer upon request.

#### Q4: How should I store Bannu Masala to preserve maximum freshness?
Store your spices in an airtight jar in a cool, dry place away from direct sunlight, heat, and moisture. Do not use wet spoons. Under proper storage, our spices maintain their full aroma and potency for up to 12 months.

#### Q5: Can I order in bulk or wholesale for my restaurant / catering business?
Yes! We supply several restaurants and caterers across Pakistan. For bulk pricing and custom packaging, please contact Hassan Irfan directly on WhatsApp at +92 309 9907713.

#### Q6: How do I track my parcel?
As soon as your parcel is handed over to our courier partner (TCS / Trax / Call Courier), you will receive a WhatsApp and SMS notification with your tracking number and live tracking link. You can also visit the Track Order page on our website.`,
  },
};

export const SETTINGS_KEYS = Object.keys(DEFAULT_SETTINGS);
