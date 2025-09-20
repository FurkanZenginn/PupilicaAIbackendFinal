// Sample medical cases for each department
const sampleCases = {
  // Cardiology Cases (Kardiyoloji)
  cardiology: [
    {
      title: "Akut Miyokard İnfarktüsü - STEMI",
      description: "45 yaşında erkek hasta acil servise şiddetli göğüs ağrısı ile başvurdu. Ağrı 2 saat önce başlamış, sol kola yayılım gösteriyor. Hastanın diaphorezi var ve bulantı hissettiğini belirtiyor.",
      departmentId: "cardiology",
      departmentName: "Kardiyoloji",
      difficulty: "Advanced",
      estimatedTime: 25,
      symptoms: ["Şiddetli göğüs ağrısı", "Sol kola yayılan ağrı", "Bulantı", "Diaphorez", "Çok terleme"],
      patientInfo: {
        age: 45,
        gender: "Male",
        medicalHistory: [
          { condition: "Hipertansiyon", diagnosedYear: 2019 },
          { condition: "Tip 2 Diabetes Mellitus", diagnosedYear: 2020 }
        ],
        currentMedications: [
          { name: "Metformin", dosage: "1000mg", frequency: "2x1" },
          { name: "Ramipril", dosage: "5mg", frequency: "1x1" }
        ],
        allergies: ["Aspirin alerjisi yok"],
        socialHistory: {
          smoking: "Current",
          alcohol: "Occasional",
          occupation: "Muhasebeci"
        }
      },
      diagnosticTests: [
        {
          name: "EKG",
          result: "ST elevasyonu (V2-V5 derivasyonlarda)",
          normalRange: "Normal sinüs ritmi",
          isAbnormal: true
        },
        {
          name: "Troponin I",
          result: "45 ng/mL",
          normalRange: "< 0.04 ng/mL",
          unit: "ng/mL",
          isAbnormal: true
        }
      ],
      vitalSigns: {
        bloodPressure: "160/95 mmHg",
        heartRate: "110 bpm",
        temperature: "37.2°C",
        oxygenSaturation: "94%",
        respiratoryRate: "22/min"
      },
      correctDiagnosis: {
        primary: "Akut ST Elevasyonlu Miyokard İnfarktüsü (STEMI)",
        icdCode: "I21.0"
      },
      differentialDiagnosis: [
        { diagnosis: "Unstabil Angina", probability: "Medium" },
        { diagnosis: "Perikarditis", probability: "Low" },
        { diagnosis: "Aort Diseksiyonu", probability: "Low" }
      ],
      treatment: {
        immediate: ["Aspirin 300mg çiğneme", "Klopidogrel 600mg", "Primer PCI"],
        medications: [
          { name: "Aspirin", dosage: "100mg", frequency: "1x1", duration: "Yaşam boyu" },
          { name: "Klopidogrel", dosage: "75mg", frequency: "1x1", duration: "12 ay" }
        ]
      },
      learningPoints: [
        { topic: "STEMI Tanı Kriterleri", content: "ST elevasyonu + troponin yüksekliği", category: "Diagnosis" },
        { topic: "Primer PCI", content: "İlk 90 dakika içinde yapılmalı", category: "Treatment" }
      ],
      tags: ["STEMI", "Miyokard İnfarktüsü", "Acil", "PCI"]
    },

    {
      title: "Kalp Yetmezliği - Akut Dekompanse",
      description: "72 yaşında kadın hasta son 1 haftadır artan nefes darlığı, ayak bileği şişliği ve gece nefes darlığı ile başvurdu. Hastanın ejeksiyon fraksiyonu düşük.",
      departmentId: "cardiology",
      departmentName: "Kardiyoloji",
      difficulty: "Intermediate",
      estimatedTime: 20,
      symptoms: ["Nefes darlığı", "Periferik ödem", "Ortopne", "Paroksismal nokturnal dispne", "Yorgunluk"],
      patientInfo: {
        age: 72,
        gender: "Female",
        medicalHistory: [
          { condition: "Hipertansiyon", diagnosedYear: 2010 },
          { condition: "Koroner Arter Hastalığı", diagnosedYear: 2015 },
          { condition: "Diabetes Mellitus", diagnosedYear: 2012 }
        ],
        currentMedications: [
          { name: "Enalapril", dosage: "10mg", frequency: "2x1" },
          { name: "Metoprolol", dosage: "50mg", frequency: "2x1" },
          { name: "Furosemide", dosage: "40mg", frequency: "1x1" }
        ],
        socialHistory: {
          smoking: "Never",
          alcohol: "Never",
          occupation: "Emekli öğretmen"
        }
      },
      diagnosticTests: [
        {
          name: "Ekokardiyografi",
          result: "EF: %25, sol ventrikül dilatasyonu",
          normalRange: "EF > %55",
          isAbnormal: true
        },
        {
          name: "BNP",
          result: "1850 pg/mL",
          normalRange: "< 100 pg/mL",
          unit: "pg/mL",
          isAbnormal: true
        },
        {
          name: "Akciğer Grafisi",
          result: "Kardiyomegali, pulmoner konjesyon",
          isAbnormal: true
        }
      ],
      vitalSigns: {
        bloodPressure: "140/90 mmHg",
        heartRate: "95 bpm",
        temperature: "36.8°C",
        oxygenSaturation: "92%",
        respiratoryRate: "24/min"
      },
      correctDiagnosis: {
        primary: "Akut Dekompanse Kalp Yetmezliği",
        icdCode: "I50.9"
      },
      differentialDiagnosis: [
        { diagnosis: "Pnömoni", probability: "Medium" },
        { diagnosis: "Pulmoner Emboli", probability: "Low" },
        { diagnosis: "KOAH Alevlenmesi", probability: "Medium" }
      ],
      treatment: {
        immediate: ["IV furosemide", "Oksijen tedavisi", "Sıvı kısıtlaması"],
        medications: [
          { name: "Furosemide", dosage: "80mg", frequency: "IV 2x1" },
          { name: "Oksijen", dosage: "2-4L/dk", frequency: "Sürekli" }
        ],
        lifestyle: ["Günlük 1.5L sıvı kısıtlaması", "Düşük tuz diyeti", "Günlük tartı takibi"]
      },
      learningPoints: [
        { topic: "Kalp Yetmezliği Sınıflaması", content: "NYHA sınıflaması ve ejeksiyon fraksiyonu", category: "Diagnosis" },
        { topic: "BNP Önemi", content: "Kalp yetmezliği tanısında BNP/NT-proBNP kullanımı", category: "Diagnosis" }
      ],
      tags: ["Kalp Yetmezliği", "Dekompansasyon", "BNP", "Ekokardiografi"]
    },

    {
      title: "Hipertansif Kriz",
      description: "55 yaşında erkek hasta şiddetli başağrısı, görme bulanıklığı ve bulantı ile acil servise başvurdu. Kan basıncı 220/120 mmHg ölçüldü.",
      departmentId: "cardiology",
      departmentName: "Kardiyoloji",
      difficulty: "Advanced",
      estimatedTime: 18,
      symptoms: ["Şiddetli başağrısı", "Görme bulanıklığı", "Bulantı", "Kusma", "Göğüs ağrısı"],
      patientInfo: {
        age: 55,
        gender: "Male",
        medicalHistory: [
          { condition: "Hipertansiyon", diagnosedYear: 2018 },
          { condition: "Hiperkolesterolemi", diagnosedYear: 2020 }
        ],
        currentMedications: [
          { name: "Amlodipin", dosage: "10mg", frequency: "1x1" },
          { name: "Losartan", dosage: "50mg", frequency: "1x1" }
        ],
        socialHistory: {
          smoking: "Current",
          alcohol: "Regular",
          occupation: "İnşaat mühendisi"
        }
      },
      diagnosticTests: [
        {
          name: "Fundoskopi",
          result: "Papil ödemi, retinal hemoraji",
          isAbnormal: true
        },
        {
          name: "Kreatinin",
          result: "2.1 mg/dL",
          normalRange: "0.7-1.2 mg/dL",
          unit: "mg/dL",
          isAbnormal: true
        },
        {
          name: "Troponin I",
          result: "0.02 ng/mL",
          normalRange: "< 0.04 ng/mL",
          unit: "ng/mL",
          isAbnormal: false
        }
      ],
      vitalSigns: {
        bloodPressure: "220/120 mmHg",
        heartRate: "105 bpm",
        temperature: "37.1°C",
        oxygenSaturation: "96%"
      },
      correctDiagnosis: {
        primary: "Hipertansif Kriz - Hipertansif Acil",
        icdCode: "I16.0"
      },
      differentialDiagnosis: [
        { diagnosis: "Feokromositoma", probability: "Low" },
        { diagnosis: "İnme", probability: "Medium" },
        { diagnosis: "Aort Diseksiyonu", probability: "Medium" }
      ],
      treatment: {
        immediate: ["IV nikardipin", "Organ hasarı değerlendirmesi", "Yoğun bakım takibi"],
        medications: [
          { name: "Nikardipin", dosage: "5-15mg/saat", frequency: "IV infüzyon" },
          { name: "Labetalol", dosage: "20mg", frequency: "IV bolus" }
        ]
      },
      learningPoints: [
        { topic: "Hipertansif Acil vs Urgency", content: "Organ hasarı varlığı ayırıcı tanıda kritik", category: "Diagnosis" },
        { topic: "Kan Basıncı Düşürme Hızı", content: "İlk saatte %10-20, 24 saatte %25 düşürme", category: "Treatment" }
      ],
      tags: ["Hipertansif Kriz", "Acil", "Organ Hasarı", "Nikardipin"]
    }
  ],

  // Neurology Cases (Nöroloji)
  neurology: [
    {
      title: "Akut İskemik İnme - MCA Enfarktı",
      description: "68 yaşında kadın hasta ani başlayan sağ taraf güçsüzlüğü ve konuşma bozukluğu ile acil servise getirildi. Semptomlar 3 saat önce başlamış. Hasta uyanık ancak afazik.",
      departmentId: "neurology",
      departmentName: "Nöroloji", 
      difficulty: "Advanced",
      estimatedTime: 30,
      symptoms: ["Sağ hemiparezi", "Afazi", "Fasiyal asimetri", "Ani başlangıç", "Konuşma güçlüğü"],
      patientInfo: {
        age: 68,
        gender: "Female",
        medicalHistory: [
          { condition: "Atrial Fibrilasyon", diagnosedYear: 2018 },
          { condition: "Hipertansiyon", diagnosedYear: 2015 }
        ],
        currentMedications: [
          { name: "Warfarin", dosage: "5mg", frequency: "1x1" },
          { name: "Amlodipine", dosage: "10mg", frequency: "1x1" }
        ]
      },
      diagnosticTests: [
        {
          name: "Kranial BT",
          result: "Sol MCA territorisinde hipodens alan",
          isAbnormal: true
        },
        {
          name: "INR",
          result: "1.8",
          normalRange: "2.0-3.0",
          isAbnormal: true
        }
      ],
      vitalSigns: {
        bloodPressure: "180/100 mmHg",
        heartRate: "95 bpm",
        temperature: "36.8°C",
        oxygenSaturation: "96%"
      },
      correctDiagnosis: {
        primary: "Akut İskemik İnme - Sol MCA Enfarktı",
        icdCode: "I63.4"
      },
      differentialDiagnosis: [
        { diagnosis: "Hemorajik İnme", probability: "Medium" },
        { diagnosis: "Todd Paralizisi", probability: "Low" }
      ],
      treatment: {
        immediate: ["IV tPA (3 saat içinde)", "Nöroloji konsültasyonu"],
        medications: [
          { name: "Aspirin", dosage: "100mg", frequency: "1x1" },
          { name: "Atorvastatin", dosage: "40mg", frequency: "1x1" }
        ]
      },
      learningPoints: [
        { topic: "İnme Zaman Penceresi", content: "tPA 4.5 saat içinde verilebilir", category: "Treatment" }
      ]
    },

    {
      title: "Epileptik Nöbet - Jeneralize Tonik-Klonik",
      description: "28 yaşında kadın hasta evde ani başlayan bilinç kaybı, tüm vücutta kasılma ve sarsılma atakları geçirdi. Nöbet 3 dakika sürmüş, hasta şu anda postikal konfüzyonda.",
      departmentId: "neurology",
      departmentName: "Nöroloji",
      difficulty: "Intermediate",
      estimatedTime: 22,
      symptoms: ["Bilinç kaybı", "Jeneralize tonik-klonik nöbet", "Postikal konfüzyon", "Dil ısırığı", "Üriner inkontinans"],
      patientInfo: {
        age: 28,
        gender: "Female",
        medicalHistory: [
          { condition: "Febril konvülziyon (çocukluk)", diagnosedYear: 1998 }
        ],
        currentMedications: [],
        socialHistory: {
          smoking: "Never",
          alcohol: "Occasional",
          occupation: "Grafik tasarımcı"
        }
      },
      diagnosticTests: [
        {
          name: "EEG",
          result: "Bilateral frontotemporal spike-wave kompleksleri",
          isAbnormal: true
        },
        {
          name: "Kranial MR",
          result: "Sol temporal lob mezial temporal skleroz bulguları",
          isAbnormal: true
        },
        {
          name: "Kan Şekeri",
          result: "95 mg/dL",
          normalRange: "70-100 mg/dL",
          isAbnormal: false
        }
      ],
      vitalSigns: {
        bloodPressure: "130/80 mmHg",
        heartRate: "88 bpm",
        temperature: "36.9°C",
        oxygenSaturation: "98%"
      },
      correctDiagnosis: {
        primary: "Epilepsi - Jeneralize Tonik-Klonik Nöbet",
        icdCode: "G40.3"
      },
      differentialDiagnosis: [
        { diagnosis: "Psikojenik Nöbet", probability: "Medium" },
        { diagnosis: "Senkop", probability: "Low" },
        { diagnosis: "Hipoglisemik Koma", probability: "Low" }
      ],
      treatment: {
        immediate: ["Havayolu açıklığı", "Yan pozisyon", "IV erişim"],
        medications: [
          { name: "Levetirasetam", dosage: "500mg", frequency: "2x1", duration: "Başlangıç" },
          { name: "Diazepam", dosage: "10mg", frequency: "Nöbet durumunda IV" }
        ],
        lifestyle: ["Araç kullanma yasağı", "Yüksekten çalışma yasağı", "Düzenli uyku"]
      },
      learningPoints: [
        { topic: "Nöbet Tiplerine Göre Sınıflama", content: "Fokal vs jeneralize nöbet ayrımı", category: "Diagnosis" },
        { topic: "Status Epileptikus", content: "5 dakikadan uzun süren nöbet acil durumdur", category: "Treatment" }
      ],
      tags: ["Epilepsi", "Jeneralize Nöbet", "EEG", "Antiepileptik"]
    },

    {
      title: "Migren Atağı - Auralı",
      description: "32 yaşında kadın hasta zigzag görme bozuklukları sonrası başlayan tek taraflı şiddetli başağrısı, bulantı ve kusma ile başvurdu. Ağrı zonklayıcı karakterde ve ışıktan rahatsız oluyor.",
      departmentId: "neurology",
      departmentName: "Nöroloji",
      difficulty: "Beginner",
      estimatedTime: 15,
      symptoms: ["Tek taraflı başağrısı", "Zigzag görme bozuklukları (aura)", "Bulantı", "Kusma", "Fotofobi", "Fonofobi"],
      patientInfo: {
        age: 32,
        gender: "Female",
        medicalHistory: [
          { condition: "Migren", diagnosedYear: 2018 }
        ],
        currentMedications: [
          { name: "Sumatriptan", dosage: "50mg", frequency: "Atak sırasında" }
        ],
        socialHistory: {
          smoking: "Never",
          alcohol: "Never",
          occupation: "Muhasebeci"
        }
      },
      diagnosticTests: [
        {
          name: "Nörolojik Muayene",
          result: "Normal",
          isAbnormal: false
        },
        {
          name: "Kranial BT",
          result: "Normal",
          isAbnormal: false
        }
      ],
      vitalSigns: {
        bloodPressure: "125/75 mmHg",
        heartRate: "76 bpm",
        temperature: "36.7°C",
        oxygenSaturation: "99%"
      },
      correctDiagnosis: {
        primary: "Migren Atağı - Auralı",
        icdCode: "G43.1"
      },
      differentialDiagnosis: [
        { diagnosis: "Gerilim Tipi Başağrısı", probability: "Medium" },
        { diagnosis: "Subaraknoid Kanama", probability: "Low" },
        { diagnosis: "Sinüzit", probability: "Low" }
      ],
      treatment: {
        immediate: ["Karanlık, sessiz ortam", "Analgetik tedavi"],
        medications: [
          { name: "Sumatriptan", dosage: "100mg", frequency: "Tek doz SC" },
          { name: "Metoklopramid", dosage: "10mg", frequency: "IV" }
        ],
        lifestyle: ["Tetikleyici faktörlerden kaçınma", "Düzenli uyku", "Stres yönetimi"]
      },
      learningPoints: [
        { topic: "Migren Aura Tipleri", content: "Görsel, sensoriyal, motor ve afazik aura", category: "Diagnosis" },
        { topic: "Triptan Kullanımı", content: "Erken kullanım daha etkilidir", category: "Treatment" }
      ],
      tags: ["Migren", "Aura", "Başağrısı", "Sumatriptan"]
    },

    {
      title: "Alzheimer Hastalığı - Erken Evre",
      description: "71 yaşında kadın hasta son 1 yıldır artan unutkanlık, günlük aktivitelerde zorlanma ve yön bulma güçlüğü ile yakınları tarafından getirildi.",
      departmentId: "neurology",
      departmentName: "Nöroloji",
      difficulty: "Intermediate",
      estimatedTime: 25,
      symptoms: ["Kısa süreli hafıza kaybı", "Günlük aktivitelerde zorlanma", "Yön bulma güçlüğü", "Kelime bulma zorluğu", "Kişilik değişiklikleri"],
      patientInfo: {
        age: 71,
        gender: "Female",
        medicalHistory: [
          { condition: "Hipertansiyon", diagnosedYear: 2015 },
          { condition: "Osteoporoz", diagnosedYear: 2019 }
        ],
        currentMedications: [
          { name: "Amlodipin", dosage: "5mg", frequency: "1x1" },
          { name: "Kalsiyum + D3", dosage: "1 tablet", frequency: "1x1" }
        ],
        socialHistory: {
          smoking: "Never",
          alcohol: "Never",
          occupation: "Emekli hemşire"
        }
      },
      diagnosticTests: [
        {
          name: "MMSE",
          result: "18/30",
          normalRange: "> 24/30",
          isAbnormal: true
        },
        {
          name: "Kranial MR",
          result: "Bilateral hippokampal atrofi, kortikal atrofi",
          isAbnormal: true
        },
        {
          name: "Vitamin B12",
          result: "350 pg/mL",
          normalRange: "200-900 pg/mL",
          isAbnormal: false
        }
      ],
      vitalSigns: {
        bloodPressure: "140/85 mmHg",
        heartRate: "72 bpm",
        temperature: "36.6°C",
        oxygenSaturation: "98%"
      },
      correctDiagnosis: {
        primary: "Alzheimer Hastalığı - Erken Evre",
        icdCode: "F03.9"
      },
      differentialDiagnosis: [
        { diagnosis: "Vasküler Demans", probability: "Medium" },
        { diagnosis: "Depresif Psödodemans", probability: "Medium" },
        { diagnosis: "Normal Basınçlı Hidrosefali", probability: "Low" }
      ],
      treatment: {
        immediate: ["Bilişsel değerlendirme", "Güvenlik önlemleri"],
        medications: [
          { name: "Donepezil", dosage: "5mg", frequency: "1x1", duration: "Başlangıç dozu" },
          { name: "Memantin", dosage: "5mg", frequency: "1x1", duration: "Kademeli artırım" }
        ],
        lifestyle: ["Bilişsel aktiviteler", "Düzenli egzersiz", "Sosyal aktivite", "Güvenli ev ortamı"]
      },
      learningPoints: [
        { topic: "Demans Evreleri", content: "Hafif, orta ve ileri evre demans özellikleri", category: "Diagnosis" },
        { topic: "Kolinesteraz İnhibitörleri", content: "Donepezil, rivastigmin, galantamin etki mekanizması", category: "Treatment" }
      ],
      tags: ["Alzheimer", "Demans", "MMSE", "Donepezil"]
    }
  ],

  // Endocrinology Cases
  endocrinology: [
    {
      title: "Diyabetik Ketoasidoz",
      description: "22 yaşında tip 1 diabetli erkek hasta bilinç bulanıklığı, kusma ve dehidratasyon ile acil servise getirildi.",
      departmentId: "endocrinology",
      departmentName: "Endokrinoloji",
      difficulty: "Advanced",
      estimatedTime: 20,
      symptoms: ["Bilinç bulanıklığı", "Kusma", "Dehidratasyon", "Karın ağrısı", "Hızlı solunum"],
      patientInfo: {
        age: 22,
        gender: "Male",
        medicalHistory: [
          { condition: "Tip 1 Diabetes Mellitus", diagnosedYear: 2018 }
        ],
        currentMedications: [
          { name: "İnsülin aspart", dosage: "12 ünite", frequency: "3x1 yemek öncesi" },
          { name: "İnsülin glargin", dosage: "24 ünite", frequency: "1x1 gece" }
        ]
      },
      diagnosticTests: [
        {
          name: "Kan Şekeri",
          result: "420 mg/dL",
          normalRange: "70-100 mg/dL",
          isAbnormal: true
        },
        {
          name: "Arteryal Kan Gazı pH",
          result: "7.15",
          normalRange: "7.35-7.45",
          isAbnormal: true
        },
        {
          name: "Serum Ketonu",
          result: "5.2 mmol/L",
          normalRange: "< 0.6 mmol/L",
          isAbnormal: true
        }
      ],
      vitalSigns: {
        bloodPressure: "90/60 mmHg",
        heartRate: "120 bpm",
        temperature: "37.8°C",
        respiratoryRate: "28/min"
      },
      correctDiagnosis: {
        primary: "Diyabetik Ketoasidoz",
        icdCode: "E10.1"
      },
      treatment: {
        immediate: ["IV sıvı replasmanı", "İnsülin infüzyonu", "Elektrolit takibi"],
        medications: [
          { name: "İnsülin (regular)", dosage: "0.1 ünite/kg/saat", frequency: "İV infüzyon" },
          { name: "Serum fizyolojik", dosage: "1000mL", frequency: "İlk saat" }
        ]
      }
    },

    {
      title: "Hipotiroidizm - Primer",
      description: "45 yaşında kadın hasta son 6 aydır artan yorgunluk, kilo alma, saç dökülmesi, soğuğa karşı aşırı duyarlılık ve kabızlık yakınmaları ile başvurdu.",
      departmentId: "endocrinology",
      departmentName: "Endokrinoloji",
      difficulty: "Beginner",
      estimatedTime: 15,
      symptoms: ["Yorgunluk", "Kilo alma", "Saç dökülmesi", "Soğuk intoleransı", "Kabızlık", "Cilt kuruluğu", "Kas krampları"],
      patientInfo: {
        age: 45,
        gender: "Female",
        medicalHistory: [
          { condition: "Hashimoto Tiroiditi", diagnosedYear: 2020 }
        ],
        currentMedications: [],
        socialHistory: {
          smoking: "Never",
          alcohol: "Never",
          occupation: "Öğretmen"
        }
      },
      diagnosticTests: [
        {
          name: "TSH",
          result: "25.4 mIU/L",
          normalRange: "0.4-4.0 mIU/L",
          unit: "mIU/L",
          isAbnormal: true
        },
        {
          name: "Free T4",
          result: "0.6 ng/dL",
          normalRange: "0.8-1.8 ng/dL",
          unit: "ng/dL",
          isAbnormal: true
        },
        {
          name: "Anti-TPO",
          result: "450 IU/mL",
          normalRange: "< 35 IU/mL",
          unit: "IU/mL",
          isAbnormal: true
        }
      ],
      vitalSigns: {
        bloodPressure: "110/70 mmHg",
        heartRate: "58 bpm",
        temperature: "36.2°C",
        weight: "78kg",
        height: "165cm"
      },
      correctDiagnosis: {
        primary: "Primer Hipotiroidizm - Hashimoto Tiroiditi",
        icdCode: "E03.
    {
      title: "KOAH Akut Alevlenmesi",
      description: "65 yaşında erkek hasta 3 gündür artan nefes darlığı, öksürük ve pürülan balgam çıkarma yakınması ile başvurdu.",
      departmentId: "pulmonology",
      departmentName: "Göğüs Hastalıkları",
      difficulty: "Intermediate",
      estimatedTime: 15,
      symptoms: ["Nefes darlığı", "Pürülan balgam", "Öksürük artışı", "Göğüs sıkışması"],
      patientInfo: {
        age: 65,
        gender: "Male",
        medicalHistory: [
          { condition: "KOAH", diagnosedYear: 2015 }
        ],
        socialHistory: {
          smoking: "Former",
          occupation: "Emekli madenci"
        }
      },
      diagnosticTests: [
        {
          name: "Arteryal Kan Gazı",
          result: "pH: 7.32, pCO2: 55 mmHg, pO2: 65 mmHg",
          isAbnormal: true
        },
        {
          name: "CRP",
          result: "45 mg/L",
          normalRange: "< 5 mg/L",
          isAbnormal: true
        }
      ],
      correctDiagnosis: {
        primary: "KOAH Akut Alevlenmesi",
        icdCode: "J44.1"
      }
    }
  ]
};

module.exports = sampleCases;