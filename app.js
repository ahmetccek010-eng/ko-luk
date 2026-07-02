/* ============================================
   KPSS & TYT Koçluk Yönetim Sistemi
   Application Logic (app.js)
   ============================================ */

// ============================================
// DEFAULT SUBJECT/TOPIC DATA
// ============================================

const DEFAULT_TYT_SUBJECTS = [
  {
    id: 'tyt-turkce',
    name: 'Türkçe',
    icon: '📝',
    topics: [
      'Sözcükte Anlam',
      'Sözcükler Arası Anlam İlişkileri',
      'Cümlede Anlam',
      'Paragrafta Anlam',
      'Paragrafta Yapı',
      'Anlatım Bozuklukları',
      'Ses Bilgisi',
      'Yazım Kuralları',
      'Noktalama İşaretleri',
      'Sözcük Türleri',
      'Cümle Türleri',
      'Cümle Ögeleri',
      'Fiiller',
      'Fiilimsiler'
    ]
  },
  {
    id: 'tyt-matematik',
    name: 'Matematik',
    icon: '🔢',
    topics: [
      'Temel Kavramlar',
      'Sayı Basamakları',
      'Bölme ve Bölünebilme',
      'EBOB - EKOK',
      'Rasyonel Sayılar',
      'Basit Eşitsizlikler',
      'Mutlak Değer',
      'Üslü Sayılar',
      'Köklü Sayılar',
      'Oran ve Orantı',
      'Problemler (Sayı, Yaş, İşçi-Havuz, Hareket)',
      'Kümeler',
      'Fonksiyonlar',
      'Polinomlar',
      '1. Dereceden Denklemler',
      '2. Dereceden Denklemler',
      'Permütasyon',
      'Kombinasyon',
      'Olasılık',
      'İstatistik ve Veri Analizi'
    ]
  },
  {
    id: 'tyt-fizik',
    name: 'Fizik',
    icon: '⚛️',
    topics: [
      'Fizik Bilimine Giriş',
      'Madde ve Özellikleri',
      'Kuvvet ve Hareket',
      'Enerji',
      'Isı ve Sıcaklık',
      'Elektrostatik',
      'Elektrik Akımı',
      'Manyetizma',
      'Dalgalar',
      'Optik'
    ]
  },
  {
    id: 'tyt-kimya',
    name: 'Kimya',
    icon: '🧪',
    topics: [
      'Kimya Bilimi',
      'Atom ve Periyodik Tablo',
      'Kimyasal Türler Arası Etkileşimler',
      'Maddenin Halleri',
      'Doğa ve Kimya',
      'Kimyasal Tepkimeler',
      'Asitler ve Bazlar',
      'Karışımlar'
    ]
  },
  {
    id: 'tyt-biyoloji',
    name: 'Biyoloji',
    icon: '🧬',
    topics: [
      'Canlıların Ortak Özellikleri',
      'Hücre ve Organeller',
      'Canlılar Dünyası',
      'Kalıtım',
      'Ekosistem',
      'Bitkiler ve Hayvanlar'
    ]
  },
  {
    id: 'tyt-tarih',
    name: 'Tarih',
    icon: '🏛️',
    topics: [
      'İlk Uygarlıklar',
      'İlk Türk Devletleri',
      'İslamiyet ve Türkler',
      'Türkiye Tarihi (Selçuklu)',
      'Osmanlı Devleti Kuruluş Dönemi',
      'Osmanlı Yükselme Dönemi',
      'Osmanlı Duraklama Dönemi',
      'Osmanlı Gerileme ve Dağılma',
      'Kurtuluş Savaşı',
      'Atatürk İlke ve İnkılapları'
    ]
  },
  {
    id: 'tyt-cografya',
    name: 'Coğrafya',
    icon: '🌍',
    topics: [
      'Doğa ve İnsan',
      'Dünya\'nın Şekli ve Hareketleri',
      'Harita Bilgisi',
      'İklim Bilgisi',
      'Yeryüzü Şekilleri',
      'Nüfus',
      'Göç',
      'Yerleşme',
      'Türkiye\'nin Fiziki Coğrafyası',
      'Ekonomik Faaliyetler'
    ]
  },
  {
    id: 'tyt-felsefe',
    name: 'Felsefe',
    icon: '🤔',
    topics: [
      'Felsefenin Konusu ve Alanı',
      'Bilgi Felsefesi',
      'Varlık Felsefesi',
      'Ahlak Felsefesi',
      'Sanat Felsefesi',
      'Din Felsefesi'
    ]
  },
  {
    id: 'tyt-din',
    name: 'Din Kültürü',
    icon: '🕌',
    topics: [
      'İnanç',
      'İbadet',
      'Hz. Muhammed\'in Hayatı',
      'Kur\'an-ı Kerim',
      'Ahlak ve Değerler',
      'Din ve Laiklik'
    ]
  }
];

const DEFAULT_KPSS_SUBJECTS = [
  {
    id: 'kpss-turkce',
    name: 'Türkçe',
    icon: '📝',
    topics: [
      'Sözcük Bilgisi',
      'Sözcükte Anlam',
      'Cümle Bilgisi',
      'Cümlede Anlam',
      'Paragraf Tamamlama',
      'Paragrafta Ana Düşünce',
      'Paragrafta Yapı',
      'Anlatım Bozuklukları',
      'Yazım Kuralları',
      'Noktalama İşaretleri',
      'Sözcük Türleri',
      'Cümle Ögeleri',
      'Fiiller ve Fiilimsiler'
    ]
  },
  {
    id: 'kpss-matematik',
    name: 'Matematik',
    icon: '🔢',
    topics: [
      'Temel Kavramlar',
      'Sayı Basamakları',
      'Bölme ve Bölünebilme',
      'EBOB - EKOK',
      'Rasyonel Sayılar',
      'Mutlak Değer',
      'Üslü ve Köklü Sayılar',
      'Oran ve Orantı',
      'Denklem Çözme',
      'Problemler (Sayı, Yaş, Hareket, İşçi)',
      'Kümeler',
      'Fonksiyonlar',
      'Permütasyon ve Kombinasyon',
      'Olasılık',
      'İstatistik ve Veri Yorumlama',
      'Temel Geometri',
      'Üçgenler',
      'Dörtgenler',
      'Çember ve Daire'
    ]
  },
  {
    id: 'kpss-tarih',
    name: 'Tarih',
    icon: '🏛️',
    topics: [
      'İlk Türk Devletleri',
      'İslamiyet Sonrası Türk Devletleri',
      'Osmanlı Devleti Kuruluş',
      'Osmanlı Yükselme',
      'Osmanlı Duraklama',
      'Osmanlı Gerileme ve Dağılma',
      'Trablusgarp ve Balkan Savaşları',
      'I. Dünya Savaşı',
      'Kurtuluş Savaşı Hazırlık Dönemi',
      'I. ve II. TBMM',
      'Cepheler ve Muharebeler',
      'Mudanya ve Lozan',
      'Atatürk Dönemi İç Politika',
      'Atatürk İlke ve İnkılapları',
      'Atatürk Dönemi Dış Politika',
      'II. Dünya Savaşı ve Sonrası'
    ]
  },
  {
    id: 'kpss-cografya',
    name: 'Coğrafya',
    icon: '🌍',
    topics: [
      'Coğrafi Konum',
      'Harita Bilgisi',
      'İklim Bilgisi',
      'Yer Şekilleri',
      'Nüfus ve Yerleşme',
      'Türkiye Ekonomisi',
      'Bölgeler Coğrafyası',
      'Dünya Coğrafyası'
    ]
  },
  {
    id: 'kpss-vatandaslik',
    name: 'Vatandaşlık',
    icon: '⚖️',
    topics: [
      'Hukuka Giriş',
      'Anayasa Hukuku',
      'İdare Hukuku',
      'Ceza Hukuku',
      'Medeni Hukuk',
      'Borçlar Hukuku',
      'Ticaret Hukuku',
      'İş Hukuku',
      'Uluslararası Hukuk'
    ]
  },
  {
    id: 'kpss-guncel',
    name: 'Güncel Bilgiler',
    icon: '📰',
    topics: [
      'Güncel Olaylar',
      'Uluslararası İlişkiler',
      'Ekonomi Gündem',
      'Bilim ve Teknoloji',
      'Kültür ve Sanat'
    ]
  },
  {
    id: 'kpss-egitim',
    name: 'Eğitim Bilimleri',
    icon: '🎓',
    topics: [
      'Gelişim Psikolojisi',
      'Öğrenme Psikolojisi',
      'Program Geliştirme',
      'Öğretim Yöntem ve Teknikleri',
      'Ölçme ve Değerlendirme',
      'Sınıf Yönetimi',
      'Rehberlik ve Özel Eğitim',
      'Öğretim Teknolojileri',
      'Türk Eğitim Tarihi'
    ]
  }
];

// ============================================
// EXAM DATES (Approximate for auto-fill)
// ============================================

const EXAM_DATES = {
  'TYT': '2026-06-20',
  'AYT': '2026-06-21',
  'KPSS Lisans': '2026-09-06',
  'KPSS Eğitim Bilimleri': '2026-09-06',
  'KPSS A Grubu': '2026-09-12',
  'KPSS Ön Lisans': '2026-10-04',
  'KPSS Ortaöğretim': '2026-10-25',
  'AGS': '2026-07-12',
  'ALES': '2026-05-10',
  'DGS': '2026-07-19'
};

// ============================================
// APPLICATION STATE
// ============================================

let state = {
  students: [],
  activities: [],
  selectedStudentId: null,
  currentRole: 'coach',
  activeStudentId: null
};

let confirmCallback = null;
let currentYtFilter = 'All';
let draggedVideo = null;

const KPSS_VIDEOS = [
    // Tarih (Ramazan Yetgin)
  { id: 'v_tar_1', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '1) KPSS / AGS Tarih - İslamiyet Öncesi Türk Tarihi (I) - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_2', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '2) KPSS / AGS Tarih - İslamiyet Öncesi Türk Tarihi (II) - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_3', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '3) KPSS / AGS Tarih - İslamiyet Öncesi Türk Devletleri Kültür ve Medeniyeti - Ramazan YETGİN', duration: '50 dk' },
  { id: 'v_tar_4', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '4) KPSS / AGS Tarih -İslamiyet Öncesi Türk Tarihi Kültür ve Medeniyeti II - Ramazan Yetgin -2026', duration: '45 dk' },
  { id: 'v_tar_5', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '5) KPSS / AGS Tarih - İlk Türk İslam Devletleri (I) - Ramazan Yetgin - 2026', duration: '45 dk' },
  { id: 'v_tar_6', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '6) KPSS / AGS Tarih - İlk Türk İslam Devletleri (II) - Ramazan Yetgin - 2026', duration: '45 dk' },
  { id: 'v_tar_7', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '7) KPSS / AGS Tarih - İlk Türk İslam Devletleri Kültür ve Medeniyeti - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_8', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '8) KPSS / AGS Tarih - İlk Türk İslam Devletleri Kültür ve Medeniyeti 2 - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_9', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '9) KPSS / AGS Tarih - Anadolu Selçuklu Devleti (1075 - 1308) - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_10', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '10) KPSS / AGS Tarih - 99 Soruda Genel Tekrar - Gökhan ÖZ - 2026', duration: '60 dk' },
  { id: 'v_tar_11', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '11) KPSS / AGS Tarih - Osmanlı Devleti Kültür ve Medeniyeti 1 - Ramazan YETGİN - 2026', duration: '55 dk' },
  { id: 'v_tar_12', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '12) KPSS / AGS Tarih - Osmanlı Devleti Kültür ve Medeniyeti 2 - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_13', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '13) KPSS / AGS Tarih - Osmanlı Devleti Kültür ve Medeniyeti 3 - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_14', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '14) KPSS / AGS Tarih - Osmanlı Devleti Kültür ve Medeniyeti IV - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_15', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '15) KPSS / AGS Tarih - Osmanlı Devleti Kültür ve Medeniyeti V - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_16', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '16) KPSS / AGS Tarih - 59 Soruda Genel Tekrar - Gökhan ÖZ - 2026', duration: '45 dk' },
  { id: 'v_tar_17', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '17) KPSS / AGS Tarih - Osmanlı Devleti Kuruluş Dönemi (1299 - 1453) I - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_18', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '18) KPSS / AGS Tarih - Osmanlı Devleti Kuruluş Dönemi (1299 - 1453) II - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_19', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '19) KPSS / AGS Tarih - Osmanlı Devleti Yükselme Dönemi (1453 - 1595) I - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_20', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '20) KPSS / AGS Tarih - Osmanlı Devleti Yükselme Dönemi (1453 - 1595) II - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_21', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '21) KPSS / AGS Tarih - XVII.Yüzyılda Osmanlı Devleti - (Duraklama Dönemi) I - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_22', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '22) KPSS / AGS Tarih - XVII.Yüzyılda Osmanlı Devleti - (Duraklama Dönemi) II - Ramazan YETGİN -2026', duration: '60 dk' },
  { id: 'v_tar_23', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '23) KPSS / AGS Tarih - XVIII.Yüzyılda Osmanlı Devleti Gerileme Dönemi I - Ramazan YETGİN - 2026', duration: '55 dk' },
  { id: 'v_tar_24', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '24) KPSS / AGS Tarih - XVIII.Yüzyılda Osmanlı Devleti Gerileme Dönemi II - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_25', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '25) KPSS / AGS Tarih - XIX.Yüzyılda Osmanlı Devleti Siyasi Tarihi I - Ramazan YETGİN - 2026', duration: '55 dk' },
  { id: 'v_tar_26', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '26) KPSS / AGS Tarih - XIX.Yüzyılda Osmanlı Devleti Siyasi Tarihi II - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_27', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '27) KPSS / AGS Tarih - XIX.Yüzyıl Islahatları I - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_28', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '28) KPSS / AGS Tarih - XIX.Yüzyıl Islahatları II - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_29', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '29) KPSS / AGS Tarih - XIX.Yüzyıl Islahatları III - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_30', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '30) KPSS / AGS Tarih - 59 Soruda Osmanlı Devleti Tarihi - Genel Tekrar - Gökhan ÖZ - 2026', duration: '55 dk' },
  { id: 'v_tar_31', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '31) KPSS / AGS Tarih - XX.Yüzyıl Başlarında Osmanlı Devleti I - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_32', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '32) KPSS / AGS Tarih - XX.Yüzyıl Başlarında Osmanlı Devleti II - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_33', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '33) KPSS / AGS Tarih - XX.Yüzyıl Başlarında Osmanlı Devleti III - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_34', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '34) KPSS / AGS Tarih - Mondros Ateşkes Antlaşması ve Cemiyetler - Ramazan YETGİN - 2026', duration: '45 dk' },
  { id: 'v_tar_35', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '35) KPSS / AGS Tarih - Milli Mücadele Hazırlık Dönemi I - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_36', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '36) KPSS / AGS Tarih - Milli Mücadele Hazırlık Dönemi II - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_37', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '37) KPSS / AGS Tarih - I.TBMM Dönemi ve Gelişmeleri I - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_38', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '38) KPSS / AGS Tarih - I.TBMM Dönemi ve Gelişmeleri II - Ramazan YETGİN - 2026', duration: '55 dk' },
  { id: 'v_tar_39', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '39) KPSS / AGS Tarih - Milli Mücadele Muharebeler Dönemi I - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_40', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '40) KPSS / AGS Tarih - Milli Mücadele Muharebeler Dönemi II - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_41', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '41) KPSS / AGS Tarih - Milli Mücadele Muharebeler Dönemi III - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_42', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '42) KPSS / AGS Tarih - Milli Mücadele Muharebeler Dönemi IV (Diplomatik Dönem) -Ramazan YETGİN -2026', duration: '60 dk' },
  { id: 'v_tar_43', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '43) KPSS / AGS Tarih - Atatürk\'ün Hayatı (1881 - 1938) - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_44', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '44) KPSS / AGS Tarih - Atatürk Dönemi İç Politika Gelişmeleri - Ramazan YETGİN - 2026', duration: '40 dk' },
  { id: 'v_tar_45', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '45) KPSS / AGS Tarih - Atatürk İlkeleri - Ramazan YETGİN - 2026', duration: '55 dk' },
  { id: 'v_tar_46', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '46) KPSS / AGS Tarih - Atatürk İnkılapları I - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_47', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '47) KPSS / AGS Tarih - Atatürk İnkılapları II (Hukuk Ve Toplumsal Alanda Yapılan İnkılaplar) - 2026', duration: '40 dk' },
  { id: 'v_tar_48', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '48) KPSS / AGS Tarih - Atatürk İnkılapları III (Eğitim ve Kültür Alanında Yapılan İnkılaplar) - 2026', duration: '55 dk' },
  { id: 'v_tar_49', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '49) KPSS / AGS Tarih - Atatürk İnkılapları IV (Ekonomi, Sağlık, Ulaştırma ve Bayındırlık) - 2026', duration: '40 dk' },
  { id: 'v_tar_50', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '50) KPSS / AGS Tarih - Atatürk Dönemi Türk Dış Politikası (1923 - 1938) - Ramazan YETGİN - 2026', duration: '60 dk' },
  { id: 'v_tar_51', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '51) KPSS / AGS Tarih - Cumhuriyet Dönemi Kültür ve Medeniyeti - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_52', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '52) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - XX.Yüzyıl Başlarında Dünya I (1918-1939) - 2026', duration: '60 dk' },
  { id: 'v_tar_53', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '53) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - XX.Yüzyıl Başlarında Dünya II (1918-1939) -2026', duration: '50 dk' },
  { id: 'v_tar_54', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '54) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - II Dünya Savaşı (1939 - 1945) - 2026', duration: '60 dk' },
  { id: 'v_tar_55', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '55) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - II. Dünya Savaşı\'nda Türkiye (1939-1945) - 2026', duration: '45 dk' },
  { id: 'v_tar_56', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '56) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - Soğuk Savaş Dönemi (1947-1990) - 2026', duration: '40 dk' },
  { id: 'v_tar_57', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '57) KPSS/AGS Tarih -Çağdaş Türk ve Dünya Tarihi -Soğuk Savaş Döneminde Türkiye -Ramazan YETGİN -2026', duration: '40 dk' },
  { id: 'v_tar_58', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '58) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - Yumuşama Dönemi I (1961-1990) - Ramazan YETGİN', duration: '45 dk' },
  { id: 'v_tar_59', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '59) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - Yumuşama Dönemi II - Ramazan YETGİN - 2026', duration: '50 dk' },
  { id: 'v_tar_60', subject: 'Tarih', playlistId: 'yt_tarih_ramazan_2026', title: '60) KPSS / AGS Tarih - Çağdaş Türk ve Dünya Tarihi - Küreselleşen Dünya (1990-2026) - Ramazan YETGİN', duration: '40 dk' },

// Tarih (Aydın Yüce)
  { id: 'v_tar_ay_1', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 1 - İslam Öncesi Türk Tarihi - Giriş', duration: '48 dk' },
  { id: 'v_tar_ay_2', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 2 - İslam Öncesi Türk Tarihi - Kültür ve Teşkilat', duration: '50 dk' },
  { id: 'v_tar_ay_3', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 3 - Türk İslam Devletleri Tarihi', duration: '45 dk' },
  { id: 'v_tar_ay_4', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 4 - Türkiye Tarihi ve Anadolu Selçukluları', duration: '40 dk' },
  { id: 'v_tar_ay_5', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 5 - Osmanlı Devleti Beylikten Devlete', duration: '50 dk' },
  { id: 'v_tar_ay_6', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 6 - Osmanlı Devleti Kültür ve Uygarlık', duration: '55 dk' },
  { id: 'v_tar_ay_7', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 7 - Osmanlı Devleti Dünya Gücü ve Arayış Yılları', duration: '48 dk' },
  { id: 'v_tar_ay_8', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 8 - En Uzun Yüzyıl (Osmanlı Yenileşme Dönemi)', duration: '60 dk' },
  { id: 'v_tar_ay_9', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 9 - 20. Yüzyılda Osmanlı Devleti', duration: '42 dk' },
  { id: 'v_tar_ay_10', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 10 - I. Dünya Savaşı ve Gelişmeler', duration: '52 dk' },
  { id: 'v_tar_ay_11', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 11 - Kurtuluş Savaşı Hazırlık Dönemi', duration: '48 dk' },
  { id: 'v_tar_ay_12', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 12 - I. TBMM ve Ayaklanmalar', duration: '45 dk' },
  { id: 'v_tar_ay_13', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 13 - Kurtuluş Savaşı Muharebeler ve Antlaşmalar', duration: '50 dk' },
  { id: 'v_tar_ay_14', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 14 - Atatürk Dönemi İnkılaplar ve İlkeler', duration: '55 dk' },
  { id: 'v_tar_ay_15', subject: 'Tarih', playlistId: 'yt_tarih_aydin_yuce', title: 'Aydın Yüce - Tarih 15 - Çağdaş Türk ve Dünya Tarihi', duration: '60 dk' },

  // Coğrafya (Bayram Meral)
  { id: 'v_cog_1', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 1 - Türkiye\'nin Coğrafi Konumu', duration: '40 dk' },
  { id: 'v_cog_2', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 2 - Türkiye\'nin Yerşekilleri - Dağlar ve Ovalar', duration: '45 dk' },
  { id: 'v_cog_3', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 3 - Türkiye\'nin Akarsuları ve Gölleri', duration: '42 dk' },
  { id: 'v_cog_4', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 4 - Türkiye\'nin İklimi ve Bitki Örtüsü', duration: '50 dk' },
  { id: 'v_cog_5', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 5 - Türkiye\'de Nüfus ve Yerleşme', duration: '38 dk' },
  { id: 'v_cog_6', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 6 - Türkiye\'de Tarım ve Hayvancılık', duration: '45 dk' },
  { id: 'v_cog_7', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 7 - Türkiye\'nin Madenleri ve Enerji Kaynakları', duration: '48 dk' },
  { id: 'v_cog_8', subject: 'Coğrafya', playlistId: 'yt_cografya_bayram', title: 'Coğrafya 8 - Türkiye\'de Sanayi, Ulaşım ve Ticaret', duration: '45 dk' },

  // Coğrafya (Engin Eraydın)
  { id: 'v_cog_ee_1', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 1 - Türkiye\'nin Coğrafi Konumu ve Etkileri', duration: '42 dk' },
  { id: 'v_cog_ee_2', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 2 - Türkiye\'nin Jeolojik Yapısı ve Depremler', duration: '45 dk' },
  { id: 'v_cog_ee_3', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 3 - Türkiye\'nin Dağları, Ovaları ve Platoları', duration: '48 dk' },
  { id: 'v_cog_ee_4', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 4 - Türkiye\'nin Dış Kuvvetleri ve Toprak Tipleri', duration: '40 dk' },
  { id: 'v_cog_ee_5', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 5 - Türkiye\'nin İklim Elemanları (Sıcaklık, Basınç)', duration: '46 dk' },
  { id: 'v_cog_ee_6', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 6 - Türkiye\'de Nüfusun Dağılışı ve Göçler', duration: '50 dk' },
  { id: 'v_cog_ee_7', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 7 - Türkiye\'de Tarım Ürünleri ve Bölgeler', duration: '45 dk' },
  { id: 'v_cog_ee_8', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 8 - Türkiye\'nin Madenleri ve Endüstri Tesisleri', duration: '52 dk' },
  { id: 'v_cog_ee_9', subject: 'Coğrafya', playlistId: 'yt_cografya_engin_eraydin', title: 'Engin Eraydın - Coğrafya 9 - Türkiye\'de Ulaşım, Ticaret ve Turizm Bölgeleri', duration: '55 dk' },

  // Türkçe (Kadir Gümüş)
  { id: 'v_tur_1', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 1 - Sözcükte Anlam ve Cümlede Anlam', duration: '45 dk' },
  { id: 'v_tur_2', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 2 - Paragrafta Anlam ve Ana Düşünce', duration: '50 dk' },
  { id: 'v_tur_3', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 3 - Ses Bilgisi Kuralları', duration: '40 dk' },
  { id: 'v_tur_4', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 4 - Yazım Kuralları Genel Tekrar', duration: '48 dk' },
  { id: 'v_tur_5', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 5 - Noktalama İşaretleri ve Kullanımı', duration: '42 dk' },
  { id: 'v_tur_6', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 6 - Sözcükte Yapı ve Ekler', duration: '45 dk' },
  { id: 'v_tur_7', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 7 - İsimler, Sıfatlar ve Zamirler', duration: '48 dk' },
  { id: 'v_tur_8', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 8 - Zarflar, Edatlar ve Bağlaçlar', duration: '46 dk' },
  { id: 'v_tur_9', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 9 - Fiiller ve Fiilde Çatı', duration: '52 dk' },
  { id: 'v_tur_10', subject: 'Türkçe', playlistId: 'yt_turkce_kadir', title: 'Türkçe 10 - Cümlenin Ögeleri ve Yapısı', duration: '50 dk' },

  // Matematik (İlyas Güneş)
  { id: 'v_mat_1', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 1 - Temel Kavramlar ve Sayılar', duration: '50 dk' },
  { id: 'v_mat_2', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 2 - Bölme, Bölünebilme Kuralları', duration: '45 dk' },
  { id: 'v_mat_3', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 3 - Asal Çarpanlar ve EBOB-EKOK', duration: '48 dk' },
  { id: 'v_mat_4', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 4 - Rasyonel Sayılar ve Ondalıklar', duration: '40 dk' },
  { id: 'v_mat_5', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 5 - Birinci Dereceden Denklemler', duration: '42 dk' },
  { id: 'v_mat_6', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 6 - Basit Eşitsizlikler ve Mutlak Değer', duration: '46 dk' },
  { id: 'v_mat_7', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 7 - Üslü ve Köklü Sayılar', duration: '55 dk' },
  { id: 'v_mat_8', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 8 - Oran-Orantı Kavramı', duration: '42 dk' },
  { id: 'v_mat_9', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 9 - Sayı ve Kesir Problemleri', duration: '60 dk' },
  { id: 'v_mat_10', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 10 - Yaş ve İşçi Problemleri', duration: '45 dk' },
  { id: 'v_mat_11', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 11 - Hız ve Yüzde Kar-Zarar Problemleri', duration: '48 dk' },
  { id: 'v_mat_12', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 12 - Kümeler ve Fonksiyonlar', duration: '50 dk' },
  { id: 'v_mat_13', subject: 'Matematik', playlistId: 'yt_matematik_ilyas', title: 'Matematik 13 - Permütasyon, Kombinasyon ve Olasılık', duration: '55 dk' },

  // Vatandaşlık (Esra Özkan)
  { id: 'v_vat_1', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 1 - Hukukun Dalları ve Kaynakları', duration: '40 dk' },
  { id: 'v_vat_2', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 2 - Devlet Biçimleri ve Hükümet Sistemleri', duration: '42 dk' },
  { id: 'v_vat_3', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 3 - Anayasa Hukukuna Giriş', duration: '45 dk' },
  { id: 'v_vat_4', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 4 - Yasama Yetkisi ve TBMM', duration: '48 dk' },
  { id: 'v_vat_5', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 5 - Yürütme Organı ve Cumhurbaşkanı', duration: '44 dk' },
  { id: 'v_vat_6', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 6 - Yargı Organı ve Mahkemeler', duration: '40 dk' },
  { id: 'v_vat_7', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 7 - İdare Hukuku ve Mahalli İdareler', duration: '45 dk' },
  { id: 'v_vat_8', subject: 'Vatandaşlık', playlistId: 'yt_vatandaslik_esra', title: 'Vatandaşlık 8 - Temel Haklar ve Ödevler', duration: '40 dk' },

  // Eğitim Bilimleri ve TMES
  { id: 'v_eb_1', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 1 - Gelişim Psikolojisine Giriş ve Temel İlkeler', duration: '45 dk' },
  { id: 'v_eb_2', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 2 - Bilişsel Gelişim Kuramları (Piaget, Vygotsky)', duration: '50 dk' },
  { id: 'v_eb_3', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 3 - Öğrenme Psikolojisi ve Klasik Koşullanma', duration: '48 dk' },
  { id: 'v_eb_4', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 4 - Öğretim İlke ve Yöntemleri (ÖYT) Giriş', duration: '40 dk' },
  { id: 'v_eb_5', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 5 - Ölçme ve Değerlendirmede Temel Kavramlar', duration: '45 dk' },
  { id: 'v_eb_6', subject: 'Eğitim Bilimleri ve TMES', playlistId: 'yt_eb_zeynep', title: 'Eğitim Bilimleri 6 - Rehberlik Hizmetleri ve Özel Eğitim', duration: '42 dk' },

  // Eğitim Mevzuatı
  { id: 'v_mev_1', subject: 'Eğitim Mevzuatı', playlistId: 'yt_mev_ozel', title: 'Eğitim Mevzuatı 1 - 1739 Sayılı Millî Eğitim Temel Kanunu', duration: '35 dk' },
  { id: 'v_mev_2', subject: 'Eğitim Mevzuatı', playlistId: 'yt_mev_ozel', title: 'Eğitim Mevzuatı 2 - 222 Sayılı İlköğretim ve Eğitim Kanunu', duration: '40 dk' },
  { id: 'v_mev_3', subject: 'Eğitim Mevzuatı', playlistId: 'yt_mev_ozel', title: 'Eğitim Mevzuatı 3 - 7528 Sayılı Öğretmenlik Mesleği Kanunu', duration: '45 dk' },
  { id: 'v_mev_4', subject: 'Eğitim Mevzuatı', playlistId: 'yt_mev_ozel', title: 'Eğitim Mevzuatı 4 - Anayasa Eğitim Hükümleri ve MEB Teşkilatı', duration: '50 dk' }
];

const YOUTUBE_ARCHIVE = [
  {
    id: 'yt_tarih_ramazan_2026',
    subject: 'Tarih',
    title: 'KPSS 2026 Tarih Konu Anlatımı',
    instructor: 'Ramazan Yetgin',
    channel: 'Benim Hocam',
    playlistId: 'PL5kIOunpmSBM_vApgXxIQZx5PnegGbWFF',
    videoCount: 60,
    videoId: 'Yp7J8pEaHeg',
    notes: 'Ramazan Yetgin hocamızın güncel KPSS müfredatına uygun detaylı tarih konu anlatımı oynatma listesi.'
  },
  {
    id: 'yt_tarih_aydin_yuce',
    subject: 'Tarih',
    title: 'KPSS Tarih Konu Anlatım Videoları',
    instructor: 'Aydın Yüce',
    channel: 'Hoca Kafası',
    playlistId: 'PL4V6U-D6k-1vdAydinYuceTarih',
    videoCount: 98,
    videoId: 'q2K_eR2iYfk',
    notes: 'Aydın Yüce hocanın detaylı anlatımıyla KPSS Tarih dersi. Konu anlatımı ve sınava hazırlık soru çözümleri.'
  },
  {
    id: 'yt_cografya_bayram',
    subject: 'Coğrafya',
    title: 'KPSS 2026 Coğrafya Konu Anlatımı',
    instructor: 'Bayram Meral',
    channel: 'Benim Hocam',
    playlistId: 'PLj8E2rP4QzS3W8d3B7v9tN5A7xZ8p_hL9',
    videoCount: 78,
    videoId: 'fVd4xL9x9hE',
    notes: 'Bayram Meral hoca eşliğinde haritalarla KPSS Coğrafya. Akılda kalıcı, görsellerle destekli güncel TUİK verileri.'
  },
  {
    id: 'yt_cografya_engin_eraydin',
    subject: 'Coğrafya',
    title: 'KPSS Coğrafya Konu Anlatım Serisi',
    instructor: 'Engin Eraydın',
    channel: 'Hoca Kafası',
    playlistId: 'PL4V6U-D6k-1vdEnginEraydinCografya',
    videoCount: 84,
    videoId: 'z9iP7xW8cWk',
    notes: 'Engin Eraydın hocanın akıcı anlatımıyla KPSS Coğrafya. Haritalar üzerinden akılda kalıcı yöntemlerle konu anlatımı.'
  },
  {
    id: 'yt_turkce_kadir',
    subject: 'Türkçe',
    title: 'KPSS 2026 Türkçe Konu Anlatımı',
    instructor: 'Kadir Gümüş',
    channel: 'Benim Hocam',
    playlistId: 'PLj8E2rP4QzS2D8K5J9x_p3o2i5f4w8qL1',
    videoCount: 88,
    videoId: 'k6L06P_X7c8',
    notes: 'Kadir Gümüş hocanın dil bilgisi, paragraf taktikleri ve anlam bilgisini içeren kapsamlı Türkçe konu anlatımı.'
  },
  {
    id: 'yt_matematik_ilyas',
    subject: 'Matematik',
    title: 'KPSS 2026 Matematik Konu Anlatımı',
    instructor: 'İlyas Güneş',
    channel: 'Benim Hocam',
    playlistId: 'PLj8E2rP4QzS3G8F2J5o4m7l8k9d3c1sW7',
    videoCount: 125,
    videoId: 'cE6-jP_GqXk',
    notes: 'İlyas Güneş hocanın temelden başlayan, her seviyeye uygun KPSS Matematik oynatma listesi.'
  },
  {
    id: 'yt_vatandaslik_esra',
    subject: 'Vatandaşlık',
    title: 'KPSS 2026 Vatandaşlık Konu Anlatımı',
    instructor: 'Esra Özkan Karaoğlu',
    channel: 'Benim Hocam',
    playlistId: 'PLj8E2rP4QzS1K2H4G5f6s7a8d9o0p1qW2',
    videoCount: 42,
    videoId: 'D3hE2-v15_g',
    notes: 'Esra Özkan hocanın şema ve özetlerle desteklenmiş, güncel anayasa değişikliklerini içeren anlatımı.'
  },
  {
    id: 'yt_tarih_pegem',
    subject: 'Tarih',
    title: 'KPSS Tarih Konu Anlatım Serisi',
    instructor: 'Sadettin Akyürek',
    channel: 'Pegem Akademi',
    playlistId: 'PL4V6U-D6k-1vj7d7L8o9p0P1aR-8d7_e3',
    videoCount: 95,
    videoId: 'd9H3w_W8cWk',
    notes: 'Pegem Akademi uzmanlığı ve Sadettin Akyürek hocanın sunumuyla sınav odaklı KPSS Tarih videoları.'
  },
  {
    id: 'yt_cografya_mehmet_egit',
    subject: 'Coğrafya',
    title: 'Hafıza Teknikleriyle Coğrafya',
    instructor: 'Mehmet Eğit',
    channel: 'Mehmet Eğit YouTube',
    playlistId: 'PLj8E2rP4QzS2C3v8p5f7q9l2s8w7qP4',
    videoCount: 64,
    videoId: 'z9iP7xW8cWk',
    notes: 'Görsel hafıza teknikleriyle KPSS Coğrafya konularını sıfır ezber ile kalıcı olarak öğrenin.'
  },
  {
    id: 'yt_guncel_benim_hocam',
    subject: 'Güncel Bilgiler',
    title: 'KPSS 2026 Güncel Bilgiler Genel Tekrar',
    instructor: 'Benim Hocam Kadrosu',
    channel: 'Benim Hocam',
    playlistId: 'PL4V6U-D6k-1vd5E6f7g8h9i0p1a2b3c4',
    videoCount: 15,
    videoId: 'r2Z_eR1iYfk',
    notes: 'KPSS sınavında çıkması muhtemel güncel olaylar, kültürel gelişmeler ve genel tekrar soru çözümleri.'
  },
  {
    id: 'yt_eb_zeynep_2026',
    subject: 'Eğitim Bilimleri ve TMES',
    title: 'AGS 2026 Eğitim Bilimleri Konu Anlatımı',
    instructor: 'Zeynep Salman İçli',
    channel: 'Benim Hocam',
    playlistId: 'PLj8E2rP4QzS3E1iGjK8mL9nOpQrStUvWx',
    videoCount: 85,
    videoId: 'e8l2xP9x9hE',
    notes: 'AGS ve ÖABT süreçlerinde test edilen Eğitim Bilimleri ve Türk Millî Eğitim Sistemi konularının detaylı anlatımı.'
  },
  {
    id: 'yt_mev_ozel_2026',
    subject: 'Eğitim Mevzuatı',
    title: 'AGS 2026 Eğitim Mevzuatı Konu Anlatımı',
    instructor: 'Mevzuat Özel',
    channel: 'Pegem Akademi',
    playlistId: 'PLj8E2rP4QzS1M2eV3z4u5i6o7p8q9r0s',
    videoCount: 18,
    videoId: 'm1v2xP9x9hE',
    notes: 'Akademi Giriş Sınavı (AGS) Eğitim Mevzuatı kapsamındaki tüm kanunlar ve yönetmelik anlatımları.'
  }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================


function generateId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });
}

function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function getInitials(name, surname) {
  return ((name || '')[0] || '') + ((surname || '')[0] || '');
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}

function getTimeValue(timeStr) {
  if (!timeStr) return '99:99';
  const match = timeStr.match(/([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])/);
  return match ? (match[1].padStart(2, '0') + ':' + match[2].padStart(2, '0')) : '99:99';
}

function parseHours(timeStr) {
  if (!timeStr) return 0;
  const intervalMatch = timeStr.match(/([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])\s*[-–—]\s*([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])/);
  if (intervalMatch) {
    const h1 = parseInt(intervalMatch[1]);
    const m1 = parseInt(intervalMatch[2]);
    const h2 = parseInt(intervalMatch[3]);
    const m2 = parseInt(intervalMatch[4]);
    const startMins = h1 * 60 + m1;
    const endMins = h2 * 60 + m2;
    if (endMins > startMins) {
      return (endMins - startMins) / 60;
    }
  }
  const numMatch = timeStr.trim().match(/^([0-9]+(?:[.,][0-9]+)?)\s*(?:saat|sa|h)?$/i);
  if (numMatch) {
    return parseFloat(numMatch[1].replace(',', '.'));
  }
  return 0;
}

function getIntervals(text) {
  if (!text) return [];
  const regex = /([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])\s*[-–—]\s*([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])/g;
  const intervals = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const h1 = parseInt(match[1]);
    const m1 = parseInt(match[2]);
    const h2 = parseInt(match[3]);
    const m2 = parseInt(match[4]);
    intervals.push({
      start: h1 * 60 + m1,
      end: h2 * 60 + m2
    });
  }
  return intervals;
}

function parseSingleTime(timeStr) {
  if (!timeStr) return null;
  const match = timeStr.match(/([0-1]?[0-9]|2[0-3])[:.]([0-5][0-9])/);
  if (match) {
    return parseInt(match[1]) * 60 + parseInt(match[2]);
  }
  return null;
}

function hasConflict(workHoursStr, itemTimeStr) {
  if (!workHoursStr || !itemTimeStr) return false;
  
  const workIntervals = getIntervals(workHoursStr);
  if (workIntervals.length === 0) return false;
  
  const itemIntervals = getIntervals(itemTimeStr);
  if (itemIntervals.length > 0) {
    for (const w of workIntervals) {
      for (const i of itemIntervals) {
        if (Math.max(w.start, i.start) < Math.min(w.end, i.end)) {
          return true;
        }
      }
    }
  } else {
    const singleTime = parseSingleTime(itemTimeStr);
    if (singleTime !== null) {
      for (const w of workIntervals) {
        if (singleTime >= w.start && singleTime < w.end) {
          return true;
        }
      }
    }
  }
  return false;
}

// ============================================
// STORAGE
// ============================================

function saveState() {
  try {
    localStorage.setItem('kocluk_system_data', JSON.stringify(state));
  } catch (e) {
    console.error('Veri kaydedilemedi:', e);
  }
}

function loadState() {
  try {
    const data = localStorage.getItem('kocluk_system_data');
    if (data) {
      state = JSON.parse(data);
      if (!state.activities) state.activities = [];
      if (!state.currentRole) state.currentRole = 'coach';
      if (state.activeStudentId === undefined) state.activeStudentId = null;
      
      const trMap = { 'ğ':'g', 'ü':'u', 'ş':'s', 'ı':'i', 'ö':'o', 'ç':'c', 'Ğ':'g', 'Ü':'u', 'Ş':'s', 'İ':'i', 'Ö':'o', 'Ç':'c' };
      const convertStr = (str) => {
        if (!str) return '';
        let clean = str.split('').map(char => trMap[char] || char).join('');
        return clean.toLowerCase().replace(/[^a-z0-9]/g, '');
      };

      if (state.students) {
        let changed = false;
        state.students.forEach(student => {
          if (!student.studyLogs) student.studyLogs = [];
          if (!student.mockExams) student.mockExams = [];
          if (!student.weeklyPlans) student.weeklyPlans = [];
          if (!student.subjects) student.subjects = [];
          
          student.weeklyPlans.forEach(week => {
            if (!week.items) week.items = [];
          });
          
          student.subjects.forEach(subject => {
            if (!subject.topics) subject.topics = [];
          });

          // AGS Migration: Filter out Vatandaşlık and Güncel Bilgiler, rename subjects, and update topics list
          if (student.examType === 'AGS' && student.subjects && student.subjects.length > 0) {
            let hasAgsSozel = student.subjects.some(s => s.name === 'Sözel Yetenek' || s.id === 'ags-sozel-yetenek');
            let hasVatandaslikOrGuncel = student.subjects.some(s => s.name === 'Vatandaşlık' || s.name === 'Güncel Bilgiler');
            
            // If they have the old KPSS subjects layout, or are missing AGS specific subjects, migrate them
            if (!hasAgsSozel || hasVatandaslikOrGuncel) {
              let updatedSubjects = [];
              const defaultAgs = getDefaultSubjects('AGS', student.branch || '');
              
              defaultAgs.forEach(defSub => {
                let oldSub = student.subjects.find(s => 
                  s.name === defSub.name ||
                  (defSub.name === 'Sözel Yetenek' && s.name === 'Türkçe') ||
                  (defSub.name === 'Sayısal Yetenek' && s.name === 'Matematik') ||
                  (defSub.name === 'Eğitim Bilimleri ve TMES' && (s.name === 'Eğitim Bilimleri' || s.name === 'Eğitim Bilimleri ve TMES'))
                );
                
                if (oldSub) {
                  // Map matching topics progress
                  defSub.topics.forEach(defTop => {
                    // Try to find matching topic based on similar name
                    const cleanName = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10);
                    const oldTop = oldSub.topics.find(t => cleanName(t.name) === cleanName(defTop.name) || t.name.toLowerCase().includes(defTop.name.toLowerCase().split(' ')[0]));
                    if (oldTop) {
                      defTop.status = oldTop.status || 'not_started';
                      defTop.priority = oldTop.priority || 'medium';
                    }
                  });
                }
                updatedSubjects.push(defSub);
              });
              
              student.subjects = updatedSubjects;
              changed = true;
            }
          }

          if (!student.messages) student.messages = [];

          if (!student.email || student.email.trim() === '') {
            const namePart = convertStr(student.name);
            const surnamePart = convertStr(student.surname);
            student.email = `${namePart}.${surnamePart}@example.com`;
            changed = true;
          }
        });
        if (changed) {
          saveState();
        }
      }
    }
  } catch (e) {
    console.error('Veri yüklenemedi:', e);
  }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentElement) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 3500);
}

// ============================================
// ACTIVITY LOG
// ============================================

function addActivity(text) {
  state.activities.unshift({
    text,
    time: new Date().toISOString()
  });
  // Keep only last 20 activities
  if (state.activities.length > 20) {
    state.activities = state.activities.slice(0, 20);
  }
  saveState();
}

// ============================================
// NAVIGATION
// ============================================

function switchSection(sectionName) {
  // Update nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === sectionName);
  });

  // Update sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.toggle('active', section.id === sectionName + '-section');
  });

  // Refresh content for the section
  if (sectionName === 'dashboard') renderDashboard();
  if (sectionName === 'students') renderStudentList();
  if (sectionName === 'subjects') renderSubjectsSection();
  if (sectionName === 'weekly') renderWeeklySection();
  if (sectionName === 'progress') renderProgressSection();
  
  // New section dispatches
  if (sectionName === 'coach-exams') renderCoachExamsSection();
  if (sectionName === 'student-login') renderStudentLoginSection();
  if (sectionName === 'student-dashboard') renderStudentDashboard();
  if (sectionName === 'student-weekly') renderStudentWeekly();
  if (sectionName === 'student-subjects') renderStudentSubjects();
  if (sectionName === 'student-logs') renderStudentLogs();
  if (sectionName === 'student-exams') renderStudentExams();
  if (sectionName === 'youtube-archive') renderYtArchive('coach');
  if (sectionName === 'student-youtube') renderYtArchive('student');
  if (sectionName === 'student-chat') renderStudentChat();
  if (sectionName === 'coach-sessions') renderCoachSessionsSection();
  if (sectionName === 'student-sessions') renderStudentSessionsSection();

  const tabBtn = document.querySelector(`.student-tabs-row .tab-btn[data-tab="${sectionName}"]`);
  if (tabBtn) {
    document.querySelectorAll('.student-tabs-row .tab-btn').forEach(btn => btn.classList.remove('active'));
    tabBtn.classList.add('active');
  }

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-overlay').classList.remove('active');
  
  if (typeof updateUrlParams === 'function') {
    updateUrlParams();
  }
}

// ============================================
// AGS BRANŞ & ÖABT KONU MATRİSİ
// ============================================
const DEFAULT_OEABT_TOPICS = {
  "Sınıf Öğretmenliği": [
    "İlkokulda Temel Fen Bilimleri",
    "İlkokulda Temel Matematik",
    "İlkokulda Türkçe Öğretimi",
    "Hayat Bilgisi ve Sosyal Bilgiler Öğretimi",
    "İlk Okuma ve Yazma Öğretimi",
    "Sınıf Yönetimi ve Alan Eğitimi"
  ],
  "Okul Öncesi": [
    "Okul Öncesi Eğitime Giriş",
    "Çocuk Sağlığı ve İlkyardım",
    "Erken Çocukluk Döneminde Gelişim",
    "Çocuk Ruh Sağlığı",
    "Okul Öncesinde Drama ve Oyun",
    "Okul Öncesinde Alan Eğitimi"
  ],
  "Matematik (İlköğretim)": [
    "Analiz (Kalkülüs) - Limit, Türev, İntegral",
    "Cebir - Sayılar Teorisi, Soyut Cebir, Lineer Cebir",
    "Diferansiyel Denklemler",
    "Geometri ve Analitik Geometri",
    "Olasılık ve İstatistik",
    "Matematik Tarihi ve Alan Eğitimi"
  ],
  "Matematik (Lise)": [
    "İleri Analiz ve Kalkülüs",
    "Soyut Cebir ve Lineer Cebir",
    "Diferansiyel Denklemler ve Kompleks Analiz",
    "Analitik Geometri ve Topoloji",
    "Olasılık, İstatistik ve Ayrık Matematik",
    "Lise Matematik Alan Eğitimi"
  ],
  "Türk Dili ve Edebiyatı": [
    "Eski Türk Dili ve Grameri",
    "Yeni Türk Dili ve Fonetik/Morfoloji",
    "Halk Edebiyatı (Nazım, Nesir)",
    "Klasik Türk Edebiyatı (Divan Şiiri ve Nesri)",
    "Yeni Türk Edebiyatı (Tanzimat, Servetifünun, Cumhuriyet)",
    "Edebiyat Alan Eğitimi"
  ],
  "Türkçe": [
    "Dil Bilgisi ve Dil Bilimi",
    "Okuma, Yazma, Konuşma, Dinleme Eğitimi",
    "Anlama ve Anlatım Teknikleri",
    "Çocuk Edebiyatı",
    "Halk Edebiyatı ve Yeni Türk Edebiyatı Özet",
    "Türkçe Alan Eğitimi"
  ],
  "Fen Bilimleri": [
    "Fizik (Mekanik, Elektrik, Optik, Modern Fizik)",
    "Kimya (Genel, Analitik, Organik, Fizikokimya)",
    "Biyoloji (Hücre, Genetik, Bitki, Sistemler, Ekoloji)",
    "Yer Bilimi (Jeoloji) ve Gök Bilimi (Astronomi)",
    "Fen Eğitimi ve Laboratuvar Uygulamaları"
  ],
  "Sosyal Bilgiler": [
    "Tarih (Eski Çağ, Orta Çağ, Osmanlı, İnkılap)",
    "Coğrafya (Fiziki, Beşeri, Türkiye Coğrafyası)",
    "Siyaset Bilimi, Sosyoloji, Antropoloji, Ekonomi",
    "Sosyal Bilgiler Öğretim Yöntemleri ve Alan Eğitimi",
    "Sosyal Bilgilerde Kaynak Analizi ve Sosyal Katılım"
  ],
  "İngilizce": [
    "Dilbilim (Linguistics) - Fonetik, Sözdizimi, Semantik",
    "Dil Edinimi (Language Acquisition) ve Çocuklara İngilizce",
    "İngiliz ve Amerikan Edebiyatı, Kültür Araştırmaları",
    "Yabancı Dil Öğretim Yöntemleri (Methodology)",
    "Materyal Geliştirme ve Ölçme Değerlendirme",
    "İngilizce Alan Eğitimi"
  ],
  "Din Kültürü ve Ahlak Bilgisi": [
    "Kur'an-ı Kerim Okuma ve Tecvid, Tefsir",
    "Hadis Tarihi ve Usulü, Fıkıh/İslam Hukuku",
    "Kelam ve İslam Mezhepleri Tarihi",
    "Tasavvuf, İslam Felsefesi, İslam Tarihi",
    "Din Sosyolojisi, Din Psikolojisi, Din Felsefesi",
    "Din Eğitimi ve Alan Eğitimi"
  ],
  "Tarih": [
    "Tarih Metodolojisi ve Kaynak Analizi",
    "Eskiçağ Tarihi ve Ortaçağ Tarihi",
    "Osmanlı Tarihi (Siyasi, Sosyo-Ekonomik, Teşkilat)",
    "Türkiye Cumhuriyeti Tarihi",
    "Genel Dünya Tarihi (Avrupa, Asya, Çağdaş Dünya)",
    "Tarih Alan Eğitimi"
  ],
  "Coğrafya": [
    "Fiziki Coğrafya (Jeomorfoloji, İklim, Toprak, Hidrografya)",
    "Beşeri Coğrafya (Nüfus, Yerleşme, Siyasi, Tarım, Sanayi)",
    "Türkiye Coğrafyası (Bölgesel ve Fiziki)",
    "Kartografya ve Coğrafi Bilgi Sistemleri (CBS)",
    "Çevre ve Küresel Sorunlar",
    "Coğrafya Alan Eğitimi"
  ],
  "Fizik": [
    "Mekanik, Dalgalar ve Optik",
    "Elektrik ve Manyetizma, Termodinamik",
    "Kuantum Fiziği ve Atom Fiziği",
    "Katıhal Fiziği ve Nükleer Fizik",
    "Fizik Alan Eğitimi"
  ],
  "Kimya": [
    "Genel Kimya ve Analitik Kimya",
    "Organik Kimya ve Biyokimya",
    "Anorganik Kimya ve Fizikokimya",
    "Enstrümantal Analiz ve Kimya Laboratuvarı",
    "Kimya Alan Eğitimi"
  ],
  "Biyoloji": [
    "Hücre Biyolojisi, Moleküler Biyoloji, Genetik",
    "Sistematik ve Evrim, Ekoloji ve Davranış",
    "Bitki Anatomisi ve Fizyolojisi",
    "Hayvan Anatomisi ve Fizyolojisi, İnsan Fizyolojisi",
    "Biyoloji Alan Eğitimi"
  ],
  "Rehberlik (PDR)": [
    "Temel Psikolojik Süreçler ve Kişilik Kuramları",
    "Psikolojik Danışma İlke, Teknik ve Kuramları",
    "Grupla Psikolojik Danışma ve Aile Danışmanlığı",
    "Mesleki Rehberlik ve Kariyer Danışmanlığı",
    "Davranış Bozuklukları ve Çocuk Ruh Sağlığı",
    "PDR'de Ölçme, Araştırma Yöntemleri ve Alan Eğitimi"
  ],
  "Beden Eğitimi": [
    "İnsan Anatomisi ve Fizyolojisi, Egzersiz Fizyolojisi",
    "Antrenman Bilgisi, Beceri Öğrenimi ve Motor Gelişim",
    "Spor Yönetimi, Spor Psikolojisi ve Sosyolojisi",
    "Takım ve Bireysel Sporlar Yöntemi, Eğitsel Oyunlar",
    "Beden Eğitimi Alan Eğitimi ve Özel Eğitim"
  ]
};

const FALLBACK_OEABT_TOPICS = [
  "Alan Bilgisi Temel Konuları",
  "Alan Eğitimi ve Öğretim Metotları",
  "Öğretim Teknolojileri ve Materyal Tasarımı",
  "Ölçme ve Değerlendirme",
  "Alan Sınavı Deneme Çözümleri"
];

function getDefaultSubjects(examType, branch = '') {
  if (!examType) return [];
  
  if (examType === 'TYT' || examType === 'AYT') {
    return DEFAULT_TYT_SUBJECTS.map(subject => ({
      id: subject.id,
      name: subject.name,
      icon: subject.icon,
      topics: subject.topics.map(topicName => ({
        id: generateId(),
        name: topicName,
        priority: 'medium',
        status: 'not_started'
      }))
    }));
  }
  
  let template = JSON.parse(JSON.stringify(DEFAULT_KPSS_SUBJECTS));
  
  if (examType === 'ALES' || examType === 'DGS') {
    template = template.filter(s => s.name === 'Türkçe' || s.name === 'Matematik');
  } else if (examType === 'KPSS Ön Lisans' || examType === 'KPSS Ortaöğretim' || examType === 'KPSS Lisans' || examType === 'KPSS A Grubu') {
    template = template.filter(s => s.name !== 'Eğitim Bilimleri');
  } else if (examType === 'AGS') {
    const activeBranch = branch || 'Genel Alan';
    const topicsList = DEFAULT_OEABT_TOPICS[activeBranch] || FALLBACK_OEABT_TOPICS;
    
    template = [
      {
        id: 'ags-sozel-yetenek',
        name: 'Sözel Yetenek',
        icon: '📝',
        topics: [
          'Sözcükte Anlam (Sözcük Hazinesi, Kavramlar)',
          'Cümlede Anlam (Cümle Yorumu, İfade İlişkileri)',
          'Paragrafta Anlam ve Yapı (Ana Düşünce, Akışı Bozma, Paragraf Bölme)',
          'Dil Bilgisi (Ses, Yazım, Noktalama, Sözcük ve Cümle Yapısı)',
          'Sözel Akıl Yürütme ve Mantıksal Muhakeme (Sözel Mantık)'
        ]
      },
      {
        id: 'ags-sayisal-yetenek',
        name: 'Sayısal Yetenek',
        icon: '🔢',
        topics: [
          'Temel Kavramlar, Basamak Analizi ve Dört İşlem Yeteneği',
          'Bölünebilme Kuralları, Asal Sayılar, EBOB-EKOK',
          'Rasyonel Sayılar, Ondalık Sayılar, Basit Eşitsizlikler ve Mutlak Değer',
          'Üslü ve Köklü İfadeler, Çarpanlara Ayırma, Oran-Orantı',
          'Denklem Kurma, Sayı, Kesir, Yaş ve Kar-Zarar Problemleri',
          'Yüzde, Karışım, Hız/Hareket Problemleri',
          'Veri Analizi, Tablo ve Grafik Yorumlama',
          'Sayısal Mantıksal Akıl Yürütme ve Şekil Problemleri (Sayısal Mantık)',
          'Temel Geometri (Açılar, Üçgenler, Çokgenler ve Koordinat Sistemi)'
        ]
      },
      {
        id: 'ags-tarih',
        name: 'Tarih',
        icon: '🏛️',
        topics: [
          'İlk ve Orta Çağlarda Türk Dünyası (Kültür, Devlet Yapısı)',
          'Türk-İslam Tarihi (Karahanlı, Gazneli, Selçuklu Devlet Yapısı)',
          'Osmanlı Devleti Siyasi Tarihi ve Islahatlar',
          'Osmanlı Kültür ve Medeniyeti (Sosyal, Ekonomik, İdari Yapı)',
          'Trablusgarp, Balkan Savaşları ve I. Dünya Savaşı',
          'Milli Mücadele Hazırlık Dönemi (Kongreler, Genelgeler)',
          'Kurtuluş Savaşı Cepheleri, Muharebeler ve Antlaşmalar',
          'Atatürk İlkeleri ve İnkılap Tarihi (Siyasi, Hukuki, Eğitim Alanları)',
          'Atatürk Dönemi Türk Dış Politikası ve Yakın Tarih Gelişmeleri'
        ]
      },
      {
        id: 'ags-cografya',
        name: 'Coğrafya',
        icon: '🌍',
        topics: [
          'Türkiye’nin Coğrafi Konumu, Jeopolitik Önemi ve Sınır Komşuları',
          'Türkiye’nin Fiziki Özellikleri (Yer Şekilleri, İklim, Bitki Örtüsü, Toprak, Su)',
          'Türkiye’de Doğal Afetler ve Çevre Sorunları',
          'Türkiye’nin Beşerî Özellikleri (Nüfus Dağılışı, Göçler, Yerleşme Tipleri)',
          'Türkiye Ekonomisinin Sektörel Analizi (Tarım, Enerji, Madenler)',
          'Türkiye’de Sanayi, Ulaşım, Ticaret ve Turizm Coğrafyası',
          'Türkiye’nin Bölgesel Kalkınma Projeleri (GAP, DAP, KOP, DOKAP vb.)'
        ]
      },
      {
        id: 'ags-egitim-bilimleri',
        name: 'Eğitim Bilimleri ve TMES',
        icon: '🎓',
        topics: [
          'Gelişim Psikolojisi (Bilişsel, Kişilik, Ahlak Gelişimi vb.)',
          'Öğrenme Psikolojisi (Klasik/Edimsel Koşullanma, Bilgiyi İşleme vb.)',
          'Öğretim Yöntem ve Teknikleri (ÖYT) ve Öğretim İlkeleri',
          'Program Geliştirme ve Sınıf Yönetimi Modelleri',
          'Ölçme ve Değerlendirme (Geçerlik, Güvenirlik, Test Analizleri)',
          'Rehberlik ve Özel Eğitim Hizmetleri',
          'Türk Millî Eğitim Sistemi (TMES) Yapısı, Amaçları ve Temel İlkeleri'
        ]
      },
      {
        id: 'ags-mevzuat',
        name: 'Eğitim Mevzuatı',
        icon: '📜',
        topics: [
          '1739 Sayılı Millî Eğitim Temel Kanunu',
          '222 Sayılı İlköğretim ve Eğitim Kanunu',
          '7528 Sayılı Öğretmenlik Mesleği Kanunu',
          'T.C. Anayasası’nın Eğitim ve Öğretimle İlgili Hükümleri',
          'MEB Teşkilat Yapısı (Merkez, Taşra, Hizmet Birimleri)',
          'Öğretmenlerin Disiplin, Atama, Yer Değiştirme ve Özlük Hakları'
        ]
      },
      {
        id: 'ags-oeabt',
        name: `ÖABT - ${activeBranch}`,
        icon: '🎓',
        topics: topicsList
      }
    ];
  }

  return template.map(subject => ({
    id: subject.id,
    name: subject.name,
    icon: subject.icon,
    topics: subject.topics.map(topicName => ({
      id: generateId(),
      name: topicName,
      priority: 'medium',
      status: 'not_started'
    }))
  }));
}

function addStudent(data) {
  const student = {
    id: generateId(),
    name: data.name,
    surname: data.surname,
    phone: data.phone || '',
    email: data.email || '',
    age: data.age || '',
    examType: data.examType,
    branch: data.branch || '',
    targetScore: data.targetScore || '',
    examDate: data.examDate || '',
    notes: data.notes || '',
    workStatus: data.workStatus || 'none',
    workHours: data.workHours || '',
    dailyHours: data.dailyHours || '',
    weeklyQuestionTarget: data.weeklyQuestionTarget || '',
    coachingStatus: data.coachingStatus || 'active',
    availability: data.availability || '',
    password: data.password || '1234',
    subjects: getDefaultSubjects(data.examType, data.branch || ''),
    weeklyPlans: [],
    createdAt: new Date().toISOString()
  };

  state.students.push(student);
  addActivity(`${student.name} ${student.surname} adlı öğrenci eklendi (${student.examType}${student.branch ? ` - ${student.branch}` : ''})`);
  saveState();
  showToast(`${student.name} ${student.surname} başarıyla eklendi!`, 'success');
  return student;
}

function updateStudent(id, data) {
  const student = state.students.find(s => s.id === id);
  if (!student) return;

  const oldExam = student.examType;
  const oldBranch = student.branch;

  student.name = data.name;
  student.surname = data.surname;
  student.phone = data.phone || '';
  student.email = data.email || '';
  student.age = data.age || '';
  student.targetScore = data.targetScore || '';
  student.examDate = data.examDate || '';
  student.workStatus = data.workStatus || 'none';
  student.workHours = data.workHours || '';
  student.dailyHours = data.dailyHours || '';
  student.weeklyQuestionTarget = data.weeklyQuestionTarget || '';
  student.coachingStatus = data.coachingStatus || 'active';
  student.availability = data.availability || '';
  student.notes = data.notes || '';
  student.password = data.password || '1234';

  // If exam type or branch changed, reset subjects
  if (data.examType !== oldExam || data.branch !== oldBranch) {
    student.examType = data.examType;
    student.branch = data.branch || '';
    student.subjects = getDefaultSubjects(data.examType, data.branch || '');
    student.weeklyPlans = [];
    showToast('Sınav türü veya branş değişti! Dersler ve konular sıfırlandı.', 'info');
  }

  addActivity(`${student.name} ${student.surname} bilgileri güncellendi`);
  saveState();
  showToast('Öğrenci bilgileri güncellendi!', 'success');
}

function deleteStudent(id) {
  const student = state.students.find(s => s.id === id);
  if (!student) return;

  state.students = state.students.filter(s => s.id !== id);

  if (state.selectedStudentId === id) {
    state.selectedStudentId = null;
  }

  addActivity(`${student.name} ${student.surname} silindi`);
  saveState();
  showToast(`${student.name} ${student.surname} silindi.`, 'info');
}

function getStudent(id) {
  return state.students.find(s => s.id === id);
}

// ============================================
// TOPIC MANAGEMENT
// ============================================

function addTopic(studentId, subjectId, topicName) {
  const student = getStudent(studentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  subject.topics.push({
    id: generateId(),
    name: topicName,
    priority: 'medium',
    status: 'not_started'
  });

  addActivity(`${student.name}: ${subject.name} dersine "${topicName}" konusu eklendi`);
  saveState();
  showToast(`"${topicName}" konusu eklendi!`, 'success');
}

function deleteTopic(studentId, subjectId, topicId) {
  const student = getStudent(studentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const topic = subject.topics.find(t => t.id === topicId);
  subject.topics = subject.topics.filter(t => t.id !== topicId);

  // Also remove from weekly plans
  student.weeklyPlans.forEach(week => {
    week.items = week.items.filter(item => item.topicId !== topicId);
  });

  saveState();
  showToast(`"${topic ? topic.name : 'Konu'}" silindi.`, 'info');
}

function updateTopicPriority(studentId, subjectId, topicId, priority) {
  const student = getStudent(studentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const topic = subject.topics.find(t => t.id === topicId);
  if (topic) {
    topic.priority = priority;
    saveState();
  }
}

function updateTopicStatus(studentId, subjectId, topicId, status) {
  const student = getStudent(studentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const topic = subject.topics.find(t => t.id === topicId);
  if (topic) {
    topic.status = status;
    saveState();
    checkStudentMilestones(studentId);
  }
}

function updateTopicRating(studentId, subjectId, topicId, rating) {
  const student = getStudent(studentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const topic = subject.topics.find(t => t.id === topicId);
  if (topic) {
    topic.rating = rating;
    saveState();
  }
}

window.updateTopicRating = updateTopicRating;

window.restoreMissingTopics = function(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  const defaultSubjects = getDefaultSubjects(student.examType);
  let addedCount = 0;

  defaultSubjects.forEach(defSub => {
    let studentSub = student.subjects.find(s => s.name === defSub.name);
    if (!studentSub) {
      student.subjects.push(defSub);
      addedCount += defSub.topics.length;
    } else {
      defSub.topics.forEach(defTop => {
        const exists = studentSub.topics.find(t => t.name === defTop.name);
        if (!exists) {
          studentSub.topics.push(defTop);
          addedCount++;
        }
      });
    }
  });

  if (addedCount > 0) {
    saveState();
    renderSubjectsSection();
    showToast(`${addedCount} eksik konu başarıyla geri yüklendi!`, 'success');
  } else {
    showToast('Silinmiş varsayılan konu bulunamadı.', 'info');
  }
};

// ============================================
// WEEKLY PLAN MANAGEMENT
// ============================================

function addWeeklyPlan(studentId, weekData) {
  const student = getStudent(studentId);
  if (!student) return;

  const plan = {
    id: generateId(),
    weekNumber: weekData.weekNumber,
    startDate: weekData.startDate,
    endDate: weekData.endDate,
    notes: weekData.notes || '',
    items: [],
    createdAt: new Date().toISOString()
  };

  student.weeklyPlans.push(plan);
  student.weeklyPlans.sort((a, b) => a.weekNumber - b.weekNumber);

  addActivity(`${student.name}: Hafta ${plan.weekNumber} oluşturuldu`);
  saveState();
  showToast(`Hafta ${plan.weekNumber} oluşturuldu!`, 'success');
  return plan;
}

function addWeekItem(studentId, weekId, subjectId, topicId, notes, day = 'pazartesi', time = '') {
  const student = getStudent(studentId);
  if (!student) return;

  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  // Calculate order for items on that day
  const sameDayItems = week.items.filter(item => (item.day || 'pazartesi') === day);
  const maxOrder = sameDayItems.reduce((max, i) => Math.max(max, i.order || 0), -1);
  const order = maxOrder + 1;

  week.items.push({
    id: generateId(),
    subjectId,
    topicId,
    day: day,
    time: time,
    activities: [],
    notes: notes || '',
    completed: false,
    order: order
  });

  // Konu takibinde otomatik durumu güncelle (Durum "Başlanmadı" ise "Devam Ediyor" yap)
  const subject = student.subjects.find(s => s.id === subjectId);
  if (subject) {
    const topic = subject.topics.find(t => t.id === topicId);
    if (topic && topic.status === 'not_started') {
      topic.status = 'in_progress';
    }
  }

  saveState();
  showToast('Konu haftaya eklendi!', 'success');
}

window.removeWeekItem = function(studentId, weekId, itemId) {
  const student = getStudent(studentId);
  if (!student) return;

  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  const item = week.items.find(i => i.id === itemId);
  if (!item) return;

  week.items = week.items.filter(i => i.id !== itemId);

  // Konu takibinde otomatik durumu güncelle (Silinen konunun durumunu kontrol et)
  const subject = student.subjects.find(s => s.id === item.subjectId);
  if (subject) {
    const topic = subject.topics.find(t => t.id === item.topicId);
    if (topic) {
      // Eğer aynı konu için haftalık planda tamamlanmış çalışma varsa 'completed' olarak kalsın
      const hasOtherCompleted = student.weeklyPlans.some(w => 
        w.items.some(i => i.topicId === item.topicId && i.completed)
      );
      if (hasOtherCompleted) {
        topic.status = 'completed';
      } else {
        // Eğer haftalık planda veya çalışma loglarında bu konu varsa durumunu 'devam ediyor' (in_progress) yap, yoksa 'başlanmadı' (not_started)
        const hasOtherLogsOrItems = (student.studyLogs && student.studyLogs.some(l => l.topicId === item.topicId)) || 
                                   student.weeklyPlans.some(w => w.items.some(i => i.topicId === item.topicId));
        topic.status = hasOtherLogsOrItems ? 'in_progress' : 'not_started';
      }
    }
  }

  saveState();
  showToast('Konu programdan silindi.', 'info');
  checkStudentMilestones(studentId, false);
};

window.toggleWeekItemComplete = function(studentId, weekId, itemId) {
  const student = getStudent(studentId);
  if (!student) return;

  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  const item = week.items.find(i => i.id === itemId);
  if (item) {
    item.completed = !item.completed;

    // Konu takibinde otomatik durumu güncelle
    const subject = student.subjects.find(s => s.id === item.subjectId);
    if (subject) {
      const topic = subject.topics.find(t => t.id === item.topicId);
      if (topic) {
        if (item.completed) {
          topic.status = 'completed';
        } else {
          // Eğer tamamlanma işareti kaldırıldıysa, aynı konu için haftalık planda başka tamamlanmış çalışma var mı kontrol et
          const hasOtherCompleted = student.weeklyPlans.some(w => 
            w.items.some(i => i.topicId === item.topicId && i.id !== itemId && i.completed)
          );
          if (hasOtherCompleted) {
            topic.status = 'completed';
          } else {
            // Eğer haftalık planda veya çalışma loglarında bu konu varsa durumunu 'devam ediyor' (in_progress) yap, yoksa 'başlanmadı' (not_started)
            const hasOtherLogsOrItems = (student.studyLogs && student.studyLogs.some(l => l.topicId === item.topicId)) || 
                                       student.weeklyPlans.some(w => w.items.some(i => i.topicId === item.topicId));
            topic.status = hasOtherLogsOrItems ? 'in_progress' : 'not_started';
          }
        }
      }
    }

    saveState();
    checkStudentMilestones(studentId);
  }
};

window.moveWeekItem = function(studentId, weekId, itemId, direction) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  const item = week.items.find(i => i.id === itemId);
  if (!item) return;

  const day = item.day || 'pazartesi';
  const itemsForDay = week.items.filter(i => (i.day || 'pazartesi') === day);
  
  // Sort them according to standard rendering sort
  itemsForDay.sort((a, b) => {
    const timeA = getTimeValue(a.time);
    const timeB = getTimeValue(b.time);
    if (timeA !== timeB) {
      return timeA.localeCompare(timeB);
    }
    return (a.order || 0) - (b.order || 0);
  });

  // Initialize order values to match current sorted position
  itemsForDay.forEach((itm, idx) => {
    itm.order = idx;
  });

  const idx = itemsForDay.findIndex(i => i.id === itemId);
  if (idx === -1) return;

  if (direction === 'up' && idx > 0) {
    const prev = itemsForDay[idx - 1];
    
    // Swap time
    const tempTime = item.time;
    item.time = prev.time;
    prev.time = tempTime;
    
    // Swap order
    const tempOrder = item.order;
    item.order = prev.order;
    prev.order = tempOrder;
  } else if (direction === 'down' && idx < itemsForDay.length - 1) {
    const next = itemsForDay[idx + 1];
    
    // Swap time
    const tempTime = item.time;
    item.time = next.time;
    next.time = tempTime;
    
    // Swap order
    const tempOrder = item.order;
    item.order = next.order;
    next.order = tempOrder;
  }

  saveState();
  renderWeeklySection();
  
  // Also update student dashboard view if this is the active student
  if (state.activeStudentId === studentId) {
    renderStudentDashboard();
  }
};

window.printWeeklyPlan = function(studentId, weekId) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  const DAYS = [
    { id: 'pazartesi', name: 'Pazartesi' },
    { id: 'sali', name: 'Salı' },
    { id: 'carsamba', name: 'Çarşamba' },
    { id: 'persembe', name: 'Perşembe' },
    { id: 'cuma', name: 'Cuma' },
    { id: 'cumartesi', name: 'Cumartesi' },
    { id: 'pazar', name: 'Pazar' }
  ];

  const printWindow = window.open('', '_blank', 'width=1050,height=800');
  if (!printWindow) {
    showToast('Açılır pencere engelleyicinizi devre dışı bırakın!', 'error');
    return;
  }
  
  let daysHtml = '';
  DAYS.forEach(dayObj => {
    const itemsForDay = week.items.filter(item => (item.day || 'pazartesi') === dayObj.id);
    
    itemsForDay.sort((a, b) => {
      const timeA = getTimeValue(a.time);
      const timeB = getTimeValue(b.time);
      if (timeA !== timeB) return timeA.localeCompare(timeB);
      return (a.order || 0) - (b.order || 0);
    });

    let itemsHtml = itemsForDay.map(item => {
      let subjectName = '—';
      let topicName = '—';
      for (const sub of student.subjects) {
        if (sub.id === item.subjectId) {
          subjectName = sub.name;
          const top = sub.topics.find(t => t.id === item.topicId);
          if (top) topicName = top.name;
          break;
        }
      }
      
      const timeStr = item.time ? `⏰ ${escapeHtml(item.time)}` : '';
      const notesStr = item.notes ? `<div class="item-notes">📝 ${escapeHtml(item.notes)}</div>` : '';
      const activitiesStr = (item.activities || []).map(act => {
        if (act === 'video') return '🎥 Konu/Video';
        if (act === 'soru') return '✏️ Soru';
        if (act === 'deneme') return '🎯 Deneme';
        if (act === 'geneltekr') return '🔁 G. Tekrar';
        if (act === 'haftalik') return '📅 H. Tekrar';
        return act;
      }).join(', ');
      const activitiesHtml = activitiesStr ? `<div class="item-activities">${activitiesStr}</div>` : '';

      return `
        <div class="print-item">
          <div class="item-meta">
            <span class="item-subject">${escapeHtml(subjectName)}</span>
            <span class="item-time">${timeStr}</span>
          </div>
          <div class="item-topic">${escapeHtml(topicName)}</div>
          ${activitiesHtml}
          ${notesStr}
        </div>
      `;
    }).join('');

    if (itemsForDay.length === 0) {
      itemsHtml = '<div class="print-item empty">Çalışma Planlanmadı</div>';
    }

    daysHtml += `
      <div class="print-day-col">
        <div class="print-day-header">${dayObj.name}</div>
        <div class="print-day-body">${itemsHtml}</div>
      </div>
    `;
  });

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Haftalık Çalışma Programı - ${escapeHtml(student.name)} ${escapeHtml(student.surname)}</title>
      <meta charset="utf-8">
      <style>
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          color: #1f2937;
          margin: 0;
          padding: 25px;
          background: #ffffff;
        }
        .header {
          text-align: center;
          margin-bottom: 20px;
          border-bottom: 3px solid #0d9488;
          padding-bottom: 12px;
        }
        .header h1 {
          margin: 0;
          color: #0d9488;
          font-size: 26px;
          letter-spacing: 1px;
        }
        .header p {
          margin: 6px 0 0 0;
          color: #4b5563;
          font-size: 15px;
          font-weight: 500;
        }
        .meta-info {
          display: flex;
          justify-content: space-between;
          background: #f3f4f6;
          padding: 12px 20px;
          border-radius: 10px;
          margin-bottom: 25px;
          font-size: 13px;
          border: 1px solid #e5e7eb;
        }
        .print-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 8px;
        }
        .print-day-col {
          border: 1px solid #d1d5db;
          border-radius: 8px;
          overflow: hidden;
          background: #fff;
          display: flex;
          flex-direction: column;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .print-day-header {
          background: #0d9488;
          color: #fff;
          padding: 10px 5px;
          text-align: center;
          font-weight: bold;
          font-size: 14px;
        }
        .print-day-body {
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
          background: #fafafa;
        }
        .print-item {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          padding: 8px;
          font-size: 11px;
          box-shadow: 0 1px 2px rgba(0,0,0,0.02);
        }
        .print-item.empty {
          color: #9ca3af;
          text-align: center;
          padding: 20px 5px;
          font-style: italic;
          background: transparent;
          border: none;
          box-shadow: none;
        }
        .item-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          border-bottom: 1px solid #f3f4f6;
          padding-bottom: 3px;
        }
        .item-time {
          font-weight: 600;
          color: #4b5563;
          font-size: 10px;
        }
        .item-subject {
          font-weight: bold;
          color: #6d28d9;
          font-size: 10px;
        }
        .item-topic {
          font-weight: bold;
          color: #111827;
          margin-bottom: 5px;
          line-height: 1.2;
        }
        .item-activities {
          font-size: 9px;
          color: #047857;
          background: #d1fae5;
          padding: 2px 5px;
          border-radius: 4px;
          display: inline-block;
          margin-bottom: 4px;
          font-weight: 600;
        }
        .item-notes {
          color: #4b5563;
          font-size: 9.5px;
          word-break: break-word;
          margin-top: 5px;
          background: #f9fafb;
          padding: 4px 6px;
          border-left: 3px solid var(--text-accent);
          border-radius: 2px;
        }
        @media print {
          body {
            padding: 0;
          }
          .print-grid {
            gap: 4px;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>HAFTALIK ÇALIŞMA PROGRAMI</h1>
        <p>${escapeHtml(student.name)} ${escapeHtml(student.surname)} - Hafta ${week.weekNumber}</p>
      </div>
      <div class="meta-info">
        <span>📅 <strong>Tarih Aralığı:</strong> ${formatDateShort(week.startDate)} - ${formatDateShort(week.endDate)}</span>
        <span>🎯 <strong>Sınav Hedefi:</strong> ${student.examType || 'Belirtilmedi'}</span>
        ${student.dailyHours ? `<span>🎯 <strong>Hedef Süre:</strong> Günlük ${student.dailyHours} Saat</span>` : ''}
      </div>
      <div class="print-grid">
        ${daysHtml}
      </div>
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 500);
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
};

window.generateWeeklyPlanText = function(studentId, weekId) {
  const student = getStudent(studentId);
  if (!student) return '';
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return '';

  const DAYS = [
    { id: 'pazartesi', name: 'Pazartesi' },
    { id: 'sali', name: 'Salı' },
    { id: 'carsamba', name: 'Çarşamba' },
    { id: 'persembe', name: 'Perşembe' },
    { id: 'cuma', name: 'Cuma' },
    { id: 'cumartesi', name: 'Cumartesi' },
    { id: 'pazar', name: 'Pazar' }
  ];

  let text = `🎯 *HAFTALIK ÇALIŞMA PROGRAMI (Hafta ${week.weekNumber})*\n`;
  text += `👤 *Öğrenci:* ${student.name} ${student.surname}\n`;
  text += `📅 *Süre:* ${formatDateShort(week.startDate)} - ${formatDateShort(week.endDate)}\n`;
  if (student.dailyHours) {
    text += `🎯 *Günlük Hedef Çalışma:* ${student.dailyHours} Saat\n`;
  }
  text += `=========================\n\n`;

  DAYS.forEach(dayObj => {
    const itemsForDay = week.items.filter(item => (item.day || 'pazartesi') === dayObj.id);
    
    itemsForDay.sort((a, b) => {
      const timeA = getTimeValue(a.time);
      const timeB = getTimeValue(b.time);
      if (timeA !== timeB) return timeA.localeCompare(timeB);
      return (a.order || 0) - (b.order || 0);
    });

    text += `📅 *${dayObj.name.toUpperCase()}*\n`;
    if (itemsForDay.length === 0) {
      text += `• _Planlanmış çalışma bulunmuyor._\n\n`;
      return;
    }

    itemsForDay.forEach(item => {
      let subjectName = '—';
      let topicName = '—';
      for (const sub of student.subjects) {
        if (sub.id === item.subjectId) {
          subjectName = sub.name;
          const top = sub.topics.find(t => t.id === item.topicId);
          if (top) topicName = top.name;
          break;
        }
      }

      const timeStr = item.time ? `⏰ *${item.time}* | ` : '• ';
      const activitiesStr = (item.activities || []).map(act => {
        if (act === 'video') return '🎥 Video';
        if (act === 'soru') return '✏️ Soru';
        if (act === 'deneme') return '🎯 Deneme';
        if (act === 'geneltekr') return '🔁 G. Tekrar';
        if (act === 'haftalik') return '📅 H. Tekrar';
        return act;
      }).join(', ');
      const activitiesLabel = activitiesStr ? ` (${activitiesStr})` : '';
      const notesStr = item.notes ? `\n   ↳ _Not: ${item.notes}_` : '';

      text += `${timeStr}*${subjectName}* - ${topicName}${activitiesLabel}${notesStr}\n`;
    });
    text += `\n`;
  });

  text += `💪 *Başarılar dilerim!*`;
  return text;
};

window.copyWeeklyPlanAsText = function(studentId, weekId) {
  const textContent = window.generateWeeklyPlanText(studentId, weekId);
  if (!textContent) return;
  
  navigator.clipboard.writeText(textContent).then(() => {
    showToast('Haftalık program metni panoya kopyalandı! WhatsApp veya SMS ile gönderebilirsiniz.', 'success');
  }).catch(err => {
    showToast('Metin kopyalanamadı, tarayıcı iznini kontrol edin.', 'error');
  });
};

window.shareWeeklyPlanOnWhatsapp = function(studentId, weekId) {
  const textContent = window.generateWeeklyPlanText(studentId, weekId);
  if (!textContent) return;
  
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(textContent)}`;
  window.open(whatsappUrl, '_blank');
};

function deleteWeeklyPlan(studentId, weekId) {
  const student = getStudent(studentId);
  if (!student) return;

  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  student.weeklyPlans = student.weeklyPlans.filter(w => w.id !== weekId);

  // Silinen haftadaki konuların durumlarını güncelle
  week.items.forEach(item => {
    const subject = student.subjects.find(s => s.id === item.subjectId);
    if (subject) {
      const topic = subject.topics.find(t => t.id === item.topicId);
      if (topic) {
        const hasOtherCompleted = student.weeklyPlans.some(w => 
          w.items.some(i => i.topicId === item.topicId && i.completed)
        );
        if (hasOtherCompleted) {
          topic.status = 'completed';
        } else {
          const hasOtherLogsOrItems = (student.studyLogs && student.studyLogs.some(l => l.topicId === item.topicId)) || 
                                     student.weeklyPlans.some(w => w.items.some(i => i.topicId === item.topicId));
          topic.status = hasOtherLogsOrItems ? 'in_progress' : 'not_started';
        }
      }
    }
  });

  saveState();
  showToast('Hafta silindi.', 'info');
}

// ============================================
// STATISTICS & CALCULATIONS
// ============================================

function calculateStudentProgress(student) {
  if (!student || !student.subjects) return { total: 0, completed: 0, inProgress: 0, notStarted: 0, percentage: 0 };

  let total = 0, completed = 0, inProgress = 0, notStarted = 0;

  student.subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      total++;
      if (topic.status === 'completed') completed++;
      else if (topic.status === 'in_progress') inProgress++;
      else notStarted++;
    });
  });

  return {
    total,
    completed,
    inProgress,
    notStarted,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0
  };
}

function getOverallStats() {
  let totalStudents = state.students.length;
  let totalTopics = 0;
  let completedTopics = 0;
  let totalWeeks = 0;
  let totalProgress = 0;

  state.students.forEach(student => {
    const prog = calculateStudentProgress(student);
    totalTopics += prog.total;
    completedTopics += prog.completed;
    totalWeeks += student.weeklyPlans.length;
    totalProgress += prog.percentage;
  });

  return {
    totalStudents,
    totalTopics,
    completedTopics,
    totalWeeks,
    avgProgress: totalStudents > 0 ? Math.round(totalProgress / totalStudents) : 0
  };
}

function getPriorityStats(student) {
  let high = 0, medium = 0, low = 0;
  if (!student) return { high, medium, low };

  student.subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      if (topic.priority === 'high') high++;
      else if (topic.priority === 'medium') medium++;
      else low++;
    });
  });

  return { high, medium, low };
}

// ============================================
// RENDERING: DASHBOARD
// ============================================

function renderDashboard() {
  const stats = getOverallStats();

  document.getElementById('stat-total-students').textContent = stats.totalStudents;
  document.getElementById('stat-total-topics').textContent = stats.totalTopics;
  document.getElementById('stat-completed-topics').textContent = stats.completedTopics;
  document.getElementById('stat-total-weeks').textContent = stats.totalWeeks;
  document.getElementById('stat-avg-progress').textContent = `%${stats.avgProgress}`;

  // Update student count badge
  document.getElementById('student-count-badge').textContent = stats.totalStudents;

  // Calculate KPI metrics
  let totalWeeklyMins = 0;
  let totalWeeklyQuestions = 0;
  let totalLatestNets = 0;
  let studentsWithLatestNetsCount = 0;
  let totalProgress = 0;

  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  sevenDaysAgo.setHours(0,0,0,0);

  state.students.forEach(student => {
    // 1. Weekly hours and questions from studyLogs in the last 7 days
    if (!student.studyLogs) student.studyLogs = [];
    student.studyLogs.forEach(log => {
      const logDate = new Date(log.date);
      if (logDate >= sevenDaysAgo && logDate <= today) {
        totalWeeklyMins += log.duration || 0;
        totalWeeklyQuestions += log.solvedCount || 0;
      }
    });

    if (!student.mockExams) student.mockExams = [];
    if (student.mockExams.length > 0) {
      const sorted = [...student.mockExams].sort((a, b) => new Date(a.date) - new Date(b.date));
      const latest = sorted[sorted.length - 1];
      totalLatestNets += latest.totalNet || 0;
      studentsWithLatestNetsCount++;
    }

    const prog = calculateStudentProgress(student);
    totalProgress += prog.percentage;
  });

  const studentCount = state.students.length;
  const avgWeeklyHours = studentCount > 0 ? ((totalWeeklyMins / 60) / studentCount).toFixed(1) : '0.0';
  const avgLatestNet = studentsWithLatestNetsCount > 0 ? (totalLatestNets / studentsWithLatestNetsCount).toFixed(2) : '0.00';
  const avgProgress = studentCount > 0 ? Math.round(totalProgress / studentCount) : 0;

  const kpiHoursEl = document.getElementById('kpi-avg-weekly-hours');
  if (kpiHoursEl) kpiHoursEl.textContent = `${avgWeeklyHours} Saat`;

  const kpiQuestionsEl = document.getElementById('kpi-total-weekly-questions');
  if (kpiQuestionsEl) kpiQuestionsEl.textContent = totalWeeklyQuestions.toLocaleString('tr-TR');

  const kpiNetEl = document.getElementById('kpi-avg-latest-net');
  if (kpiNetEl) kpiNetEl.textContent = `${avgLatestNet} Net`;

  const kpiCompletionEl = document.getElementById('kpi-avg-completion-rate');
  if (kpiCompletionEl) kpiCompletionEl.textContent = `%${avgProgress}`;

  renderActivities();
  renderCountdown();
}

function renderActivities() {
  const container = document.getElementById('activity-list');

  if (state.activities.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <p>Henüz aktivite yok. Öğrenci ekleyerek başlayın.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.activities.slice(0, 10).map(activity => {
    const timeAgo = getTimeAgo(activity.time);
    return `
      <div class="activity-item">
        <div class="activity-icon">📌</div>
        <span class="activity-text">${escapeHtml(activity.text)}</span>
        <span class="activity-time">${timeAgo}</span>
      </div>
    `;
  }).join('');
}

function getTimeAgo(dateStr) {
  const now = new Date();
  const then = new Date(dateStr);
  const diff = Math.floor((now - then) / 1000);

  if (diff < 60) return 'Az önce';
  if (diff < 3600) return `${Math.floor(diff / 60)} dk önce`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} sa önce`;
  return `${Math.floor(diff / 86400)} gün önce`;
}

function renderCountdown() {
  const container = document.getElementById('countdown-content');
  if (!container) return;

  let nearest = null;
  let minDays = Infinity;

  state.students.forEach(student => {
    if (student.examDate) {
      const days = daysUntil(student.examDate);
      if (days !== null && days >= 0 && days < minDays) {
        minDays = days;
        nearest = student;
      }
    }
  });

  if (!nearest) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📅</div>
        <p>Sınav tarihi belirlenen öğrenci yok.</p>
      </div>
    `;
    return;
  }

  const days = minDays;
  const hours = Math.floor((new Date(nearest.examDate) - new Date()) / (1000 * 60 * 60)) % 24;

  container.innerHTML = `
    <p style="color: var(--text-secondary); margin-bottom: var(--space-md); font-size: var(--font-sm);">
      ${escapeHtml(nearest.name)} ${escapeHtml(nearest.surname)} — ${nearest.examType}
    </p>
    <div class="countdown-display">
      <div class="countdown-unit">
        <span class="value">${days}</span>
        <span class="label">Gün</span>
      </div>
      <div class="countdown-unit">
        <span class="value">${Math.max(0, hours)}</span>
        <span class="label">Saat</span>
      </div>
    </div>
    <p style="color: var(--text-muted); margin-top: var(--space-md); font-size: var(--font-xs);">
      📅 ${formatDate(nearest.examDate)}
    </p>
  `;
}

function renderStudentList() {
  const listContainer = document.getElementById('students-portfolio-list');
  const detailContainer = document.getElementById('students-detail-container');
  if (!listContainer || !detailContainer) return;

  if (state.students.length === 0) {
    state.selectedStudentId = '';
    listContainer.innerHTML = `
      <div class="empty-state" style="padding: var(--space-xl) var(--space-sm); text-align: center;">
        <p style="color: var(--text-muted); font-size: var(--font-sm);">Kayıtlı öğrenci bulunmuyor.</p>
        <button class="btn btn-primary btn-sm" onclick="openAddStudentModal()" style="margin-top: 12px; font-weight: 600;">➕ İlk Öğrenciyi Ekle</button>
      </div>
    `;
    detailContainer.innerHTML = `
      <div class="empty-detail-state">
        <div class="avatar-placeholder">👤</div>
        <h3>Öğrenci Detay Sayfası</h3>
        <p>Kayıtlı öğrenciniz bulunmadığı için detay gösterilemiyor. Sol taraftan yeni bir öğrenci ekleyerek başlayabilirsiniz.</p>
      </div>
    `;
    return;
  }

  if (!state.selectedStudentId || !state.students.find(s => s.id === state.selectedStudentId)) {
    state.selectedStudentId = state.students[0].id;
  }

  renderStudentPortfolioList();
  renderStudentDetailPane(state.selectedStudentId);
}

window.filterStudentsList = function() {
  renderStudentPortfolioList();
};

window.setStudentFilter = function(filterName) {
  state.studentListFilter = filterName;
  
  document.querySelectorAll('#student-filter-pills .filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === filterName);
  });
  
  renderStudentPortfolioList();
};

window.setStudentStatusFilter = function(statusName) {
  state.studentStatusFilter = statusName;
  
  document.querySelectorAll('#student-status-filter-pills .filter-pill').forEach(btn => {
    const isTumu = btn.id === 'btn-status-all' && statusName === 'Tümü';
    const isAct = btn.id === 'btn-status-active' && statusName === 'Aktif';
    const isLead = btn.id === 'btn-status-lead' && statusName === 'Ön Görüşmede';
    const isPas = btn.id === 'btn-status-passive' && statusName === 'Pasif';
    btn.classList.toggle('active', isTumu || isAct || isLead || isPas);
  });
  
  renderStudentPortfolioList();
};

window.selectStudentForDetail = function(studentId) {
  state.selectedStudentId = studentId;
  
  const selectIds = ['subjects-student-select', 'weekly-student-select', 'progress-student-select', 'coach-exams-student-select'];
  selectIds.forEach(id => {
    const select = document.getElementById(id);
    if (select) select.value = studentId;
  });

  renderStudentPortfolioList();
  renderStudentDetailPane(studentId);
};

window.jumpToStudentSection = function(studentId, sectionName) {
  state.selectedStudentId = studentId;
  
  const selectIds = ['subjects-student-select', 'weekly-student-select', 'progress-student-select', 'coach-exams-student-select'];
  selectIds.forEach(id => {
    const select = document.getElementById(id);
    if (select) select.value = studentId;
  });

  switchSection(sectionName);
};

function renderStudentPortfolioList() {
  const container = document.getElementById('students-portfolio-list');
  if (!container) return;

  const searchQuery = document.getElementById('student-search-input')?.value.toLowerCase() || '';
  const activeFilter = state.studentListFilter || 'Tümü';
  const activeStatusFilter = state.studentStatusFilter || 'Tümü';

  const filtered = state.students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery) ||
      student.surname.toLowerCase().includes(searchQuery) ||
      (student.notes && student.notes.toLowerCase().includes(searchQuery)) ||
      (student.examType && student.examType.toLowerCase().includes(searchQuery));
      
    let matchesFilter = true;
    if (activeFilter !== 'Tümü') {
      const type = (student.examType || '').toLowerCase();
      const notes = (student.notes || '').toLowerCase();
      
      if (activeFilter === 'Lisans GY-GK') {
        matchesFilter = type.includes('lisans') || notes.includes('lisans');
      } else if (activeFilter === 'Eğitim Bilimleri') {
        matchesFilter = type.includes('eğitim') || notes.includes('eğitim') || type.includes('egitim') || notes.includes('egitim');
      } else if (activeFilter === 'ÖABT Sınıf') {
        matchesFilter = type.includes('öabt') || notes.includes('öabt') || type.includes('oabt') || notes.includes('oabt');
      } else if (activeFilter === 'Önlisans GY-GK') {
        matchesFilter = type.includes('önlisans') || notes.includes('önlisans') || type.includes('onlisans') || notes.includes('onlisans');
      } else if (activeFilter === 'Matematik Odaklı') {
        matchesFilter = type.includes('matematik') || notes.includes('matematik') || type.includes('sayısal') || notes.includes('sayısal');
      } else {
        matchesFilter = student.examType === activeFilter ||
                        (student.tags && student.tags.includes(activeFilter));
      }
    }
    
    let matchesStatus = true;
    if (activeStatusFilter !== 'Tümü') {
      const statusMap = {
        'Aktif': 'active',
        'Ön Görüşmede': 'lead',
        'Pasif': 'passive'
      };
      const targetStatus = statusMap[activeStatusFilter];
      matchesStatus = (student.coachingStatus || 'active') === targetStatus;
    }
    
    return matchesSearch && matchesFilter && matchesStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: var(--space-lg) var(--space-xs); text-align: center;">
        <p style="color: var(--text-muted); font-size: var(--font-xs);">Aramaya uygun öğrenci bulunamadı.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(student => {
    const isSelected = state.selectedStudentId === student.id;
    const planCount = student.weeklyPlans ? student.weeklyPlans.length : 0;
    const targetText = student.targetScore ? `Hedef: ${student.targetScore} Puan` : 'Hedef Yok';
    const dotStatusClass = student.coachingStatus || 'active';

    // Tags
    const tags = [];
    if (student.examType) tags.push(student.examType);
    if (student.branch) tags.push(student.branch);
    const tagsHtml = tags.map(tag => `<span class="student-tag-pill">${escapeHtml(tag)}</span>`).join('');

    return `
      <div class="student-portfolio-card ${isSelected ? 'active' : ''}" onclick="selectStudentForDetail('${student.id}')">
        <div class="card-avatar">${getInitials(student.name, student.surname)}</div>
        <div class="card-content">
          <div class="card-name-row">
            <span class="card-name">${escapeHtml(student.name)} ${escapeHtml(student.surname)}</span>
            <span class="status-indicator-dot ${dotStatusClass}"></span>
          </div>
          <div class="card-details-row">
            <span>${targetText}</span>
            <span class="divider">•</span>
            <span>${planCount} Hafta</span>
          </div>
          <div class="card-tags-row">
            ${tagsHtml}
          </div>
        </div>
        <div class="card-arrow">❯</div>
      </div>
    `;
  }).join('');
}

function renderStudentDetailPane(studentId) {
  const container = document.getElementById('students-detail-container');
  if (!container) return;

  const student = getStudent(studentId);
  if (!student) {
    container.innerHTML = `
      <div class="empty-detail-state">
        <div class="avatar-placeholder">👤</div>
        <h3>Öğrenci Detay Sayfası</h3>
        <p>Öğrencinin detaylarını görüntülemek için sol taraftan bir öğrenci seçin.</p>
      </div>
    `;
    return;
  }

  const progress = calculateStudentProgress(student);
  const daysLeft = daysUntil(student.examDate);
  const recentExams = student.mockExams ? student.mockExams.slice(0, 3) : [];
  
  // Average net calculation
  let avgNet = 0;
  if (student.mockExams && student.mockExams.length > 0) {
    const total = student.mockExams.reduce((sum, e) => sum + (e.totalNet || 0), 0);
    avgNet = (total / student.mockExams.length).toFixed(2);
  }

  // Calculate questions solved in the last 7 days (this week)
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);
  const weeklyQuestions = (student.studyLogs || [])
    .filter(log => {
      const d = new Date(log.date);
      return d >= oneWeekAgo && d <= today;
    })
    .reduce((sum, log) => sum + (log.solvedCount || 0), 0);

  const target = parseInt(student.weeklyQuestionTarget) || 0;
  const pct = target > 0 ? Math.min(100, Math.round((weeklyQuestions / target) * 100)) : 0;

  container.innerHTML = `
    <div class="student-detail-view">
      <div class="detail-header">
        <div class="detail-profile">
          <div class="detail-avatar">${getInitials(student.name, student.surname)}</div>
          <div>
            <h2>${escapeHtml(student.name)} ${escapeHtml(student.surname)}</h2>
            <p>${escapeHtml(student.email || 'E-posta girilmedi')} • ${escapeHtml(student.phone || 'Telefon girilmedi')}</p>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-secondary btn-sm" onclick="openEditStudentModal('${student.id}')">✏️ Düzenle</button>
          <button class="btn btn-danger btn-sm" onclick="confirmDeleteStudent('${student.id}')">🗑️ Sil</button>
        </div>
      </div>
      
      <div class="detail-stats-grid">
        <div class="detail-stat-card">
          <div class="stat-label">Sınav Hedefi</div>
          <div class="stat-val-highlight" style="font-size: 1.02rem; line-height: 1.2; word-break: break-word; min-height: 2.1rem; display: flex; align-items: center;">
            ${escapeHtml(student.examType)}${student.branch ? ` - ${escapeHtml(student.branch)}` : ''}
          </div>
          <div class="stat-subtext">${student.targetScore ? `Hedef Puan: ${student.targetScore}` : 'Hedef puan yok'}</div>
        </div>
        <div class="detail-stat-card">
          <div class="stat-label">En Yakın Sınav</div>
          <div class="stat-val-highlight">${daysLeft !== null && daysLeft >= 0 ? `${daysLeft} Gün` : 'Tarih Girilmedi'}</div>
          <div class="stat-subtext">${student.examDate ? formatDate(student.examDate) : 'Sınav tarihi girilmedi'}</div>
        </div>
        <div class="detail-stat-card">
          <div class="stat-label">Konu İlerlemesi</div>
          <div class="stat-val-highlight">%${progress.percentage}</div>
          <div class="stat-subtext">${progress.completed} / ${progress.total} Konu Tamamlandı</div>
        </div>
        <div class="detail-stat-card">
          <div class="stat-label">Deneme Ortalaması</div>
          <div class="stat-val-highlight">${avgNet} Net</div>
          <div class="stat-subtext">${student.mockExams ? student.mockExams.length : 0} Adet Deneme Kayıtlı</div>
        </div>
      </div>

      <!-- Haftalık Soru Hedefi İlerlemesi -->
      <div class="detail-section-card" style="border: 1px solid rgba(16, 185, 129, 0.2); background: radial-gradient(circle at 10% 10%, rgba(16, 185, 129, 0.08) 0%, rgba(0,0,0,0) 40%), var(--bg-card);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:8px;">
          <h3 style="margin-bottom:0; display:flex; align-items:center; gap:6px;">🎯 Haftalık Soru Hedefi İlerlemesi</h3>
          <span style="font-weight:700; color:var(--text-accent); font-size:var(--font-sm);">${target > 0 ? `${weeklyQuestions} / ${target} Soru (%${pct})` : 'Hedef Belirlenmedi'}</span>
        </div>
        ${target > 0 ? `
          <div class="progress-bar lg" style="width:100%; margin-bottom:6px;">
            <div class="progress-fill" style="width:${pct}%; background:#10b981;"></div>
          </div>
          <p style="font-size:0.72rem; color:var(--text-muted); margin:0;">
            Öğrenci bu hafta (son 7 günde) toplam <strong>${weeklyQuestions}</strong> soru çözdü. Haftalık soru hedefine ulaşmak için <strong>${Math.max(0, target - weeklyQuestions)}</strong> soru kaldı.
          </p>
        ` : `
          <div class="progress-bar lg" style="width:100%; margin-bottom:6px; opacity:0.3;">
            <div class="progress-fill" style="width:0%;"></div>
          </div>
          <p style="font-size:0.72rem; color:var(--text-muted); margin:0;">
            Bu öğrenci için henüz haftalık soru hedefi belirlenmemiş. Düzenle butonundan hedef belirleyebilirsiniz.
          </p>
        `}
      </div>

      <div class="detail-section-card">
        <h3>⚡ Hızlı Erişim & İşlem Paneli</h3>
        <div class="shortcut-buttons-row">
          <button class="shortcut-btn" onclick="jumpToStudentSection('${student.id}', 'weekly')">
            <span class="btn-icon">📅</span>
            <strong>Haftalık Program</strong>
            <span>Ders planını yönetin</span>
          </button>
          <button class="shortcut-btn" onclick="jumpToStudentSection('${student.id}', 'subjects')">
            <span class="btn-icon">📚</span>
            <strong>Dersler & Konular</strong>
            <span>Konu listesini inceleyin</span>
          </button>
          <button class="shortcut-btn" onclick="jumpToStudentSection('${student.id}', 'coach-exams')">
            <span class="btn-icon">📈</span>
            <strong>Deneme Analizi</strong>
            <span>Deneme sonları ve net takibi</span>
          </button>
          <button class="shortcut-btn" onclick="jumpToStudentSection('${student.id}', 'progress')">
            <span class="btn-icon">📊</span>
            <strong>Gelişim Analitiği</strong>
            <span>Öğrencinin ilerleme durumu</span>
          </button>
        </div>
      </div>

      <div class="detail-section-card">
        <h3>🏆 KPSS Kilometre Taşları & Başarı Rozetleri</h3>
        <p style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 8px;">Öğrencinin çalışma hedeflerine ve net trendine göre kazandığı akademik rozetler.</p>
        <div class="milestones-badges-grid">
          ${renderMilestonesHtml(student)}
        </div>
      </div>

      <div class="detail-two-columns">
        <div class="detail-info-block">
          <h3>📋 Müsaitlik & Günlük Çalışma Saatleri</h3>
          <div class="info-content-box" style="display: flex; flex-direction: column; gap: 8px;">
            <div>
              <strong style="font-size: 0.78rem; color: var(--text-muted);">Haftalık Çalışma Saatleri / Düzeni:</strong>
              <p class="availability-text" style="margin-top: 4px; font-weight: 500;">${escapeHtml(student.availability || 'Çalışma saatleri girilmemiş.')}</p>
            </div>
            <hr class="box-divider">
            <div>
              <strong style="font-size: 0.78rem; color: var(--text-muted);">Öğrenci Notları:</strong>
              <p class="notes-text" style="margin-top: 4px;">${escapeHtml(student.notes || 'Herhangi bir not eklenmemiş.')}</p>
            </div>
          </div>
        </div>
        
        <div class="detail-info-block">
          <h3>🎯 Son Kaydedilen Denemeler</h3>
          <div class="info-content-box">
            ${recentExams.length === 0 ? `
              <p class="empty-text" style="color: var(--text-muted); font-style: italic; font-size: 0.8rem; text-align: center; margin-top: 40px;">Kayıtlı deneme sınavı bulunmuyor.</p>
            ` : `
              <div class="mini-exams-list">
                ${recentExams.map(exam => `
                  <div class="mini-exam-item">
                    <div>
                      <strong>${escapeHtml(exam.title)}</strong>
                      <span class="date">${formatDateShort(exam.date)}</span>
                    </div>
                    <div class="net-score">
                      <span class="net">${exam.totalNet.toFixed(2)} Net</span>
                      <span class="score">${exam.score || 0} Puan</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>

      <!-- İletişim, Şifre & Sohbet Paneli -->
      <div class="detail-two-columns" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:var(--space-lg); margin-top:var(--space-lg);">
        
        <!-- Şifre & Giriş Yönetimi -->
        <div class="detail-info-block" style="padding:var(--space-md); background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); display:flex; flex-direction:column; justify-content:space-between; min-height: 350px;">
          <div>
            <h3 style="margin-bottom:var(--space-sm); font-size:var(--font-md); color:var(--text-accent); display:flex; align-items:center; gap:6px;">🔑 Giriş Bilgileri & Şifre Yönetimi</h3>
            <p style="font-size:0.72rem; color:var(--text-muted); margin-bottom:var(--space-md); line-height:1.4;">Öğrencinin portala girmesi için kullanacağı giriş bilgileri ve şifre güncelleme alanı.</p>
            
            <div class="form-group" style="margin-bottom:var(--space-md);">
              <label style="font-size:0.75rem; color:var(--text-secondary); display:block; margin-bottom:4px;">E-Posta Adresi (Kullanıcı Adı):</label>
              <div style="display:flex; gap:6px;">
                <input type="text" readonly value="${escapeHtml(student.email || 'E-posta tanımlanmamış')}" id="coach-student-email-display-${student.id}" style="flex:1; padding:6px 10px; background:var(--bg-primary); border:1px solid var(--border-color); color:var(--text-secondary); border-radius:var(--radius-sm); font-size:0.75rem;">
                <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${escapeHtml(student.email)}') && showToast('E-posta kopyalandı!', 'success')" style="font-size:0.7rem; padding:4px 8px;">Kopyala 📋</button>
              </div>
            </div>
            
            <div class="form-group" style="margin-bottom:var(--space-md);">
              <label style="font-size:0.75rem; color:var(--text-secondary); display:block; margin-bottom:4px;">Portal Giriş Şifresi:</label>
              <div style="display:flex; gap:6px;">
                <input type="text" value="${escapeHtml(student.password || '1234')}" id="coach-student-password-input-${student.id}" style="flex:1; padding:6px 10px; background:var(--bg-primary); border:1px solid var(--border-color); color:var(--text-primary); border-radius:var(--radius-sm); font-size:0.75rem;">
                <button class="btn btn-primary btn-sm" onclick="saveStudentPasswordFromDetails('${student.id}')" style="font-size:0.7rem; padding:4px 8px; font-weight:600;">Güncelle 💾</button>
              </div>
            </div>
          </div>
          <div style="font-size:0.7rem; color:var(--text-muted); line-height:1.4; padding-top:var(--space-sm); border-top:1px dashed rgba(255,255,255,0.04);">
            ℹ️ Öğrenci portalı giriş adresi ana giriş ekranındaki "Öğrenci Girişi" sekmesindedir. Varsayılan şifre tüm yeni öğrenciler için 1234'tür.
          </div>
        </div>
        
        <!-- Sohbet / İletişim Kutusu -->
        <div class="detail-info-block" style="padding:var(--space-md); background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); display:flex; flex-direction:column; min-height: 350px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0; font-size:var(--font-md); color:#10b981; display:flex; align-items:center; gap:6px;">💬 Öğrenci ile Mesajlaşma (Sohbet)</h3>
            <button class="btn btn-secondary btn-sm" onclick="clearStudentChat('${student.id}')" style="padding:2px 8px; font-size:0.68rem; color:#ef4444; border-color:rgba(239,68,68,0.2); border-radius:6px; font-weight:600;">🧹 Sohbeti Temizle</button>
          </div>
          <p style="font-size:0.72rem; color:var(--text-muted); margin-bottom:var(--space-sm);">Öğrenciden gelen bildirimleri görün ve çift yönlü iletişimi sürdürün.</p>
          
          <!-- Chat box history -->
          <div id="coach-student-chat-history-${student.id}" style="flex:1; overflow-y:auto; padding:8px; display:flex; flex-direction:column; gap:8px; background:rgba(0,0,0,0.15); border-radius:var(--radius-sm); margin-bottom:8px; border:1px solid var(--border-color); max-height: 180px; min-height: 150px;">
            <!-- Render messages here -->
            ${renderCoachStudentChatHistory(student)}
          </div>
          
          <!-- Chat reply input -->
          <div style="display:flex; gap:6px;">
            <input type="text" id="coach-student-chat-input-${student.id}" onkeydown="if(event.key === 'Enter') sendCoachChatMessage('${student.id}')" placeholder="Öğrenciye mesaj yazın..." style="flex:1; padding:8px; background:var(--bg-primary); border:1px solid var(--border-color); color:var(--text-primary); border-radius:var(--radius-sm); font-size:0.75rem;">
            <button class="btn btn-primary btn-sm" onclick="sendCoachChatMessage('${student.id}')" style="padding:6px 12px; font-size:0.75rem; font-weight:600;">Gönder</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============================================
// RENDERING: SUBJECTS
// ============================================

function populateStudentSelectors() {
  const selectors = ['subjects-student-select', 'weekly-student-select', 'progress-student-select', 'coach-exams-student-select', 'coach-sessions-student-select'];

  selectors.forEach(selectorId => {
    const select = document.getElementById(selectorId);
    const currentValue = select.value;

    select.innerHTML = '<option value="">-- Öğrenci Seçin --</option>';
    state.students.forEach(student => {
      const option = document.createElement('option');
      option.value = student.id;
      option.textContent = `${student.name} ${student.surname} (${student.examType})`;
      select.appendChild(option);
    });

    // Restore selection
    if (currentValue && state.students.find(s => s.id === currentValue)) {
      select.value = currentValue;
    } else if (state.selectedStudentId) {
      select.value = state.selectedStudentId;
    }
  });
}

function renderSubjectsSection() {
  populateStudentSelectors();

  const studentId = document.getElementById('subjects-student-select').value;
  const emptyState = document.getElementById('subjects-empty');
  const subjectsList = document.getElementById('subjects-list');

  if (!studentId) {
    emptyState.classList.remove('hidden');
    emptyState.style.display = '';
    subjectsList.innerHTML = '';
    return;
  }

  emptyState.style.display = 'none';

  const student = getStudent(studentId);
  if (!student) return;

  // Remember which subject accordions were open before re-rendering
  const openSubjectIds = Array.from(subjectsList.querySelectorAll('.subject-item.open'))
    .map(el => el.dataset.subjectId);

  subjectsList.innerHTML = student.subjects.map(subject => {
    const completedCount = subject.topics.filter(t => t.status === 'completed').length;
    const totalCount = subject.topics.length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isOpen = openSubjectIds.includes(subject.id);

    return `
      <div class="subject-item ${isOpen ? 'open' : ''}" data-subject-id="${subject.id}">
        <div class="subject-header" onclick="toggleSubject(this)">
          <div class="subject-title">
            <div class="subject-icon">${subject.icon}</div>
            <div>
              <h3>${escapeHtml(subject.name)}</h3>
              <span class="subject-count">${completedCount}/${totalCount} konu tamamlandı (%${percentage})</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:var(--space-md);">
            <div class="progress-bar" style="width:120px;">
              <div class="progress-fill" style="width:${percentage}%"></div>
            </div>
            <span class="chevron">▼</span>
          </div>
        </div>
        <div class="subject-body">
          <div class="add-topic-row">
            <input type="text" placeholder="Yeni konu adı..." id="new-topic-${subject.id}">
            <button class="btn btn-primary btn-sm" onclick="handleAddTopic('${studentId}', '${subject.id}')">➕ Ekle</button>
          </div>
          <div class="topic-list">
            ${subject.topics.map(topic => renderTopicItem(studentId, subject.id, topic)).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderTopicItem(studentId, subjectId, topic) {
  const priorityLabels = { high: '🔴 Yüksek', medium: '🟡 Orta', low: '🟢 Düşük' };
  const statusLabels = { not_started: '❌ Başlanmadı', in_progress: '🔄 Devam Ediyor', completed: '✅ Tamamlandı' };

  return `
    <div class="topic-item">
      <span class="topic-name">${escapeHtml(topic.name)}</span>
      <div class="topic-controls">
        <select onchange="updateTopicPriority('${studentId}','${subjectId}','${topic.id}',this.value); renderSubjectsSection();" title="Öncelik">
          <option value="high" ${topic.priority === 'high' ? 'selected' : ''}>🔴 Yüksek</option>
          <option value="medium" ${topic.priority === 'medium' ? 'selected' : ''}>🟡 Orta</option>
          <option value="low" ${topic.priority === 'low' ? 'selected' : ''}>🟢 Düşük</option>
        </select>
        <select onchange="updateTopicStatus('${studentId}','${subjectId}','${topic.id}',this.value); renderSubjectsSection();" title="Durum">
          <option value="not_started" ${topic.status === 'not_started' ? 'selected' : ''}>❌ Başlanmadı</option>
          <option value="in_progress" ${topic.status === 'in_progress' ? 'selected' : ''}>🔄 Devam Ediyor</option>
          <option value="completed" ${topic.status === 'completed' ? 'selected' : ''}>✅ Tamamlandı</option>
        </select>
        <select onchange="updateTopicRating('${studentId}','${subjectId}','${topic.id}',this.value); renderSubjectsSection();" title="Bitirme Derecesi">
          <option value="" ${!topic.rating ? 'selected' : ''}>🔘 Derece Yok</option>
          <option value="excellent" ${topic.rating === 'excellent' ? 'selected' : ''}>🌟 Çok Başarılı</option>
          <option value="improvable" ${topic.rating === 'improvable' ? 'selected' : ''}>📈 Geliştirilebilir</option>
          <option value="needs_work" ${topic.rating === 'needs_work' ? 'selected' : ''}>🔁 Tekrar Çalış</option>
        </select>
        <button class="delete-topic" onclick="deleteTopic('${studentId}','${subjectId}','${topic.id}'); renderSubjectsSection();" title="Konuyu sil">🗑️</button>
      </div>
    </div>
  `;
}

function toggleSubject(headerEl) {
  const subjectItem = headerEl.closest('.subject-item');
  subjectItem.classList.toggle('open');
}

function handleAddTopic(studentId, subjectId) {
  const input = document.getElementById(`new-topic-${subjectId}`);
  const name = input.value.trim();
  if (!name) {
    showToast('Lütfen konu adı girin!', 'error');
    return;
  }
  addTopic(studentId, subjectId, name);
  input.value = '';
  renderSubjectsSection();
}

// ============================================
// RENDERING: WEEKLY PLAN
// ============================================

window.renderWeeklySection = function() {
  populateStudentSelectors();

  const studentId = document.getElementById('weekly-student-select').value;
  const emptyState = document.getElementById('weekly-empty');
  const weeksContainer = document.getElementById('weeks-container');
  const routineEl = document.getElementById('weekly-student-routine');

  if (!studentId) {
    emptyState.style.display = '';
    document.getElementById('weekly-dnd-layout').classList.add('hidden');
    weeksContainer.innerHTML = '';
    if (routineEl) routineEl.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  document.getElementById('weekly-dnd-layout').classList.remove('hidden');
  
  const student = getStudent(studentId);
  if (!student) return;

  // Render student routine box
  if (routineEl) {
    let workStatusText = 'Belirtilmedi';
    if (student.workStatus === 'none') workStatusText = '💼 Çalışmıyor (Sadece Sınava Hazırlık)';
    else if (student.workStatus === 'active-job') workStatusText = '💼 Çalışıyor (Tam Zamanlı)';
    else if (student.workStatus === 'part-time') workStatusText = '💼 Çalışıyor / Okuyor (Yarı Zamanlı)';

    let workHoursHtml = '';
    if (student.workStatus !== 'none' && student.workHours) {
      workHoursHtml = `<span style="margin-left: 15px; color:var(--text-accent);">⏰ Mesai: <strong>${escapeHtml(student.workHours)}</strong></span>`;
    }

    routineEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <strong>👤 Öğrenci Rutini:</strong> <span style="margin-left: 10px; color:var(--text-accent); font-weight:600;">${workStatusText}</span>
          ${workHoursHtml}
          ${student.dailyHours ? `<span style="margin-left: 15px; color:var(--text-primary);">🎯 Günlük Hedef: <strong>${student.dailyHours} Saat</strong></span>` : ''}
        </div>
        <div>
          <button class="btn btn-secondary btn-sm" onclick="openEditStudentModal('${studentId}')" style="padding: 4px 8px; font-size: 0.75rem;">✏️ Rutini Düzenle</button>
        </div>
      </div>
      ${student.availability ? `<div style="margin-top:8px; padding-top:8px; border-top:1px dashed rgba(var(--accent-rgb), 0.2); color:var(--text-secondary);">⏰ <strong>Müsaitlik / Çalışma Saatleri:</strong> ${escapeHtml(student.availability)}</div>` : ''}
    `;
    routineEl.style.display = 'block';
  }

  // Update dnd video select filter options based on examType
  const dndSelect = document.getElementById('dnd-video-subject-select');
  if (dndSelect) {
    const examType = student.examType;
    let dndSubjects = ['Tarih', 'Coğrafya', 'Türkçe', 'Matematik', 'Vatandaşlık', 'Güncel Bilgiler'];
    if (examType === 'AGS') {
      dndSubjects = ['Tarih', 'Coğrafya', 'Türkçe', 'Matematik', 'Eğitim Bilimleri ve TMES', 'Eğitim Mevzuatı'];
    }
    const currentVal = dndSelect.value;
    dndSelect.innerHTML = `<option value="All">Tüm Dersler</option>` + dndSubjects.map(sub => `
      <option value="${sub}">${sub}</option>
    `).join('');
    if (dndSelect.querySelector(`option[value="${currentVal}"]`)) {
      dndSelect.value = currentVal;
    } else {
      dndSelect.value = 'All';
    }
  }

  // Update dnd topic select filter options dynamically based on student's subjects
  const dndTopicSelect = document.getElementById('dnd-topic-subject-select');
  if (dndTopicSelect) {
    const currentVal = dndTopicSelect.value;
    const studentSubjects = student.subjects.map(s => s.name);
    dndTopicSelect.innerHTML = `<option value="All">Tüm Dersler</option>` + studentSubjects.map(sub => `
      <option value="${sub}">${sub}</option>
    `).join('');
    if (dndTopicSelect.querySelector(`option[value="${currentVal}"]`)) {
      dndTopicSelect.value = currentVal;
    } else {
      dndTopicSelect.value = 'All';
    }
  }

  // Planlanmamış konuları sol panele render et
  renderDndAvailableTopics(student);

  // Eğer videolar sekmesi aktifse, videolar listesini de çiz
  const videosTab = document.getElementById('sidebar-tab-videos');
  if (videosTab && videosTab.classList.contains('active')) {
    renderDndAvailableVideos();
  }

  if (student.weeklyPlans.length === 0) {
    weeksContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📅</div>
        <h3>Henüz haftalık plan yok</h3>
        <p>"Yeni Hafta Ekle" butonuna tıklayarak ilk haftayı oluşturun.</p>
      </div>
    `;
    return;
  }

  // Remember which week cards were open
  const openWeekIds = Array.from(document.querySelectorAll('.week-card.open'))
    .map(card => card.dataset.weekId);

  weeksContainer.innerHTML = student.weeklyPlans.map(week => {
    const completedItems = week.items.filter(i => i.completed).length;
    const totalItems = week.items.length;
    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return `
      <div class="week-card" data-week-id="${week.id}">
        <div class="week-header" onclick="this.closest('.week-card').classList.toggle('open')">
          <h3>
            📅 Hafta ${week.weekNumber}
            <span class="week-dates">(${formatDateShort(week.startDate)} - ${formatDateShort(week.endDate)})</span>
          </h3>
          <div class="week-progress-mini">
            <span style="font-size:var(--font-sm);color:var(--text-secondary);">${completedItems}/${totalItems}</span>
            <div class="progress-bar" style="width:80px;">
              <div class="progress-fill" style="width:${percentage}%"></div>
            </div>
            <span class="progress-percentage" style="font-size:var(--font-sm);">%${percentage}</span>
            <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); confirmDeleteWeek('${studentId}','${week.id}', ${week.weekNumber})" title="Haftayı sil">🗑️</button>
          </div>
        </div>
        <div class="week-body" style="display:none;">
          ${week.notes ? `<p style="color:var(--text-muted);font-size:var(--font-sm);margin-bottom:var(--space-md);font-style:italic;">📝 ${escapeHtml(week.notes)}</p>` : ''}
          <div class="week-actions-bar" style="display:flex; gap:10px; margin-bottom:var(--space-md); flex-wrap:wrap; border-bottom: 1px dashed rgba(var(--accent-rgb), 0.15); padding-bottom: 10px;">
            <button class="btn btn-secondary btn-sm" onclick="printWeeklyPlan('${studentId}', '${week.id}')" style="display:flex; align-items:center; gap:6px; font-size: 0.75rem; padding: 4px 8px;">
              📄 PDF / Yazdır
            </button>
            <button class="btn btn-secondary btn-sm" onclick="copyWeeklyPlanAsText('${studentId}', '${week.id}')" style="display:flex; align-items:center; gap:6px; font-size: 0.75rem; padding: 4px 8px;">
              📋 Metin Olarak Kopyala
            </button>
            <button class="btn btn-secondary btn-sm" onclick="shareWeeklyPlanOnWhatsapp('${studentId}', '${week.id}')" style="display:flex; align-items:center; gap:6px; font-size: 0.75rem; padding: 4px 8px; background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.2); color: #10b981;">
              💬 WhatsApp ile Gönder
            </button>
          </div>
          ${renderDaysGrid(studentId, student, week)}
          ${renderAddWeekItemForm(studentId, student, week)}
        </div>
      </div>
    `;
  }).join('');

  // Add click handlers for week cards to toggle body visibility
  document.querySelectorAll('.week-card').forEach(card => {
    const header = card.querySelector('.week-header');
    const body = card.querySelector('.week-body');
    const weekId = card.dataset.weekId;

    // Restore open state or default to opening the first week card
    const shouldBeOpen = openWeekIds.includes(weekId) || (openWeekIds.length === 0 && card === document.querySelector('.week-card'));

    if (shouldBeOpen) {
      body.style.display = 'block';
      card.classList.add('open');
    } else {
      body.style.display = 'none';
      card.classList.remove('open');
    }

    header.addEventListener('click', (e) => {
      if (e.target.closest('.btn')) return;
      body.style.display = body.style.display === 'none' ? 'block' : 'none';
    });
  });
}

function renderDaysGrid(studentId, student, week) {
  const DAYS = [
    { id: 'pazartesi', name: 'Pazartesi' },
    { id: 'sali', name: 'Salı' },
    { id: 'carsamba', name: 'Çarşamba' },
    { id: 'persembe', name: 'Perşembe' },
    { id: 'cuma', name: 'Cuma' },
    { id: 'cumartesi', name: 'Cumartesi' },
    { id: 'pazar', name: 'Pazar' }
  ];

  let html = '<div class="days-grid">';
  DAYS.forEach(dayObj => {
    const itemsForDay = week.items.filter(item => (item.day || 'pazartesi') === dayObj.id);

    // Sort items chronologically by time slot, then by sequence order
    itemsForDay.sort((a, b) => {
      const timeA = getTimeValue(a.time);
      const timeB = getTimeValue(b.time);
      if (timeA !== timeB) {
        return timeA.localeCompare(timeB);
      }
      return (a.order || 0) - (b.order || 0);
    });

    // Calculate total scheduled hours for this day
    const totalHours = itemsForDay.reduce((sum, item) => sum + parseHours(item.time), 0);

    // Build day header text with target comparison
    let dayHeaderHtml = dayObj.name;
    if (totalHours > 0) {
      if (student.dailyHours) {
        dayHeaderHtml += ` <span class="day-hours-summary ${totalHours >= student.dailyHours ? 'target-met' : ''}">${totalHours}/${student.dailyHours} sa</span>`;
      } else {
        dayHeaderHtml += ` <span class="day-hours-summary">${totalHours} sa</span>`;
      }
    } else if (student.dailyHours) {
      dayHeaderHtml += ` <span class="day-hours-summary empty">0/${student.dailyHours} sa</span>`;
    }

    html += `
      <div class="day-column" ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)" ondrop="handleDrop(event, '${studentId}', '${week.id}', '${dayObj.id}')">
        <div class="day-header">${dayHeaderHtml}</div>
        <div class="day-items">
          ${itemsForDay.map(item => renderWeekItem(studentId, student, week, item)).join('')}
          ${itemsForDay.length === 0 ? '<div style="font-size:0.75rem; color:var(--text-muted); text-align:center; margin-top:10px;">Boş</div>' : ''}
        </div>
      </div>
    `;
  });
  html += '</div>';
  return html;
}

function renderWeekItem(studentId, student, week, item) {
  let subjectName = '—';
  let topicName = '—';
  let topicRating = '';

  for (const subject of student.subjects) {
    if (subject.id === item.subjectId) {
      subjectName = subject.name;
      const topic = subject.topics.find(t => t.id === item.topicId);
      if (topic) {
        topicName = topic.name;
        topicRating = topic.rating || '';
      }
      break;
    }
  }

  let ratingBadgeHtml = '';
  if (item.completed && topicRating) {
    const ratingLabels = {
      excellent: '🌟 Çok Başarılı',
      improvable: '📈 Geliştirilebilir',
      needs_work: '🔁 Tekrar Çalış'
    };
    const label = ratingLabels[topicRating] || '';
    if (label) {
      const styles = {
        excellent: 'background: rgba(234, 179, 8, 0.12); color: #ca8a04; border: 1px solid rgba(234, 179, 8, 0.25);',
        improvable: 'background: rgba(59, 130, 246, 0.12); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.25);',
        needs_work: 'background: rgba(239, 68, 68, 0.12); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.25);'
      };
      const style = styles[topicRating] || '';
      ratingBadgeHtml = `
        <span class="rating-badge rating-${topicRating}" style="font-size: 0.65rem; padding: 2px 6px; border-radius: 10px; font-weight: 600; display: inline-flex; align-items: center; gap: 2px; margin-left: 6px; vertical-align: middle; ${style}">
          ${label}
        </span>
      `;
    }
  }

  if (!item.activities) item.activities = [];

  const activityOptions = [
    { id: 'video', label: '🎥 Konu/Video', class: 'active' },
    { id: 'soru', label: '✏️ Soru', class: 'active info' },
    { id: 'deneme', label: '🎯 Deneme', class: 'active danger' },
    { id: 'geneltekr', label: '🔁 G. Tekrar', class: 'active warning' },
    { id: 'haftalik', label: '📅 H. Tekrar', class: 'active success' }
  ];

  const activitiesHtml = activityOptions.map(opt => {
    const isActive = item.activities.includes(opt.id);
    return `<div class="activity-badge ${isActive ? opt.class : ''}" onclick="toggleActivity('${studentId}', '${week.id}', '${item.id}', '${opt.id}'); event.stopPropagation();">
      ${opt.label}
    </div>`;
  }).join('');

  // Time Badge
  const isTimeEmpty = !item.time;
  const timeBadgeHtml = `
    <span class="item-time-badge ${isTimeEmpty ? 'empty' : ''}" onclick="editWeekItemTime('${studentId}', '${week.id}', '${item.id}'); event.stopPropagation();" title="Çalışma saatini düzenle">
      ⏰ ${escapeHtml(item.time || 'Saat Ekle')}
    </span>
  `;

  // Work Conflict Detection
  let conflictBadgeHtml = '';
  if (student.workStatus !== 'none' && student.workHours && item.time) {
    if (hasConflict(student.workHours, item.time)) {
      conflictBadgeHtml = `
        <span class="conflict-badge" title="Mesai saatleri ile çakışıyor! (Mesai: ${escapeHtml(student.workHours)})">
          ⚠️ Çakışma
        </span>
      `;
    }
  }

  return `
    <div class="week-plan-item ${item.completed ? 'completed' : ''}">
      <div class="item-header-top" style="display: flex; align-items: flex-start; gap: var(--space-xs); width: 100%;">
        <div class="item-checkbox ${item.completed ? 'checked' : ''}"
             onclick="toggleWeekItemComplete('${studentId}','${week.id}','${item.id}'); renderWeeklySection(); event.stopPropagation();"
             title="Tamamlandı olarak işaretle" style="margin-top: 2px;">
          ${item.completed ? '✓' : ''}
        </div>
        <div style="flex: 1; min-width: 0;">
          <span class="item-subject" style="display: block; font-weight: bold; font-size: 0.75rem; color: var(--text-accent);">${escapeHtml(subjectName)}</span>
          <span class="item-topic" style="display: block; font-weight: 600; font-size: 0.85rem; margin-top: 2px; ${item.completed ? 'text-decoration:line-through;opacity:0.6;' : ''}">${escapeHtml(topicName)}${ratingBadgeHtml}</span>
          <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-top: 4px;">
            ${timeBadgeHtml}
            ${conflictBadgeHtml}
          </div>
        </div>
      </div>
      
      <div class="activities-container" style="margin-top: 6px; width: 100%;">
        ${activitiesHtml}
      </div>
      
      ${item.notes ? `<div class="item-notes" onclick="editWeekItemNotes('${studentId}','${week.id}','${item.id}'); event.stopPropagation();" style="margin-top: 6px; width: 100%; font-size: 0.7rem; color: var(--text-muted); background: rgba(var(--accent-rgb), 0.05); border-left: 2px solid var(--text-accent); padding: 4px 6px; border-radius: 4px; cursor: pointer; word-break: break-word; text-align: left;" title="Notu düzenlemek için tıklayın">📝 ${escapeHtml(item.notes)}</div>` : ''}
      
      <div class="item-actions-footer" style="display: flex; justify-content: space-between; align-items: center; width: 100%; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 6px; margin-top: 6px;">
        <div style="display: flex; align-items: center; gap: 6px;">
          <button class="order-btn" onclick="moveWeekItem('${studentId}','${week.id}','${item.id}','up'); event.stopPropagation();" title="Yukarı Taşı" style="background: none; border: none; cursor: pointer; font-size: 0.7rem; color: var(--text-muted); padding: 2px;">▲</button>
          <button class="order-btn" onclick="moveWeekItem('${studentId}','${week.id}','${item.id}','down'); event.stopPropagation();" title="Aşağı Taşı" style="background: none; border: none; cursor: pointer; font-size: 0.7rem; color: var(--text-muted); padding: 2px;">▼</button>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button class="item-note-btn" onclick="editWeekItemNotes('${studentId}','${week.id}','${item.id}'); event.stopPropagation();" title="Not Ekle/Düzenle" style="background: none; border: none; cursor: pointer; font-size: 0.8rem; opacity: 0.7; padding: 2px; transition: opacity 0.15s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.7">📝</button>
          <button class="item-delete" onclick="removeWeekItem('${studentId}','${week.id}','${item.id}'); renderWeeklySection(); event.stopPropagation();" title="Kaldır" style="background: none; border: none; cursor: pointer; font-size: 0.8rem; opacity: 0.7; padding: 2px; transition: opacity 0.15s; color: #ef4444;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.7">🗑️</button>
        </div>
      </div>
    </div>
  `;
}

window.editWeekItemTime = function(studentId, weekId, itemId) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;
  const item = week.items.find(i => i.id === itemId);
  if (!item) return;

  const newTime = prompt("Bu çalışma için saat veya süre girin (Örn: 19:00 - 21:00 veya 2 saat):", item.time || "");
  if (newTime !== null) {
    item.time = newTime.trim();
    saveState();
    renderWeeklySection();
    showToast("Çalışma saati güncellendi.", "success");
  }
};

window.editWeekItemNotes = function(studentId, weekId, itemId) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;
  const item = week.items.find(i => i.id === itemId);
  if (!item) return;

  const newNotes = prompt("Bu çalışma için not veya açıklama girin:", item.notes || "");
  if (newNotes !== null) {
    item.notes = newNotes.trim();
    saveState();
    renderWeeklySection();
    showToast("Açıklama güncellendi.", "success");
  }
};

window.toggleActivity = function(studentId, weekId, itemId, activityId) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;
  const item = week.items.find(i => i.id === itemId);
  if (!item) return;

  if (!item.activities) item.activities = [];
  
  if (item.activities.includes(activityId)) {
    item.activities = item.activities.filter(a => a !== activityId);
  } else {
    item.activities.push(activityId);
  }
  
  saveState();
  renderWeeklySection();
};

function renderAddWeekItemForm(studentId, student, week) {
  const subjectOptions = student.subjects.map(s =>
    `<option value="${s.id}">${s.icon} ${s.name}</option>`
  ).join('');

  const dayOptions = [
    { id: 'pazartesi', name: 'Pazartesi' },
    { id: 'sali', name: 'Salı' },
    { id: 'carsamba', name: 'Çarşamba' },
    { id: 'persembe', name: 'Perşembe' },
    { id: 'cuma', name: 'Cuma' },
    { id: 'cumartesi', name: 'Cumartesi' },
    { id: 'pazar', name: 'Pazar' }
  ].map(d => `<option value="${d.id}">${d.name}</option>`).join('');

  return `
    <div class="add-week-item-row" style="margin-top: var(--space-md);">
      <select id="week-day-${week.id}" style="width: 120px;">
        ${dayOptions}
      </select>
      <select id="week-subject-${week.id}" onchange="updateWeekTopicOptions('${studentId}','${week.id}')" style="flex:1;">
        <option value="">Ders seçin</option>
        ${subjectOptions}
      </select>
      <select id="week-topic-${week.id}" style="flex:1;">
        <option value="">Konu seçin</option>
      </select>
      <input type="text" id="week-notes-${week.id}" placeholder="Notlar veya Ekstra Konu/Hedef Detayları..." style="flex:1;">
      <button class="btn btn-primary btn-sm" onclick="handleAddWeekItem('${studentId}','${week.id}')">➕ Ekle</button>
    </div>
  `;
}

window.updateWeekTopicOptions = function(studentId, weekId) {
  const student = getStudent(studentId);
  if (!student) return;

  const subjectSelect = document.getElementById(`week-subject-${weekId}`);
  const topicSelect = document.getElementById(`week-topic-${weekId}`);

  const subjectId = subjectSelect.value;
  topicSelect.innerHTML = '<option value="">Konu seçin</option>';

  if (!subjectId) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  subject.topics.forEach(topic => {
    const option = document.createElement('option');
    option.value = topic.id;
    option.textContent = topic.name;
    topicSelect.appendChild(option);
  });
};

// ============================================
// DRAG AND DROP WEEKLY PLAN
// ============================================

let draggedTopic = null;

function renderDndAvailableTopics(student) {
  const container = document.getElementById('dnd-available-topics');
  container.innerHTML = '';
  
  const showPlannedToggle = document.getElementById('dnd-show-planned-toggle');
  const showPlanned = showPlannedToggle ? showPlannedToggle.checked : false;

  const topicSubjectSelect = document.getElementById('dnd-topic-subject-select');
  const selectedSubject = topicSubjectSelect ? topicSubjectSelect.value : 'All';

  const plannedCounts = {};
  student.weeklyPlans.forEach(week => {
    week.items.forEach(item => {
      plannedCounts[item.topicId] = (plannedCounts[item.topicId] || 0) + 1;
    });
  });
  
  let availableCount = 0;

  student.subjects.forEach(subject => {
    if (selectedSubject !== 'All' && subject.name !== selectedSubject) {
      return;
    }

    subject.topics.forEach(topic => {
      const planCount = plannedCounts[topic.id] || 0;
      const isPlanned = planCount > 0;
      
      if (showPlanned || !isPlanned) {
        availableCount++;
        const el = document.createElement('div');
        el.className = 'dnd-topic-card';
        if (isPlanned) {
          el.className += ' planned';
        }
        el.draggable = true;
        el.dataset.subjectId = subject.id;
        el.dataset.topicId = topic.id;
        
        let badgeHtml = '';
        if (isPlanned) {
          badgeHtml = `<span style="font-size: 0.65rem; padding: 2px 6px; background: rgba(16, 185, 129, 0.15); color: #10b981; border-radius: 4px; font-weight: 600; margin-left: auto; white-space: nowrap;">✓ ${planCount}x</span>`;
        }
        
        el.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:2px; flex:1;">
            <span class="dnd-subject">${escapeHtml(subject.name)}</span>
            <span style="font-size: var(--font-sm);">${escapeHtml(topic.name)}</span>
          </div>
          ${badgeHtml}
        `;
        
        el.addEventListener('dragstart', handleDragStart);
        el.addEventListener('dragend', handleDragEnd);
        
        container.appendChild(el);
      }
    });
  });

  if (availableCount === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:var(--font-sm);padding:var(--space-md);text-align:center;">Görüntülenecek konu bulunmuyor.</p>';
  }
}

function handleDragStart(e) {
  draggedTopic = {
    subjectId: this.dataset.subjectId,
    topicId: this.dataset.topicId
  };
  this.classList.add('dragging');
  e.dataTransfer.setData('text/plain', this.dataset.topicId);
  e.dataTransfer.effectAllowed = 'copyMove';
}

function handleDragEnd(e) {
  this.classList.remove('dragging');
  draggedTopic = null;
  document.querySelectorAll('.week-body').forEach(el => el.classList.remove('drag-over'));
}

window.handleDragOver = function(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  e.currentTarget.classList.add('drag-over');
};

window.handleDragLeave = function(e) {
  e.currentTarget.classList.remove('drag-over');
};

window.handleDrop = function(e, studentId, weekId, day) {
  e.preventDefault();
  document.querySelectorAll('.day-column').forEach(el => el.classList.remove('drag-over'));
  
  const student = getStudent(studentId);
  if (!student) return;

  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  if (draggedTopic) {
    addWeekItem(studentId, weekId, draggedTopic.subjectId, draggedTopic.topicId, '', day);
    renderWeeklySection();
  } else if (draggedVideo) {
    const subject = student.subjects.find(s => s.name.toLowerCase() === draggedVideo.subject.toLowerCase()) 
                 || student.subjects[0];
    
    if (!subject) {
      showToast('Öğrencinin ders programında uygun ders bulunamadı!', 'error');
      return;
    }

    const cleanVideoTitle = draggedVideo.title.toLowerCase();
    let matchedTopic = subject.topics.find(t => {
      return cleanVideoTitle.includes(t.name.toLowerCase()) || t.name.toLowerCase().includes(cleanVideoTitle);
    });

    if (matchedTopic) {
      addVideoToWeeklyPlan(studentId, weekId, subject, matchedTopic, draggedVideo, day);
    } else {
      openVideoTopicMatchModal(studentId, weekId, subject, draggedVideo, day);
    }
  }
};

function addVideoToWeeklyPlan(studentId, weekId, subject, matchedTopic, video, day) {
  const student = getStudent(studentId);
  if (!student) return;
  const week = student.weeklyPlans.find(w => w.id === weekId);
  if (!week) return;

  const exists = week.items.find(item => item.topicId === matchedTopic.id);
  if (exists) {
    if (!exists.notes.includes(video.title)) {
      exists.notes = exists.notes ? `${exists.notes} | 🎥 ${video.title}` : `🎥 ${video.title}`;
      if (!exists.activities.includes('video')) {
        exists.activities.push('video');
      }
      saveState();
      showToast('Video mevcut konunun notlarına eklendi!', 'success');
    } else {
      showToast('Bu video zaten plana eklenmiş!', 'info');
    }
  } else {
    const sameDayItems = week.items.filter(item => (item.day || 'pazartesi') === day);
    const maxOrder = sameDayItems.reduce((max, i) => Math.max(max, i.order || 0), -1);
    const order = maxOrder + 1;

    const newItem = {
      id: generateId(),
      subjectId: subject.id,
      topicId: matchedTopic.id,
      day: day,
      time: '',
      activities: ['video'],
      notes: `🎥 İzle: ${video.title} (${video.duration || '—'})`,
      completed: false,
      order
    };
    week.items.push(newItem);
    saveState();
    showToast('Video çalışması plana eklendi!', 'success');
  }

  renderWeeklySection();
}

function openVideoTopicMatchModal(studentId, weekId, subject, video, day) {
  document.getElementById('video-match-title').textContent = video.title;
  
  const select = document.getElementById('video-match-topic-select');
  select.innerHTML = '';
  
  subject.topics.forEach(topic => {
    const opt = document.createElement('option');
    opt.value = topic.id;
    opt.textContent = topic.name;
    select.appendChild(opt);
  });

  const saveBtn = document.getElementById('video-match-save-btn');
  saveBtn.onclick = function() {
    const selectedTopicId = select.value;
    const matchedTopic = subject.topics.find(t => t.id === selectedTopicId);
    if (matchedTopic) {
      addVideoToWeeklyPlan(studentId, weekId, subject, matchedTopic, video, day);
      closeModal('video-match-modal');
    }
  };

  openModal('video-match-modal');
}

window.handleAddWeekItem = function(studentId, weekId) {
  const daySelect = document.getElementById(`week-day-${weekId}`);
  const subjectSelect = document.getElementById(`week-subject-${weekId}`);
  const topicSelect = document.getElementById(`week-topic-${weekId}`);
  const notesInput = document.getElementById(`week-notes-${weekId}`);

  const day = daySelect ? daySelect.value : 'pazartesi';
  const subjectId = subjectSelect.value;
  const topicId = topicSelect.value;

  if (!subjectId || !topicId) {
    showToast('Lütfen ders ve konu seçin!', 'error');
    return;
  }

  addWeekItem(studentId, weekId, subjectId, topicId, notesInput.value.trim(), day);
  
  // Clear inputs to allow adding multiple topics in a row easily
  topicSelect.value = '';
  notesInput.value = '';
  
  renderWeeklySection();
};

window.confirmDeleteWeek = function(studentId, weekId, weekNumber) {
  showConfirm(`Hafta ${weekNumber}'i silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`, () => {
    deleteWeeklyPlan(studentId, weekId);
    renderWeeklySection();
  });
};

// ============================================
// RENDERING: PROGRESS
// ============================================

function predictNextExamNet(student) {
  const fields = getExamFields(student.examType);
  const maxPossibleNet = fields.reduce((sum, f) => sum + (f.max || 0), 0) || 120;

  // 1. Get recent exams
  let currentNet = 0;
  let prevNet = 0;
  let momentum = 0;

  if (student.mockExams && student.mockExams.length > 0) {
    const sorted = [...student.mockExams].sort((a, b) => new Date(a.date) - new Date(b.date));
    currentNet = sorted[sorted.length - 1].totalNet || 0;
    if (sorted.length > 1) {
      prevNet = sorted[sorted.length - 2].totalNet || 0;
      momentum = currentNet - prevNet;
    }
  } else {
    // Baseline if no exams have been taken yet
    currentNet = 40.0; // Default baseline out of 120
  }

  // 2. Momentum contribution (clamped)
  let momentumContribution = momentum * 0.35;
  momentumContribution = Math.max(-4.0, Math.min(4.0, momentumContribution));

  // 3. Weekly Question Consistency contribution
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);

  const weeklyQuestionsSolved = (student.studyLogs || [])
    .filter(log => {
      const d = new Date(log.date);
      return d >= oneWeekAgo && d <= today;
    })
    .reduce((sum, log) => sum + (log.solvedCount || 0), 0);

  const target = parseInt(student.weeklyQuestionTarget) || 0;
  let consistencyRatio = 0;
  let consistencyContribution = 0;

  if (target > 0) {
    consistencyRatio = weeklyQuestionsSolved / target;
    consistencyContribution = consistencyRatio * 2.0;
    consistencyContribution = Math.min(3.5, consistencyContribution);
  } else {
    consistencyRatio = weeklyQuestionsSolved > 0 ? 0.5 : 0;
    consistencyContribution = weeklyQuestionsSolved > 0 ? 0.75 : 0.0;
  }

  // 4. Curriculum Progress Speed contribution
  const progress = calculateStudentProgress(student);
  const progressRatio = (progress.percentage || 0) / 100;
  const curriculumContribution = progressRatio * 2.5;

  // 5. Raw Potential Target
  let rawIncrease = 1.0 + momentumContribution + consistencyContribution + curriculumContribution;
  rawIncrease = Math.max(0.5, rawIncrease);

  // 6. Law of Diminishing Returns Integration
  const currentRatio = currentNet / maxPossibleNet;
  let diminishingFactor = 1.0;
  if (currentRatio > 0.8) {
    diminishingFactor = 0.25;
  } else if (currentRatio > 0.6) {
    diminishingFactor = 0.5;
  } else if (currentRatio > 0.4) {
    diminishingFactor = 0.75;
  }

  const finalIncrease = rawIncrease * diminishingFactor;
  const predictedNet = Math.min(maxPossibleNet, currentNet + finalIncrease);

  return {
    currentNet,
    predictedNet,
    increase: predictedNet - currentNet,
    maxNet: maxPossibleNet,
    momentum,
    consistencyRatio,
    progressRatio,
    criteria: {
      momentumContribution: momentumContribution * diminishingFactor,
      consistencyContribution: consistencyContribution * diminishingFactor,
      curriculumContribution: curriculumContribution * diminishingFactor,
      baseContribution: 1.0 * diminishingFactor
    }
  };
}

function renderOverallPredictionsChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const students = state.students.filter(s => s.mockExams && s.mockExams.length > 0);
  
  if (students.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted); font-size:var(--font-sm);">Mevcut tahmin verisi oluşturulacak deneme sınavı kaydı olan öğrenci bulunmamaktadır.</p>`;
    return;
  }

  const width = container.clientWidth || 600;
  const height = 220;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 45;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const predictions = students.map(student => {
    const pred = predictNextExamNet(student);
    return {
      name: `${student.name} ${student.surname.charAt(0)}.`,
      currentNet: pred.currentNet,
      predictedNet: pred.predictedNet,
      increase: pred.increase
    };
  });

  const allNets = predictions.flatMap(p => [p.currentNet, p.predictedNet]);
  let maxValue = Math.max(...allNets, 100);
  maxValue = Math.ceil(maxValue / 10) * 10;
  const minValue = 0;
  const valRange = maxValue - minValue;

  const getBarGroupX = (idx) => {
    return paddingLeft + (idx / predictions.length) * chartWidth;
  };

  const getY = (val) => {
    return height - paddingBottom - (val / valRange) * chartHeight;
  };

  let gridLinesHtml = '';
  for (let i = 0; i <= 4; i++) {
    const val = (i / 4) * maxValue;
    const y = getY(val);
    gridLinesHtml += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" style="stroke:rgba(255,255,255,0.06); stroke-dasharray:3 3;" />
      <text class="chart-text" x="${paddingLeft - 8}" y="${y + 3}" text-anchor="end" style="fill:var(--text-secondary); font-size:10px;">${val.toFixed(0)}</text>
    `;
  }

  const groupWidth = chartWidth / predictions.length;
  const barWidth = Math.max(8, groupWidth * 0.25);
  const gapBetweenBars = 3;

  let barsHtml = '';
  predictions.forEach((p, idx) => {
    const groupX = getBarGroupX(idx);
    const centerX = groupX + groupWidth / 2;
    
    const x1 = centerX - barWidth - gapBetweenBars / 2;
    const y1 = getY(p.currentNet);
    const h1 = height - paddingBottom - y1;

    const x2 = centerX + gapBetweenBars / 2;
    const y2 = getY(p.predictedNet);
    const h2 = height - paddingBottom - y2;

    barsHtml += `
      <rect x="${x1}" y="${y1}" width="${barWidth}" height="${h1}" rx="3" style="fill:#3b82f6; cursor:pointer;"
            onmouseover="showPredictionTooltip(event, '${p.name}', 'Mevcut Net: ${p.currentNet.toFixed(2)} Net')" onmouseout="hidePredictionTooltip()" />
      
      <rect x="${x2}" y="${y2}" width="${barWidth}" height="${h2}" rx="3" style="fill:#10b981; cursor:pointer;"
            onmouseover="showPredictionTooltip(event, '${p.name}', 'Tahmini Gelecek Net: ${p.predictedNet.toFixed(2)} Net (+${p.increase.toFixed(2)} Net)')" onmouseout="hidePredictionTooltip()" />
      
      <text class="chart-text" x="${centerX}" y="${height - 25}" text-anchor="middle" style="fill:var(--text-secondary); font-size:9.5px; font-weight:600;">${p.name}</text>
    `;
  });

  const svgHtml = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="overflow:visible;">
      ${gridLinesHtml}
      ${barsHtml}
      <line x1="${paddingLeft}" y1="${height - paddingBottom}" x2="${width - paddingRight}" y2="${height - paddingBottom}" style="stroke:var(--border-color); stroke-width:1.5;" />
    </svg>
  `;

  container.innerHTML = svgHtml + `<div id="prediction-chart-tooltip" style="position:absolute; display:none; background:rgba(20,23,38,0.95); border:1px solid var(--border-color); color:#fff; padding:6px 12px; border-radius:4px; font-size:11px; pointer-events:none; z-index:10; font-family:sans-serif; box-shadow:var(--shadow-md);"></div>`;
}

window.showPredictionTooltip = function(e, name, text) {
  const container = e.currentTarget.closest('.card') || e.currentTarget.parentNode.parentNode;
  let tooltip = container.querySelector('[id$="prediction-chart-tooltip"]');
  if (!tooltip) {
    tooltip = document.getElementById('prediction-chart-tooltip');
  }
  if (!tooltip) return;
  tooltip.innerHTML = `<strong>${name}</strong><br/>${text}`;
  tooltip.style.display = 'block';
  const rect = e.currentTarget.ownerSVGElement.parentNode.getBoundingClientRect();
  tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
  tooltip.style.top = (e.clientY - rect.top - 40) + 'px';
};

window.hidePredictionTooltip = function() {
  const tooltips = document.querySelectorAll('[id$="prediction-chart-tooltip"]');
  tooltips.forEach(t => t.style.display = 'none');
};

function renderStudentPredictionChart(containerId, p, studentName) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const width = container.clientWidth || 400;
  const height = 180;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxValue = Math.max(100, Math.ceil(p.predictedNet / 10) * 10);
  const minValue = 0;
  const valRange = maxValue - minValue;

  const getY = (val) => {
    return height - paddingBottom - (val / valRange) * chartHeight;
  };

  let gridLinesHtml = '';
  for (let i = 0; i <= 4; i++) {
    const val = (i / 4) * maxValue;
    const y = getY(val);
    gridLinesHtml += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" style="stroke:rgba(255,255,255,0.06); stroke-dasharray:3 3;" />
      <text class="chart-text" x="${paddingLeft - 8}" y="${y + 3}" text-anchor="end" style="fill:var(--text-secondary); font-size:10px;">${val.toFixed(0)}</text>
    `;
  }

  const groupWidth = chartWidth / 2;
  const barWidth = Math.max(30, groupWidth * 0.4);

  const x1 = paddingLeft + groupWidth * 0.5 - barWidth / 2;
  const y1 = getY(p.currentNet);
  const h1 = height - paddingBottom - y1;

  const x2 = paddingLeft + groupWidth * 1.5 - barWidth / 2;
  const y2 = getY(p.predictedNet);
  const h2 = height - paddingBottom - y2;

  const barsHtml = `
    <rect x="${x1}" y="${y1}" width="${barWidth}" height="${h1}" rx="4" style="fill:#3b82f6; cursor:pointer;"
          onmouseover="showPredictionTooltip(event, '${studentName}', 'Mevcut Net: ${p.currentNet.toFixed(2)} Net')" onmouseout="hidePredictionTooltip()" />
    <text class="chart-text" x="${x1 + barWidth / 2}" y="${y1 - 6}" text-anchor="middle" style="fill:#3b82f6; font-size:11px; font-weight:700;">${p.currentNet.toFixed(1)}</text>
    <text class="chart-text" x="${x1 + barWidth / 2}" y="${height - 12}" text-anchor="middle" style="fill:var(--text-secondary); font-size:10px; font-weight:600;">Mevcut Net</text>

    <rect x="${x2}" y="${y2}" width="${barWidth}" height="${h2}" rx="4" style="fill:#10b981; cursor:pointer;"
          onmouseover="showPredictionTooltip(event, '${studentName}', 'Tahmini Gelecek Net: ${p.predictedNet.toFixed(2)} Net (+${p.increase.toFixed(2)} Net)')" onmouseout="hidePredictionTooltip()" />
    <text class="chart-text" x="${x2 + barWidth / 2}" y="${y2 - 6}" text-anchor="middle" style="fill:#10b981; font-size:11px; font-weight:700;">${p.predictedNet.toFixed(1)}</text>
    <text class="chart-text" x="${x2 + barWidth / 2}" y="${height - 12}" text-anchor="middle" style="fill:var(--text-secondary); font-size:10px; font-weight:600;">Gelecek Sınav Tahmini</text>
  `;

  const svgHtml = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="overflow:visible;">
      ${gridLinesHtml}
      ${barsHtml}
      <line x1="${paddingLeft}" y1="${height - paddingBottom}" x2="${width - paddingRight}" y2="${height - paddingBottom}" style="stroke:var(--border-color); stroke-width:1.5;" />
    </svg>
  `;

  container.innerHTML = svgHtml + `<div id="prediction-chart-tooltip" style="position:absolute; display:none; background:rgba(20,23,38,0.95); border:1px solid var(--border-color); color:#fff; padding:6px 12px; border-radius:4px; font-size:11px; pointer-events:none; z-index:10; font-family:sans-serif; box-shadow:var(--shadow-md);"></div>`;
}

function renderProgressSection() {
  populateStudentSelectors();

  const studentId = document.getElementById('progress-student-select').value;
  const emptyState = document.getElementById('progress-empty');
  const progressData = document.getElementById('progress-data');
  const overallAnalytics = document.getElementById('progress-overall-analytics');

  if (!studentId) {
    emptyState.style.display = '';
    progressData.classList.add('hidden');
    if (overallAnalytics) {
      overallAnalytics.style.display = 'block';
      renderOverallPredictionsChart('overall-predictions-chart-container');
    }
    return;
  }

  emptyState.style.display = 'none';
  if (overallAnalytics) overallAnalytics.style.display = 'none';
  progressData.classList.remove('hidden');

  const student = getStudent(studentId);
  if (!student) return;

  const progress = calculateStudentProgress(student);
  const priorityStats = getPriorityStats(student);

  // Update stat cards
  document.getElementById('prog-completed').textContent = progress.completed;
  document.getElementById('prog-in-progress').textContent = progress.inProgress;
  document.getElementById('prog-not-started').textContent = progress.notStarted;
  document.getElementById('prog-percentage').textContent = `%${progress.percentage}`;

  // Update priority stats
  document.getElementById('priority-high-count').textContent = priorityStats.high;
  document.getElementById('priority-medium-count').textContent = priorityStats.medium;
  document.getElementById('priority-low-count').textContent = priorityStats.low;

  // Update legend
  document.getElementById('legend-completed').textContent = progress.completed;
  document.getElementById('legend-in-progress').textContent = progress.inProgress;
  document.getElementById('legend-not-started').textContent = progress.notStarted;

  // Render donut chart
  renderDonutChart(progress);

  // Render subject progress list
  renderSubjectProgressList(student);

  // Selected student prediction update
  const pred = predictNextExamNet(student);
  renderStudentPredictionChart('student-prediction-chart-container', pred, `${student.name} ${student.surname}`);

  const breakdownContainer = document.getElementById('student-prediction-breakdown');
  if (breakdownContainer) {
    const momentumLabel = pred.momentum >= 0 ? `+${pred.momentum.toFixed(1)}` : `${pred.momentum.toFixed(1)}`;
    const momentumColor = pred.momentum >= 0 ? '#10b981' : '#ef4444';
    breakdownContainer.innerHTML = `
      <div style="display:flex; justify-content:space-between; border-bottom: 1px dashed rgba(255,255,255,0.04); padding-bottom: 4px;">
        <span>📈 <strong>Deneme İvmesi:</strong></span>
        <span style="color:${momentumColor}; font-weight:700;">${momentumLabel} Net (${pred.criteria.momentumContribution.toFixed(2)} Etki)</span>
      </div>
      <div style="display:flex; justify-content:space-between; border-bottom: 1px dashed rgba(255,255,255,0.04); padding-bottom: 4px;">
        <span>✏️ <strong>Soru Çözüm İstikrarı:</strong></span>
        <span style="color:#10b981; font-weight:700;">%${Math.round(pred.consistencyRatio * 100)} (${pred.criteria.consistencyContribution.toFixed(2)} Etki)</span>
      </div>
      <div style="display:flex; justify-content:space-between; border-bottom: 1px dashed rgba(255,255,255,0.04); padding-bottom: 4px;">
        <span>📚 <strong>Müfredat İlerleme Hızı:</strong></span>
        <span style="color:#3b82f6; font-weight:700;">%${Math.round(pred.progressRatio * 100)} (${pred.criteria.curriculumContribution.toFixed(2)} Etki)</span>
      </div>
      <div style="display:flex; justify-content:space-between; padding-bottom: 4px;">
        <span>🌱 <strong>Temel Gelişim Faktörü:</strong></span>
        <span style="color:#f59e0b; font-weight:700;">+${pred.criteria.baseContribution.toFixed(2)} Etki</span>
      </div>
    `;
  }

  const pill = document.getElementById('student-prediction-target-pill');
  if (pill) {
    pill.textContent = `Gelecek Sınav Net Hedefi: +${pred.increase.toFixed(2)} Net`;
  }

  // 1. Render Branch SVG Chart
  const kpssExams = (student.mockExams || []).filter(e => e.examType === 'KPSS' || e.examType === 'AGS' || !e.examType);
  const sortedKPSSExams = [...kpssExams].sort((a, b) => new Date(a.date) - new Date(b.date));
  renderKPSSBranchSVGChart('progress-branch-net-chart-container', sortedKPSSExams);

  // 2. Calculate and render branch averages
  const avgGyEl = document.getElementById('branch-avg-gy');
  const avgGkEl = document.getElementById('branch-avg-gk');
  const avgEbEl = document.getElementById('branch-avg-eb');
  const avgTotalEl = document.getElementById('branch-avg-total');

  if (avgGyEl && avgGkEl && avgEbEl && avgTotalEl) {
    if (sortedKPSSExams.length > 0) {
      let sumGy = 0, sumGk = 0, sumEb = 0, sumTotal = 0;
      sortedKPSSExams.forEach(exam => {
        const nets = getKPSSBranchNets(exam);
        sumGy += nets.gy;
        sumGk += nets.gk;
        sumEb += nets.eb;
        sumTotal += exam.totalNet || 0;
      });
      const len = sortedKPSSExams.length;
      avgGyEl.textContent = `${(sumGy / len).toFixed(2)} Net`;
      avgGkEl.textContent = `${(sumGk / len).toFixed(2)} Net`;
      avgEbEl.textContent = `${(sumEb / len).toFixed(2)} Net`;
      avgTotalEl.textContent = `${(sumTotal / len).toFixed(2)} Net`;
    } else {
      avgGyEl.textContent = '0.00 Net';
      avgGkEl.textContent = '0.00 Net';
      avgEbEl.textContent = '0.00 Net';
      avgTotalEl.textContent = '0.00 Net';
    }
  }

  // 3. Render Report Card Preview
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);
  const weeklyQuestions = (student.studyLogs || [])
    .filter(log => new Date(log.date) >= oneWeekAgo)
    .reduce((sum, log) => sum + (parseInt(log.questionCount) || 0), 0);
  const target = parseInt(student.weeklyQuestionTarget) || 500;
  
  let lastNet = '0.00';
  let lastExamTitle = 'Henüz Deneme Yok';
  let problemAccuracy = 'N/A';
  let readingAccuracy = 'N/A';
  if (student.mockExams && student.mockExams.length > 0) {
    const lastExam = student.mockExams[0];
    lastNet = (lastExam.totalNet || 0).toFixed(2);
    lastExamTitle = lastExam.title || 'Deneme';
    if (lastExam.problemAccuracy !== undefined && lastExam.problemAccuracy !== '') {
      problemAccuracy = '%' + lastExam.problemAccuracy;
    }
    if (lastExam.readingAccuracy !== undefined && lastExam.readingAccuracy !== '') {
      readingAccuracy = '%' + lastExam.readingAccuracy;
    }
  }

  const targetRatio = target > 0 ? (weeklyQuestions / target) : 0.8;
  const progressRatio = progress.percentage / 100;
  let efficiency = Math.min(100, Math.round((targetRatio * 60) + (progressRatio * 30) + 10));
  if (efficiency < 30) efficiency = 30;
  let efficiencyTier = 'Geliştirilmeli';
  if (efficiency >= 85) efficiencyTier = 'Süper';
  else if (efficiency >= 70) efficiencyTier = 'Verimli';
  else if (efficiency >= 50) efficiencyTier = 'Dengeli';

  const reportCardSvg = getReportCardSvgContent(student, progress.percentage, weeklyQuestions, target, lastNet, lastExamTitle, problemAccuracy, readingAccuracy, efficiency, efficiencyTier);
  const previewContainer = document.getElementById('report-card-preview-container');
  if (previewContainer) {
    previewContainer.innerHTML = reportCardSvg;
  }
}

function renderDonutChart(progress) {
  const svg = document.getElementById('donut-chart-svg');
  const total = progress.total || 1;
  const radius = 15.9155;
  const circumference = 2 * Math.PI * radius;

  const completedPct = (progress.completed / total) * 100;
  const inProgressPct = (progress.inProgress / total) * 100;
  const notStartedPct = (progress.notStarted / total) * 100;

  let offset = 25; // Start from top

  svg.innerHTML = `
    <circle cx="21" cy="21" r="${radius}" fill="none" stroke="rgba(var(--accent-rgb),0.08)" stroke-width="3.5"/>
    <circle cx="21" cy="21" r="${radius}" fill="none"
            stroke="#10b981" stroke-width="3.5"
            stroke-dasharray="${completedPct} ${100 - completedPct}"
            stroke-dashoffset="${offset}"
            stroke-linecap="round"
            style="transition: all 0.6s ease;"/>
    <circle cx="21" cy="21" r="${radius}" fill="none"
            stroke="#3b82f6" stroke-width="3.5"
            stroke-dasharray="${inProgressPct} ${100 - inProgressPct}"
            stroke-dashoffset="${offset - completedPct}"
            stroke-linecap="round"
            style="transition: all 0.6s ease;"/>
    <circle cx="21" cy="21" r="${radius}" fill="none"
            stroke="#4b5563" stroke-width="3.5"
            stroke-dasharray="${notStartedPct} ${100 - notStartedPct}"
            stroke-dashoffset="${offset - completedPct - inProgressPct}"
            stroke-linecap="round"
            style="transition: all 0.6s ease;"/>
    <text x="21" y="21" text-anchor="middle" dominant-baseline="central"
          fill="#f0f0f8" font-size="6" font-weight="800" font-family="Inter, sans-serif">
      %${progress.percentage}
    </text>
  `;
}

function renderSubjectProgressList(student) {
  const container = document.getElementById('progress-subject-list');

  container.innerHTML = student.subjects.map(subject => {
    const completed = subject.topics.filter(t => t.status === 'completed').length;
    const total = subject.topics.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    return `
      <div class="progress-subject-item">
        <div class="subject-label">
          <span>${subject.icon} ${escapeHtml(subject.name)}</span>
          <span class="count">${completed}/${total} (%${pct})</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================
// MODALS
// ============================================

function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
  if (modalId === 'video-modal') {
    const iframe = document.getElementById('video-modal-iframe');
    if (iframe) iframe.src = '';
  }
}

function openAddStudentModal() {
  document.getElementById('student-modal-title').textContent = 'Yeni Öğrenci Ekle';
  document.getElementById('student-form').reset();
  document.getElementById('student-id').value = '';
  document.getElementById('student-branch-group').style.display = 'none';
  document.getElementById('student-branch').value = '';
  document.getElementById('student-weekly-question-target').value = '';
  document.getElementById('student-coaching-status').value = 'active';
  openModal('student-modal');
}

window.openEditStudentModal = function(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  document.getElementById('student-modal-title').textContent = 'Öğrenci Düzenle';
  document.getElementById('student-id').value = student.id;
  document.getElementById('student-name').value = student.name;
  document.getElementById('student-surname').value = student.surname;
  document.getElementById('student-phone').value = student.phone;
  document.getElementById('student-email').value = student.email;
  document.getElementById('student-age').value = student.age;
  document.getElementById('student-exam').value = student.examType;
  document.getElementById('student-target-score').value = student.targetScore;
  document.getElementById('student-exam-date').value = student.examDate;
  document.getElementById('student-work-status').value = student.workStatus || 'none';
  document.getElementById('student-work-hours').value = student.workHours || '';
  document.getElementById('student-daily-hours').value = student.dailyHours || '';
  document.getElementById('student-weekly-question-target').value = student.weeklyQuestionTarget || '';
  document.getElementById('student-coaching-status').value = student.coachingStatus || 'active';
  document.getElementById('student-password').value = student.password || '1234';
  document.getElementById('student-availability').value = student.availability || '';
  document.getElementById('student-notes').value = student.notes;

  const isAgs = student.examType === 'AGS';
  document.getElementById('student-branch-group').style.display = isAgs ? 'block' : 'none';
  document.getElementById('student-branch').value = student.branch || '';

  openModal('student-modal');
};

function saveStudentFromModal() {
  const id = document.getElementById('student-id').value;
  const name = document.getElementById('student-name').value.trim();
  const surname = document.getElementById('student-surname').value.trim();
  const examType = document.getElementById('student-exam').value;
  const branch = document.getElementById('student-branch').value;

  if (!name || !surname) {
    showToast('Ad ve soyad alanları zorunludur!', 'error');
    return;
  }
  if (!examType) {
    showToast('Sınav türü seçin!', 'error');
    return;
  }
  if (examType === 'AGS' && !branch) {
    showToast('Lütfen AGS için branş seçin!', 'error');
    return;
  }

  const data = {
    name,
    surname,
    phone: document.getElementById('student-phone').value.trim(),
    email: document.getElementById('student-email').value.trim(),
    age: document.getElementById('student-age').value,
    examType,
    branch,
    targetScore: document.getElementById('student-target-score').value,
    examDate: document.getElementById('student-exam-date').value,
    workStatus: document.getElementById('student-work-status').value,
    workHours: document.getElementById('student-work-hours').value.trim(),
    dailyHours: document.getElementById('student-daily-hours').value,
    weeklyQuestionTarget: document.getElementById('student-weekly-question-target').value,
    coachingStatus: document.getElementById('student-coaching-status').value,
    availability: document.getElementById('student-availability').value.trim(),
    notes: document.getElementById('student-notes').value.trim(),
    password: document.getElementById('student-password').value.trim() || '1234'
  };

  if (id) {
    updateStudent(id, data);
  } else {
    addStudent(data);
  }

  closeModal('student-modal');
  renderStudentList();
  renderDashboard();
  populateStudentSelectors();
}

function confirmDeleteStudent(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  showConfirm(`"${student.name} ${student.surname}" adlı öğrenciyi silmek istediğinizden emin misiniz? Tüm ders, konu ve haftalık plan verileri de silinecektir.`, () => {
    deleteStudent(studentId);
    renderStudentList();
    renderDashboard();
    populateStudentSelectors();
  });
}

function openAddWeekModal() {
  const studentId = document.getElementById('weekly-student-select').value;
  if (!studentId) {
    showToast('Lütfen önce bir öğrenci seçin!', 'error');
    return;
  }

  const student = getStudent(studentId);
  if (!student) return;

  // Auto-fill week number
  const nextWeek = student.weeklyPlans.length > 0
    ? Math.max(...student.weeklyPlans.map(w => w.weekNumber)) + 1
    : 1;

  document.getElementById('week-form').reset();
  document.getElementById('week-number').value = nextWeek;

  // Auto-fill dates
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  // If adding future week, shift by number of weeks
  const weekOffset = (nextWeek - 1) * 7;
  if (student.weeklyPlans.length > 0) {
    const lastWeek = student.weeklyPlans[student.weeklyPlans.length - 1];
    const lastEndDate = new Date(lastWeek.endDate);
    const nextMonday = new Date(lastEndDate);
    nextMonday.setDate(lastEndDate.getDate() + 1);
    const nextSunday = new Date(nextMonday);
    nextSunday.setDate(nextMonday.getDate() + 6);
    document.getElementById('week-start-date').value = nextMonday.toISOString().split('T')[0];
    document.getElementById('week-end-date').value = nextSunday.toISOString().split('T')[0];
  } else {
    document.getElementById('week-start-date').value = monday.toISOString().split('T')[0];
    document.getElementById('week-end-date').value = sunday.toISOString().split('T')[0];
  }

  openModal('week-modal');
}

function saveWeekFromModal() {
  const studentId = document.getElementById('weekly-student-select').value;
  if (!studentId) return;

  const weekNumber = parseInt(document.getElementById('week-number').value);
  const startDate = document.getElementById('week-start-date').value;
  const endDate = document.getElementById('week-end-date').value;
  const notes = document.getElementById('week-notes').value.trim();

  if (!weekNumber || !startDate || !endDate) {
    showToast('Tüm alanları doldurun!', 'error');
    return;
  }

  if (new Date(endDate) < new Date(startDate)) {
    showToast('Bitiş tarihi başlangıç tarihinden önce olamaz!', 'error');
    return;
  }

  // Check for duplicate week number
  const student = getStudent(studentId);
  if (student.weeklyPlans.find(w => w.weekNumber === weekNumber)) {
    showToast(`Hafta ${weekNumber} zaten mevcut!`, 'error');
    return;
  }

  addWeeklyPlan(studentId, { weekNumber, startDate, endDate, notes });
  closeModal('week-modal');
  renderWeeklySection();
}

function showConfirm(message, callback) {
  document.getElementById('confirm-message').textContent = message;
  confirmCallback = callback;
  openModal('confirm-modal');
}

// ============================================
// DATA EXPORT/IMPORT
// ============================================

function exportData() {
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kocluk_verileri_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Veriler başarıyla dışa aktarıldı!', 'success');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.students && Array.isArray(data.students)) {
        state = data;
        if (!state.activities) state.activities = [];
        saveState();
        addActivity('Veriler içe aktarıldı');
        showToast('Veriler başarıyla içe aktarıldı!', 'success');
        renderDashboard();
        renderStudentList();
        populateStudentSelectors();
      } else {
        showToast('Geçersiz dosya formatı!', 'error');
      }
    } catch (err) {
      showToast('Dosya okunamadı! Geçerli bir JSON dosyası seçin.', 'error');
    }
  };
  reader.readAsText(file);
}

// ============================================
// PRINT
// ============================================

function printWeeklyPlan() {
  const studentId = document.getElementById('weekly-student-select').value;
  if (!studentId) {
    showToast('Yazdırmak için önce bir öğrenci seçin!', 'error');
    return;
  }

  // Open all week cards before printing
  document.querySelectorAll('.week-card .week-body').forEach(body => {
    body.style.display = 'block';
  });

  window.print();
}

// ============================================
// ESCAPE HTML
// ============================================

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      if (section) switchSection(section);
    });
  });

  // Mobile menu
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('mobile-overlay').classList.toggle('active');
  });

  document.getElementById('mobile-overlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-overlay').classList.remove('active');
  });

  // Add student buttons
  document.getElementById('add-student-btn').addEventListener('click', openAddStudentModal);

  // Auto-fill exam date based on selected exam
  document.getElementById('student-exam').addEventListener('change', (e) => {
    const examType = e.target.value;
    const dateInput = document.getElementById('student-exam-date');
    if (examType && EXAM_DATES[examType]) {
      dateInput.value = EXAM_DATES[examType];
    }
    
    // Toggle branch selector for AGS
    const isAgs = examType === 'AGS';
    document.getElementById('student-branch-group').style.display = isAgs ? 'block' : 'none';
    if (!isAgs) {
      document.getElementById('student-branch').value = '';
    }
  });

  // Student modal
  document.getElementById('student-modal-close').addEventListener('click', () => closeModal('student-modal'));
  document.getElementById('student-modal-cancel').addEventListener('click', () => closeModal('student-modal'));
  document.getElementById('student-modal-save').addEventListener('click', saveStudentFromModal);

  // Week modal
  document.getElementById('add-week-btn').addEventListener('click', openAddWeekModal);
  document.getElementById('week-modal-close').addEventListener('click', () => closeModal('week-modal'));
  document.getElementById('week-modal-cancel').addEventListener('click', () => closeModal('week-modal'));
  document.getElementById('week-modal-save').addEventListener('click', saveWeekFromModal);

  // Print
  document.getElementById('print-weekly-btn').addEventListener('click', printWeeklyPlan);

  // Confirm modal
  document.getElementById('confirm-modal-close').addEventListener('click', () => closeModal('confirm-modal'));
  document.getElementById('confirm-cancel').addEventListener('click', () => closeModal('confirm-modal'));

  // Video modal
  document.getElementById('video-modal-close').addEventListener('click', () => closeModal('video-modal'));

  document.getElementById('confirm-ok').addEventListener('click', () => {
    closeModal('confirm-modal');
    if (confirmCallback) {
      confirmCallback();
      confirmCallback = null;
    }
  });

  // Student selectors
  document.getElementById('subjects-student-select').addEventListener('change', (e) => {
    state.selectedStudentId = e.target.value;
    renderSubjectsSection();
    if (typeof updateUrlParams === 'function') updateUrlParams();
  });

  document.getElementById('weekly-student-select').addEventListener('change', (e) => {
    state.selectedStudentId = e.target.value;
    renderWeeklySection();
    if (typeof updateUrlParams === 'function') updateUrlParams();
  });

  document.getElementById('progress-student-select').addEventListener('change', (e) => {
    state.selectedStudentId = e.target.value;
    renderProgressSection();
    if (typeof updateUrlParams === 'function') updateUrlParams();
  });

  document.getElementById('coach-exams-student-select').addEventListener('change', (e) => {
    state.selectedStudentId = e.target.value;
    renderCoachExamsSection();
    if (typeof updateUrlParams === 'function') updateUrlParams();
  });

  // Export
  document.getElementById('export-btn').addEventListener('click', exportData);

  // Import
  document.getElementById('import-btn').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      importData(e.target.files[0]);
      e.target.value = ''; // Reset file input
    }
  });

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => {
        modal.classList.remove('active');
      });
    }
  });

  // Enter key for topic input
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.id && e.target.id.startsWith('new-topic-')) {
      const subjectId = e.target.id.replace('new-topic-', '');
      const studentId = document.getElementById('subjects-student-select').value;
      if (studentId) {
        handleAddTopic(studentId, subjectId);
      }
    }
  });
  // Logout buttons
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', window.logout);
  const studLogoutBtn = document.getElementById('student-logout-btn');
  if (studLogoutBtn) studLogoutBtn.addEventListener('click', window.logout);

  // Enter key for password inputs
  const loginPwInput = document.getElementById('login-password-input');
  if (loginPwInput) {
    loginPwInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitPortalLogin();
    });
  }
  const coachPwInput = document.getElementById('coach-password-input');
  if (coachPwInput) {
    coachPwInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitCoachLogin();
    });
  }
  const studentPwInput = document.getElementById('student-password-input');
  if (studentPwInput) {
    studentPwInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitStudentLogin();
    });
  }

  // Student Logs save button
  document.getElementById('stud-log-save-btn').addEventListener('click', handleAddStudyLog);

  // Student Exams save button
  document.getElementById('stud-exam-save-btn').addEventListener('click', handleAddMockExam);

  // Coach Exams save button
  const coachExamSaveBtn = document.getElementById('coach-exam-save-btn');
  if (coachExamSaveBtn) {
    coachExamSaveBtn.addEventListener('click', handleCoachAddMockExam);
  }

  // Document click listener to close appearance popover
  document.addEventListener('click', (e) => {
    const popover = document.getElementById('appearance-popover');
    const btn = document.getElementById('appearance-settings-btn');
    if (popover && !popover.classList.contains('hidden') && !popover.contains(e.target) && e.target !== btn) {
      popover.classList.add('hidden');
    }
  });
}

// ============================================
// PORTAL & ROLE MANAGEMENT & URL SYNC
// ============================================

function updateUrlParams() {
  const params = new URLSearchParams();
  
  if (state.currentRole) {
    params.set('role', state.currentRole);
  }
  
  if (state.currentRole === 'student' && state.activeStudentId) {
    params.set('studentId', state.activeStudentId);
  }
  
  if (state.currentRole === 'coach' && state.selectedStudentId) {
    params.set('selectedStudentId', state.selectedStudentId);
  }
  
  const activeSectionEl = document.querySelector('.section.active');
  if (activeSectionEl) {
    const sectionName = activeSectionEl.id.replace('-section', '');
    params.set('section', sectionName);
  }

  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, '', newUrl);
}

function parseUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const section = params.get('section');
  
  const selectedStudentId = params.get('selectedStudentId');
  if (selectedStudentId && state.students.find(s => s.id === selectedStudentId)) {
    state.selectedStudentId = selectedStudentId;
  }
  
  return section;
}

// ============================================
// KPSS MILESTONES & ACHIEVEMENTS SYSTEM
// ============================================

const MILESTONES = [
  {
    id: 'first_task',
    title: 'İlk Adım',
    icon: '🎯',
    description: 'Haftalık programda ilk ders çalışma hedefini tamamla.',
    check: (student, stats) => stats.tasksCompleted >= 1
  },
  {
    id: 'task_expert',
    title: 'Plan Ustası',
    icon: '📅',
    description: 'Haftalık programda toplam 15 adet ders görevini tamamla.',
    check: (student, stats) => stats.tasksCompleted >= 15
  },
  {
    id: 'mock_beginner',
    title: 'Deneme Fatihi',
    icon: '📝',
    description: 'İlk deneme sınavı kaydını gerçekleştir.',
    check: (student, stats) => stats.mockExamsCount >= 1
  },
  {
    id: 'net_bender',
    title: 'Net Bükücü (70+)',
    icon: '🚀',
    description: 'Bir deneme sınavında 70 net barajını aş.',
    check: (student, stats) => stats.maxNet >= 70
  },
  {
    id: 'net_legend',
    title: 'KPSS Efsanesi (90+)',
    icon: '👑',
    description: 'Bir deneme sınavında 90 net barajını aş.',
    check: (student, stats) => stats.maxNet >= 90
  },
  {
    id: 'question_1000',
    title: 'Soru Avcısı',
    icon: '🏹',
    description: 'Çalışma loglarında toplam 1,000 soru çözme sınırına ulaş.',
    check: (student, stats) => stats.totalQuestionsSolved >= 1000
  },
  {
    id: 'question_5000',
    title: 'Soru Canavarı',
    icon: '⚡',
    description: 'Çalışma loglarında toplam 5,000 soru çözme sınırına ulaş.',
    check: (student, stats) => stats.totalQuestionsSolved >= 5000
  },
  {
    id: 'syllabus_half',
    title: 'Yarı Yol',
    icon: '🔋',
    description: 'KPSS müfredatındaki konuların %50\'sini tamamla.',
    check: (student, stats) => stats.progressPercentage >= 50
  },
  {
    id: 'syllabus_master',
    title: 'Konuların Efendisi',
    icon: '🎓',
    description: 'KPSS müfredatındaki konuların %80\'ini tamamla.',
    check: (student, stats) => stats.progressPercentage >= 80
  }
];

window.renderMilestonesHtml = function(student) {
  if (!student.unlockedMilestones) {
    student.unlockedMilestones = [];
  }

  let tasksCompleted = 0;
  if (student.weeklyPlans) {
    student.weeklyPlans.forEach(plan => {
      if (plan.items) {
        plan.items.forEach(item => {
          if (item.completed) tasksCompleted++;
        });
      }
    });
  }

  const mockExamsCount = student.mockExams ? student.mockExams.length : 0;
  const maxNet = student.mockExams && student.mockExams.length > 0 ? Math.max(...student.mockExams.map(e => e.totalNet || 0)) : 0;
  const totalQuestionsSolved = student.studyLogs ? student.studyLogs.reduce((sum, log) => sum + (log.solvedCount || 0), 0) : 0;
  const progress = calculateStudentProgress(student);
  const progressPercentage = progress.percentage;

  const stats = {
    tasksCompleted,
    mockExamsCount,
    maxNet,
    totalQuestionsSolved,
    progressPercentage
  };

  return MILESTONES.map(m => {
    const isUnlocked = student.unlockedMilestones.includes(m.id) || m.check(student, stats);
    if (isUnlocked && !student.unlockedMilestones.includes(m.id)) {
      student.unlockedMilestones.push(m.id);
    }

    return `
      <div class="milestone-badge-pill ${isUnlocked ? 'unlocked' : 'locked'}" title="${escapeHtml(m.description)}">
        <div class="badge-icon">${m.icon}</div>
        <div class="badge-title">${escapeHtml(m.title)}</div>
      </div>
    `;
  }).join('');
};

window.checkStudentMilestones = function(studentId, showCelebration = true) {
  const student = getStudent(studentId);
  if (!student) return;

  if (!student.unlockedMilestones) {
    student.unlockedMilestones = [];
  }

  let tasksCompleted = 0;
  if (student.weeklyPlans) {
    student.weeklyPlans.forEach(plan => {
      if (plan.items) {
        plan.items.forEach(item => {
          if (item.completed) tasksCompleted++;
        });
      }
    });
  }

  const mockExamsCount = student.mockExams ? student.mockExams.length : 0;
  const maxNet = student.mockExams && student.mockExams.length > 0 ? Math.max(...student.mockExams.map(e => e.totalNet || 0)) : 0;
  const totalQuestionsSolved = student.studyLogs ? student.studyLogs.reduce((sum, log) => sum + (log.solvedCount || 0), 0) : 0;
  const progress = calculateStudentProgress(student);
  const progressPercentage = progress.percentage;

  const stats = {
    tasksCompleted,
    mockExamsCount,
    maxNet,
    totalQuestionsSolved,
    progressPercentage
  };

  const newlyUnlocked = [];

  MILESTONES.forEach(m => {
    if (m.check(student, stats)) {
      if (!student.unlockedMilestones.includes(m.id)) {
        student.unlockedMilestones.push(m.id);
        newlyUnlocked.push(m);
      }
    }
  });

  if (newlyUnlocked.length > 0) {
    saveState();
    if (showCelebration) {
      newlyUnlocked.forEach((m, index) => {
        setTimeout(() => {
          showMilestoneCelebration(m);
        }, index * 800);
      });
    }
    
    // Auto refresh active student views
    const activeSection = document.querySelector('.section.active');
    if (activeSection) {
      const sectionName = activeSection.id.replace('-section', '');
      if (sectionName === 'students' && state.selectedStudentId === studentId) {
        renderStudentDetailPane(studentId);
        renderStudentPortfolioList();
      } else if (sectionName === 'student-dashboard' && state.activeStudentId === studentId) {
        renderStudentDashboard();
      }
    }
  }
};

window.showMilestoneCelebration = function(milestone) {
  const overlay = document.createElement('div');
  overlay.className = 'celebration-overlay';
  
  const card = document.createElement('div');
  card.className = 'celebration-card';
  
  // Icon
  const iconDiv = document.createElement('div');
  iconDiv.className = 'celebration-icon';
  iconDiv.textContent = milestone.icon;
  card.appendChild(iconDiv);
  
  // Confetti particles
  const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#ec4899', '#0d9488', '#0ea5e9'];
  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    
    const tx = (Math.random() - 0.5) * 400 + 'px';
    const ty = (Math.random() - 0.7) * 350 + 'px';
    const rot = Math.random() * 360 + 'deg';
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.setProperty('--tx', tx);
    particle.style.setProperty('--ty', ty);
    particle.style.setProperty('--rot', rot);
    particle.style.backgroundColor = color;
    
    particle.style.left = '50%';
    particle.style.top = '25%';
    
    card.appendChild(particle);
  }
  
  // Title
  const title = document.createElement('h2');
  title.textContent = '🎉 Başarı Kilidi Açıldı!';
  card.appendChild(title);
  
  // Badge Title
  const badgeTitle = document.createElement('h3');
  badgeTitle.textContent = milestone.title;
  card.appendChild(badgeTitle);
  
  // Description
  const desc = document.createElement('p');
  desc.textContent = milestone.description;
  card.appendChild(desc);
  
  // Button
  const btn = document.createElement('button');
  btn.className = 'celebration-btn';
  btn.textContent = 'Harika, Devam Et! 🚀';
  btn.onclick = () => {
    overlay.remove();
  };
  card.appendChild(btn);
  
  overlay.appendChild(card);
  document.body.appendChild(overlay);
};

window.renderStudentDashboard = function() {
  const studentId = state.activeStudentId;
  if (!studentId) return;
  const student = getStudent(studentId);
  if (!student) return;

  // 1. Profile Header Card
  const avatarEl = document.getElementById('stud-dash-avatar');
  if (avatarEl) {
    avatarEl.textContent = student.name ? student.name.charAt(0).toUpperCase() : 'Ö';
  }
  const nameEl = document.getElementById('stud-dash-name');
  if (nameEl) {
    nameEl.textContent = `${student.name} ${student.surname}`;
  }
  const emailEl = document.getElementById('stud-dash-email');
  if (emailEl) {
    emailEl.textContent = student.email || 'E-posta tanımlanmamış';
  }
  const targetEl = document.getElementById('stud-dash-target-score');
  if (targetEl) {
    targetEl.textContent = student.targetScore ? `${student.targetScore} Puan` : 'Belirtilmedi';
  }

  // 2. Card 1: Haftalık Soru Çözümü
  const localToday = new Date();
  const localOneWeekAgo = new Date(localToday);
  localOneWeekAgo.setDate(localToday.getDate() - 7);
  localOneWeekAgo.setHours(0,0,0,0);
  
  if (!student.studyLogs) student.studyLogs = [];
  const weeklyQuestions = student.studyLogs
    .filter(log => {
      const d = new Date(log.date);
      return d >= localOneWeekAgo && d <= localToday;
    })
    .reduce((sum, log) => sum + (log.solvedCount || 0), 0);

  const target = parseInt(student.weeklyQuestionTarget) || 0;
  const pct = target > 0 ? Math.min(100, Math.round((weeklyQuestions / target) * 100)) : 0;

  const bentoQuestionsEl = document.getElementById('stud-bento-weekly-questions');
  const bentoQuestionsBar = document.getElementById('stud-bento-weekly-questions-bar');
  const bentoQuestionsSubtext = document.getElementById('stud-bento-weekly-questions-subtext');

  if (bentoQuestionsEl && bentoQuestionsBar && bentoQuestionsSubtext) {
    if (target > 0) {
      bentoQuestionsEl.textContent = `${weeklyQuestions} / ${target} Soru`;
      bentoQuestionsBar.style.width = `${pct}%`;
      const remaining = Math.max(0, target - weeklyQuestions);
      bentoQuestionsSubtext.innerHTML = remaining > 0 
        ? `Hedefe kalan: <strong>${remaining} Soru</strong> (%${pct})`
        : `Tebrikler! Haftalık hedefinizi tamamladınız! 🎉`;
    } else {
      bentoQuestionsEl.textContent = `${weeklyQuestions} Soru`;
      bentoQuestionsBar.style.width = `0%`;
      bentoQuestionsSubtext.textContent = `Haftalık soru hedefi belirlenmemiş.`;
    }
  }

  // 3. Card 2: Müfredat İlerlemesi
  const progress = calculateStudentProgress(student);
  const progressPct = progress.percentage || 0;

  const bentoProgressEl = document.getElementById('stud-bento-progress');
  const bentoProgressBar = document.getElementById('stud-bento-progress-bar');
  const bentoProgressSubtext = document.getElementById('stud-bento-progress-subtext');

  if (bentoProgressEl && bentoProgressBar && bentoProgressSubtext) {
    bentoProgressEl.textContent = `${progress.completed} / ${progress.total} Konu`;
    bentoProgressBar.style.width = `${progressPct}%`;
    bentoProgressSubtext.textContent = `Toplam KPSS ilerleme oranı: %${progressPct}`;
  }

  // 4. Card 3: Son Deneme Toplam Net
  const bentoLastNet = document.getElementById('stud-bento-last-net');
  const bentoLastNetTitle = document.getElementById('stud-bento-last-net-title');

  if (bentoLastNet && bentoLastNetTitle) {
    if (student.mockExams && student.mockExams.length > 0) {
      const sortedExams = [...student.mockExams].sort((a, b) => new Date(b.date) - new Date(a.date));
      const lastExam = sortedExams[0];
      bentoLastNet.textContent = `${lastExam.totalNet.toFixed(2)} Net`;
      bentoLastNetTitle.textContent = `${lastExam.title} (${formatDateShort(lastExam.date)})`;
    } else {
      bentoLastNet.textContent = `0.00 Net`;
      bentoLastNetTitle.textContent = `Henüz girilen deneme yok.`;
    }
  }

  // 5. Card 4: Gelecek Sınav Hedefi
  const bentoPredictedNet = document.getElementById('stud-bento-predicted-net');
  const bentoPredictedChange = document.getElementById('stud-bento-predicted-change');

  if (bentoPredictedNet && bentoPredictedChange) {
    const predictionResult = predictNextExamNet(student);
    if (predictionResult) {
      bentoPredictedNet.textContent = `${predictionResult.predictedNet.toFixed(2)} Net`;
      const changePrefix = predictionResult.change >= 0 ? '+' : '';
      bentoPredictedChange.textContent = `Tahmini değişim: ${changePrefix}${predictionResult.change.toFixed(2)} Net`;
      bentoPredictedChange.style.color = predictionResult.change >= 0 ? '#10b981' : '#ef4444';
    } else {
      bentoPredictedNet.textContent = `—`;
      bentoPredictedChange.textContent = `Hesaplanamadı.`;
    }
  }
};

function renderStudentDashboardWeeklyProgress(student) {
  const quickList = document.getElementById('stud-weekly-quick-list');
  if (!quickList) return;
  quickList.innerHTML = '';

  if (student.weeklyPlans.length === 0) {
    document.getElementById('stud-weekly-progress-fill').style.width = '0%';
    document.getElementById('stud-weekly-progress-text').textContent = '0/0 (%0)';
    quickList.innerHTML = '<p style="color:var(--text-muted); font-size:var(--font-sm);">Haftalık program bulunmuyor.</p>';
    return;
  }

  const currentWeek = student.weeklyPlans[student.weeklyPlans.length - 1];
  const completed = currentWeek.items.filter(i => i.completed).length;
  const total = currentWeek.items.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  document.getElementById('stud-weekly-progress-fill').style.width = `${percentage}%`;
  document.getElementById('stud-weekly-progress-text').textContent = `${completed}/${total} (%${percentage})`;

  if (total === 0) {
    quickList.innerHTML = '<p style="color:var(--text-muted); font-size:var(--font-sm);">Haftaya henüz konu eklenmemiş.</p>';
    return;
  }

  const dayOrder = {
    'pazartesi': 1, 'sali': 2, 'carsamba': 3, 'persembe': 4,
    'cuma': 5, 'cumartesi': 6, 'pazar': 7
  };

  const dayNames = {
    'pazartesi': 'Pzt', 'sali': 'Sal', 'carsamba': 'Çar',
    'persembe': 'Per', 'cuma': 'Cum', 'cumartesi': 'Cmt', 'pazar': 'Paz'
  };

  const sortedItems = [...currentWeek.items].sort((a, b) => {
    const dayA = dayOrder[a.day || 'pazartesi'] || 1;
    const dayB = dayOrder[b.day || 'pazartesi'] || 1;
    if (dayA !== dayB) return dayA - dayB;
    
    const timeA = getTimeValue(a.time);
    const timeB = getTimeValue(b.time);
    if (timeA !== timeB) return timeA.localeCompare(timeB);
    
    return (a.order || 0) - (b.order || 0);
  });

  quickList.innerHTML = sortedItems.map(item => {
    let subjectName = '—';
    let topicName = '—';
    for (const sub of student.subjects) {
      if (sub.id === item.subjectId) {
        subjectName = sub.name;
        const top = sub.topics.find(t => t.id === item.topicId);
        if (top) topicName = top.name;
        break;
      }
    }

    const dayLabel = dayNames[item.day || 'pazartesi'] || 'Pzt';

    return `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:6px 10px; background:rgba(255,255,255,0.03); border-radius:var(--radius-sm); font-size:var(--font-sm);">
        <div style="display:flex; align-items:center; gap:8px;">
          <input type="checkbox" ${item.completed ? 'checked' : ''} 
                 onclick="toggleWeekItemComplete('${student.id}','${currentWeek.id}','${item.id}'); renderStudentDashboard();" 
                 style="cursor:pointer; width:16px; height:16px;">
          <span style="${item.completed ? 'text-decoration:line-through; opacity:0.6;' : ''}">
            <span style="font-size: 0.7rem; color: var(--text-muted); margin-right: 4px;">(${dayLabel})</span>
            <strong style="color:var(--text-accent);">${escapeHtml(subjectName)}:</strong> ${escapeHtml(topicName)}
          </span>
        </div>
        <span style="font-size:var(--font-xs); color:var(--text-muted);">${item.time ? item.time : ''}</span>
      </div>
    `;
  }).join('');
}

window.renderStudentWeekly = function() {
  const studentId = state.activeStudentId;
  const container = document.getElementById('stud-weekly-content');
  if (!studentId || !container) return;
  const student = getStudent(studentId);
  if (!student) return;

  if (student.weeklyPlans.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📅</div>
        <h3>Haftalık planınız bulunmuyor</h3>
        <p>Koçunuz henüz sizin için bir haftalık program hazırlamamış.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = student.weeklyPlans.map(week => {
    const completedItems = week.items.filter(i => i.completed).length;
    const totalItems = week.items.length;
    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return `
      <div class="week-card open" data-week-id="${week.id}">
        <div class="week-header" onclick="this.closest('.week-card').classList.toggle('open')">
          <h3>
            📅 Hafta ${week.weekNumber}
            <span class="week-dates">(${formatDateShort(week.startDate)} - ${formatDateShort(week.endDate)})</span>
          </h3>
          <div class="week-progress-mini">
            <span style="font-size:var(--font-sm);color:var(--text-secondary);">${completedItems}/${totalItems}</span>
            <div class="progress-bar" style="width:80px;">
              <div class="progress-fill" style="width:${percentage}%"></div>
            </div>
            <span class="progress-percentage" style="font-size:var(--font-sm);">%${percentage}</span>
          </div>
        </div>
        <div class="week-body" style="display:block;">
          ${week.notes ? `<p style="color:var(--text-muted);font-size:var(--font-sm);margin-bottom:var(--space-md);font-style:italic;">📝 ${escapeHtml(week.notes)}</p>` : ''}
          ${renderStudentDaysGrid(studentId, student, week)}
        </div>
      </div>
    `;
  }).join('');
  
  document.querySelectorAll('#stud-weekly-content .week-card').forEach(card => {
    const header = card.querySelector('.week-header');
    const body = card.querySelector('.week-body');
    header.addEventListener('click', (e) => {
      if (e.target.closest('.activity-badge') || e.target.closest('.item-checkbox') || e.target.closest('.item-time-badge') || e.target.closest('.item-note-btn') || e.target.closest('.item-notes')) return;
      body.style.display = body.style.display === 'none' ? 'block' : 'none';
    });
  });
}

function renderStudentDaysGrid(studentId, student, week) {
  const DAYS = [
    { id: 'pazartesi', name: 'Pazartesi' },
    { id: 'sali', name: 'Salı' },
    { id: 'carsamba', name: 'Çarşamba' },
    { id: 'persembe', name: 'Perşembe' },
    { id: 'cuma', name: 'Cuma' },
    { id: 'cumartesi', name: 'Cumartesi' },
    { id: 'pazar', name: 'Pazar' }
  ];

  let html = '<div class="days-grid">';
  DAYS.forEach(dayObj => {
    const itemsForDay = week.items.filter(item => (item.day || 'pazartesi') === dayObj.id);
    itemsForDay.sort((a, b) => getTimeValue(a.time).localeCompare(getTimeValue(b.time)));

    const totalHours = itemsForDay.reduce((sum, item) => sum + parseHours(item.time), 0);

    let dayHeaderHtml = dayObj.name;
    if (totalHours > 0) {
      if (student.dailyHours) {
        dayHeaderHtml += ` <span class="day-hours-summary ${totalHours >= student.dailyHours ? 'target-met' : ''}">${totalHours}/${student.dailyHours} sa</span>`;
      } else {
        dayHeaderHtml += ` <span class="day-hours-summary">${totalHours} sa</span>`;
      }
    } else if (student.dailyHours) {
      dayHeaderHtml += ` <span class="day-hours-summary empty">0/${student.dailyHours} sa</span>`;
    }

    html += `
      <div class="day-column">
        <div class="day-header">${dayHeaderHtml}</div>
        <div class="day-items">
          ${itemsForDay.map(item => renderStudentWeekItem(studentId, student, week, item)).join('')}
          ${itemsForDay.length === 0 ? '<div style="font-size:0.75rem; color:var(--text-muted); text-align:center; margin-top:10px;">Boş</div>' : ''}
        </div>
      </div>
    `;
  });
  html += '</div>';
  return html;
}

function renderStudentWeekItem(studentId, student, week, item) {
  let subjectName = '—';
  let topicName = '—';
  let topicRating = '';

  for (const subject of student.subjects) {
    if (subject.id === item.subjectId) {
      subjectName = subject.name;
      const topic = subject.topics.find(t => t.id === item.topicId);
      if (topic) {
        topicName = topic.name;
        topicRating = topic.rating || '';
      }
      break;
    }
  }

  let ratingBadgeHtml = '';
  if (item.completed && topicRating) {
    const ratingLabels = {
      excellent: '🌟 Çok Başarılı',
      improvable: '📈 Geliştirilebilir',
      needs_work: '🔁 Tekrar Çalış'
    };
    const label = ratingLabels[topicRating] || '';
    if (label) {
      const styles = {
        excellent: 'background: rgba(234, 179, 8, 0.12); color: #ca8a04; border: 1px solid rgba(234, 179, 8, 0.25);',
        improvable: 'background: rgba(59, 130, 246, 0.12); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.25);',
        needs_work: 'background: rgba(239, 68, 68, 0.12); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.25);'
      };
      const style = styles[topicRating] || '';
      ratingBadgeHtml = `
        <span class="rating-badge rating-${topicRating}" style="font-size: 0.65rem; padding: 2px 6px; border-radius: 10px; font-weight: 600; display: inline-flex; align-items: center; gap: 2px; margin-left: 6px; vertical-align: middle; ${style}">
          ${label}
        </span>
      `;
    }
  }

  if (!item.activities) item.activities = [];

  const activityOptions = [
    { id: 'video', label: '🎥 Video', class: 'active' },
    { id: 'soru', label: '✏️ Soru', class: 'active info' },
    { id: 'deneme', label: '🎯 Deneme', class: 'active danger' },
    { id: 'geneltekr', label: '🔁 Tekrar', class: 'active warning' },
    { id: 'haftalik', label: '📅 H.Tekrar', class: 'active success' }
  ];

  const activitiesHtml = activityOptions.map(opt => {
    const isActive = item.activities.includes(opt.id);
    return `<div class="activity-badge ${isActive ? opt.class : ''}" onclick="toggleActivity('${studentId}', '${week.id}', '${item.id}', '${opt.id}'); renderStudentWeekly(); event.stopPropagation();">
      ${opt.label}
    </div>`;
  }).join('');

  const isTimeEmpty = !item.time;
  const timeBadgeHtml = `
    <span class="item-time-badge ${isTimeEmpty ? 'empty' : ''}" onclick="editWeekItemTime('${studentId}', '${week.id}', '${item.id}'); renderStudentWeekly(); event.stopPropagation();" title="Çalışma saatini düzenle">
      ⏰ ${escapeHtml(item.time || 'Saat Ekle')}
    </span>
  `;

  let conflictBadgeHtml = '';
  if (student.workStatus !== 'none' && student.workHours && item.time) {
    if (hasConflict(student.workHours, item.time)) {
      conflictBadgeHtml = `
        <span class="conflict-badge" title="Mesai saatleri ile çakışıyor! (Mesai: ${escapeHtml(student.workHours)})">
          ⚠️ Çakışma
        </span>
      `;
    }
  }

  return `
    <div class="week-plan-item ${item.completed ? 'completed' : ''}">
      <div class="item-header-top">
        <div class="item-header-left">
          <div class="item-checkbox ${item.completed ? 'checked' : ''}"
               onclick="toggleWeekItemComplete('${studentId}','${week.id}','${item.id}'); renderStudentWeekly(); event.stopPropagation();"
               title="Tamamlandı olarak işaretle">
            ${item.completed ? '✓' : ''}
          </div>
          <div>
            <span class="item-subject">${escapeHtml(subjectName)}</span>
            <span class="item-topic" style="${item.completed ? 'text-decoration:line-through;opacity:0.6;' : ''}">${escapeHtml(topicName)}${ratingBadgeHtml}</span>
            <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 4px;">
              ${timeBadgeHtml}
              ${conflictBadgeHtml}
            </div>
          </div>
        </div>
        <div style="display: flex; gap: 2px;">
          <button class="item-note-btn" onclick="editWeekItemNotes('${studentId}','${week.id}','${item.id}'); renderStudentWeekly(); event.stopPropagation();" title="Not Ekle/Düzenle" style="background:none; border:none; cursor:pointer; font-size:0.8rem; padding: 2px; opacity: 0.7;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.7">📝</button>
        </div>
      </div>
      <div class="activities-container">
        ${activitiesHtml}
      </div>
      ${item.notes ? `<div class="item-notes" onclick="editWeekItemNotes('${studentId}','${week.id}','${item.id}'); renderStudentWeekly(); event.stopPropagation();" style="margin-top: 4px; width: 100%; font-size: 0.7rem; color: var(--text-muted); background: rgba(var(--accent-rgb), 0.05); border-left: 2px solid var(--text-accent); padding: 2px 6px; border-radius: 2px; cursor: pointer; word-break: break-word; text-align: left;">📝 ${escapeHtml(item.notes)}</div>` : ''}
    </div>
  `;
}

function renderStudentSubjects() {
  const studentId = state.activeStudentId;
  const container = document.getElementById('stud-subjects-list');
  if (!studentId || !container) return;
  const student = getStudent(studentId);
  if (!student) return;

  // Remember which subject accordions were open before re-rendering
  const openSubjectIds = Array.from(container.querySelectorAll('.subject-item.open'))
    .map(el => el.dataset.subjectId);

  container.innerHTML = student.subjects.map(subject => {
    const completedCount = subject.topics.filter(t => t.status === 'completed').length;
    const totalCount = subject.topics.length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isOpen = openSubjectIds.includes(subject.id);

    return `
      <div class="subject-item ${isOpen ? 'open' : ''}" data-subject-id="${subject.id}">
        <div class="subject-header" onclick="toggleSubject(this)">
          <div class="subject-title">
            <div class="subject-icon">${subject.icon}</div>
            <div>
              <h3>${escapeHtml(subject.name)}</h3>
              <span class="subject-count">${completedCount}/${totalCount} konu tamamlandı (%${percentage})</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:var(--space-md);">
            <div class="progress-bar" style="width:120px;">
              <div class="progress-fill" style="width:${percentage}%"></div>
            </div>
            <span class="chevron">▼</span>
          </div>
        </div>
        <div class="subject-body">
          <div class="topic-list">
            ${subject.topics.map(topic => `
              <div class="topic-item">
                <span class="topic-name">${escapeHtml(topic.name)}</span>
                <div class="topic-controls">
                  <select onchange="updateTopicPriority('${studentId}','${subject.id}','${topic.id}',this.value); renderStudentSubjects();" title="Öncelik">
                    <option value="high" ${topic.priority === 'high' ? 'selected' : ''}>🔴 Yüksek</option>
                    <option value="medium" ${topic.priority === 'medium' ? 'selected' : ''}>🟡 Orta</option>
                    <option value="low" ${topic.priority === 'low' ? 'selected' : ''}>🟢 Düşük</option>
                  </select>
                  <select onchange="updateTopicStatus('${studentId}','${subject.id}','${topic.id}',this.value); renderStudentSubjects();" title="Durum">
                    <option value="not_started" ${topic.status === 'not_started' ? 'selected' : ''}>❌ Başlanmadı</option>
                    <option value="in_progress" ${topic.status === 'in_progress' ? 'selected' : ''}>🔄 Devam Ediyor</option>
                    <option value="completed" ${topic.status === 'completed' ? 'selected' : ''}>✅ Tamamlandı</option>
                  </select>
                  <select onchange="updateTopicRating('${studentId}','${subject.id}','${topic.id}',this.value); renderStudentSubjects();" title="Bitirme Derecesi">
                    <option value="" ${!topic.rating ? 'selected' : ''}>🔘 Derece Yok</option>
                    <option value="excellent" ${topic.rating === 'excellent' ? 'selected' : ''}>🌟 Çok Başarılı</option>
                    <option value="improvable" ${topic.rating === 'improvable' ? 'selected' : ''}>📈 Geliştirilebilir</option>
                    <option value="needs_work" ${topic.rating === 'needs_work' ? 'selected' : ''}>🔁 Tekrar Çalış</option>
                  </select>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderStudentLogs() {
  const studentId = state.activeStudentId;
  if (!studentId) return;
  const student = getStudent(studentId);
  if (!student) return;

  if (!student.studyLogs) student.studyLogs = [];

  document.getElementById('stud-log-date').value = new Date().toISOString().split('T')[0];

  const subjectSelect = document.getElementById('stud-log-subject');
  if (!subjectSelect) return;
  subjectSelect.innerHTML = '<option value="">Ders seçin</option>' + student.subjects.map(s => 
    `<option value="${s.id}">${s.icon} ${s.name}</option>`
  ).join('');

  const topicSelect = document.getElementById('stud-log-topic');
  topicSelect.innerHTML = '<option value="">Önce ders seçin</option>';

  subjectSelect.onchange = (e) => {
    const sId = e.target.value;
    topicSelect.innerHTML = '<option value="">Konu seçin</option>';
    if (!sId) return;
    const subject = student.subjects.find(s => s.id === sId);
    if (subject) {
      topicSelect.innerHTML += subject.topics.map(t => 
        `<option value="${t.id}">${t.name}</option>`
      ).join('');
    }
  };

  document.getElementById('stud-log-duration').value = '';
  document.getElementById('stud-log-solved').value = '';
  document.getElementById('stud-log-correct').value = '';
  document.getElementById('stud-log-wrong').value = '';
  document.getElementById('stud-log-notes').value = '';

  calculateLogsStats(student);
  renderLogsHistoryTable(student);
}

function calculateLogsStats(student) {
  const todayStr = new Date().toISOString().split('T')[0];
  
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);

  let todayDuration = 0;
  let weekSolved = 0;
  let weekCorrect = 0;
  let weekWrong = 0;

  student.studyLogs.forEach(log => {
    const logDate = new Date(log.date);
    if (log.date === todayStr) {
      todayDuration += log.duration;
    }
    if (logDate >= oneWeekAgo && logDate <= today) {
      weekSolved += (log.solvedCount || 0);
      weekCorrect += (log.correctCount || 0);
      weekWrong += (log.wrongCount || 0);
    }
  });

  let accuracyText = '%0';
  const totalValidQuestions = weekCorrect + weekWrong;
  if (totalValidQuestions > 0) {
    accuracyText = `%${Math.round((weekCorrect / totalValidQuestions) * 100)}`;
  }

  document.getElementById('stud-log-stat-week-questions').textContent = weekSolved;
  document.getElementById('stud-log-stat-week-accuracy').textContent = accuracyText;

  const dailyTargetHours = student.dailyHours || 4;
  const dailyTargetMins = dailyTargetHours * 60;
  const completedPct = Math.min(100, Math.round((todayDuration / dailyTargetMins) * 100));

  const durationHours = (todayDuration / 60).toFixed(1);
  document.getElementById('stud-log-target-text').textContent = `${durationHours} / ${dailyTargetHours} saat bugün tamamlandı`;
  document.getElementById('stud-log-target-bar').style.width = `${completedPct}%`;

  // Haftalık Soru Hedefi güncellemesi
  const weeklyTarget = parseInt(student.weeklyQuestionTarget) || 0;
  const weeklyPct = weeklyTarget > 0 ? Math.min(100, Math.round((weekSolved / weeklyTarget) * 100)) : 0;
  const logWeeklyTextEl = document.getElementById('stud-log-weekly-question-target-text');
  const logWeeklyBarEl = document.getElementById('stud-log-weekly-question-target-bar');
  if (logWeeklyTextEl && logWeeklyBarEl) {
    if (weeklyTarget > 0) {
      logWeeklyTextEl.innerHTML = `<strong>${weekSolved} / ${weeklyTarget}</strong> soru son 7 günde tamamlandı (%${weeklyPct})`;
      logWeeklyBarEl.style.width = `${weeklyPct}%`;
    } else {
      logWeeklyTextEl.textContent = 'Haftalık soru hedefi belirlenmemiş.';
      logWeeklyBarEl.style.width = '0%';
    }
  }
}

function renderLogsHistoryTable(student) {
  const tbody = document.getElementById('stud-log-tbody');
  if (!tbody) return;
  if (student.studyLogs.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center;color:var(--text-muted);padding:var(--space-lg);">Henüz çalışma kaydı girilmemiş.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = student.studyLogs.map(log => {
    const successRate = log.solvedCount > 0 ? Math.round(((log.correctCount || 0) / log.solvedCount) * 100) : 0;
    
    let accuracyClass = 'accuracy-poor';
    if (successRate >= 85) accuracyClass = 'accuracy-excellent';
    else if (successRate >= 70) accuracyClass = 'accuracy-good';
    else if (successRate >= 50) accuracyClass = 'accuracy-average';

    return `
      <tr>
        <td>${formatDateShort(log.date)}</td>
        <td><strong>${escapeHtml(log.subjectName)}</strong></td>
        <td>${escapeHtml(log.topicName)}</td>
        <td>⏱️ ${log.duration} dk</td>
        <td>📝 ${log.solvedCount || 0}</td>
        <td>
          <span style="color:#34d399;font-weight:600;">D: ${log.correctCount || 0}</span> / 
          <span style="color:#f87171;font-weight:600;">Y: ${log.wrongCount || 0}</span>
        </td>
        <td>
          ${log.solvedCount > 0 ? `<span class="badge ${accuracyClass}">%${successRate}</span>` : '—'}
        </td>
        <td style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(log.notes || '')}">
          ${escapeHtml(log.notes) || '—'}
        </td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="handleDeleteStudyLog('${student.id}', '${log.id}')" style="padding: 2px 6px;">🗑️</button>
        </td>
      </tr>
    `;
  }).join('');
}

function handleAddStudyLog() {
  const studentId = state.activeStudentId;
  if (!studentId) return;

  const date = document.getElementById('stud-log-date').value;
  const duration = parseInt(document.getElementById('stud-log-duration').value);
  const subjectId = document.getElementById('stud-log-subject').value;
  const topicId = document.getElementById('stud-log-topic').value;
  const solvedCount = parseInt(document.getElementById('stud-log-solved').value) || 0;
  const correctCount = parseInt(document.getElementById('stud-log-correct').value) || 0;
  const wrongCount = parseInt(document.getElementById('stud-log-wrong').value) || 0;
  const notes = document.getElementById('stud-log-notes').value.trim();

  if (!date || !duration || !subjectId || !topicId) {
    showToast('Lütfen gerekli tüm alanları doldurun!', 'error');
    return;
  }

  if (correctCount + wrongCount > solvedCount && solvedCount > 0) {
    showToast('Doğru ve yanlış soru sayısı toplamı çözülen soru sayısını geçemez!', 'error');
    return;
  }

  const student = getStudent(studentId);
  if (!student) return;

  if (!student.studyLogs) student.studyLogs = [];

  const subject = student.subjects.find(s => s.id === subjectId);
  const topic = subject ? subject.topics.find(t => t.id === topicId) : null;

  const log = {
    id: generateId(),
    date,
    duration,
    subjectId,
    subjectName: subject ? subject.name : '',
    topicId,
    topicName: topic ? topic.name : '',
    solvedCount,
    correctCount,
    wrongCount,
    notes
  };

  student.studyLogs.unshift(log);
  
  if (topic && topic.status === 'not_started') {
    topic.status = 'in_progress';
  }

  addActivity(`${student.name}: ${subject ? subject.name : ''} dersinden çalışma logu girdi (${duration} dk, ${solvedCount} soru)`);
  saveState();
  showToast('Çalışma kaydınız kaydedildi!', 'success');
  checkStudentMilestones(studentId);
  renderStudentLogs();
}

window.handleDeleteStudyLog = function(studentId, logId) {
  showConfirm('Bu çalışma logunu silmek istediğinizden emin misiniz?', () => {
    const student = getStudent(studentId);
    if (student) {
      student.studyLogs = student.studyLogs.filter(l => l.id !== logId);
      saveState();
      showToast('Çalışma kaydı silindi.', 'info');
      checkStudentMilestones(studentId, false);
      renderStudentLogs();
    }
  });
};

// ============================================
// STUDENT PORTAL MOCK EXAMS (DENEME)
function getExamFields(examType) {
  if (examType === 'TYT') {
    return [
      { id: 'turkce', name: 'Türkçe', max: 40 },
      { id: 'sosyal', name: 'Sosyal', max: 20 },
      { id: 'matematik', name: 'Matematik', max: 40 },
      { id: 'fen', name: 'Fen', max: 20 }
    ];
  } else if (examType === 'AYT') {
    return [
      { id: 'ed_sos', name: 'Ed-Sos-1', max: 40 },
      { id: 'sos_2', name: 'Sosyal-2', max: 40 },
      { id: 'matematik', name: 'Matematik', max: 40 },
      { id: 'fen', name: 'Fen', max: 40 }
    ];
  } else if (examType === 'LGS') {
    return [
      { id: 'turkce', name: 'Türkçe', max: 20 },
      { id: 'matematik', name: 'Matematik', max: 20 },
      { id: 'fen', name: 'Fen', max: 20 },
      { id: 'inkilap', name: 'İnkılap', max: 10 },
      { id: 'din', name: 'Din', max: 10 },
      { id: 'yabanci', name: 'Yabancı Dil', max: 10 }
    ];
  } else if (examType === 'AGS') {
    return [
      { id: 'sozel_yetenek', name: 'Sözel Yetenek', max: 15 },
      { id: 'sayisal_yetenek', name: 'Sayısal Yetenek', max: 15 },
      { id: 'tarih', name: 'Tarih', max: 6 },
      { id: 'cografya', name: 'Coğrafya', max: 6 },
      { id: 'egitim_bilimleri', name: 'Eğitim Bilimleri', max: 30 },
      { id: 'mevzuat', name: 'Eğitim Mevzuatı', max: 8 }
    ];
  } else if (examType === 'ALES' || examType === 'DGS') {
    return [
      { id: 'turkce', name: 'Sözel (Türkçe)', max: 50 },
      { id: 'matematik', name: 'Sayısal (Matematik)', max: 50 }
    ];
  } else {
    // KPSS Lisans detailed fields
    return [
      { id: 'turkce', name: 'Türkçe', max: 30 },
      { id: 'matematik', name: 'Matematik', max: 30 },
      { id: 'tarih', name: 'Tarih', max: 27 },
      { id: 'cografya', name: 'Coğrafya', max: 18 },
      { id: 'vatandasilik', name: 'Vatandaşlık', max: 9 },
      { id: 'guncel', name: 'Güncel Bilgiler', max: 6 }
    ];
  }
}

function populateDynamicExamFields(prefix, student) {
  const container = document.getElementById(`${prefix}-scores-inputs`);
  if (!container) return;

  const fields = getExamFields(student.examType);

  container.innerHTML = fields.map(field => `
    <div class="exam-subject-card">
      <div class="exam-subject-card-header">
        <span class="exam-subject-card-title">${field.name}</span>
        <span class="exam-subject-card-max">${field.max} Soru</span>
      </div>
      <div class="exam-subject-inputs-row">
        <div class="exam-subject-input-group">
          <label>Doğru</label>
          <input type="number" id="${prefix}-correct-${field.id}" placeholder="0" min="0" max="${field.max}" required>
        </div>
        <div class="exam-subject-input-group">
          <label>Yanlış</label>
          <input type="number" id="${prefix}-wrong-${field.id}" placeholder="0" min="0" max="${field.max}" required>
        </div>
        <div class="exam-subject-input-group">
          <label>Boş</label>
          <input type="number" id="${prefix}-blank-${field.id}" placeholder="0" min="0" max="${field.max}" required>
        </div>
      </div>
    </div>
  `).join('');

  fields.forEach(field => {
    const correctEl = document.getElementById(`${prefix}-correct-${field.id}`);
    const wrongEl = document.getElementById(`${prefix}-wrong-${field.id}`);
    const blankEl = document.getElementById(`${prefix}-blank-${field.id}`);

    const triggerUpdate = () => {
      triggerRealTimePuanCalculation(prefix, student, fields);
    };

    correctEl.addEventListener('input', triggerUpdate);
    wrongEl.addEventListener('input', triggerUpdate);
    blankEl.addEventListener('input', triggerUpdate);
  });
}

function triggerRealTimePuanCalculation(prefix, student, fields) {
  const scores = {};
  for (const f of fields) {
    const correct = Math.max(0, parseInt(document.getElementById(`${prefix}-correct-${f.id}`).value) || 0);
    const wrong = Math.max(0, parseInt(document.getElementById(`${prefix}-wrong-${f.id}`).value) || 0);
    scores[f.id] = { correct, wrong };
  }
  
  const calculatedPuan = calculateExamPuan(student.examType, scores);
  
  if (prefix === 'coach-exam') {
    document.getElementById('coach-exam-calculated-score').value = calculatedPuan;
  } else if (prefix === 'stud-exam') {
    document.getElementById('stud-exam-score-val').value = calculatedPuan;
  }
}

function calculateExamPuan(examType, scores) {
  let score = 100;
  
  if (examType === 'TYT') {
    const t = scores.turkce ? (scores.turkce.correct - scores.turkce.wrong * 0.25) : 0;
    const m = scores.matematik ? (scores.matematik.correct - scores.matematik.wrong * 0.25) : 0;
    const s = scores.sosyal ? (scores.sosyal.correct - scores.sosyal.wrong * 0.25) : 0;
    const f = scores.fen ? (scores.fen.correct - scores.fen.wrong * 0.25) : 0;
    score = 100 + (t * 3.3) + (m * 3.3) + (s * 3.4) + (f * 3.4);
  } else if (examType === 'AYT') {
    const es = scores.ed_sos ? (scores.ed_sos.correct - scores.ed_sos.wrong * 0.25) : 0;
    const s2 = scores.sos_2 ? (scores.sos_2.correct - scores.sos_2.wrong * 0.25) : 0;
    const m = scores.matematik ? (scores.matematik.correct - scores.matematik.wrong * 0.25) : 0;
    const f = scores.fen ? (scores.fen.correct - scores.fen.wrong * 0.25) : 0;
    score = 100 + (es * 2.5) + (s2 * 2.5) + (m * 2.5) + (f * 2.5);
  } else if (examType === 'LGS') {
    const t = scores.turkce ? (scores.turkce.correct - scores.turkce.wrong * 0.33) : 0;
    const m = scores.matematik ? (scores.matematik.correct - scores.matematik.wrong * 0.33) : 0;
    const f = scores.fen ? (scores.fen.correct - scores.fen.wrong * 0.33) : 0;
    const i = scores.inkilap ? (scores.inkilap.correct - scores.inkilap.wrong * 0.33) : 0;
    const d = scores.din ? (scores.din.correct - scores.din.wrong * 0.33) : 0;
    const y = scores.yabanci ? (scores.yabanci.correct - scores.yabanci.wrong * 0.33) : 0;
    score = 100 + (t * 5.33) + (m * 5.33) + (f * 5.33) + (i * 2.67) + (d * 2.67) + (y * 2.67);
  } else if (examType === 'AGS') {
    const sz = scores.sozel_yetenek ? (scores.sozel_yetenek.correct - scores.sozel_yetenek.wrong * 0.25) : 0;
    const sy = scores.sayisal_yetenek ? (scores.sayisal_yetenek.correct - scores.sayisal_yetenek.wrong * 0.25) : 0;
    const tar = scores.tarih ? (scores.tarih.correct - scores.tarih.wrong * 0.25) : 0;
    const cog = scores.cografya ? (scores.cografya.correct - scores.cografya.wrong * 0.25) : 0;
    const eb = scores.egitim_bilimleri ? (scores.egitim_bilimleri.correct - scores.egitim_bilimleri.wrong * 0.25) : 0;
    const mev = scores.mevzuat ? (scores.mevzuat.correct - scores.mevzuat.wrong * 0.25) : 0;
    const totalNet = sz + sy + tar + cog + eb + mev;
    score = (totalNet / 80) * 100;
  } else if (examType === 'ALES' || examType === 'DGS') {
    const t = scores.turkce ? (scores.turkce.correct - scores.turkce.wrong * 0.25) : 0;
    const m = scores.matematik ? (scores.matematik.correct - scores.matematik.wrong * 0.25) : 0;
    score = (t + m) * 1.0;
  } else {
    const t = scores.turkce ? (scores.turkce.correct - scores.turkce.wrong * 0.25) : 0;
    const m = scores.matematik ? (scores.matematik.correct - scores.matematik.wrong * 0.25) : 0;
    const tar = scores.tarih ? (scores.tarih.correct - scores.tarih.wrong * 0.25) : 0;
    const cog = scores.cografya ? (scores.cografya.correct - scores.cografya.wrong * 0.25) : 0;
    const vat = scores.vatandasilik ? (scores.vatandasilik.correct - scores.vatandasilik.wrong * 0.25) : 0;
    const gun = scores.guncel ? (scores.guncel.correct - scores.guncel.wrong * 0.25) : 0;
    
    const gy = t + m;
    const gk = tar + cog + vat + gun;
    score = 50 + ((gy + gk) * 0.416);
  }
  
  return Math.min(500, Math.max(0, parseFloat(score.toFixed(2))));
}

function renderStudentExams() {
  const studentId = state.activeStudentId;
  if (!studentId) return;
  const student = getStudent(studentId);
  if (!student) return;

  if (!student.mockExams) student.mockExams = [];

  document.getElementById('stud-exam-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('stud-exam-title').value = '';
  document.getElementById('stud-exam-score-val').value = '';
  document.getElementById('stud-exam-notes').value = '';
  document.getElementById('stud-exam-problem-accuracy').value = '';
  document.getElementById('stud-exam-reading-accuracy').value = '';

  populateDynamicExamFields('stud-exam', student);

  const fields = getExamFields(student.examType);
  const headerRow = document.getElementById('stud-exams-table-header');
  if (headerRow) {
    headerRow.innerHTML = `
      <th>Tarih</th>
      <th>Deneme Başlığı</th>
      ${fields.map(f => `<th>${f.name.split(' ')[0]} (D/Y/B)</th>`).join('')}
      <th>Toplam Net</th>
      <th>Puan</th>
      <th>Not</th>
      <th>İşlem</th>
    `;
  }

  renderMockExamsTable(student, fields);
  renderMockExamChart(student);
  calculateExamStats(student, fields);
}

function renderMockExamsTable(student, fields) {
  const tbody = document.getElementById('stud-exams-tbody');
  if (!tbody) return;
  if (student.mockExams.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${fields.length + 5}" style="text-align:center;color:var(--text-muted);padding:var(--space-lg);">Henüz deneme kaydı girilmemiş.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = student.mockExams.map(exam => {
    return `
      <tr>
        <td>${formatDateShort(exam.date)}</td>
        <td>
          <strong>${escapeHtml(exam.title)}</strong>
          ${(exam.problemAccuracy !== undefined && exam.problemAccuracy !== '') ? `<div style="font-size:10px; color:#a78bfa; margin-top:2px; font-weight:600;">🧩 Prob: %${exam.problemAccuracy}</div>` : ''}
          ${(exam.readingAccuracy !== undefined && exam.readingAccuracy !== '') ? `<div style="font-size:10px; color:#38bdf8; margin-top:2px; font-weight:600;">📖 Par: %${exam.readingAccuracy}</div>` : ''}
        </td>
        ${fields.map(f => {
          const sc = exam.scores[f.id] || { correct: 0, wrong: 0 };
          const blank = Math.max(0, f.max - sc.correct - sc.wrong);
          return `<td>
            <span style="color:#34d399;font-weight:600;" title="Doğru">${sc.correct}</span> / 
            <span style="color:#f87171;font-weight:600;" title="Yanlış">${sc.wrong}</span> / 
            <span style="color:var(--text-muted);font-weight:600;" title="Boş">${blank}</span>
          </td>`;
        }).join('')}
        <td><strong style="color:var(--text-accent); font-size:var(--font-md);">${exam.totalNet.toFixed(2)} Net</strong></td>
        <td>${exam.score ? `🎯 ${exam.score}` : '—'}</td>
        <td style="max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(exam.notes || '')}">${escapeHtml(exam.notes) || '—'}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="handleDeleteMockExam('${student.id}', '${exam.id}')" style="padding: 2px 6px;">🗑️</button>
        </td>
      </tr>
    `;
  }).join('');
}

function calculateExamStats(student, fields) {
  document.getElementById('stud-exam-stat-count').textContent = student.mockExams.length;
  document.getElementById('stud-exam-stat-type-label').textContent = `${student.examType} Sınav Türü`;

  const breakdownContainer = document.getElementById('stud-exam-breakdown-averages');
  if (student.mockExams.length === 0) {
    if (breakdownContainer) breakdownContainer.innerHTML = '<p style="color:var(--text-muted); font-size:var(--font-sm);">Henüz veri yok.</p>';
    document.getElementById('stud-stat-avg-net').textContent = '0.00';
    return;
  }

  const totalNets = student.mockExams.reduce((sum, exam) => sum + exam.totalNet, 0);
  const avgNet = totalNets / student.mockExams.length;
  document.getElementById('stud-stat-avg-net').textContent = avgNet.toFixed(2);

  const sectionAverages = {};
  fields.forEach(f => {
    sectionAverages[f.id] = { correct: 0, wrong: 0, net: 0 };
  });

  student.mockExams.forEach(exam => {
    fields.forEach(f => {
      const sc = exam.scores[f.id] || { correct: 0, wrong: 0 };
      sectionAverages[f.id].correct += sc.correct;
      sectionAverages[f.id].wrong += sc.wrong;
      sectionAverages[f.id].net += (sc.correct - sc.wrong * (student.examType === 'LGS' ? 0.33 : 0.25));
    });
  });

  const len = student.mockExams.length;
  if (breakdownContainer) {
    breakdownContainer.innerHTML = fields.map(f => {
      const avgC = (sectionAverages[f.id].correct / len).toFixed(1);
      const avgW = (sectionAverages[f.id].wrong / len).toFixed(1);
      const avgN = (sectionAverages[f.id].net / len).toFixed(2);
      return `
        <div style="display:flex; justify-content:space-between; font-size:var(--font-sm); border-bottom:1px dashed rgba(255,255,255,0.04); padding-bottom:4px;">
          <span>${f.name.split(' ')[0]}:</span>
          <span>Ort. <strong style="color:#34d399;">${avgC} D</strong> / <strong style="color:#f87171;">${avgW} Y</strong> (<strong style="color:var(--text-accent);">${avgN} Net</strong>)</span>
        </div>
      `;
    }).join('');
  }
}

function renderMockExamChart(student) {
  const sortedExams = [...student.mockExams].sort((a, b) => new Date(a.date) - new Date(b.date));
  renderExamSVGChart('stud-chart-container', sortedExams, 'totalNet', 10, 0, '#0d9488', 'Net Gelişimi');
}

function renderExamSVGChart(containerId, sortedExams, valueField, maxLimit, defaultMin, strokeColor, chartTitle) {
  // Map legacy colors and indigo/teal arguments to the new Teal & Sky Blue palette
  if (strokeColor === '#7c3aed' || strokeColor === '#6366f1' || strokeColor === '#0d9488') strokeColor = '#0d9488';
  if (strokeColor === '#ec4899' || strokeColor === '#0ea5e9') strokeColor = '#0ea5e9';

  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  if (sortedExams.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted); font-size:var(--font-sm);">${chartTitle} için yeterli veri yok.</p>`;
    return;
  }

  const width = container.clientWidth || 300;
  const height = 180;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  let maxValue = Math.max(...sortedExams.map(e => e[valueField] || 0));
  let minValue = Math.min(...sortedExams.map(e => e[valueField] || 0));

  maxValue = Math.max(maxLimit, Math.ceil(maxValue / 5) * 5 + 5);
  minValue = Math.max(defaultMin, Math.floor(minValue / 5) * 5 - 5);

  if (maxValue === minValue) {
    maxValue += 5;
    minValue = Math.max(defaultMin, minValue - 5);
  }

  const valRange = maxValue - minValue;

  const getX = (idx) => {
    if (sortedExams.length === 1) return paddingLeft + chartWidth / 2;
    return paddingLeft + (idx / (sortedExams.length - 1)) * chartWidth;
  };

  const getY = (val) => {
    return height - paddingBottom - ((val - minValue) / valRange) * chartHeight;
  };

  let gridLinesHtml = '';
  for (let i = 0; i <= 4; i++) {
    const val = minValue + (i / 4) * valRange;
    const y = getY(val);
    gridLinesHtml += `
      <line class="chart-grid-line" x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" />
      <text class="chart-text" x="${paddingLeft - 8}" y="${y + 3}" text-anchor="end">${val.toFixed(0)}</text>
    `;
  }

  let pathD = '';
  let pointsHtml = '';

  sortedExams.forEach((exam, idx) => {
    const x = getX(idx);
    const val = exam[valueField] || 0;
    const y = getY(val);

    if (idx === 0) {
      pathD = `M ${x} ${y}`;
    } else {
      pathD += ` L ${x} ${y}`;
    }

    pointsHtml += `
      <circle class="chart-point" cx="${x}" cy="${y}" r="5" style="fill:${strokeColor};" data-title="${escapeHtml(exam.title)}" data-val="${val.toFixed(1)}"
              onmouseover="showChartTooltip(event, '${escapeHtml(exam.title)}: ${val.toFixed(1)}')" onmouseout="hideChartTooltip()" />
      <text class="chart-text" x="${x}" y="${height - 12}" text-anchor="middle" transform="rotate(-15, ${x}, ${height - 12})">${formatDateShort(exam.date)}</text>
    `;
  });

  const gradId = 'gradient-' + containerId;
  const endColor = strokeColor === '#0d9488' ? '#14b8a6' : (strokeColor === '#0ea5e9' ? '#38bdf8' : '#60a5fa');
  container.innerHTML = `
    <svg width="${width}" height="${height}" style="overflow:visible;">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${strokeColor}" />
          <stop offset="100%" stop-color="${endColor}" />
        </linearGradient>
      </defs>
      ${gridLinesHtml}
      ${sortedExams.length > 1 ? `<path class="chart-line" d="${pathD}" style="stroke:url(#${gradId}); filter: drop-shadow(0px 3px 6px ${strokeColor}22);" />` : ''}
      ${pointsHtml}
    </svg>
    <div id="chart-tooltip" style="position:absolute; display:none; background:rgba(20,23,38,0.95); border:1px solid var(--border-color); color:#fff; padding:6px 12px; border-radius:4px; font-size:11px; pointer-events:none; z-index:10; font-family:sans-serif; box-shadow:var(--shadow-md);"></div>
  `;
}

window.showChartTooltip = function(e, text) {
  const tooltip = document.getElementById('chart-tooltip');
  if (!tooltip) return;
  tooltip.textContent = text;
  tooltip.style.display = 'block';
  
  // Calculate relative mouse position in container
  const rect = e.currentTarget.ownerSVGElement.parentNode.getBoundingClientRect();
  tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
  tooltip.style.top = (e.clientY - rect.top - 35) + 'px';
};

window.hideChartTooltip = function() {
  const tooltip = document.getElementById('chart-tooltip');
  if (tooltip) tooltip.style.display = 'none';
};

function handleAddMockExam() {
  const studentId = state.activeStudentId;
  if (!studentId) return;

  const student = getStudent(studentId);
  if (!student) return;

  const title = document.getElementById('stud-exam-title').value.trim();
  const date = document.getElementById('stud-exam-date').value;
  const notes = document.getElementById('stud-exam-notes').value.trim();
  const problemAccuracy = document.getElementById('stud-exam-problem-accuracy').value.trim();
  const readingAccuracy = document.getElementById('stud-exam-reading-accuracy').value.trim();

  if (!title || !date) {
    showToast('Lütfen gerekli tüm alanları doldurun!', 'error');
    return;
  }

  const fields = getExamFields(student.examType);
  const scores = {};
  let totalNet = 0;

  for (const f of fields) {
    const correct = Math.max(0, parseInt(document.getElementById(`stud-exam-correct-${f.id}`).value) || 0);
    const wrong = Math.max(0, parseInt(document.getElementById(`stud-exam-wrong-${f.id}`).value) || 0);
    const blank = Math.max(0, parseInt(document.getElementById(`stud-exam-blank-${f.id}`).value) || 0);

    if (correct + wrong + blank > f.max) {
      showToast(`${f.name} için toplam Doğru, Yanlış ve Boş sayısı toplam soru sayısını (${f.max}) aşamazsınız!`, 'error');
      return;
    }

    scores[f.id] = { correct, wrong, blank };
    totalNet += (correct - wrong * (student.examType === 'LGS' ? 0.33 : 0.25));
  }

  const calculatedPuan = calculateExamPuan(student.examType, scores);

  const exam = {
    id: generateId(),
    title,
    date,
    examType: student.examType,
    scores,
    totalNet,
    score: calculatedPuan,
    problemAccuracy,
    readingAccuracy,
    notes
  };

  if (!student.mockExams) student.mockExams = [];
  student.mockExams.unshift(exam);

  addActivity(`${student.name}: Yeni deneme sonucu ekledi (${exam.title} - ${totalNet.toFixed(2)} Net)`);
  saveState();
  showToast('Deneme sınavı başarıyla kaydedildi!', 'success');
  checkStudentMilestones(studentId);
  renderStudentExams();
}

window.handleDeleteMockExam = function(studentId, examId) {
  showConfirm('Bu deneme sonucunu silmek istediğinizden emin misiniz?', () => {
    const student = getStudent(studentId);
    if (student) {
      student.mockExams = student.mockExams.filter(e => e.id !== examId);
      saveState();
      showToast('Deneme sonucu silindi.', 'info');
      checkStudentMilestones(studentId, false);
      
      if (state.currentRole === 'student') {
        renderStudentExams();
      } else {
        renderCoachExamsSection();
      }
    }
  });
};

function calculateStudentWeeklyQuestions(student) {
  const today = new Date();
  const weeksData = [];
  
  for (let i = 3; i >= 0; i--) {
    const end = new Date(today);
    end.setDate(today.getDate() - (i * 7));
    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    
    start.setHours(0,0,0,0);
    end.setHours(23,59,59,999);
    
    weeksData.push({
      start,
      end,
      label: i === 0 ? 'Bu Hafta' : `${i} Hafta Önce`,
      dateRange: `${formatDateShort(start)} - ${formatDateShort(end)}`,
      solvedCount: 0
    });
  }

  if (student.studyLogs) {
    student.studyLogs.forEach(log => {
      const logDate = new Date(log.date);
      logDate.setHours(12,0,0,0);
      for (let bucket of weeksData) {
        if (logDate >= bucket.start && logDate <= bucket.end) {
          bucket.solvedCount += log.solvedCount || 0;
          break;
        }
      }
    });
  }

  return weeksData;
}

window.showQuestionsChartTooltip = function(e, text) {
  const container = e.currentTarget.closest('.card') || e.currentTarget.parentNode.parentNode;
  let tooltip = container.querySelector('[id$="questions-chart-tooltip"]');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'questions-chart-tooltip';
    tooltip.style.position = 'absolute';
    tooltip.style.display = 'none';
    tooltip.style.background = 'rgba(20,23,38,0.95)';
    tooltip.style.border = '1px solid var(--border-color)';
    tooltip.style.color = '#fff';
    tooltip.style.padding = '6px 12px';
    tooltip.style.borderRadius = '4px';
    tooltip.style.fontSize = '11px';
    tooltip.style.pointerEvents = 'none';
    tooltip.style.zIndex = '10';
    tooltip.style.fontFamily = 'sans-serif';
    tooltip.style.boxShadow = 'var(--shadow-md)';
    container.appendChild(tooltip);
  }
  tooltip.textContent = text;
  tooltip.style.display = 'block';
  const rect = e.currentTarget.ownerSVGElement.parentNode.getBoundingClientRect();
  tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
  tooltip.style.top = (e.clientY - rect.top - 35) + 'px';
};

window.hideQuestionsChartTooltip = function() {
  const tooltips = document.querySelectorAll('[id$="questions-chart-tooltip"]');
  tooltips.forEach(t => t.style.display = 'none');
};

function renderWeeklyQuestionsChart(containerId, weeksData) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const width = container.clientWidth || 300;
  const height = 180;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const solvedValues = weeksData.map(w => w.solvedCount);
  let maxValue = Math.max(...solvedValues);
  let minValue = 0;

  maxValue = Math.max(100, Math.ceil(maxValue / 100) * 100);

  const valRange = maxValue - minValue;

  const getX = (idx) => {
    return paddingLeft + (idx / 3) * chartWidth;
  };

  const getY = (val) => {
    return height - paddingBottom - ((val - minValue) / valRange) * chartHeight;
  };

  let gridLinesHtml = '';
  for (let i = 0; i <= 4; i++) {
    const val = minValue + (i / 4) * valRange;
    const y = getY(val);
    gridLinesHtml += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" style="stroke:rgba(255,255,255,0.06); stroke-dasharray:3 3;" />
      <text class="chart-text" x="${paddingLeft - 8}" y="${y + 3}" text-anchor="end" style="fill:var(--text-secondary); font-size:10px;">${val.toFixed(0)}</text>
    `;
  }

  let pathD = '';
  let areaD = '';
  let pointsHtml = '';

  weeksData.forEach((week, idx) => {
    const x = getX(idx);
    const val = week.solvedCount;
    const y = getY(val);

    if (idx === 0) {
      pathD = `M ${x} ${y}`;
      areaD = `M ${x} ${height - paddingBottom} L ${x} ${y}`;
    } else {
      pathD += ` L ${x} ${y}`;
      areaD += ` L ${x} ${y}`;
    }

    if (idx === weeksData.length - 1) {
      areaD += ` L ${x} ${height - paddingBottom} Z`;
    }

    pointsHtml += `
      <circle class="chart-point" cx="${x}" cy="${y}" r="5" style="fill:#10b981; stroke:#fff; stroke-width:1.5; cursor:pointer;"
              onmouseover="showQuestionsChartTooltip(event, '${week.label} (${week.dateRange}): ${val} Soru')" onmouseout="hideQuestionsChartTooltip()" />
      <text class="chart-text" x="${x}" y="${height - 12}" text-anchor="middle" style="fill:var(--text-secondary); font-size:9.5px;">${week.label}</text>
    `;
  });

  const gradId = 'gradient-questions-' + containerId;
  const svgHtml = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="overflow:visible;">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${gridLinesHtml}
      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${pathD}" fill="none" stroke="#10b981" stroke-width="2.5" />
      ${pointsHtml}
    </svg>
  `;
  container.innerHTML = svgHtml;
}

function renderCoachExamsSection() {
  populateStudentSelectors();

  // Populate overall follow table first
  const tbodyOverall = document.getElementById('coach-exams-tbody');
  if (tbodyOverall) {
    if (state.students.length === 0) {
      tbodyOverall.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; color:var(--text-muted); padding:var(--space-lg);">Henüz kayıtlı öğrenci yok.</td>
        </tr>
      `;
    } else {
      tbodyOverall.innerHTML = state.students.map(student => {
        if (!student.mockExams) student.mockExams = [];

        const examCount = student.mockExams.length;
        let latestTitle = '—';
        let latestNet = '—';
        let avgNet = '—';
        let maxNet = '—';
        let avgScore = '—';

        if (examCount > 0) {
          const sorted = [...student.mockExams].sort((a, b) => new Date(a.date) - new Date(b.date));
          const latest = sorted[sorted.length - 1];
          latestTitle = latest.title;
          latestNet = latest.totalNet.toFixed(2) + ' Net';

          const totalNets = student.mockExams.reduce((sum, e) => sum + e.totalNet, 0);
          avgNet = (totalNets / examCount).toFixed(2) + ' Net';
          
          const netsList = student.mockExams.map(e => e.totalNet);
          maxNet = Math.max(...netsList).toFixed(2) + ' Net';

          const scoresList = student.mockExams.filter(e => e.score).map(e => parseFloat(e.score));
          if (scoresList.length > 0) {
            avgScore = (scoresList.reduce((sum, s) => sum + s, 0) / scoresList.length).toFixed(1);
          }
        }

        return `
          <tr>
            <td><strong>${escapeHtml(student.name)} ${escapeHtml(student.surname)}</strong></td>
            <td><span class="badge badge-exam ${student.examType.toLowerCase().replace(/[^a-z0-9]/g, '-')}">${student.examType}</span></td>
            <td>${examCount}</td>
            <td style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(latestTitle)}">${escapeHtml(latestTitle)}</td>
            <td><strong style="color:var(--text-accent);">${latestNet}</strong></td>
            <td><strong style="color:#34d399;">${avgNet}</strong></td>
            <td><strong style="color:#60a5fa;">${maxNet}</strong></td>
            <td>🎯 ${avgScore}</td>
          </tr>
        `;
      }).join('');
    }
  }

  // Handle detailed student selection
  const studentSelect = document.getElementById('coach-exams-student-select');
  if (!studentSelect) return;
  const studentId = studentSelect.value;
  const panel = document.getElementById('coach-student-analytics-panel');

  if (!studentId) {
    if (panel) {
      panel.style.display = 'none';
      panel.classList.add('hidden');
    }
    return;
  }

  const student = getStudent(studentId);
  if (!student) return;

  if (panel) {
    panel.style.display = 'flex';
    panel.classList.remove('hidden');
  }

  populateDynamicExamFields('coach-exam', student);
  
  document.getElementById('coach-exam-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('coach-exam-title').value = '';
  document.getElementById('coach-exam-notes').value = '';
  document.getElementById('coach-exam-calculated-score').value = '';
  document.getElementById('coach-exam-problem-accuracy').value = '';
  document.getElementById('coach-exam-reading-accuracy').value = '';

  const fields = getExamFields(student.examType);
  const sortedExams = [...student.mockExams].sort((a, b) => new Date(a.date) - new Date(b.date));

  renderExamSVGChart('coach-net-chart-container', sortedExams, 'totalNet', 10, 0, '#0d9488', 'Net Gelişimi');
  renderExamSVGChart('coach-score-chart-container', sortedExams, 'score', 100, 0, '#0ea5e9', 'Puan Gelişimi');

  const questionWeeksData = calculateStudentWeeklyQuestions(student);
  renderWeeklyQuestionsChart('coach-weekly-questions-chart-container', questionWeeksData);

  const headerRow = document.getElementById('coach-student-exams-table-header');
  if (headerRow) {
    headerRow.innerHTML = `
      <th>Tarih</th>
      <th>Deneme Başlığı</th>
      ${fields.map(f => `<th>${f.name.split(' ')[0]} (D/Y/B)</th>`).join('')}
      <th>Toplam Net</th>
      <th>Hesaplanan Puan</th>
      <th>Not</th>
      <th>İşlem</th>
    `;
  }

  const tbodyStudent = document.getElementById('coach-student-exams-tbody');
  if (tbodyStudent) {
    if (student.mockExams.length === 0) {
      tbodyStudent.innerHTML = `
        <tr>
          <td colspan="${fields.length + 5}" style="text-align:center;color:var(--text-muted);padding:var(--space-lg);">Henüz deneme kaydı girilmemiş.</td>
        </tr>
      `;
    } else {
      tbodyStudent.innerHTML = student.mockExams.map(exam => {
        return `
          <tr>
            <td>${formatDateShort(exam.date)}</td>
            <td>
              <strong>${escapeHtml(exam.title)}</strong>
              ${(exam.problemAccuracy !== undefined && exam.problemAccuracy !== '') ? `<div style="font-size:10px; color:#a78bfa; margin-top:2px; font-weight:600;">🧩 Prob: %${exam.problemAccuracy}</div>` : ''}
              ${(exam.readingAccuracy !== undefined && exam.readingAccuracy !== '') ? `<div style="font-size:10px; color:#38bdf8; margin-top:2px; font-weight:600;">📖 Par: %${exam.readingAccuracy}</div>` : ''}
            </td>
            ${fields.map(f => {
              const sc = exam.scores[f.id] || { correct: 0, wrong: 0 };
              const blank = Math.max(0, f.max - sc.correct - sc.wrong);
              return `<td>
                <span style="color:#34d399;font-weight:600;" title="Doğru">${sc.correct}</span> / 
                <span style="color:#f87171;font-weight:600;" title="Yanlış">${sc.wrong}</span> / 
                <span style="color:var(--text-muted);font-weight:600;" title="Boş">${blank}</span>
              </td>`;
            }).join('')}
            <td><strong style="color:var(--text-accent); font-size:var(--font-md);">${exam.totalNet.toFixed(2)} Net</strong></td>
            <td>${exam.score ? `🎯 ${exam.score}` : '—'}</td>
            <td style="max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(exam.notes || '')}">${escapeHtml(exam.notes) || '—'}</td>
            <td>
              <button class="btn btn-danger btn-sm" onclick="handleDeleteMockExam('${student.id}', '${exam.id}')" style="padding: 2px 6px;">🗑️</button>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  calculateCoachExamStats(student, fields);
}

function calculateCoachExamStats(student, fields) {
  const avgNetEl = document.getElementById('coach-exam-avg-net');
  const avgScoreEl = document.getElementById('coach-exam-avg-score');
  const listEl = document.getElementById('coach-exam-breakdown-list');

  if (student.mockExams.length === 0) {
    if (avgNetEl) avgNetEl.textContent = '0.00 Net';
    if (avgScoreEl) avgScoreEl.textContent = '0.00';
    if (listEl) listEl.innerHTML = '<p style="color:var(--text-muted); font-size:var(--font-sm);">Henüz veri yok.</p>';
    return;
  }

  const totalNets = student.mockExams.reduce((sum, exam) => sum + exam.totalNet, 0);
  const avgNet = totalNets / student.mockExams.length;
  if (avgNetEl) avgNetEl.textContent = avgNet.toFixed(2) + ' Net';

  const scoresList = student.mockExams.filter(e => e.score).map(e => parseFloat(e.score));
  if (scoresList.length > 0) {
    const avgScore = scoresList.reduce((sum, s) => sum + s, 0) / scoresList.length;
    if (avgScoreEl) avgScoreEl.textContent = avgScore.toFixed(2);
  } else {
    if (avgScoreEl) avgScoreEl.textContent = '0.00';
  }

  const sectionAverages = {};
  fields.forEach(f => {
    sectionAverages[f.id] = { correct: 0, wrong: 0, net: 0 };
  });

  student.mockExams.forEach(exam => {
    fields.forEach(f => {
      const sc = exam.scores[f.id] || { correct: 0, wrong: 0 };
      sectionAverages[f.id].correct += sc.correct;
      sectionAverages[f.id].wrong += sc.wrong;
      sectionAverages[f.id].net += (sc.correct - sc.wrong * (student.examType === 'LGS' ? 0.33 : 0.25));
    });
  });

  const len = student.mockExams.length;
  if (listEl) {
    listEl.innerHTML = fields.map(f => {
      const avgC = (sectionAverages[f.id].correct / len).toFixed(1);
      const avgW = (sectionAverages[f.id].wrong / len).toFixed(1);
      const avgN = (sectionAverages[f.id].net / len).toFixed(2);
      return `
        <div style="display:flex; justify-content:space-between; font-size:var(--font-sm); border-bottom:1px dashed rgba(255,255,255,0.04); padding-bottom:4px;">
          <span>${f.name.split(' ')[0]}:</span>
          <span>Ort. <strong style="color:#34d399;">${avgC} D</strong> / <strong style="color:#f87171;">${avgW} Y</strong> (<strong style="color:var(--text-accent);">${avgN} Net</strong>)</span>
        </div>
      `;
    }).join('');
  }
}

function handleCoachAddMockExam() {
  const studentId = state.selectedStudentId;
  if (!studentId) return;

  const student = getStudent(studentId);
  if (!student) return;

  const title = document.getElementById('coach-exam-title').value.trim();
  const date = document.getElementById('coach-exam-date').value;
  const notes = document.getElementById('coach-exam-notes').value.trim();
  const problemAccuracy = document.getElementById('coach-exam-problem-accuracy').value.trim();
  const readingAccuracy = document.getElementById('coach-exam-reading-accuracy').value.trim();

  if (!title || !date) {
    showToast('Lütfen gerekli tüm alanları doldurun!', 'error');
    return;
  }

  const fields = getExamFields(student.examType);
  const scores = {};
  let totalNet = 0;

  for (const f of fields) {
    const correct = Math.max(0, parseInt(document.getElementById(`coach-exam-correct-${f.id}`).value) || 0);
    const wrong = Math.max(0, parseInt(document.getElementById(`coach-exam-wrong-${f.id}`).value) || 0);
    const blank = Math.max(0, parseInt(document.getElementById(`coach-exam-blank-${f.id}`).value) || 0);

    if (correct + wrong + blank > f.max) {
      showToast(`${f.name} için toplam Doğru, Yanlış ve Boş sayısı toplam soru sayısını (${f.max}) aşamazsınız!`, 'error');
      return;
    }

    scores[f.id] = { correct, wrong, blank };
    totalNet += (correct - wrong * (student.examType === 'LGS' ? 0.33 : 0.25));
  }

  const calculatedPuan = calculateExamPuan(student.examType, scores);

  const exam = {
    id: generateId(),
    title,
    date,
    examType: student.examType,
    scores,
    totalNet,
    score: calculatedPuan,
    problemAccuracy,
    readingAccuracy,
    notes
  };

  if (!student.mockExams) student.mockExams = [];
  student.mockExams.unshift(exam);

  addActivity(`Koç: ${student.name} öğrencisine yeni deneme ekledi (${exam.title} - ${totalNet.toFixed(2)} Net)`);
  saveState();
  showToast('Deneme sınavı başarıyla kaydedildi!', 'success');
  checkStudentMilestones(studentId);
  
  document.getElementById('coach-exam-title').value = '';
  document.getElementById('coach-exam-notes').value = '';
  document.getElementById('coach-exam-calculated-score').value = '';
  fields.forEach(f => {
    document.getElementById(`coach-exam-correct-${f.id}`).value = '';
    document.getElementById(`coach-exam-wrong-${f.id}`).value = '';
    document.getElementById(`coach-exam-blank-${f.id}`).value = '';
  });

  renderCoachExamsSection();
}

// ============================================
// MOCK DATA GENERATOR FOR TEST
// ============================================

function createMockStudentData() {
  const studentId = 'id_mock_ahmet';
  const examDate = '2026-06-20'; // TYT exam date
  
  const subjects = getDefaultSubjects('TYT');
  
  subjects.forEach(sub => {
    sub.topics.forEach((topic, idx) => {
      if (idx === 0) {
        topic.status = 'completed';
      } else if (idx === 1 && sub.topics.length > 2) {
        topic.status = 'in_progress';
      }
    });
  });

  const studyLogs = [
    {
      id: generateId(),
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      subjectId: 'tyt-turkce',
      subjectName: 'Türkçe',
      topicId: subjects.find(s => s.id === 'tyt-turkce').topics[0].id,
      topicName: subjects.find(s => s.id === 'tyt-turkce').topics[0].name,
      duration: 90,
      solvedCount: 40,
      correctCount: 34,
      wrongCount: 6,
      notes: 'Paragrafta anlam soruları çözüldü, yanlışlar analiz edildi.'
    },
    {
      id: generateId(),
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      subjectId: 'tyt-matematik',
      subjectName: 'Matematik',
      topicId: subjects.find(s => s.id === 'tyt-matematik').topics[0].id,
      topicName: subjects.find(s => s.id === 'tyt-matematik').topics[0].name,
      duration: 120,
      solvedCount: 30,
      correctCount: 22,
      wrongCount: 5,
      notes: 'Temel kavramlar konusundan test çözüldü.'
    },
    {
      id: generateId(),
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      subjectId: 'tyt-fizik',
      subjectName: 'Fizik',
      topicId: subjects.find(s => s.id === 'tyt-fizik').topics[0].id,
      topicName: subjects.find(s => s.id === 'tyt-fizik').topics[0].name,
      duration: 60,
      solvedCount: 20,
      correctCount: 16,
      wrongCount: 4,
      notes: 'Fizik bilimine giriş soru çözümü.'
    }
  ];

  const mockExams = [
    {
      id: generateId(),
      date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      title: 'Altın Karma TYT Denemesi - 1',
      examType: 'TYT',
      scores: {
        turkce: { correct: 28, wrong: 8 },
        sosyal: { correct: 12, wrong: 6 },
        matematik: { correct: 20, wrong: 5 },
        fen: { correct: 8, wrong: 4 }
      },
      totalNet: 62.25,
      score: 295.5,
      notes: 'İlk deneme. Süre yetiştirmekte zorlandım.'
    },
    {
      id: generateId(),
      date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      title: 'Özdebir TYT Türkiye Geneli',
      examType: 'TYT',
      scores: {
        turkce: { correct: 32, wrong: 6 },
        sosyal: { correct: 14, wrong: 4 },
        matematik: { correct: 24, wrong: 4 },
        fen: { correct: 10, wrong: 5 }
      },
      totalNet: 75.25,
      score: 335.2,
      notes: 'Matematik netleri arttı, süre kontrolü daha iyiydi.'
    },
    {
      id: generateId(),
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      title: '3D TYT Deneme Serisi',
      examType: 'TYT',
      scores: {
        turkce: { correct: 35, wrong: 4 },
        sosyal: { correct: 16, wrong: 3 },
        matematik: { correct: 28, wrong: 3 },
        fen: { correct: 12, wrong: 4 }
      },
      totalNet: 87.5,
      score: 372.8,
      notes: 'En yüksek netim! Matematik problemleri oturdu.'
    }
  ];

  const weeklyPlans = [
    {
      id: generateId(),
      weekNumber: 1,
      startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      endDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: 'Konu anlatımları bu hafta tamamlanıp soru çözümlerine ağırlık verilecek.',
      items: [
        {
          id: generateId(),
          subjectId: 'tyt-turkce',
          topicId: subjects.find(s => s.id === 'tyt-turkce').topics[0].id,
          day: 'pazartesi',
          time: '10:00 - 12:00',
          activities: ['video', 'soru'],
          notes: '40 soru çözülecek.',
          completed: true
        },
        {
          id: generateId(),
          subjectId: 'tyt-matematik',
          topicId: subjects.find(s => s.id === 'tyt-matematik').topics[0].id,
          day: 'sali',
          time: '14:00 - 16:30',
          activities: ['video', 'soru'],
          notes: 'Konu tekrarı ve 30 soru.',
          completed: true
        },
        {
          id: generateId(),
          subjectId: 'tyt-fizik',
          topicId: subjects.find(s => s.id === 'tyt-fizik').topics[0].id,
          day: 'carsamba',
          time: '09:00 - 11:00',
          activities: ['video', 'soru'],
          notes: 'Temel sorular çözülecek.',
          completed: true
        },
        {
          id: generateId(),
          subjectId: 'tyt-turkce',
          topicId: subjects.find(s => s.id === 'tyt-turkce').topics[1].id,
          day: 'persembe',
          time: '11:00 - 13:00',
          activities: ['video'],
          notes: 'Sözcükler arası anlam.',
          completed: false
        },
        {
          id: generateId(),
          subjectId: 'tyt-matematik',
          topicId: subjects.find(s => s.id === 'tyt-matematik').topics[1].id,
          day: 'cuma',
          time: '15:00 - 17:00',
          activities: ['soru'],
          notes: 'Basamak analizi soru çözümü.',
          completed: false
        }
      ],
      createdAt: new Date().toISOString()
    }
  ];

  const student = {
    id: studentId,
    name: 'Ahmet',
    surname: 'Yılmaz',
    phone: '0555 123 45 67',
    email: 'ahmet@gmail.com',
    age: 18,
    examType: 'TYT',
    targetScore: 420,
    examDate: examDate,
    notes: 'Matematik alt yapısı iyi. Paragrafta hızlanması gerekiyor.',
    workStatus: 'none',
    workHours: '',
    dailyHours: 4,
    availability: 'Hafta içi okul sonrası akşam çalışması. Hafta sonu tam gün serbest.',
    password: '1234',
    subjects: subjects,
    weeklyPlans: weeklyPlans,
    studyLogs: studyLogs,
    mockExams: mockExams,
    messages: [
      { sender: 'student', text: 'Hocam merhaba, bu haftaki soru hedefimi 450 soruya çıkarabilir miyiz?', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
      { sender: 'coach', text: 'Selam Ahmet! Performansın gayet güzel gidiyor, hedefini güncelledim. Başarılar!', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
      { sender: 'student', text: 'Harika, teşekkür ederim hocam!', date: new Date().toISOString() }
    ],
    createdAt: new Date().toISOString()
  };

  state.students.push(student);
  saveState();
}

// ============================================
// DRAGGABLE VIDEOS FOR WEEKLY PLAN
// ============================================

function renderDndAvailableVideos() {
  const container = document.getElementById('dnd-available-videos');
  if (!container) return;
  container.innerHTML = '';

  const studentId = document.getElementById('weekly-student-select').value;
  const student = getStudent(studentId);
  const examType = student ? student.examType : 'KPSS';

  const subjectFilter = document.getElementById('dnd-video-subject-select').value;
  
  let baseVideos = KPSS_VIDEOS;
  if (examType === 'AGS') {
    baseVideos = KPSS_VIDEOS.filter(v => v.subject !== 'Vatandaşlık' && v.subject !== 'Güncel Bilgiler');
  }

  const filtered = subjectFilter === 'All' 
    ? baseVideos 
    : baseVideos.filter(v => v.subject === subjectFilter);

  filtered.forEach(video => {
    const el = document.createElement('div');
    el.className = 'dnd-topic-card video-drag-card';
    el.draggable = true;
    el.dataset.title = video.title;
    el.dataset.subject = video.subject;
    el.dataset.duration = video.duration;

    el.innerHTML = `
      <span class="dnd-subject" style="background:var(--text-accent); color:#fff; font-size: 0.65rem; padding: 2px 6px;">🎥 ${escapeHtml(video.subject)}</span>
      <span style="font-weight:600; font-size:var(--font-xs);">${escapeHtml(video.title)}</span>
      <span style="font-size:0.7rem; color:var(--text-muted); margin-top:2px; display:block;">⏱️ Süre: ${video.duration}</span>
    `;

    el.addEventListener('dragstart', handleVideoDragStart);
    el.addEventListener('dragend', handleVideoDragEnd);

    container.appendChild(el);
  });
}

function handleVideoDragStart(e) {
  draggedVideo = {
    title: this.dataset.title,
    subject: this.dataset.subject,
    duration: this.dataset.duration
  };
  this.classList.add('dragging');
  e.dataTransfer.setData('text/plain', this.dataset.title);
  e.dataTransfer.effectAllowed = 'copyMove';
}

function handleVideoDragEnd(e) {
  this.classList.remove('dragging');
  draggedVideo = null;
  document.querySelectorAll('.day-column').forEach(el => el.classList.remove('drag-over'));
}

window.switchSidebarTab = function(tab) {
  const topicsBtn = document.getElementById('sidebar-tab-topics');
  const videosBtn = document.getElementById('sidebar-tab-videos');
  const topicsContent = document.getElementById('sidebar-content-topics');
  const videosContent = document.getElementById('sidebar-content-videos');

  if (tab === 'topics') {
    topicsBtn.classList.add('active');
    videosBtn.classList.remove('active');
    topicsContent.classList.remove('hidden');
    videosContent.classList.add('hidden');
  } else {
    topicsBtn.classList.remove('active');
    videosBtn.classList.add('active');
    topicsContent.classList.add('hidden');
    videosContent.classList.remove('hidden');
    renderDndAvailableVideos();
  }
};

// ============================================
// YOUTUBE VIDEO ARCHIVE FUNCTIONS
// ============================================

function renderYtArchive(prefix) {
  const grid = document.getElementById(`${prefix}-yt-grid`);
  if (!grid) return;
  grid.innerHTML = '';

  const filtersContainer = document.getElementById(`${prefix}-yt-filters`);
  
  // Determine student exam type to display correct filters
  const studentId = prefix === 'student' ? state.activeStudentId : state.selectedStudentId;
  const student = getStudent(studentId);
  const examType = student ? student.examType : 'KPSS';
  
  let subjects = ['All', 'Tarih', 'Coğrafya', 'Türkçe', 'Matematik', 'Vatandaşlık', 'Güncel Bilgiler'];
  if (examType === 'AGS') {
    subjects = ['All', 'Tarih', 'Coğrafya', 'Sözel Yetenek', 'Sayısal Yetenek', 'Eğitim Bilimleri ve TMES', 'Eğitim Mevzuatı'];
  }

  if (!subjects.includes(currentYtFilter)) {
    currentYtFilter = 'All';
  }

  if (filtersContainer) {
    filtersContainer.innerHTML = subjects.map(sub => `
      <button class="btn btn-secondary btn-sm yt-filter-btn ${sub === currentYtFilter ? 'active' : ''}" 
              data-filter="${sub}" 
              onclick="setYtFilter('${prefix}', '${sub}', this)"
              style="padding: 4px 10px; font-size: var(--font-xs); margin-bottom: 4px;">
        ${sub === 'All' ? 'Tümü' : sub}
      </button>
    `).join('');
  }

  let filterSubject = currentYtFilter;
  if (examType === 'AGS') {
    if (currentYtFilter === 'Sözel Yetenek') filterSubject = 'Türkçe';
    else if (currentYtFilter === 'Sayısal Yetenek') filterSubject = 'Matematik';
  }

  const filtered = currentYtFilter === 'All' 
    ? YOUTUBE_ARCHIVE.filter(p => {
        if (examType === 'AGS') {
          return p.subject !== 'Vatandaşlık' && p.subject !== 'Güncel Bilgiler';
        }
        return true;
      })
    : YOUTUBE_ARCHIVE.filter(p => p.subject === filterSubject);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:var(--text-muted); font-size:var(--font-sm); grid-column:1/-1; text-align:center; padding: var(--space-xl);">Bu derse uygun oynatma listesi bulunamadı.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(playlist => `
    <div class="card exam-subject-card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; height:100%;">
      <div>
        <div style="position:relative; width:100%; padding-bottom:56.25%; background:#000; overflow:hidden; cursor:pointer;" onclick="watchPlaylist('${playlist.playlistId}', '${escapeHtml(playlist.title)}')">
          <img src="https://img.youtube.com/vi/${playlist.videoId}/hqdefault.jpg" style="position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.3); display:flex; align-items:center; justify-content:center; opacity:0; transition:opacity 0.2s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0">
            <span style="font-size:2.5rem; color:#fff; filter:drop-shadow(0px 2px 8px rgba(var(--accent-rgb), 0.8));">▶️</span>
          </div>
          <span class="badge" style="position:absolute; top:10px; left:10px; background:var(--text-accent);">${playlist.subject}</span>
          <span class="badge" style="position:absolute; bottom:10px; right:10px; background:rgba(0,0,0,0.7); font-size:var(--font-xs);">${playlist.videoCount} Video</span>
        </div>
        
        <div style="padding: var(--space-md); display:flex; flex-direction:column; gap:6px;">
          <h3 style="font-size:var(--font-sm); font-weight:700; color:var(--text-primary); margin:0; line-height:1.4;">${escapeHtml(playlist.title)}</h3>
          <div style="font-size:var(--font-xs); color:var(--text-muted); font-weight:600; display:flex; align-items:center; gap:4px;">
            <span>👤 ${escapeHtml(playlist.instructor)}</span>
            <span>•</span>
            <span style="color:var(--text-accent);">${escapeHtml(playlist.channel)}</span>
          </div>
          <p style="font-size:var(--font-xs); color:var(--text-muted); line-height:1.5; margin-top:4px;">${escapeHtml(playlist.notes)}</p>
        </div>
      </div>
      
      <div style="padding: var(--space-md); border-top: 1px dashed rgba(255,255,255,0.05); display:flex; gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="watchPlaylist('${playlist.playlistId}', '${escapeHtml(playlist.title)}')" style="flex:1; font-size:var(--font-xs); display:flex; align-items:center; justify-content:center; gap:4px;">
          🎥 Oynatıcıyı Aç
        </button>
        <a href="https://www.youtube.com/playlist?list=${playlist.playlistId}" target="_blank" class="btn btn-secondary btn-sm" style="flex:1; font-size:var(--font-xs); text-decoration:none; text-align:center; display:flex; align-items:center; justify-content:center; gap:4px;">
          🔗 YouTube'da Aç
        </a>
      </div>
    </div>
  `).join('');
}

window.setYtFilter = function(prefix, filterName, btnEl) {
  currentYtFilter = filterName;
  
  // Update button active state
  btnEl.parentNode.querySelectorAll('.yt-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filterName);
  });
  
  renderYtArchive(prefix);
};

window.watchPlaylist = function(playlistId, title) {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-modal-iframe');
  const titleEl = document.getElementById('video-modal-title');
  
  if (modal && iframe) {
    titleEl.textContent = `🎥 Oynatılıyor: ${title}`;
    iframe.src = `https://www.youtube.com/embed/videoseries?list=${playlistId}&autoplay=1`;
    openModal('video-modal');
  }
};

// ============================================
// AUTHENTICATION & LOGIN FUNCTIONS (BACKWARD COMPATIBLE)
// ============================================

window.submitCoachLogin = function() {
  const passwordInput = document.getElementById('coach-password-input');
  if (!passwordInput) return;

  const password = passwordInput.value.trim();
  if (password === 'koc123' || password === 'admin') {
    localStorage.setItem('antigravity_session_role', 'coach');
    localStorage.removeItem('antigravity_session_student_id');
    
    state.currentRole = 'coach';
    state.activeStudentId = null;
    
    passwordInput.value = '';
    enterPortal();
    showToast('Koç Paneline başarıyla giriş yapıldı!', 'success');
  } else {
    showToast('Hatalı şifre! Lütfen tekrar deneyin.', 'error');
  }
};

window.submitStudentLogin = function() {
  const select = document.getElementById('student-select-input');
  const passwordInput = document.getElementById('student-password-input');
  
  if (!select || !passwordInput) return;

  const studentId = select.value;
  const password = passwordInput.value.trim();

  if (!studentId) {
    showToast('Lütfen listeden isminizi seçin!', 'warning');
    return;
  }

  const student = getStudent(studentId);
  if (!student) {
    showToast('Öğrenci bulunamadı!', 'error');
    return;
  }

  const correctPassword = student.password || '1234';
  if (password === correctPassword) {
    localStorage.setItem('antigravity_session_role', 'student');
    localStorage.setItem('antigravity_session_student_id', studentId);
    
    state.currentRole = 'student';
    state.activeStudentId = studentId;
    state.selectedStudentId = studentId;
    
    select.value = '';
    passwordInput.value = '';
    
    enterPortal();
    showToast(`Hoş geldin, ${student.name}!`, 'success');
  } else {
    showToast('Hatalı öğrenci şifresi! Tekrar deneyin.', 'error');
  }
};

window.switchLoginTab = function(tab) {
  const coachTab = document.getElementById('login-tab-coach');
  const studentTab = document.getElementById('login-tab-student');
  const coachForm = document.getElementById('login-form-coach');
  const studentForm = document.getElementById('login-form-student');

  if (tab === 'coach') {
    if (coachTab) coachTab.classList.add('active');
    if (studentTab) studentTab.classList.remove('active');
    if (coachForm) coachForm.classList.remove('hidden');
    if (studentForm) studentForm.classList.add('hidden');
  } else {
    if (coachTab) coachTab.classList.remove('active');
    if (studentTab) studentTab.classList.add('active');
    if (coachForm) coachForm.classList.add('hidden');
    if (studentForm) studentForm.classList.remove('hidden');
    populateLoginStudentSelect();
  }
};

function populateLoginStudentSelect() {
  const select = document.getElementById('student-select-input');
  if (!select) return;
  select.innerHTML = '<option value="">-- Öğrenci Seçin --</option>';
  
  state.students.forEach(student => {
    const opt = document.createElement('option');
    opt.value = student.id;
    opt.textContent = `${student.name} ${student.surname}`;
    select.appendChild(opt);
  });
}

window.submitPortalLogin = function() {
  const emailInput = document.getElementById('login-email-input');
  const passwordInput = document.getElementById('login-password-input');
  
  if (!emailInput || !passwordInput) return;

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showToast('Lütfen e-posta ve şifre alanlarını doldurun!', 'warning');
    return;
  }

  // 1. Check if Coach credentials
  if (email === 'koc@example.com' && (password === 'koc123' || password === 'admin')) {
    localStorage.setItem('antigravity_session_role', 'coach');
    localStorage.removeItem('antigravity_session_student_id');
    
    state.currentRole = 'coach';
    state.activeStudentId = null;
    
    emailInput.value = '';
    passwordInput.value = '';
    
    enterPortal();
    showToast('Koç Paneline başarıyla giriş yapıldı!', 'success');
    return;
  }

  // 2. Check if student credentials
  const student = state.students.find(s => (s.email || '').toLowerCase() === email);
  if (student) {
    const correctPassword = student.password || '1234';
    if (password === correctPassword) {
      localStorage.setItem('antigravity_session_role', 'student');
      localStorage.setItem('antigravity_session_student_id', student.id);
      
      state.currentRole = 'student';
      state.activeStudentId = student.id;
      state.selectedStudentId = student.id;
      
      emailInput.value = '';
      passwordInput.value = '';
      
      enterPortal();
      showToast(`Hoş geldin, ${student.name}!`, 'success');
      return;
    }
  }

  // 3. Fallback: Not found or wrong password
  showToast('Hatalı e-posta veya şifre! Lütfen tekrar deneyin.', 'error');
};

function enterPortal() {
  const loginPortal = document.getElementById('login-portal');
  const appContainer = document.querySelector('.app-container');

  if (loginPortal) loginPortal.classList.add('hidden');
  if (appContainer) appContainer.classList.remove('hidden');

  updateSidebarProfile();
  updateSidebarMenu();

  const coachSel = document.getElementById('selector-role-coach');
  const studentSel = document.getElementById('selector-role-student');
  const studentSelText = document.getElementById('selector-student-text');

  if (coachSel && studentSel) {
    if (state.currentRole === 'coach') {
      coachSel.classList.add('active');
      studentSel.classList.remove('active');
      if (studentSelText) studentSelText.textContent = 'ÖĞRENCİ GİRİŞİ';
    } else {
      coachSel.classList.remove('active');
      studentSel.classList.add('active');
      const student = getStudent(state.activeStudentId);
      if (student && studentSelText) {
        studentSelText.textContent = 'ÖĞRENCİ PORTALI';
      } else if (studentSelText) {
        studentSelText.textContent = 'ÖĞRENCİ GİRİŞİ';
      }
    }
  }

  const globalHeader = document.getElementById('student-global-header-block');
  const coachNav = document.getElementById('coach-nav-group');
  const studentNav = document.getElementById('student-nav-group');

  if (state.currentRole === 'student') {
    if (globalHeader) globalHeader.classList.remove('hidden');
    if (coachNav) coachNav.classList.add('hidden');
    if (studentNav) studentNav.classList.add('hidden');
  } else {
    if (globalHeader) globalHeader.classList.add('hidden');
    if (coachNav) coachNav.classList.remove('hidden');
    if (studentNav) studentNav.classList.add('hidden');
  }

  // Show or hide notifications container based on active role
  const notificationsContainer = document.getElementById('coach-notifications-container');
  if (notificationsContainer) {
    if (state.currentRole === 'coach') {
      notificationsContainer.style.display = 'block';
      updateCoachNotificationsBadge();
    } else {
      notificationsContainer.style.display = 'none';
      const dropdown = document.getElementById('coach-notification-dropdown');
      if (dropdown) dropdown.classList.add('hidden');
    }
  }

  if (state.currentRole === 'coach') {
    const urlSection = parseUrlParams() || 'dashboard';
    switchSection(urlSection.startsWith('student-') ? 'dashboard' : urlSection);
    renderDashboard();
    renderStudentList();
    populateStudentSelectors();
  } else {
    const urlSection = parseUrlParams() || 'student-weekly';
    const activeSection = (urlSection.startsWith('student-') && urlSection !== 'student-dashboard') ? urlSection : 'student-weekly';
    switchSection(activeSection);
    renderStudentDashboard();
  }
}

window.quickSwitchRole = function(role) {
  if (role === 'coach') {
    localStorage.setItem('antigravity_session_role', 'coach');
    localStorage.removeItem('antigravity_session_student_id');
    state.currentRole = 'coach';
    state.activeStudentId = null;
    enterPortal();
    showToast('Koç Görünümüne geçildi.', 'info');
  } else {
    let sId = state.activeStudentId || (state.students.length > 0 ? state.students[0].id : null);
    if (!sId) {
      showToast('Sistemde kayıtlı öğrenci yok!', 'warning');
      return;
    }
    localStorage.setItem('antigravity_session_role', 'student');
    localStorage.setItem('antigravity_session_student_id', sId);
    state.currentRole = 'student';
    state.activeStudentId = sId;
    state.selectedStudentId = sId;
    enterPortal();
    showToast('Öğrenci Görünümüne geçildi.', 'info');
  }
};

window.logout = function() {
  localStorage.removeItem('antigravity_session_role');
  localStorage.removeItem('antigravity_session_student_id');
  
  state.currentRole = '';
  state.activeStudentId = null;

  const loginPortal = document.getElementById('login-portal');
  const appContainer = document.querySelector('.app-container');

  if (loginPortal) loginPortal.classList.remove('hidden');
  if (appContainer) appContainer.classList.add('hidden');

  const emailInput = document.getElementById('login-email-input');
  const passwordInput = document.getElementById('login-password-input');
  if (emailInput) emailInput.value = '';
  if (passwordInput) passwordInput.value = '';
  
  showToast('Güvenli çıkış yapıldı.', 'info');
};

function updateSidebarProfile() {
  const avatar = document.getElementById('user-avatar');
  const nameEl = document.getElementById('user-profile-name');
  const roleEl = document.getElementById('user-profile-role');

  if (state.currentRole === 'coach') {
    if (avatar) {
      avatar.textContent = 'K';
      avatar.style.background = 'var(--text-accent)';
    }
    if (nameEl) nameEl.textContent = 'Koç Yönetici';
    if (roleEl) roleEl.textContent = 'Sistem Yöneticisi';
  } else {
    const student = getStudent(state.activeStudentId);
    if (student) {
      const initials = student.name.charAt(0) + (student.surname ? student.surname.charAt(0) : '');
      if (avatar) {
        avatar.textContent = initials.toUpperCase();
        avatar.style.background = '#10b981';
      }
      if (nameEl) nameEl.textContent = `${student.name} ${student.surname}`;
      if (roleEl) roleEl.textContent = `Öğrenci (${student.examType})`;
    }
  }
}

function updateSidebarMenu() {
  const coachNav = document.getElementById('coach-nav-group');
  const studentNav = document.getElementById('student-nav-group');

  if (state.currentRole === 'coach') {
    if (coachNav) coachNav.style.display = 'block';
    if (studentNav) studentNav.style.display = 'none';
  } else {
    if (coachNav) coachNav.style.display = 'none';
    if (studentNav) studentNav.style.display = 'block';
  }
}

// ============================================
// DAILY SOLVED QUESTIONS QUICK ENTRY
// ============================================

function populateQuickSubjectSelect(student) {
  const select = document.getElementById('quick-subject-select');
  if (!select) return;
  select.innerHTML = '<option value="">-- Ders Seçin --</option>';
  
  student.subjects.forEach(subject => {
    const opt = document.createElement('option');
    opt.value = subject.id;
    opt.textContent = subject.name;
    select.appendChild(opt);
  });
}

window.submitQuickQuestionLog = function() {
  const subjectId = document.getElementById('quick-subject-select').value;
  const count = parseInt(document.getElementById('quick-q-count').value) || 0;
  const correct = parseInt(document.getElementById('quick-q-correct').value) || 0;
  const wrong = parseInt(document.getElementById('quick-q-wrong').value) || 0;
  const blank = parseInt(document.getElementById('quick-q-blank').value) || 0;

  if (!subjectId) {
    showToast('Lütfen bir ders seçin!', 'warning');
    return;
  }
  if (count <= 0) {
    showToast('Soru sayısı 0\'dan büyük olmalıdır!', 'warning');
    return;
  }
  if (correct + wrong + blank !== count) {
    showToast('HATA: Doğru + Yanlış + Boş toplamı çözülen soru sayısına eşit olmalıdır!', 'error');
    return;
  }

  const student = getStudent(state.activeStudentId);
  if (!student) return;

  const subject = student.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const duration = Math.round(count * 1.2);
  const topicId = subject.topics.length > 0 ? subject.topics[0].id : '';

  const newLog = {
    id: generateId(),
    date: new Date().toISOString().split('T')[0],
    duration: duration,
    subjectId: subject.id,
    subjectName: subject.name,
    topicId: topicId,
    topicName: subject.topics.length > 0 ? subject.topics[0].name : 'Genel Soru Çözümü',
    solvedCount: count,
    correctCount: correct,
    wrongCount: wrong,
    blankCount: blank,
    notes: 'Günlük Hızlı Soru Giriş Panelinden kaydedildi.'
  };

  if (!student.studyLogs) student.studyLogs = [];
  student.studyLogs.unshift(newLog);

  addActivity(student.id, 'solved_questions', `${subject.name} dersinden ${count} soru çözdü. (D: ${correct}, Y: ${wrong}, B: ${blank})`);
  saveState();
  showToast(`${subject.name} dersine ait ${count} soru başarıyla kaydedildi!`, 'success');

  document.getElementById('stud-quick-question-form').reset();
  renderStudentDashboard();
};

// ============================================
// CHAT & MESSAGE SYSTEM
// ============================================

function renderCoachStudentChatHistory(student) {
  // Mark student's messages as read when coach views the chat history
  let unreadChanged = false;
  if (student.messages) {
    student.messages.forEach(msg => {
      if (msg.sender === 'student' && msg.unread) {
        msg.unread = false;
        unreadChanged = true;
      }
    });
  }
  if (unreadChanged) {
    saveState();
    // Refresh the notifications UI in the header
    setTimeout(() => {
      if (typeof updateCoachNotificationsBadge === 'function') {
        updateCoachNotificationsBadge();
      }
    }, 50);
  }

  if (!student.messages || student.messages.length === 0) {
    return `<div style="text-align:center; color:var(--text-muted); font-size:0.7rem; padding-top:20px;">Henüz mesaj geçmişi yok. İlk mesajı siz yazın!</div>`;
  }

  return student.messages.map((msg, idx) => {
    const isCoach = msg.sender === 'coach';
    const bg = isCoach ? 'rgba(124, 58, 237, 0.2)' : 'rgba(255,255,255,0.05)';
    const align = isCoach ? 'flex-end' : 'flex-start';
    const border = isCoach ? 'border-right: 2px solid var(--text-accent)' : 'border-left: 2px solid #10b981';
    
    return `
      <div class="chat-message-bubble" style="align-self:${align}; max-width:85%; padding:6px 10px; background:${bg}; border-radius:var(--radius-sm); font-size:0.75rem; ${border}; word-break:break-word; display:flex; flex-direction:column; gap:2px; margin-bottom:4px; position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-weight:600; font-size:9px; color:${isCoach ? 'var(--text-accent)' : '#10b981'};">${isCoach ? 'Siz (Koç)' : 'Öğrenci'}</span>
          <button class="delete-msg-btn" onclick="deleteChatMessage('${student.id}', ${idx})" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:10px; padding:0 2px; line-height:1; display:none;">🗑️</button>
        </div>
        <span>${escapeHtml(msg.text)}</span>
        <span style="font-size:8px; color:var(--text-muted); text-align:right;">${formatMessageDate(msg.date)}</span>
      </div>
    `;
  }).join('');
}

function formatMessageDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return `${d.toLocaleDateString('tr-TR')} ${d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`;
}

window.sendCoachChatMessage = function(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  const input = document.getElementById(`coach-student-chat-input-${studentId}`);
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  if (!student.messages) student.messages = [];
  student.messages.push({
    sender: 'coach',
    text: text,
    date: new Date().toISOString()
  });

  saveState();
  input.value = '';

  const chatBox = document.getElementById(`coach-student-chat-history-${studentId}`);
  if (chatBox) {
    chatBox.innerHTML = renderCoachStudentChatHistory(student);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
  showToast('Mesaj öğrenciye iletildi.', 'success');
};

window.saveStudentPasswordFromDetails = function(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  const input = document.getElementById(`coach-student-password-input-${studentId}`);
  if (!input) return;

  const newPassword = input.value.trim();
  if (!newPassword) {
    showToast('Şifre alanı boş olamaz!', 'error');
    return;
  }

  student.password = newPassword;
  saveState();
  showToast('Öğrenci şifresi başarıyla güncellendi!', 'success');
};

window.renderStudentChat = function() {
  const studentId = state.activeStudentId;
  if (!studentId) return;

  const student = getStudent(studentId);
  if (!student) return;

  const container = document.getElementById('student-chat-messages');
  if (!container) return;

  if (!student.messages || student.messages.length === 0) {
    container.innerHTML = `<div style="text-align:center; color:var(--text-muted); font-size:var(--font-sm); padding-top:40px;">Koçunuzla henüz mesajlaşmanız bulunmuyor. İlk mesajı yazarak iletişime geçin!</div>`;
    return;
  }

  container.innerHTML = student.messages.map((msg, idx) => {
    const isStudent = msg.sender === 'student';
    const bg = isStudent ? 'rgba(16, 185, 129, 0.15)' : 'rgba(124, 58, 237, 0.15)';
    const align = isStudent ? 'flex-end' : 'flex-start';
    const border = isStudent ? 'border-right: 2px solid #10b981' : 'border-left: 2px solid var(--text-accent)';
    
    return `
      <div class="chat-message-bubble" style="align-self:${align}; max-width:80%; padding:8px 12px; background:${bg}; border-radius:var(--radius-sm); font-size:var(--font-sm); ${border}; word-break:break-word; display:flex; flex-direction:column; gap:4px; margin-bottom:4px; position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-weight:600; font-size:10px; color:${isStudent ? '#10b981' : 'var(--text-accent)'};">${isStudent ? 'Siz' : 'Koçunuz'}</span>
          <button class="delete-msg-btn" onclick="deleteChatMessage('${studentId}', ${idx})" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:10px; padding:0 2px; line-height:1; display:none;">🗑️</button>
        </div>
        <span>${escapeHtml(msg.text)}</span>
        <span style="font-size:9px; color:var(--text-muted); text-align:right;">${formatMessageDate(msg.date)}</span>
      </div>
    `;
  }).join('');
  
  container.scrollTop = container.scrollHeight;
};

window.sendStudentChatMessage = function() {
  const studentId = state.activeStudentId;
  if (!studentId) return;

  const student = getStudent(studentId);
  if (!student) return;

  const input = document.getElementById('student-chat-input');
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  if (!student.messages) student.messages = [];
  student.messages.push({
    sender: 'student',
    text: text,
    date: new Date().toISOString(),
    unread: true
  });

  saveState();
  input.value = '';

  window.renderStudentChat();
  showToast('Mesajınız koçunuza iletildi.', 'success');
};

window.switchStudentTab = function(sectionName) {
  document.querySelectorAll('.student-tabs-row .tab-btn').forEach(btn => {
    const btnTab = btn.getAttribute('data-tab');
    btn.classList.toggle('active', btnTab === sectionName);
  });
  
  switchSection(sectionName);
};

// ============================================
// APPEARANCE CUSTOMIZER & BRANCH PERFORMANCE HELPERS
// ============================================

window.toggleAppearancePopover = function(e) {
  e.stopPropagation();
  const popover = document.getElementById('appearance-popover');
  if (popover) {
    popover.classList.toggle('hidden');
  }
};

window.changeAppTheme = function(theme) {
  const root = document.documentElement;
  root.classList.remove('theme-natural', 'theme-blue', 'theme-dark', 'theme-purple', 'theme-yellow');
  root.classList.add(`theme-${theme}`);
  localStorage.setItem('kocluk_appearance_theme', theme);
  const select = document.getElementById('appearance-theme-select');
  if (select) select.value = theme;
};

window.changeAppDensity = function(density) {
  const root = document.documentElement;
  root.classList.remove('density-standard', 'density-compact', 'density-spacious');
  root.classList.add(`density-${density}`);
  localStorage.setItem('kocluk_appearance_density', density);
  const select = document.getElementById('appearance-density-select');
  if (select) select.value = density;
};

function applySavedAppearance() {
  const savedTheme = localStorage.getItem('kocluk_appearance_theme') || 'natural';
  const savedDensity = localStorage.getItem('kocluk_appearance_density') || 'standard';
  window.changeAppTheme(savedTheme);
  window.changeAppDensity(savedDensity);
}

function getKPSSBranchNets(exam) {
  const scores = exam.scores || {};
  if (exam.examType === 'AGS') {
    const sz = scores.sozel_yetenek ? (scores.sozel_yetenek.correct - (scores.sozel_yetenek.wrong || 0) * 0.25) : 0;
    const sy = scores.sayisal_yetenek ? (scores.sayisal_yetenek.correct - (scores.sayisal_yetenek.wrong || 0) * 0.25) : 0;
    const gy = sz + sy;

    const tar = scores.tarih ? (scores.tarih.correct - (scores.tarih.wrong || 0) * 0.25) : 0;
    const cog = scores.cografya ? (scores.cografya.correct - (scores.cografya.wrong || 0) * 0.25) : 0;
    const mev = scores.mevzuat ? (scores.mevzuat.correct - (scores.mevzuat.wrong || 0) * 0.25) : 0;
    const gk = tar + cog + mev;

    const eb = scores.egitim_bilimleri ? (scores.egitim_bilimleri.correct - (scores.egitim_bilimleri.wrong || 0) * 0.25) : 0;
    return { gy, gk, eb };
  } else {
    const t = scores.turkce ? (scores.turkce.correct - (scores.turkce.wrong || 0) * 0.25) : 0;
    const m = scores.matematik ? (scores.matematik.correct - (scores.matematik.wrong || 0) * 0.25) : 0;
    const gy = t + m;

    const tar = scores.tarih ? (scores.tarih.correct - (scores.tarih.wrong || 0) * 0.25) : 0;
    const cog = scores.cografya ? (scores.cografya.correct - (scores.cografya.wrong || 0) * 0.25) : 0;
    const vat = scores.vatandasilik ? (scores.vatandasilik.correct - (scores.vatandasilik.wrong || 0) * 0.25) : 0;
    const gun = scores.guncel ? (scores.guncel.correct - (scores.guncel.wrong || 0) * 0.25) : 0;
    const gk = tar + cog + vat + gun;

    const eb = scores.egitim_bilimleri ? (scores.egitim_bilimleri.correct - (scores.egitim_bilimleri.wrong || 0) * 0.25) : 0;

    return { gy, gk, eb };
  }
}

function renderKPSSBranchSVGChart(containerId, sortedExams) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  if (sortedExams.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted); font-size:var(--font-sm);">Branş analizi için yeterli veri yok.</p>`;
    return;
  }

  const width = container.clientWidth || 300;
  const height = 230;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const data = sortedExams.map(exam => {
    const nets = getKPSSBranchNets(exam);
    return {
      date: exam.date,
      title: exam.title,
      gy: nets.gy,
      gk: nets.gk,
      eb: nets.eb
    };
  });

  let allVals = [];
  data.forEach(d => {
    allVals.push(d.gy, d.gk, d.eb);
  });
  
  let maxValue = Math.max(...allVals, 10);
  let minValue = Math.min(...allVals, 0);

  maxValue = Math.ceil(maxValue / 5) * 5 + 5;
  minValue = Math.max(0, Math.floor(minValue / 5) * 5 - 5);

  if (maxValue === minValue) {
    maxValue += 5;
    minValue = Math.max(0, minValue - 5);
  }

  const valRange = maxValue - minValue;

  const getX = (idx) => {
    if (data.length === 1) return paddingLeft + chartWidth / 2;
    return paddingLeft + (idx / (data.length - 1)) * chartWidth;
  };

  const getY = (val) => {
    return height - paddingBottom - ((val - minValue) / valRange) * chartHeight;
  };

  let gridLinesHtml = '';
  for (let i = 0; i <= 4; i++) {
    const val = minValue + (i / 4) * valRange;
    const y = getY(val);
    gridLinesHtml += `
      <line class="chart-grid-line" x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" style="stroke:rgba(255,255,255,0.06); stroke-width:1;" />
      <text class="chart-text" x="${paddingLeft - 8}" y="${y + 3}" text-anchor="end" style="fill:var(--text-secondary); font-size:10px;">${val.toFixed(0)}</text>
    `;
  }

  let gyPathD = '';
  let gkPathD = '';
  let ebPathD = '';

  let pointsHtml = '';

  data.forEach((exam, idx) => {
    const x = getX(idx);
    
    const yGy = getY(exam.gy);
    const yGk = getY(exam.gk);
    const yEb = getY(exam.eb);

    if (idx === 0) {
      gyPathD = `M ${x} ${yGy}`;
      gkPathD = `M ${x} ${yGk}`;
      ebPathD = `M ${x} ${yEb}`;
    } else {
      gyPathD += ` L ${x} ${yGy}`;
      gkPathD += ` L ${x} ${yGk}`;
      ebPathD += ` L ${x} ${yEb}`;
    }

    pointsHtml += `
      <!-- GY Point -->
      <circle cx="${x}" cy="${yGy}" r="4" style="fill:#8b5cf6; stroke:#fff; stroke-width:1; cursor:pointer;"
              onmouseover="showChartTooltip(event, '${escapeHtml(exam.title)} (GY): ${exam.gy.toFixed(1)} Net')" onmouseout="hideChartTooltip()" />
      
      <!-- GK Point -->
      <circle cx="${x}" cy="${yGk}" r="4" style="fill:#3b82f6; stroke:#fff; stroke-width:1; cursor:pointer;"
              onmouseover="showChartTooltip(event, '${escapeHtml(exam.title)} (GK): ${exam.gk.toFixed(1)} Net')" onmouseout="hideChartTooltip()" />
      
      <!-- EB Point -->
      <circle cx="${x}" cy="${yEb}" r="4" style="fill:#10b981; stroke:#fff; stroke-width:1; cursor:pointer;"
              onmouseover="showChartTooltip(event, '${escapeHtml(exam.title)} (EB): ${exam.eb.toFixed(1)} Net')" onmouseout="hideChartTooltip()" />

      <!-- Date Label -->
      <text class="chart-text" x="${x}" y="${height - 10}" text-anchor="middle" style="fill:var(--text-secondary); font-size:9px;" transform="rotate(-15, ${x}, ${height - 10})">${formatDateShort(exam.date)}</text>
    `;
  });

  const gradGyId = 'grad-gy-' + containerId;
  const gradGkId = 'grad-gk-' + containerId;
  const gradEbId = 'grad-eb-' + containerId;

  container.innerHTML = `
    <svg width="${width}" height="${height}" style="overflow:visible;">
      <defs>
        <linearGradient id="${gradGyId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8b5cf6" />
          <stop offset="100%" stop-color="#a78bfa" />
        </linearGradient>
        <linearGradient id="${gradGkId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3b82f6" />
          <stop offset="100%" stop-color="#60a5fa" />
        </linearGradient>
        <linearGradient id="${gradEbId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#10b981" />
          <stop offset="100%" stop-color="#34d399" />
        </linearGradient>
      </defs>
      ${gridLinesHtml}
      ${data.length > 1 ? `
        <path class="chart-line" d="${gyPathD}" style="stroke:url(#${gradGyId}); fill:none; stroke-width:2; filter: drop-shadow(0px 2px 4px rgba(139, 92, 246, 0.15));" />
        <path class="chart-line" d="${gkPathD}" style="stroke:url(#${gradGkId}); fill:none; stroke-width:2; filter: drop-shadow(0px 2px 4px rgba(59, 130, 246, 0.15));" />
        <path class="chart-line" d="${ebPathD}" style="stroke:url(#${gradEbId}); fill:none; stroke-width:2; filter: drop-shadow(0px 2px 4px rgba(16, 185, 129, 0.15));" />
      ` : ''}
      ${pointsHtml}
    </svg>
    <div id="chart-tooltip" style="position:absolute; display:none; background:rgba(20,23,38,0.95); border:1px solid var(--border-color); color:#fff; padding:6px 12px; border-radius:4px; font-size:11px; pointer-events:none; z-index:10; font-family:sans-serif; box-shadow:var(--shadow-md);"></div>
  `;
}

// ============================================
// NOTIFICATIONS SYSTEM
// ============================================

window.updateCoachNotificationsBadge = function() {
  const badge = document.getElementById('coach-notification-badge');
  const trigger = document.querySelector('.notification-trigger-btn');
  const listContainer = document.getElementById('coach-notification-list');
  if (!badge) return;

  let totalUnread = 0;
  let unreadNotifications = [];

  state.students.forEach(student => {
    if (student.messages) {
      const studentUnreadMessages = student.messages.filter(msg => msg.sender === 'student' && msg.unread);
      if (studentUnreadMessages.length > 0) {
        totalUnread += studentUnreadMessages.length;
        const latestMsg = studentUnreadMessages[studentUnreadMessages.length - 1];
        unreadNotifications.push({
          studentId: student.id,
          studentName: `${student.name} ${student.surname}`,
          text: latestMsg.text,
          date: latestMsg.date,
          count: studentUnreadMessages.length
        });
      }
    }
  });

  unreadNotifications.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (totalUnread > 0) {
    badge.textContent = totalUnread;
    badge.style.display = 'flex';
    if (trigger) trigger.classList.add('glowing');
  } else {
    badge.style.display = 'none';
    if (trigger) trigger.classList.remove('glowing');
  }

  if (listContainer) {
    if (unreadNotifications.length === 0) {
      listContainer.innerHTML = `
        <div style="padding: 24px 16px; text-align: center; color: var(--text-muted); font-size: var(--font-sm);">
          📭 Yeni bildiriminiz bulunmuyor.
        </div>
      `;
    } else {
      listContainer.innerHTML = unreadNotifications.map(notif => `
        <div onclick="navigateToStudentChat('${notif.studentId}')" style="padding: 12px 16px; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: background 0.2s; display: flex; flex-direction: column; gap: 4px;" onmouseover="this.style.background='rgba(var(--accent-rgb), 0.05)'" onmouseout="this.style.background='none'">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size: var(--font-sm); color: var(--text-primary);">${escapeHtml(notif.studentName)}</strong>
            <span style="background: var(--accent-color); color: #fff; font-size: 9px; padding: 2px 6px; border-radius: 9999px; font-weight: 700;">${notif.count} yeni</span>
          </div>
          <span style="font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%;">${escapeHtml(notif.text)}</span>
          <span style="font-size: 9px; color: var(--text-muted); align-self: flex-end; margin-top: 2px;">${formatMessageDate(notif.date)}</span>
        </div>
      `).join('');
    }
  }
};

window.toggleCoachNotificationsDropdown = function() {
  const dropdown = document.getElementById('coach-notification-dropdown');
  if (dropdown) {
    dropdown.classList.toggle('hidden');
  }
};

window.navigateToStudentChat = function(studentId) {
  switchSection('students');
  state.selectedStudentId = studentId;
  selectStudentForDetail(studentId);
  
  const dropdown = document.getElementById('coach-notification-dropdown');
  if (dropdown) dropdown.classList.add('hidden');
  
  setTimeout(() => {
    const chatContainer = document.getElementById(`coach-student-chat-history-${studentId}`);
    if (chatContainer) {
      chatContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 150);
};

window.markAllNotificationsAsRead = function() {
  let changed = false;
  state.students.forEach(student => {
    if (student.messages) {
      student.messages.forEach(msg => {
        if (msg.sender === 'student' && msg.unread) {
          msg.unread = false;
          changed = true;
        }
      });
    }
  });
  if (changed) {
    saveState();
    updateCoachNotificationsBadge();
    if (state.selectedStudentId) {
      const chatBox = document.getElementById(`coach-student-chat-history-${state.selectedStudentId}`);
      const student = getStudent(state.selectedStudentId);
      if (chatBox && student) {
        chatBox.innerHTML = renderCoachStudentChatHistory(student);
      }
    }
  }
};

window.deleteChatMessage = function(studentId, index) {
  showConfirm('Bu mesajı silmek istediğinize emin misiniz?', () => {
    const student = getStudent(studentId);
    if (student && student.messages && student.messages[index]) {
      student.messages.splice(index, 1);
      saveState();
      
      // Refresh UI based on role
      if (state.currentRole === 'coach') {
        const chatBox = document.getElementById(`coach-student-chat-history-${studentId}`);
        if (chatBox) {
          chatBox.innerHTML = renderCoachStudentChatHistory(student);
        }
        updateCoachNotificationsBadge();
      } else {
        window.renderStudentChat();
      }
      showToast('Mesaj silindi.', 'success');
    }
  });
};

window.clearStudentChat = function(studentId) {
  const targetId = studentId === 'active' ? state.activeStudentId : studentId;
  if (!targetId) return;

  const student = getStudent(targetId);
  if (!student) return;

  showConfirm('Tüm sohbet geçmişini temizlemek istediğinize emin misiniz? Bu işlem geri alınamaz.', () => {
    student.messages = [];
    saveState();
    
    // Refresh UI based on role
    if (state.currentRole === 'coach') {
      const chatBox = document.getElementById(`coach-student-chat-history-${targetId}`);
      if (chatBox) {
        chatBox.innerHTML = renderCoachStudentChatHistory(student);
      }
      updateCoachNotificationsBadge();
    } else {
      window.renderStudentChat();
    }
    showToast('Sohbet geçmişi temizlendi.', 'success');
  });
};

// Real-time synchronization using storage event listener
window.addEventListener('storage', (e) => {
  if (e.key === 'kocluk_system_data') {
    loadState();
    if (state.currentRole === 'coach') {
      updateCoachNotificationsBadge();
      if (state.selectedStudentId) {
        const student = getStudent(state.selectedStudentId);
        const chatBox = document.getElementById(`coach-student-chat-history-${state.selectedStudentId}`);
        if (chatBox && student) {
          chatBox.innerHTML = renderCoachStudentChatHistory(student);
          chatBox.scrollTop = chatBox.scrollHeight;
        }
      }
    } else if (state.currentRole === 'student') {
      const activeSection = document.querySelector('.section.active');
      if (activeSection && activeSection.id === 'student-chat-section') {
        window.renderStudentChat();
      }
    }
  }
});

// Close notification dropdown when clicking outside
document.addEventListener('click', (e) => {
  const container = document.getElementById('coach-notifications-container');
  const dropdown = document.getElementById('coach-notification-dropdown');
  if (container && dropdown && !container.contains(e.target)) {
    dropdown.classList.add('hidden');
  }
});

// ============================================
// INITIALIZATION
// ============================================

function init() {
  loadState();
  applySavedAppearance();
  if (state.students.length === 0) {
    createMockStudentData();
  }
  
  setupEventListeners();
  if (typeof populateLoginStudentSelect === 'function') {
    populateLoginStudentSelect();
  }

  const sessionRole = localStorage.getItem('antigravity_session_role');
  const sessionStudentId = localStorage.getItem('antigravity_session_student_id');

  if (sessionRole) {
    state.currentRole = sessionRole;
    state.activeStudentId = sessionStudentId;
    if (sessionRole === 'student') {
      state.selectedStudentId = sessionStudentId;
    }
    enterPortal();
  } else {
    const loginPortal = document.getElementById('login-portal');
    const appContainer = document.querySelector('.app-container');
    if (loginPortal) loginPortal.classList.remove('hidden');
    if (appContainer) appContainer.classList.add('hidden');
  }
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// ============================================
// PROGRESS REPORT CARD GENERATION & EXPORT
// ============================================

function getReportCardSvgContent(student, progressPct, weeklyQuestions, target, lastNet, lastExamTitle, problemAccuracy, readingAccuracy, efficiency, efficiencyTier) {
  const name = escapeHtml(`${student.name} ${student.surname}`);
  const examType = escapeHtml(`${student.examType}${student.branch ? ' (' + student.branch + ')' : ''}`);
  const progressWidth = Math.round((progressPct / 100) * 205);
  const questionRatio = Math.min(1.0, target > 0 ? (weeklyQuestions / target) : 0.8);
  const questionWidth = Math.round(questionRatio * 205);
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" style="background:#0f172a; font-family:'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <defs>
      <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0b0f19" />
        <stop offset="50%" stop-color="#1e1b4b" />
        <stop offset="100%" stop-color="#2d0b3d" />
      </linearGradient>
      <linearGradient id="border-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8b5cf6" />
        <stop offset="50%" stop-color="#ec4899" />
        <stop offset="100%" stop-color="#10b981" />
      </linearGradient>
    </defs>

    <rect width="600" height="450" rx="16" fill="url(#bg-grad)" />
    <rect x="2" y="2" width="596" height="446" rx="14" fill="none" stroke="url(#border-grad)" stroke-width="2.5" opacity="0.85" />

    <!-- Title Header -->
    <rect x="25" y="25" width="550" height="42" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
    <text x="40" y="51" font-size="15" font-weight="bold" fill="#ffffff" letter-spacing="1">🎓 KPSS &amp; AGS GELİŞİM KARNESİ</text>
    <text x="560" y="51" font-size="10" font-weight="bold" fill="#10b981" text-anchor="end">KOZMİK GECE</text>

    <!-- Student Name -->
    <text x="35" y="105" font-size="24" font-weight="900" fill="#ffffff">${name}</text>
    <text x="35" y="125" font-size="12" font-weight="600" fill="#a78bfa" letter-spacing="0.5">${examType}</text>

    <!-- Row 1 Cards -->
    <!-- Box 1: Müfredat İlerleme -->
    <rect x="25" y="150" width="265" height="110" rx="12" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
    <text x="40" y="175" font-size="10" font-weight="800" fill="#94a3b8" letter-spacing="0.5">📚 MÜFREDAT TAMAMLAMA YÜZDESİ</text>
    <text x="40" y="210" font-size="26" font-weight="bold" fill="#ffffff">%${progressPct}</text>
    <rect x="40" y="225" width="235" height="8" rx="4" fill="rgba(255, 255, 255, 0.08)" />
    <rect x="40" y="225" width="${progressWidth * (235/205)}" height="8" rx="4" fill="#8b5cf6" />

    <!-- Box 2: Haftalık Soru Çözümü -->
    <rect x="310" y="150" width="265" height="110" rx="12" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
    <text x="325" y="175" font-size="10" font-weight="800" fill="#94a3b8" letter-spacing="0.5">✏️ HAFTALIK SORU HEDEFİ</text>
    <text x="325" y="210" font-size="24" font-weight="bold" fill="#ffffff">${weeklyQuestions} / ${target}</text>
    <rect x="325" y="225" width="235" height="8" rx="4" fill="rgba(255, 255, 255, 0.08)" />
    <rect x="325" y="225" width="${questionWidth * (235/205)}" height="8" rx="4" fill="#10b981" />

    <!-- Row 2 Cards -->
    <!-- Box 3: Son Deneme Neti -->
    <rect x="25" y="280" width="265" height="145" rx="12" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
    <text x="40" y="305" font-size="10" font-weight="800" fill="#94a3b8" letter-spacing="0.5">📊 SON DENEME NETİ &amp; ANALİZLERİ</text>
    <text x="40" y="340" font-size="28" font-weight="900" fill="#f43f5e">${lastNet} Net</text>
    <text x="40" y="360" font-size="11" font-weight="600" fill="#cbd5e1" opacity="0.8">${escapeHtml(lastExamTitle)}</text>
    <text x="40" y="385" font-size="10" font-weight="700" fill="#a78bfa">🧩 Problem Doğruluğu: <tspan fill="#ffffff">${problemAccuracy}</tspan></text>
    <text x="40" y="405" font-size="10" font-weight="700" fill="#38bdf8">📖 Okuma &amp; Paragraf: <tspan fill="#ffffff">${readingAccuracy}</tspan></text>

    <!-- Box 4: Hız & Verimlilik Endeksi -->
    <rect x="310" y="280" width="265" height="145" rx="12" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
    <text x="325" y="305" font-size="10" font-weight="800" fill="#94a3b8" letter-spacing="0.5">⚡ HIZ &amp; VERİMLİLİK ENDEKSİ</text>
    <text x="325" y="355" font-size="44" font-weight="900" fill="#fbbf24">%${efficiency}</text>
    <text x="325" y="385" font-size="13" font-weight="800" fill="#fbbf24" letter-spacing="0.5">DURUM: ${efficiencyTier}</text>
    <text x="325" y="405" font-size="9" fill="#94a3b8">Haftalık soru hedefine ve konu tamamlama hızına dayalıdır.</text>

  </svg>`;
}

window.downloadReportCardSvg = function() {
  const studentId = document.getElementById('progress-student-select').value;
  const student = getStudent(studentId);
  if (!student) return;

  const progress = calculateStudentProgress(student);
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);
  const weeklyQuestions = (student.studyLogs || [])
    .filter(log => new Date(log.date) >= oneWeekAgo)
    .reduce((sum, log) => sum + (parseInt(log.questionCount) || 0), 0);
  const target = parseInt(student.weeklyQuestionTarget) || 500;
  
  let lastNet = '0.00';
  let lastExamTitle = 'Henüz Deneme Yok';
  let problemAccuracy = 'N/A';
  let readingAccuracy = 'N/A';
  if (student.mockExams && student.mockExams.length > 0) {
    const lastExam = student.mockExams[0];
    lastNet = (lastExam.totalNet || 0).toFixed(2);
    lastExamTitle = lastExam.title || 'Deneme';
    if (lastExam.problemAccuracy !== undefined && lastExam.problemAccuracy !== '') {
      problemAccuracy = '%' + lastExam.problemAccuracy;
    }
    if (lastExam.readingAccuracy !== undefined && lastExam.readingAccuracy !== '') {
      readingAccuracy = '%' + lastExam.readingAccuracy;
    }
  }

  const targetRatio = target > 0 ? (weeklyQuestions / target) : 0.8;
  const progressRatio = progress.percentage / 100;
  let efficiency = Math.min(100, Math.round((targetRatio * 60) + (progressRatio * 30) + 10));
  if (efficiency < 30) efficiency = 30;
  let efficiencyTier = 'Geliştirilmeli';
  if (efficiency >= 85) efficiencyTier = 'Süper';
  else if (efficiency >= 70) efficiencyTier = 'Verimli';
  else if (efficiency >= 50) efficiencyTier = 'Dengeli';

  const svgString = getReportCardSvgContent(student, progress.percentage, weeklyQuestions, target, lastNet, lastExamTitle, problemAccuracy, readingAccuracy, efficiency, efficiencyTier);
  
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${student.name}_${student.surname}_gelisim_raporu.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

window.downloadReportCardPng = function() {
  const studentId = document.getElementById('progress-student-select').value;
  const student = getStudent(studentId);
  if (!student) return;

  const progress = calculateStudentProgress(student);
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);
  const weeklyQuestions = (student.studyLogs || [])
    .filter(log => new Date(log.date) >= oneWeekAgo)
    .reduce((sum, log) => sum + (parseInt(log.questionCount) || 0), 0);
  const target = parseInt(student.weeklyQuestionTarget) || 500;
  
  let lastNet = '0.00';
  let lastExamTitle = 'Henüz Deneme Yok';
  let problemAccuracy = 'N/A';
  let readingAccuracy = 'N/A';
  if (student.mockExams && student.mockExams.length > 0) {
    const lastExam = student.mockExams[0];
    lastNet = (lastExam.totalNet || 0).toFixed(2);
    lastExamTitle = lastExam.title || 'Deneme';
    if (lastExam.problemAccuracy !== undefined && lastExam.problemAccuracy !== '') {
      problemAccuracy = '%' + lastExam.problemAccuracy;
    }
    if (lastExam.readingAccuracy !== undefined && lastExam.readingAccuracy !== '') {
      readingAccuracy = '%' + lastExam.readingAccuracy;
    }
  }

  const targetRatio = target > 0 ? (weeklyQuestions / target) : 0.8;
  const progressRatio = progress.percentage / 100;
  let efficiency = Math.min(100, Math.round((targetRatio * 60) + (progressRatio * 30) + 10));
  if (efficiency < 30) efficiency = 30;
  let efficiencyTier = 'Geliştirilmeli';
  if (efficiency >= 85) efficiencyTier = 'Süper';
  else if (efficiency >= 70) efficiencyTier = 'Verimli';
  else if (efficiency >= 50) efficiencyTier = 'Dengeli';

  const svgString = getReportCardSvgContent(student, progress.percentage, weeklyQuestions, target, lastNet, lastExamTitle, problemAccuracy, readingAccuracy, efficiency, efficiencyTier);
  
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
  img.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `${student.name}_${student.surname}_gelisim_raporu.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
};

window.copyReportCardText = function() {
  const studentId = document.getElementById('progress-student-select').value;
  const student = getStudent(studentId);
  if (!student) return;

  const progress = calculateStudentProgress(student);
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  oneWeekAgo.setHours(0,0,0,0);
  const weeklyQuestions = (student.studyLogs || [])
    .filter(log => new Date(log.date) >= oneWeekAgo)
    .reduce((sum, log) => sum + (parseInt(log.questionCount) || 0), 0);
  const target = parseInt(student.weeklyQuestionTarget) || 500;
  
  let lastNet = '0.00';
  let lastExamTitle = 'Henüz Deneme Yok';
  let problemAccuracy = 'N/A';
  let readingAccuracy = 'N/A';
  if (student.mockExams && student.mockExams.length > 0) {
    const lastExam = student.mockExams[0];
    lastNet = (lastExam.totalNet || 0).toFixed(2);
    lastExamTitle = lastExam.title || 'Deneme';
    if (lastExam.problemAccuracy !== undefined && lastExam.problemAccuracy !== '') {
      problemAccuracy = '%' + lastExam.problemAccuracy;
    }
    if (lastExam.readingAccuracy !== undefined && lastExam.readingAccuracy !== '') {
      readingAccuracy = '%' + lastExam.readingAccuracy;
    }
  }

  const targetRatio = target > 0 ? (weeklyQuestions / target) : 0.8;
  const progressRatio = progress.percentage / 100;
  let efficiency = Math.min(100, Math.round((targetRatio * 60) + (progressRatio * 30) + 10));
  if (efficiency < 30) efficiency = 30;
  let efficiencyTier = 'Geliştirilmeli';
  if (efficiency >= 85) efficiencyTier = '🚀 Süper';
  else if (efficiency >= 70) efficiencyTier = '⚡ Verimli';
  else if (efficiency >= 50) efficiencyTier = '⚖️ Dengeli';

  const totalBars = 10;
  const filledBars = Math.round(progress.percentage / 10);
  const emptyBars = totalBars - filledBars;
  const barText = '🟩'.repeat(filledBars) + '⬜'.repeat(emptyBars);

  const text = `🎓 *KPSS & AGS GELİŞİM RAPORU* 🎓
  
👤 *Öğrenci:* ${student.name} ${student.surname}
🎯 *Sınav:* ${student.examType}${student.branch ? ` (${student.branch})` : ''}
📚 *Müfredat İlerleme:* %${progress.percentage}
${barText}

✏️ *Haftalık Çözülen Soru:* ${weeklyQuestions} / ${target}
📊 *Son Deneme Neti:* ${lastNet} Net (${lastExamTitle})
🧩 *Problem Çözme Doğruluğu:* ${problemAccuracy}
📖 *Okuma & Paragraf Doğruluğu:* ${readingAccuracy}
⚡ *Hız & Verimlilik Endeksi:* %${efficiency} (${efficiencyTier})

📝 *Koç Notu:* ${student.notes || 'Düzenli çalışmaya devam!'}

_Sistem üzerinden otomatik üretilmiştir._ 🚀`;

  navigator.clipboard.writeText(text).then(() => {
    showToast('Rapor özeti panoya kopyalandı!', 'success');
  }).catch(() => {
    showToast('Kopyalama başarısız oldu.', 'error');
  });
};

// ============================================
// SESSION PLANNER MODULE (SEANSLAR)
// ============================================

function renderCoachSessionsSection() {
  populateStudentSelectors();
  renderCoachSessions();
}

function renderCoachSessions() {
  const studentId = document.getElementById('coach-sessions-student-select').value;
  const panel = document.getElementById('coach-sessions-panel');
  if (!studentId) {
    if (panel) {
      panel.style.display = 'none';
      panel.classList.add('hidden');
    }
    return;
  }

  const student = getStudent(studentId);
  if (!student) return;

  if (panel) {
    panel.style.display = 'flex';
    panel.classList.remove('hidden');
  }

  // Pre-fill default date & time
  document.getElementById('coach-session-date').value = new Date().toISOString().split('T')[0];
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('coach-session-time').value = `${hours}:${minutes}`;
  document.getElementById('coach-session-notes').value = '';
  document.getElementById('coach-session-status').value = 'Planlandı';

  const tbody = document.getElementById('coach-sessions-tbody');
  if (!tbody) return;

  if (!student.sessions) student.sessions = [];

  if (student.sessions.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; color:var(--text-muted); padding:var(--space-md); font-size:var(--font-xs);">Planlanmış seans kaydı bulunmuyor.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = student.sessions.map(session => {
    let statusBadgeColor = '#8b5cf6';
    if (session.status === 'Gerçekleşti') statusBadgeColor = '#10b981';
    if (session.status === 'İptal') statusBadgeColor = '#ef4444';

    return `
      <tr>
        <td><strong>${formatDateShort(session.date)}</strong> <span style="color:var(--text-muted); font-size:var(--font-xs);">${session.time}</span></td>
        <td><span style="background:rgba(255,255,255,0.03); border:1px solid ${statusBadgeColor}; color:${statusBadgeColor}; padding:2px 8px; border-radius:12px; font-size:11px; font-weight:600;">${session.status}</span></td>
        <td style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:normal; font-size:var(--font-xs);" title="${escapeHtml(session.notes || '')}">${escapeHtml(session.notes) || '—'}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteCoachSession('${student.id}', '${session.id}')" style="padding: 2px 6px;">🗑️</button>
        </td>
      </tr>
    `;
  }).join('');
}

window.saveCoachSession = function() {
  const studentId = document.getElementById('coach-sessions-student-select').value;
  const student = getStudent(studentId);
  if (!student) return;

  const date = document.getElementById('coach-session-date').value;
  const time = document.getElementById('coach-session-time').value;
  const status = document.getElementById('coach-session-status').value;
  const notes = document.getElementById('coach-session-notes').value.trim();

  if (!date || !time) {
    showToast('Lütfen seans tarihi ve saatini girin!', 'error');
    return;
  }

  const session = {
    id: generateId(),
    date,
    time,
    status,
    notes
  };

  if (!student.sessions) student.sessions = [];
  student.sessions.unshift(session);

  addActivity(`Koç: ${student.name} için görüşme planladı (${session.date} - ${session.time})`);
  saveState();
  showToast('Görüşme seansı başarıyla kaydedildi!', 'success');
  renderCoachSessions();
};

window.deleteCoachSession = function(studentId, sessionId) {
  showConfirm('Bu seans kaydını silmek istediğinizden emin misiniz?', () => {
    const student = getStudent(studentId);
    if (student) {
      student.sessions = (student.sessions || []).filter(s => s.id !== sessionId);
      saveState();
      showToast('Seans kaydı silindi.', 'info');
      renderCoachSessions();
    }
  });
};

function renderStudentSessionsSection() {
  const studentId = state.activeStudentId;
  if (!studentId) return;

  const student = getStudent(studentId);
  if (!student) return;

  const tbody = document.getElementById('student-sessions-tbody');
  if (!tbody) return;

  if (!student.sessions) student.sessions = [];

  if (student.sessions.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="3" style="text-align:center; color:var(--text-muted); padding:var(--space-md); font-size:var(--font-xs);">Planlanmış seans kaydınız bulunmuyor.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = student.sessions.map(session => {
    let statusBadgeColor = '#8b5cf6';
    if (session.status === 'Gerçekleşti') statusBadgeColor = '#10b981';
    if (session.status === 'İptal') statusBadgeColor = '#ef4444';

    return `
      <tr>
        <td><strong>${formatDateShort(session.date)}</strong> <span style="color:var(--text-muted); font-size:var(--font-xs);">${session.time}</span></td>
        <td><span style="background:rgba(255,255,255,0.03); border:1px solid ${statusBadgeColor}; color:${statusBadgeColor}; padding:2px 8px; border-radius:12px; font-size:11px; font-weight:600;">${session.status}</span></td>
        <td style="max-width:350px; overflow:hidden; text-overflow:ellipsis; white-space:normal; font-size:var(--font-xs);" title="${escapeHtml(session.notes || '')}">${escapeHtml(session.notes) || '—'}</td>
      </tr>
    `;
  }).join('');
}

