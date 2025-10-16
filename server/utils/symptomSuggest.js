module.exports = function suggestDoctor(symptomsText){
  // Very simple keyword mapping. Replace with real AI model or external API.
  const text = (symptomsText||'').toLowerCase();

  // Dental issues
  if(text.includes('tooth') || text.includes('dental') || text.includes('teeth') || text.includes('mouth')) return {specialization:'Dentist'};

  // Skin issues
  if(text.includes('skin') || text.includes('rash') || text.includes('acne') || text.includes('eczema')) return {specialization:'Dermatologist'};

  // Eye issues
  if(text.includes('eye') || text.includes('vision') || text.includes('sight') || text.includes('blind')) return {specialization:'Ophthalmologist'};

  // Pediatric issues
  if(text.includes('child') || text.includes('pediatric') || text.includes('baby') || text.includes('infant')) return {specialization:'Pediatrician'};

  // Cardiovascular issues
  if(text.includes('chest pain') || text.includes('heart') || text.includes('palpitations')) return {specialization:'Cardiologist'};

  // Neurological issues
  if(text.includes('headache') || text.includes('migraine') || text.includes('seizure') || text.includes('numbness')) return {specialization:'Neurologist'};

  // Gastrointestinal issues
  if(text.includes('stomach') || text.includes('nausea') || text.includes('vomiting') || text.includes('diarrhea')) return {specialization:'Gastroenterologist'};

  // Respiratory issues
  if(text.includes('cough') || text.includes('breathing') || text.includes('asthma') || text.includes('lung')) return {specialization:'Pulmonologist'};

  // Orthopedic issues
  if(text.includes('bone') || text.includes('joint') || text.includes('fracture') || text.includes('arthritis')) return {specialization:'Orthopedic Surgeon'};

  // General symptoms
  if(text.includes('fever') || text.includes('cold') || text.includes('flu') || text.includes('tired')) return {specialization:'General Physician'};

  // Default
  return {specialization:'General Physician'};
}
