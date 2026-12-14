# Değişiklik Kayıtları (Changelog)

## V 1.0 — İlk Kurulum
- **`index.html` oluşturuldu:**
  - **1. Satır (Navbar):** En solda Apple SVG logosu ve yatayda ortalanmış 10 sayfalık (`Store`, `Mac`, `iPad`, `iPhone`, `Watch`, `Vision`, `AirPods`, `TV & Home`, `Entertainment`, `Support`) menü yapısı eklendi.
  - **2. Satır (Hero):** Büyük `iPhone` başlığı, altında `Shop` butonu ve ortalanmış iPhone görseli eklendi.
  - **3. Satır (6 Fotoğraf Grid):** 12 sütun mantığında her biri 4 col (3 sütun x 2 satır) ekranı tam kaplayan 6 ürün kartı eklendi.
  - **4. Satır (4 Fotoğraf Grid):** `col-6` bölünmüş 2 sütun x 2 satır toplam 4 kart, aralarında boşluk/margin ile eklendi.
  - **5. Satır (1000px Apple TV+ Carousel):** 1000px yüksekliğinde, her fotoğrafın solunda `Stream Now` butonu bulunan ve Apple TV+ dizilerini (`Severance`, `Ted Lasso`, `Silo`, `Foundation`, `The Morning Show`) içeren carousel eklendi.
  - **6. Satır (500px Carousel):** 500px yüksekliğinde, kartları arasında 20px margin bulunan yatay carousel eklendi.
  - **Footer:** 5 ayrı sütundan oluşan, her sütunda 10 menü öğesi barındıran ve ortalanmış footer eklendi.
- **`styles.css` oluşturuldu:**
  - Tüm bölümlerin yerleşimi, tipografi, geçiş animasyonları ve masaüstü/tablet/mobil için responsive kurallar yazıldı.
- **`script.js` oluşturuldu:**
  - Mobil hamburger menü kontrolü eklendi.
  - 1000px Apple TV+ carousel'i için 5 saniyede bir otomatik yumuşak kaydırma ve nokta (dot) navigasyonu eklendi.
  - 500px yatay carousel için otomatik kaydırma eklendi.
