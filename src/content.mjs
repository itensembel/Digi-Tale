// Everything you are likely to edit lives in this file.
// After changing it, run: npm run build

export const site = {
  name: 'DigiTale',
  founder: 'Sanjay Karan',
  // Leave a value as '' and the website hides that row.
  email: '',
  phone: '',          // shown as written, e.g. '+91 98765 43210'
  whatsapp: '',       // digits only with country code, e.g. '919876543210'
  address: '',
  hours: '',
  social: { Instagram: '', LinkedIn: '', Facebook: '', X: '' },
  // Optional: a form service URL (Formspree, Web3Forms, your own API) that accepts a JSON POST.
  formEndpoint: '',
};

export const chapters = [
  { id: 'plan', name: 'Plan', line: 'Know who you are talking to before you spend a rupee on reaching them.' },
  { id: 'build', name: 'Build', line: 'The website, app and store that your marketing sends people to.' },
  { id: 'tell', name: 'Tell', line: 'Content people choose to watch, read and pass on.' },
  { id: 'sell', name: 'Sell', line: 'Campaigns that turn attention into enquiries, orders and repeat customers.' },
];

export const services = [
  { id: 'market-research', ch: 'plan', icon: 'research', name: 'Market research',
    short: 'Find out what your customers need, what they doubt, and who else they are considering.',
    long: 'We talk to your customers, survey the wider market and study your competitors. You get clear findings you can act on, written in plain language.',
    get: ['Customer interviews and focus groups', 'Surveys and data analysis', 'Competitor review', 'Audience profiles'] },
  { id: 'marketing-plan', ch: 'plan', icon: 'plan', name: 'Marketing plan',
    short: 'One document that says what to do, in what order, and what it should cost.',
    long: 'A practical plan across digital and traditional channels, built around your budget and goals, with targets we can both check against.',
    get: ['Channel and budget split', 'Launch and campaign calendar', 'Goals and KPIs', 'Go-to-market plan'] },
  { id: 'branding', ch: 'plan', icon: 'brand', name: 'Branding and design',
    short: 'A name, look and voice that people recognise the second time they see it.',
    long: 'From logo to packaging, we design an identity that holds together everywhere your customer meets you, with guidelines your team can follow.',
    get: ['Logo and visual identity', 'Brand voice and messaging', 'Brochures, packaging and print', 'Brand guidelines'] },

  { id: 'web-development', ch: 'build', icon: 'web', name: 'Web development',
    short: 'Fast, secure websites with one job: make the next step obvious.',
    long: 'We design and build websites that load quickly, work on every phone and lead visitors to act. Domain, hosting and upkeep can sit with us too.',
    get: ['Business websites and landing pages', 'Domain, hosting and security', 'Conversion testing', 'Maintenance and updates'] },
  { id: 'app-development', ch: 'build', icon: 'app', name: 'Android and iOS apps',
    short: 'Mobile apps that are quick to learn and pleasant to come back to.',
    long: 'Native and cross-platform apps, taken from first sketch to store listing, with the back end and admin tools to run them.',
    get: ['App design and prototypes', 'Android, iOS and cross-platform builds', 'Back end and admin panel', 'Store launch and support'] },
  { id: 'ecommerce', ch: 'build', icon: 'shop', name: 'E-commerce and marketplaces',
    short: 'Your own store, plus listings on Amazon and Flipkart that get found.',
    long: 'We set up your store, photograph and write your listings, and keep them tuned so shoppers can find, trust and buy your products.',
    get: ['Online store setup', 'Amazon and Flipkart listings', 'Product photography', 'Listing optimisation'] },
  { id: 'ai-automation', ch: 'build', icon: 'auto', name: 'AI and automation',
    short: 'Hand the repetitive work to software, so your team can talk to customers.',
    long: 'We connect your forms, CRM, chat and email so leads are answered and sorted straight away, and nothing waits in somebody’s inbox.',
    get: ['Chat assistants for site and WhatsApp', 'CRM setup and lead routing', 'Automatic follow-ups', 'Reporting without spreadsheets'] },

  { id: 'video', ch: 'tell', icon: 'video', name: 'Video content',
    short: 'Reels, product films and brand stories, from script to final cut.',
    long: 'Our team plans, shoots and edits video made for the place it will be watched, whether that is a phone in a queue or a screen at an expo.',
    get: ['Reels and short video', 'Product and explainer films', 'Brand stories and testimonials', 'Motion graphics'] },
  { id: 'social-media', ch: 'tell', icon: 'social', name: 'Social media',
    short: 'A page worth following, run by people who reply.',
    long: 'We set up your profiles, plan the month, make the posts and answer the comments, then show you what brought people closer to buying.',
    get: ['Profile setup and optimisation', 'Monthly content calendar', 'Post design and captions', 'Community replies'] },
  { id: 'content-writing', ch: 'tell', icon: 'write', name: 'Content and copywriting',
    short: 'Words that explain what you do and why it matters to the reader.',
    long: 'Website copy, articles and ad lines written by people who learn your business first. Search engines read them well, and so do customers.',
    get: ['Website and landing page copy', 'Blogs and articles', 'Ad and email copy', 'Company profiles'] },
  { id: 'influencer', ch: 'tell', icon: 'influence', name: 'Influencer marketing',
    short: 'Work with creators whose followers already look like your customers.',
    long: 'We shortlist creators by who follows them, agree the brief and the fee, and track what each partnership brings back.',
    get: ['Creator shortlists', 'Briefs and negotiation', 'Campaign management', 'Results by creator'] },

  { id: 'performance-marketing', ch: 'sell', icon: 'perform', name: 'Performance marketing',
    short: 'Google and Meta ads managed by what they bring back, not by clicks.',
    long: 'We build, test and tune paid campaigns with tracking in place from day one, then move budget towards whatever is earning it.',
    get: ['Google, Meta and YouTube ads', 'Funnels and retargeting', 'Ad creative testing', 'Conversion tracking'] },
  { id: 'seo-analytics', ch: 'sell', icon: 'seo', name: 'SEO and analytics',
    short: 'Show up when people search, and see what they do once they arrive.',
    long: 'We fix what holds your site back in search, build pages around what people look for, and set up reports you will want to open.',
    get: ['Technical SEO audit and fixes', 'Keyword and content plan', 'Local SEO and Google profile', 'Analytics dashboards'] },
  { id: 'lead-generation', ch: 'sell', icon: 'leads', name: 'Lead generation',
    short: 'A steady line of people who want what you sell and can buy it.',
    long: 'We bring in enquiries from several channels and filter them before they reach your sales team, so nobody spends the day on wrong numbers.',
    get: ['Multi-channel lead campaigns', 'Landing pages and forms', 'Lead scoring and checks', 'Hand-over to your CRM'] },
  { id: 'email-whatsapp', ch: 'sell', icon: 'mail', name: 'Email and WhatsApp',
    short: 'Stay in touch with people who already said yes once.',
    long: 'Useful messages, sent at sensible times, to people who asked to hear from you. We handle setup, design, sending and results.',
    get: ['WhatsApp Business setup', 'Newsletters and offers', 'Abandoned-cart and win-back flows', 'List building and clean-up'] },
  { id: 'reputation', ch: 'sell', icon: 'shield', name: 'Online reputation',
    short: 'What people find when they look you up should match how good you are.',
    long: 'We watch what is said about you, help you answer it well, and make it easier for happy customers to say so in public.',
    get: ['Review monitoring', 'Response writing', 'Review request system', 'Search result clean-up'] },
];

export const problems = [
  { say: 'We spend on ads every month and can’t say what came back.',
    fix: 'We track each enquiry back to the ad that brought it, then move your budget to the ones that pay.',
    use: ['performance-marketing', 'seo-analytics'] },
  { say: 'People visit our website, look around and leave.',
    fix: 'We make the page faster, the offer clearer and the next step obvious, then test what still stops people.',
    use: ['web-development', 'content-writing'] },
  { say: 'We post every day and nobody seems to notice.',
    fix: 'We post less and mean more: a monthly plan built on what your customers ask about.',
    use: ['social-media', 'video'] },
  { say: 'Our best customers found us by luck.',
    fix: 'We work out how they found you, then build campaigns that make it happen on purpose.',
    use: ['market-research', 'lead-generation'] },
];

export const steps = [
  { name: 'Discovery', text: 'We learn how your business makes money, look over what you already have, and find what is slowing you down.', out: 'A written audit' },
  { name: 'Strategy', text: 'We choose the channels, tools and content that fit your goal and budget, and put them in order.', out: 'A plan with dates and costs' },
  { name: 'Execution', text: 'One team designs, writes, builds and launches in short rounds, so you see work early and often.', out: 'Live campaigns and pages' },
  { name: 'Optimisation', text: 'We read the results with you, stop what isn’t working and put more behind what is.', out: 'A clear monthly report' },
];

export const plans = [
  { name: 'Launch', who: 'For new businesses that need everything set up properly the first time.',
    get: ['Website, domain and hosting', 'Brand setup', 'Social media setup and optimisation', 'Graphics, reels and articles', 'SEO basics', 'Monthly report'] },
  { name: 'Grow', who: 'For working businesses that want more customers from the same effort.',
    get: ['Everything in Launch', 'Marketplace listings and optimisation', 'Paid ads setup', 'Funnels and retargeting', 'Growth strategy'] },
  { name: 'Single project', who: 'For one clear job, such as an app, a film, a rebrand or an audit.',
    get: ['Fixed scope agreed at the start', 'Any service on this page', 'One point of contact', 'Full hand-over at the end'] },
];
