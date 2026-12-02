/* =============================================
   RECEITAS DA ISA — Calculadora Nutricional (Base TACO)
   Valores por 100g baseados na Tabela TACO (UNICAMP)
   ============================================= */

const TACO_DB = [
  // Proteínas & Carnes
  { keys: ['peito de frango', 'file de frango', 'frango desfiado'], kcal: 159, p: 32.0, c: 0, f: 2.5, unitG: 150 },
  { keys: ['coxa de frango', 'sobrecoxa'], kcal: 215, p: 25.0, c: 0, f: 12.0, unitG: 120 },
  { keys: ['frango'], kcal: 175, p: 28.0, c: 0, f: 6.0, unitG: 150 },
  { keys: ['patinho', 'carne moida magra'], kcal: 133, p: 21.7, c: 0, f: 4.5, unitG: 100 },
  { keys: ['carne moida', 'acem', 'musculo', 'alcatra', 'file mignon', 'contrafile', 'patinho moido'], kcal: 195, p: 24.0, c: 0, f: 10.5, unitG: 100 },
  { keys: ['picanha'], kcal: 289, p: 18.8, c: 0, f: 23.2, unitG: 150 },
  { keys: ['carne seca', 'carne de sol'], kcal: 255, p: 27.0, c: 0, f: 16.0, unitG: 100 },
  { keys: ['lombo de porco', 'lombo suino'], kcal: 176, p: 22.6, c: 0, f: 8.8, unitG: 120 },
  { keys: ['pernil', 'porco', 'carne suina'], kcal: 210, p: 21.0, c: 0, f: 13.5, unitG: 120 },
  { keys: ['bacon', 'pancetta'], kcal: 541, p: 12.0, c: 1.0, f: 54.0, unitG: 15 },
  { keys: ['linguica', 'calabresa'], kcal: 300, p: 15.0, c: 2.0, f: 25.5, unitG: 75 },
  { keys: ['presunto'], kcal: 128, p: 14.4, c: 2.1, f: 6.8, unitG: 20 },
  { keys: ['peito de peru'], kcal: 105, p: 17.5, c: 2.0, f: 2.5, unitG: 20 },
  { keys: ['salmao'], kcal: 208, p: 20.4, c: 0, f: 13.4, unitG: 150 },
  { keys: ['atum'], kcal: 132, p: 26.0, c: 0, f: 2.5, unitG: 120 },
  { keys: ['tilapia', 'pescada', 'merluza', 'peixe'], kcal: 96, p: 20.1, c: 0, f: 1.7, unitG: 140 },
  { keys: ['camarao'], kcal: 85, p: 18.0, c: 0.5, f: 1.0, unitG: 15 },
  { keys: ['clara de ovo', 'clara'], kcal: 52, p: 10.9, c: 0.7, f: 0.2, unitG: 33 },
  { keys: ['gema de ovo', 'gema'], kcal: 353, p: 15.9, c: 1.6, f: 30.8, unitG: 17 },
  { keys: ['ovo'], kcal: 143, p: 13.0, c: 1.6, f: 8.9, unitG: 50 },

  // Laticínios & Queijos
  { keys: ['whey', 'proteina em po'], kcal: 380, p: 78.0, c: 8.0, f: 4.0, unitG: 30 },
  { keys: ['leite em po', 'leite ninho'], kcal: 496, p: 25.4, c: 38.8, f: 26.7, unitG: 20 },
  { keys: ['leite desnatado'], kcal: 35, p: 3.4, c: 5.0, f: 0.1, unitG: 240, density: 1.03 },
  { keys: ['leite de coco'], kcal: 166, p: 1.6, c: 2.8, f: 17.2, unitG: 200, density: 1.0 },
  { keys: ['leite condensado'], kcal: 321, p: 7.7, c: 57.0, f: 6.7, unitG: 395, density: 1.3 },
  { keys: ['creme de leite'], kcal: 221, p: 1.5, c: 4.5, f: 22.0, unitG: 200, density: 1.0 },
  { keys: ['leite'], kcal: 61, p: 3.2, c: 4.8, f: 3.3, unitG: 240, density: 1.03 },
  { keys: ['iogurte natural desnatado'], kcal: 42, p: 4.1, c: 5.8, f: 0.2, unitG: 170 },
  { keys: ['iogurte grego'], kcal: 97, p: 9.0, c: 4.0, f: 5.0, unitG: 100 },
  { keys: ['iogurte'], kcal: 61, p: 3.8, c: 5.2, f: 2.8, unitG: 170 },
  { keys: ['requeijao light'], kcal: 180, p: 10.5, c: 3.5, f: 14.0, unitG: 30 },
  { keys: ['requeijao'], kcal: 257, p: 9.6, c: 2.4, f: 23.4, unitG: 30 },
  { keys: ['cream cheese'], kcal: 295, p: 6.0, c: 4.0, f: 28.0, unitG: 30 },
  { keys: ['ricota'], kcal: 140, p: 12.6, c: 3.8, f: 8.1, unitG: 50 },
  { keys: ['cottage'], kcal: 98, p: 11.1, c: 3.4, f: 4.3, unitG: 50 },
  { keys: ['queijo parmesao', 'parmesao'], kcal: 453, p: 35.6, c: 1.7, f: 33.5, unitG: 20 },
  { keys: ['queijo minas frescal', 'queijo minas'], kcal: 264, p: 17.4, c: 3.2, f: 20.2, unitG: 30 },
  { keys: ['queijo mussarela', 'mussarela', 'mucarela', 'queijo prato', 'cheddar', 'queijo'], kcal: 330, p: 22.6, c: 3.0, f: 25.2, unitG: 20 },
  { keys: ['manteiga', 'margarina'], kcal: 726, p: 0.4, c: 0.1, f: 82.4, unitG: 10, density: 0.91 },

  // Óleos & Gorduras
  { keys: ['azeite', 'oleo'], kcal: 884, p: 0, c: 0, f: 100.0, unitG: 15, density: 0.92 },
  { keys: ['maionese'], kcal: 390, p: 1.0, c: 5.0, f: 40.0, unitG: 15 },

  // Farinhas, Grãos & Massas
  { keys: ['farinha de aveia', 'aveia'], kcal: 394, p: 13.9, c: 66.6, f: 8.5, unitG: 100, cupG: 100 },
  { keys: ['farinha de amendoa', 'farinha de amendoas'], kcal: 571, p: 21.0, c: 21.0, f: 50.0, unitG: 100, cupG: 100 },
  { keys: ['farinha de trigo integral'], kcal: 340, p: 13.0, c: 72.0, f: 2.5, unitG: 120, cupG: 120 },
  { keys: ['farinha de trigo', 'farinha'], kcal: 360, p: 9.8, c: 75.1, f: 1.4, unitG: 120, cupG: 120 },
  { keys: ['amido de milho', 'maizena'], kcal: 361, p: 0.6, c: 87.1, f: 0.1, unitG: 120, cupG: 120 },
  { keys: ['polvilho', 'tapioca', 'goma de tapioca'], kcal: 342, p: 0.4, c: 85.0, f: 0.1, unitG: 50, cupG: 130 },
  { keys: ['fuba', 'farinha de milho'], kcal: 353, p: 7.2, c: 78.9, f: 1.9, unitG: 120, cupG: 120 },
  { keys: ['farinha de rosca', 'panko'], kcal: 371, p: 11.4, c: 75.8, f: 1.5, unitG: 100, cupG: 100 },
  { keys: ['massa de pastel'], kcal: 300, p: 7.5, c: 54.0, f: 6.0, unitG: 30 },
  { keys: ['macarrao', 'espaguete', 'penne', 'massa'], kcal: 371, p: 10.0, c: 77.9, f: 1.3, unitG: 100, cupG: 100 },
  { keys: ['arroz'], kcal: 358, p: 7.2, c: 78.8, f: 0.3, unitG: 180, cupG: 180 },
  { keys: ['pao de forma', 'pao frances', 'pao'], kcal: 269, p: 8.0, c: 58.6, f: 3.1, unitG: 50 },
  { keys: ['feijao'], kcal: 329, p: 20.0, c: 61.2, f: 1.3, unitG: 180, cupG: 180 },
  { keys: ['grao de bico'], kcal: 355, p: 21.2, c: 57.9, f: 5.4, unitG: 170, cupG: 170 },
  { keys: ['milho'], kcal: 98, p: 3.2, c: 17.1, f: 2.4, unitG: 170 },

  // Açúcares, Chocolates & Doces
  { keys: ['acucar mascavo', 'acucar demerara', 'acucar'], kcal: 387, p: 0, c: 99.5, f: 0, unitG: 180, cupG: 180, density: 0.8 },
  { keys: ['mel'], kcal: 309, p: 0, c: 84.0, f: 0, unitG: 20, density: 1.4 },
  { keys: ['cacau em po', 'cacau'], kcal: 228, p: 19.6, c: 57.9, f: 13.7, unitG: 90, cupG: 90 },
  { keys: ['chocolate em po', 'achocolatado'], kcal: 400, p: 4.5, c: 82.0, f: 5.0, unitG: 100, cupG: 100 },
  { keys: ['chocolate branco'], kcal: 539, p: 5.9, c: 59.2, f: 32.1, unitG: 100 },
  { keys: ['chocolate meio amargo', 'chocolate amargo', 'chocolate'], kcal: 475, p: 4.9, c: 62.4, f: 29.9, unitG: 100 },
  { keys: ['nutella', 'creme de avela'], kcal: 539, p: 6.3, c: 57.5, f: 30.9, unitG: 20 },
  { keys: ['doce de leite'], kcal: 306, p: 5.5, c: 59.5, f: 6.0, unitG: 30 },

  // Oleaginosas
  { keys: ['amendoim', 'pasta de amendoim'], kcal: 589, p: 27.2, c: 20.3, f: 43.9, unitG: 20 },
  { keys: ['castanha', 'nozes', 'amendoa'], kcal: 570, p: 18.5, c: 29.1, f: 46.3, unitG: 20 },

  // Vegetais & Frutas
  { keys: ['batata doce', 'batata-doce'], kcal: 77, p: 0.6, c: 18.4, f: 0.1, unitG: 150 },
  { keys: ['batata'], kcal: 64, p: 1.8, c: 14.7, f: 0, unitG: 130 },
  { keys: ['mandioca', 'aipim', 'macaxeira'], kcal: 125, p: 0.6, c: 30.1, f: 0.3, unitG: 150 },
  { keys: ['cenoura'], kcal: 34, p: 1.3, c: 7.7, f: 0.2, unitG: 100 },
  { keys: ['abobrinha'], kcal: 19, p: 1.1, c: 4.3, f: 0.1, unitG: 150 },
  { keys: ['abobora'], kcal: 48, p: 1.4, c: 10.8, f: 0.7, unitG: 150 },
  { keys: ['berinjela'], kcal: 20, p: 1.2, c: 4.4, f: 0.1, unitG: 200 },
  { keys: ['brocolis'], kcal: 25, p: 3.6, c: 4.0, f: 0.3, unitG: 150 },
  { keys: ['couve-flor', 'couve flor'], kcal: 23, p: 1.9, c: 4.5, f: 0.2, unitG: 150 },
  { keys: ['espinafre'], kcal: 16, p: 2.0, c: 2.6, f: 0.2, unitG: 100 },
  { keys: ['tomate'], kcal: 15, p: 1.1, c: 3.1, f: 0.2, unitG: 120 },
  { keys: ['molho de tomate', 'extrato de tomate', 'passata'], kcal: 38, p: 1.4, c: 7.7, f: 0.2, unitG: 200 },
  { keys: ['cebola'], kcal: 39, p: 1.7, c: 8.9, f: 0.1, unitG: 110 },
  { keys: ['alho'], kcal: 113, p: 7.0, c: 23.9, f: 0.2, unitG: 4 },
  { keys: ['pimentao'], kcal: 21, p: 1.1, c: 4.9, f: 0.2, unitG: 100 },
  { keys: ['cogumelo', 'champignon'], kcal: 22, p: 3.1, c: 3.3, f: 0.3, unitG: 100 },
  { keys: ['abacate'], kcal: 96, p: 1.2, c: 6.0, f: 8.4, unitG: 150 },
  { keys: ['banana'], kcal: 92, p: 1.3, c: 23.8, f: 0.1, unitG: 86 },
  { keys: ['maca'], kcal: 56, p: 0.3, c: 15.2, f: 0, unitG: 130 },
  { keys: ['morango'], kcal: 30, p: 0.9, c: 6.8, f: 0.3, unitG: 12 },
  { keys: ['limao'], kcal: 32, p: 0.9, c: 11.1, f: 0.1, unitG: 50 },
  { keys: ['laranja'], kcal: 45, p: 1.0, c: 11.5, f: 0.1, unitG: 140 },

  // Temperos / Baixíssima caloria
  { keys: ['fermento', 'sal', 'pimenta', 'oregano', 'manjericao', 'salsinha', 'cebolinha', 'coentro', 'canela', 'paprica', 'curcuma', 'cominho', 'louro', 'vinagre', 'agua', 'shoyu', 'molho de soja'], kcal: 20, p: 1.0, c: 3.0, f: 0.2, unitG: 5 }
];

function normText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchTacoEntry(itemName) {
  const clean = normText(itemName);
  if (!clean) return null;

  let bestEntry = null;
  let bestKeyLen = 0;

  for (const entry of TACO_DB) {
    for (const key of entry.keys) {
      if (clean.includes(key) && key.length > bestKeyLen) {
        bestEntry = entry;
        bestKeyLen = key.length;
      }
    }
  }
  return bestEntry;
}

function parseNumericFraction(str) {
  if (!str) return null;
  let s = str.trim()
    .replace(/½/g, '1/2')
    .replace(/⅓/g, '1/3')
    .replace(/⅔/g, '2/3')
    .replace(/¼/g, '1/4')
    .replace(/¾/g, '3/4')
    .replace(',', '.');

  const m = s.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)/);
  if (!m) return null;
  const numStr = m[1];

  let val = 0;
  if (numStr.includes(' ')) {
    const [whole, frac] = numStr.split(/\s+/);
    const [n, d] = frac.split('/');
    val = parseFloat(whole) + (parseFloat(n) / parseFloat(d));
  } else if (numStr.includes('/')) {
    const [n, d] = numStr.split('/');
    val = parseFloat(n) / parseFloat(d);
  } else {
    val = parseFloat(numStr);
  }
  return { val: isNaN(val) ? 0 : val, rest: s.slice(m[0].length).trim() };
}

function estimateGrams(amountStr, entry) {
  const raw = normText(amountStr);
  if (raw.includes('a gosto')) return 2;
  if (!raw) return entry?.unitG || 50;

  const parsed = parseNumericFraction(raw);
  const parenMatch = raw.match(/\((\d+(?:[.,]\d+)?)\s*(kg|g|ml|l)\b/);
  if (parenMatch) {
    const pVal = parseFloat(parenMatch[1].replace(',', '.'));
    const pUnit = parenMatch[2];
    const density = entry?.density || 1;
    let baseG = pVal;
    if (pUnit === 'kg') baseG = pVal * 1000;
    else if (pUnit === 'l') baseG = pVal * 1000 * density;
    else if (pUnit === 'ml') baseG = pVal * density;
    const mult = (parsed && parsed.val > 0 && !/^(kg|g|ml|l)\b/.test(parsed.rest)) ? parsed.val : 1;
    return baseG * mult;
  }

  if (!parsed || parsed.val <= 0) return entry?.unitG || 50;

  const { val, rest } = parsed;
  const density = entry?.density || 1;
  const cupG = entry?.cupG || 200;

  if (/^(kg|quilo|kilo)/.test(rest)) return val * 1000;
  if (/^(g\b|grama)/.test(rest)) return val;
  if (/^(l\b|litro)/.test(rest)) return val * 1000 * density;
  if (/^(ml\b|mililitro)/.test(rest)) return val * density;
  if (/colher(?:es)?\s*(?:de\s*)?sopa|col\.?\s*sopa/.test(rest)) return val * 15 * density;
  if (/colher(?:es)?\s*(?:de\s*)?sobremesa/.test(rest)) return val * 10 * density;
  if (/colher(?:es)?\s*(?:de\s*)?(?:cha|cafe)|col\.?\s*cha/.test(rest)) return val * 5 * density;
  if (/xicara|xic\.?/.test(rest)) return val * cupG;
  if (/copo/.test(rest)) return val * 200 * density;
  if (/caixinha|caixa/.test(rest)) return val * 200;
  if (/lata/.test(rest)) return val * (entry?.unitG && entry.unitG >= 100 ? entry.unitG : 350);
  if (/pacote|rolo/.test(rest)) return val * (entry?.unitG && entry.unitG >= 100 ? entry.unitG : 300);
  if (/pitada/.test(rest)) return val * 0.5;
  if (/fatia/.test(rest)) return val * (entry?.unitG || 25);
  if (/dente/.test(rest)) return val * 4;
  if (/ramo|folha/.test(rest)) return val * 2;

  return val * (entry?.unitG || 100);
}

export function calculateRecipeNutrition(ingredients = [], servings = 1) {
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    return null;
  }

  let totalKcal = 0;
  let totalP = 0;
  let totalC = 0;
  let totalF = 0;
  let totalItems = 0;
  let matchedItems = 0;

  for (const ing of ingredients) {
    if (!ing) continue;
    const isObj = typeof ing === 'object' && ing !== null;
    const rawName = isObj ? (ing.item || ing.name || ing.title || '') : String(ing);
    const upper = rawName.trim().toUpperCase();

    const isHeader = (isObj && (ing.isHeader || ing.header || ing.section || ing.type === 'section')) ||
      upper.startsWith('PARA ') || upper === 'MOLHO' || upper === 'MASSA' ||
      upper === 'RECHEIO' || upper === 'COBERTURA' || rawName.trim().endsWith(':');
    if (isHeader) continue;

    totalItems++;
    let itemName = isObj ? (ing.item || ing.name || '') : String(ing);
    let amountStr = isObj ? String(ing.amount || '').trim() : '';

    if ((!isObj || !amountStr) && itemName) {
      const m = itemName.match(
        /^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?|[½⅓⅔¼¾])(?:\s*(kg|quilos?|kilos?|gramas?|g\b|mililitros?|ml\b|litros?|l\b|colher(?:es)?\s*(?:de\s*)?(?:sopa|sobremesa|ch[aá]|caf[eé])|col\.?\s*(?:sopa|ch[aá])|x[ií]caras?(?:\s*de\s*ch[aá])?|xic\.?|copos?|caixinhas?|caixas?|latas?|pacotes?|fatias?|dentes?|pitadas?|ramos?|folhas?|unidades?))?(?:\s*(\([^)]+\)))?\s*(.*)$/i
      );
      if (m) {
        amountStr = [m[1], m[2], m[3]].filter(Boolean).join(' ').trim();
        itemName = m[4];
      }
    }

    const entry = matchTacoEntry(itemName);
    if (entry) {
      matchedItems++;
      const grams = estimateGrams(amountStr, entry);
      const factor = grams / 100;
      totalKcal += entry.kcal * factor;
      totalP += entry.p * factor;
      totalC += entry.c * factor;
      totalF += entry.f * factor;
    }
  }

  if (matchedItems === 0) return null;

  const serv = Math.max(1, parseInt(servings, 10) || 1);
  return {
    calories: Math.round(totalKcal / serv),
    protein: `${Math.round(totalP / serv)}g`,
    carbs: `${Math.round(totalC / serv)}g`,
    fat: `${Math.round(totalF / serv)}g`,
    coverage: totalItems > 0 ? matchedItems / totalItems : 0
  };
}

export function estimateNutritionFallback(title = '', ingredients = [], servings = 1) {
  const taco = calculateRecipeNutrition(ingredients, servings);
  if (taco && taco.calories > 0) {
    return {
      calories: taco.calories,
      protein: taco.protein,
      carbs: taco.carbs,
      fat: taco.fat
    };
  }

  return {
    calories: 0,
    protein: '0g',
    carbs: '0g',
    fat: '0g'
  };
}
