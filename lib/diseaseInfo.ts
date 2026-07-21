export type Urgency = "acil" | "yakin_takip" | "rutin";

export interface DiseaseInfo {
  tr: string;
  description: string;
  advice: string;
  urgency: Urgency;
}

// Turkish patient-facing summaries for the 41 diagnosis classes the model
// can output. Kept general and non-prescriptive on purpose — this app
// triages and informs, it does not treat.
// A couple of the model's raw class labels ("Diabetes ", "Hypertension ")
// carry a trailing space from the source dataset — trim before lookup.
export function getDiseaseInfo(disease: string): DiseaseInfo | undefined {
  return DISEASE_INFO[disease.trim()];
}

export const DISEASE_INFO: Record<string, DiseaseInfo> = {
  "Fungal infection": {
    tr: "Mantar enfeksiyonu",
    description: "Ciltte kaşıntı, döküntü ve pullanmaya yol açan yaygın bir mantar enfeksiyonu olabilir.",
    advice: "Bölgeyi kuru ve temiz tutun; eczaneden reçetesiz antifungal kremler geçici rahatlama sağlayabilir, ancak kesin tanı için bir cildiye uzmanına görünmeniz önerilir.",
    urgency: "rutin",
  },
  Allergy: {
    tr: "Alerji",
    description: "Belirtileriniz bir alerjik reaksiyona işaret ediyor olabilir.",
    advice: "Olası tetikleyicilerden (polen, gıda, hayvan tüyü vb.) uzak durun; şikayetler sürerse bir alerji uzmanına başvurun.",
    urgency: "rutin",
  },
  GERD: {
    tr: "Mide reflüsü (GERD)",
    description: "Mide asidinin yemek borusuna kaçmasıyla oluşan reflü hastalığı olabilir.",
    advice: "Ağır ve yağlı yemeklerden, yatmadan hemen önce yemekten kaçının; şikayetler devam ederse bir gastroenteroloji uzmanına görünün.",
    urgency: "rutin",
  },
  "Chronic cholestasis": {
    tr: "Kronik kolestaz (safra akışı bozukluğu)",
    description: "Karaciğerden safranın akışında uzun süreli bir bozukluğa işaret edebilir.",
    advice: "Sarılık, koyu idrar gibi belirtiler karaciğer fonksiyonlarının değerlendirilmesini gerektirir; bir iç hastalıkları veya gastroenteroloji uzmanına başvurun.",
    urgency: "yakin_takip",
  },
  "Drug Reaction": {
    tr: "İlaç reaksiyonu",
    description: "Kullandığınız bir ilaca karşı istenmeyen bir vücut tepkisi olabilir.",
    advice: "Şüphelendiğiniz ilacı doktorunuza danışmadan kesmeyin; şikayetlerinizi ve kullandığınız ilaçları belirterek en kısa sürede bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  "Peptic ulcer diseae": {
    tr: "Peptik ülser (mide/on iki parmak bağırsağı ülseri)",
    description: "Mide veya on iki parmak bağırsağında oluşan bir ülsere işaret edebilir.",
    advice: "Asitli, baharatlı gıdalardan kaçının; kanama belirtisi (siyah dışkı, kan kusma) varsa acilen hekime başvurun.",
    urgency: "yakin_takip",
  },
  AIDS: {
    tr: "HIV/AIDS",
    description: "Belirtileriniz bağışıklık sistemini etkileyen ciddi bir enfeksiyona işaret edebilir.",
    advice: "Bu, mutlaka bir sağlık kuruluşunda test ve değerlendirme gerektiren ciddi bir durumdur; en kısa sürede bir hekime başvurun.",
    urgency: "acil",
  },
  Diabetes: {
    tr: "Diyabet (Şeker hastalığı)",
    description: "Kan şekeri düzeninde bir bozukluğa işaret ediyor olabilir.",
    advice: "Kan şekerinizi ölçtürüp bir iç hastalıkları/endokrinoloji uzmanına başvurmanız önerilir.",
    urgency: "yakin_takip",
  },
  Gastroenteritis: {
    tr: "Gastroenterit (mide-bağırsak iltihabı)",
    description: "Mide ve bağırsakların iltihaplanmasına bağlı bir enfeksiyon olabilir.",
    advice: "Bol sıvı tüketerek sıvı kaybını önleyin; ateş yüksekse veya belirtiler 2-3 günden uzun sürerse hekime başvurun.",
    urgency: "rutin",
  },
  "Bronchial Asthma": {
    tr: "Bronşiyal astım",
    description: "Hava yollarının daralmasıyla seyreden bir solunum rahatsızlığı olabilir.",
    advice: "Nefes darlığınız ciddiyse veya hızla kötüleşiyorsa acil servise başvurun; aksi halde bir göğüs hastalıkları uzmanına görünün.",
    urgency: "yakin_takip",
  },
  Hypertension: {
    tr: "Yüksek tansiyon (Hipertansiyon)",
    description: "Kan basıncınızın normalin üzerinde seyrettiğine işaret ediyor olabilir.",
    advice: "Tansiyonunuzu düzenli ölçtürün, tuz tüketimini azaltın ve bir iç hastalıkları/kardiyoloji uzmanına başvurun.",
    urgency: "yakin_takip",
  },
  Migraine: {
    tr: "Migren",
    description: "Şiddetli, tekrarlayan baş ağrılarıyla seyreden migren olabilir.",
    advice: "Işık ve gürültüden uzak, sakin bir ortamda dinlenin; ataklar sık tekrarlıyorsa bir nöroloji uzmanına başvurun.",
    urgency: "rutin",
  },
  "Cervical spondylosis": {
    tr: "Servikal spondiloz (boyun eklemlerinde yıpranma)",
    description: "Boyun omurlarındaki yıpranmaya bağlı bir rahatsızlık olabilir.",
    advice: "Uzun süre aynı pozisyonda durmaktan kaçının; şikayetler sürerse bir ortopedi veya fizik tedavi uzmanına başvurun.",
    urgency: "rutin",
  },
  "Paralysis (brain hemorrhage)": {
    tr: "Felç (beyin kanaması şüphesi)",
    description: "Vücudun bir tarafında güçsüzlük ve konuşma bozukluğu gibi belirtiler beyin kanaması veya inme işareti olabilir.",
    advice: "Bu aciliyet gerektiren bir durumdur. Vakit kaybetmeden 112'yi arayın veya en yakın acil servise gidin.",
    urgency: "acil",
  },
  Jaundice: {
    tr: "Sarılık",
    description: "Ciltte ve gözlerde sararmayla seyreden, karaciğerle ilgili bir durum olabilir.",
    advice: "Karaciğer fonksiyonlarının değerlendirilmesi için en kısa sürede bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  Malaria: {
    tr: "Sıtma (Malarya)",
    description: "Sivrisinek yoluyla bulaşan, ateş nöbetleriyle seyreden bir enfeksiyon olabilir.",
    advice: "Özellikle sıtmanın görüldüğü bir bölgeye seyahat öykünüz varsa en kısa sürede bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  "Chicken pox": {
    tr: "Suçiçeği",
    description: "Vücutta kaşıntılı su toplamalarıyla seyreden bulaşıcı bir viral enfeksiyon olabilir.",
    advice: "Bulaşıcı olduğu için diğer insanlarla temastan kaçının, tırnaklarınızı kısa tutup kaşımamaya özen gösterin ve bir hekime başvurun.",
    urgency: "rutin",
  },
  Dengue: {
    tr: "Dengue humması",
    description: "Sivrisinek yoluyla bulaşan, yüksek ateş ve kas ağrılarıyla seyreden bir viral enfeksiyon olabilir.",
    advice: "Bol sıvı alın, ağrı kesici olarak aspirin kullanmaktan kaçının ve en kısa sürede bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  Typhoid: {
    tr: "Tifo",
    description: "Kirli su/gıda yoluyla bulaşan, uzun süreli ateşle seyreden bakteriyel bir enfeksiyon olabilir.",
    advice: "En kısa sürede bir hekime başvurup uygun tedaviyi almanız önemlidir.",
    urgency: "yakin_takip",
  },
  "hepatitis A": {
    tr: "Hepatit A",
    description: "Karaciğeri etkileyen, genellikle kirli su/gıda yoluyla bulaşan bir viral enfeksiyon olabilir.",
    advice: "Bol dinlenin, alkolden kaçının ve bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  "Hepatitis B": {
    tr: "Hepatit B",
    description: "Karaciğeri etkileyen, kan/vücut sıvıları yoluyla bulaşan bir viral enfeksiyon olabilir.",
    advice: "En kısa sürede bir hekime başvurup gerekli testleri yaptırmanız önemlidir.",
    urgency: "yakin_takip",
  },
  "Hepatitis C": {
    tr: "Hepatit C",
    description: "Karaciğeri etkileyen, kan yoluyla bulaşan bir viral enfeksiyon olabilir.",
    advice: "En kısa sürede bir hekime başvurup gerekli testleri yaptırmanız önemlidir.",
    urgency: "yakin_takip",
  },
  "Hepatitis D": {
    tr: "Hepatit D",
    description: "Genellikle Hepatit B ile birlikte görülen, karaciğeri etkileyen bir viral enfeksiyon olabilir.",
    advice: "En kısa sürede bir hekime başvurup gerekli testleri yaptırmanız önemlidir.",
    urgency: "yakin_takip",
  },
  "Hepatitis E": {
    tr: "Hepatit E",
    description: "Genellikle kirli su yoluyla bulaşan, karaciğeri etkileyen bir viral enfeksiyon olabilir.",
    advice: "Bol dinlenin ve bir hekime başvurun.",
    urgency: "yakin_takip",
  },
  "Alcoholic hepatitis": {
    tr: "Alkole bağlı karaciğer iltihabı",
    description: "Uzun süreli alkol tüketimine bağlı karaciğer iltihabı olabilir.",
    advice: "Alkol kullanımını derhal bırakın ve bir iç hastalıkları/gastroenteroloji uzmanına başvurun.",
    urgency: "yakin_takip",
  },
  Tuberculosis: {
    tr: "Tüberküloz (Verem)",
    description: "Genellikle akciğerleri etkileyen, uzun süreli öksürük ve kilo kaybıyla seyreden bakteriyel bir enfeksiyon olabilir.",
    advice: "Bulaşıcı olabileceğinden en kısa sürede bir göğüs hastalıkları uzmanına başvurun.",
    urgency: "yakin_takip",
  },
  "Common Cold": {
    tr: "Soğuk algınlığı",
    description: "Üst solunum yollarını etkileyen hafif seyirli bir viral enfeksiyon olabilir.",
    advice: "Bol sıvı tüketip dinlenin; belirtiler 10 günden uzun sürer ya da kötüleşirse hekime başvurun.",
    urgency: "rutin",
  },
  Pneumonia: {
    tr: "Zatürre (Pnömoni)",
    description: "Akciğerlerde iltihaplanmayla seyreden, nefes darlığı ve göğüs ağrısı yapabilen bir enfeksiyon olabilir.",
    advice: "Nefes darlığı belirgin veya ateş yüksekse vakit kaybetmeden bir sağlık kuruluşuna başvurun.",
    urgency: "acil",
  },
  "Dimorphic hemmorhoids(piles)": {
    tr: "Hemoroid (Basur)",
    description: "Makat bölgesindeki damarların şişmesine bağlı bir rahatsızlık olabilir.",
    advice: "Lifli beslenmeye özen gösterin, uzun süre oturmaktan kaçının; şikayetler sürerse bir genel cerrahi uzmanına başvurun.",
    urgency: "rutin",
  },
  "Heart attack": {
    tr: "Kalp krizi",
    description: "Göğüs ağrısı, çarpıntı ve nefes darlığı gibi belirtileriniz kalp kriziyle ilişkili olabilir.",
    advice: "Bu aciliyet gerektiren bir durumdur. Vakit kaybetmeden 112'yi arayın veya en yakın acil servise gidin.",
    urgency: "acil",
  },
  "Varicose veins": {
    tr: "Varis",
    description: "Bacaklardaki toplardamarların genişlemesine bağlı bir durum olabilir.",
    advice: "Uzun süre ayakta durmaktan kaçının, bacaklarınızı zaman zaman yukarı kaldırın; bir kalp-damar cerrahisi uzmanına başvurabilirsiniz.",
    urgency: "rutin",
  },
  Hypothyroidism: {
    tr: "Hipotiroidi (Az çalışan tiroid)",
    description: "Tiroid bezinin yeterince hormon üretememesine bağlı bir durum olabilir.",
    advice: "Bir endokrinoloji uzmanına başvurarak tiroid fonksiyon testlerinizi yaptırmanız önerilir.",
    urgency: "rutin",
  },
  Hyperthyroidism: {
    tr: "Hipertiroidi (Aşırı çalışan tiroid)",
    description: "Tiroid bezinin fazla hormon üretmesine bağlı bir durum olabilir.",
    advice: "Bir endokrinoloji uzmanına başvurarak tiroid fonksiyon testlerinizi yaptırmanız önerilir.",
    urgency: "rutin",
  },
  Hypoglycemia: {
    tr: "Hipoglisemi (Düşük kan şekeri)",
    description: "Kan şekerinizin normalin altına düşmesine bağlı belirtiler yaşıyor olabilirsiniz.",
    advice: "Hemen şekerli bir şey tüketin; sık tekrarlıyorsa bir iç hastalıkları/endokrinoloji uzmanına başvurun.",
    urgency: "yakin_takip",
  },
  Osteoarthristis: {
    tr: "Osteoartrit (Eklem kireçlenmesi)",
    description: "Eklemlerdeki kıkırdak aşınmasına bağlı kronik bir eklem rahatsızlığı olabilir.",
    advice: "Eklemlerinizi aşırı yormaktan kaçının; bir ortopedi veya fizik tedavi uzmanına başvurabilirsiniz.",
    urgency: "rutin",
  },
  Arthritis: {
    tr: "Artrit (Eklem iltihabı)",
    description: "Eklemlerde iltihaplanma, ağrı ve şişliğe yol açan bir rahatsızlık olabilir.",
    advice: "Bir romatoloji veya ortopedi uzmanına başvurmanız önerilir.",
    urgency: "rutin",
  },
  "(vertigo) Paroymsal  Positional Vertigo": {
    tr: "Pozisyonel vertigo (Baş dönmesi)",
    description: "Baş pozisyonu değiştiğinde ortaya çıkan ani baş dönmesi atakları olabilir.",
    advice: "Ani baş hareketlerinden kaçının; şikayetler sürerse bir kulak burun boğaz veya nöroloji uzmanına başvurun.",
    urgency: "rutin",
  },
  Acne: {
    tr: "Akne (Sivilce)",
    description: "Kıl köklerinin tıkanmasına bağlı yaygın bir cilt rahatsızlığı olabilir.",
    advice: "Cildinizi nazikçe temizleyin, sivilceleri sıkmaktan kaçının; şikayetler sürerse bir cildiye uzmanına başvurun.",
    urgency: "rutin",
  },
  "Urinary tract infection": {
    tr: "İdrar yolu enfeksiyonu",
    description: "İdrar yollarını etkileyen bir bakteriyel enfeksiyon olabilir.",
    advice: "Bol su için; belirtiler devam ederse bir üroloji veya iç hastalıkları uzmanına başvurun.",
    urgency: "rutin",
  },
  Psoriasis: {
    tr: "Sedef hastalığı (Psoriazis)",
    description: "Ciltte kalınlaşmış, pullu plaklarla seyreden kronik bir cilt rahatsızlığı olabilir.",
    advice: "Bir cildiye uzmanına başvurarak uygun tedavi planını almanız önerilir.",
    urgency: "rutin",
  },
  Impetigo: {
    tr: "İmpetigo (Bakteriyel cilt enfeksiyonu)",
    description: "Genellikle çocuklarda görülen, bulaşıcı bir bakteriyel cilt enfeksiyonu olabilir.",
    advice: "Bulaşıcı olduğundan etkilenen bölgeye dokunduktan sonra ellerinizi yıkayın ve bir cildiye uzmanına başvurun.",
    urgency: "rutin",
  },
};
