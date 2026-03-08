// ─── STATIC DATA ─────────────────────────────────────────────────────────────

export const DOGS_MONTA = [
  { id:1, name:"Max Dorado", age:"3 años", weight:"3.2 kg", owner:"Carlos M.", pedigree:true,
    tags:["AKC","Campeón","Tri-color"], desc:"Excelente ejemplar con registro AKC. Padre de campeones nacionales." },
  { id:2, name:"Rey Chocolate", age:"2 años", weight:"2.8 kg", owner:"Roberto G.", pedigree:false,
    tags:["Sano","Vacunado","Activo"], desc:"Yorkie de 2 años, muy activo y saludable. Excelente temperamento." },
  { id:3, name:"Duke Platinum", age:"4 años", weight:"3.5 kg", owner:"Miguel S.", pedigree:true,
    tags:["AKC","Show Quality","Azul y Oro"], desc:"Campeón regional. Ideal para mejorar línea genética de alto nivel." },
];

export const DOGS_CRUCE = [
  { id:4, name:"Luna Bella", age:"2 años", weight:"2.5 kg", owner:"Ana R.", pedigree:true,
    tags:["Saludable","Lista","Pedigree"], desc:"Hembra ideal para cruce. Muy sana y con excelente pedigree registrado." },
  { id:5, name:"Princesa", age:"3 años", weight:"2.7 kg", owner:"María C.", pedigree:false,
    tags:["Vacunada","Activa","Cariñosa"], desc:"Yorkie dulce y cariñosa, lista para su primer cruce esta temporada." },
];

export const COMMERCES = [
  { name:"PetLand Santo Domingo",      desc:"Todo para tu mascota",        discount:"15% descuento",    icon:"🏪", zone:"Piantini" },
  { name:"Clínica Veterinaria Imperial",desc:"Consultas y cirugías",       discount:"20% en consultas", icon:"🏥", zone:"Naco" },
  { name:"Grooming Paradise",          desc:"Spa y grooming profesional",   discount:"25% en baños",     icon:"✂️", zone:"Bella Vista" },
  { name:"PetFood Premium RD",         desc:"Nutrición especializada",      discount:"10% en alimentos", icon:"🍖", zone:"Ágora Mall" },
  { name:"FotoMascotas RD",            desc:"Fotografía profesional",       discount:"30% en sesiones",  icon:"📸", zone:"Zona Colonial" },
];

export const LITTERS = [
  { id:1, name:"Camada Max × Luna",     date:"Ene 2025",
    pups:[{s:"♂",c:"Tri-color"},{s:"♀",c:"Azul y Oro"},{s:"♂",c:"Chocolate"},{s:"♀",c:"Tri-color"}],
    price:"RD$18,000", pedigree:true,  owner:"Carlos & Ana" },
  { id:2, name:"Camada Duke × Princesa", date:"Feb 2025",
    pups:[{s:"♀",c:"Dorado"},{s:"♂",c:"Azul y Oro"},{s:"♀",c:"Negro y Fuego"}],
    price:"RD$25,000", pedigree:true,  owner:"Miguel & María" },
];

export const ADOPTIONS = [
  { id:1, name:"Coco",   age:"1 año",    reason:"Dueño se mudó al exterior",
    story:"Coco es un yorkshire terrier muy cariñoso que necesita un hogar lleno de amor.",
    emoji:"🐕", gender:"Macho",  sterilized:true },
  { id:2, name:"Canela", age:"8 meses",  reason:"Camada sin colocar",
    story:"Canela es una cachorra juguetona y llena de energía. Vacunada y desparasitada.",
    emoji:"🐶", gender:"Hembra", sterilized:false },
];

export const RESCUES = [
  { id:1, emoji:"🐕", name:"Rocky",  age:"2 años",  zone:"Santo Domingo Este",
    story:"Encontrado en la calle, desnutrido pero en recuperación. Necesita hogar temporal urgente.",
    needs:["Hogar temporal","Alimentación","Cuidados vet."], urgent:true },
  { id:2, emoji:"🐶", name:"Tiny",   age:"4 meses", zone:"Los Alcarrizos",
    story:"Cachorra rescatada de situación de abandono. Muy asustada pero cariñosa con paciencia.",
    needs:["Familia permanente","Socialización"], urgent:false },
  { id:3, emoji:"🐾", name:"Bella",  age:"5 años",  zone:"Santiago",
    story:"Hembra adulta entregada voluntariamente. Sociable y entrenada.",
    needs:["Adopción","Hogar tranquilo"], urgent:false },
];

export const ADMIN_OFFERS = [
  { label:"📢 Oferta Salud",    partner:"Veterinaria RD",   text:"Peluquería gratis por chequeo general. Válido esta semana." },
  { label:"🛍️ Oferta Tienda",   partner:"Pet Shop VIP",     text:"15% off en todos los accesorios de lujo para tu Yorkie." },
  { label:"✂️ Oferta Grooming", partner:"Grooming Paradise", text:"Baño y corte completo gratis en tu próxima visita." },
  { label:"💊 Oferta Farmacia", partner:"VetFarma RD",       text:"20% descuento en desparasitantes y vitaminas importadas." },
];

export const INITIAL_PETS = [
  { id:1, name:"Lola", gender:"Hembra", age:"3 años", microchip:"981020012345678",
    pedigree:true, color:"Azul y Oro", isNeutered:false, lastHeat:"2025-10-10", totalLitters:5,
    vaccines:[
      { name:"Séxtuple",   date:"15/01/2026", status:"Al día"  },
      { name:"Rabia",      date:"15/01/2026", status:"Al día"  },
      { name:"Bordetella", date:"01/09/2025", status:"Vencida" },
    ],
  },
  { id:2, name:"Toby", gender:"Macho", age:"2 años", microchip:"981020098765",
    pedigree:false, color:"Tri-color", isNeutered:false, lastHeat:null, totalLitters:0, vaccines:[] },
];
