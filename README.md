# Labirent Çözücü

Tarayıcıda çalışan bir yol bulma projesi. JavaScript öğrenirken adım adım yazıyorum.

## Neler yapıyor?

- Tıklayınca sırayla duvar, çamur ve boş kare koyuyor
- Rastgele duvar ya da çamur gölü oluşturuyor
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

## Nasıl çalıştırılır?

Dosyaları indirip index.html dosyasını tarayıcıda aç.

## Sırada ne var?

- Gerçek labirent üretme
- Ekran görüntüsü ve canlı demo