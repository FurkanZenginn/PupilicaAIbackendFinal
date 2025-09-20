/**
 * AI-Powered Case Generator for Node.js Backend
 * Bu script, AI ile gerçekçi tıp vakaları üretir ve veritabanına kaydeder
 */

const axios = require('axios');
const fs = require('fs').promises;

// AI API configuration (OpenAI, Anthropic, vs.)
const AI_CONFIG = {
  // OpenAI için:
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://api.openai.com/v1',
  model: 'gpt-4'
  
  // Veya başka AI provider kullanıyorsan onun config'ini ekle
};

/**
 * Departmanlara göre vaka üretme prompt'ları
 */
const DEPARTMENT_PROMPTS = {
  cardiology: {
    name: "Kardiyoloji",
    prompt: `
Kardiyoloji bölümü için gerçekçi bir tıp vakası oluştur. Vaka şu özelliklere sahip olsun:

HASTA PROFİLİ:
- Yaş: 35-70 arası
- Cinsiyet: Rastgele
- Tıbbi geçmiş: Kardiyovasküler risk faktörleri
- Mevcut ilaçlar: Varsa kalp-damar ilaçları

VAKA DETAYLARI:
- Ana şikayet: Kardiyak semptomlar (göğüs ağrısı, nefes darlığı, çarpıntı vb.)
- Semptomlar: 4-6 adet gerçekçi semptom
- Fizik muayene: Kardiyak bulgular
- Laboratuvar: EKG, ekokardiyografi, troponin vb.
- Tanı: Gerçek kardiyolojik hastalık
- Tedavi önerileri

Zorluk seviyesi: {difficulty}

JSON formatında yanıt ver:
`
  },
  
  endocrinology: {
    name: "Endokrinoloji", 
    prompt: `
Endokrinoloji bölümü için gerçekçi bir tıp vakası oluştur:

HASTA PROFİLİ:
- Yaş: 18-65 arası
- Endokrin sisteme ait semptomlar
- Hormonal bozukluk belirtileri

VAKA DETAYLARI:
- Ana şikayet: Endokrin semptomlar
- Laboratuvar: Hormon seviyeleri, HbA1c, glukoz vb.
- Tanı: Diyabet, tiroid hastalıkları, adrenal bozukluklar vb.

Zorluk seviyesi: {difficulty}

JSON formatında yanıt ver:
`
  },
  
  pulmonology: {
    name: "Göğüs Hastalıkları",
    prompt: `
Göğüs hastalıkları bölümü için gerçekçi bir vaka oluştur:

HASTA PROFİLİ:
- Solunum sistemi şikayetleri
- Sigara kullanım öyküsü (varsa)
- Mesleki maruziyetler

VAKA DETAYLARI:
- Ana şikayet: Solunum semptomları
- Akciğer grafisi, spirometri sonuçları
- Tanı: Astım, KOAH, pnömoni, emboli vb.

Zorluk seviyesi: {difficulty}

JSON formatında yanıt ver:
`
  },
  
  neurology: {
    name: "Nöroloji",
    prompt: `
Nöroloji bölümü için gerçekçi bir vaka oluştur:

HASTA PROFİLİ:
- Nörolojik semptomlar
- Baş ağrısı, nöbet, bilinç bulanıklığı vb.

VAKA DETAYLARI:
- Nörolojik muayene bulguları
- Görüntüleme: BT, MR sonuçları
- Tanı: İnme, epilepsi, migren, MS vb.

Zorluk seviyesi: {difficulty}

JSON formatında yanıt ver:
`
  }
};

/**
 * AI'dan vaka üretme
 */
async function generateCaseWithAI(department, difficulty = 'Intermediate') {
  try {
    const departmentConfig = DEPARTMENT_PROMPTS[department];
    if (!departmentConfig) {
      throw new Error(`Desteklenmeyen departman: ${department}`);
    }

    const prompt = `${departmentConfig.prompt.replace('{difficulty}', difficulty)}

Yanıtı tam olarak bu JSON formatında ver:
{
  "title": "Vaka başlığı",
  "description": "Vaka açıklaması (2-3 cümle)",
  "departmentId": "${department}",
  "difficulty": "${difficulty}",
  "estimatedTime": 15-30,
  "symptoms": [
    "Semptom 1",
    "Semptom 2",
    "Semptom 3"
  ],
  "patientInfo": {
    "age": 45,
    "gender": "Male/Female",
    "medicalHistory": [
      "Geçmiş hastalık 1",
      "Geçmiş hastalık 2"
    ],
    "currentMedications": [
      "İlaç 1",
      "İlaç 2"
    ]
  },
  "diagnosticTests": [
    {
      "name": "Test adı",
      "result": "Test sonucu",
      "normalRange": "Normal aralık"
    }
  ],
  "vitalSigns": {
    "bloodPressure": "120/80 mmHg",
    "heartRate": "72 bpm",
    "temperature": "36.5°C",
    "oxygenSaturation": "98%"
  },
  "correctDiagnosis": "Doğru tanı",
  "differentialDiagnosis": [
    "Ayırıcı tanı 1",
    "Ayırıcı tanı 2"
  ],
  "treatment": [
    "Tedavi 1",
    "Tedavi 2"
  ],
  "learningPoints": [
    "Öğrenme noktası 1",
    "Öğrenme noktası 2"
  ]
}`;

    // OpenAI API çağrısı
    const response = await axios.post(`${AI_CONFIG.baseURL}/chat/completions`, {
      model: AI_CONFIG.model,
      messages: [
        {
          role: 'system',
          content: 'Sen bir tıp uzmanısın ve gerçekçi tıp vakaları oluşturuyorsun. Sadece JSON formatında yanıt ver.'
        },
        {
          role: 'user', 
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000
    }, {
      headers: {
        'Authorization': `Bearer ${AI_CONFIG.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    const aiResponse = response.data.choices[0].message.content;
    
    // JSON parse et
    let caseData;
    try {
      caseData = JSON.parse(aiResponse);
    } catch (parseError) {
      // Eğer AI tam JSON döndürmediyse, temizle
      const jsonMatch = aiResponse.match(/\{.*\}/s);
      if (jsonMatch) {
        caseData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('AI\'dan geçerli JSON alınamadı');
      }
    }

    // ID ve timestamp ekle
    caseData.id = `case_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    caseData.createdAt = new Date().toISOString();
    caseData.isCompleted = false;

    return caseData;

  } catch (error) {
    console.error('AI vaka üretme hatası:', error.message);
    throw error;
  }
}

/**
 * Toplu vaka üretme
 */
async function generateMultipleCases(departments, casesPerDepartment = 5) {
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
  const allCases = [];

  console.log(`🤖 AI ile vaka üretimi başlıyor...`);

  for (const department of departments) {
    console.log(`\n📋 ${DEPARTMENT_PROMPTS[department]?.name || department} vakaları üretiliyor...`);
    
    for (let i = 0; i < casesPerDepartment; i++) {
      try {
        const difficulty = difficulties[i % difficulties.length];
        console.log(`  └─ ${difficulty} seviyesi vaka ${i + 1}/${casesPerDepartment}`);
        
        const caseData = await generateCaseWithAI(department, difficulty);
        allCases.push(caseData);
        
        console.log(`  ✅ "${caseData.title}" oluşturuldu`);
        
        // API rate limit için bekle
        await new Promise(resolve => setTimeout(resolve, 1000));
        
      } catch (error) {
        console.error(`  ❌ Vaka ${i + 1} oluşturulamadı:`, error.message);
      }
    }
  }

  return allCases;
}

/**
 * Vakaları JSON dosyasına kaydet
 */
async function saveCasesToFile(cases, filename = 'ai-generated-cases.json') {
  try {
    const data = {
      generatedAt: new Date().toISOString(),
      totalCases: cases.length,
      cases: cases
    };
    
    await fs.writeFile(filename, JSON.stringify(data, null, 2), 'utf8');
    console.log(`\n💾 ${cases.length} vaka ${filename} dosyasına kaydedildi`);
    
  } catch (error) {
    console.error('Dosya kaydetme hatası:', error);
  }
}

/**
 * Vakaları veritabanına kaydet
 */
async function saveCasesToDatabase(cases) {
  // Burada kendi Case model'ini import et
  // const Case = require('../models/Case');
  
  console.log(`\n💾 ${cases.length} vaka veritabanına kaydediliyor...`);
  
  for (const caseData of cases) {
    try {
      // Veritabanına kaydet
      // await Case.create(caseData);
      
      console.log(`✅ ${caseData.title} veritabanına eklendi`);
      
    } catch (error) {
      console.error(`❌ Veritabanı hatası (${caseData.title}):`, error.message);
    }
  }
}

/**
 * CLI kullanımı
 */
async function main() {
  const command = process.argv[2];
  const departments = ['cardiology', 'endocrinology', 'pulmonology', 'neurology'];
  
  switch (command) {
    case 'generate':
      const casesPerDept = parseInt(process.argv[3]) || 3;
      const cases = await generateMultipleCases(departments, casesPerDept);
      await saveCasesToFile(cases);
      // await saveCasesToDatabase(cases); // Uncomment when DB ready
      break;
      
    case 'single':
      const dept = process.argv[3] || 'cardiology';
      const diff = process.argv[4] || 'Intermediate';
      const singleCase = await generateCaseWithAI(dept, diff);
      console.log(JSON.stringify(singleCase, null, 2));
      break;
      
    default:
      console.log(`
🤖 AI Vaka Üretici

Kullanım:
  node ai-case-generator.js generate [adet]  - Tüm departmanlar için vaka üret
  node ai-case-generator.js single [dept] [difficulty] - Tek vaka üret
  
Örnekler:
  node ai-case-generator.js generate 5      - Her departmandan 5 vaka
  node ai-case-generator.js single cardiology Advanced
      `);
  }
}

// Environment check
if (!process.env.OPENAI_API_KEY) {
  console.error('❌ OPENAI_API_KEY environment variable gerekli!');
  process.exit(1);
}

// CLI'dan çalıştırılırsa
if (require.main === module) {
  main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = {
  generateCaseWithAI,
  generateMultipleCases,
  saveCasesToFile,
  saveCasesToDatabase
};