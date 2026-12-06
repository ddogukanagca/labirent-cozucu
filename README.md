# Labirent Çözücü

Tarayıcıda çalışan bir yol bulma projesi. JavaScript öğrenirken adım adım yazıyorum.

**[Canlı demoyu aç](https://ddogukanagca.github.io/labirent-cozucu/)**

![Labirent Çözücü ekran görüntüsü](ekran.png)

## Neler yapıyor?

- Tıklayınca sırayla duvar, çamur ve boş kare koyuyor
- Rastgele duvar ya da çamur gölü oluşturuyor
- Düğmeyle tek yollu gerçek bir labirent üretiyor ve üretimini kare kare canlandırıyor
- Yeşil başlangıç ve kırmızı hedef fareyle sürüklenebiliyor
- Beş algoritma ile yol arıyor
- Aramayı kare kare canlandırıyor, hızı çubukla ayarlanıyor
- Yol uzunluğunu, maliyetini ve bakılan kare sayısını gösteriyor
- Beş algoritmayı tek düğmeyle tabloda karşılaştırıyor
- Seçilen algoritmanın nasıl çalıştığını ekranda anlatıyor

## Algoritmalar

| Algoritma | Sıradaki kareyi nasıl seçer? | En ucuz yolu garanti eder mi? |
|---|---|---|
| BFS | İlk giren ilk çıkar | Yalnız çamur yoksa |
| DFS | Son giren ilk çıkar | Hayır |
| Açgözlü | Hedefe en yakın görünen | Hayır |
| A* | Harcanan maliyet + tahmin | Evet |
| Dijkstra | Şu ana kadar en ucuz | Evet |

## Çamur gölü sonuçları

Normal karenin maliyeti 1, çamurun maliyeti 5.

| Algoritma | Adım | Maliyet | Bakılan kare |
|---|---|---|---|
| BFS | 30 | 74 | 720 |
| DFS | 776 | 1436 | 888 |
| Açgözlü | 30 | 74 | 31 |
| A* | 46 | 46 | 253 |
| Dijkstra | 46 | 46 | 974 |

## Labirent nasıl üretiliyor?

Her yer duvarla başlıyor. Sol üstteki odadan başlayıp rastgele bir komşu odaya geçiyor ve aradaki duvarı yıkıyor. Gidecek yer kalmayınca geri dönüyor. Bu yönteme yığınla derinlik öncelikli arama deniyor.

Sonuçta her iki oda arasında yalnız bir yol oluyor. Bu yüzden beş algoritma da aynı uzunlukta yol buluyor; aralarındaki fark bakılan kare sayısında görülüyor.

## Nasıl çalıştırılır?

[Canlı demodan](https://ddogukanagca.github.io/labirent-cozucu/) aç ya da dosyaları indirip index.html dosyasını tarayıcıda aç.