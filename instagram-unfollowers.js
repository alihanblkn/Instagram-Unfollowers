/*!
 * Instagram Geri Takip Etmeyenler / Instagram Unfollowers v1.0.0
 * Tasarım & Geliştirme / Designed & Developed by Alihan Balkan
 * https://github.com/alihanblkn/Instagram-Unfollowers · MIT
 */
(() => {
  "use strict";

  if (location.hostname !== "www.instagram.com") {
    alert(
      "Önce https://www.instagram.com adresini açıp giriş yapın, sonra bu kodu konsola tekrar yapıştırın.\n\nOpen https://www.instagram.com and log in first, then paste this code into the console again.",
    );
    return;
  }

  const DEV_NAME = "Alihan Balkan";
  const DEV_HANDLE = "alihanblkn";
  const DEV_URL = "https://www.instagram.com/alihanblkn/";
  const DEV_PIC_EMBEDDED = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFhZTAxMDAwMGIwMDIwMDAwNDEwNDAwMDBjNzA0MDAwMDM1MDUwMDAwNzIwNzAwMDAwYjBiMDAwMDNlMGIwMDAwZDcwYjAwMDAxZTBjMDAwMGNmMGYwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAZABkAwEiAAIRAQMRAf/EAHkAAAEFAQEBAAAAAAAAAAAAAAMAAgQFBgEHCBAAAQMCAwUEBwcEAwAAAAAAAQACEQMhBBIxEEFRYYEFEyJxIDKRobHB8CMwM0Ji0eEUcqLxJDTiEQACAgEDBAIDAQEBAAAAAAABEQAhMUFRYXGBkaGx8BDB0fEg4f/aAAwDAQACAAMAAAAB02VyNXYR51hnWkW1Bj4sOx1B81eBkOv4trTzYmY1labmY9FzGnmOhYa5p5tHVz/SNX2N5vo9wULsDE9CdzviNl6RLgS8hlPbZxhfOW59O8xkCwPsflNS5bLYYKGN3qdL55NS3T8YXjqfSVieLdByNdx95ZZzR8V/4prahyfPgFa64ybOEGK8pDc76RXSb8Zs1nttXoZ2nAu52ys4a5NjTJvO+Rc3mTcqiXXXb2aG9McboBnBSNHCZK6q58HnQTAFSl+Ie1+PubA2FWV3PUASQjf3geJFhHAlZxI6XJDBJKx8y3icsUHdrvLJtehunRRrqINLq//aAAgBAQABBQJ9UMFXtQp9c1Fh6Ieg6UyhkeKbaibhy2oR3L8OZp1/UygmVWNQrMnplYsT6zis5VGplPetTWMeWU2sFfD94mh1FM7hTKxNLu3SqeGfUVPsdyb2TTRwbAq2ADhlew0y9yZgqpVbs6oS412LEYqDhsK/EHD9lFibhXoYdGi1WCc1oTsTRVLHUlllWXdtWDwhruz4fCivi+/fQ7TaVXxzGtHaT2Mwnar3P7QxlRpD8xw1R9NMxrwqmJrOAr1Cngw45atLDtA7rODRK73uEMeFmMAunNnTmUIOUKlka2k4NZih42UwQwZVia93slNphWanU6Pd0MNTqHGYZlJlKnmccA0J9V7XVcM5zhgqzT/SVZrrN4QVVcuzsQCzu2uT8M0oYTKSaie+U50rOqsuaWyu6eGKoyVgQihUcF3srOF/SMXdBNaoWIwIenYwmjMqhhe8qMotpiFllZVdSpUoI6K67Md9oRsyLKsuwm+XY1Vm5X1GfY4L8VFSVmO0qU3Z2gIqVR/xuzvxdkbf/9oACAEDAAE/AST5JsTJE8kMdlaWsphoP1wVDGuIIe7/ABv7v2WectjNvrlqu9ygnQncbC9teKOJ/Q72LEVA6AL5fzLorpriE3FuG5VK7n6nopWVZeXVNCqNAPhMptPmfajTjn12MuSApvp0vsKa8QRlBneoCtzTPCZ2NAvJi1vP0z6Z9H//2gAIAQIAAT8BZSbvunaQDCNDi9VmhumnmsXWp1GPZnAIvedyweVrWsD2uIuYM632UhkufYnVJ3qU8Ai6fgWO1VHDtpeq2Oe9Sn1My69EfrmmniEXch7Fm2POh9AqVKeZ2E6QPPYT6LfTauPof//aAAgBAQAGPwKXFQxvUrxEyi52jf2JvwFlFNpaDNw0nNxid3VZnaC+hHUnRfZuJPAiPeJCh1og+a8UOP5huv8ANDkSPmPiomMxjoLn5LwzF46Cdmc6fLjHDZKsSPJGXEzzUK/qmx8kPEXRwET1JRdLgXagRv1Rg2O7+eS9YAbvr4nenxHiiGg3tw38l45LvOPcod5X/K4/lP6HblHu3t5HZAH18FeB1n4L+f8Ayvwh7VmYYcNQfCtCCoDS7yXiy0/7jf2IwRU5tKglw8x+4RyOMxlm2n1vUNHmVoCeautVvW9ZzDObrBfita7zkFQ0j2iPfHwV/wDfyCiFouDR6ztwWTvGiNwu5A5+7Y31YN54qKpAj8w0PQaKWOznc0b142S/dGnVAVWwHbxu+Kc0RFt0m6j5KGzHKmD8Uc4c7o1vzXgAYOJIP8L/ALE9T8hChjSWss526UYLo46ORcaj2SRpfNzTs9QgD1ZvKkmSLbtApt5ZR8ionLO8C4RirUuOWvtU947l9Spc92aP35qxda+68Lw7p14FRed9/wCF4dY0RW9RLjNuXmtbXtp/vRTtnfAvfrbROuXACbWM+9NIkZjHi/0mjw6gWIUd7/j/ACnDMYUk6wpELMYtdcNgXVZJPh5cVo0+Vj8lfOI6/FBzHCRpK9WmeifzIXTYQNURvHFZ8py8UEE7ps1VwD0Wh9quAtNpfJFt2+EKccp96HJZZ6+Sgfckcjt8wfu3DgSqTv1PCb5/dnmAqX9x+a6H0v/aAAgBAQEBPyGuH7oIECEPJ4/sLMjkYGeJAENywYsIsReguFABMzDNMYgRQ5nelwTkMADcDDQAkkoCVoBb5L6DUcfAVVwB2eToHBrz2Qh1VgexUCjzeU/gghhJscC2gmARK0hEmgruCQd5JZogqAZXppOB5td4WZjciPiU5smSKxWKhILFDR14xMWJCnltyCAR0hY1odWIALYsC0JdMLAAaAolHtHg6BixqHyEo6gojWCSoFUSRwRp1CSSCEWWEidIRZapHBo1iUG8LJCL4CkWEbj2gwbMs19nXaH2zDBtiya8w9hGA8ZekINnoH5OHcwnMfLvFPcCWvCBn73mEppsfRTikNBh4WmPO7lUQG4MPtmwEzJwphHoPyYWjY/xNeoceAMXrqwy7i6dgJdEZL6qqMqIHQHeWUAYmAHEXRE/MBwaQAqALqJeBhQICcF/7Ce8VGGjFfBEKBKF6iLkMRhGqznU7FodGeXcDgIQoBV4h23kj4IEDw6zKB31Ogg8wPHuA7MKKYsQKGob/HmDnHAwPKWE/IhcL154WhrD80V7n8gRqOIGYMxVwaNDiEJXhaQbsaxOgsok1HJKjcDCyXRFZkIYApGnwTWDGpHbts8xla+Qj7tJlm4AJs6Z0gSAANFtajTkSp2IKQHPYzrGC4NIh+NPMaZIQIngbIHaFgci6SY1yLuLlRGxsJQGKe8WCgDvWefSCYlk4bgrhAIaaG2yEIBSi9hAgRcAwSIATznS0IKEFk06FC3DCIDsVesPiBnF6lcmIUESyepJiIDdWRjpeO0HeGL2EZ5ODJhtNGDosjYgwIkCxpv30jC3PrMShrUJx78ZZI2CV4gkaKPcAHyhZS1jCAAJLT5iNNnCjZTSBKhU6B29ZHkznBIF2MLfWHwg/dUBMHBYgvNzEFmtgBmHqQSaR06GDB0lnUIkgtH9IXEwnbBcM54hw+uf2QYAhgyRHS0GdZ2jWGmzNTqgiMkUR0gQzTesQGkTHvRCvvMCJKzHRHpWQBpo/wBpzUxqRHLJqpQYxS9MmoJzMCY7mP7Gh8hThOn9gwILTs8kCGuiOmi2UFhYiw04WIWwczYLFnPtCVmqAu0GSFlbPUAcQ3yTuTKQhBXEQRXBmFEELZwidYQeR+KdDjtFptvF/qcEQn3rOqNxAbljrEPEFRHOO17gOoHlj4hJP0jMwCIjFRmsJO8BmZ6/gTMEAlqD1UV1DzJU+tRVH+BgE//aAAwDAQECAQMBAAAQKQQAwmKyleg9HLgua7LVoqlZ3UPL/MO51diS+Llo+qhzwSCiA//aAAgBAwEBPxDuFjkRQIdWT7xQjHBt7k/W0AheBqbEGnGG7lJE2Q6ag0NDf2awIwWEAwwC4oxBTOQC7WJ/T132+95jDfgZYMA17fqazDw/ATgNBoJtAu6Ds7RcQXubhs5LxNxo3dfH4HMDMhUDkg7t85nv8BDCO4Map6bidjhP2/1F9hPYe3/YbfM2SEeWgTMEX/PX/gf9v//aAAgBAgEBPxDkPoR2Y6H8kk+4BBWYUrAQHUfhcux8zqiVG4u1+Zr8/AY/AX4Jw35Kv+wIr7pBU+oV+R/8a4cH/rKafgPx/9oACAEBAQE/EK93gnoWZtiQ77A/aFupV3rEzMFOyDQqI0VW04Q1SmjCAhj1x8hAEOwV0ZGefBxCNdItDToZj45Kic9WIagEPzMWZ+eC7niWLZ3lyv2xCuPqf+0W2MbMj0YEH0AQZq4OOl+hmlamVfpxMOYTlg3ojCOZhymGdUDZKeHfFGZm7GI1I+TPI4EMrbloxZ/6YhQ1l0hBX6lo52ACQkrzjrjlapBPcC1T9NAlBOfBpZgqjiApodf6Aj6bGpwZIz0nhk2fPQvYhdDTPygIjWIVEgY0CDxNGUJrI0Bc6jaPo3+NFR38OmaIcgnQqYVfTe+IjLlo7VsXLhf0LJj2507oLMkL37p87R/vxxKI6v8AIqARAIeeyYQ8CO07jA/qI/TdAQ9EUONQfPN5gHoPRaSgvD5cAeHCAl3PTFr4gGNGolA02CNV2fXkKaOLyRQaEMZQ9KHmjuGHQltK6331obkgUur+SajJtKkA8g2AZSiZ2P0edTuhClwnZ/3JrDFIkDNItFdEywhywP8AUhlxmwILw5dxl+bCypVs2JfX+iGrRPCIHeK7kNN+ULuSoj2kLKIIgbf8QwFq40ahbwANKBkdYF6QNIrQdkUkT2ggU2xluqBkn++TYeEr3yj7C3yaiM6NCEWgHlXG7KdLQGA+3fMt47znBheViyWj4g3HvL6WW8s/EWQP0X+yhbLUYASoVPHiM3Hn3CZeeqfYtpTXUydkDfq+96DmLQ6fPchhaeIwL9z/APCUZZC2qgjt8u6HMnqPduf2NY4OEo38gEXFZwSRQeNLisf8cUXpPfcYOBFK0hGbNt19KY6QnQUcWBD5pBFOJ7T+ggDKK6IyjS/76zPYzb0pkOh/UfjbVd0daWz6wJRm1WlDBg2AOi4uFTnyHYrhAnAOo2C77WWcQCzUxc+VdA6zCRggUoPnj1XiFGBIH+ANEWes4Q7iegoA8NT2Y+RUHxyj2vcwZmDYCdITZEkJ7QeMcTACNGkAACgHBqqzXgjqOJ4SgAZgOiBqKLWg94l4Dr+2iygPeVr5T1IAWfiJQ/MzQRhbIRDRXowKMA0qOkEByMdYTL/bgim8ApcBAxkoE9GYDYZ1YGPjRHpwowMN18wHsfuM2Sujhxp7iGDjjr/kqc9HM1w1SpBeYju3n/g2MvUC1vonzIYnUT6fzgoG/MxliH9Emsw5/wDIRq9QjJc+pxCQMSNT9YUvkYh+ID6pd8Q3RMPT9wtmaBPiCnUfqEK5MJFCDId+Z//Z";
  const APP_ID = "tfk-app";
  const STYLE_ID = "tfk-style";
  const CLEANUP_EVENT = "tfk-cleanup";
  const CHECKPOINT_KEY = "tfk_checkpoint_v1";
  const SPEED_KEY = "tfk_speed_v1";
  const LANG_KEY = "tfk_lang_v1";
  const CHECKPOINT_TTL = 24 * 60 * 60 * 1000;
  // Instagram web istemcisinin beklediği değerler (Kasım 2026). Tarama veya takipten çıkarma yeniden bozulursa
  // instagram.com'da elle bir takipten çıkarma yapıp DevTools > Network'teki isteklerden güncel değerleri kontrol edin.
  const IG_APP_ID = "936619743392459";
  const IG_ASBD_ID = "359341";
  const UNFOLLOW_NAV_CHAIN = "PolarisProfilePostsTabRoot:profilePage:1:via_cold_start";
  const WWW_CLAIM_KEY = "www-claim-v2";
  const RATE_WAIT_FACTORS = [1, 2, 10 / 3, 5];
  const MAX_RATE_WAIT = 60 * 60 * 1000;
  const SPEEDS = {
    safe: { min: 1500, max: 2500, pauseEvery: 40, pauseMs: 20000 },
    normal: { min: 700, max: 1300, pauseEvery: 50, pauseMs: 10000 },
    fast: { min: 300, max: 600, pauseEvery: 100, pauseMs: 10000 },
  };
  // Liste sayfaları (≈25 hesap) arasındaki bekleme de seçilen hıza göre ayarlanır; "Özel" hızda Normal kullanılır.
  const LIST_PACE = {
    safe: { min: 1500, max: 2500, every: 8, pauseMin: 8000, pauseMax: 12000 },
    normal: { min: 1000, max: 2000, every: 8, pauseMin: 6000, pauseMax: 10000 },
    fast: { min: 600, max: 1200, every: 12, pauseMin: 5000, pauseMax: 8000 },
  };
  const SPEED_ORDER = ["safe", "normal", "fast", "custom"];
  const SETTINGS_KEY = "tfk_settings_v1";
  const SETTING_FIELDS = [
    { key: "delayMin", group: "speed", unit: "u_ms", min: 200, max: 10000, step: 50, def: 700 },
    { key: "delayMax", group: "speed", unit: "u_ms", min: 200, max: 20000, step: 50, def: 1300 },
    { key: "pauseEvery", group: "speed", unit: "u_acc", min: 0, max: 1000, step: 1, def: 50, hint: "f_pauseEveryHint" },
    { key: "pauseSec", group: "speed", unit: "u_sec", min: 0, max: 600, step: 1, def: 10 },
    { key: "pageSize", group: "general", unit: "u_acc", min: 10, max: 100, step: 1, def: 50 },
    { key: "failLimit", group: "general", unit: "u_err", min: 2, max: 20, step: 1, def: 5 },
    { key: "retries", group: "general", unit: "u_times", min: 0, max: 10, step: 1, def: 3, hint: "f_retriesHint" },
    { key: "rateWaitMin", group: "general", unit: "u_min", min: 1, max: 60, step: 1, def: 1 },
    { key: "unfGapMin", group: "unfollow", unit: "u_sec", min: 10, max: 600, step: 1, def: 20 },
    { key: "unfGapMax", group: "unfollow", unit: "u_sec", min: 10, max: 900, step: 1, def: 45 },
    { key: "unfPerHour", group: "unfollow", unit: "u_acc", min: 1, max: 30, step: 1, def: 15 },
    { key: "unfPerDay", group: "unfollow", unit: "u_acc", min: 1, max: 200, step: 1, def: 100 },
  ];
  const LANGS = ["tr", "en"];
  const LIST_CHUNK = 60;
  const REQUEST_TIMEOUT = 30000;
  const SAVE_INTERVAL = 5000;
  const MAX_CHECKPOINT_CHARS = 2500000;
  const STALE_LIST_MS = 60 * 60 * 1000;
  // Devam ederken takip listesi bundan eskiyse yeniden okunur; eski liste 306/308 gibi yanlış takip sayılarına yol açıyordu.
  const FOLLOWING_REUSE_MS = 20 * 60 * 1000;
  const HOUR_MS = 60 * 60 * 1000;
  const DAY_MS = 24 * HOUR_MS;
  const UNF_STORE_KEY = "tfk_unfollow_v1";
  const UNFOLLOW_BLOCK_COOLDOWN = 12 * HOUR_MS;
  const UNFOLLOW_UNDO_MS = 5000;
  // Geliştirici fotoğrafının son bilinen güncel adresi (yalnızca bu tarayıcıda, anında göstermek için).
  const DEV_PIC_KEY = "tfk_devpic_v1";
  const DEV_PIC_RETRY_MS = 10 * 60 * 1000;
  const COLLATOR = new Intl.Collator("en");
  const LANG_NAMES = { tr: "Türkçe", en: "English" };

  const I18N = {
    tr: {
      locale: "tr-TR",
      appName: "Instagram Geri Takip Etmeyenler",
      infoBtn: "Bilgi ve güvenlik",
      close: "Kapat",
      langGroup: "Dil",
      devProfile: "{name} Instagram profili",
      footer: "Güvenli · Siz istemedikçe değişiklik yapmaz · Verileriniz dışarı gönderilmez",
      speedTitle: "Tarama hızı",
      speed_safe: "Güvenli",
      speed_normal: "Normal",
      speed_fast: "Hızlı",
      speed_custom: "Özel",
      hint_custom: "Özel · hesap başına ≈ {sec} sn",
      hint_safe: "En düşük risk · hesap başına ≈ 2,5 sn",
      hint_normal: "Önerilen · hesap başına ≈ 1,3 sn",
      hint_fast: "En hızlı · Instagram sınırlama riski daha yüksek",
      featOnly: "Her sonuç doğrulanır",
      featSafe: "Hesabına asla dokunmaz",
      featSafeTip: "Tarama yalnızca takip listelerini okur; kimseyi takipten çıkarmaz, beğenmez, mesaj atmaz. Takipten çıkarma yalnızca siz butona basınca yapılır.",
      featResume: "Kaldığı yerden devam",
      heroPre: "Seni ",
      heroEm: "geri takip etmeyenleri",
      heroPost: " bul",
      heroLead: "Takip ettiğin hesaplar yalnızca bu tarayıcıda kontrol edilir; seni takip etmiyor görünen her hesap ayrıca tek tek doğrulanır. Sen istemedikçe hesabında hiçbir şey değiştirilmez.",
      resumeBox: "Yarım kalmış bir tarama var. ",
      cpLoading: "Takip listesinin {count} kişisi yüklenmişti.",
      cpFollowers: "Takipçi listenizin {count} kişisi yüklenmişti.",
      cpChecking: "{total} hesabın {done} tanesi kontrol edilmişti.",
      resume: "Kaldığı yerden devam et",
      restart: "Baştan başla",
      start: "Taramayı başlat",
      keepTab: "Tarama sürerken bu sekmeyi açık ve önde tutun.",
      pause: "Duraklat",
      continue: "Devam et",
      stop: "Durdur",
      stopHint: "Durdurursanız ilerleme kaydedilir; daha sonra kaldığı yerden devam edebilirsiniz.",
      stepOf: "Adım {n} / {total}",
      loadingLabel: "Takip ettiğiniz hesaplar yükleniyor",
      followersLabel: "Takipçileriniz yükleniyor (karşılaştırma için)",
      checkingLabel: "Takipçi listenizde görünmeyen hesaplar tek tek kontrol ediliyor",
      stage1: "Takip ettiğiniz hesaplar",
      stage2: "Takipçileriniz",
      stage3: "Karşılaştırma ve kontrol",
      compareInfo: "Karşılaştırma: {follows} hesap sizi takip ediyor; takipçi listenizde görünmeyen {total} hesap tek tek kontrol ediliyor.",
      loadedOf: "{loaded} / {total} hesap yüklendi",
      loaded: "{loaded} hesap yüklendi",
      checkedOf: "{done} / {total} hesap kontrol edildi",
      eta: "Tahmini kalan süre: {time}",
      liveFound: "Sizi takip etmeyen:",
      pausedNote: "Duraklatıldı. Devam etmek için “Devam et”e basın.",
      hiddenNote: "Sekme arka planda: Chrome taramayı yavaşlatabilir. Bu sekmeye geri dönün.",
      saveFailedNote: "Tarayıcı depolama alanı dolu olduğu için ilerleme kaydedilemiyor. Durdurursanız kaldığı yerden devam edilemeyebilir.",
      waitShort: "Kısa mola (hız sınırına takılmamak için)",
      waitRate: "Instagram yavaşlamamızı istedi, bekleniyor",
      waitNet: "Ağ hatası, tekrar denenecek",
      waitServer: "Instagram sunucu hatası, tekrar denenecek",
      resultsPartial: "Ara sonuçlar",
      resultsDone: "Tarama tamamlandı",
      notComplete: "Tarama tamamlanmadı. ",
      uncheckedNote: "{count} hesap henüz kontrol edilmedi; aşağıdaki liste şu ana kadar doğrulananlardır.",
      listWarning: "Instagram takip listesini eksik göndermiş olabilir; listenin bir kısmı kontrol edilmemiş olabilir.",
      methodHybrid: "Yöntem: takipçi listeniz karşılaştırıldı; takip etmiyor görünen her hesap ayrıca tek tek doğrulandı.",
      methodListOnly: "Yöntem: takipçi listeniz karşılaştırıldı. Instagram aramayı sınırladığı için {count} hesap ayrıca doğrulanamadı; bunlar yalnızca takipçi listenize göre belirlendi.",
      methodDirect: "Yöntem: takip ettiğiniz her hesap tek tek doğrulandı.",
      countMismatch: "Profilinizde {profile} takip görünüyor ancak {loaded} hesap yüklenebildi. Bu fark normalden büyük; Instagram listenin bir kısmını göndermemiş olabilir. Bir süre sonra yeni tarama başlatmanızı öneririz.",
      errFollowersShort: "Takipçi listeniz eksik geldi ({loaded} / {total}). Yanlış sonuç göstermemek için tarama durduruldu; ilerleme kaydedildi. Bir süre sonra “Kaldığı yerden devam et” deyin.",
      errEmptyFollowers: "Instagram takipçi listenizi boş gönderdi. Yanlış sonuç göstermemek için tarama durduruldu. Bir süre sonra tekrar deneyin.",
      statFollowing: "Takip ettiğiniz",
      statFollowBack: "Geri takip eden",
      statNon: "Takip etmeyen",
      allFollowPartial: "Şu ana kadar kontrol edilenlerin hepsi sizi takip ediyor.",
      allFollow: "Takip ettiğiniz herkes sizi geri takip ediyor.",
      search: "Kullanıcı adı veya isim ara",
      clearSearch: "Aramayı temizle",
      hideVerified: "Onaylı (mavi tikli) hesapları gizle",
      copyList: "Listeyi kopyala",
      csv: "CSV indir",
      unknownSummary: "Kontrol edilemeyen {count} hesap ▾",
      unknownNote: "Bu hesaplar “takip etmiyor” listesine eklenmedi. “Kaldığı yerden devam et” ile tekrar denenebilirler.",
      newScan: "Yeni tarama başlat",
      verified: "Onaylı hesap",
      private: "Gizli hesap",
      openProfile: "Profili yeni sekmede aç",
      openProfileAria: "@{user} profilini aç",
      listAll: "{count} kişi sizi takip etmiyor",
      listSome: "{shown} / {count} kişi gösteriliyor",
      copied: "{count} kullanıcı adı kopyalandı.",
      copyFail: "Kopyalanamadı; CSV indirmeyi deneyin.",
      csvDownloading: "CSV dosyası indiriliyor.",
      scanDone: "Tarama bitti: {count} kişi sizi takip etmiyor.",
      safeTitle: "Güvenle kullanabilirsiniz",
      safeSub: "{app}, takip ettiğiniz hesapların sizi geri takip edip etmediğini kontrol eden ve tamamen kendi tarayıcınızda çalışan bir araçtır.",
      safe1t: "Hiçbir veri çalmaz, bilgi kopyalamaz",
      safe1d: "Bilgileriniz hiçbir sunucuya, kişiye veya üçüncü taraf servise gönderilmez. Araç yalnızca instagram.com ile, tarayıcınızda zaten açık olan oturumunuz üzerinden konuşur.",
      safe2t: "Şifrenizi istemez",
      safe2d: "Giriş bilgilerinizi sormaz, görmez ve saklamaz.",
      safe3t: "Siz istemedikçe hesabınıza dokunmaz",
      safe3d: "Kimseyi takip etmez, beğeni veya mesaj göndermez. Takipten çıkarma yalnızca sonuç listesindeki butona sizin basmanızla, saatlik ve günlük sınırlar içinde yapılır; her işlemden önce ve sonra takip durumu doğrulanır.",
      safe4t: "Video, reklam veya gizli kod çalıştırmaz",
      safe4d: "Arka planda hiçbir video, reklam ya da dışarıdan kod yüklenmez veya oynatılmaz.",
      safe5t: "Veriler sizin tarayıcınızda kalır",
      safe5d: "Tarama ilerlemesi yalnızca bu tarayıcıda en fazla 24 saat saklanır ve tarama bitince otomatik silinir.",
      safe6t: "Şeffaf kod",
      safe6d: "Konsola yapıştırdığınız kodun tamamını okuyup kontrol edebilirsiniz; gizli bir bölüm yoktur.",
      rateInfo: "Instagram kısa sürede çok fazla istek algılarsa geçici sınırlama uygulayabilir. Araç bu durumda otomatik olarak bekler ve kaldığı yerden devam eder.",
      howTitle: "Nasıl çalışır?",
      how1: "Takip listeniz ve takipçi listeniz yüklenir",
      how2: "Takip etmiyor görünen her hesap tek tek doğrulanır",
      how3: "Sizi takip etmeyenler listelenir",
      devTitle: "Geliştirici",
      devRole: "Tasarım & Geliştirme: {name}",
      closeConfirm: "Tarama devam ediyor. Kapatırsanız ilerleme kaydedilir ve daha sonra kaldığı yerden devam edebilirsiniz. Kapatılsın mı?",
      errCancelled: "Tarama durduruldu.",
      errNetwork: "Ağ hatası: internet bağlantınızı kontrol edin.",
      errSession: "Instagram oturumunuz kapanmış görünüyor. Sayfayı yenileyip giriş yaptıktan sonra tekrar deneyin.",
      errRate: "Instagram istekleri geçici olarak sınırladı.",
      errRateFinal: "Instagram istekleri geçici olarak sınırladı. İlerleme kaydedildi: 1-2 saat sonra kodu tekrar çalıştırıp “Kaldığı yerden devam et” deyin.",
      errBlocked: "Instagram bir güvenlik doğrulaması istiyor. Instagram'ı normal şekilde açıp uyarıyı onaylayın, birkaç saat sonra tekrar deneyin.",
      errForbidden: "Instagram isteği reddetti (HTTP 403). Hesabınız geçici olarak kısıtlanmış olabilir; Instagram'ı normal şekilde açıp kontrol edin ve birkaç saat sonra tekrar deneyin.",
      errHtml: "Instagram veri yerine bir web sayfası döndürdü. Instagram web istemcisini yeniden değiştirmiş olabilir; bu durumda kodun güncellenmesi gerekir. Sayfayı yenileyip bir kez daha deneyin.",
      errServer: "Instagram sunucu hatası verdi (HTTP {status}).",
      errHttp: "HTTP {status}",
      errHttpMsg: "HTTP {status}: {message}",
      errRejected: "Instagram isteği reddetti.",
      errFormat: "Instagram'ın yanıt biçimi değişmiş: takip listesi okunamadı.",
      errPaging: "Instagram takip listesinde sayfalama hatası verdi. Biraz sonra tekrar deneyin.",
      errNoField: "Yanıtta takip bilgisi bulunamadı.",
      errConsecutive: "Art arda {count} hesap kontrol edilemedi (son hata: {last}). Instagram bu kontrolü şu an engelliyor olabilir. İlerleme kaydedildi.",
      errNoSession: "Instagram oturumu bulunamadı. Giriş yapıp sayfayı yeniledikten sonra tekrar deneyin.",
      stoppedByYou: "Taramayı siz durdurdunuz.",
      durH: "{h} sa {m} dk",
      durM: "{m} dk {s} sn",
      durS: "{s} sn",
      pct: "%{n}",
      csvHead: "kullanici_adi|ad_soyad|profil|gizli|onayli",
      csvYes: "evet",
      csvNo: "hayir",
      csvSep: ";",
      csvFile: "takip-etmeyenler",
      unfollowAria: "@{user} takipten çık",
      unfUndoAria: "@{user} için takipten çıkarmayı geri al",
      unfQueued: "@{user} sıraya alındı. Vazgeçmek için ↶ düğmesine dokunun.",
      unfCancelled: "@{user} için işlem geri alındı.",
      unfDone: "@{user} takipten çıkarıldı (doğrulandı).",
      unfAlready: "@{user} zaten takip edilmiyor; listeden kaldırıldı.",
      unfFollowsBack: "@{user} artık sizi takip ediyor; takipten çıkarılmadı.",
      unfFailed: "@{user} takipten çıkarılamadı: {reason}",
      unfUnverified: "takip durumu doğrulanamadı, işlem yapılmadı",
      unfUnknownResult: "istek gönderildi ama sonuç doğrulanamadı; profili kontrol edin",
      unfBlocked: "Instagram takipten çıkarmayı geçici olarak engelledi. Güvenliğiniz için takipten çıkarma {time} boyunca kapatıldı; bu sürede Instagram'da da elle takipten çıkarmamanız önerilir.",
      unfNotApplied: "Instagram işlemi onayladı ama @{user} hâlâ takip ediliyor; bu gizli bir kısıtlama işaretidir. Takipten çıkarma {time} boyunca kapatıldı.",
      unfHtml: "Instagram takipten çıkarma isteğine bir web sayfası döndürdü; işlem uygulanmadı. Instagram web istemcisini değiştirmiş olabilir; kodun güncellenmesi gerekebilir.",
      unfCooldown: "Takipten çıkarma {time} sonra yeniden açılacak.",
      unfLimitHour: "Saatlik takipten çıkarma sınırına ulaşıldı ({max}, sıradakiler dahil). {time} sonra tekrar deneyin.",
      unfLimitDay: "Günlük takipten çıkarma sınırına ulaşıldı ({max}, sıradakiler dahil). {time} sonra tekrar deneyin.",
      unfPrivateConfirm: "@{user} gizli bir hesap. Takipten çıkarsanız yeniden takip etmek için onayı gerekir. Devam edilsin mi?",
      unfStatus: "Takipten çıkarma · bu saat {hour}/{maxHour} · bugün {day}/{maxDay}",
      unfStatusQueue: " · sırada {count} · sonraki: {time}",
      unfNow: "şimdi",
      unfBlockedStatus: "Takipten çıkarma {time} boyunca kapalı (Instagram kısıtlaması).",
      settingsBtn: "Gelişmiş ayarlar",
      setTitle: "Gelişmiş ayarlar",
      setSub: "Tarama ve takipten çıkarma motorunun ince ayarları. Bekleme sürelerini kısaltmak işlemleri hızlandırır ama Instagram sınırlaması riskini artırır.",
      setSpeedSec: "Özel hız",
      setSpeedNote: "Bu değerler “Özel” hız seçiliyken kullanılır. Değiştirip kaydettiğinizde “Özel” hız otomatik seçilir.",
      setUnfSec: "Takipten çıkarma",
      setUnfNote: "Varsayılanlar köklü hesaplar için yaygın tahminlere göre seçildi (Instagram resmî sınır yayınlamıyor). Yeni hesaplarda daha düşük tutun.",
      setGeneralSec: "Genel",
      setRunningNote: "Tarama sürerken yapılan değişiklikler bir sonraki istekten itibaren uygulanır.",
      f_delayMin: "En kısa bekleme",
      f_delayMax: "En uzun bekleme",
      f_pauseEvery: "Mola sıklığı",
      f_pauseEveryHint: "0 = mola yok",
      f_pauseSec: "Mola süresi",
      f_pageSize: "Sayfa başına hesap",
      f_failLimit: "Art arda hata sınırı",
      f_retries: "Hata sonrası yeniden deneme",
      f_retriesHint: "Ağ ve sunucu hatalarında",
      f_rateWaitMin: "Sınırlamada ilk bekleme",
      f_unfGapMin: "İşlemler arası en kısa ara",
      f_unfGapMax: "İşlemler arası en uzun ara",
      f_unfPerHour: "Saatlik sınır",
      f_unfPerDay: "Günlük sınır",
      u_ms: "ms",
      u_sec: "sn",
      u_min: "dk",
      u_acc: "hesap",
      u_err: "hata",
      u_times: "kez",
      setSave: "Kaydet",
      setReset: "Varsayılanlara dön",
      setSaved: "Ayarlar kaydedildi.",
      setResetDone: "Varsayılan değerler yüklendi; uygulamak için Kaydet'e basın.",
      setErrRange: "“{label}” {min} ile {max} arasında bir tam sayı olmalı.",
      setErrOrder: "“En uzun bekleme”, “En kısa bekleme”den küçük olamaz.",
      setErrOrderUnf: "“İşlemler arası en uzun ara”, “İşlemler arası en kısa ara”dan küçük olamaz.",
      setErrOrderLimit: "“Saatlik sınır”, “Günlük sınır”dan büyük olamaz.",
    },
    en: {
      locale: "en-US",
      appName: "Instagram Unfollowers",
      infoBtn: "Info and safety",
      close: "Close",
      langGroup: "Language",
      devProfile: "{name} on Instagram",
      footer: "Safe · Changes nothing unless you ask · Your data never leaves your browser",
      speedTitle: "Scan speed",
      speed_safe: "Safe",
      speed_normal: "Normal",
      speed_fast: "Fast",
      speed_custom: "Custom",
      hint_custom: "Custom · ≈ {sec} s per account",
      hint_safe: "Lowest risk · ≈ 2.5 s per account",
      hint_normal: "Recommended · ≈ 1.3 s per account",
      hint_fast: "Fastest · higher risk of Instagram limits",
      featOnly: "Every result verified",
      featSafe: "Never touches your account",
      featSafeTip: "The scan only reads follow lists; it never unfollows, likes or messages anyone. Unfollowing only happens when you press the button.",
      featResume: "Resume anytime",
      heroPre: "Find who ",
      heroEm: "doesn't follow you back",
      heroPost: "",
      heroLead: "The accounts you follow are checked only in this browser; every account that seems not to follow you back is verified one by one. Nothing on your account changes unless you ask.",
      resumeBox: "You have an unfinished scan. ",
      cpLoading: "{count} accounts of your following list had been loaded.",
      cpFollowers: "{count} accounts of your followers list had been loaded.",
      cpChecking: "{done} of {total} accounts had been checked.",
      resume: "Resume scan",
      restart: "Start over",
      start: "Start scan",
      keepTab: "Keep this tab open and in front while scanning.",
      pause: "Pause",
      continue: "Continue",
      stop: "Stop",
      stopHint: "If you stop, progress is saved and you can resume later.",
      stepOf: "Step {n} / {total}",
      loadingLabel: "Loading the accounts you follow",
      followersLabel: "Loading your followers (for comparison)",
      checkingLabel: "Checking accounts missing from your followers list, one by one",
      stage1: "Accounts you follow",
      stage2: "Your followers",
      stage3: "Compare and check",
      compareInfo: "Comparison: {follows} accounts follow you back; {total} accounts missing from your followers list are being checked one by one.",
      loadedOf: "{loaded} / {total} accounts loaded",
      loaded: "{loaded} accounts loaded",
      checkedOf: "{done} / {total} accounts checked",
      eta: "Estimated time left: {time}",
      liveFound: "Not following you back:",
      pausedNote: "Paused. Press “Continue” to resume.",
      hiddenNote: "This tab is in the background: Chrome may slow the scan down. Switch back to this tab.",
      saveFailedNote: "Progress can't be saved because browser storage is full. If you stop, you may not be able to resume.",
      waitShort: "Short break (to avoid rate limits)",
      waitRate: "Instagram asked us to slow down, waiting",
      waitNet: "Network error, retrying",
      waitServer: "Instagram server error, retrying",
      resultsPartial: "Partial results",
      resultsDone: "Scan complete",
      notComplete: "The scan is not complete. ",
      uncheckedNote: "{count} accounts have not been checked yet; the list below shows the accounts verified so far.",
      listWarning: "Instagram may have sent an incomplete following list; part of the list may not have been checked.",
      methodHybrid: "Method: your followers list was compared, and every account that seemed not to follow you back was verified one by one.",
      methodListOnly: "Method: your followers list was compared. Instagram limited the search, so {count} accounts could not be verified separately; they were decided by your followers list alone.",
      methodDirect: "Method: every account you follow was verified one by one.",
      countMismatch: "Your profile shows {profile} following, but only {loaded} accounts could be loaded. This gap is larger than normal; Instagram may not have sent part of the list. We recommend starting a new scan a bit later.",
      errFollowersShort: "Your followers list came back incomplete ({loaded} / {total}). The scan was stopped to avoid wrong results; progress is saved. Choose “Resume scan” a bit later.",
      errEmptyFollowers: "Instagram sent your followers list empty. The scan was stopped to avoid wrong results. Try again a bit later.",
      statFollowing: "Following",
      statFollowBack: "Follow back",
      statNon: "Not following",
      allFollowPartial: "Everyone checked so far follows you back.",
      allFollow: "Everyone you follow follows you back.",
      search: "Search by username or name",
      clearSearch: "Clear search",
      hideVerified: "Hide verified (blue check) accounts",
      copyList: "Copy list",
      csv: "Download CSV",
      unknownSummary: "{count} accounts could not be checked ▾",
      unknownNote: "These accounts were not added to the “not following” list. They can be retried with “Resume scan”.",
      newScan: "Start a new scan",
      verified: "Verified account",
      private: "Private account",
      openProfile: "Open profile in a new tab",
      openProfileAria: "Open @{user}'s profile",
      listAll: "{count} people don't follow you back",
      listSome: "Showing {shown} / {count}",
      copied: "{count} usernames copied.",
      copyFail: "Could not copy; try downloading the CSV.",
      csvDownloading: "Downloading CSV file.",
      scanDone: "Scan complete: {count} people don't follow you back.",
      safeTitle: "Safe to use",
      safeSub: "{app} checks whether the accounts you follow follow you back, and it runs entirely in your own browser.",
      safe1t: "Steals no data, copies no information",
      safe1d: "Your information is never sent to any server, person or third-party service. The tool only talks to instagram.com, using the session that is already open in your browser.",
      safe2t: "Never asks for your password",
      safe2d: "It does not ask for, see or store your login details.",
      safe3t: "Changes nothing unless you ask",
      safe3d: "It never follows, likes or messages anyone. Unfollowing only happens when you press the button in the results list, within hourly and daily limits, and the follow status is verified before and after each action.",
      safe4t: "Runs no videos, ads or hidden code",
      safe4d: "No video, ad or external code is loaded or played in the background.",
      safe5t: "Your data stays in your browser",
      safe5d: "Scan progress is stored only in this browser for up to 24 hours and is deleted automatically when the scan finishes.",
      safe6t: "Transparent code",
      safe6d: "You can read and review the entire code you paste into the console; nothing is hidden.",
      rateInfo: "If Instagram detects too many requests in a short time, it may apply a temporary limit. The tool then waits automatically and continues where it left off.",
      howTitle: "How it works",
      how1: "Your following list and your followers list are loaded",
      how2: "Every account that seems not to follow back is verified",
      how3: "Non-followers are listed",
      devTitle: "Developer",
      devRole: "Designed & Developed by {name}",
      closeConfirm: "A scan is in progress. If you close, progress is saved and you can resume later. Close anyway?",
      errCancelled: "Scan stopped.",
      errNetwork: "Network error: check your internet connection.",
      errSession: "Your Instagram session seems to have ended. Refresh the page, log in and try again.",
      errRate: "Instagram has temporarily limited requests.",
      errRateFinal: "Instagram has temporarily limited requests. Progress is saved: run the code again in 1-2 hours and choose “Resume scan”.",
      errBlocked: "Instagram is asking for a security check. Open Instagram normally, confirm the prompt and try again in a few hours.",
      errForbidden: "Instagram rejected the request (HTTP 403). Your account may be temporarily restricted; open Instagram normally to check and try again in a few hours.",
      errHtml: "Instagram returned a web page instead of data. Instagram may have changed its web client again, in which case the code needs an update. Refresh the page and try once more.",
      errServer: "Instagram returned a server error (HTTP {status}).",
      errHttp: "HTTP {status}",
      errHttpMsg: "HTTP {status}: {message}",
      errRejected: "Instagram rejected the request.",
      errFormat: "Instagram's response format has changed: the following list could not be read.",
      errPaging: "Instagram returned a paging error for your following list. Try again a bit later.",
      errNoField: "The response did not include follow information.",
      errConsecutive: "{count} accounts in a row could not be checked (last error: {last}). Instagram may be blocking this check right now. Progress is saved.",
      errNoSession: "No Instagram session found. Log in, refresh the page and try again.",
      stoppedByYou: "You stopped the scan.",
      durH: "{h} h {m} min",
      durM: "{m} min {s} s",
      durS: "{s} s",
      pct: "{n}%",
      csvHead: "username|full_name|profile|private|verified",
      csvYes: "yes",
      csvNo: "no",
      csvSep: ",",
      csvFile: "unfollowers",
      unfollowAria: "Unfollow @{user}",
      unfUndoAria: "Undo unfollowing @{user}",
      unfQueued: "@{user} is queued. Tap ↶ to cancel.",
      unfCancelled: "Cancelled for @{user}.",
      unfDone: "Unfollowed @{user} (verified).",
      unfAlready: "You no longer follow @{user}; removed from the list.",
      unfFollowsBack: "@{user} follows you back now; not unfollowed.",
      unfFailed: "Could not unfollow @{user}: {reason}",
      unfUnverified: "follow status could not be verified, nothing was done",
      unfUnknownResult: "request sent but the result could not be verified; check the profile",
      unfBlocked: "Instagram has temporarily blocked unfollowing. For your safety unfollowing is disabled for {time}; avoid unfollowing manually on Instagram during this time too.",
      unfNotApplied: "Instagram confirmed the request but you still follow @{user}; this is a sign of a hidden restriction. Unfollowing is disabled for {time}.",
      unfHtml: "Instagram answered the unfollow request with a web page; nothing was changed. Instagram may have changed its web client, so the code may need an update.",
      unfCooldown: "Unfollowing will be available again in {time}.",
      unfLimitHour: "Hourly unfollow limit reached ({max}, including queued). Try again in {time}.",
      unfLimitDay: "Daily unfollow limit reached ({max}, including queued). Try again in {time}.",
      unfPrivateConfirm: "@{user} is a private account. If you unfollow, you will need their approval to follow again. Continue?",
      unfStatus: "Unfollows · this hour {hour}/{maxHour} · today {day}/{maxDay}",
      unfStatusQueue: " · queued {count} · next: {time}",
      unfNow: "now",
      unfBlockedStatus: "Unfollowing is disabled for {time} (Instagram restriction).",
      settingsBtn: "Advanced settings",
      setTitle: "Advanced settings",
      setSub: "Fine-tune the scan and unfollow engine. Shorter waits make things faster but increase the risk of Instagram limits.",
      setSpeedSec: "Custom speed",
      setSpeedNote: "These values are used when “Custom” speed is selected. If you change and save them, “Custom” is selected automatically.",
      setUnfSec: "Unfollowing",
      setUnfNote: "Defaults follow common estimates for established accounts (Instagram publishes no official limits). Keep them lower on new accounts.",
      setGeneralSec: "General",
      setRunningNote: "Changes made during a scan apply from the next request.",
      f_delayMin: "Minimum wait",
      f_delayMax: "Maximum wait",
      f_pauseEvery: "Break every",
      f_pauseEveryHint: "0 = no breaks",
      f_pauseSec: "Break length",
      f_pageSize: "Accounts per page",
      f_failLimit: "Consecutive error limit",
      f_retries: "Retries after errors",
      f_retriesHint: "On network and server errors",
      f_rateWaitMin: "First wait when limited",
      f_unfGapMin: "Shortest gap between actions",
      f_unfGapMax: "Longest gap between actions",
      f_unfPerHour: "Hourly limit",
      f_unfPerDay: "Daily limit",
      u_ms: "ms",
      u_sec: "s",
      u_min: "min",
      u_acc: "accounts",
      u_err: "errors",
      u_times: "times",
      setSave: "Save",
      setReset: "Restore defaults",
      setSaved: "Settings saved.",
      setResetDone: "Defaults loaded; press Save to apply.",
      setErrRange: "“{label}” must be a whole number between {min} and {max}.",
      setErrOrder: "“Maximum wait” cannot be lower than “Minimum wait”.",
      setErrOrderUnf: "“Longest gap between actions” cannot be lower than “Shortest gap between actions”.",
      setErrOrderLimit: "“Hourly limit” cannot be higher than “Daily limit”.",
    },
  };

  window.dispatchEvent(new CustomEvent(CLEANUP_EVENT));

  const state = {
    phase: "idle",
    lang: loadLang(),
    speed: loadSpeed(),
    settings: loadSettings(),
    viewerId: "",
    following: [],
    followingCursor: "",
    followingDone: false,
    followingTotal: 0,
    listWarning: false,
    useFollowers: false,
    followerIds: new Set(),
    followersCursor: "",
    followersDone: false,
    followersTotal: 0,
    followersAbandoned: false,
    checks: {},
    unsearched: new Set(),
    paused: false,
    cancelled: false,
    partial: false,
    stopReason: null,
    error: null,
    waitUntil: 0,
    waitLabel: "",
    slow: 1,
    runStartedAt: 0,
    runRequests: 0,
    runChecks: 0,
    waitedMs: 0,
    stage: null,
    pausedMs: 0,
    pauseStartedAt: 0,
    saveFailed: false,
    lastSaveAt: 0,
    search: "",
    hideVerified: false,
    checkpoint: null,
  };
  state.checkpoint = loadCheckpoint();

  let destroyed = false;
  let running = false;
  let activeController = null;
  let countdownTimer = null;
  let modal = null;
  let modalKind = "";
  let refs = {};
  const unfollowQueue = [];
  const unfollowPending = new Set();
  let unfollowBusy = false;
  let unfollowInFlight = "";
  const removedIds = new Set();
  const sleepers = new Set();
  let jsonOkCount = 0;
  let webSessionId = "";
  let wwwClaim = null;
  let cachedTokens = null;
  let devPic = "";
  let devPicRequest = null;
  let devPicFailedAt = 0;

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.tr;
    const template = dict[key] ?? I18N.tr[key] ?? key;
    return String(template).replace(/\{(\w+)\}/g, (match, name) => {
      if (!vars || !(name in vars)) return match;
      return msg(vars[name]);
    });
  }

  function msg(value) {
    if (value && typeof value === "object" && value.key) return t(value.key, value.vars);
    return value == null ? "" : String(value);
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && LANGS.includes(saved)) return saved;
    } catch {}
    return "tr";
  }

  function saveLang() {
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch {}
  }

  function getCookie(name) {
    const match = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
    return match ? decodeURIComponent(match[1]) : "";
  }

  function randomBetween(min, max) {
    return Math.round(min + Math.random() * Math.max(0, max - min));
  }

  function igError(kind, key, vars, status = 0) {
    const error = new Error(t(key, vars));
    error.kind = kind;
    error.status = status;
    error.desc = { key, vars: vars || {} };
    return error;
  }

  function errorDesc(error) {
    return error?.desc || { key: "errHttpMsg", vars: { status: "?", message: String(error?.message || error || "") } };
  }

  function throwIfCancelled() {
    if (state.cancelled || destroyed) throw igError("cancelled", "errCancelled");
  }

  function sleep(ms) {
    return new Promise((resolve) => {
      let timer = 0;
      const finish = () => {
        clearTimeout(timer);
        sleepers.delete(finish);
        resolve();
      };
      timer = setTimeout(finish, Math.max(0, ms));
      sleepers.add(finish);
    });
  }

  function wakeAll() {
    [...sleepers].forEach((finish) => finish());
  }

  async function wait(ms, labelKey) {
    const visible = ms >= 3000 && labelKey;
    // Sınırlama/ağ beklemeleri tahmini süreye katılmaz (düzenli kısa molalar katılır).
    const excluded = Boolean(labelKey) && labelKey !== "waitShort";
    const startedAt = Date.now();
    if (visible) {
      state.waitUntil = Date.now() + ms;
      state.waitLabel = labelKey;
      startCountdown();
    }
    try {
      await sleep(ms);
    } finally {
      if (excluded) state.waitedMs += Date.now() - startedAt;
      if (visible) {
        state.waitUntil = 0;
        state.waitLabel = "";
        stopCountdown();
        updateRunning();
      }
    }
    throwIfCancelled();
  }

  async function waitIfPaused() {
    while (state.paused && !state.cancelled && !destroyed) await sleep(300);
    throwIfCancelled();
  }

  function formatNumber(value) {
    return Number(value || 0).toLocaleString(t("locale"));
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const hours = Math.floor(totalSec / 3600);
    const min = Math.floor((totalSec % 3600) / 60);
    const sec = totalSec % 60;
    if (hours) return t("durH", { h: hours, m: min });
    if (min) return t("durM", { m: min, s: sec });
    return t("durS", { s: sec });
  }

  function profileUrl(username) {
    return `https://www.instagram.com/${encodeURIComponent(username)}/`;
  }

  function normalizeUser(raw) {
    const embedded =
      typeof raw?.friendship_status?.followed_by === "boolean"
        ? raw.friendship_status.followed_by
        : typeof raw?.follows_viewer === "boolean"
          ? raw.follows_viewer
          : null;
    const pic = String(raw?.profile_pic_url || "");
    return {
      id: String(raw?.pk_id || raw?.pk || raw?.id || ""),
      username: String(raw?.username || ""),
      full_name: String(raw?.full_name || ""),
      is_private: Boolean(raw?.is_private),
      is_verified: Boolean(raw?.is_verified),
      pic: pic.startsWith("https://") ? pic : "",
      embedded,
    };
  }

  function loadSpeed() {
    try {
      const saved = localStorage.getItem(SPEED_KEY);
      if (saved && SPEED_ORDER.includes(saved)) return saved;
    } catch {}
    return "normal";
  }

  function defaultSettings() {
    return Object.fromEntries(SETTING_FIELDS.map((field) => [field.key, field.def]));
  }

  function settingError(values) {
    for (const field of SETTING_FIELDS) {
      const value = values[field.key];
      if (!Number.isInteger(value) || value < field.min || value > field.max) {
        return { key: "setErrRange", vars: { label: { key: `f_${field.key}` }, min: field.min, max: field.max }, field: field.key };
      }
    }
    if (values.delayMax < values.delayMin) return { key: "setErrOrder", field: "delayMax" };
    if (values.unfGapMax < values.unfGapMin) return { key: "setErrOrderUnf", field: "unfGapMax" };
    if (values.unfPerHour > values.unfPerDay) return { key: "setErrOrderLimit", field: "unfPerHour" };
    return null;
  }

  function loadSettings() {
    const settings = defaultSettings();
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (saved && typeof saved === "object") {
        for (const field of SETTING_FIELDS) {
          const value = saved[field.key];
          if (Number.isInteger(value) && value >= field.min && value <= field.max) settings[field.key] = value;
        }
      }
    } catch {}
    if (settings.delayMax < settings.delayMin) settings.delayMax = settings.delayMin;
    if (settings.unfGapMax < settings.unfGapMin) settings.unfGapMax = settings.unfGapMin;
    if (settings.unfPerHour > settings.unfPerDay) settings.unfPerHour = settings.unfPerDay;
    return settings;
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch {}
  }

  function speedProfile() {
    if (state.speed !== "custom") return SPEEDS[state.speed] || SPEEDS.normal;
    const s = state.settings;
    return { min: s.delayMin, max: s.delayMax, pauseEvery: s.pauseEvery, pauseMs: s.pauseSec * 1000 };
  }

  function speedHint(key) {
    if (key !== "custom") return t(`hint_${key}`);
    const s = state.settings;
    const perAccount = (s.delayMin + s.delayMax) / 2 + (s.pauseEvery > 0 ? (s.pauseSec * 1000) / s.pauseEvery : 0) + 100;
    const sec = (perAccount / 1000).toLocaleString(t("locale"), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return t("hint_custom", { sec });
  }

  function saveSpeed() {
    try {
      localStorage.setItem(SPEED_KEY, state.speed);
    } catch {}
  }

  function decodeUser(row) {
    if (!Array.isArray(row)) return null;
    const [id, username, fullName, isPrivate, isVerified, pic, embedded] = row;
    if (typeof id !== "string" || !id || typeof username !== "string" || !username) return null;
    return {
      id,
      username,
      full_name: typeof fullName === "string" ? fullName : "",
      is_private: isPrivate === 1,
      is_verified: isVerified === 1,
      pic: typeof pic === "string" && pic.startsWith("https://") ? pic : "",
      embedded: embedded === 1 ? true : embedded === 0 ? false : null,
    };
  }

  function encodeUser(user, withPic) {
    return [
      user.id,
      user.username,
      user.full_name,
      user.is_private ? 1 : 0,
      user.is_verified ? 1 : 0,
      withPic ? user.pic : "",
      user.embedded === true ? 1 : user.embedded === false ? 0 : null,
    ];
  }

  function loadCheckpoint() {
    try {
      const data = JSON.parse(localStorage.getItem(CHECKPOINT_KEY) || "null");
      const valid =
        data &&
        (data.v === 2 || data.v === 3) &&
        Array.isArray(data.following) &&
        data.checks &&
        typeof data.checks === "object" &&
        Date.now() - Number(data.savedAt || 0) <= CHECKPOINT_TTL &&
        String(data.viewerId) === getCookie("ds_user_id");
      if (!valid) {
        localStorage.removeItem(CHECKPOINT_KEY);
        return null;
      }
      const following = data.following.map(decodeUser).filter(Boolean);
      if (!following.length) {
        localStorage.removeItem(CHECKPOINT_KEY);
        return null;
      }
      const checks = {};
      for (const user of following) {
        const status = data.checks[user.id];
        if (isChecked(status) || (status && typeof status === "object" && typeof status.key === "string")) checks[user.id] = status;
      }
      return {
        savedAt: Number(data.savedAt) || 0,
        viewerId: String(data.viewerId),
        following,
        followingCursor: typeof data.followingCursor === "string" ? data.followingCursor : "",
        followingDone: data.followingDone === true,
        followingTotal: Number.isFinite(Number(data.followingTotal)) ? Number(data.followingTotal) : 0,
        listWarning: data.listWarning === true,
        useFollowers: data.useFollowers === true,
        followerIds: Array.isArray(data.followerIds) ? data.followerIds.filter((id) => typeof id === "string" && id) : [],
        followersCursor: typeof data.followersCursor === "string" ? data.followersCursor : "",
        followersDone: data.followersDone === true,
        followersTotal: Number.isFinite(Number(data.followersTotal)) ? Number(data.followersTotal) : 0,
        followersAbandoned: data.followersAbandoned === true,
        checks,
        unsearched: Array.isArray(data.unsearched) ? data.unsearched.filter((id) => typeof id === "string" && id) : [],
      };
    } catch {
      return null;
    }
  }

  function saveCheckpoint() {
    if (!state.viewerId) return;
    // Devam eden taramada takip listesi yeniden okunurken ilk sayfa gelene kadar liste boştur; önceki kayıt silinmez.
    if (!state.following.length) {
      if (!running) clearCheckpoint();
      return;
    }
    const savedAt = Date.now();
    state.lastSaveAt = savedAt;
    state.checkpoint = {
      savedAt,
      viewerId: state.viewerId,
      following: state.following,
      followingCursor: state.followingCursor,
      followingDone: state.followingDone,
      followingTotal: state.followingTotal,
      listWarning: state.listWarning,
      useFollowers: state.useFollowers,
      followerIds: [...state.followerIds],
      followersCursor: state.followersCursor,
      followersDone: state.followersDone,
      followersTotal: state.followersTotal,
      followersAbandoned: state.followersAbandoned,
      checks: state.checks,
      unsearched: [...state.unsearched],
    };
    const followers = state.checkpoint.followerIds;
    const serialize = (withPic) =>
      JSON.stringify({
        v: 3,
        savedAt,
        viewerId: state.viewerId,
        following: state.following.map((user) => encodeUser(user, withPic)),
        followingCursor: state.followingCursor,
        followingDone: state.followingDone,
        followingTotal: state.followingTotal,
        listWarning: state.listWarning,
        useFollowers: state.useFollowers,
        followerIds: followers,
        followersCursor: state.followersCursor,
        followersDone: state.followersDone,
        followersTotal: state.followersTotal,
        followersAbandoned: state.followersAbandoned,
        checks: state.checks,
        unsearched: state.checkpoint.unsearched,
      });
    let text = serialize(true);
    if (text.length > MAX_CHECKPOINT_CHARS) text = serialize(false);
    try {
      localStorage.setItem(CHECKPOINT_KEY, text);
      state.saveFailed = false;
    } catch {
      try {
        localStorage.setItem(CHECKPOINT_KEY, serialize(false));
        state.saveFailed = false;
      } catch {
        state.saveFailed = true;
      }
    }
  }

  function saveProgress() {
    if (Date.now() - state.lastSaveAt >= SAVE_INTERVAL) saveCheckpoint();
  }

  function clearCheckpoint() {
    state.checkpoint = null;
    try {
      localStorage.removeItem(CHECKPOINT_KEY);
    } catch {}
  }

  function isChecked(status) {
    return status === 0 || status === 1;
  }

  function isFailed(status) {
    return typeof status === "string" || (status !== null && typeof status === "object");
  }

  function checkpointSummary(cp) {
    const done = cp.following.filter((u) => isChecked(cp.checks[u.id])).length;
    if (!cp.followingDone) return t("cpLoading", { count: formatNumber(cp.following.length) });
    if (cp.useFollowers && !cp.followersDone) return t("cpFollowers", { count: formatNumber(cp.followerIds.length) });
    return t("cpChecking", { total: formatNumber(cp.following.length), done: formatNumber(done) });
  }

  // Designed & Developed by Alihan Balkan
  function getWebSessionId() {
    if (!webSessionId) {
      webSessionId = [0, 0, 0].map(() => Math.random().toString(36).slice(2, 8).padEnd(6, "0")).join(":");
    }
    return webSessionId;
  }

  function getWwwClaim() {
    if (wwwClaim == null) {
      try {
        wwwClaim = sessionStorage.getItem(WWW_CLAIM_KEY) || "0";
      } catch {
        wwwClaim = "0";
      }
    }
    return wwwClaim;
  }

  function rememberWwwClaim(response) {
    const claim = response?.headers?.get("x-ig-set-www-claim");
    if (claim) wwwClaim = claim;
  }

  function igHeaders(extra) {
    const headers = {
      accept: "*/*",
      "x-ig-app-id": IG_APP_ID,
      "x-asbd-id": IG_ASBD_ID,
      "x-ig-www-claim": getWwwClaim(),
      "x-web-session-id": getWebSessionId(),
      "x-requested-with": "XMLHttpRequest",
      ...(extra || {}),
    };
    const csrf = getCookie("csrftoken");
    if (csrf) headers["x-csrftoken"] = csrf;
    return headers;
  }

  function tokensFromText(text) {
    const pick = (re) => (String(text || "").match(re) || [])[1] || "";
    return {
      fbDtsg: pick(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/) || pick(/"dtsg":\{"token":"([^"]+)"/),
      revision: pick(/"client_revision":(\d+)/) || pick(/"__spin_r":(\d+)/),
    };
  }

  async function getWebTokens() {
    if (cachedTokens) return cachedTokens;
    const tokens = { fbDtsg: "", revision: "" };
    const merge = (found) => {
      if (!tokens.fbDtsg && found.fbDtsg) tokens.fbDtsg = String(found.fbDtsg);
      if (!tokens.revision && found.revision) tokens.revision = String(found.revision);
    };
    const req = window.require;
    if (typeof req === "function") {
      try {
        merge({ fbDtsg: req("DTSGInitialData")?.token });
      } catch {}
      try {
        merge({ revision: req("SiteData")?.client_revision });
      } catch {}
    }
    if (!tokens.fbDtsg || !tokens.revision) {
      for (const script of document.querySelectorAll("script:not([src])")) {
        const text = script.textContent || "";
        if (/DTSGInitialData|"dtsg"|client_revision|__spin_r/.test(text)) merge(tokensFromText(text));
        if (tokens.fbDtsg && tokens.revision) break;
      }
    }
    if (!tokens.fbDtsg) {
      try {
        const response = await fetch("/", { credentials: "include", headers: { accept: "text/html" } });
        merge(tokensFromText(await response.text()));
      } catch {}
    }
    if (tokens.fbDtsg) cachedTokens = tokens;
    return tokens;
  }

  function jazoest(value) {
    let sum = 0;
    for (let i = 0; i < value.length; i += 1) sum += value.charCodeAt(i);
    return `2${sum}`;
  }

  function retryAfterMs(response) {
    const raw = response?.headers?.get("retry-after");
    if (!raw) return 0;
    const sec = Number(raw);
    if (Number.isFinite(sec) && sec > 0) return Math.min(MAX_RATE_WAIT, sec * 1000);
    const at = Date.parse(raw);
    return Number.isFinite(at) ? Math.min(MAX_RATE_WAIT, Math.max(0, at - Date.now())) : 0;
  }

  async function igFetch(url, init, track) {
    const controller = new AbortController();
    if (track) activeController = controller;
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    try {
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
        ...(init || {}),
        headers: igHeaders(init?.headers),
        signal: controller.signal,
      });
      const text = await response.text();
      rememberWwwClaim(response);
      let json = null;
      try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object") json = parsed;
      } catch {}
      return {
        response,
        status: response.status,
        json,
        finalUrl: String(response.url || ""),
        message: json ? String(json.message || json.error_type || "") : "",
      };
    } finally {
      clearTimeout(timer);
      if (track && activeController === controller) activeController = null;
    }
  }

  function classifyResponse(res) {
    const { status, json, message, finalUrl } = res;
    if (status === 401 || json?.require_login || /login_required/i.test(message) || /\/accounts\/login/i.test(finalUrl)) {
      return igError("session", "errSession", null, status);
    }
    if (status === 429 || /rate.?limit|too many requests|please wait a few minutes/i.test(message)) {
      const error = igError("rate", "errRate", null, status);
      error.retryAfterMs = retryAfterMs(res.response);
      return error;
    }
    if (
      json?.spam ||
      json?.challenge ||
      json?.checkpoint_url ||
      json?.feedback_required ||
      /feedback_required|checkpoint_required|challenge_required/i.test(message) ||
      /\/(challenge|checkpoint)\//i.test(finalUrl)
    ) {
      return igError("blocked", "errBlocked", null, status);
    }
    if (status === 403) return igError("blocked", "errForbidden", null, status);
    if (status >= 500) return igError("server", "errServer", { status }, status);
    if (!json) {
      return status >= 200 && status < 300 ? igError("html", "errHtml", null, status) : igError("http", "errHttp", { status }, status);
    }
    const okStatus = status >= 200 && status < 300;
    if (!okStatus || (json.status && json.status !== "ok")) {
      if (message) return igError("http", "errHttpMsg", { status, message }, status);
      return okStatus ? igError("http", "errRejected", null, status) : igError("http", "errHttp", { status }, status);
    }
    return null;
  }

  async function igGet(url, options) {
    const softHtml = options?.softHtml !== false;
    let attempt = 0;
    for (;;) {
      throwIfCancelled();
      let res;
      try {
        res = await igFetch(url, { method: "GET" }, true);
      } catch {
        throwIfCancelled();
        if (attempt >= state.settings.retries) throw igError("network", "errNetwork");
        attempt += 1;
        await wait(Math.min(30000, 3000 * 2 ** (attempt - 1)), "waitNet");
        continue;
      }
      throwIfCancelled();
      state.runRequests += 1;
      const error = classifyResponse(res);
      if (!error) {
        jsonOkCount += 1;
        return res.json;
      }
      if (error.kind === "server") {
        if (attempt >= state.settings.retries) throw igError("http", "errServer", { status: res.status }, res.status);
        attempt += 1;
        await wait(Math.min(60000, 5000 * 2 ** (attempt - 1)), "waitServer");
        continue;
      }
      // Daha önce JSON alınabildiyse sayfa yanıtı geçici kısıtlama sayılır; ilk istekte ise büyük olasılıkla istemci değişikliğidir.
      if (error.kind === "html" && softHtml && jsonOkCount > 0) throw igError("rate", "errRate", null, res.status);
      throw error;
    }
  }

  async function igRequest(url, options) {
    let hits = 0;
    for (;;) {
      try {
        return await igGet(url, options);
      } catch (error) {
        if (error.kind !== "rate") throw error;
        const waits = RATE_WAIT_FACTORS.map((factor) => Math.round(factor * state.settings.rateWaitMin * 60000));
        if (hits >= waits.length) throw igError("rate", "errRateFinal");
        if (hits >= (options?.maxRateHits ?? waits.length)) throw error;
        state.slow = Math.min(4, state.slow * 1.5);
        saveCheckpoint();
        await wait(Math.min(MAX_RATE_WAIT, Math.max(waits[hits], error.retryAfterMs || 0)), "waitRate");
        hits += 1;
      }
    }
  }

  // Profil sayıları kendi profil sayfanızdaki "1.304 takipçi / 307 takip" yazısından okunur (users/info web'de artık 429 döndürüyor).
  function parseCountText(raw) {
    const m = String(raw || "")
      .replace(/[  ]/g, " ")
      .trim()
      .match(/^(\d{1,3}(?:[.,\s]\d{3})+|\d+)(?:[.,](\d+))?\s*([^\s\d]*)/);
    // Kısaltılmış sayılar (12,5 B · 15.4K · 1,2 Mn) kesin olmadığı için kullanılmaz.
    if (!m || m[2] || (m[3] && m[3].length <= 3)) return null;
    return Number(m[1].replace(/[.,\s]/g, ""));
  }

  function readProfileCounts() {
    try {
      if (!/^\/[A-Za-z0-9._]+\/?$/.test(location.pathname)) return null;
      const header = document.querySelector("main header");
      if (!header || !document.querySelector('main a[href^="/accounts/edit"]')) return null;
      let items = [...header.querySelectorAll("a, [role=button]")].filter((el) => /^\s*\d/.test(el.textContent || ""));
      items = items.filter((el) => !items.some((other) => other !== el && other.contains(el)));
      if (items.length < 2) return null;
      const pick = (el) => {
        const titled = el.querySelector("[title]");
        const exact = titled ? parseCountText(titled.getAttribute("title")) : null;
        return exact ?? parseCountText(el.textContent);
      };
      return { followers: pick(items[items.length - 2]), following: pick(items[items.length - 1]) };
    } catch {
      return null;
    }
  }

  // Kendi kullanıcı adınız (Instagram'ın sayfaya yüklediği oturum bilgisinden; olmazsa menüdeki "Profil" bağlantısından).
  function viewerUsername() {
    const req = window.require;
    if (typeof req === "function") {
      try {
        const name = req("PolarisViewer")?.data?.username;
        if (name) return String(name);
      } catch {}
      try {
        const name = req("PolarisConfig")?.getViewerData_DO_NOT_USE?.()?.username;
        if (name) return String(name);
      } catch {}
    }
    for (const a of document.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href") || "";
      if (/^\/[A-Za-z0-9._]+\/$/.test(href) && /^(profil|profile)$/i.test((a.textContent || "").trim())) return href.slice(1, -1);
    }
    return "";
  }

  // Kod profil sayfası dışında çalıştırıldığında sayılar, profil sayfanızın açıklamasından okunur
  // ("1,302 Takipçi, 307 Takip, …"); bunun için profil sayfanız arka planda bir kez istenir.
  async function countsFromProfileHtml() {
    const username = viewerUsername();
    if (!username) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    try {
      const res = await fetch(`/${encodeURIComponent(username)}/`, { credentials: "include", headers: { accept: "text/html" }, signal: controller.signal });
      if (!res.ok) return null;
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      const content = doc.querySelector('meta[property="og:description"]')?.content || doc.querySelector('meta[name="description"]')?.content || "";
      const m = content.trim().match(/^(\S+)\s+[^\d\s,][^,]*,\s*(\S+)\s+[^\d\s,][^,]*,/);
      return m ? { followers: parseCountText(m[1]), following: parseCountText(m[2]) } : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchProfileCounts() {
    const fromPage = readProfileCounts() || {};
    if (fromPage.following != null && fromPage.followers != null) return { following: fromPage.following, followers: fromPage.followers };
    const fromHtml = (await countsFromProfileHtml()) || {};
    const following = fromPage.following ?? fromHtml.following;
    const followers = fromPage.followers ?? fromHtml.followers;
    if (following != null || followers != null) return { following: following || 0, followers: followers || 0 };
    try {
      const json = await igGet(`/api/v1/users/${encodeURIComponent(state.viewerId)}/info/`);
      const count = (value) => {
        const n = Number(value);
        return Number.isFinite(n) && n > 0 ? n : 0;
      };
      return { following: count(json?.user?.following_count), followers: count(json?.user?.follower_count) };
    } catch (error) {
      if (error.kind === "cancelled") throw error;
      return { following: 0, followers: 0 };
    }
  }

  // Profildeki takipçi sayısı biliniyorsa, okunan takipçi listesi ondan belirgin şekilde eksik mi?
  // (Instagram dondurulmuş hesapları sayaca katıp listede göstermediği için 1-2 hesaplık fark normaldir.)
  function followersShort() {
    const total = state.followersTotal;
    return total > 0 && state.followerIds.size < total - Math.max(3, Math.ceil(total * 0.01));
  }

  function listUrl(kind, cursor) {
    return (
      `/api/v1/friendships/${encodeURIComponent(state.viewerId)}/${kind}/?count=${state.settings.pageSize}&search_surface=follow_list_page` +
      (cursor ? `&max_id=${encodeURIComponent(cursor)}` : "")
    );
  }

  async function loadFollowing() {
    const seen = new Set(state.following.map((u) => u.id));
    // Aynı hesap listede farklı kimlikle ikinci kez gelirse sayılmaz (kullanıcı adları benzersizdir).
    const seenNames = new Set(state.following.map((u) => u.username.toLowerCase()));
    let cursor = state.followingCursor;
    let usingSavedCursor = Boolean(cursor);
    const seenCursors = new Set(cursor ? [cursor] : []);
    let page = 0;
    let emptyRetried = false;

    for (;;) {
      await waitIfPaused();
      let json;
      try {
        json = await igRequest(listUrl("following", cursor));
      } catch (error) {
        if (usingSavedCursor && error.kind === "http" && error.status === 400) {
          usingSavedCursor = false;
          cursor = "";
          seenCursors.clear();
          seen.clear();
          seenNames.clear();
          state.following = [];
          state.followingCursor = "";
          continue;
        }
        throw error;
      }
      usingSavedCursor = false;

      if (!Array.isArray(json.users)) throw igError("format", "errFormat");
      if (json.should_limit_list_of_followings === true || json.should_limit_list_of_followers === true) state.listWarning = true;
      // Liste ortasında boş bir "son sayfa" gelirse (geçici kısıtlama belirtisi) bir dakika beklenip aynı sayfa tekrar istenir.
      if (!json.users.length && cursor && (json.has_more === false || json.next_max_id == null || String(json.next_max_id) === "") && !emptyRetried) {
        emptyRetried = true;
        await wait(60000, "waitRate");
        continue;
      }
      emptyRetried = false;
      if (state.stage) state.stage.pages += 1;
      for (const raw of json.users) {
        const user = normalizeUser(raw);
        if (!user.id || !user.username || seen.has(user.id)) continue;
        const name = user.username.toLowerCase();
        if (seenNames.has(name)) {
          console.info(`[${t("appName")}] @${user.username} listede ikinci kez geldi; bir kez sayıldı.`);
          continue;
        }
        seen.add(user.id);
        seenNames.add(name);
        state.following.push(user);
      }

      const next = json.next_max_id == null ? "" : String(json.next_max_id);
      const finished = json.has_more === false || !next;
      if (!finished && (json.users.length === 0 || seenCursors.has(next))) throw igError("format", "errPaging");
      if (finished) {
        if (json.has_more === true) state.listWarning = true;
        state.followingCursor = "";
        state.followingDone = true;
        saveCheckpoint();
        updateRunning();
        return;
      }
      state.followingCursor = next;
      saveProgress();
      updateRunning();

      seenCursors.add(next);
      cursor = next;
      page += 1;
      await listPause(page);
    }
  }

  // Takipçi listesi geri takip kontrolünün ana kaynağıdır, bu yüzden asla yarım bırakılmaz: Instagram geçici olarak
  // web sayfası veya boş sayfa döndürürse beklenip aynı sayfa yeniden istenir; okunamazsa tarama durur (ilerleme kaydedilir).
  async function loadFollowers() {
    let cursor = state.followersCursor;
    let usingSavedCursor = Boolean(cursor);
    const seenCursors = new Set(cursor ? [cursor] : []);
    let page = 0;
    let emptyRetried = false;

    for (;;) {
      await waitIfPaused();
      let json;
      try {
        json = await igRequest(listUrl("followers", cursor));
      } catch (error) {
        if (usingSavedCursor && error.kind === "http" && error.status === 400) {
          usingSavedCursor = false;
          cursor = "";
          seenCursors.clear();
          state.followersCursor = "";
          continue;
        }
        throw error;
      }
      usingSavedCursor = false;

      if (!Array.isArray(json.users)) throw igError("format", "errFormat");
      const next = json.next_max_id == null ? "" : String(json.next_max_id);
      const finished = json.has_more === false || !next;
      // Liste ortasında boş bir "son sayfa" gelirse (geçici kısıtlama belirtisi) bir dakika beklenip aynı sayfa tekrar istenir.
      if (!json.users.length && cursor && finished && !emptyRetried) {
        emptyRetried = true;
        await wait(60000, "waitRate");
        continue;
      }
      emptyRetried = false;
      if (state.stage) state.stage.pages += 1;
      for (const raw of json.users) {
        const user = normalizeUser(raw);
        if (user.id) state.followerIds.add(user.id);
      }

      if (!finished && (json.users.length === 0 || seenCursors.has(next))) throw igError("format", "errPaging");
      if (finished) {
        state.followersCursor = "";
        state.followersDone = true;
        saveCheckpoint();
        updateRunning();
        return;
      }
      state.followersCursor = next;
      saveProgress();
      updateRunning();

      seenCursors.add(next);
      cursor = next;
      page += 1;
      await listPause(page);
    }
  }

  async function listPause(page) {
    const pace = LIST_PACE[state.speed] || LIST_PACE.normal;
    await wait(randomBetween(pace.min, pace.max) * state.slow);
    if (page % pace.every === 0) await wait(randomBetween(pace.pauseMin, pace.pauseMax), "waitShort");
  }

  // Aşama ölçer: liste aşamalarında tahmini süre, o aşamada gerçekten yüklenen hesaplardan hesaplanır.
  function beginStage() {
    state.stage = {
      startedAt: Date.now(),
      waitedAt: state.waitedMs,
      pausedAt: state.pausedMs,
      loadedAt: state.phase === "followers" ? state.followerIds.size : state.following.length,
      pages: 0,
    };
  }

  function listEtaMs(loaded, total) {
    const s = state.stage;
    if (!s || !total || s.pages < 2 || state.paused || (state.waitUntil && state.waitLabel !== "waitShort")) return null;
    const items = loaded - s.loadedAt;
    const remaining = total - loaded;
    if (items <= 0 || remaining <= 0) return null;
    const active = Math.max(1, Date.now() - s.startedAt - (state.waitedMs - s.waitedAt) - (state.pausedMs - s.pausedAt));
    return (active / items) * remaining;
  }

  // Takip listesi profildeki sayıdan belirgin şekilde eksik mi? (1-2 hesaplık fark Instagram kaynaklı ve normaldir.)
  function followingShort() {
    const total = state.followingTotal;
    return total > 0 && state.following.length < total - Math.max(3, Math.ceil(total * 0.015));
  }

  // Instagram, /api/v1/friendships/show/ adresini web'de Kasım 2026'da kapattı (ana sayfaya yönlendiriyor; tarama bu yüzden duruyordu).
  // Her hesap artık Instagram'ın takipçi penceresindeki arama kutusunun gönderdiği istekle kontrol edilir (canlı hesapta doğrulandı).
  function searchUrl(kind, username, cursor) {
    return (
      `/api/v1/friendships/${encodeURIComponent(state.viewerId || getCookie("ds_user_id"))}/${kind}/?count=12&query=${encodeURIComponent(username)}&search_surface=follow_list_page` +
      (cursor ? `&max_id=${encodeURIComponent(cursor)}` : "")
    );
  }

  // Hesap, takipçi (veya takip) listenizde aranır; kimliği ya da kullanıcı adı birebir eşleşirse listede demektir.
  async function inList(kind, user, getJson) {
    const target = String(user.username || "").toLowerCase();
    let cursor = "";
    for (let page = 0; page < 2; page += 1) {
      const json = await getJson(searchUrl(kind, user.username, cursor));
      if (!Array.isArray(json?.users)) throw igError("format", "errNoField");
      const found = json.users.some((raw) => {
        const u = normalizeUser(raw);
        return (u.id && u.id === user.id) || (target && u.username.toLowerCase() === target);
      });
      if (found) return true;
      const next = json.next_max_id == null ? "" : String(json.next_max_id);
      if (json.has_more !== true || !next || next === cursor) return false;
      cursor = next;
      await sleep(randomBetween(700, 1300));
    }
    return false;
  }

  // Designed & Developed by Alihan Balkan
  async function checkAll() {
    let consecutiveFails = 0;
    let requestsSincePause = 0;
    let searchOff = false;

    // Takipçi listesinde görünen (veya yanıtında geri takip bilgisi gelen) hesaplar ek istek olmadan "takip ediyor" sayılır.
    for (const user of state.following) {
      if (removedIds.has(user.id) || isChecked(state.checks[user.id])) continue;
      if (user.embedded === true || state.followerIds.has(user.id)) state.checks[user.id] = 1;
    }
    saveProgress();
    updateRunning();

    // Takipçi listenizin tamamında görünmeyen her hesap bir kez de takipçi aramasında aranır. Arama yalnızca kurtarabilir:
    // bulunursa "takip ediyor" sayılır; bulunamazsa takipçi listesine göre "takip etmiyor" sayılır. Arama bazı takipçileri
    // bulamadığı için tek başına hiçbir hesabı "takip etmiyor" yapmaz.
    for (const user of state.following) {
      if (removedIds.has(user.id) || isChecked(state.checks[user.id])) continue;
      await waitIfPaused();
      if (searchOff) {
        state.checks[user.id] = 0;
        state.unsearched.add(user.id);
        continue;
      }

      try {
        state.checks[user.id] = (await inList("followers", user, (url) => igRequest(url, { maxRateHits: 0 }))) ? 1 : 0;
        state.unsearched.delete(user.id);
        consecutiveFails = 0;
      } catch (error) {
        if (error.kind === "cancelled" || error.kind === "session") throw error;
        console.warn(`[${t("appName")}] @${user.username}:`, error.message);
        state.checks[user.id] = 0;
        state.unsearched.add(user.id);
        consecutiveFails += 1;
        // Instagram aramayı sınırlarsa beklenmez: kalan hesaplar yalnızca takipçi listesine göre belirlenir.
        if (["blocked", "rate", "html", "network"].includes(error.kind) || consecutiveFails >= state.settings.failLimit) searchOff = true;
      }

      state.runChecks += 1;
      saveProgress();
      updateRunning();

      const speed = speedProfile();
      requestsSincePause += 1;
      await wait(randomBetween(speed.min, speed.max) * state.slow);
      if (speed.pauseEvery > 0 && requestsSincePause >= speed.pauseEvery) {
        requestsSincePause = 0;
        await wait(speed.pauseMs, "waitShort");
      }
    }
    saveCheckpoint();
  }

  async function start(resume) {
    if (running || destroyed) return;
    const viewerId = getCookie("ds_user_id");
    if (!viewerId) {
      state.error = { key: "errNoSession" };
      state.phase = "idle";
      render();
      return;
    }

    running = true;
    Object.assign(state, {
      paused: false,
      cancelled: false,
      partial: false,
      stopReason: null,
      error: null,
      slow: 1,
      search: "",
      runStartedAt: Date.now(),
      runRequests: 0,
      runChecks: 0,
      waitedMs: 0,
      stage: null,
      pausedMs: 0,
      pauseStartedAt: 0,
      saveFailed: false,
      lastSaveAt: 0,
    });

    const cp = resume && state.checkpoint && String(state.checkpoint.viewerId) === viewerId ? state.checkpoint : null;
    state.viewerId = viewerId;
    state.following = cp ? cp.following : [];
    state.followingCursor = cp ? cp.followingCursor || "" : "";
    state.followingDone = cp ? Boolean(cp.followingDone) : false;
    state.followingTotal = cp ? Number(cp.followingTotal) || 0 : 0;
    state.listWarning = cp ? Boolean(cp.listWarning) : false;
    state.useFollowers = cp ? Boolean(cp.useFollowers) : false;
    state.followerIds = new Set(cp ? cp.followerIds : []);
    state.followersCursor = cp ? cp.followersCursor || "" : "";
    state.followersDone = cp ? Boolean(cp.followersDone) : false;
    state.followersTotal = cp ? Number(cp.followersTotal) || 0 : 0;
    state.followersAbandoned = cp ? Boolean(cp.followersAbandoned) : false;
    state.checks = cp ? Object.fromEntries(Object.entries(cp.checks).filter(([, status]) => isChecked(status))) : {};
    state.unsearched = new Set(cp ? cp.unsearched : []);
    // Geri takip kontrolü her zaman takipçi listesinin tamamıyla yapılır. Takipçi listesi olmadan verilmiş eski
    // "takip etmiyor" sonuçları güvenilir sayılmaz ve yeniden kontrol edilir.
    if (cp && (!cp.useFollowers || cp.followersAbandoned)) {
      for (const [id, status] of Object.entries(state.checks)) if (status === 0) delete state.checks[id];
    }
    state.useFollowers = true;
    if (state.followersAbandoned) {
      state.followersAbandoned = false;
      state.followersDone = false;
      state.followersCursor = "";
    }
    // Takip listesi birkaç dakikadan eskiyse (tamamlanmış olsa bile) yeniden okunur; kontrol sonuçları hesap kimliğiyle korunur.
    if (cp && Date.now() - cp.savedAt > FOLLOWING_REUSE_MS) {
      state.following = [];
      state.followingCursor = "";
      state.followingDone = false;
      state.listWarning = false;
      const counts = readProfileCounts();
      if (counts?.following != null) state.followingTotal = counts.following;
    }
    if (cp && Date.now() - cp.savedAt > STALE_LIST_MS) {
      if (state.useFollowers && !state.followersDone) {
        state.followerIds = new Set();
        state.followersCursor = "";
      }
    }
    if (!cp) {
      clearCheckpoint();
      removedIds.clear();
    }
    clearUnfollowQueue();

    try {
      state.phase = phaseFor();
      render();
      if (!state.followingDone) {
        if (!state.followingTotal) {
          const counts = await fetchProfileCounts();
          state.followingTotal = counts.following;
          state.followersTotal = counts.followers;
          updateRunning();
        }
        beginStage();
        await loadFollowing();
        // Takip listesi profildeki sayıdan belirgin şekilde eksik geldiyse bir kez daha baştan okunur (birleştirilir).
        if (followingShort()) {
          state.followingDone = false;
          state.followingCursor = "";
          await loadFollowing();
        }
      }
      if (!state.followersDone) {
        state.phase = "followers";
        render();
        beginStage();
        await loadFollowers();
        // Takipçi listesi profildeki sayıdan belirgin şekilde eksik geldiyse bir kez daha baştan okunur (birleştirilir).
        if (followersShort()) {
          state.followersDone = false;
          state.followersCursor = "";
          await loadFollowers();
        }
        if (followersShort()) {
          state.followersDone = false;
          throw igError("failed", "errFollowersShort", { loaded: formatNumber(state.followerIds.size), total: formatNumber(state.followersTotal) });
        }
      }
      // Takipçi listesi boş geldiyse herkes "takip etmiyor" görünürdü; profilde gerçekten 0 takipçi yazmıyorsa sonuç gösterilmez.
      if (state.following.length && !state.followerIds.size && readProfileCounts()?.followers !== 0) {
        state.followersDone = false;
        state.followersCursor = "";
        throw igError("failed", "errEmptyFollowers");
      }
      state.phase = "checking";
      state.runStartedAt = Date.now();
      state.runRequests = 0;
      state.runChecks = 0;
      state.waitedMs = 0;
      state.pausedMs = 0;
      state.pauseStartedAt = state.paused ? Date.now() : 0;
      render();
      await checkAll();

      clearCheckpoint();
      state.partial = false;
      state.phase = "results";
      render();
      toast(t("scanDone", { count: formatNumber(computeResults().non.length) }));
    } catch (error) {
      if (destroyed) return;
      saveCheckpoint();
      const cancelled = error.kind === "cancelled";
      if (!cancelled) console.error(`[${t("appName")}]`, error);
      state.cancelled = false;
      state.paused = false;
      const reason = cancelled ? { key: "stoppedByYou" } : errorDesc(error);
      if (state.followingDone && state.following.some((u) => state.checks[u.id] !== undefined)) {
        state.partial = true;
        state.stopReason = reason;
        state.phase = "results";
      } else {
        state.error = cancelled ? null : reason;
        state.phase = "idle";
      }
      render();
    } finally {
      running = false;
      state.waitUntil = 0;
      stopCountdown();
    }
  }

  function stop() {
    state.cancelled = true;
    wakeAll();
    if (activeController) activeController.abort();
  }

  function phaseFor() {
    if (!state.followingDone) return "loading";
    if (state.useFollowers && !state.followersDone) return "followers";
    return "checking";
  }

  function isRunningPhase() {
    return state.phase === "loading" || state.phase === "followers" || state.phase === "checking";
  }

  function computeResults() {
    const non = [];
    const unknown = [];
    let follows = 0;
    for (const user of state.following) {
      const status = state.checks[user.id];
      if (status === 0) non.push(user);
      else if (status === 1) follows += 1;
      else if (isFailed(status)) unknown.push({ ...user, reason: status });
    }
    non.sort((a, b) => COLLATOR.compare(a.username, b.username));
    unknown.sort((a, b) => COLLATOR.compare(a.username, b.username));
    return { non, unknown, follows, unchecked: state.following.length - non.length - follows - unknown.length };
  }

  // Aramada büyük/küçük harf ve Türkçe karakter farkı gözetilmez (İrem = irem, IŞIK = ışık = isik).
  function foldText(text) {
    return String(text || "")
      .toLocaleLowerCase("tr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i");
  }

  function visibleNonFollowers() {
    const query = foldText(state.search.trim());
    const all = refs.allNon || computeResults().non;
    return all.filter(
      (u) =>
        (!state.hideVerified || !u.is_verified) &&
        (!query || foldText(`${u.username} ${u.full_name}`).includes(query)),
    );
  }

  // Designed & Developed by Alihan Balkan
  const SVG_NS = "http://www.w3.org/2000/svg";
  const ICONS = {
    ig: [
      ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 5.5 }],
      ["circle", { cx: 12, cy: 12, r: 4.2 }],
      ["circle", { cx: 17.4, cy: 6.6, r: 1.15, fill: "currentColor", stroke: "none" }],
    ],
    info: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M12 11v5.5" }], ["path", { d: "M12 7.6h.01" }]],
    close: [["path", { d: "M6.5 6.5l11 11M17.5 6.5l-11 11" }]],
    search: [["circle", { cx: 11, cy: 11, r: 6.5 }], ["path", { d: "M20 20l-4.2-4.2" }]],
    eye: [["path", { d: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" }], ["circle", { cx: 12, cy: 12, r: 3 }]],
    shield: [["path", { d: "M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" }], ["path", { d: "M8.8 12.2l2.2 2.2 4.3-4.4" }]],
    check: [["path", { d: "M5 12.5l4.2 4.2L19 7" }]],
    copy: [["rect", { x: 9, y: 9, width: 11, height: 11, rx: 2.5 }], ["path", { d: "M15 5.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.5" }]],
    download: [["path", { d: "M12 4v11" }], ["path", { d: "M7 10.5l5 5 5-5" }], ["path", { d: "M5 20h14" }]],
    refresh: [["path", { d: "M20 12a8 8 0 1 1-2.6-5.9" }], ["path", { d: "M20 4v5h-5" }]],
    play: [["path", { d: "M8 5.5v13l10.5-6.5L8 5.5z", fill: "currentColor" }]],
    pause: [["path", { d: "M9 5.5v13M15 5.5v13" }]],
    stop: [["rect", { x: 6.5, y: 6.5, width: 11, height: 11, rx: 2.5 }]],
    lock: [["rect", { x: 5, y: 11, width: 14, height: 10, rx: 2.5 }], ["path", { d: "M8 11V8a4 4 0 0 1 8 0v3" }]],
    badge: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M8.5 12.3l2.4 2.4 4.6-4.8" }]],
    external: [["path", { d: "M14 4h6v6" }], ["path", { d: "M20 4l-9 9" }], ["path", { d: "M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" }]],
    users: [
      ["circle", { cx: 9, cy: 8, r: 3.6 }],
      ["path", { d: "M3 20c0-3.3 2.7-5.8 6-5.8s6 2.5 6 5.8" }],
      ["path", { d: "M16 4.4a3.6 3.6 0 0 1 0 7.2" }],
      ["path", { d: "M21 20c0-2.5-1.5-4.6-3.8-5.4" }],
    ],
    userx: [
      ["circle", { cx: 10, cy: 8, r: 3.8 }],
      ["path", { d: "M3.5 20c0-3.4 2.9-6 6.5-6 1.6 0 3 .5 4.1 1.3" }],
      ["path", { d: "M17 14.5l4 4M21 14.5l-4 4" }],
    ],
    clock: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M12 7.5V12l3 2" }]],
    sparkle: [["path", { d: "M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z" }], ["path", { d: "M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" }]],
    party: [["path", { d: "M4 20l4.5-12 7.5 7.5L4 20z" }], ["path", { d: "M14 4.5c1 .5 1.5 1.5 1 3" }], ["path", { d: "M19.5 9.5c-.5 1-1.5 1.5-3 1" }], ["path", { d: "M18 4h.01M20 7h.01M16 2.5h.01" }]],
    play2: [["path", { d: "M5 12h14" }], ["path", { d: "M13 6l6 6-6 6" }]],
    sliders: [
      ["path", { d: "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" }],
      ["circle", { cx: 15, cy: 6, r: 2 }],
      ["circle", { cx: 9, cy: 12, r: 2 }],
      ["circle", { cx: 17, cy: 18, r: 2 }],
    ],
    chevron: [["path", { d: "M6 9.5l6 6 6-6" }]],
    undo: [["path", { d: "M9 14L4 9l5-5" }], ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 0 11H11" }]],
  };

  function icon(name, cls) {
    const el = document.createElementNS(SVG_NS, "svg");
    el.setAttribute("viewBox", "0 0 24 24");
    el.setAttribute("fill", "none");
    el.setAttribute("stroke", "currentColor");
    el.setAttribute("stroke-width", "2");
    el.setAttribute("stroke-linecap", "round");
    el.setAttribute("stroke-linejoin", "round");
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("class", `tfk-ico${cls ? " " + cls : ""}`);
    for (const [tag, attrs] of ICONS[name] || []) {
      const child = document.createElementNS(SVG_NS, tag);
      for (const [key, value] of Object.entries(attrs)) child.setAttribute(key, String(value));
      el.appendChild(child);
    }
    return el;
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === "class") el.className = value;
      else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2), value);
      else if (key === "value" || key === "checked") el[key] = value;
      else el.setAttribute(key, value === true ? "" : String(value));
    }
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }

  function extLink(attrs, ...children) {
    return h("a", { ...attrs, target: "_blank", rel: "noopener noreferrer" }, ...children);
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const A = `#${APP_ID}`;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
@property --tfk-a{syntax:"<angle>";inherits:false;initial-value:0deg}
${A}{--panel:#131318;--solid:#16161c;--line:rgba(255,255,255,.08);--line2:rgba(255,255,255,.14);--card:rgba(255,255,255,.045);--card2:rgba(255,255,255,.085);--text:#f5f5f7;--muted:#a6a6b2;--dim:#75757f;--green:#3ddc97;--blue:#5b9dff;--grad:linear-gradient(135deg,#f9ce34 0%,#ee2a7b 50%,#6228d7 100%);--ease:cubic-bezier(.2,.9,.25,1);
position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;width:440px;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);display:flex;flex-direction:column;color:var(--text);border:1.5px solid transparent;background:linear-gradient(var(--panel),var(--panel)) padding-box,conic-gradient(from var(--tfk-a),#f9ce34 0deg,#fa7e1e 45deg,#ee2a7b 100deg,#c13584 150deg,#6228d7 200deg,#4f5bd5 240deg,#c13584 300deg,#f9ce34 360deg) border-box;border-radius:24px;box-shadow:0 40px 100px rgba(0,0,0,.6),0 0 30px rgba(238,42,123,.32);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;text-align:center;overflow:hidden;isolation:isolate;animation:tfk-enter .6s var(--ease) both,tfk-turn 6s steps(180) infinite;-webkit-font-smoothing:antialiased}
${A}.tfk-noenter{animation:tfk-turn 6s steps(180) infinite}
${A}.tfk-moved{transform:none;animation:tfk-turn 6s steps(180) infinite}
${A}>.tfk-head,${A}>.tfk-body,${A}>.tfk-foot{will-change:transform}
${A} *,${A} *::before,${A} *::after{box-sizing:border-box}
${A} [hidden]{display:none!important}
${A} .tfk-led,${A} .tfk-led>div{position:absolute;inset:0;border-radius:22.5px;pointer-events:none}
${A} .tfk-led{z-index:40;filter:blur(6px);opacity:.65}
${A} .tfk-led>div{padding:3px;background:conic-gradient(from var(--tfk-a),#f9ce34 0deg,#fa7e1e 45deg,#ee2a7b 100deg,#c13584 150deg,#6228d7 200deg,#4f5bd5 240deg,#c13584 300deg,#f9ce34 360deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:tfk-turn 6s steps(180) infinite}
${A}::after{content:"";position:absolute;left:50%;top:-140px;width:420px;height:260px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(238,42,123,.22),rgba(98,40,215,.12),transparent);pointer-events:none;z-index:0;animation:tfk-glow 7s ease-in-out infinite}
${A} .tfk-ico{display:block;width:18px;height:18px;flex:none}
${A} button,${A} a{-webkit-tap-highlight-color:transparent}
${A} button>*,${A} a>*{pointer-events:none}
${A} button:focus-visible,${A} a:focus-visible,${A} input:focus-visible{outline:2px solid #ee2a7b;outline-offset:2px}
${A} .tfk-head{position:relative;z-index:5;display:grid;grid-template-columns:44px 1fr 44px;align-items:start;padding:18px 14px 14px;border-bottom:1px solid var(--line);cursor:grab;user-select:none;touch-action:none}
${A}.tfk-dragging .tfk-head{cursor:grabbing}
${A} .tfk-head-l{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
${A} .tfk-head-r{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
${A} .tfk-brand{display:flex;align-items:center;justify-content:center;align-self:center;gap:10px;min-width:0}
${A} .tfk-lang{position:relative}
${A} .tfk-iconbtn.tfk-lang-btn{display:flex;align-items:center;justify-content:center;gap:1px;color:var(--text);background:var(--card);border-color:var(--line);font:inherit;font-size:9.5px;font-weight:800;letter-spacing:.02em;line-height:1}
${A} .tfk-iconbtn.tfk-lang-btn .tfk-ico{width:10px;height:10px;stroke-width:2.6;transition:transform .25s var(--ease)}
${A} .tfk-lang-btn[aria-expanded="true"]{background:var(--card2);border-color:var(--line2)}
${A} .tfk-lang-btn[aria-expanded="true"] .tfk-ico{transform:rotate(180deg)}
${A} .tfk-lang-menu{position:absolute;top:calc(100% + 6px);left:0;z-index:30;min-width:104px;padding:3px;border-radius:10px;background:var(--solid);border:1px solid var(--line2);box-shadow:0 16px 36px rgba(0,0,0,.55);animation:tfk-drop .2s var(--ease) both}
${A} .tfk-lang-menu button{display:flex;align-items:center;gap:7px;width:100%;padding:6px 8px;border:0;border-radius:7px;background:none;color:var(--muted);font:inherit;font-size:12px;font-weight:600;text-align:left;cursor:pointer;transition:background .2s,color .2s}
${A} .tfk-lang-menu button:hover{background:var(--card2);color:var(--text)}
${A} .tfk-lang-menu button b{width:16px;font-size:9.5px;font-weight:800;letter-spacing:.03em;color:var(--dim)}
${A} .tfk-lang-menu button[aria-pressed="true"]{color:var(--text);background:var(--card)}
${A} .tfk-lang-menu button[aria-pressed="true"] b{color:var(--text)}
${A} .tfk-lang-menu button[aria-pressed="true"]::after{content:"";width:6px;height:6px;margin-left:auto;border-radius:50%;background:var(--green)}
${A} .tfk-logo{width:24px;height:24px;border-radius:7px;background:var(--grad);display:grid;place-items:center;color:#fff;flex:none;box-shadow:0 6px 16px rgba(238,42,123,.35);animation:tfk-float 4s ease-in-out infinite}
${A} .tfk-logo .tfk-ico{width:14px;height:14px}
${A} .tfk-title{min-width:0;font-weight:800;font-size:16.5px;line-height:1.2;letter-spacing:-.015em;text-align:center;overflow-wrap:anywhere}
${A} .tfk-iconbtn{width:34px;height:34px;border-radius:11px;border:1px solid transparent;background:transparent;color:var(--muted);display:grid;place-items:center;cursor:pointer;transition:background .2s,color .2s,transform .2s var(--ease),border-color .2s}
${A} .tfk-iconbtn:hover{background:var(--card2);border-color:var(--line);color:var(--text);transform:translateY(-1px)}
${A} .tfk-iconbtn:active{transform:scale(.94)}
${A} .tfk-iconbtn .tfk-ico{width:18px;height:18px}
${A} .tfk-iconbtn.tfk-info-btn,${A} .tfk-iconbtn.tfk-close-btn,${A} .tfk-iconbtn.tfk-set-btn{color:var(--text);background:var(--card);border-color:var(--line)}
${A} .tfk-iconbtn.tfk-info-btn:hover,${A} .tfk-iconbtn.tfk-close-btn:hover,${A} .tfk-iconbtn.tfk-set-btn:hover,${A} .tfk-iconbtn.tfk-lang-btn:hover{background:var(--card2);border-color:var(--line)}
${A} .tfk-body{position:relative;z-index:1;padding:20px 18px;overflow-x:hidden;overflow-y:auto;min-height:0;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.16) transparent}
${A} .tfk-view{display:flex;flex-direction:column;align-items:stretch;gap:14px;animation:tfk-rise .45s var(--ease) both}
${A} .tfk-foot{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:7px;width:100%;padding:12px 16px;border:0;border-top:1px solid var(--line);background:transparent;color:var(--dim);font:inherit;font-size:11.5px;cursor:pointer;transition:color .2s,background .2s}
${A} .tfk-foot:hover{color:var(--text);background:var(--card)}
${A} .tfk-foot .tfk-ico{width:14px;height:14px;color:var(--green)}
${A} p{margin:0}
${A} .tfk-hero{display:flex;flex-direction:column;align-items:center;gap:10px}
${A} .tfk-orb{position:relative;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;margin:14px 0 4px}
${A} .tfk-orb::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#f9ce34,#ee2a7b,#6228d7,#ee2a7b,#f9ce34);animation:tfk-spin 3.5s linear infinite}
${A} .tfk-orb::after{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--solid)}
${A} .tfk-orb>span{position:absolute;inset:-4px;border-radius:50%;background:var(--grad);filter:blur(12px);opacity:.35;animation:tfk-breathe 3s ease-in-out infinite}
${A} .tfk-orb .tfk-ico{position:relative;z-index:1;width:34px;height:34px;color:#fff}
${A} .tfk-h1{margin:0;font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.25}
${A} .tfk-h1 em{font-style:normal;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
${A} .tfk-lead{color:var(--muted);font-size:13.5px;max-width:350px;margin:0 auto}
${A} .tfk-feat{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto auto;gap:0 8px}
${A} .tfk-feat li{display:grid;grid-row:span 2;grid-template-rows:subgrid;justify-items:center;align-content:center;row-gap:7px;min-height:64px;padding:12px 6px;box-sizing:border-box;border-radius:13px;background:var(--card);border:1px solid var(--line);font-size:11.5px;font-weight:600;color:var(--muted);line-height:1.3;text-align:center;animation:tfk-rise .5s var(--ease) both;animation-delay:var(--d,0ms);transition:transform .25s var(--ease),border-color .2s}
${A} .tfk-feat li:hover{transform:translateY(-3px);border-color:var(--line2)}
${A} .tfk-feat li>span{display:block;align-self:center;max-width:min(100%,8.5em);text-wrap:balance;overflow-wrap:anywhere}
${A} .tfk-feat .tfk-ico{width:17px;height:17px;flex:none;color:var(--text)}
${A} .tfk-field{display:flex;flex-direction:column;align-items:center;gap:8px}
${A} .tfk-label{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)}
${A} .tfk-seg{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%;padding:3px;border-radius:12px;background:var(--card);border:1px solid var(--line)}
${A} .tfk-seg::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / 4);border-radius:9px;background:var(--card2);box-shadow:inset 0 0 0 1px var(--line2),0 6px 16px rgba(0,0,0,.25);transform:translateX(calc(var(--i, 1) * 100%));transition:transform .4s var(--ease)}
${A} .tfk-seg button{position:relative;z-index:1;border:0;background:none;color:var(--muted);font:inherit;font-size:12.5px;font-weight:700;padding:6px 4px;cursor:pointer;border-radius:9px;transition:color .2s}
${A} .tfk-seg button[aria-pressed="true"]{color:var(--text)}
${A} .tfk-seg button[data-speed="safe"]{color:rgba(61,220,151,.62)}
${A} .tfk-seg button[data-speed="normal"]{color:rgba(91,157,255,.66)}
${A} .tfk-seg button[data-speed="fast"]{color:rgba(255,92,122,.66)}
${A} .tfk-seg button[data-speed="custom"]{color:rgba(176,140,255,.7)}
${A} .tfk-seg button[data-speed="custom"]:hover,${A} .tfk-seg button[data-speed="custom"][aria-pressed="true"]{color:#c4a8ff}
${A} .tfk-seg button[data-speed="safe"]:hover,${A} .tfk-seg button[data-speed="safe"][aria-pressed="true"]{color:#6ee7b0}
${A} .tfk-seg button[data-speed="normal"]:hover,${A} .tfk-seg button[data-speed="normal"][aria-pressed="true"]{color:#8fbaff}
${A} .tfk-seg button[data-speed="fast"]:hover,${A} .tfk-seg button[data-speed="fast"][aria-pressed="true"]{color:#ff8ba3}
${A} .tfk-hint{font-size:12px;color:var(--dim);min-height:18px}
${A} .tfk-btn{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:44px;padding:9px 12px;line-height:1.25;border-radius:14px;border:1px solid var(--line2);background-color:var(--card);color:var(--text);font:inherit;font-size:13.5px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer;overflow:hidden;isolation:isolate;transition:transform .2s var(--ease),background-color .2s,border-color .2s,box-shadow .25s,color .2s}
${A} .tfk-btn .tfk-ico{width:16px;height:16px}
${A} .tfk-btn:hover{background-color:var(--card2);border-color:rgba(255,255,255,.24);transform:translateY(-2px)}
${A} .tfk-btn:active{transform:translateY(0) scale(.97)}
${A} .tfk-btn:disabled{opacity:.5;cursor:default;transform:none}
${A} .tfk-primary{border:0;color:#fff;background-image:linear-gradient(135deg,#f9ce34,#ee2a7b 45%,#6228d7);background-size:200% 200%;animation:tfk-flow 6s ease infinite;box-shadow:0 12px 30px rgba(238,42,123,.35)}
${A} .tfk-primary:hover{box-shadow:0 16px 38px rgba(238,42,123,.5)}
${A} .tfk-primary::after{content:"";position:absolute;top:0;bottom:0;left:0;width:45%;z-index:-1;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-140%) skewX(-20deg);animation:tfk-shine 3.4s ease-in-out infinite;will-change:transform}
${A} .tfk-lg{min-height:50px;font-size:15px;border-radius:16px}
${A} .tfk-danger{background-color:rgba(255,92,122,.1);border-color:rgba(255,92,122,.36);color:#ffb8c6}
${A} .tfk-danger:hover{background-color:rgba(255,92,122,.18);border-color:rgba(255,92,122,.6);color:#ffd3dc;box-shadow:0 10px 24px rgba(255,92,122,.18)}
${A} .tfk-tone-blue{background-color:rgba(91,157,255,.1);border-color:rgba(91,157,255,.36);color:#bcd5ff}
${A} .tfk-tone-blue:hover{background-color:rgba(91,157,255,.18);border-color:rgba(91,157,255,.6);color:#d9e7ff;box-shadow:0 10px 24px rgba(91,157,255,.18)}
${A} .tfk-tone-green{background-color:rgba(61,220,151,.1);border-color:rgba(61,220,151,.36);color:#a9f0d0}
${A} .tfk-tone-green:hover{background-color:rgba(61,220,151,.18);border-color:rgba(61,220,151,.6);color:#cdf7e4;box-shadow:0 10px 24px rgba(61,220,151,.18)}
${A} .tfk-ghost{background-color:transparent;border-color:transparent;color:var(--muted)}
${A} .tfk-ghost:hover{color:var(--text);background-color:var(--card);border-color:var(--line)}
${A} .tfk-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
${A} .tfk-actions>.tfk-btn{flex:1 1 0;min-width:150px}
${A} .tfk-box{display:block;border-radius:15px;padding:12px 14px;font-size:13px;line-height:1.55;border:1px solid;text-align:center;animation:tfk-rise .4s var(--ease) both}
${A} .tfk-error{background:rgba(255,92,122,.1);border-color:rgba(255,92,122,.3);color:#ffc7d2}
${A} .tfk-warn{background:rgba(251,191,36,.08);border-color:rgba(251,191,36,.28);color:#fde7a3}
${A} .tfk-info{background:rgba(91,157,255,.08);border-color:rgba(91,157,255,.28);color:#cfe0ff}
${A} .tfk-box b{color:#fff}
${A} .tfk-tip{font-size:12px;color:var(--dim)}
${A} .tfk-step{display:inline-flex;align-self:center;align-items:center;gap:8px;padding:5px 13px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
${A} .tfk-dot{width:8px;height:8px;border-radius:50%;background:#ee2a7b;animation:tfk-pulse 1.6s infinite}
${A}.tfk-paused .tfk-dot{background:#fbbf24;animation:none}
${A} .tfk-phase{font-size:15.5px;font-weight:700}
${A} .tfk-pct{font-size:52px;font-weight:800;letter-spacing:-.04em;line-height:1;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}
${A} .tfk-bar{position:relative;height:10px;border-radius:999px;background:var(--card2);overflow:hidden}
${A} .tfk-bar>div{position:relative;height:100%;width:0;border-radius:inherit;background-image:linear-gradient(90deg,#f9ce34,#ee2a7b,#6228d7);transition:width .6s var(--ease);overflow:hidden}
${A} .tfk-bar>div::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);transform:translateX(-100%);animation:tfk-shimmer 1.8s infinite}
${A} .tfk-bar.tfk-indet>div{width:35%!important;animation:tfk-slide 1.3s ease-in-out infinite}
${A} .tfk-count{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
${A} .tfk-eta{display:inline-flex;align-self:center;align-items:center;gap:7px;padding:6px 14px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:13.5px;font-weight:600;color:#e2e2ea;font-variant-numeric:tabular-nums}
${A} .tfk-eta .tfk-ico{width:15px;height:15px;color:#8fbaff}
${A} .tfk-live{display:inline-flex;align-self:center;align-items:center;gap:9px;padding:9px 16px;border-radius:14px;background:linear-gradient(135deg,rgba(255,92,122,.14),rgba(98,40,215,.12));border:1px solid rgba(255,92,122,.3);color:#ffd0da;font-size:13px;font-weight:600}
${A} .tfk-live b{color:#fff;font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}
${A} .tfk-live .tfk-ico{width:17px;height:17px}
${A} .tfk-stages{list-style:none;margin:0;padding:6px;display:flex;flex-direction:column;gap:2px;border-radius:15px;background:var(--card);border:1px solid var(--line);text-align:left}
${A} .tfk-stages li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:11px;font-size:13px;color:var(--dim)}
${A} .tfk-stages li b{margin-left:auto;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}
${A} .tfk-stages li.tfk-sg-active{background:var(--card2);color:var(--text)}
${A} .tfk-stages li.tfk-sg-active b{color:#fff}
${A} .tfk-stages li.tfk-sg-done{color:var(--muted)}
${A} .tfk-stages li.tfk-sg-done b{color:#5ee3a6}
${A} .tfk-sg-ic{--sg:#ee2a7b;position:relative;flex:none;box-sizing:border-box;display:block;width:20px;height:20px;margin:0;padding:0;border-radius:50%;border:2px solid var(--line)}
${A} .tfk-sg-done .tfk-sg-ic{border:0;background:rgba(61,220,151,.18);color:#5ee3a6}
${A} .tfk-sg-done .tfk-sg-ic .tfk-ico{position:absolute;top:0;left:0;width:100%;height:100%;stroke-width:2.6}
${A} .tfk-sg-active .tfk-sg-ic{border-color:var(--sg)}
${A} .tfk-sg-active .tfk-sg-ic::after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:50%;background:radial-gradient(circle closest-side,var(--sg) 50%,transparent calc(50% + 1px));animation:tfk-sgpulse 1.6s ease-in-out infinite}
${A}.tfk-paused .tfk-sg-active .tfk-sg-ic{--sg:#fbbf24}
${A}.tfk-paused .tfk-sg-active .tfk-sg-ic::after{animation:none}
${A} .tfk-wait{display:flex;align-items:center;justify-content:center;gap:8px}
${A} .tfk-wait .tfk-ico{width:16px;height:16px;animation:tfk-spin 2.4s linear infinite}
${A} .tfk-rtitle{display:flex;flex-direction:column;align-items:center;gap:8px}
${A} .tfk-rbadge{width:52px;height:52px;border-radius:17px;display:grid;place-items:center;color:#fff;background:var(--grad);box-shadow:0 10px 26px rgba(238,42,123,.38);animation:tfk-pop .55s var(--ease) both}
${A} .tfk-rbadge .tfk-ico{width:26px;height:26px}
${A} .tfk-rbadge.tfk-rbadge-warn{background:linear-gradient(135deg,#fbbf24,#f97316);box-shadow:0 10px 26px rgba(251,146,60,.35)}
${A} .tfk-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
${A} .tfk-stat{padding:15px 6px 13px;border-radius:17px;background:var(--card);border:1px solid var(--line);animation:tfk-pop .55s var(--ease) both;animation-delay:var(--d,0ms)}
${A} .tfk-stat b{display:block;font-size:24px;font-weight:800;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
${A} .tfk-stat span{display:block;margin-top:3px;font-size:11.5px;font-weight:600;color:var(--muted)}
${A} .tfk-stat-blue{background:linear-gradient(160deg,rgba(91,157,255,.17),rgba(91,157,255,.05));border-color:rgba(91,157,255,.34)}
${A} .tfk-stat-blue b{color:#8fbaff}
${A} .tfk-stat-ok{background:linear-gradient(160deg,rgba(61,220,151,.16),rgba(61,220,151,.05));border-color:rgba(61,220,151,.32)}
${A} .tfk-stat-ok b{color:#5ee3a6}
${A} .tfk-stat-hl{background:linear-gradient(160deg,rgba(255,92,122,.17),rgba(98,40,215,.13));border-color:rgba(255,92,122,.32)}
${A} .tfk-stat-hl b{color:#ff8ba3}
${A} .tfk-search{position:relative}
${A} .tfk-search>.tfk-ico{position:absolute;left:15px;top:50%;transform:translateY(-50%);width:17px;height:17px;color:var(--dim);pointer-events:none}
${A} .tfk-search input{width:100%;height:46px;padding:0 44px;border-radius:14px;border:1px solid var(--line2);background:var(--card);color:var(--text);font:inherit;font-size:14px;text-align:center;outline:none;transition:border-color .2s,box-shadow .25s,background .2s}
${A} .tfk-search input::placeholder{color:var(--dim)}
${A} .tfk-search input:focus{border-color:rgba(238,42,123,.6);background:var(--card2);box-shadow:0 0 0 4px rgba(238,42,123,.16)}
${A} .tfk-search input::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none;display:none}
${A} .tfk-search-clear{position:absolute;right:11px;top:50%;transform:translateY(-50%);width:25px;height:25px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dim);display:grid;place-items:center;cursor:pointer;transition:color .2s,background .2s}
${A} .tfk-search-clear:hover{color:var(--text);background:var(--card2)}
${A} .tfk-search-clear .tfk-ico{width:17px;height:17px}
${A} .tfk-switch{display:inline-flex;align-self:center;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;user-select:none}
${A} .tfk-switch input{appearance:none;-webkit-appearance:none;margin:0;width:40px;height:23px;border-radius:999px;background:var(--card2);border:1px solid var(--line2);position:relative;cursor:pointer;flex:none;transition:border-color .25s,box-shadow .25s}
${A} .tfk-switch input::before{content:"";position:absolute;top:2px;left:2px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.45);transition:transform .3s var(--ease)}
${A} .tfk-switch input:checked{background:linear-gradient(90deg,#ee2a7b,#8134af) border-box;border-color:transparent;box-shadow:0 0 12px rgba(238,42,123,.3)}
${A} .tfk-switch input:checked::before{transform:translateX(17px)}
${A} .tfk-listinfo{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
${A} .tfk-listbox{padding:6px;border-radius:18px;background:rgba(0,0,0,.2);border:1px solid var(--line)}
${A} .tfk-list{list-style:none;margin:0;padding:0;max-height:328px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable both-edges;display:flex;flex-direction:column;gap:3px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.16) transparent}
${A} .tfk-list li{display:grid;grid-template-columns:78px minmax(0,1fr) 78px;align-items:center;gap:6px;padding:8px;border-radius:13px;transition:background .2s,transform .2s var(--ease);animation:tfk-rise .4s var(--ease) both;animation-delay:var(--d,0ms)}
${A} .tfk-list li.tfk-noanim{animation:none}
${A} .tfk-list li:hover{background:var(--card2)}
${A} .tfk-list li>.tfk-av{justify-self:start}
${A} .tfk-av{width:44px;height:44px;border-radius:50%;padding:2px;background:var(--grad)}
${A} .tfk-av img,${A} .tfk-av span{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;border:2px solid var(--solid);background:#2a2a32}
${A} .tfk-av span{display:grid;place-items:center;background:linear-gradient(135deg,#2e2e38,#1e1e25);color:#dcdce4;font-size:16px;font-weight:800;line-height:1}
${A} .tfk-who{min-width:0;text-align:center}
${A} .tfk-uline{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0}
${A} a.tfk-user{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);font-weight:700;font-size:14px;text-decoration:none;transition:color .2s}
${A} a.tfk-user:hover{color:#ff8ba3}
${A} .tfk-tag{display:inline-grid;place-items:center;flex:none;color:var(--muted)}
${A} .tfk-tag .tfk-ico{width:14px;height:14px}
${A} .tfk-tag-v{color:var(--blue)}
${A} .tfk-name{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${A} .tfk-open{justify-self:end;width:34px;height:34px;border-radius:10px;border:1px solid rgba(91,157,255,.28);background:rgba(91,157,255,.08);display:grid;place-items:center;color:#8fbaff;text-decoration:none;transition:color .2s,background .2s,border-color .2s,box-shadow .25s,transform .2s var(--ease)}
${A} .tfk-open:hover{color:#d9e7ff;background:rgba(91,157,255,.18);border-color:rgba(91,157,255,.6);box-shadow:0 0 14px rgba(91,157,255,.35);transform:translateY(-1px)}
${A} .tfk-open:active{transform:scale(.94)}
${A} .tfk-open .tfk-ico{width:16px;height:16px}
${A} .tfk-row-act{justify-self:end;display:flex;align-items:center;gap:4px}
${A} .tfk-unf{width:34px;height:34px;flex:none;display:grid;place-items:center;padding:0;border-radius:10px;border:1px solid rgba(255,92,122,.28);background:rgba(255,92,122,.08);color:#ff8ba3;cursor:pointer;transition:background .2s,border-color .2s,color .2s,box-shadow .25s,transform .2s var(--ease)}
${A} .tfk-unf:hover{background:rgba(255,92,122,.18);border-color:rgba(255,92,122,.6);color:#ffd3dc;box-shadow:0 0 14px rgba(255,92,122,.35);transform:translateY(-1px)}
${A} .tfk-unf:active{transform:scale(.94)}
${A} .tfk-unf:disabled{cursor:default;transform:none;box-shadow:none}
${A} .tfk-unf .tfk-ico{width:15px;height:15px;stroke-width:2.4}
${A} .tfk-unf.tfk-undo{border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.12);color:#fde7a3}
${A} .tfk-unf.tfk-undo:hover{border-color:rgba(251,191,36,.75);background:rgba(251,191,36,.22);color:#fff3c4;box-shadow:0 0 14px rgba(251,191,36,.3)}
${A} .tfk-list li.tfk-pending{opacity:.7}
${A} .tfk-list li.tfk-sending{opacity:.55}
${A} .tfk-list li.tfk-sending .tfk-unf .tfk-ico{animation:tfk-blink 1s ease-in-out infinite}
${A} .tfk-unf-status{font-size:11.5px;color:var(--dim);line-height:1.45;font-variant-numeric:tabular-nums}
${A} .tfk-unf-status.tfk-unf-warn{color:#fde7a3}
${A} .tfk-list li.tfk-gone{animation:tfk-out .3s var(--ease) forwards;pointer-events:none}
${A} .tfk-empty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px;border-radius:18px;background:rgba(61,220,151,.07);border:1px solid rgba(61,220,151,.25);color:#c9f5e2;font-weight:600}
${A} .tfk-empty .tfk-ico{width:28px;height:28px;color:var(--green)}
${A} .tfk-details{border-radius:15px;border:1px solid var(--line);background:var(--card);padding:11px 12px;text-align:center}
${A} .tfk-details summary{cursor:pointer;list-style:none;font-size:13px;font-weight:700;color:var(--muted)}
${A} .tfk-details summary::-webkit-details-marker{display:none}
${A} .tfk-details[open] summary{margin-bottom:8px;color:var(--text)}
${A} .tfk-details .tfk-listbox{margin-top:8px}
${A} .tfk-details .tfk-list{max-height:208px}
${A} .tfk-toast{position:absolute;left:50%;bottom:60px;z-index:35;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:max-content;max-width:calc(100% - 32px);padding:11px 18px;border-radius:16px;background:rgba(255,255,255,.96);color:#111;font-size:13px;font-weight:700;line-height:1.4;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.45);transform:translateX(-50%);animation:tfk-toast .45s var(--ease) both}
${A} .tfk-toast .tfk-ico{width:17px;height:17px;color:#16a34a}
${A} .tfk-modal{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(8,8,12,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:tfk-fade .25s ease both}
${A} .tfk-modal-card{position:relative;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;border-radius:22px;background:var(--solid);border:1px solid var(--line2);box-shadow:0 30px 70px rgba(0,0,0,.6);animation:tfk-pop .45s var(--ease) both}
${A} .tfk-modal-top{flex:none;display:flex;justify-content:flex-end;padding:12px 12px 8px;border-bottom:1px solid var(--line)}
${A} .tfk-modal-scroll{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable both-edges;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.18) transparent;display:flex;flex-direction:column;gap:14px;margin:0 4px 12px;padding:16px 10px 4px}
${A} .tfk-set-note{font-size:12px;color:var(--dim);line-height:1.5}
${A} .tfk-set-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
${A} .tfk-set-field{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border-radius:13px;background:var(--card);border:1px solid var(--line);text-align:center}
${A} .tfk-set-field>span{font-size:11.5px;font-weight:700;color:var(--muted);line-height:1.3}
${A} .tfk-set-field>small{font-size:10.5px;color:var(--dim);line-height:1.2}
${A} .tfk-set-input{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;column-gap:6px;width:100%}
${A} .tfk-set-input input{grid-column:2;width:70px;min-width:0;height:32px;padding:0 8px;border-radius:9px;border:1px solid var(--line2);background:rgba(0,0,0,.25);color:var(--text);font:inherit;font-size:13px;font-weight:700;text-align:center;outline:none;font-variant-numeric:tabular-nums;transition:border-color .2s,box-shadow .2s}
${A} .tfk-set-input input:focus{border-color:rgba(238,42,123,.6);box-shadow:0 0 0 3px rgba(238,42,123,.16)}
${A} .tfk-set-input input[aria-invalid="true"]{border-color:rgba(255,92,122,.75);box-shadow:0 0 0 3px rgba(255,92,122,.18)}
${A} .tfk-set-input em{grid-column:3;justify-self:start;font-style:normal;font-size:10.5px;color:var(--dim);white-space:nowrap}
${A} .tfk-modal-scroll>*,${A} .tfk-view>*,${A}>.tfk-head,${A}>.tfk-foot{flex-shrink:0}
${A} .tfk-shield{width:60px;height:60px;margin:0 auto;border-radius:20px;background:var(--grad);display:grid;place-items:center;color:#fff;box-shadow:0 12px 30px rgba(238,42,123,.4);animation:tfk-float 4s ease-in-out infinite}
${A} .tfk-shield .tfk-ico{width:30px;height:30px}
${A} .tfk-h2{margin:0;font-size:19px;font-weight:800;letter-spacing:-.02em}
${A} .tfk-sub{font-size:13px;color:var(--muted);max-width:360px;margin:0 auto}
${A} .tfk-safe{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
${A} .tfk-safe li{display:flex;flex-direction:column;align-items:center;gap:4px;padding:13px 12px;border-radius:15px;background:var(--card);border:1px solid var(--line);animation:tfk-rise .45s var(--ease) both;animation-delay:var(--d,0ms)}
${A} .tfk-safe-t{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:13.5px}
${A} .tfk-safe-t span{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:rgba(61,220,151,.15);color:var(--green)}
${A} .tfk-safe-t .tfk-ico{width:13px;height:13px;stroke-width:3}
${A} .tfk-safe-d{font-size:12.5px;color:var(--muted);line-height:1.55}
${A} .tfk-sec{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--dim);margin-top:4px}
${A} .tfk-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
${A} .tfk-steps div{display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 6px;border-radius:15px;background:var(--card);border:1px solid var(--line);font-size:11.5px;color:var(--muted);line-height:1.4}
${A} .tfk-steps b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--grad);color:#fff;font-size:12.5px}
${A} .tfk-dev{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 16px 16px;border-radius:18px;background:linear-gradient(160deg,rgba(249,206,52,.09),rgba(238,42,123,.11),rgba(98,40,215,.14));border:1px solid var(--line2);overflow:hidden}
${A} .tfk-dev-av{display:block;width:96px;height:96px;border-radius:50%;padding:3px;background:linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%);box-shadow:0 12px 32px rgba(214,41,118,.32);text-decoration:none;transition:transform .35s var(--ease),box-shadow .35s}
${A} .tfk-dev-av:hover{transform:scale(1.05);box-shadow:0 16px 40px rgba(214,41,118,.45)}
${A} .tfk-dev-av-in{width:100%;height:100%;border-radius:50%;padding:3px;background:var(--solid)}
${A} .tfk-dev-av-in>*{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#2a2a32;color:var(--text);font-size:26px;font-weight:800;letter-spacing:.02em}
${A} .tfk-dev-av img{opacity:0;transform:scale(1.08);transition:opacity .5s ease,transform .7s var(--ease)}
${A} .tfk-dev-av img.tfk-loaded{opacity:1;transform:none}
${A} .tfk-dev-name{font-size:17px;font-weight:800;letter-spacing:-.01em;margin-top:4px}
${A} .tfk-dev-role{font-size:12px;color:var(--muted);margin-bottom:6px}
${A} .tfk-dev .tfk-btn{width:100%}
@keyframes tfk-enter{from{opacity:0;transform:translate(-50%,-46%) scale(.95)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@keyframes tfk-turn{to{--tfk-a:360deg}}
@keyframes tfk-drop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@keyframes tfk-blink{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes tfk-out{to{opacity:0;transform:translateX(18px)}}
@keyframes tfk-fade{from{opacity:0}to{opacity:1}}
@keyframes tfk-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes tfk-pop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
@keyframes tfk-spin{to{transform:rotate(360deg)}}
@keyframes tfk-flow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes tfk-shimmer{to{transform:translateX(100%)}}
@keyframes tfk-slide{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
@keyframes tfk-shine{0%{transform:translateX(-140%) skewX(-20deg)}55%,100%{transform:translateX(300%) skewX(-20deg)}}
@keyframes tfk-pulse{0%{box-shadow:0 0 0 0 rgba(238,42,123,.6)}70%{box-shadow:0 0 0 9px rgba(238,42,123,0)}100%{box-shadow:0 0 0 0 rgba(238,42,123,0)}}
@keyframes tfk-sgpulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.7);opacity:.55}}
@keyframes tfk-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes tfk-breathe{0%,100%{opacity:.25;transform:scale(.95)}50%{opacity:.5;transform:scale(1.05)}}
@keyframes tfk-glow{0%,100%{opacity:.8}50%{opacity:1}}
@keyframes tfk-toast{from{opacity:0;transform:translate(-50%,14px) scale(.94)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
@media (max-width:480px){${A} .tfk-list li{grid-template-columns:46px minmax(0,1fr) 72px}${A} .tfk-set-grid{grid-template-columns:minmax(0,1fr)}${A} .tfk-head{grid-template-columns:44px 1fr 44px;padding-left:10px;padding-right:10px}${A} .tfk-logo{display:none}${A} .tfk-title{font-size:15px}${A} .tfk-feat,${A} .tfk-steps{grid-template-columns:minmax(0,1fr)}${A} .tfk-feat{grid-template-rows:none;gap:8px}${A} .tfk-feat li{display:flex;flex-direction:row;align-items:center;justify-content:center;grid-row:auto;min-height:0;padding:11px 12px;gap:9px}${A} .tfk-feat li>span{max-width:none}${A} .tfk-stat b{font-size:20px}}
@media (prefers-reduced-motion:reduce){${A},${A} *,${A} *::before,${A} *::after{animation:none!important;transition:none!important}}
`;
    document.head.appendChild(style);
  }

  function rootEl() {
    return document.getElementById(APP_ID);
  }

  // Designed & Developed by Alihan Balkan
  function mount(restore) {
    injectStyles();
    const langMenu = h(
      "div",
      { class: "tfk-lang-menu", role: "menu", hidden: true },
      LANGS.map((code) =>
        h(
          "button",
          {
            type: "button",
            role: "menuitemradio",
            "data-lang": code,
            "aria-pressed": String(code === state.lang),
            "aria-checked": String(code === state.lang),
            onclick: () => {
              closeLangMenu();
              setLang(code);
            },
          },
          h("b", null, code.toUpperCase()),
          LANG_NAMES[code],
        ),
      ),
    );
    const langBtn = h(
      "button",
      {
        type: "button",
        class: "tfk-iconbtn tfk-lang-btn",
        "aria-label": t("langGroup"),
        "aria-haspopup": "menu",
        "aria-expanded": "false",
        onclick: toggleLangMenu,
      },
      state.lang.toUpperCase(),
      icon("chevron"),
    );
    const langSwitch = h("div", { class: "tfk-lang" }, langBtn, langMenu);
    const head = h(
      "div",
      { class: "tfk-head" },
      h(
        "div",
        { class: "tfk-head-l" },
        h("button", { class: "tfk-iconbtn tfk-info-btn", title: t("infoBtn"), "aria-label": t("infoBtn"), onclick: openInfo }, icon("info")),
        langSwitch,
      ),
      h("div", { class: "tfk-brand" }, h("div", { class: "tfk-logo" }, icon("ig")), h("div", { class: "tfk-title" }, t("appName"))),
      h(
        "div",
        { class: "tfk-head-r" },
        h("button", { class: "tfk-iconbtn tfk-close-btn", title: t("close"), "aria-label": t("close"), onclick: closePanel }, icon("close")),
        h("button", { type: "button", class: "tfk-iconbtn tfk-set-btn", "aria-label": t("settingsBtn"), onclick: openSettings }, icon("sliders")),
      ),
    );
    const root = h(
      "div",
      { id: APP_ID, role: "dialog", "aria-label": t("appName"), lang: state.lang },
      head,
      h("div", { class: "tfk-body" }),
      h("button", { class: "tfk-foot", onclick: openInfo }, icon("shield"), t("footer")),
    );
    root.append(h("div", { class: "tfk-led", "aria-hidden": "true" }, h("div")));
    if (restore) {
      root.classList.add("tfk-noenter");
      if (restore.moved) {
        root.classList.add("tfk-moved");
        root.style.left = restore.left;
        root.style.top = restore.top;
      }
    }
    document.body.appendChild(root);
    enableDrag(head, root);
  }

  function toggleLangMenu() {
    const menu = document.querySelector(`#${APP_ID} .tfk-lang-menu`);
    if (!menu) return;
    if (menu.hidden) {
      menu.hidden = false;
      document.querySelector(`#${APP_ID} .tfk-lang-btn`)?.setAttribute("aria-expanded", "true");
    } else {
      closeLangMenu();
    }
  }

  function closeLangMenu() {
    const menu = document.querySelector(`#${APP_ID} .tfk-lang-menu`);
    if (!menu || menu.hidden) return false;
    menu.hidden = true;
    document.querySelector(`#${APP_ID} .tfk-lang-btn`)?.setAttribute("aria-expanded", "false");
    return true;
  }

  function onDocPointerDown(event) {
    if (!event.target.closest?.(`#${APP_ID} .tfk-lang`)) closeLangMenu();
  }

  function setLang(code) {
    if (!LANGS.includes(code) || code === state.lang) return;
    state.lang = code;
    saveLang();
    const old = rootEl();
    const restore = {
      moved: Boolean(old?.classList.contains("tfk-moved")),
      left: old?.style.left || "",
      top: old?.style.top || "",
    };
    const reopen = modal ? modalKind : "";
    closeModal();
    old?.remove();
    mount(restore);
    render();
    if (reopen === "info") openInfo();
    if (reopen === "settings") openSettings();
  }

  function enableDrag(handle, root) {
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest("button,a,.tfk-lang-menu")) return;
      const rect = root.getBoundingClientRect();
      const offsetX = event.clientX - rect.left;
      const offsetY = event.clientY - rect.top;
      root.style.left = `${rect.left}px`;
      root.style.top = `${rect.top}px`;
      root.classList.add("tfk-moved", "tfk-dragging");
      try {
        handle.setPointerCapture(event.pointerId);
      } catch {}
      const move = (ev) => {
        const maxX = Math.max(8, window.innerWidth - rect.width - 8);
        const maxY = Math.max(8, window.innerHeight - root.offsetHeight - 8);
        root.style.left = `${Math.min(Math.max(8, ev.clientX - offsetX), maxX)}px`;
        root.style.top = `${Math.min(Math.max(8, ev.clientY - offsetY), maxY)}px`;
      };
      const end = () => {
        root.classList.remove("tfk-dragging");
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", end);
        handle.removeEventListener("pointercancel", end);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
    });
  }

  function onResize() {
    const root = rootEl();
    if (!root || !root.classList.contains("tfk-moved")) return;
    const rect = root.getBoundingClientRect();
    root.style.left = `${Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - rect.width - 8))}px`;
    root.style.top = `${Math.min(Math.max(8, rect.top), Math.max(8, window.innerHeight - rect.height - 8))}px`;
  }

  function body() {
    return document.querySelector(`#${APP_ID} .tfk-body`);
  }

  function render() {
    const container = body();
    if (!container) return;
    refs = {};
    const nodes = isRunningPhase()
        ? renderRunning()
        : state.phase === "results"
          ? renderResults()
          : renderIdle();
    container.replaceChildren(h("div", { class: "tfk-view" }, nodes));
    container.scrollTop = 0;
    rootEl()?.classList.toggle("tfk-paused", false);
    updateRunning();
    onResize();
  }

  function speedControl() {
    const hint = h("p", { class: "tfk-hint" }, speedHint(state.speed));
    const seg = h("div", { class: "tfk-seg", role: "group", "aria-label": t("speedTitle"), style: `--i:${SPEED_ORDER.indexOf(state.speed)}` });
    for (const key of SPEED_ORDER) {
      seg.appendChild(
        h(
          "button",
          {
            type: "button",
            "data-speed": key,
            "aria-pressed": String(key === state.speed),
            onclick: () => {
              state.speed = key;
              saveSpeed();
              seg.style.setProperty("--i", String(SPEED_ORDER.indexOf(key)));
              seg.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(SPEED_ORDER[i] === key)));
              hint.textContent = speedHint(key);
            },
          },
          t(`speed_${key}`),
        ),
      );
    }
    return h("div", { class: "tfk-field" }, h("span", { class: "tfk-label" }, t("speedTitle")), seg, hint);
  }

  function renderIdle() {
    const cp = state.checkpoint;
    const features = [
      ["users", t("featOnly")],
      ["eye", t("featSafe"), t("featSafeTip")],
      ["refresh", t("featResume")],
    ];
    return [
      h(
        "div",
        { class: "tfk-hero" },
        h("div", { class: "tfk-orb" }, h("span"), icon("userx")),
        h("h2", { class: "tfk-h1" }, t("heroPre"), h("em", null, t("heroEm")), t("heroPost")),
        h("p", { class: "tfk-lead" }, t("heroLead")),
      ),
      state.error && h("div", { class: "tfk-box tfk-error" }, msg(state.error)),
      cp && h("div", { class: "tfk-box tfk-info" }, h("b", null, t("resumeBox")), checkpointSummary(cp)),
      h(
        "ul",
        { class: "tfk-feat" },
        features.map(([ic, text, tip], i) => h("li", { style: `--d:${120 + i * 70}ms`, title: tip || null }, icon(ic), h("span", null, text))),
      ),
      speedControl(),
      cp
        ? h(
            "div",
            { class: "tfk-actions" },
            h("button", { class: "tfk-btn tfk-primary tfk-lg", onclick: () => start(true) }, icon("play2"), t("resume")),
            h("button", { class: "tfk-btn tfk-lg tfk-tone-green", onclick: () => start(false) }, icon("refresh"), t("restart")),
          )
        : h("button", { class: "tfk-btn tfk-primary tfk-lg", onclick: () => start(false) }, icon("sparkle"), t("start")),
      h("p", { class: "tfk-tip" }, t("keepTab")),
    ];
  }

  function renderRunning() {
    refs.step = h("span", { class: "tfk-step" }, h("span", { class: "tfk-dot" }), h("span"));
    refs.label = h("p", { class: "tfk-phase" });
    refs.pct = h("div", { class: "tfk-pct" });
    refs.barFill = h("div");
    refs.bar = h("div", { class: "tfk-bar" }, refs.barFill);
    refs.count = h("p", { class: "tfk-count" });
    refs.sub = h("p", { class: "tfk-tip", hidden: true });
    refs.etaText = h("span");
    refs.eta = h("p", { class: "tfk-eta", hidden: true }, icon("clock"), refs.etaText);
    refs.foundNum = h("b", null, "0");
    refs.found = h("div", { class: "tfk-live", hidden: true }, icon("userx"), t("liveFound"), refs.foundNum);
    // Aşama listesi: biten aşama ✓ ve sayısıyla, süren aşama ● ile gösterilir.
    refs.stageRows = ["stage1", "stage2", "stage3"].map((key, i) => {
      const value = h("b", null, "–");
      const ic = h("span", { class: "tfk-sg-ic" });
      const row = h("li", null, ic, h("span", { class: "tfk-sg-t" }, `${i + 1}. ${t(key)}`), value);
      return { row, ic, value, state: "" };
    });
    refs.stages = h("ol", { class: "tfk-stages" }, refs.stageRows.map((r) => r.row));
    refs.waitText = h("span");
    refs.wait = h("div", { class: "tfk-box tfk-info tfk-wait", hidden: true }, icon("refresh"), refs.waitText);
    refs.note = h("div", { class: "tfk-box tfk-warn", hidden: true });
    refs.pauseState = null;
    refs.pauseBtn = h("button", { class: "tfk-btn", onclick: togglePause });
    return [
      refs.step,
      refs.label,
      refs.pct,
      refs.bar,
      refs.count,
      refs.sub,
      refs.eta,
      refs.found,
      refs.stages,
      refs.wait,
      refs.note,
      h("div", { class: "tfk-actions" }, refs.pauseBtn, h("button", { class: "tfk-btn tfk-danger", onclick: stop }, icon("stop"), t("stop"))),
      h("p", { class: "tfk-tip" }, t("stopHint")),
    ];
  }

  function setEta(ms) {
    if (ms == null || !Number.isFinite(ms)) {
      refs.eta.hidden = true;
      return;
    }
    // Saniyelik oynamayı azaltmak için bir dakikanın üstündeki süreler 10 saniyeye yuvarlanır.
    const rounded = ms > 60000 ? Math.ceil(ms / 10000) * 10000 : Math.ceil(ms / 1000) * 1000;
    refs.etaText.textContent = t("eta", { time: formatDuration(rounded) });
    refs.eta.hidden = false;
  }

  function paintStages(index, values) {
    refs.stageRows.forEach((r, i) => {
      const next = i < index ? "done" : i === index ? "active" : "";
      if (r.state !== next) {
        r.state = next;
        r.row.className = next ? `tfk-sg-${next}` : "";
        if (next === "done") r.ic.replaceChildren(icon("check"));
        else r.ic.replaceChildren();
      }
      r.value.textContent = values[i];
    });
  }

  function updateRunning() {
    if (!refs.label || !isRunningPhase()) return;
    const stepText = refs.step.lastChild;
    const following = state.following.length;
    const followers = state.followerIds.size;
    const cand = candidateCounts();
    if (state.phase === "loading" || state.phase === "followers") {
      const isFollowers = state.phase === "followers";
      stepText.textContent = t("stepOf", { n: isFollowers ? 2 : 1, total: 3 });
      refs.label.textContent = t(isFollowers ? "followersLabel" : "loadingLabel");
      const total = isFollowers ? state.followersTotal : state.followingTotal;
      const loaded = isFollowers ? followers : following;
      const pct = total ? Math.min(100, Math.floor((loaded / total) * 100)) : 0;
      refs.bar.classList.toggle("tfk-indet", !total);
      refs.barFill.style.width = total ? `${pct}%` : "";
      refs.pct.hidden = !total;
      refs.pct.textContent = t("pct", { n: pct });
      // 1. aşamada tek sayı (yüklenen takip sayısı); 2. aşamada x / y (yüklenen / profildeki takipçi sayısı).
      refs.count.textContent =
        isFollowers && total
          ? t("loadedOf", { loaded: formatNumber(loaded), total: formatNumber(total) })
          : t("loaded", { loaded: formatNumber(loaded) });
      refs.sub.hidden = true;
      setEta(listEtaMs(loaded, total));
      refs.found.hidden = true;
      paintStages(isFollowers ? 1 : 0, [
        formatNumber(following),
        isFollowers ? (total ? `${formatNumber(followers)} / ${formatNumber(total)}` : formatNumber(followers)) : "–",
        "–",
      ]);
    } else {
      const { total, done, non, follows } = cand;
      const pct = total ? Math.min(100, Math.floor((done / total) * 100)) : 100;
      stepText.textContent = t("stepOf", { n: 3, total: 3 });
      refs.label.textContent = t("checkingLabel");
      refs.bar.classList.remove("tfk-indet");
      refs.barFill.style.width = `${pct}%`;
      refs.pct.hidden = false;
      refs.pct.textContent = t("pct", { n: pct });
      // 3. aşamada x / y: takipçi listenizde görünmeyen hesaplardan kaçının kontrol edildiği.
      refs.count.textContent = t("checkedOf", { done: formatNumber(done), total: formatNumber(total) });
      refs.sub.textContent = t("compareInfo", { follows: formatNumber(follows), total: formatNumber(total) });
      refs.sub.hidden = false;
      // Tahmini süre yalnızca bu oturumda gerçekten kontrol edilen hesaplardan hesaplanır;
      // ilerleme yokken, beklerken veya duraklatılmışken gösterilmez.
      if (state.runChecks >= 3 && done < total && !state.paused && !(state.waitUntil && state.waitLabel !== "waitShort")) {
        const active = Math.max(1, Date.now() - state.runStartedAt - state.pausedMs - state.waitedMs);
        setEta((active / state.runChecks) * (total - done));
      } else {
        setEta(null);
      }
      refs.foundNum.textContent = formatNumber(non);
      refs.found.hidden = false;
      paintStages(2, [formatNumber(following), formatNumber(followers), `${formatNumber(done)} / ${formatNumber(total)}`]);
    }
    if (state.waitUntil) {
      refs.wait.hidden = false;
      refs.waitText.textContent = `${t(state.waitLabel)}: ${formatDuration(state.waitUntil - Date.now())}`;
    } else {
      refs.wait.hidden = true;
    }
    const notes = [];
    if (state.paused) notes.push(t("pausedNote"));
    if (document.hidden) notes.push(t("hiddenNote"));
    if (state.saveFailed) notes.push(t("saveFailedNote"));
    refs.note.hidden = !notes.length;
    refs.note.textContent = notes.join(" ");
    if (refs.pauseState !== state.paused) {
      refs.pauseState = state.paused;
      refs.pauseBtn.replaceChildren(icon(state.paused ? "play" : "pause"), state.paused ? t("continue") : t("pause"));
      refs.pauseBtn.classList.toggle("tfk-tone-blue", !state.paused);
      refs.pauseBtn.classList.toggle("tfk-tone-green", state.paused);
      rootEl()?.classList.toggle("tfk-paused", state.paused);
    }
  }

  // 3. aşamanın sayıları: takipçi listesinde görünenler "takip ediyor", görünmeyenler tek tek kontrol edilenlerdir.
  // "Sizi takip etmeyen" sayısı karşılaştırma biter bitmez bilinir: takipçi listesinde olmayan herkes, tek tek kontrolde
  // aramada bulunup "takip ediyor" çıkmadıkça takip etmeyen sayılır (bu yüzden sayı 3. aşamanın başında hemen görünür).
  function candidateCounts() {
    let total = 0;
    let done = 0;
    let rescued = 0;
    let follows = 0;
    for (const user of state.following) {
      if (removedIds.has(user.id)) continue;
      if (user.embedded === true || state.followerIds.has(user.id)) {
        follows += 1;
        continue;
      }
      total += 1;
      const status = state.checks[user.id];
      if (!isChecked(status)) continue;
      done += 1;
      if (status === 1) {
        rescued += 1;
        follows += 1;
      }
    }
    return { total, done, non: total - rescued, follows };
  }

  function togglePause() {
    const now = Date.now();
    if (state.paused) {
      if (state.pauseStartedAt) state.pausedMs += now - state.pauseStartedAt;
      state.pauseStartedAt = 0;
    } else {
      state.pauseStartedAt = now;
    }
    state.paused = !state.paused;
    updateRunning();
  }

  // Designed & Developed by Alihan Balkan
  function renderResults() {
    const { non, unknown, follows, unchecked } = computeResults();
    const total = state.following.length;
    const nodes = [];
    const unsearched = non.filter((user) => state.unsearched.has(user.id)).length;
    refs.allNon = non;

    nodes.push(
      h(
        "div",
        { class: "tfk-rtitle" },
        h("div", { class: `tfk-rbadge${state.partial ? " tfk-rbadge-warn" : ""}` }, icon(state.partial ? "clock" : "check")),
        h("h2", { class: "tfk-h1" }, state.partial ? t("resultsPartial") : t("resultsDone")),
      ),
    );

    if (state.partial) {
      nodes.push(
        h(
          "div",
          { class: "tfk-box tfk-warn" },
          h("b", null, t("notComplete")),
          msg(state.stopReason),
          h("br"),
          t("uncheckedNote", { count: formatNumber(unchecked) }),
        ),
        h("button", { class: "tfk-btn tfk-primary tfk-lg", onclick: () => start(true) }, icon("play2"), t("resume")),
      );
    }
    if (state.listWarning) {
      nodes.push(h("div", { class: "tfk-box tfk-warn" }, t("listWarning")));
    }
    const missing = state.followingTotal - total;
    if (state.followingTotal && missing > Math.max(3, Math.ceil(state.followingTotal * 0.015))) {
      nodes.push(
        h("div", { class: "tfk-box tfk-warn" }, t("countMismatch", { profile: formatNumber(state.followingTotal), loaded: formatNumber(total) })),
      );
    }

    nodes.push(
      h(
        "div",
        { class: "tfk-stats" },
        h("div", { class: "tfk-stat tfk-stat-blue", style: "--d:80ms" }, (refs.statTotal = h("b", null, formatNumber(total))), h("span", null, t("statFollowing"))),
        h("div", { class: "tfk-stat tfk-stat-ok", style: "--d:160ms" }, (refs.statFollows = h("b", null, formatNumber(follows))), h("span", null, t("statFollowBack"))),
        h("div", { class: "tfk-stat tfk-stat-hl", style: "--d:240ms" }, (refs.statNon = h("b", null, formatNumber(non.length))), h("span", null, t("statNon"))),
      ),
      h(
        "p",
        { class: "tfk-tip" },
        unsearched
          ? t("methodListOnly", { count: formatNumber(unsearched) })
          : t(state.useFollowers && !state.followersAbandoned && state.followerIds.size ? "methodHybrid" : "methodDirect"),
      ),
    );

    if (!non.length) {
      nodes.push(h("div", { class: "tfk-empty" }, icon("party"), state.partial ? t("allFollowPartial") : t("allFollow")));
    } else {
      refs.list = h("ul", {
        class: "tfk-list",
        onscroll: () => {
          const list = refs.list;
          if (list && list.scrollTop + list.clientHeight >= list.scrollHeight - 200) appendListChunk(false);
        },
      });
      refs.listInfo = h("p", { class: "tfk-listinfo" });
      refs.unfStatus = h("p", { class: "tfk-unf-status", role: "status" });
      nodes.push(
        searchBox(),
        h(
          "label",
          { class: "tfk-switch" },
          h("input", {
            type: "checkbox",
            checked: state.hideVerified,
            onchange: (event) => {
              state.hideVerified = event.target.checked;
              renderList(false);
            },
          }),
          t("hideVerified"),
        ),
        refs.listInfo,
        refs.unfStatus,
        h("div", { class: "tfk-listbox" }, refs.list),
        h(
          "div",
          { class: "tfk-actions" },
          h("button", { class: "tfk-btn", onclick: copyUsernames }, icon("copy"), t("copyList")),
          h("button", { class: "tfk-btn", onclick: downloadCsv }, icon("download"), t("csv")),
        ),
      );
    }

    if (unknown.length) {
      nodes.push(
        h(
          "details",
          { class: "tfk-details" },
          h("summary", null, t("unknownSummary", { count: formatNumber(unknown.length) })),
          h("p", { class: "tfk-tip" }, t("unknownNote")),
          h("div", { class: "tfk-listbox" }, h("ul", { class: "tfk-list" }, unknown.map((u) => userRow(u, msg(u.reason), 0, false)))),
        ),
      );
    }

    nodes.push(h("button", { class: "tfk-btn tfk-ghost", onclick: () => start(false) }, icon("refresh"), t("newScan")));
    renderList(true);
    updateUnfollowStatus();
    return nodes;
  }

  function searchBox() {
    const clear = h("button", { type: "button", class: "tfk-search-clear", "aria-label": t("clearSearch"), hidden: !state.search }, icon("close"));
    const input = h("input", {
      type: "search",
      placeholder: t("search"),
      "aria-label": t("search"),
      value: state.search,
      oninput: () => {
        state.search = input.value;
        clear.hidden = !input.value;
        clearTimeout(refs.searchTimer);
        refs.searchTimer = setTimeout(() => renderList(false), 120);
      },
    });
    clear.addEventListener("click", () => {
      clearTimeout(refs.searchTimer);
      input.value = "";
      state.search = "";
      clear.hidden = true;
      renderList(false);
      input.focus();
    });
    return h("div", { class: "tfk-search" }, icon("search"), input, clear);
  }

  function avatar(user) {
    const letter = h("span", null, (user.username.charAt(0) || "?").toUpperCase());
    if (!user.pic) return letter;
    const img = h("img", { src: user.pic, alt: "", decoding: "async" });
    img.addEventListener("error", () => img.replaceWith(letter), { once: true });
    return img;
  }

  function userRow(user, extra, index, animate, unfollowable = false) {
    const href = profileUrl(user.username);
    const classes = [animate ? "" : "tfk-noanim", ...rowStateClasses(user.id)].filter(Boolean).join(" ");
    return h(
      "li",
      { class: classes || null, style: animate ? `--d:${Math.min(index, 14) * 30}ms` : null, "data-uid": user.id },
      h("div", { class: "tfk-av" }, avatar(user)),
      h(
        "div",
        { class: "tfk-who" },
        h(
          "div",
          { class: "tfk-uline" },
          extLink({ class: "tfk-user", href }, `@${user.username}`),
          user.is_verified && h("span", { class: "tfk-tag tfk-tag-v", title: t("verified") }, icon("badge")),
          user.is_private && h("span", { class: "tfk-tag", title: t("private") }, icon("lock")),
        ),
        (extra || user.full_name) && h("div", { class: "tfk-name" }, extra || user.full_name),
      ),
      h(
        "div",
        { class: "tfk-row-act" },
        unfollowable && unfollowButton(user),
        extLink({ class: "tfk-open", href, title: t("openProfile"), "aria-label": t("openProfileAria", { user: user.username }) }, icon("external")),
      ),
    );
  }

  function renderList(animate) {
    if (!refs.list) return;
    const users = visibleNonFollowers();
    const all = (refs.allNon || computeResults().non).length;
    refs.listUsers = users;
    refs.listShown = 0;
    refs.list.replaceChildren();
    refs.list.scrollTop = 0;
    appendListChunk(animate);
    updateListInfo(users.length, all);
  }

  function updateListInfo(shown, all) {
    if (!refs.listInfo) return;
    refs.listInfo.textContent =
      shown === all ? t("listAll", { count: formatNumber(all) }) : t("listSome", { shown: formatNumber(shown), count: formatNumber(all) });
  }

  function rowFor(id) {
    return refs.list ? [...refs.list.children].find((li) => li.dataset.uid === id) || null : null;
  }

  function rowStateClasses(id) {
    if (unfollowInFlight === id) return ["tfk-pending", "tfk-sending"];
    if (unfollowPending.has(id)) return ["tfk-pending"];
    return [];
  }

  function unfollowButton(user) {
    const button = h("button", { type: "button", class: "tfk-unf", onclick: () => requestUnfollow(user) });
    paintUnfollowButton(button, user);
    return button;
  }

  function paintUnfollowButton(button, user) {
    const sending = unfollowInFlight === user.id;
    const queued = !sending && unfollowPending.has(user.id);
    const label = t(queued ? "unfUndoAria" : "unfollowAria", { user: user.username });
    button.disabled = sending;
    button.classList.toggle("tfk-undo", queued);
    button.setAttribute("aria-label", label);
    button.title = label;
    button.replaceChildren(icon(queued ? "undo" : "close"));
  }

  function setRowState(user) {
    const row = rowFor(user.id);
    if (!row) return;
    row.classList.remove("tfk-pending", "tfk-sending");
    row.classList.add(...rowStateClasses(user.id));
    const button = row.querySelector(".tfk-unf");
    if (button) paintUnfollowButton(button, user);
  }

  function pause(ms) {
    return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
  }

  function readUnfStore() {
    try {
      const data = JSON.parse(localStorage.getItem(UNF_STORE_KEY) || "null");
      return data && typeof data === "object" ? data : {};
    } catch {
      return {};
    }
  }

  function unfRecord() {
    const viewerId = state.viewerId || getCookie("ds_user_id") || "?";
    const raw = readUnfStore()[viewerId] || {};
    const now = Date.now();
    const num = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0);
    return {
      viewerId,
      blockedUntil: num(raw.blockedUntil) > now ? num(raw.blockedUntil) : 0,
      nextAt: num(raw.nextAt) > now ? num(raw.nextAt) : 0,
      log: (Array.isArray(raw.log) ? raw.log : [])
        .map(num)
        .filter((at) => at > 0 && now - at < DAY_MS)
        .sort((a, b) => a - b),
    };
  }

  function saveUnfRecord(record) {
    const store = readUnfStore();
    store[record.viewerId] = { blockedUntil: record.blockedUntil, nextAt: record.nextAt, log: record.log };
    try {
      localStorage.setItem(UNF_STORE_KEY, JSON.stringify(store));
    } catch {}
  }

  function recordUnfollowAttempt() {
    const record = unfRecord();
    const now = Date.now();
    const s = state.settings;
    record.log.push(now);
    record.nextAt = now + randomBetween(s.unfGapMin * 1000, s.unfGapMax * 1000);
    saveUnfRecord(record);
  }

  function blockUnfollows() {
    const record = unfRecord();
    record.blockedUntil = Date.now() + UNFOLLOW_BLOCK_COOLDOWN;
    saveUnfRecord(record);
  }

  // Sınırlar bu tarayıcıdaki gerçek takipten çıkarma isteklerini sayar; kod yeniden yapıştırılsa da korunur.
  function unfollowQuota(extra) {
    const record = unfRecord();
    const now = Date.now();
    const s = state.settings;
    if (record.blockedUntil) return { ok: false, key: "unfCooldown", until: record.blockedUntil };
    const check = (list, max, windowMs, key) => {
      if (list.length + extra < max) return null;
      const index = Math.min(list.length - 1, Math.max(0, list.length + extra - max));
      return { ok: false, key, max, until: list.length ? list[index] + windowMs : now + windowMs };
    };
    const hour = record.log.filter((at) => now - at < HOUR_MS);
    return check(record.log, s.unfPerDay, DAY_MS, "unfLimitDay") || check(hour, s.unfPerHour, HOUR_MS, "unfLimitHour") || { ok: true };
  }

  function quotaMessage(quota) {
    return t(quota.key, { max: quota.max, time: formatDuration(Math.max(0, quota.until - Date.now())) });
  }

  function queuedCount() {
    return unfollowQueue.length + (unfollowInFlight ? 1 : 0);
  }

  function clearUnfollowQueue() {
    for (const item of unfollowQueue.splice(0)) {
      unfollowPending.delete(item.user.id);
      setRowState(item.user);
    }
    updateUnfollowStatus();
  }

  function updateUnfollowStatus() {
    const el = refs.unfStatus;
    if (!el) return;
    const record = unfRecord();
    const now = Date.now();
    const s = state.settings;
    el.classList.toggle("tfk-unf-warn", Boolean(record.blockedUntil));
    if (record.blockedUntil) {
      el.textContent = t("unfBlockedStatus", { time: formatDuration(record.blockedUntil - now) });
      return;
    }
    const hour = record.log.filter((at) => now - at < HOUR_MS).length;
    let text = t("unfStatus", { hour, maxHour: s.unfPerHour, day: record.log.length, maxDay: s.unfPerDay });
    const count = queuedCount();
    if (count) {
      const head = unfollowQueue[0];
      const at = unfollowInFlight || !head ? 0 : Math.max(head.notBefore, record.nextAt);
      text += t("unfStatusQueue", { count, time: at > now ? formatDuration(at - now) : t("unfNow") });
    }
    el.textContent = text;
  }

  function requestUnfollow(user) {
    if (unfollowInFlight === user.id) return;
    const index = unfollowQueue.findIndex((item) => item.user.id === user.id);
    if (index !== -1) {
      unfollowQueue.splice(index, 1);
      unfollowPending.delete(user.id);
      setRowState(user);
      updateUnfollowStatus();
      toast(t("unfCancelled", { user: user.username }));
      return;
    }
    if (!state.following.some((u) => u.id === user.id)) return;
    const quota = unfollowQuota(queuedCount());
    if (!quota.ok) {
      toast(quotaMessage(quota), false);
      return;
    }
    if (user.is_private && !confirm(t("unfPrivateConfirm", { user: user.username }))) return;
    unfollowPending.add(user.id);
    unfollowQueue.push({ user, notBefore: Date.now() + UNFOLLOW_UNDO_MS });
    setRowState(user);
    updateUnfollowStatus();
    toast(t("unfQueued", { user: user.username }));
    processUnfollowQueue();
  }

  async function processUnfollowQueue() {
    if (unfollowBusy) return;
    unfollowBusy = true;
    try {
      while (unfollowQueue.length && !destroyed) {
        const head = unfollowQueue[0];
        const at = Math.max(head.notBefore, unfRecord().nextAt);
        if (at > Date.now()) {
          updateUnfollowStatus();
          await pause(Math.min(1000, at - Date.now()));
          continue;
        }
        const quota = unfollowQuota(0);
        if (!quota.ok) {
          clearUnfollowQueue();
          toast(quotaMessage(quota), false);
          break;
        }
        unfollowQueue.shift();
        unfollowInFlight = head.user.id;
        setRowState(head.user);
        updateUnfollowStatus();
        let result;
        try {
          result = await unfollowUser(head.user);
        } catch (error) {
          result = { outcome: "failed", reason: errorDesc(error) };
        }
        unfollowInFlight = "";
        unfollowPending.delete(head.user.id);
        if (destroyed) return;
        handleUnfollowResult(head.user, result);
        if (result.stop) {
          clearUnfollowQueue();
          break;
        }
      }
    } finally {
      unfollowBusy = false;
      updateUnfollowStatus();
    }
  }

  function applyUnfollow(user) {
    removedIds.add(user.id);
    state.following = state.following.filter((u) => u.id !== user.id);
    delete state.checks[user.id];
    if (state.followingTotal > 0) state.followingTotal -= 1;
    if (state.checkpoint) saveCheckpoint();
  }

  function dropFromNonList(user, message) {
    toast(message);
    if (state.phase !== "results") return;
    if (refs.allNon) refs.allNon = refs.allNon.filter((u) => u.id !== user.id);
    if (refs.listUsers) {
      const index = refs.listUsers.findIndex((u) => u.id === user.id);
      if (index !== -1) {
        refs.listUsers.splice(index, 1);
        if (index < (refs.listShown || 0)) refs.listShown -= 1;
      }
    }
    const remaining = refs.allNon ? refs.allNon.length : computeResults().non.length;
    if (!remaining) {
      render();
      return;
    }
    if (refs.statTotal) refs.statTotal.textContent = formatNumber(state.following.length);
    if (refs.statFollows) refs.statFollows.textContent = formatNumber(computeResults().follows);
    if (refs.statNon) refs.statNon.textContent = formatNumber(remaining);
    updateListInfo(refs.listUsers ? refs.listUsers.length : remaining, remaining);
    const row = rowFor(user.id);
    if (row) {
      row.classList.add("tfk-gone");
      setTimeout(() => {
        row.remove();
        appendListRow();
      }, 300);
    }
  }

  function handleUnfollowResult(user, result) {
    const time = formatDuration(UNFOLLOW_BLOCK_COOLDOWN);
    if (result.outcome === "unfollowed" || result.outcome === "already") {
      applyUnfollow(user);
      dropFromNonList(user, t(result.outcome === "already" ? "unfAlready" : "unfDone", { user: user.username }));
    } else if (result.outcome === "followsBack") {
      state.checks[user.id] = 1;
      if (state.checkpoint) saveCheckpoint();
      dropFromNonList(user, t("unfFollowsBack", { user: user.username }));
    } else {
      setRowState(user);
      if (result.outcome === "blocked") toast(t("unfBlocked", { time }), false);
      else if (result.outcome === "notApplied") toast(t("unfNotApplied", { user: user.username, time }), false);
      else if (result.outcome === "html") toast(t("unfHtml"), false);
      else toast(t("unfFailed", { user: user.username, reason: result.reason }), false);
    }
    updateUnfollowStatus();
  }

  // Tek istek, uzun bekleme yok (takipten çıkarma akışı için).
  async function quickJson(url) {
    let res;
    try {
      res = await igFetch(url, { method: "GET" });
    } catch {
      throw igError("network", "errNetwork");
    }
    const error = classifyResponse(res);
    if (error) throw error;
    return res.json;
  }

  // friendships/show web'de kapandığı için canlı durum, takipçi ve takip listenizde arama yapılarak öğrenilir.
  // Aramada bulunmak kesin kanıttır; bulunamamak kanıt değildir (arama bazı hesapları bulamayabiliyor), bu yüzden
  // takip durumu bulunamadığında "bilinmiyor" (null) sayılır.
  async function friendshipStatus(user) {
    const followedBy = await inList("followers", user, quickJson);
    await pause(randomBetween(600, 1200));
    const following = (await inList("following", user, quickJson)) ? true : null;
    return { following, followedBy, outgoing: false };
  }

  function isUnfollowed(status) {
    return Boolean(status) && status.following === false && status.outgoing !== true;
  }

  // Designed & Developed by Alihan Balkan
  async function unfollowUser(user) {
    // 1) Canlı ön kontrol: bu arada geri takip etmeye başlamış veya zaten takipten çıkılmış hesaba istek gönderilmez.
    let before;
    try {
      before = await friendshipStatus(user);
    } catch (error) {
      return { outcome: "failed", reason: errorDesc(error), stop: ["session", "blocked", "rate", "html"].includes(error.kind) };
    }
    if (before.followedBy === true) return { outcome: "followsBack" };
    if (isUnfollowed(before)) return { outcome: "already" };
    if (before.followedBy !== false || before.following === false) return { outcome: "failed", reason: { key: "unfUnverified" } };

    // 2) Takipten çıkarma isteği (Instagram web istemcisinin gönderdiği alanlarla).
    const tokens = await getWebTokens();
    const body = new URLSearchParams({ container_module: "profile", nav_chain: UNFOLLOW_NAV_CHAIN, user_id: user.id });
    if (tokens.fbDtsg) {
      body.set("jazoest", jazoest(tokens.fbDtsg));
      body.set("fb_dtsg", tokens.fbDtsg);
    }
    const headers = { "content-type": "application/x-www-form-urlencoded" };
    if (tokens.revision) headers["x-instagram-ajax"] = tokens.revision;
    // Ön kontrol sürerken pencere kapatıldıysa işlem yapılmaz.
    if (destroyed) return { outcome: "cancelled" };
    recordUnfollowAttempt();
    let res = null;
    let error = null;
    try {
      res = await igFetch(`/api/v1/friendships/destroy/${encodeURIComponent(user.id)}/`, { method: "POST", headers, body: body.toString() });
      error = classifyResponse(res);
    } catch {
      error = igError("network", "errNetwork");
    }
    if (error?.kind === "session") return { outcome: "failed", reason: error.desc, stop: true };
    if (error && (error.kind === "blocked" || error.kind === "rate")) {
      blockUnfollows();
      return { outcome: "blocked", stop: true };
    }
    const status = res?.json?.friendship_status;
    if (!error && status && status.following === false && status.outgoing_request !== true) return { outcome: "unfollowed" };

    // 3) Yanıt kesin değilse gerçek durum ayrıca doğrulanır; 2xx tek başına asla başarı sayılmaz.
    let after = null;
    for (const delay of [randomBetween(1500, 3000), randomBetween(3000, 5000)]) {
      await pause(delay);
      try {
        after = await friendshipStatus(user);
      } catch {
        after = null;
      }
      if (!after || isUnfollowed(after)) break;
    }
    if (isUnfollowed(after)) return { outcome: "unfollowed" };
    if (after && after.following === true && !error) {
      blockUnfollows();
      return { outcome: "notApplied", stop: true };
    }
    if (error?.kind === "html") return { outcome: "html", stop: true };
    if (error) return { outcome: "failed", reason: error.desc };
    return { outcome: "failed", reason: { key: "unfUnknownResult" } };
  }

  function appendListChunk(animate) {
    const users = refs.listUsers || [];
    const start = refs.listShown || 0;
    if (!refs.list || start >= users.length) return;
    const chunk = users.slice(start, start + LIST_CHUNK);
    refs.list.append(...chunk.map((u, i) => userRow(u, "", start + i, animate, true)));
    refs.listShown = start + chunk.length;
  }

  function appendListRow() {
    const users = refs.listUsers || [];
    const index = refs.listShown || 0;
    if (!refs.list || index >= users.length) return;
    refs.list.append(userRow(users[index], "", index, false, true));
    refs.listShown = index + 1;
  }

  async function copyUsernames() {
    const users = visibleNonFollowers();
    if (!users.length) return;
    const text = users.map((u) => u.username).join("\n");
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = h("textarea", { style: "position:fixed;opacity:0;top:0;left:0" });
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      area.remove();
    }
    toast(ok ? t("copied", { count: formatNumber(users.length) }) : t("copyFail"), ok);
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function localDate() {
    const now = new Date();
    return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  }

  function downloadCsv() {
    const users = visibleNonFollowers();
    if (!users.length) return;
    const sep = t("csvSep");
    const lines = [t("csvHead").split("|").map(csvCell).join(sep)];
    for (const u of users) {
      lines.push(
        [u.username, u.full_name, profileUrl(u.username), u.is_private ? t("csvYes") : t("csvNo"), u.is_verified ? t("csvYes") : t("csvNo")]
          .map(csvCell)
          .join(sep),
      );
    }
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = h("a", { href: url, download: `${t("csvFile")}-${localDate()}.csv` });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast(t("csvDownloading"));
  }

  function toast(message, ok = true) {
    const root = rootEl();
    if (!root) return;
    root.querySelector(".tfk-toast")?.remove();
    const node = h("div", { class: "tfk-toast", role: "status" }, ok ? icon("check") : icon("info"), message);
    root.appendChild(node);
    setTimeout(() => node.remove(), 3500);
  }

  // Designed & Developed by Alihan Balkan
  function openInfo() {
    const root = rootEl();
    if (!root || modal) return;
    closeLangMenu();
    const safety = [1, 2, 3, 4, 5, 6].map((n) => [t(`safe${n}t`), t(`safe${n}d`)]);
    const closeBtn = h("button", { class: "tfk-iconbtn tfk-close-btn", title: t("close"), "aria-label": t("close"), onclick: closeModal }, icon("close"));
    const avatarInner = h("div", { class: "tfk-dev-av-in" }, devImage());
    const card = h(
      "div",
      { class: "tfk-modal-card", role: "dialog", "aria-modal": "true", "aria-label": t("infoBtn") },
      h("div", { class: "tfk-modal-top" }, closeBtn),
      h(
        "div",
        { class: "tfk-modal-scroll" },
        h("div", { class: "tfk-shield" }, icon("shield")),
        h("h3", { class: "tfk-h2" }, t("safeTitle")),
        h("p", { class: "tfk-sub" }, t("safeSub", { app: t("appName") })),
        h(
          "ul",
          { class: "tfk-safe" },
          safety.map(([title, desc], i) =>
            h(
              "li",
              { style: `--d:${80 + i * 60}ms` },
              h("div", { class: "tfk-safe-t" }, h("span", null, icon("check")), title),
              h("div", { class: "tfk-safe-d" }, desc),
            ),
          ),
        ),
        h("div", { class: "tfk-box tfk-info" }, t("rateInfo")),
        h("div", { class: "tfk-sec" }, t("howTitle")),
        h(
          "div",
          { class: "tfk-steps" },
          h("div", null, h("b", null, "1"), t("how1")),
          h("div", null, h("b", null, "2"), t("how2")),
          h("div", null, h("b", null, "3"), t("how3")),
        ),
        h("div", { class: "tfk-sec" }, t("devTitle")),
        h(
          "div",
          { class: "tfk-dev" },
          extLink({ class: "tfk-dev-av", href: DEV_URL, "aria-label": t("devProfile", { name: DEV_NAME }) }, avatarInner),
          h("div", { class: "tfk-dev-name" }, DEV_NAME),
          h("div", { class: "tfk-dev-role" }, t("devRole", { name: DEV_NAME })),
          extLink({ class: "tfk-btn tfk-primary", href: DEV_URL }, icon("ig"), `Instagram: @${DEV_HANDLE}`),
        ),
      ),
    );
    showModal(card, "info");
    closeBtn.focus();
    refreshDevPic(avatarInner);
  }

  // Geliştirici fotoğrafı: önce son bilinen güncel fotoğraf (yoksa kodun içindeki yedek) anında gösterilir.
  // Bilgi penceresi her sayfa oturumunda ilk açıldığında güncel profil fotoğrafı Instagram'dan bir kez sorulur;
  // yalnızca Instagram'ın kendi fotoğraf sunucularından (cdninstagram.com / fbcdn.net) gelen ve yüklenebilen adres kullanılır.
  function devPicHostOk(url) {
    try {
      const u = new URL(String(url || ""));
      return u.protocol === "https:" && /(^|\.)(cdninstagram\.com|fbcdn\.net)$/i.test(u.hostname);
    } catch {
      return false;
    }
  }

  function readDevPicCache() {
    try {
      const data = JSON.parse(localStorage.getItem(DEV_PIC_KEY) || "null");
      return data && devPicHostOk(data.url) ? String(data.url) : "";
    } catch {
      return "";
    }
  }

  function saveDevPicCache(url) {
    try {
      if (url) localStorage.setItem(DEV_PIC_KEY, JSON.stringify({ url, at: Date.now() }));
      else localStorage.removeItem(DEV_PIC_KEY);
    } catch {}
  }

  function refreshDevPic(container) {
    if (devPic) return;
    loadDevPic().then((url) => {
      if (!url || !container.isConnected) return;
      const img = container.querySelector("img");
      if (img) {
        if (img.getAttribute("src") !== url) img.src = url;
      } else {
        container.replaceChildren(devImage());
      }
    });
  }

  function loadDevPic() {
    if (devPic) return Promise.resolve(devPic);
    if (devPicRequest) return devPicRequest;
    if (Date.now() - devPicFailedAt < DEV_PIC_RETRY_MS) return Promise.resolve("");
    devPicRequest = (async () => {
      for (const source of [devPicFromProfile, devPicFromSearch, devPicFromPage]) {
        let url = "";
        try {
          url = await source();
        } catch (error) {
          // Oturum, sınırlama veya engel yanıtında başka kaynak denenmez; fotoğraf için ek istek atılmaz.
          if (["session", "rate", "blocked"].includes(error?.kind)) break;
        }
        if (url && (await preloadImage(url))) {
          devPic = url;
          saveDevPicCache(url);
          return url;
        }
      }
      devPicFailedAt = Date.now();
      return "";
    })().finally(() => {
      devPicRequest = null;
    });
    return devPicRequest;
  }

  async function devPicJson(url) {
    const res = await igFetch(url, null, false);
    const error = classifyResponse(res);
    if (error) throw error;
    return res.json;
  }

  function bestPic(user) {
    return [user?.hd_profile_pic_url_info?.url, user?.profile_pic_url_hd, user?.profile_pic_url].find(devPicHostOk) || "";
  }

  async function devPicFromProfile() {
    const json = await devPicJson(`/api/v1/users/web_profile_info/?username=${encodeURIComponent(DEV_HANDLE)}`);
    return bestPic(json?.data?.user);
  }

  async function devPicFromSearch() {
    const handle = DEV_HANDLE.toLowerCase();
    const json = await devPicJson(`/api/v1/web/search/topsearch/?context=blended&query=${encodeURIComponent(DEV_HANDLE)}&include_reel=false`);
    const match = (Array.isArray(json?.users) ? json.users : [])
      .map((entry) => entry?.user)
      .find((user) => String(user?.username || "").toLowerCase() === handle);
    if (!match) return "";
    const pk = String(match.pk_id || match.pk || match.id || "");
    if (pk) {
      try {
        const hd = bestPic((await devPicJson(`/api/v1/users/${encodeURIComponent(pk)}/info/`))?.user);
        if (hd) return hd;
      } catch {}
    }
    return bestPic(match);
  }

  function devPicFromPage() {
    const handle = DEV_HANDLE.toLowerCase();
    for (const img of document.querySelectorAll("img[alt]")) {
      if (img.closest(`#${APP_ID}`)) continue;
      const alt = String(img.getAttribute("alt") || "").toLowerCase();
      const src = String(img.currentSrc || img.src || "");
      if (alt.includes(handle) && /profil|profile/.test(alt) && devPicHostOk(src)) return src;
    }
    return "";
  }

  function preloadImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      const timer = setTimeout(() => resolve(false), 15000);
      img.onload = () => {
        clearTimeout(timer);
        resolve(img.naturalWidth > 0);
      };
      img.onerror = () => {
        clearTimeout(timer);
        resolve(false);
      };
      img.src = url;
    });
  }

  function devImage() {
    const img = h("img", { src: devPic || readDevPicCache() || DEV_PIC_EMBEDDED, alt: "", decoding: "async", draggable: "false", class: "tfk-loaded" });
    img.addEventListener("error", () => {
      const failed = img.getAttribute("src");
      if (failed === DEV_PIC_EMBEDDED) {
        img.replaceWith(h("span", null, "AB"));
        return;
      }
      // Süresi dolmuş fotoğraf bağlantısı: yedeğe dön, kayıtlı adresi unut ve güncelini bir kez daha sor.
      if (failed === devPic) devPic = "";
      if (failed === readDevPicCache()) saveDevPicCache("");
      img.src = DEV_PIC_EMBEDDED;
      if (!img.dataset.retried && img.parentElement) {
        img.dataset.retried = "1";
        refreshDevPic(img.parentElement);
      }
    });
    return img;
  }

  function showModal(card, kind) {
    modal = h(
      "div",
      {
        class: "tfk-modal",
        onclick: (event) => {
          if (event.target === modal) closeModal();
        },
      },
      card,
    );
    modalKind = kind;
    rootEl()?.appendChild(modal);
  }

  function closeModal() {
    if (!modal) return;
    modal.remove();
    modal = null;
    modalKind = "";
  }

  function openSettings() {
    const root = rootEl();
    if (!root || modal) return;
    closeLangMenu();
    const inputs = {};
    const errorBox = h("div", { class: "tfk-box tfk-error", role: "alert", hidden: true });
    const fieldNode = (field) => {
      const input = h("input", {
        type: "number",
        inputmode: "numeric",
        min: field.min,
        max: field.max,
        step: field.step,
        value: String(state.settings[field.key]),
        "aria-label": t(`f_${field.key}`),
        oninput: () => {
          input.removeAttribute("aria-invalid");
          errorBox.hidden = true;
        },
      });
      inputs[field.key] = input;
      return h(
        "label",
        { class: "tfk-set-field" },
        h("span", null, t(`f_${field.key}`)),
        h("div", { class: "tfk-set-input" }, input, h("em", null, t(field.unit))),
        field.hint && h("small", null, t(field.hint)),
      );
    };
    const group = (name) => SETTING_FIELDS.filter((field) => field.group === name).map(fieldNode);
    const readValues = () =>
      Object.fromEntries(SETTING_FIELDS.map((field) => [field.key, Number(String(inputs[field.key].value).trim() === "" ? NaN : inputs[field.key].value)]));
    const save = () => {
      const values = readValues();
      const problem = settingError(values);
      if (problem) {
        const target = inputs[problem.field] || inputs.delayMax;
        target.setAttribute("aria-invalid", "true");
        target.focus();
        errorBox.textContent = msg(problem);
        errorBox.hidden = false;
        return;
      }
      const speedChanged = SETTING_FIELDS.some((field) => field.group === "speed" && values[field.key] !== state.settings[field.key]);
      state.settings = values;
      saveSettings();
      if (speedChanged) {
        state.speed = "custom";
        saveSpeed();
      }
      closeModal();
      if (state.phase === "idle") render();
      updateUnfollowStatus();
      toast(t("setSaved"));
    };
    const reset = () => {
      const defaults = defaultSettings();
      for (const field of SETTING_FIELDS) {
        inputs[field.key].value = String(defaults[field.key]);
        inputs[field.key].removeAttribute("aria-invalid");
      }
      errorBox.hidden = true;
      toast(t("setResetDone"));
    };
    const closeBtn = h("button", { class: "tfk-iconbtn tfk-close-btn", title: t("close"), "aria-label": t("close"), onclick: closeModal }, icon("close"));
    const card = h(
      "div",
      { class: "tfk-modal-card", role: "dialog", "aria-modal": "true", "aria-label": t("setTitle") },
      h("div", { class: "tfk-modal-top" }, closeBtn),
      h(
        "form",
        {
          class: "tfk-modal-scroll",
          novalidate: true,
          onsubmit: (event) => {
            event.preventDefault();
            save();
          },
        },
        h("div", { class: "tfk-shield" }, icon("sliders")),
        h("h3", { class: "tfk-h2" }, t("setTitle")),
        h("p", { class: "tfk-sub" }, t("setSub")),
        running && h("div", { class: "tfk-box tfk-info" }, t("setRunningNote")),
        h("div", { class: "tfk-sec" }, t("setSpeedSec")),
        h("p", { class: "tfk-set-note" }, t("setSpeedNote")),
        h("div", { class: "tfk-set-grid" }, group("speed")),
        h("div", { class: "tfk-sec" }, t("setUnfSec")),
        h("p", { class: "tfk-set-note" }, t("setUnfNote")),
        h("div", { class: "tfk-set-grid" }, group("unfollow")),
        h("div", { class: "tfk-sec" }, t("setGeneralSec")),
        h("div", { class: "tfk-set-grid" }, group("general")),
        errorBox,
        h(
          "div",
          { class: "tfk-actions" },
          h("button", { type: "button", class: "tfk-btn tfk-tone-green", onclick: reset }, icon("refresh"), t("setReset")),
          h("button", { type: "submit", class: "tfk-btn tfk-primary" }, icon("check"), t("setSave")),
        ),
      ),
    );
    showModal(card, "settings");
    closeBtn.focus();
  }

  function onKeyDown(event) {
    if (event.key !== "Escape") return;
    if (closeLangMenu()) {
      event.stopPropagation();
      return;
    }
    if (modal) {
      event.stopPropagation();
      closeModal();
    }
  }

  function startCountdown() {
    if (countdownTimer) return;
    countdownTimer = setInterval(updateRunning, 1000);
  }

  function stopCountdown() {
    if (!countdownTimer) return;
    clearInterval(countdownTimer);
    countdownTimer = null;
  }

  function onBeforeUnload(event) {
    if (!running) return;
    saveCheckpoint();
    event.preventDefault();
    event.returnValue = "";
  }

  function closePanel() {
    if (running && !confirm(t("closeConfirm"))) return;
    destroy();
  }

  function destroy() {
    if (destroyed) return;
    if (running) saveCheckpoint();
    destroyed = true;
    state.cancelled = true;
    wakeAll();
    if (activeController) activeController.abort();
    stopCountdown();
    document.removeEventListener("visibilitychange", updateRunning);
    document.removeEventListener("keydown", onKeyDown, true);
    document.removeEventListener("pointerdown", onDocPointerDown, true);
    window.removeEventListener("beforeunload", onBeforeUnload);
    window.removeEventListener("resize", onResize);
    window.removeEventListener(CLEANUP_EVENT, destroy);
    rootEl()?.remove();
    document.getElementById(STYLE_ID)?.remove();
  }

  window.addEventListener(CLEANUP_EVENT, destroy);
  window.addEventListener("beforeunload", onBeforeUnload);
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", updateRunning);
  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("pointerdown", onDocPointerDown, true);
  mount();
  render();
})();
