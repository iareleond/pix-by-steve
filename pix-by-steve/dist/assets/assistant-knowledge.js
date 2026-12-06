/* Confirmed business facts only. No model API or external requests. */
(() => {
  const services = Object.freeze({weddings: 'Wedding photography', families: 'Family portraits', corporate: 'Corporate photography'});
  function serviceFor(text) {
    if (/\bwedding(?:s)?\b|\bbride\b|\bgroom\b/.test(text)) return 'weddings';
    if (/\bfamil(?:y|ies)\b/.test(text)) return 'families';
    if (/\bcorporate\b|\bbusiness\b/.test(text)) return 'corporate';
    return '';
  }
  function answer(input) {
    const text = input.toLowerCase().replace(/[’']/g, '');
    const service = serviceFor(text);
    const result = (message, extra = {}) => ({message, service, ...extra});
    if (/\b(price|prices|pricing|cost|costs|rate|rates|quote|packages?|discount|deposit|payment|budget|rand|zar)\b|how much/.test(text))
      return result('Prices and package details haven’t been confirmed on this website. Include your service, date, location, and requirements in an enquiry brief so pricing and inclusions can be confirmed directly. I can help you prepare that brief.', {enquire:true});
    if (/\b(available|availability|free|tomorrow|today)\b|\b20\d{2}\b/.test(text))
      return result('I don’t have access to Steve’s calendar and can’t confirm availability. Add your preferred date to an enquiry brief; availability needs to be confirmed directly before booking.', {enquire:true});
    if (/\b(cancel|refund|deliver|delivery|turnaround|copyright|licen[cs]e|retouch|raw|studio|headshots?|newborn|passport|events?|drone|videography|video|gear|equipment)\b|how long/.test(text))
      return result('That detail hasn’t been confirmed in the website information. I won’t guess. Add the question to your enquiry brief so Steve can confirm the scope, terms, or arrangements directly.', {enquire:true});
    if (/\b(contact|email|whatsapp|phone|call|telephone|number|human|person|speak|send|sent|submit)\b/.test(text))
      return result('Steve’s contact destination is still to be added to this preview. You can prepare and download an enquiry brief here, but I can’t send a message or confirm a booking.', {enquire:true});
    if (/\b(travel|outside|cape town|george|knysna|garden route|durban|johannesburg)\b/.test(text))
      return result('Pix By Steve is based in Mossel Bay, Western Cape. Coverage outside Mossel Bay and travel arrangements need to be confirmed directly. Include your proposed location in your enquiry brief.', {enquire:true});
    if (/\b(where|based|location|located|address|mossel)\b/.test(text))
      return result('Pix By Steve is based in Mossel Bay, Western Cape, South Africa. A studio or street address hasn’t been provided. Include your preferred photography location in your enquiry.', {href:'about.html',link:'About Pix By Steve'});
    if (/\b(enquir\w*|inquir\w*|book|booking|reserve|reservation|hire|appointment)\b/.test(text))
      return result('Let’s put together your photography brief. Choose “Prepare an enquiry” and add your details. You can review and download it here. No message is sent, and dates or bookings aren’t confirmed.', {enquire:true});
    if (/\b(style|posed|posing|pose|flash|lighting|candid|documentary)\b/.test(text))
      return result('Steve’s confirmed approach is posed and flash-lit, with intentional composition and a polished, contemporary finish.', {href:'about.html',link:'Explore the approach'});
    if (/\b(are you|who are you|is this a bot|is this ai|you a bot|you real|automated guide)\b/.test(text))
      return result('I’m the automated Pix By Steve website guide, not Steve. I answer common questions using confirmed website information and help prepare enquiry briefs. I don’t use a live AI model or check a booking calendar.');
    if (/\b(services?|offer|photography|photos|photographs|shoots?)\b/.test(text) && !service)
      return result('Pix By Steve offers wedding photography, family portraits, and corporate photography, based in Mossel Bay. Which service are you interested in?');
    if (service) return result(`${services[service]} is one of Pix By Steve’s confirmed services. The business is based in Mossel Bay, with a posed, flash-lit approach. Explore the service page or prepare an enquiry brief.`, {href:`${service}.html`,link:`Explore ${services[service].toLowerCase()}`,enquire:true});
    if (/^(hi|hello|hey|good morning|good afternoon)[!.\s]*$/.test(text)) return result('Hello. I can help with Pix By Steve’s photography services, location, style, or an enquiry brief. What would you like to know?');
    if (/\b(thanks|thank you)\b/.test(text)) return result('You’re welcome. Ask another photography question or prepare an enquiry whenever you’re ready.');
    return result('I can help with the confirmed photography services, Mossel Bay location, and Steve’s posed, flash-lit style. I don’t have a confirmed answer to that question. You can add it to an enquiry brief for Steve.', {href:'questions.html',link:'Browse questions & answers',enquire:true});
  }
  globalThis.PixConciergeKnowledge = Object.freeze({services, serviceFor, answer});
})();
