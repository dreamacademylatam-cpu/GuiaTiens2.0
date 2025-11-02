
const PRODUCTS = {
  viokal: {
    name: "VIOKAL", codigo: "A01", category: "suplementos",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: [
      "95 por ciento de absorción biológica",
      "Provee rigidez y fortaleza a huesos, dientes y encías",
      "Ayuda a regular la frecuencia cardíaca",
      "Transmisión de impulsos nerviosos",
      "Previene enfermedades cardiovasculares",
      "Disminuye niveles de colesterol en sangre",
      "Asegura coagulación normal de la sangre",
      "Contracción de músculos esqueléticos",
      "Ideal desde gestación hasta tercera edad"
    ],
    dosage: "1 sachet al día, 30 minutos después del desayuno, disuelto en medio vaso de agua tibia",
    precautions: "Contraindicado en personas con cálculos renales e hipercalcemia. No administrar simultáneamente con tetraciclinas, fluoruros, cimetidina o ranitidina.",
    ingredients: "Calcio de hueso bovino, Vitamina D3, Lecitina de soya.",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. I8901513E NATAPR",
    conditions: ["osteoporosis","embarazo","cardiovascular"]
  },
  viokalDiet: {
    name: "VIOKAL DIET", codigo: "A02", category: "suplementos",
    priceAfiliado: 96.50, pricePublico: 125.45, puntos: 21,
    benefits: [
      "Especial para personas con alto nivel de azúcar",
      "Enriquecido con polvo de calabaza",
      "Facilita secreción eficaz del páncreas e hígado",
      "Regula niveles de glucosa en sangre",
      "Reduce acumulación de proteínas",
      "Reduce problemas de diabetes",
      "Provee rigidez y fortaleza a huesos",
      "Eleva la inmunidad con raíz de malta",
      "95 por ciento de absorción"
    ],
    dosage: "1 sachet al día con comida principal",
    precautions: "Desarrollado especialmente para diabéticos. Consultar médico en caso de tratamiento.",
    ingredients: "Calcio, Polvo de calabaza, Raíz de malta. Sin azúcar añadida.",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. P2954713E NATAPR",
    conditions: ["peso","diabetes","osteoporosis"]
  },
  vitaPlus: {
    name: "VITA PLUS", codigo: "A03", category: "suplementos",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: [
      "Fórmula nutritiva para desarrollo de niños",
      "Yema de huevo contiene Vitamina D",
      "Mantiene niveles adecuados de calcio",
      "Zinc combate falta de apetito",
      "Ayuda al crecimiento",
      "Salud de piel, uñas y cabello",
      "Refuerza sistema nervioso",
      "95 por ciento de absorción"
    ],
    dosage: "1 sachet al día según edad del niño",
    precautions: "Seguro para niños. Consultar pediatra para menores de 2 años.",
    ingredients: "Vitaminas A, D, C. Yema de Huevo (Lecitina y Zinc).",
    presentation: "Caja x 10 sachets",
    registroSanitario: "R.S. I8904518E NATAPR",
    conditions: ["niños","crecimiento","osteoporosis"]
  },
  viokalLecitina: {
    name: "VIOKAL CON LECITINA", codigo: "A50", category: "suplementos",
    priceAfiliado: 46.00, pricePublico: 59.80, puntos: 10,
    benefits: [
      "Potencia rendimiento mental y físico","Enriquecido con Lecitina","Mejora la memoria y aumenta intelecto","Facilita circulación sanguínea","Nutre órganos reproductores","Buena transmisión de impulsos nerviosos","95 por ciento de absorción","Tónico cerebral con energía"
    ],
    dosage: "Según indicación profesional",
    precautions: "Contraindicado en cálculos renales e hipercalcemia. No con tetraciclinas, fluoruros.",
    ingredients: "Calcio, Lecitina.",
    presentation: "Cápsula",
    registroSanitario: "R.S. DE-3251",
    conditions: ["osteoporosis","memoria","energia"]
  },
  totalFlex: {
    name: "TOTAL FLEX TIENS", codigo: "A51", category: "suplementos",
    priceAfiliado: 88.00, pricePublico: 114.40, puntos: 17,
    benefits: [
      "Flexibilidad y movilidad articular","Estimula formación y reparación de cartílago","Estimula procesos de reparación natural","Reduce dolor y rigidez de osteoartritis","Reduce dolor en huesos","Mejora función articular","Ideal para deportistas","Previene desgaste articular"
    ],
    dosage: "3 cápsulas 2 veces al día (desayuno y cena)",
    precautions: "No consumir en embarazo, lactancia, ni menores. No alérgicos a mariscos.",
    ingredients: "Glucosamina, Condroitina, Calcio, Colágeno",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-4434",
    conditions: ["articulaciones","osteoporosis","deportistas"]
  },
  jiaogulan: {
    name: "JIAOGULAN PLUS", codigo: "A10", category: "suplementos",
    priceAfiliado: 140.00, pricePublico: 182.00, puntos: 30.5,
    benefits: [
      "Hierba de la Inmortalidad (84 gipenosidos)","Mantiene mecanismos de defensa corporal","Combinación de antioxidantes potentes","Sistema circulatorio saludable","Ayuda a controlar lípidos sanguíneos","Reduce glucosa en sangre","Regula colesterol y triglicéridos"
    ],
    dosage: "2-3 cápsulas 2 veces al día con comidas (desayuno y cena)",
    precautions: "Puede causar náuseas leves inicialmente. Consultar si toma medicamentos presión.",
    ingredients: "Gynostemma Pentaphyllum + antioxidantes",
    presentation: "Frasco x 150 cápsulas",
    registroSanitario: "R.S. D9600217E NATAPR",
    conditions: ["diabetes","vph","detox","colesterol","inmunidad"]
  },
  cordyceps: {
    name: "CORDYCEPS MICELIO", codigo: "A06", category: "suplementos",
    priceAfiliado: 156.00, pricePublico: 202.80, puntos: 34,
    benefits: [
      "Sistema inmunológico resistente y saludable","Contribuye en tratamiento de tos y asma","Ideal para convalecientes y débiles","Disminuye fatiga y aumenta libido","Mejora desempeño físico","Protege hígado y riñones"
    ],
    dosage: "2 cápsulas cada 8 horas o 1-2 cápsulas 2 veces al día con comidas",
    precautions: "Contraindicado con anticoagulantes. Evitar en cáncer mielógeno. Precaución en próstata.",
    ingredients: "Cordyceps sinensis",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. PNE-1324",
    conditions: ["inmunidad","respiratorio","energia","prostata","deportistas"]
  },
  chitosan: {
    name: "CHITOSA QUITOSANO", codigo: "A07", category: "suplementos",
    priceAfiliado: 158.50, pricePublico: 206.05, puntos: 34.5,
    benefits: ["Elimina toxinas del cuerpo","Reduce absorción de colesterol y glucosa","Coadyuvante en reducción de peso","Limpia sistema digestivo","Actúa como fibra reduciendo grasa"],
    dosage: "500mg: 2 cápsulas 30 min antes de cada comida",
    precautions: "No administrar en alérgicos a crustáceos. Tomar mucha agua.",
    ingredients: "Quitosano (caparazón de crustáceos)",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. PNE-1465",
    conditions: ["peso","colesterol","gastritis","detox","diabetes"]
  },
  espirulina: {
    name: "ESPIRULINA", codigo: "A08", category: "suplementos",
    priceAfiliado: 108.00, pricePublico: 140.40, puntos: 23.5,
    benefits: ["Alto contenido de proteína vegetal","Mejora sistema inmunológico","Incrementa energía y memoria","Previene anemia","Antioxidante"],
    dosage: "250mg: 3-6 comprimidos al día con las comidas",
    precautions: "Puede causar reacciones alérgicas. Embarazo consultar médico.",
    ingredients: "Spirulina platensis",
    presentation: "Frasco x 100 comprimidos",
    registroSanitario: "R.S. PNE-1466",
    conditions: ["energia","anemia","niños","diabetes","vegetarianos","inmunidad"]
  },
  zinc: {
    name: "ZINC PROTEIN", codigo: "A13", category: "suplementos",
    priceAfiliado: 50.50, pricePublico: 65.65, puntos: 11,
    benefits: ["Fortalece defensas","Piel, pelo y uñas","Crecimiento y desarrollo neurológico","Antioxidante","Falta de apetito"],
    dosage: "3 cápsulas juntas por la noche",
    precautions: "No tomar con ciertos medicamentos. Separar 2 horas.",
    ingredients: "Gluconato de zinc, Vitamina C, Proteína",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-2791",
    conditions: ["inmunidad","piel","niños","prostata","fertilidad","crecimiento"]
  },
  selenio: {
    name: "SELENIO PLUS", codigo: "A73", category: "suplementos",
    priceAfiliado: 87.00, pricePublico: 113.10, puntos: 19,
    benefits: ["Mineral anticancerígeno y antienvejecimiento","Antioxidante","Refuerza sistema inmune","Protege de enfermedades cardiovasculares"],
    dosage: "22μg: 2 cápsulas a las 10am y 2 a las 4pm",
    precautions: "No en embarazadas/lactantes. Vitamina C disminuye absorción.",
    ingredients: "Selenio orgánico, Vitamina E",
    presentation: "Frasco x 100 cápsulas",
    registroSanitario: "R.S. DE-3674",
    conditions: ["vph","cancer","tiroides","herpes","lupus","inmunidad"]
  },
  aceiteShaji: {
    name: "ACEITE SEMILLA DE SHAJI", codigo: "A32", category: "suplementos",
    priceAfiliado: 200.00, pricePublico: 260.00, puntos: 34,
    benefits: ["Cuidado del corazón","Reduce grasa en sangre","Trastornos gastrointestinales","Cardioprotector","Rico en Omega 6 y Omega 3"],
    dosage: "1 cápsula después almuerzo y 1 después cena",
    precautions: "Puede causar heces amarillentas (normal)",
    ingredients: "Aceite de espino amarillo, Vitamina E",
    presentation: "Frasco x 60 cápsulas blandas 500mg",
    registroSanitario: "R.S. PNE-1691",
    conditions: ["gastritis","cardiovascular","piel"]
  },
  teTianshi: {
    name: "TÉ TIANSHI", codigo: "A05", category: "bebidas",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: ["Desintoxica, limpia y regula funciones","Permite mejor asimilación de nutrientes","Refuerza las defensas","Reduce colesterol"],
    dosage: "1 sobre en 1 litro de agua; tomar durante el día (no después de 6pm)",
    precautions: "No tomar después de 6pm por efecto diurético",
    ingredients: "Mezcla de hierbas chinas",
    presentation: "Caja x 40 sobres",
    registroSanitario: "R.S. Q3305811E NATAPR",
    conditions: ["detox","riñones","prostata","colesterol"]
  },
  teMillenario: {
    name: "TÉ MILENARIO", codigo: "A39", category: "bebidas",
    priceAfiliado: 73.50, pricePublico: 95.55, puntos: 16,
    benefits: ["Elimina grasa y mejora metabolismo","Reducción de peso","Ayuda sistema digestivo","Propiedades diuréticas"],
    dosage: "1 sobre en 1 litro; tomar durante el día",
    precautions: "Evitar con anticoagulantes",
    ingredients: "7 hierbas medicinales chinas",
    presentation: "Caja x 40 sobres",
    registroSanitario: "R.S. Q1600112E NATAPR",
    conditions: ["peso","detox","riñones","colesterol","digestion"]
  },
  fibraTabletas: {
    name: "FIBRA TIENS TABLETAS", codigo: "A86", category: "suplementos",
    priceAfiliado: 106.00, pricePublico: 137.80, puntos: 18,
    benefits: ["Mejora salud intestinal","Reduce azúcar y grasa","Previene estreñimiento"],
    dosage: "Tabletas masticables: 2-4 al día",
    precautions: "Tomar con agua abundante",
    ingredients: "Fibra de avena, manzana y jujube",
    presentation: "Frasco tabletas masticables",
    registroSanitario: "R.S. PNE-1687",
    conditions: ["digestion","peso","estreñimiento"]
  },
  fibraPrebiotica: {
    name: "BEBIDA FIBRA PREBIÓTICA", codigo: "A89", category: "suplementos",
    priceAfiliado: 165.00, pricePublico: 214.50, puntos: 24,
    benefits: ["Fibra prebiótica soluble","Reduce liberación de azúcares","Mantiene colesterol","Efecto saciante"],
    dosage: "1-2 sobres al día disueltos en agua o jugo",
    precautions: "Mayores de 18 años. Tomar 2L agua",
    ingredients: "Inulina, GOS, MOS, Xilitol, Betaglucano",
    presentation: "Caja x 30 sobres polvo oral",
    registroSanitario: "R.S. DE-3261",
    conditions: ["digestion","estreñimiento","peso","detox"]
  },
  fosSyrup: {
    name: "FOS SYRUP", codigo: "A74", category: "suplementos",
    priceAfiliado: 29.50, pricePublico: 38.35, puntos: 5,
    benefits: ["Endulzante natural con efectos prebióticos","Flora bacteriana saludable","Menos calorías que azúcar"],
    dosage: "1-2 cucharaditas al día",
    precautions: "Apto para diabéticos. No exceder consumo",
    ingredients: "Fructooligosacáridos (FOS)",
    presentation: "Frasco jarabe 275g",
    registroSanitario: "R.S. F5612819E NATAPR",
    conditions: ["digestion","niños","detox","diabetes"]
  },
  cordycafe: {
    name: "CORDYCAFE", codigo: "A75", category: "bebidas",
    priceAfiliado: 53.00, pricePublico: 68.90, puntos: 9,
    benefits: ["Energético y reparador","Fortalece defensas","Mejora humor y concentración"],
    dosage: "1 sachet en agua caliente (mañanas)",
    precautions: "Contiene cafeína. No después de 4pm",
    ingredients: "Café arábico + Cordyceps",
    presentation: "Caja x 12 sachets",
    registroSanitario: "R.S. Q1004419E NATAPR",
    conditions: ["energia","concentracion","inmunidad"]
  },
  tocolecic: {
    name: "TOCOLECIC", codigo: "A11", category: "suplementos",
    priceAfiliado: 133.00, pricePublico: 172.90, puntos: 29,
    benefits: ["Vitalidad","Antioxidante Vitamina E","Funciones cerebrales, concentración","Reduce colesterol"],
    dosage: "1-2 cápsulas al día con comidas",
    precautions: "Evitar con anticoagulantes",
    ingredients: "Vitamina E, Lecitina, Betacaroteno",
    presentation: "Frasco cápsulas blandas",
    registroSanitario: "R.S. PNE-1351",
    conditions: ["energia","memoria","cardiovascular","antioxidante"]
  },
  extractoUva: {
    name: "EXTRACTO DE UVA TIANSHI", codigo: "A09", category: "suplementos",
    priceAfiliado: 174.50, pricePublico: 226.85, puntos: 38,
    benefits: ["Fortalece cardiovascular","Antioxidante resveratrol","Refuerza vasos sanguíneos"],
    dosage: "1-2 cápsulas al día",
    precautions: "Con anticoagulantes puede retardar coagulación",
    ingredients: "Extracto de semilla de uva",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. PNE-1505",
    conditions: ["cardiovascular","antioxidante","vista"]
  },
  tiensEnergy: {
    name: "TIENS ENERGY VITAMINA C", codigo: "A92", category: "bebidas",
    priceAfiliado: 123.00, pricePublico: 159.90, puntos: 20,
    benefits: ["Refuerza sistema inmune","Reduce fatiga","Tecnología liposomal"],
    dosage: "1 sobre antes de actividad física o cuando necesite energía",
    precautions: "No exceder 2 sobres al día",
    ingredients: "Vitamina C (liposomal), CitriSlim",
    presentation: "Caja sobres solución oral",
    registroSanitario: "R.S. DE-4291",
    conditions: ["energia","deportistas","inmunidad"]
  },
  colageno: {
    name: "COLÁGENO FORTE + GINSENG", codigo: "A93", category: "suplementos",
    priceAfiliado: 117.00, pricePublico: 152.10, puntos: 17,
    benefits: ["Huesos, músculos y piel","Mejora hidratación de piel","Previene artrosis y sarcopenia","Con ginseng"],
    dosage: "1 sobre al día en ayunas o antes de dormir",
    precautions: "Consultar si alérgico a pescado/bovino",
    ingredients: "Colágeno hidrolizado I y III, Vitamina C, Ginseng, Ácido hialurónico",
    presentation: "Caja x 30 sobres solución oral",
    registroSanitario: "R.S. DE-4370",
    conditions: ["piel","articulaciones","menopausia","osteoporosis"]
  },
  feFolic: {
    name: "TIENS FE FOLIC", codigo: "A94", category: "suplementos",
    priceAfiliado: 83.00, pricePublico: 107.90, puntos: 14,
    benefits: ["Formación de glóbulos rojos","Salud del sistema nervioso","Embarazo saludable","Energía"],
    dosage: "1-2 cápsulas al día con comidas",
    precautions: "No con Calcio/Zinc al mismo tiempo",
    ingredients: "Hierro, Ácido fólico, B12, Vitamina C",
    presentation: "Frasco x 60 cápsulas",
    registroSanitario: "R.S. DE-4778",
    conditions: ["anemia","embarazo","energia","fertilidad"]
  },
  toallasAiriz: {
    name: "TOALLAS AIRIZ SET COMPLETO", codigo: "F17", category: "cuidadoPersonal",
    priceAfiliado: 66.00, pricePublico: 85.80, puntos: 8,
    benefits: ["Tecnología de oxígeno activo e ión negativo","Previenen bacterias dañinas","8 capas de protección","Hipoalergénicas"],
    dosage: "Usar durante período menstrual. Cambiar cada 4-6 horas",
    precautions: "Cambiar regularmente. Mantener en lugar seco.",
    ingredients: "Aniones naturales y extractos de hierbas",
    presentation: "Set completo (Día, Noche, Protector Diario)",
    registroSanitario: "F17 NSOA00056-11PE, F17-1 NSOA00055-11PE, F17-2 NSOA00053-11PE",
    conditions: ["quistes","infecciones","salud-femenina"]
  },
  pastaDental: {
    name: "PASTA DENTAL HERBAL ORECARE", codigo: "F18", category: "cuidadoPersonal",
    priceAfiliado: 27.50, pricePublico: 35.75, puntos: 6,
    benefits: ["Previene caries","Protege esmalte dental","Evita placa y sarro","Extractos naturales"],
    dosage: "Usar 2-3 veces al día",
    precautions: "No ingerir. Mantener fuera del alcance de niños pequeños",
    ingredients: "Extractos de hierbas chinas, mentol natural",
    presentation: "Tubo 150g",
    registroSanitario: "R.S. NSOC43496-19PE",
    conditions: ["salud-bucal"]
  },
  pastaBlanqueadora: {
    name: "PASTA BLANQUEADORA HERBAL 5", codigo: "F24", category: "cuidadoPersonal",
    priceAfiliado: 30.00, pricePublico: 39.00, puntos: 6.5,
    benefits: ["Tecnología de blanqueamiento","Elimina manchas","Protección a largo plazo","No daña esmalte"],
    dosage: "Usar 2-3 veces al día",
    precautions: "No ingerir",
    ingredients: "5 hierbas chinas: Bletilla, Paeonia, Imperata, Oldenlandia, Anthemis",
    presentation: "Tubo",
    registroSanitario: "R.S. NSOC53329-22PE",
    conditions: ["salud-bucal"]
  }
};
const TREATMENTS = [
  {name:"Osteoporosis Avanzado", icon:"🦴",
   products:["viokal","colageno","totalFlex","teTianshi"],
   duration:"6-12 meses", tips:"Ejercicio de bajo impacto, exposición solar 15 minutos diarios.",
   protocol:"Viokal 1/día + Colágeno 1/día + Total Flex 3-0-3 + Té Tianshi 1L/día"},
  {name:"Control de Azúcar y Peso", icon:"🩸",
   products:["jiaogulan","viokalDiet","teMillenario","espirulina"],
   duration:"Continuo con control médico", tips:"Dieta baja en carbohidratos simples. Monitoreo de glucosa.",
   protocol:"Jiaogulan 2-2-2 + Viokal Diet 1/día + Té Milenario 1L + Espirulina 2-2-2"},
  {name:"Sistema Inmune Fuerte", icon:"🛡️",
   products:["cordyceps","zinc","selenio","espirulina"],
   duration:"4-8 semanas", tips:"Dormir 7-8h, evitar estrés y azúcar refinada.",
   protocol:"Cordyceps 2-2-2 + Zinc 3 noche + Selenio 2-2 + Espirulina 2-2-2"},
  {name:"Detox & Digestión", icon:"🌿",
   products:["fosSyrup","fibraPrebiotica","teTianshi","chitosan"],
   duration:"4-8 semanas", tips:"Agua 2-3L/día; frutas y verduras a diario.",
   protocol:"FOS 1-2 cdta/día + Fibra 1-2 sobres + Té Tianshi 1L + Chitosan 2-2-2 antes de comidas"},
  {name:"Salud Cardiovascular", icon:"❤️",
   products:["extractoUva","aceiteShaji","teMillenario"],
   duration:"Uso continuo", tips:"Ejercicio aeróbico 30 min, controlar presión.",
   protocol:"Uva 1-1 + Shaji 1-1 + Té Milenario 1L/día"},
  {name:"Energía y Rendimiento", icon:"⚡",
   products:["tiensEnergy","cordyceps","espirulina"],
   duration:"8 semanas", tips:"Hidratación adecuada y descanso.",
   protocol:"Tiens Energy 1 sobre pre-entreno + Cordyceps 2-2-2 + Espirulina 2-2-2"},
  {name:"Cuidado Femenino Integral", icon:"🌸",
   products:["toallasAiriz","colageno","viokal"],
   duration:"3-6 meses", tips:"Ropa de algodón; cambiar toallas cada 4-6h.",
   protocol:"Airiz uso continuo + Colágeno 1/día + Viokal 1/día"},
  {name:"Próstata Saludable", icon:"🫘",
   products:["cordyceps","zinc","teTianshi"],
   duration:"3-6 meses", tips:"Evitar alcohol y picantes. Control PSA.",
   protocol:"Cordyceps 2-2-2 + Zinc 3 noche + Té Tianshi 1L/día"},
  {name:"Belleza y Piel Joven", icon:"✨",
   products:["colageno","tocolecic","espirulina"],
   duration:"3-6 meses", tips:"Protección solar diaria y agua 2L.",
   protocol:"Colágeno 1/día + Tocolecic 1-0-1 + Espirulina 2-2-2"},
  {name:"Memoria y Concentración", icon:"🧠",
   products:["viokalLecitina","tocolecic","zinc"],
   duration:"10-12 semanas", tips:"Dormir 7-8h y pausas activas.",
   protocol:"Viokal Lecitina según indicación + Tocolecic 1-0-1 + Zinc 3 noche"},
  {name:"Hígado Graso", icon:"🫀",
   products:["chitosan","jiaogulan","teTianshi"],
   duration:"4-6 meses", tips:"Evitar alcohol y grasas trans.",
   protocol:"Chitosan 2-2-2 antes de comidas + Jiaogulan 2-2-2 + Té 1L/día"},
  {name:"Salud Bucal Integral", icon:"🦷",
   products:["pastaDental","pastaBlanqueadora","zinc"],
   duration:"Continuo", tips:"Cepillado y seda dental diaria.",
   protocol:"Orecare 2-3/día + Blanqueadora 2-3/día + Zinc 3 noche"}
];

let showPublic = false;
let currentTab = 'productos';

const $ = (sel)=>document.querySelector(sel);
const priceOf = (p)=> (showPublic ? p.pricePublico : p.priceAfiliado);
const incluye = (txt, q)=> txt.toLowerCase().includes(q.toLowerCase());

function renderProducts() {
  const q = $('#search').value.trim();
  const cat = $('#categoria').value;
  const cond = $('#condicion').value;
  const wrap = $('#listaProductos');
  wrap.innerHTML = '';

  const entries = Object.entries(PRODUCTS).filter(([k,p])=> {
    const okCat = (cat==='todos' || p.category===cat);
    const okCond = (!cond || (p.conditions||[]).includes(cond));
    const text = (p.name+' '+p.codigo+' '+(p.ingredients||'')).toLowerCase();
    const okSearch = !q || incluye(text,q);
    return okCat && okCond && okSearch;
  });

  const tpl = document.querySelector('#tplProducto');
  entries.forEach(([key,p])=> {
    const node = tpl.content.cloneNode(true);
    node.querySelector('.code').textContent = p.codigo;
    node.querySelector('.pts').textContent = (p.puntos||0)+' pts';
    node.querySelector('.title').textContent = p.name;
    node.querySelector('.price').textContent = 'S/ ' + Number(priceOf(p)).toFixed(0);
    const ben = (p.benefits||[]).slice(0,2);
    node.querySelector('.benefits').innerHTML = ben.map(b=>`<span>✓ ${b}</span>`).join('');

    node.querySelector('.whatsapp').onclick = ()=>shareProduct(key);
    node.querySelector('.ver').onclick = ()=>openProduct(key);
    wrap.appendChild(node);
  });

  if (!entries.length) {
    wrap.innerHTML = '<p style="grid-column:1/-1;color:#475569">Sin resultados. Ajusta los filtros o la búsqueda.</p>';
  }
}

function openProduct(key) {
  const p = PRODUCTS[key];
  const html = `<!doctype html><html><head><meta charset="utf-8">
    <title>${p.name}</title>
    <style>
      body{font-family:Arial,Helvetica,sans-serif;padding:24px;line-height:1.6}
      .h{background:linear-gradient(90deg,#1f8b4c,#3b82f6);color:#fff;padding:18px;border-radius:12px}
      .price{color:#7c3aed;font-size:22px;font-weight:900}
      .tag{display:inline-block;background:#e0e7ff;color:#1e3a8a;padding:4px 10px;border-radius:999px;font-weight:700;margin-right:8px}
      ul{padding-left:18px}
      .btn{padding:10px 12px;border-radius:10px;border:none;background:#3b82f6;color:#fff;font-weight:800;cursor:pointer}
    </style></head><body>
      <div class="h"><h2>${p.name}</h2><div><span class="tag">${p.codigo}</span><span class="tag">${(p.puntos||0)} pts</span></div></div>
      <p class="price">S/ ${Number(priceOf(p)).toFixed(0)}</p>
      <p><b>Presentación:</b> ${p.presentation||'-'}</p>
      <p><b>Ingredientes:</b> ${p.ingredients||'-'}</p>
      <h3>Beneficios</h3>
      <ul>${(p.benefits||[]).map(b=>`<li>${b}</li>`).join('')}</ul>
      <h3>Dosificación</h3>
      <p>${p.dosage||'-'}</p>
      <h3>Precauciones</h3>
      <p>${p.precautions||'-'}</p>
      <button class="btn" onclick="window.print()">Imprimir / PDF</button>
    </body></html>`;
  const w = window.open('', '_blank'); w.document.write(html); w.document.close();
}

function shareProduct(key) {
  const p = PRODUCTS[key];
  const lines = [];
  lines.push('🌟 *PRODUCTO TIENS PERÚ*');
  lines.push('*'+p.name+'* ('+p.codigo+')');
  lines.push('💰 Precio: S/ '+Number(priceOf(p)).toFixed(0));
  lines.push('⭐ Puntos: '+(p.puntos||0));
  lines.push('📦 '+(p.presentation||''));
  lines.push('');
  lines.push('✨ *Beneficios*');
  (p.benefits||[]).slice(0,8).forEach(b=>lines.push('• '+b));
  const url = 'https://wa.me/?text='+encodeURIComponent(lines.join('\n'));
  window.open(url,'_blank');
}

function renderTreatments() {
  const wrap = document.querySelector('#listaTratamientos');
  wrap.innerHTML='';
  const tpl = document.querySelector('#tplTratamiento');
  TREATMENTS.forEach(t=>{
    const node = tpl.content.cloneNode(true);
    const total = (showPublic? t.costPublico : t.costAfiliado);
    node.querySelector('.title').textContent = (t.icon||'')+' '+t.name;
    node.querySelector('.price').textContent = 'S/ '+Number(total).toFixed(0)+' /mes';
    node.querySelector('.prods').textContent = t.products.map(k=> PRODUCTS[k]?.codigo || k).join(', ');
    node.querySelector('.proto').textContent = t.protocol;
    node.querySelector('.tips').textContent = t.tips||'';
    node.querySelector('.whatsapp').onclick = ()=>shareTreatment(t);
    node.querySelector('.pdf').onclick = ()=>openTreatment(t);
    wrap.appendChild(node);
  });
}

function openTreatment(t) {
  const sum = showPublic? t.costPublico : t.costAfiliado;
  const html = `<!doctype html><html><head><meta charset="utf-8">
    <title>${t.name}</title>
    <style>body{font-family:Arial,Helvetica;padding:24px} .h{background:linear-gradient(90deg,#1f8b4c,#3b82f6);color:#fff;padding:18px;border-radius:12px;margin-bottom:10px}
    .price{color:#7c3aed;font-size:22px;font-weight:900}</style></head><body>
    <div class="h"><h2>${t.icon||''} ${t.name}</h2></div>
    <p class="price">Total mensual: S/ ${Number(sum).toFixed(0)}</p>
    <p><b>Productos:</b> ${t.products.map(k=> PRODUCTS[k]?.name||k).join(', ')}</p>
    <p><b>Protocolo:</b> ${t.protocol}</p>
    <p><b>Horarios:</b></p>
    <ul>${(t.schedule||[]).map(s=>`<li>${s}</li>`).join('')}</ul>
    <p><b>Consejos:</b> ${t.tips||''}</p>
    <button onclick="window.print()">Imprimir / PDF</button>
  </body></html>`;
  const w=window.open('','_blank'); w.document.write(html); w.document.close();
}

function shareTreatment(t) {
  const sum = showPublic? t.costPublico : t.costAfiliado;
  const lines = [];
  lines.push('🌟 *TRATAMIENTO TIENS*');
  lines.push((t.icon||'')+' *'+t.name+'*');
  lines.push('💰 Total mensual: S/ '+Number(sum).toFixed(0));
  lines.push('');
  lines.push('📦 *Productos*');
  t.products.forEach(k=>{ const p = PRODUCTS[k]; if (p) lines.push('• '+p.name+' ('+p.codigo+')'); });
  lines.push('');
  lines.push('📋 *Protocolo*');
  lines.push(t.protocol);
  const url = 'https://wa.me/?text='+encodeURIComponent(lines.join('\n'));
  window.open(url,'_blank');
}

function setTab(tab) {
  currentTab = tab;
  document.querySelector('#tabProductos').classList.toggle('active', tab==='productos');
  document.querySelector('#tabTratamientos').classList.toggle('active', tab==='tratamientos');
  document.querySelector('#listaProductos').classList.toggle('hidden', tab!=='productos');
  document.querySelector('#listaTratamientos').classList.toggle('hidden', tab!=='tratamientos');
  if (tab==='productos') renderProducts(); else renderTreatments();
}

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  deferredPrompt = e;
  document.querySelector('#btnInstall').classList.remove('ghost');
});
document.querySelector('#btnInstall').addEventListener('click', async ()=>{
  if (deferredPrompt) { deferredPrompt.prompt(); }
});

document.querySelector('#search').addEventListener('input', ()=>renderProducts());
document.querySelector('#categoria').addEventListener('change', ()=>renderProducts());
document.querySelector('#condicion').addEventListener('change', ()=>renderProducts());

document.querySelector('#btnAfiliado').addEventListener('click', ()=>{ showPublic=false; document.querySelector('#btnAfiliado').classList.add('active'); document.querySelector('#btnPublico').classList.remove('active'); (currentTab==='productos'?renderProducts():renderTreatments()); });
document.querySelector('#btnPublico').addEventListener('click', ()=>{ showPublic=true; document.querySelector('#btnPublico').classList.add('active'); document.querySelector('#btnAfiliado').classList.remove('active'); (currentTab==='productos'?renderProducts():renderTreatments()); });

document.querySelector('#tabProductos').addEventListener('click', ()=>setTab('productos'));
document.querySelector('#tabTratamientos').addEventListener('click', ()=>setTab('tratamientos'));

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js'); }

setTab('productos');
