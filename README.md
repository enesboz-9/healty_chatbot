# Belirti Asistanı — Ön Sağlık Değerlendirme Chatbotu

Next.js (App Router) tabanlı, Türkçe serbest metinle yazılan belirtilerden yola çıkıp
kullanıcıya evet/hayır soruları sorarak bir Random Forest modeliyle olası hastalık
ön değerlendirmesi yapan bir sohbet arayüzü.

## Nasıl çalışıyor?

1. **Model**: `training_data.csv` (Kaggle "Disease Prediction" veri seti, 132 belirti → 41 hastalık)
   üzerinde Python/scikit-learn ile bir `RandomForestClassifier` eğitildi, ağaç yapıları
   `lib/model.json` içine JSON olarak aktarıldı. Böylece Vercel'de Python/sklearn'e
   ihtiyaç kalmadan, tüm tahmin mantığı `lib/rf.ts` içinde saf TypeScript ile
   tarayıcıda/istemci tarafında çalışıyor.
2. **Belirti eşleştirme**: Kullanıcının yazdığı serbest Türkçe metin, `lib/symptoms.ts`
   içindeki 132 belirtilik Türkçe anahtar kelime sözlüğüyle eşleştiriliyor.
3. **Adaptif sorular**: İlk eşleşmeden sonra model, kalan belirsizliği en çok azaltacak
   belirtiyi seçip (`suggestNextSymptom`) kullanıcıya evet/hayır olarak soruyor.
   Güven eşiği (%55) ve en az/en çok soru sayısı (3–7) `components/ChatBot.tsx`
   içinde ayarlanabilir.
4. **Sonuç**: En olası 3 tanı, olasılık çubuklarıyla ve `lib/diseaseInfo.ts` içindeki
   Türkçe açıklama/öneri/aciliyet etiketiyle birlikte gösteriliyor.

## Önemli not

Bu araç bir **tıbbi teşhis aracı değildir**, istatistiksel bir ön tarama/bilgilendirme
aracıdır. Arayüzde bu uyarı kalıcı olarak gösterilir. Ciddi/acil belirtilerde
gerçek bir sağlık kuruluşuna başvurulması gerektiği vurgulanır.

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

## Vercel'e deploy etme

En kolay yol GitHub üzerinden:

1. Bu klasörü bir GitHub reposuna push edin.
2. [vercel.com/new](https://vercel.com/new) üzerinden repoyu import edin.
   Next.js otomatik algılanır, ekstra ayar gerekmez (statik/istemci taraflı
   çalıştığı için ortam değişkeni veya sunucu tarafı bağımlılık yok).
3. "Deploy" deyin — birkaç dakika içinde canlı URL'niz hazır olur.

Ya da Vercel CLI ile:

```bash
npm i -g vercel
vercel
```

## Geliştirme fikirleri

- `lib/model.json` içindeki modeli daha büyük/güncel bir veri setiyle yeniden eğitip
  aynı formatta export ederek doğruluğu artırabilirsiniz (bkz. proje geçmişindeki
  Python export betiği — RandomForestClassifier ağaçlarını `tree_` özelliğinden
  node listesine çeviren basit bir script).
- `lib/diseaseInfo.ts` içine Diseases_Symptoms.csv'deki 400 hastalık için daha
  kapsamlı tedavi bilgisi eklenebilir (şu an yalnızca modelin çıktı verebildiği
  41 sınıf için Türkçe özet var).
- Belirti eşleştirmesi şu an anahtar kelime tabanlı; daha isabetli sonuç için bir
  embedding tabanlı benzerlik araması eklenebilir.
