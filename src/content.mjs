// Everything you are likely to edit lives in this file.
// After changing it, run: npm run build

export const site = {
  name: 'DigiTale',
  founder: 'Sanjay Karan',
  // Leave a value as '' and the website hides that row.
  email: '',
  phone: '',          // shown as written, e.g. '+91 98765 43210'
  whatsapp: '',       // digits only with country code, e.g. '919876543210'
  address: 'Chattarpur, New Delhi – 110074',
  hours: '',
  social: { Instagram: '', LinkedIn: '', Facebook: '', X: '' },
  // Optional: a form service URL (Formspree, Web3Forms, your own API) that accepts a JSON POST.
  formEndpoint: '',
};

export const chapters = [
  { id: 'plan', name: 'Plan', line: 'Understand your customers before you invest in reaching them.' },
  { id: 'build', name: 'Build', line: 'The website, app and online store your business needs.' },
  { id: 'tell', name: 'Create', line: 'Videos, posts and articles that people enjoy and share.' },
  { id: 'sell', name: 'Promote', line: 'Campaigns that bring enquiries, orders and repeat customers.' },
];

export const services = [
  { id: 'market-research', ch: 'plan', icon: 'research', name: 'Market research',
    short: 'Understand what your customers need, what concerns them, and which competitors they consider.',
    long: 'We talk to your customers, survey the wider market and study your competitors. You get clear findings you can act on, written in plain language.',
    get: ['Customer interviews and focus groups', 'Surveys and data analysis', 'Competitor review', 'Audience profiles'] },
  { id: 'marketing-plan', ch: 'plan', icon: 'plan', name: 'Marketing plan',
    short: 'One clear document covering what to do, in what order, and at what cost.',
    long: 'A practical plan across digital and traditional channels, built around your budget and goals, with clear targets to measure progress.',
    get: ['Channel and budget split', 'Launch and campaign calendar', 'Goals and KPIs', 'Go-to-market plan'] },
  { id: 'branding', ch: 'plan', icon: 'brand', name: 'Branding and design',
    short: 'A name, logo and identity that people recognise and remember.',
    long: 'From logo to packaging, we design an identity that stays consistent everywhere customers find you, with guidelines your team can follow.',
    get: ['Logo and visual identity', 'Brand voice and messaging', 'Brochures, packaging and print', 'Brand guidelines'] },

  { id: 'web-development', ch: 'build', icon: 'web', name: 'Web development',
    short: 'Fast, secure websites that make it easy for visitors to contact you or buy.',
    long: 'We design and build websites that load quickly, work well on every phone and encourage visitors to contact you. We can also manage your domain, hosting and maintenance.',
    get: ['Business websites and landing pages', 'Domain, hosting and security', 'Conversion testing', 'Maintenance and updates'] },
  { id: 'app-development', ch: 'build', icon: 'app', name: 'Android and iOS apps',
    short: 'Reliable mobile apps that are easy to learn and simple to use.',
    long: 'Native and cross-platform apps, taken from first sketch to store listing, with the back end and admin tools to run them.',
    get: ['App design and prototypes', 'Android, iOS and cross-platform builds', 'Back end and admin panel', 'Store launch and support'] },
  { id: 'ecommerce', ch: 'build', icon: 'shop', name: 'E-commerce and marketplaces',
    short: 'Your own online store, plus product listings on Amazon and Flipkart.',
    long: 'We set up your store, photograph your products, write your listings and keep improving them so that shoppers can find and buy with confidence.',
    get: ['Online store setup', 'Amazon and Flipkart listings', 'Product photography', 'Listing optimisation'] },
  { id: 'ai-automation', ch: 'build', icon: 'auto', name: 'AI and automation',
    short: 'Automate repetitive work so that your team can focus on customers.',
    long: 'We connect your forms, CRM, chat and email so that every enquiry is answered promptly and assigned to the right person.',
    get: ['Chat assistants for site and WhatsApp', 'CRM setup and lead routing', 'Automatic follow-ups', 'Automatic reports'] },

  { id: 'video', ch: 'tell', icon: 'video', name: 'Video content',
    short: 'Reels, product films and brand stories, from script to final cut.',
    long: 'Our team plans, films and edits videos for every platform, from Instagram reels to large exhibition screens.',
    get: ['Reels and short video', 'Product and explainer films', 'Brand stories and testimonials', 'Motion graphics'] },
  { id: 'social-media', ch: 'tell', icon: 'social', name: 'Social media',
    short: 'Active, professional pages with regular posts and prompt replies.',
    long: 'We set up your profiles, plan each month, design the posts and reply to comments, then report on what worked best.',
    get: ['Profile setup and optimisation', 'Monthly content calendar', 'Post design and captions', 'Community replies'] },
  { id: 'content-writing', ch: 'tell', icon: 'write', name: 'Content and copywriting',
    short: 'Clear writing that explains what you offer and why it matters.',
    long: 'Website content, articles and advertisements from writers who first take time to understand your business, written for both customers and search engines.',
    get: ['Website and landing page copy', 'Blogs and articles', 'Ad and email copy', 'Company profiles'] },
  { id: 'influencer', ch: 'tell', icon: 'influence', name: 'Influencer marketing',
    short: 'Work with trusted creators whose audience matches your customers.',
    long: 'We shortlist suitable creators, agree the content and the fee, and measure the results of each partnership.',
    get: ['Creator shortlists', 'Content planning and negotiation', 'Campaign management', 'Results by creator'] },

  { id: 'performance-marketing', ch: 'sell', icon: 'perform', name: 'Performance marketing',
    short: 'Google and Meta ads managed for real enquiries and sales, not only clicks.',
    long: 'We create, test and improve paid campaigns with tracking in place from the first day, and invest more in what performs well.',
    get: ['Google, Meta and YouTube ads', 'Funnels and retargeting', 'Ad creative testing', 'Conversion tracking'] },
  { id: 'seo-analytics', ch: 'sell', icon: 'seo', name: 'SEO and analytics',
    short: 'Appear when people search for you, and understand how they use your website.',
    long: 'We fix the issues that limit your search ranking, create pages around what people search for, and set up reports that are easy to understand.',
    get: ['Technical SEO audit and fixes', 'Keyword and content plan', 'Local SEO and Google profile', 'Analytics dashboards'] },
  { id: 'lead-generation', ch: 'sell', icon: 'leads', name: 'Lead generation',
    short: 'A steady flow of genuine enquiries from interested customers.',
    long: 'We bring in enquiries from several channels and verify them before they reach your sales team, which saves time for everyone.',
    get: ['Multi-channel lead campaigns', 'Landing pages and forms', 'Lead scoring and checks', 'Handover to your CRM'] },
  { id: 'email-whatsapp', ch: 'sell', icon: 'mail', name: 'Email and WhatsApp',
    short: 'Keep your existing customers informed with useful updates and offers.',
    long: 'Useful messages, sent at suitable times, to customers who have agreed to receive them. We manage setup, design, delivery and results.',
    get: ['WhatsApp Business setup', 'Newsletters and offers', 'Cart and repeat-order reminders', 'Contact list management'] },
  { id: 'reputation', ch: 'sell', icon: 'shield', name: 'Online reputation',
    short: 'Build trust with genuine reviews and a strong online presence.',
    long: 'We monitor your reviews, help you respond professionally, and make it easy for satisfied customers to share their experience.',
    get: ['Review monitoring', 'Response writing', 'Review request system', 'Search result improvement'] },
];

export const problems = [
  { say: 'We spend on ads every month and do not know what results we get.',
    fix: 'We track each enquiry back to the ad that brought it, then move your budget to the ads that work best.',
    use: ['performance-marketing', 'seo-analytics'] },
  { say: 'People visit our website but do not contact us.',
    fix: 'We make your website faster, your offer clearer and the enquiry process simpler, then keep testing and improving.',
    use: ['web-development', 'content-writing'] },
  { say: 'We post every day but get very little response.',
    fix: 'We prepare a monthly plan based on the topics your customers care about most.',
    use: ['social-media', 'video'] },
  { say: 'We depend on referrals and need a steady flow of new customers.',
    fix: 'We study how your best customers found you, then run campaigns to reach more people like them.',
    use: ['market-research', 'lead-generation'] },
];

export const steps = [
  { name: 'Discovery', text: 'We learn about your business, review your current marketing, and identify what needs to improve.', out: 'A written audit' },
  { name: 'Strategy', text: 'We choose the channels, tools and content that fit your goal and budget, and prepare a clear schedule.', out: 'A plan with dates and costs' },
  { name: 'Execution', text: 'One team designs, writes, builds and launches in short stages, so you can review progress regularly.', out: 'Live campaigns and pages' },
  { name: 'Optimisation', text: 'We review the results with you, improve what is not working and invest more in what is.', out: 'A clear monthly report' },
];

export const plans = [
  { name: 'Launch', who: 'For new businesses that need a complete and professional start.',
    get: ['Website, domain and hosting', 'Brand setup', 'Social media setup and optimisation', 'Graphics, reels and articles', 'SEO basics', 'Monthly report'] },
  { name: 'Growth', who: 'For established businesses that want to reach more customers.',
    get: ['Everything in Launch', 'Marketplace listings and optimisation', 'Paid ads setup', 'Funnels and retargeting', 'Growth strategy'] },
  { name: 'Single project', who: 'For one specific need, such as an app, a video, a rebrand or an audit.',
    get: ['Fixed scope agreed at the start', 'Any service on this page', 'One point of contact', 'Complete handover at the end'] },
];
