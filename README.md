# Staj ve İş İlanı Panosu

- **Ad Soyad:** Yavuz Çatalbaş
- **Yayın Adresi (GitHub Pages):** https://cmade1.github.io/webtek-ilan-panosu/

Bu proje, ISE-201 Web Teknolojileri dersi kapsamında sunucu tarafı olmadan yalnızca HTML, CSS ve JavaScript kullanılarak geliştirilmiştir.

## Adımlar

- **Adım 0 (Depo ve yayın):** Herkese açık `webtek-ilan-panosu` deposu oluşturuldu, ilk `index.html` dosyası kök dizine eklendi ve GitHub Pages `main` dalının kök dizininden etkinleştirildi.
- **Adım 1 (Anlamsal iskelet):** `index.html` dosyası `lang="tr"`, UTF-8 ve viewport tanımlarıyla; `header`, `nav`, `main`, iki `section` ve `footer` öğeleriyle yapılandırıldı. İlanlar bölümüne `#durum` ve `#ilanlar` eklendi.
- **Adım 2 (Başvuru formu):** `#basvuru` formu, etiketleri bağlı zorunlu alanlarla (`ad`, `eposta`, `05` ile başlayan 11 rakam kuralına sahip `telefon`, URL türünde `baglanti`, `ilgi-alani` seçimi ve onay kutusu) kuruldu. `form.js` dosyası gönderimde sayfa yenilenmesini engelleyip `#basvuru-ileti` mesajını gösterir ve formu temizler.
- **Adım 3 (Tema):** `stil.css` dosyasında `:root` altında kişisel renk tonu (`--ton: 22`) ve bu tondan türetilen `--ana` ile diğer yardımcı renk değişkenleri tanımlandı. Sayfanın başlık, bağlantı, düğme ve vurgu renkleri bu değişkenlere bağlandı.
- **Adım 4 (Duyarlı ilan ızgarası):** İlan listesi ve form alanları mobile-first CSS Grid ile düzenlendi. Küçük ekranlarda tek sütun, 700 px ve üzerinde iki sütun, 1080 px ve üzerinde ilanlar için üç sütun kullanıldı.
- **Adım 5 (İlanları veriden üretmek):** Başlangıçtaki sekiz ilana iki yeni hayali ilan (id 9 ve 10) eklenerek `ilanlar.json` oluşturuldu. `app.js` içinde `fetch` yanıtı kontrol edilip HTTP durum kodlu hata üretildi ve ilanlar `textContent` ile kartlara basıldı.
- **Adım 6 (Süzgeç ve arama):** Listeye `#alan` seçim kutusu ve `#arama` alanı eklendi. Alan filtresi ve Türkçe büyük/küçük harf duyarsız pozisyon veya firma araması birlikte çalışır; sonuç kalmadığında `#durum` boş durumuna geçer.
- **Adım 7 (Başvuracaklarım):** Her karta `.basvur` düğmesi, başlık yanına `#liste-sayisi` sayacı eklendi. `#ilanlar` üzerinde tek olay dinleyicisi (event delegation) ve `Number(...)` dönüşümüyle seçilen ilan id'leri `localStorage` altında `basvuracaklarim` anahtarında sayı dizisi olarak saklandı.
- **Adım 8 (Modüllere bölmek):** Veri çekme ve JSON doğrulama kodu `veri.js` dosyasına (`ilanlariGetir`) taşındı. `app.js` bu işlevi `./veri.js` yolundan içe aktardı ve `index.html` içindeki betik etiketi `type="module"` olarak güncellendi.

## Yapay Zekâ Kullanımı

Bu ödevde kodun adım adım düzenlenmesi, CSS duyarlı yerleşim kurallarının hazırlanması, doğrulama testlerinin yürütülmesi ve bu README özetinin oluşturulması aşamalarında yapay zekâ desteği alındı. Tüm dosyalar ödev isterlerine göre gözden geçirildi ve hem yerelde hem canlı GitHub Pages üzerinde test edildi.
