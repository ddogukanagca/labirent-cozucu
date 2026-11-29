# Labirent Çözücü

Tarayıcıda çalışan bir labirent projesi. JavaScript öğrenirken adım adım yazıyorum.

## Şu an neler yapıyor?

- Kareli bir ızgara çiziyor
- Tıklayınca duvar koyuyor ya da siliyor
- Bir düğmeyle rastgele duvarlar üretiyor
- BFS ile en kısa yolu buluyor
- DFS ile bir yol buluyor (en kısa olmayabilir)

## BFS ve DFS farkı

- **BFS** kuyruk kullanır: her yöne eşit yayılır ve en kısa yolu bulur.
- **DFS** yığın kullanır: bir yöne sonuna kadar gider, ilk bulduğu yolla yetinir.

Boş ızgarada BFS 30 adımlık, DFS 776 adımlık yol buluyor.

## Nasıl çalıştırılır?

index.html dosyasını tarayıcıda açman yeterli.

## Sırada ne var?

- Açgözlü arama, A* ve Dijkstra
- Aramayı adım adım canlandırma