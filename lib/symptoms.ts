import { SYMPTOM_KEYS } from "./rf";

export interface SymptomEntry {
  index: number;
  key: string;
  tr: string; // display label shown to the user
  aliases: string[]; // turkish keywords/stems used for free-text matching
}

// Turkish label + matching keywords for each of the 132 model features.
// Keywords are kept as simple lowercase stems so Turkish suffixes
// (kaşıntım / kaşınıyor / kaşındı ...) still match via substring search.
const RAW: Omit<SymptomEntry, "index">[] = [
  { key: "itching", tr: "Kaşıntı", aliases: ["kaşın", "kaşıntı"] },
  { key: "skin_rash", tr: "Ciltte döküntü", aliases: ["döküntü", "kızarıklık deri", "cilt lekesi"] },
  { key: "nodal_skin_eruptions", tr: "Ciltte nodüler kabarıklıklar", aliases: ["nodül", "cilt kabarık", "şişlik cilt"] },
  { key: "continuous_sneezing", tr: "Sürekli hapşırma", aliases: ["hapşır", "hapşırık"] },
  { key: "shivering", tr: "Titreme", aliases: ["titre", "titreme"] },
  { key: "chills", tr: "Üşüme, ürperme", aliases: ["üşü", "ürper", "üşüme"] },
  { key: "joint_pain", tr: "Eklem ağrısı", aliases: ["eklem ağrı", "eklemler ağrı"] },
  { key: "stomach_pain", tr: "Mide ağrısı", aliases: ["mide ağrı", "midem ağrı"] },
  { key: "acidity", tr: "Mide ekşimesi / reflü", aliases: ["ekşime", "mide yanma", "reflü", "ekşi"] },
  { key: "ulcers_on_tongue", tr: "Dilde yara", aliases: ["dil yara", "dilde aft"] },
  { key: "muscle_wasting", tr: "Kas erimesi", aliases: ["kas erime", "kas kayb"] },
  { key: "vomiting", tr: "Kusma", aliases: ["kus", "kusma", "kusuyorum"] },
  { key: "burning_micturition", tr: "İdrar yaparken yanma", aliases: ["idrar yanma", "işerken yan"] },
  { key: "spotting_ urination", tr: "İdrarda damlama/lekelenme", aliases: ["idrar damla", "idrar lekelenme"] },
  { key: "fatigue", tr: "Yorgunluk", aliases: ["yorgun", "bitkin", "halsiz"] },
  { key: "weight_gain", tr: "Kilo alma", aliases: ["kilo al", "kilo art"] },
  { key: "anxiety", tr: "Kaygı, anksiyete", aliases: ["kaygı", "anksiyete", "endişe"] },
  { key: "cold_hands_and_feets", tr: "Eller ve ayaklarda soğukluk", aliases: ["el soğuk", "ayak soğuk"] },
  { key: "mood_swings", tr: "Ani ruh hali değişimleri", aliases: ["ruh hali", "duygu değişim"] },
  { key: "weight_loss", tr: "Kilo kaybı", aliases: ["kilo kayb", "kilo ver", "zayıfla"] },
  { key: "restlessness", tr: "Huzursuzluk", aliases: ["huzursuz", "yerinde duramama"] },
  { key: "lethargy", tr: "Bitkinlik, isteksizlik", aliases: ["bitkin", "isteksiz", "uyuşuk"] },
  { key: "patches_in_throat", tr: "Boğazda beyaz lekeler", aliases: ["boğaz leke", "boğazda beyazlık"] },
  { key: "irregular_sugar_level", tr: "Düzensiz kan şekeri", aliases: ["kan şekeri", "şeker düzensiz"] },
  { key: "cough", tr: "Öksürük", aliases: ["öksür", "öksürük"] },
  { key: "high_fever", tr: "Yüksek ateş", aliases: ["yüksek ateş", "ateşim çok"] },
  { key: "sunken_eyes", tr: "Çökük gözler", aliases: ["çökük göz", "göz çukur"] },
  { key: "breathlessness", tr: "Nefes darlığı", aliases: ["nefes darlığı", "nefes alamıyorum", "soluk darlığı"] },
  { key: "sweating", tr: "Aşırı terleme", aliases: ["terleme", "terliyorum", "terleme"] },
  { key: "dehydration", tr: "Susuz kalma", aliases: ["susuz", "dehidrasyon", "su kayb"] },
  { key: "indigestion", tr: "Hazımsızlık", aliases: ["hazımsız", "sindirim güçlük"] },
  { key: "headache", tr: "Baş ağrısı", aliases: ["baş ağrı", "başım ağrı"] },
  { key: "yellowish_skin", tr: "Ciltte sararma", aliases: ["cilt sarı", "sarı ten"] },
  { key: "dark_urine", tr: "Koyu renkli idrar", aliases: ["idrar koyu", "idrar renk koyu"] },
  { key: "nausea", tr: "Bulantı", aliases: ["bulantı", "midem bulan", "bulanıyor"] },
  { key: "loss_of_appetite", tr: "İştahsızlık", aliases: ["iştah yok", "iştahsız", "iştah kayb"] },
  { key: "pain_behind_the_eyes", tr: "Göz arkasında ağrı", aliases: ["göz arka ağrı", "göz gerisinde ağrı"] },
  { key: "back_pain", tr: "Sırt ağrısı", aliases: ["sırt ağrı", "belim ağrı sırt"] },
  { key: "constipation", tr: "Kabızlık", aliases: ["kabız", "kabızlık"] },
  { key: "abdominal_pain", tr: "Karın ağrısı", aliases: ["karın ağrı", "karnım ağrı"] },
  { key: "diarrhoea", tr: "İshal", aliases: ["ishal", "sık tuvalet", "amel"] },
  { key: "mild_fever", tr: "Hafif ateş", aliases: ["hafif ateş", "ateşim biraz"] },
  { key: "yellow_urine", tr: "Sarı idrar", aliases: ["idrar sarı"] },
  { key: "yellowing_of_eyes", tr: "Gözlerde sararma", aliases: ["göz sarı", "gözde sarılık"] },
  { key: "acute_liver_failure", tr: "Akut karaciğer yetmezliği", aliases: ["karaciğer yetmezlik", "karaciğer yetersizlik"] },
  { key: "fluid_overload", tr: "Vücutta sıvı birikmesi", aliases: ["sıvı birik", "ödem genel"] },
  { key: "swelling_of_stomach", tr: "Karında şişkinlik", aliases: ["karın şiş", "karında şişlik"] },
  { key: "swelled_lymph_nodes", tr: "Şişmiş lenf bezleri", aliases: ["lenf bez şiş", "bezelerim şiş"] },
  { key: "malaise", tr: "Genel kırıklık, keyifsizlik", aliases: ["kırıklık", "keyifsiz", "genel hâlsizlik"] },
  { key: "blurred_and_distorted_vision", tr: "Bulanık/bozuk görme", aliases: ["bulanık gör", "görme bozuk", "net göremiyorum"] },
  { key: "phlegm", tr: "Balgam", aliases: ["balgam"] },
  { key: "throat_irritation", tr: "Boğaz tahrişi", aliases: ["boğaz tahriş", "boğazım yanıyor", "boğaz gıcık"] },
  { key: "redness_of_eyes", tr: "Gözlerde kızarıklık", aliases: ["göz kızar", "gözlerim kızarık"] },
  { key: "sinus_pressure", tr: "Sinüs baskısı", aliases: ["sinüs", "sinüzit baskı"] },
  { key: "runny_nose", tr: "Burun akıntısı", aliases: ["burun akıntı", "burnum akıyor"] },
  { key: "congestion", tr: "Burun tıkanıklığı", aliases: ["burun tıkan", "tıkanıklık"] },
  { key: "chest_pain", tr: "Göğüs ağrısı", aliases: ["göğüs ağrı", "göğsüm ağrı"] },
  { key: "weakness_in_limbs", tr: "Kollarda/bacaklarda güçsüzlük", aliases: ["kol güçsüz", "bacak güçsüz", "uzuvlarda güçsüzlük"] },
  { key: "fast_heart_rate", tr: "Hızlı kalp atışı", aliases: ["kalp hızlı", "çarpıntı hızlı", "kalp atış hızlı"] },
  { key: "pain_during_bowel_movements", tr: "Tuvalette ağrı", aliases: ["tuvalet ağrı", "büyük tuvalet ağrı"] },
  { key: "pain_in_anal_region", tr: "Makat bölgesinde ağrı", aliases: ["makat ağrı", "anüs ağrı"] },
  { key: "bloody_stool", tr: "Dışkıda kan", aliases: ["dışkı kan", "kanlı dışkı", "kakada kan"] },
  { key: "irritation_in_anus", tr: "Makatta tahriş", aliases: ["makat tahriş", "anüs kaşıntı"] },
  { key: "neck_pain", tr: "Boyun ağrısı", aliases: ["boyun ağrı", "boynum ağrı"] },
  { key: "dizziness", tr: "Baş dönmesi", aliases: ["baş dön", "başım dönüyor"] },
  { key: "cramps", tr: "Kramp", aliases: ["kramp", "kramp gir"] },
  { key: "bruising", tr: "Ciltte morarma", aliases: ["morar", "çürük cilt", "bere"] },
  { key: "obesity", tr: "Aşırı kilolu olma", aliases: ["obez", "aşırı kilolu"] },
  { key: "swollen_legs", tr: "Bacaklarda şişlik", aliases: ["bacak şiş", "bacaklarım şiş"] },
  { key: "swollen_blood_vessels", tr: "Damarlarda şişlik/belirginleşme", aliases: ["damar şiş", "damar belirgin"] },
  { key: "puffy_face_and_eyes", tr: "Yüz ve gözlerde şişkinlik", aliases: ["yüz şiş", "göz altı şiş", "şiş yüz"] },
  { key: "enlarged_thyroid", tr: "Guatr (tiroid büyümesi)", aliases: ["guatr", "tiroid büyü", "boyunda şişlik tiroid"] },
  { key: "brittle_nails", tr: "Kırılgan tırnaklar", aliases: ["tırnak kırıl", "tırnak zayıf"] },
  { key: "swollen_extremeties", tr: "El ve ayaklarda şişlik", aliases: ["el ayak şiş", "uzuv şiş"] },
  { key: "excessive_hunger", tr: "Aşırı açlık hissi", aliases: ["aşırı acık", "çok acıkıyorum"] },
  { key: "extra_marital_contacts", tr: "Korunmasız/çoklu cinsel ilişki öyküsü", aliases: ["korunmasız ilişki", "cinsel ilişki riskli"] },
  { key: "drying_and_tingling_lips", tr: "Dudaklarda kuruma ve karıncalanma", aliases: ["dudak kuru", "dudak karıncalan"] },
  { key: "slurred_speech", tr: "Konuşma bozukluğu (peltek)", aliases: ["konuşma bozuk", "peltek konuş", "dilim dolaşıyor"] },
  { key: "knee_pain", tr: "Diz ağrısı", aliases: ["diz ağrı", "dizim ağrı"] },
  { key: "hip_joint_pain", tr: "Kalça eklemi ağrısı", aliases: ["kalça ağrı", "kalça eklem ağrı"] },
  { key: "muscle_weakness", tr: "Kas güçsüzlüğü", aliases: ["kas güçsüz", "kaslarım zayıf"] },
  { key: "stiff_neck", tr: "Boyun tutulması", aliases: ["boyun tutul", "boynum tutuk"] },
  { key: "swelling_joints", tr: "Eklemlerde şişlik", aliases: ["eklem şiş", "eklemlerim şiş"] },
  { key: "movement_stiffness", tr: "Hareket tutukluğu", aliases: ["hareket tutuk", "sabah tutukluk"] },
  { key: "spinning_movements", tr: "Etrafın döndüğü hissi", aliases: ["etraf dönüyor", "dönme hissi"] },
  { key: "loss_of_balance", tr: "Denge kaybı", aliases: ["denge kayb", "dengem bozuk", "denge sorunu"] },
  { key: "unsteadiness", tr: "Sallantı, dengesizlik hissi", aliases: ["sallantı", "dengesiz hissi"] },
  { key: "weakness_of_one_body_side", tr: "Vücudun bir yanında güçsüzlük", aliases: ["tek taraf güçsüz", "yarım vücut güçsüz", "felç hissi"] },
  { key: "loss_of_smell", tr: "Koku alamama", aliases: ["koku alamı", "koku kayb"] },
  { key: "bladder_discomfort", tr: "Mesanede rahatsızlık", aliases: ["mesane rahatsız", "idrar kesesi ağrı"] },
  { key: "foul_smell_of urine", tr: "İdrarda kötü koku", aliases: ["idrar kötü koku", "idrar pis kok"] },
  { key: "continuous_feel_of_urine", tr: "Sürekli idrar hissi", aliases: ["sürekli işeme hissi", "idrar sıkışma"] },
  { key: "passage_of_gases", tr: "Aşırı gaz çıkarma", aliases: ["gaz çıkar", "aşırı gaz"] },
  { key: "internal_itching", tr: "Vücut içinde kaşıntı hissi", aliases: ["içim kaşınıyor", "iç kaşıntı"] },
  { key: "toxic_look_(typhos)", tr: "Halsiz, tükenmiş görünüm", aliases: ["tükenmiş görünüm", "toksik görünüm"] },
  { key: "depression", tr: "Depresif ruh hali", aliases: ["depresyon", "çökkün", "üzüntülü sürekli"] },
  { key: "irritability", tr: "Sinirlilik", aliases: ["sinirli", "asabi", "çabuk sinirlen"] },
  { key: "muscle_pain", tr: "Kas ağrısı", aliases: ["kas ağrı", "kaslarım ağrı"] },
  { key: "altered_sensorium", tr: "Bilinç bulanıklığı", aliases: ["bilinç bulanık", "kafam karışık şuur"] },
  { key: "red_spots_over_body", tr: "Vücutta kırmızı lekeler", aliases: ["vücutta kırmızı leke", "kırmızı benek"] },
  { key: "belly_pain", tr: "Karın ağrısı (alt)", aliases: ["karnımın alt ağrı", "göbek ağrı"] },
  { key: "abnormal_menstruation", tr: "Adet düzensizliği", aliases: ["adet düzensiz", "regl düzensiz"] },
  { key: "dischromic _patches", tr: "Ciltte renk değişimi olan lekeler", aliases: ["cilt renk değişim leke", "cilt lekesi renk"] },
  { key: "watering_from_eyes", tr: "Gözlerde sulanma", aliases: ["göz sulan", "gözlerim akıyor"] },
  { key: "increased_appetite", tr: "İştah artışı", aliases: ["iştah art", "çok yiyorum"] },
  { key: "polyuria", tr: "Sık idrara çıkma", aliases: ["sık idrar", "çok işiyorum"] },
  { key: "family_history", tr: "Ailede benzer hastalık öyküsü", aliases: ["ailede var", "ailemde hastalık", "kalıtsal"] },
  { key: "mucoid_sputum", tr: "Balgamda mukus", aliases: ["balgam mukus", "yapışkan balgam"] },
  { key: "rusty_sputum", tr: "Paslı renkte balgam", aliases: ["balgam pas renk", "kırmızımsı balgam"] },
  { key: "lack_of_concentration", tr: "Konsantrasyon güçlüğü", aliases: ["odaklan", "dikkat topla", "konsantre olamıyorum"] },
  { key: "visual_disturbances", tr: "Görme bozuklukları", aliases: ["görme bozukluk", "görüşüm bozuk"] },
  { key: "receiving_blood_transfusion", tr: "Kan nakli öyküsü", aliases: ["kan nakli", "kan transfüzyon"] },
  { key: "receiving_unsterile_injections", tr: "Steril olmayan enjeksiyon öyküsü", aliases: ["steril olmayan iğne", "kirli iğne"] },
  { key: "coma", tr: "Bilinç kaybı / koma", aliases: ["koma", "bilinç kayb", "bayıl"] },
  { key: "stomach_bleeding", tr: "Mide kanaması", aliases: ["mide kanama", "kan kusma"] },
  { key: "distention_of_abdomen", tr: "Karında şişkinlik/gerginlik", aliases: ["karın şiş gergin", "karın gerginlik"] },
  { key: "history_of_alcohol_consumption", tr: "Alkol kullanım öyküsü", aliases: ["alkol kullan", "alkol tüketim"] },
  { key: "fluid_overload.1", tr: "Vücutta ileri sıvı birikmesi", aliases: ["ileri sıvı birik"] },
  { key: "blood_in_sputum", tr: "Balgamda kan", aliases: ["balgamda kan", "kanlı balgam"] },
  { key: "prominent_veins_on_calf", tr: "Baldırda belirgin damarlar", aliases: ["baldır damar", "varis baldır"] },
  { key: "palpitations", tr: "Çarpıntı", aliases: ["çarpıntı", "kalbim çarpıyor"] },
  { key: "painful_walking", tr: "Yürürken ağrı", aliases: ["yürürken ağrı", "yürüyünce ağrı"] },
  { key: "pus_filled_pimples", tr: "İçi irinli sivilceler", aliases: ["irinli sivilce", "sivilce iltihap"] },
  { key: "blackheads", tr: "Siyah nokta (komedon)", aliases: ["siyah nokta", "komedon"] },
  { key: "scurring", tr: "Ciltte iz/skar bırakma", aliases: ["iz bırak", "skar cilt", "yara izi"] },
  { key: "skin_peeling", tr: "Ciltte soyulma", aliases: ["cilt soyul", "deri soyul"] },
  { key: "silver_like_dusting", tr: "Ciltte gümüşi pullanma", aliases: ["gümüşi pul", "pullanma cilt"] },
  { key: "small_dents_in_nails", tr: "Tırnaklarda küçük çukurlar", aliases: ["tırnak çukur", "tırnakta oyuk"] },
  { key: "inflammatory_nails", tr: "Tırnak çevresinde iltihap", aliases: ["tırnak iltihap", "tırnak çevre kızarık"] },
  { key: "blister", tr: "Su toplaması / kabarcık", aliases: ["kabarcık", "su topla", "içi su dolu"] },
  { key: "red_sore_around_nose", tr: "Burun çevresinde kızarık yara", aliases: ["burun çevresi yara", "burun etrafı kızarık"] },
  { key: "yellow_crust_ooze", tr: "Sarı kabuklu akıntı", aliases: ["sarı kabuk", "kabuklu akıntı"] },
];

export const SYMPTOMS: SymptomEntry[] = RAW.map((r) => {
  const index = SYMPTOM_KEYS.indexOf(r.key);
  if (index === -1) {
    throw new Error(`Symptom key not found in model: ${r.key}`);
  }
  return { ...r, index };
});

/**
 * Very lightweight Turkish free-text symptom matcher: normalizes the text
 * (lowercase + strip most diacritics) and checks each symptom's alias
 * keywords as substrings. Good enough for a first pass — the follow-up
 * questions correct for anything missed here.
 */
export function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s]/g, " ");
}

export function matchSymptomsFromText(text: string): SymptomEntry[] {
  const norm = normalizeTr(text);
  const matched: SymptomEntry[] = [];
  for (const s of SYMPTOMS) {
    for (const alias of s.aliases) {
      if (norm.includes(normalizeTr(alias))) {
        matched.push(s);
        break;
      }
    }
  }
  return matched;
}
