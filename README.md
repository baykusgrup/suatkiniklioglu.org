# Suat Kınıklıoğlu — suatkiniklioglu.org arşiv sitesi

Eski **suatkiniklioglu.org** WordPress sitesinin yedek dosyalarından
(`../suatkiniklioglu.org/` — tema, görseller ve Photoshop arşivi) ve
[İnternet Arşivi](https://web.archive.org) kayıtlarından yeniden oluşturulan,
[Vercel](https://vercel.com)'de yayınlanabilen bağımsız statik site.

**Canlı:** <https://suatkiniklioglu-site.vercel.app>

> WordPress veritabanı yedekte bulunmadığı için yazı tam metinleri
> kurtarılamamıştır. Liste sayfalarında başlıklar ve kısa özetler yer alır;
> "Arşivde oku" bağlantıları ilgili yazının web.archive.org kopyasına gider.
> Fotoğraflar orijinal yedekten, özgeçmiş ve iletişim bilgileri arşiv
> kayıtlarından aktarılmıştır.

## Sayfalar

- **Anasayfa** — hero görseli (orijinal Photoshop çalışması), tanıtım ve arşiv bölümleri
- **Özgeçmiş** — eğitim ve kariyer kronolojisi (2014 arşivinden)
- **Etkinlikler** — Sofya/Doha Forumu, ECFR, Ditchley kayıtları
- **Makaleler** — Türkçe analizler + Today's Zaman köşe yazıları
- **Basında** — DW, VOA, ANALİST haber ve yorumları
- **Fotoğraflar** — yedekteki siyah-beyaz kareler (lightbox galeri)
- **Videolar** — TV program kayıtlarının arşiv listesi
- **İletişim** — orijinal sitenin STRATİM iletişim bilgileri (arşiv)

## Yapı

```text
.
├── index.html / ozgecmis.html / etkinlikler.html / makaleler.html
├── basinda.html / fotograflar.html / videolar.html / iletisim.html
├── styles.css              # Tasarım ve duyarlı düzen
├── main.js                 # Mobil menü + lightbox
├── favicon.svg
├── vercel.json             # Güvenlik başlıkları, önbellek, cleanUrls
├── assets/                 # Yedekten aktarılan görseller
└── fonts/                  # Self-host Montserrat + Source Serif 4 (latin/latin-ext)
```

## Yerel önizleme

```bash
npx serve .
# veya
python3 -m http.server 8000
```

## Vercel'de yayınlama

Derleme adımı gerektirmeyen saf statik site:

```bash
npx vercel --prod
```

Özel alan adı (`suatkiniklioglu.org`) Vercel panelindeki **Domains**
bölümünden bağlanabilir.

## Kaynaklar

- Yedek: `../suatkiniklioglu.org/` (sktheme teması görselleri + Photoshop klasörü)
- Metin/erişim: `web.archive.org` — 2012–2014 yakalamaları
- Yazı tipleri: Montserrat, Source Serif 4 (SIL Open Font License)
