# Block Breaker — Maymunlu Blok Oyunu

[![Oyunu Aç](https://img.shields.io/badge/🎮-Oyunu%20Oyna-16a34a?style=for-the-badge)](https://harunkaplan24-a11y.github.io/Block.Braker/)
[![ZIP İndir](https://img.shields.io/badge/⬇-ZIP%20İndir-2563eb?style=for-the-badge)](https://github.com/harunkaplan24-a11y/Block.Braker/archive/refs/heads/main.zip)
[![HTML İndir](https://img.shields.io/badge/⬇-HTML%20Dosyasını%20İndir-7c3aed?style=for-the-badge)](https://raw.githubusercontent.com/harunkaplan24-a11y/Block.Braker/main/index.html)

**Android APK:** [GitHub Actions](https://github.com/harunkaplan24-a11y/Block.Braker/actions/workflows/android-apk.yml) sayfasında en son başarılı derlemeyi aç ve Artifacts bölümündeki **Block-Braker-APK** dosyasını indir. ZIP içindeki APK’yı telefonuna kur. Oyun içinde indirme düğmesi yoktur.

Sürükle-bırak mekanizmasına sahip, Web Audio API ses efektli ve Canvas tabanlı kıvılcım (partikül) patlama animasyonlu 10x10 Blok Bulmaca Oyunu.

## 🚀 Özellikler

- **10x10 Oyun Tahtası:** Tamamlanan satır veya sütunlar patlayarak temizlenir.
- **Ses Efektleri:** Web Audio API kullanılarak üretilen dinamik blok koyma ve lazer/gürültü patlama sesleri (Harici MP3/WAV gerektirmez).
- **Kıvılcım & Partikül Efektleri:** HTML5 Canvas üzerinde patlayan blok rengine özel kıvılcım animasyonu.
- **Sürükle & Bırak (Drag & Drop):** Hem masaüstü fare hem de mobil dokunmatik ekran tam desteği.
- **Çeşitli Blok Şekilleri:** Döndürülmüş ve aynalanmış farklı şekiller; Kolay ve Orta modlarda 2. seviyeden itibaren artan çeşitlilik ve zorluk.
- **Seviye Kutlaması:** Yeni seviyede “VAAAY!” yazısı, havai fişek/yıldız patlamaları ve maymunun sevinç animasyonu.
- **Skor ve Combo Sistemi:** Aynı anda birden fazla satır/sütun temizlendiğinde çarpan bonusu ve yükselen tonlu patlama sesleri.
- **Büyütülmüş Maymun Alanı:** Maymunun hareket/animasyon çerçevesi masaüstü ve mobil ekranlarda genişletildi.

## 📁 Proje Yapısı

```
.
├── index.html     # Oyunun tüm HTML, CSS ve JavaScript kodları
└── README.md      # Proje dokümantasyonu
```

## 💻 Çalıştırma

Projede harici hiçbir kütüphane veya bağımlılık bulunmamaktadır. 
`index.html` dosyasını tarayıcınızda (Chrome, Edge, Firefox, Safari vb.) doğrudan açarak oynayabilirsiniz.

## 🌐 GitHub Pages İle Yayınlama

1. Bu depoyu GitHub üzerinde oluşturun.
2. Kodları depoya yükleyin.
3. Reponuzun **Settings > Pages** sekmesine gidin.
4. Source kısmını **Deploy from a branch** yapıp branch'i `main` veya `master` seçin.
5. Birkaç saniye içinde oyununuz canlı web sitenizde yayınlanacaktır!
