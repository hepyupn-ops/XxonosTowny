# XxonosTowny - Statik Site Paketi

Bu paket XxonosTowny için hazırlanmış basit, statik bir site içerir: ana sayfa, kurallar ve canlı harita sayfası. Kayıt/giriş örneği istemci tarafında (localStorage) çalışır. Gerçek kullanıcı doğrulaması isterseniz sunucu tarafı (backend) ekleyebilir veya Discord/OAuth ile entegre edebiliriz.

Özellikler
- Anasayfa: Tanıtım, sunucu IP gösterimi, kayıt/giriş formu (localStorage).
- Kurallar: Net ve kısa maddeler.
- Canlı Harita: Dynmap iframe gömme; Dynmap URL'sini siteye ekleyebilirsiniz.
- Responsive, basit stil.

Hızlı kurulum
1. Dosyaları bir web sunucusuna kopyalayın (ör. GitHub Pages, Netlify, Vercel).
2. Eğer GitHub Pages kullanacaksanız, repo'yu oluşturup `index.html` ana dizine koyun ve Pages'i etkinleştirin.

Dynmap (Canlı Harita) Ayarı
- map.html sayfasında veya siteyi dağıttıktan sonra kullanıcılar/administrator, map sayfasındaki alanı kullanarak Dynmap URL'sini girip kaydedebilir.
- Preferans: Dynmap'inizin tam erişilebilir URL'sini (https://... ) öğrenin ve map.html içindeki iframe src'sini veya site yöneticisi panelini bu URL ile güncelleyin.

Sunucu bilgileri (gösterim)
- Sunucu adı: XxonosTowny
- Sunucu IP: XxonosTowny.aternos.me

Notlar ve ileri adımlar
- Şu an kayıtlar client-side (localStorage). Gerçek kayıt/veritabanı ve doğrulama isterseniz, backend (Node/Express, PHP vb.) ya da Discord OAuth entegrasyonu ekleyebilirim.
- Dynmap URL'niz hazır olduğunda, bana URL verin ben map sayfasını gömülü hâle getirip canlı konumu doğrudan göstereyim.
- GitHub Pages'a push etmemi isterseniz repo owner/name verin; ben dosyaları yükleyip size yayın linkini veririm.

İletişim / Destek
- Hazır olduğunuzda Dynmap URL'sini veya GitHub repo bilgilerini gönderin — ben güncellemeleri yapıp siteyi canlıya alayım.
