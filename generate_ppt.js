const pptxgen = require('pptxgenjs');

// 1. Instantiate the Presentation
const pres = new pptxgen();

// Layout and formatting settings
pres.layout = 'LAYOUT_16x9';

// Add Title Slide
let slide1 = pres.addSlide();
slide1.background = { color: '10B981' }; // Green vibe
slide1.addText('Waste-To-Value AI Platform', { x: 0, y: 2, w: '100%', align: 'center', fontSize: 48, color: 'FFFFFF', bold: true });
slide1.addText('Bridging the Gap Between Waste Generation and Economic Opportunity', { x: 0, y: 3.2, w: '100%', align: 'center', fontSize: 24, color: 'E5E7EB' });

// Add Slide: Problem Statement
let slide2 = pres.addSlide();
slide2.addText('Problem Statement', { x: 0.5, y: 0.5, w: '90%', fontSize: 32, bold: true, color: '1F2937' });
slide2.addText([
    { text: '• India produces millions of tons of municipal solid waste annually.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Everyday citizens and entrepreneurs lack the knowledge on how to upcycle raw waste materials into value.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• The informal sector lacks proper safety, resulting in lost economic potential through traditional recycling.\n', options: { bullet: true, fontSize: 20 } }
], { x: 0.5, y: 1.5, w: '90%', h: 3, align: 'left', color: '4B5563' });

// Add Slide: The Solution
let slide3 = pres.addSlide();
slide3.addText('Our Solution: Digital Mentorship', { x: 0.5, y: 0.5, w: '90%', fontSize: 32, bold: true, color: '1F2937' });
slide3.addText([
    { text: '• An intelligent web platform that generates "Upcycling Blueprints" dynamically.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Recommends specific manufacturing steps, tool requirements, and exact retail value in ₹.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Converts environmental liabilities into actionable business strategies based on local domains.\n', options: { bullet: true, fontSize: 20 } }
], { x: 0.5, y: 1.5, w: '90%', h: 3, align: 'left', color: '4B5563' });

// Add Slide: AI Models & Architecture
let slide4 = pres.addSlide();
slide4.addText('AI Models & Technical Architecture', { x: 0.5, y: 0.5, w: '90%', fontSize: 32, bold: true, color: '10B981' });
slide4.addText([
    { text: '1. Fuzzy NLP Parsing Model:', options: { bold: true, fontSize: 18 } },
    { text: '   Correlates English/Hindi inputs, standardizing queries to match our custom JSON Knowledge Graph.\n', options: { fontSize: 18 } },
    { text: '2. Environmental Weighting Algorithm:', options: { bold: true, fontSize: 18 } },
    { text: '   Adjusts financial strategies dynamically based on user location (e.g. Urban boutique pricing vs Rural bulk supply).\n', options: { fontSize: 18 } },
    { text: '3. Contextual Domain Restrictor:', options: { bold: true, fontSize: 18 } },
    { text: '   A safety limit preventing hallucinated advice by restricting outputs to highly vetted premium materials.\n', options: { fontSize: 18 } }
], { x: 0.5, y: 1.5, w: '90%', h: 4, align: 'left', color: '4B5563' });

// Add Slide: Platform Features
let slide5 = pres.addSlide();
slide5.addText('Platform Highlights & Features', { x: 0.5, y: 0.5, w: '90%', fontSize: 32, bold: true, color: '1F2937' });
slide5.addText([
    { text: '• Live Scrap Market Ticker representing real-time commodity data.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Interactive Sustainability Mentor Chatbot for dynamic user queries.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Circular Economy SVG Map visualising industry hubs tracking across Indian states.\n', options: { bullet: true, fontSize: 20 } },
    { text: '• Client-side professional PDF blueprint exporting capabilities.\n', options: { bullet: true, fontSize: 20 } }
], { x: 0.5, y: 1.5, w: '90%', h: 3, align: 'left', color: '4B5563' });

// Add Slide: Future Enhancements (Under Update)
let slide6 = pres.addSlide();
slide6.addText('Phase 2: Future Developments', { x: 0.5, y: 0.5, w: '90%', fontSize: 32, bold: true, color: '3B82F6' });
slide6.addText([
    { text: '• Computer Vision Integration (Visual AI):', options: { bold: true, fontSize: 20 } },
    { text: '  Integrating TensorFlow to allow users to scan waste via their smartphone camera.\n', options: { fontSize: 18 } },
    { text: '• Formal B2B Hub Connection:', options: { bold: true, fontSize: 20 } },
    { text: '  Directly funnelling surplus waste materials to the verified scrap-yards identified on our map.\n', options: { fontSize: 18 } }
], { x: 0.5, y: 1.5, w: '90%', h: 3, align: 'left', color: '4B5563' });

// Export the Presentation
pres.writeFile({ fileName: 'Waste-To-Value-Presentation.pptx' })
    .then(fileName => {
        console.log(`Successfully created: ${fileName}`);
    })
    .catch(err => {
        console.error('Error generating PPT:', err);
    });
