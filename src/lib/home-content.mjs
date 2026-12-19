// Homepage wording, copied from the previous site.
export const L = p => p;
export const services = [
 ['GMB','Professional management of your Google Business Profile to strengthen local presence and customer trust.','/services/google-business-profile-management'],
 ['Google Virtual Tour 360','Help customers explore your business space with an immersive 360° virtual tour before they visit.','/services/google-virtual-tour-360'],
 ['Google Map Services','Build stronger local visibility and help your business get discovered when customers search on Google Maps.','/services/google-map-services'],
 ['AI Marketing','Use AI-powered strategies and digital tools to improve marketing efficiency, visibility and customer engagement.','/services/ai-marketing'],
 ['Digital Marketing','Strategic digital marketing solutions designed to increase visibility, reach the right audience and generate opportunities.','/services/digital-marketing'],
 ['Social Media Management','Create a consistent social presence with engaging content, strategic planning and professional account management.','/services/social-media-management'],
 ['Website Development','Modern, responsive websites designed to represent your business professionally and convert visitors into customers.','/services/website-development'],
 ['Real Estate Marketing','Digital marketing strategies built specifically to help real estate businesses reach buyers, investors and enquiries.','/services/real-estate-marketing'],
].map(([t,d,h]) => ({t,d,h:L(h)}));
export const cities = ['Pune','Navi Mumbai','Goa','Nashik'].map(n => {
  const s = n.toLowerCase().replace(' ','-');
  return {n, links:[['GMB',L('/services/gmb-service-in-'+s)],['Digital Marketing',L('/services/digital-marketing-services-in-'+s)],['Website Development',L('/services/website-development-company-in-'+s)]]};
});
export const about = [
 'Unicorn Nexus 360 helps businesses build a stronger digital presence and connect with customers in the places where they are already searching.',
 'From Google Maps and Google Business Profile management to digital marketing, AI marketing, websites, social media and real estate marketing, we bring multiple digital solutions together under one roof.',
 'Our approach focuses on creating a professional online presence that builds visibility, trust and meaningful business opportunities.'];
export const why = [
 ['Built Around Your Business','We do not believe in one-size-fits-all digital marketing. Every business has different goals, customers and challenges. Our solutions are structured around what your business actually needs.'],
 ['Google Visibility','Strengthen your presence across Google Maps and Google Business Profile so customers can discover your business more easily.'],
 ['AI-Powered Thinking','Use modern AI-driven strategies and digital technologies to make your marketing smarter, faster and more effective.'],
 ['Complete Digital Solutions','From websites and social media to digital marketing and local visibility, we bring your important digital services together.'],
 ['Pan-India Reach','Our digital solutions are designed to help businesses build visibility and connect with customers across India.']];
export const facts = [['360°','Digital Approach'],['8+','Digital Services'],['AI','Driven Solutions'],['India','Wide Reach']];
export const how = [
 ['Discover','Understand Your Digital Presence','We analyze your business presence across Google Maps, Google Business Profile and social platforms to understand where your business currently stands.'],
 ['Optimize','Strengthen Your Digital Foundation','We optimize your Google Business Profile, virtual tour, reviews and important digital assets to create a stronger and more professional online presence.'],
 ['Engage','Reach the Right Customers','We use digital marketing, social media and AI-powered strategies to increase visibility, engagement and customer trust across the digital channels that matter.'],
 ['Convert','Turn Visibility Into Business Growth','We help turn digital visibility into trust, enquiries and meaningful business opportunities by creating a stronger customer journey online.']];
export const industries = [
 ['Schools &amp; Education','Build stronger online visibility and help students and parents discover your institution.'],
 ['Hospitals &amp; Healthcare','Improve digital presence and make your healthcare services easier to discover online.'],
 ['Manufacturing','Showcase your manufacturing capabilities and connect your business with new opportunities.'],
 ['Hotels &amp; Resorts','Increase online visibility and help guests discover your hotel, resort or hospitality business.'],
 ['IT &amp; Technology','Create a professional digital presence for technology companies, IT firms and startups.'],
 ['Real Estate','Reach buyers, investors and property seekers with stronger digital visibility.'],
 ['Political Leaders','Build a professional digital presence and improve online visibility across important platforms.'],
 ['Commercial Businesses','Digital solutions for shops, offices, professional services and businesses across industries.']];
export const clients = [
 ['PCMC Mayor Office','Government','pcmc'],['EURO Kids School','Education','eurokids'],['Sarthak English Medium School','Education','sarthak'],['Yellow Stone Resort','Hospitality, Goa','yellowstone'],
 ['Saidham Multispecialist Hospital','Healthcare, Bhosari','saidham'],['Nexus Automotive','Automotive','nexus'],['Kedar Engineering','Engineering','kedar'],['Shraddha Management Consultancy','Business Consultancy','shraddha']];
export const quotes = [
 ['Unicorn Nexus helped us improve our online visibility and made it much easier for customers to find our business online.','PCMC Mayor Office','Digital Visibility'],
 ['The team understood our requirements and helped us create a much stronger digital presence for our school.','Euro Kids School','Education'],
 ['Professional service, clear communication and a strong focus on improving our online presence.','Sarthak English Medium School','Education'],
 ['Our digital presence looks much more professional now. The team has been supportive throughout the process.','Yellow Stone Resort','Hospitality, Goa'],
 ['Unicorn Nexus provided us with practical digital solutions and helped us strengthen our business visibility online.','Shraddha Management Consultancy','Business Consultancy']];
export const T = {
 lead:'Virtually Real, Digitally Visible. We help businesses build stronger digital visibility through Google Maps, digital marketing, AI marketing, websites, social media and more.',
 svc:'From local visibility to complete digital marketing, we provide the services your business needs to build, manage and grow its online presence.',
 why:'Your digital presence should work together as one powerful system. We combine technology, creativity and strategy to help businesses become easier to discover, trust and choose.',
 how:'We help businesses grow by improving how customers find, trust, engage with and choose them online.',
 ind:'From local businesses to large organizations, we help businesses build stronger visibility, reach customers and grow digitally.',
 more:'We work with businesses across different sectors and create digital strategies based on their individual goals.',
 cli:'From schools and hospitals to manufacturing, hospitality, IT, real estate and commercial businesses, we help organizations build stronger digital visibility.',
 tes:'Real experiences from businesses that have worked with Unicorn Nexus 360 to improve their digital visibility.',
 cta:'Let’s build the digital presence that gets your business found, trusted and chosen — across Google Maps, marketing, web and more.',
 con:'Ready to improve your digital visibility? Get in touch with Unicorn Nexus 360 and let’s discuss how we can help your business grow online.',
 foot:'Virtually Real, Digitally Visible. Helping businesses build stronger digital visibility and sustainable growth across India.'};

export const waIcon = '<svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M19.11 17.21c-.27-.14-1.59-.78-1.84-.87-.25-.09-.43-.14-.61.14-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.57.66.21 1.26.18 1.74.11.53-.08 1.59-.65 1.81-1.27.23-.62.23-1.15.16-1.27-.07-.11-.25-.18-.52-.32z"/><path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.47 1.72 6.42L3.1 28.8l6.56-1.72a12.76 12.76 0 0 0 6.35 1.68c7.06 0 12.8-5.74 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.37c-2.01 0-3.98-.54-5.7-1.57l-.41-.24-3.89 1.02 1.04-3.79-.27-.39a10.58 10.58 0 1 1 9.24 4.97z"/></svg>';

