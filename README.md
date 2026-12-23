<p align="center"><img src="docs/kapak.png" alt="Instagram Geri Takip Etmeyenler: başlangıç ve sonuç ekranları" width="100%"></p>

<h1 align="center">Instagram Geri Takip Etmeyenler</h1>

<p align="center">
Takip ettiğiniz hesaplardan hangilerinin sizi geri takip etmediğini gösterir.<br>
Kurulum yok, şifre istemez; Instagram'ın açık olduğu sekmede, tarayıcı konsoluna yapıştırılarak çalışır.
</p>

<p align="center"><a href="instagram-unfollowers.js"><b>Kodu aç ve kopyala</b></a> · <a href="https://github.com/alihanblkn/Instagram-Unfollowers/releases/latest">Metin dosyası olarak indir</a> · <a href="#english">English</a></p>

<p align="center">
<img src="docs/baslangic-tr.png" width="270" alt="Başlangıç ekranı: tarama hızı ve Taramayı başlat düğmesi">
<img src="docs/tarama-tr.png" width="270" alt="Tarama sürerken: ilerleme yüzdesi, kalan süre ve aşamalar">
<img src="docs/takipten-cik-tr.png" width="270" alt="Sonuç listesi: geri takip etmeyenler ve takipten çıkarma sırası">
</p>

<sub>Ekran görüntülerindeki hesapların tamamı uydurmadır.</sub>

## Nasıl kullanılır?

<img src="docs/nasil-tr.png" alt="1. Instagram'ı açın, 2. Konsolu açın, 3. Kodu yapıştırıp Enter'a basın" width="100%">

1. Bilgisayarda Chrome veya Edge ile **www.instagram.com** adresini açıp giriş yapın. Kendi profil sayfanızda olmanız önerilir.
2. [`instagram-unfollowers.js`](instagram-unfollowers.js) dosyasını açın, sağ üstteki **Copy raw file** (kopyala) düğmesine basın.
3. Instagram sekmesinde <kbd>F12</kbd> tuşuna basıp **Console** (Konsol) sekmesini seçin.
4. Kodu yapıştırıp <kbd>Enter</kbd> tuşuna basın. Pencere açılınca **Taramayı başlat** deyin.

> [!NOTE]
> Tarayıcı ilk yapıştırmada uyarı gösterip bir ifade yazmanızı isteyebilir (İngilizce arayüzde `allow pasting`). İstenen ifadeyi elle yazıp <kbd>Enter</kbd> tuşuna bastıktan sonra kodu yeniden yapıştırın.

> [!WARNING]
> Konsola yapıştırılan kod, açık olan hesabınız adına işlem yapabilir. Bu yüzden konsola yalnızca kaynağına güvendiğiniz kodu yapıştırın ve bu kodu başka yerlerden değil, buradan alın.

## Özellikler

- Takip ve takipçi listelerini karşılaştırır; sizi takip etmiyor görünen hesapları takipçi aramasında bir kez daha arar.
- Dört tarama hızı (Güvenli, Normal, Hızlı, Özel), duraklatma ve **kaldığı yerden devam**.
- Sonuçlarda arama (Türkçe harf farkı gözetmez), onaylı hesapları gizleme, listeyi kopyalama ve CSV indirme.
- İsterseniz listeden tek tek takipten çıkarma. Bastıktan sonra 5 saniye içinde geri alabilirsiniz.
- Türkçe ve İngilizce arayüz, sürüklenebilir pencere.

## Güvenlik ve gizlilik

- **Verileriniz başka bir yere gönderilmez.** Kod yalnızca Instagram ile, tarayıcınızda zaten açık olan oturum üzerinden konuşur; analiz veya reklam servisi yoktur.
- **Şifrenizi istemez, görmez ve saklamaz.**
- **Tarama hesabınızda değişiklik yapmaz.** Takipten çıkarma yalnızca siz listedeki düğmeye basınca yapılır.
- Pencere açıldığında hiçbir istek gönderilmez; istekler **Taramayı başlat** dediğinizde başlar. "Bilgi ve güvenlik" penceresi, geliştiricinin güncel profil fotoğrafını Instagram'dan ister.
- Tarayıcınızda (`localStorage`) yalnızca dil, hız ve ayar tercihleri, takipten çıkarma sayacı ve yarım kalan taramanın kaydı tutulur. Tarama kaydı tarama bitince silinir; 24 saatten eski kayıt kullanılmaz ve kod yeniden çalıştırıldığında silinir.

## Takipten çıkarma sınırları

Hesabın kısıtlanma riskini azaltmak için aşağıdaki sınırlar uygulanır. Gelişmiş ayarlardan değiştirilebilir.

| Ayar | Varsayılan |
|---|---|
| İki işlem arası | 20–45 saniye |
| Saatlik sınır | 15 hesap |
| Günlük sınır | 100 hesap |
| Instagram engellerse | 12 saat kapalı kalır |

Her işlemden önce hesabın sizi takip etmeye başlayıp başlamadığına yeniden bakılır; başladıysa işlem yapılmaz.

## Bilinmesi gerekenler

> [!WARNING]
> Bu araç Instagram veya Meta ile bağlantılı değildir. Instagram, otomatik araçların kullanımını kısıtlar; kısa sürede çok istek gönderilirse hesaba geçici sınırlama uygulayabilir. Kullanım sorumluluğu size aittir. Yeni hesaplarda **Güvenli** hızı seçin ve az sayıda işlem yapın.

- Instagram web sitesini değiştirirse kodun güncellenmesi gerekebilir.
- Tarama sürerken sekme açık ve önde kalmalıdır; arka plandaki sekmeyi tarayıcı yavaşlatır.
- Instagram takipçi listesini eksik gönderirse yanlış sonuç göstermemek için tarama durur ve ilerleme kaydedilir.
- Instagram aramayı sınırlarsa kalan hesaplar yalnızca takipçi listenize göre belirlenir; sonuç ekranında kaç hesap olduğu yazar.
- Dondurulmuş hesaplar nedeniyle sayılar, profilinizdeki sayıdan birkaç hesap farklı olabilir.

---

<h1 align="center" id="english">Instagram Unfollowers</h1>

<p align="center">
Shows which of the accounts you follow don't follow you back.<br>
No install and no password: paste it into the browser console in the tab where Instagram is open.
</p>

<p align="center"><a href="instagram-unfollowers.js"><b>Open and copy the code</b></a> · <a href="https://github.com/alihanblkn/Instagram-Unfollowers/releases/latest">Download as a text file</a></p>

<p align="center">
<img src="docs/baslangic-en.png" width="270" alt="Start screen with scan speed and the Start scan button">
<img src="docs/tarama-en.png" width="270" alt="During a scan: progress, time left and stages">
<img src="docs/takipten-cik-en.png" width="270" alt="Results: accounts that don't follow back and the unfollow queue">
</p>

<sub>Every account in the screenshots is made up.</sub>

## How to use

<img src="docs/nasil-en.png" alt="1. Open Instagram, 2. Open the console, 3. Paste the code and press Enter" width="100%">

1. On a computer, open **www.instagram.com** in Chrome or Edge and log in. Being on your own profile page is recommended.
2. Open [`instagram-unfollowers.js`](instagram-unfollowers.js) and press **Copy raw file** at the top right.
3. In the Instagram tab press <kbd>F12</kbd> and choose the **Console** tab.
4. Paste the code, press <kbd>Enter</kbd>, then press **Start scan** in the window that opens. The language button (TR) is at the top left.

> [!NOTE]
> The first time you paste, the browser may show a warning and ask you to type a phrase such as `allow pasting`. Type it, press <kbd>Enter</kbd> and paste the code again.

> [!WARNING]
> Code pasted into the console can act on behalf of the account that is logged in. Only paste code whose source you trust, and get this code from here rather than from copies elsewhere.

## Features

- Compares your following and followers lists, then searches your followers once more for each account that seems not to follow you back.
- Four scan speeds (Safe, Normal, Fast, Custom), pause, and **resume where you left off**.
- Search in the results, hide verified accounts, copy the list, download a CSV.
- Optional one-by-one unfollowing from the list, with 5 seconds to undo.
- Turkish and English interface, draggable window.

## Safety and privacy

- **Your data is not sent anywhere else.** The code only talks to Instagram, using the session already open in your browser. There is no analytics or advertising service.
- **It never asks for, sees or stores your password.**
- **A scan changes nothing on your account.** Unfollowing only happens when you press the button in the list.
- Opening the window sends no requests; they begin when you press **Start scan**. The "Info and safety" window asks Instagram for the developer's current profile picture.
- Your browser (`localStorage`) keeps only your language, speed and settings, the unfollow counter and the record of an unfinished scan. The scan record is deleted when the scan finishes; a record older than 24 hours is not used and is deleted the next time you run the code.

## Unfollow limits

These limits reduce the risk of your account being restricted. You can change them in the advanced settings.

| Setting | Default |
|---|---|
| Between two actions | 20–45 seconds |
| Hourly limit | 15 accounts |
| Daily limit | 100 accounts |
| If Instagram blocks it | stays off for 12 hours |

Before each action the tool checks again whether the account has started following you; if so, nothing is done.

## Good to know

> [!WARNING]
> This tool is not affiliated with Instagram or Meta. Instagram restricts the use of automated tools and may temporarily limit an account that sends too many requests in a short time. You use it at your own risk. On new accounts choose the **Safe** speed and keep the number of actions low.

- If Instagram changes its website, the code may need an update.
- Keep the tab open and in front while scanning; browsers slow down background tabs.
- If Instagram sends an incomplete followers list, the scan stops instead of showing wrong results, and progress is saved.
- If Instagram limits the search, the remaining accounts are decided by your followers list alone; the results screen says how many.
- Because of deactivated accounts, the numbers may differ from your profile by a few.

---

| Dosya / File | |
|---|---|
| [`instagram-unfollowers.js`](instagram-unfollowers.js) | Konsola yapıştırılan kod / The code to paste into the console |
| [`docs/`](docs) | Görseller / Images |

**Geliştirici / Developer:** [Alihan Balkan](https://www.instagram.com/alihanblkn/)

**Lisans / License:** [MIT](LICENSE)
