/* ==========================================================================
   Kopi Desa — Manajemen Menu (Owner 01)
   Interactive Frontend Prototype (iPad Gen 11 Portrait 820 x 1180)
   Data persisted in localStorage with one key per entity.
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. STORAGE KEYS & SEED DATA
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    menu: 'kd_menu',
    kategori: 'kd_kategori',
    subkategori: 'kd_subkategori',
    predikat: 'kd_predikat',
    pajak: 'kd_pajak',
    transaksi: 'kd_transaksi',
  };

  const SEED_VERSION_KEY = 'kd_seed_version';
  const SEED_VERSION = 'taxonomy-v2';

  const SEED_KATEGORI = [
    { id: 'kat-lauk', nama: 'Lauk', jenis: 'Prasmanan' },
    { id: 'kat-sayur', nama: 'Sayur dan Pelengkap', jenis: 'Prasmanan' },
    { id: 'kat-makanan-utama', nama: 'Makanan Utama', jenis: 'Non Prasmanan' },
    { id: 'kat-makanan-ringan', nama: 'Makanan Ringan', jenis: 'Non Prasmanan' },
    { id: 'kat-minuman', nama: 'Minuman', jenis: 'Non Prasmanan' },
  ];

  const SEED_SUBKATEGORI = [
    { id: 'sub-indo', nama: 'Makanan Indonesia', kategoriId: 'kat-makanan-utama' },
    { id: 'sub-barat', nama: 'Makanan Barat', kategoriId: 'kat-makanan-utama' },
    { id: 'sub-jepang', nama: 'Makanan Jepang', kategoriId: 'kat-makanan-utama' },
    { id: 'sub-cemilan', nama: 'Cemilan', kategoriId: 'kat-makanan-ringan' },
    { id: 'sub-pembuka', nama: 'Makanan Pembuka', kategoriId: 'kat-makanan-ringan' },
    { id: 'sub-espresso', nama: 'Espresso Based', kategoriId: 'kat-minuman' },
    { id: 'sub-milk', nama: 'Milk Based', kategoriId: 'kat-minuman' },
    { id: 'sub-manual', nama: 'Manual Brew', kategoriId: 'kat-minuman' },
  ];

  const SEED_PREDIKAT = [
    { id: 'pred-signature', nama: 'Signature' },
    { id: 'pred-bestseller', nama: 'Best Seller' },
  ];

  const SEED_MENU = [
    // Prasmanan — Lauk
    {
      id: 'menu-2',
      nama: 'Opor Ayam',
      jenis: 'Prasmanan',
      kategoriId: 'kat-lauk',
      subKategoriId: null,
      harga: 18000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-3',
      nama: 'Ayam Goreng Kalasan',
      jenis: 'Prasmanan',
      kategoriId: 'kat-lauk',
      subKategoriId: null,
      harga: 18000,
      deskripsi: 'Ayam goreng khas Kalasan dengan bumbu gurih meresap dan kremesan renyah.',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-4',
      nama: 'Ikan Nila Goreng / Bakar',
      jenis: 'Prasmanan',
      kategoriId: 'kat-lauk',
      subKategoriId: null,
      harga: 22000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-1',
      nama: 'Gudeg Jogja',
      jenis: 'Prasmanan',
      kategoriId: 'kat-lauk',
      subKategoriId: null,
      harga: 18000,
      deskripsi: '',
      predikatId: null,
    },

    // Prasmanan — Sayur dan Pelengkap
    {
      id: 'menu-7',
      nama: 'Sambel Krecek',
      jenis: 'Prasmanan',
      kategoriId: 'kat-sayur',
      subKategoriId: null,
      harga: 15000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-8',
      nama: 'Oseng Tempe Cabe Hijau',
      jenis: 'Prasmanan',
      kategoriId: 'kat-sayur',
      subKategoriId: null,
      harga: 12000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-9',
      nama: 'Sayur Asem',
      jenis: 'Prasmanan',
      kategoriId: 'kat-sayur',
      subKategoriId: null,
      harga: 12000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-10',
      nama: 'Aneka Lalapan dan Sambal',
      jenis: 'Prasmanan',
      kategoriId: 'kat-sayur',
      subKategoriId: null,
      harga: 10000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Makanan Utama — Makanan Indonesia
    {
      id: 'menu-11',
      nama: 'Nasi Goreng Jawa',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 25000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-12',
      nama: 'Soto Ayam Kampung',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 22000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-13',
      nama: 'Gudeg Jogja Komplit',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 28000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-14',
      nama: 'Ayam Penyet Sambal Ijo',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 24000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-15',
      nama: 'Ikan Bakar Jimbaran',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 35000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-16',
      nama: 'Sate Ayam / Sate Sapi',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 30000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-17',
      nama: 'Rawon Daging',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 32000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-18',
      nama: 'Tongseng Kambing',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-indo',
      harga: 38000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Makanan Utama — Makanan Barat
    {
      id: 'menu-19',
      nama: 'Spaghetti Aglio Olio',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 28000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-20',
      nama: 'Spaghetti Carbonara',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 32000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-21',
      nama: 'Chicken Steak with Mushroom Sauce',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 36000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-22',
      nama: 'Beef Steak Blackpepper',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 48000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-23',
      nama: 'Fish & Chips',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 34000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-24',
      nama: 'Classic Beef Burger',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 32000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-25',
      nama: 'Chicken Sandwich with Fries',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-barat',
      harga: 28000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Makanan Utama — Makanan Jepang
    {
      id: 'menu-26',
      nama: 'Chicken Katsu with Rice',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-jepang',
      harga: 28000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-27',
      nama: 'Beef Teriyaki Donburi',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-jepang',
      harga: 34000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-28',
      nama: 'Salmon Teriyaki',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-jepang',
      harga: 42000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-29',
      nama: 'Ramen Ayam Pedas',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-jepang',
      harga: 30000,
      deskripsi: '',
      predikatId: 'pred-bestseller',
    },
    {
      id: 'menu-30',
      nama: 'Sushi Roll (Tuna / Salmon / Veggie)',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-utama',
      subKategoriId: 'sub-jepang',
      harga: 28000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Makanan Ringan — Cemilan
    {
      id: 'menu-31',
      nama: 'Cireng',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 14000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-32',
      nama: 'Risol Ayam',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 15000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-33',
      nama: 'Kentang Goreng',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 16000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-34',
      nama: 'Bola Ubi',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 15000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-35',
      nama: 'Mendoan',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 14000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-36',
      nama: 'Takoyaki',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 20000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-37',
      nama: 'Tempura Udang',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-cemilan',
      harga: 24000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Makanan Ringan — Makanan Pembuka
    {
      id: 'menu-38',
      nama: 'Caesar Salad',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-pembuka',
      harga: 24000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-39',
      nama: 'Miso Soup',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-makanan-ringan',
      subKategoriId: 'sub-pembuka',
      harga: 16000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Minuman — Espresso Based
    {
      id: 'menu-40',
      nama: 'Espresso Single / Double',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-espresso',
      harga: 14000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-41',
      nama: 'Cappuccino',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-espresso',
      harga: 20000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-42',
      nama: 'Caffe Latte',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-espresso',
      harga: 20000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-43',
      nama: 'Americano',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-espresso',
      harga: 16000,
      deskripsi: '',
      predikatId: null,
    },

    // Non Prasmanan — Minuman — Milk Based
    {
      id: 'menu-5',
      nama: 'Es Kopi Desa',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-milk',
      harga: 15000,
      deskripsi: 'Perpaduan kopi, susu creamy, dan gula aren yang manis dan menyegarkan.',
      predikatId: 'pred-signature',
    },
    {
      id: 'menu-6',
      nama: 'Kopi Susu Gula Aren',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-milk',
      harga: 17000,
      deskripsi: 'Kopi susu klasik dengan gula aren organik pilihan.',
      predikatId: 'pred-bestseller',
    },

    // Non Prasmanan — Minuman — Manual Brew
    {
      id: 'menu-44',
      nama: 'Kopi Tubruk Jawa',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-manual',
      harga: 14000,
      deskripsi: '',
      predikatId: null,
    },
    {
      id: 'menu-45',
      nama: 'Kopi Vietnam Drip',
      jenis: 'Non Prasmanan',
      kategoriId: 'kat-minuman',
      subKategoriId: 'sub-manual',
      harga: 18000,
      deskripsi: '',
      predikatId: null,
    },
  ];

  const MENU_PHOTOS = {
    "menu-1": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Nasi_Gudeg.jpg/500px-Nasi_Gudeg.jpg",
    "menu-2": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Opor_Ayam_Telur_Pindang.JPG/500px-Opor_Ayam_Telur_Pindang.JPG",
    "menu-3": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Ayam_goreng_in_Jakarta.JPG/500px-Ayam_goreng_in_Jakarta.JPG",
    "menu-4": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Gurame_Goreng_Kipas_2.JPG/500px-Gurame_Goreng_Kipas_2.JPG",
    "menu-5": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Cafe-frape-glas-holztisch-unscharf.jpg/500px-Cafe-frape-glas-holztisch-unscharf.jpg",
    "menu-6": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Segelas_kopi_susu_di_Pangkalpinang_Oktober_2022.jpg/500px-Segelas_kopi_susu_di_Pangkalpinang_Oktober_2022.jpg",
    "menu-7": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Krecek_Yogyakarta.jpg/500px-Krecek_Yogyakarta.jpg",
    "menu-8": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Tempe_Orek.jpg/500px-Tempe_Orek.jpg",
    "menu-9": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Sayur_asem_vegetable_soup.jpg/500px-Sayur_asem_vegetable_soup.jpg",
    "menu-10": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Lalab_platter_and_Sambal.jpg/500px-Lalab_platter_and_Sambal.jpg",
    "menu-11": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Nasi_Goreng_Kampung_%2811967588375%29.jpg/500px-Nasi_Goreng_Kampung_%2811967588375%29.jpg",
    "menu-12": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Soto_ayam.JPG/500px-Soto_ayam.JPG",
    "menu-13": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Nasi_Gudeg.jpg/500px-Nasi_Gudeg.jpg",
    "menu-14": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Ayam_penyet.JPG/500px-Ayam_penyet.JPG",
    "menu-15": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Gurame_bakar_kecap_2.JPG/500px-Gurame_bakar_kecap_2.JPG",
    "menu-16": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Sate_ayam-1.JPG/500px-Sate_ayam-1.JPG",
    "menu-17": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Rawon_Setan_II.jpg/500px-Rawon_Setan_II.jpg",
    "menu-18": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Tongseng_Dish.jpg/500px-Tongseng_Dish.jpg",
    "menu-19": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Aglio_e_olio.jpg/500px-Aglio_e_olio.jpg",
    "menu-20": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Espaguetis_carbonara.jpg/500px-Espaguetis_carbonara.jpg",
    "menu-21": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Salisbury_steak_with_brown_sauce.jpg/500px-Salisbury_steak_with_brown_sauce.jpg",
    "menu-22": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Steak_with_shitaki_mushrooms.jpg/500px-Steak_with_shitaki_mushrooms.jpg",
    "menu-23": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Fish_and_chips_blackpool.jpg/500px-Fish_and_chips_blackpool.jpg",
    "menu-24": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/500px-RedDot_Burger.jpg",
    "menu-25": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Club_sandwich_at_Caf%C3%A9_Picnic.jpg/500px-Club_sandwich_at_Caf%C3%A9_Picnic.jpg",
    "menu-26": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Katsudon_001.jpg/500px-Katsudon_001.jpg",
    "menu-27": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Gyuu-don_001.jpg/500px-Gyuu-don_001.jpg",
    "menu-28": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Salmon_Teriyaki.jpg/500px-Salmon_Teriyaki.jpg",
    "menu-29": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg/500px-Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg",
    "menu-30": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Sushi_platter.jpg/500px-Sushi_platter.jpg",
    "menu-31": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Cireng_di_kafe.jpg/500px-Cireng_di_kafe.jpg",
    "menu-32": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Risole1.JPG/500px-Risole1.JPG",
    "menu-33": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/French_Fries.JPG/500px-French_Fries.JPG",
    "menu-34": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Gulab-jamun-wallpaper-1.jpg/500px-Gulab-jamun-wallpaper-1.jpg",
    "menu-35": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Mendoan.jpg/500px-Mendoan.jpg",
    "menu-36": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/%E3%82%BD%E3%83%BC%E3%82%B9%E3%81%A8%E3%83%9D%E3%83%B3%E9%85%A2%E3%81%AE%E3%81%9F%E3%81%93%E7%84%BC%E3%81%8D.jpg/500px-%E3%82%BD%E3%83%BC%E3%82%B9%E3%81%A8%E3%83%9D%E3%83%B3%E9%85%A2%E3%81%AE%E3%81%9F%E3%81%93%E7%84%BC%E3%81%8D.jpg",
    "menu-37": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Tempura_01.jpg/500px-Tempura_01.jpg",
    "menu-38": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Caesar_salad_%282%29.jpg/500px-Caesar_salad_%282%29.jpg",
    "menu-39": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Miso_Soup_001.jpg/500px-Miso_Soup_001.jpg",
    "menu-40": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg/500px-Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg",
    "menu-41": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Cappuccino_in_original.jpg/500px-Cappuccino_in_original.jpg",
    "menu-42": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Caffe_Latte_at_Pulse_Cafe.jpg/500px-Caffe_Latte_at_Pulse_Cafe.jpg",
    "menu-43": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Espresso_Americano.jpeg/500px-Espresso_Americano.jpeg",
    "menu-44": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Javanese_Kopi_Tubruk.jpg/500px-Javanese_Kopi_Tubruk.jpg",
    "menu-45": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Viet-coffee.jpg/500px-Viet-coffee.jpg",
  };
  SEED_MENU.forEach((m) => {
    if (!m.foto && MENU_PHOTOS[m.id]) m.foto = MENU_PHOTOS[m.id];
  });

  const SEED_PAJAK = 10;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      const parsed = JSON.parse(raw);
      return parsed;
    } catch {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function loadPajak() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.pajak);
      if (raw === null) {
        localStorage.setItem(STORAGE_KEYS.pajak, JSON.stringify(SEED_PAJAK));
        return SEED_PAJAK;
      }
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'number' && Number.isFinite(parsed)) {
        return parsed;
      }
      if (parsed && typeof parsed.persentase === 'number' && Number.isFinite(parsed.persentase)) {
        return parsed.persentase;
      }
      localStorage.setItem(STORAGE_KEYS.pajak, JSON.stringify(SEED_PAJAK));
      return SEED_PAJAK;
    } catch {
      localStorage.setItem(STORAGE_KEYS.pajak, JSON.stringify(SEED_PAJAK));
      return SEED_PAJAK;
    }
  }

  function saveKey(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToastError('Penyimpanan penuh. Coba gunakan ukuran foto yang lebih kecil.');
      return false;
    }
  }

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE & TAXONOMY SEED SYNC
  // --------------------------------------------------------------------------
  function normalizeMenuNameKey(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function mergeSeedByIdOrName(existingList, seedList) {
    const result = Array.isArray(existingList) ? existingList.slice() : [];
    const ids = new Set(result.map((x) => x && x.id).filter(Boolean));
    const names = new Set(result.map((x) => normalizeMenuNameKey(x && x.nama)));
    let changed = false;

    seedList.forEach((item) => {
      const nKey = normalizeMenuNameKey(item.nama);
      if (!ids.has(item.id) && !names.has(nKey)) {
        result.push(JSON.parse(JSON.stringify(item)));
        ids.add(item.id);
        names.add(nKey);
        changed = true;
      }
    });
    return { result, changed };
  }

  const db = {
    kategori: loadJson(STORAGE_KEYS.kategori, SEED_KATEGORI),
    subkategori: loadJson(STORAGE_KEYS.subkategori, SEED_SUBKATEGORI),
    predikat: loadJson(STORAGE_KEYS.predikat, SEED_PREDIKAT),
    menu: loadJson(STORAGE_KEYS.menu, SEED_MENU),
    pajak: loadPajak(),
  };

  let didUpgradeSeed = false;
  try {
    if (localStorage.getItem(SEED_VERSION_KEY) !== SEED_VERSION) {
      const mk = mergeSeedByIdOrName(db.kategori, SEED_KATEGORI);
      const ms = mergeSeedByIdOrName(db.subkategori, SEED_SUBKATEGORI);
      const mp = mergeSeedByIdOrName(db.predikat, SEED_PREDIKAT);
      const mm = mergeSeedByIdOrName(db.menu, SEED_MENU);

      db.kategori = mk.result;
      db.subkategori = ms.result;
      db.predikat = mp.result;
      db.menu = mm.result;

      // Backfill matching photos for seeded menus that don't have a photo yet
      let fotoChanged = false;
      const photoByName = new Map(
        SEED_MENU.filter((m) => m.foto).map((m) => [normalizeMenuNameKey(m.nama), m.foto])
      );
      db.menu.forEach((item) => {
        if (!item.foto) {
          const fallbackUrl =
            MENU_PHOTOS[item.id] || photoByName.get(normalizeMenuNameKey(item.nama)) || '';
          if (fallbackUrl) {
            item.foto = fallbackUrl;
            fotoChanged = true;
          }
        }
      });

      if (mk.changed) saveKey(STORAGE_KEYS.kategori, db.kategori);
      if (ms.changed) saveKey(STORAGE_KEYS.subkategori, db.subkategori);
      if (mp.changed) saveKey(STORAGE_KEYS.predikat, db.predikat);
      if (mm.changed || fotoChanged) saveKey(STORAGE_KEYS.menu, db.menu);

      didUpgradeSeed = mm.changed;
      localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
    }
  } catch {
    // Ignore storage access errors
  }

  const state = {
    // Top-level module navigation: 'menu' (OW01) | 'laporan' (OW02 & OW03)
    mainTab: 'menu',
    reportSubtab: 'keuntungan', // 'keuntungan' (OW02) | 'tren' (OW03)

    subtab: 'menu', // 'menu' | 'kategori' | 'pajak'
    // Active full-page view inside subtab:
    // 'list' | 'menu-form' | 'kategori-form' | 'subkategori-form' | 'predikat-form'
    view: 'list',
    editId: null, // id of item currently being edited, null for create

    // Daftar Menu filters
    menuJenis: 'Prasmanan', // 'Prasmanan' | 'Non Prasmanan'
    menuKategoriId: 'semua',
    menuSubKategoriId: 'semua',
    menuSearch: '',

    // Kategori & Predikat tab
    kpTab: 'kategori', // 'kategori' | 'subkategori' | 'predikat'

    // Menu form transient draft (for smooth Jenis/Kategori switching)
    menuForm: null,
    // Tax edit state
    taxEditing: false,
    taxInput: '',
    taxError: '',

    // Active single modal (never stacked)
    // { type: 'delete', entity: 'menu'|'kategori'|'subkategori'|'predikat', id }
    // { type: 'detail', entity: 'kategori'|'subkategori'|'predikat', id }
    modal: null,

    // Active single anchored popover (period picker)
    popover: null,

    // OW02: Laporan Keuntungan & Perbandingan Periode
    ow02: {
      view: 'main', // 'main' | 'compare-result'
      timeline: '', // '' | 'mingguan' | 'bulanan' | 'tahunan' | 'kustom'
      period: null, // populated ONLY after user selects date/month/year
      draftMonth: '',
      draftYear: '',
      compareP1: null,
      compareP2: null,
      compareDraft: null, // modal draft while BANDINGKAN 2 PERIODE is open
    },

    // OW03: Laporan Tren Menu & Perbandingan 2 Menu
    ow03: {
      view: 'main', // 'main' | 'compare-result'
      timeline: '', // '' | 'mingguan' | 'bulanan' | 'tahunan' | 'kustom'
      period: null, // populated ONLY after user selects date/month/year
      draftMonth: '',
      draftYear: '',
      selectedMenuId: '',
      compareMenu1: '',
      compareMenu2: '',
      compareP1: null,
      compareP2: null,
      compareDraft: null, // modal draft while BANDINGKAN 2 MENU is open
    },
  };

  let toastTimer = null;

  // DOM References
  const mainEl = document.getElementById('main-content');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');
  const headerEl = document.getElementById('app-header');
  const maintabButtons = document.querySelectorAll('.maintab-btn');
  const subtabNavEl = document.getElementById('subtab-nav');

  // --------------------------------------------------------------------------
  // 3. HELPERS
  // --------------------------------------------------------------------------
  function genId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(amount) {
    const num = Math.round(Number(amount) || 0);
    return 'Rp' + num.toLocaleString('id-ID');
  }

  function formatPercentDisplay(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return '0';
    return Number.isInteger(num) ? String(num) : String(num).replace('.', ',');
  }

  function parseNumericInput(raw) {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return { empty: true, valid: false, value: NaN };
    // Strip thousand-separator dots if formatted like "18.000", support comma decimal for tax
    if (!/^-?\d+([.,]\d+)?$/.test(trimmed.replace(/\s+/g, ''))) {
      return { empty: false, valid: false, value: NaN };
    }
    const normalized = trimmed.replace(/\s+/g, '').replace(',', '.');
    const num = Number(normalized);
    if (!Number.isFinite(num)) return { empty: false, valid: false, value: NaN };
    return { empty: false, valid: true, value: num };
  }

  function parsePriceInput(raw) {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return { empty: true, valid: false, value: NaN };
    // Accept plain digits or dot-grouped rupiah format like 18.000 or 1.250.000
    const noSpaces = trimmed.replace(/\s+/g, '');
    if (/^\d{1,3}(\.\d{3})+$/.test(noSpaces)) {
      return { empty: false, valid: true, value: Number(noSpaces.replace(/\./g, '')) };
    }
    if (/^-?\d+$/.test(noSpaces)) {
      return { empty: false, valid: true, value: Number(noSpaces) };
    }
    return { empty: false, valid: false, value: NaN };
  }

  function getKategoriById(id) {
    return db.kategori.find((k) => k.id === id) || null;
  }

  function getSubKategoriById(id) {
    return db.subkategori.find((s) => s.id === id) || null;
  }

  function getPredikatById(id) {
    return db.predikat.find((p) => p.id === id) || null;
  }

  function getSubKategorisByKategori(kategoriId) {
    return db.subkategori.filter((s) => s.kategoriId === kategoriId);
  }

  function getMenusByKategori(kategoriId) {
    return db.menu.filter((m) => m.kategoriId === kategoriId);
  }

  function getMenusBySubKategori(subKategoriId) {
    return db.menu.filter((m) => m.subKategoriId === subKategoriId);
  }

  function getMenusByPredikat(predikatId) {
    return db.menu.filter((m) => m.predikatId === predikatId);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderPredikatBadge(predikatId) {
    if (!predikatId) {
      return '<span class="text-[13px] text-ink-muted">—</span>';
    }
    const pred = getPredikatById(predikatId);
    if (!pred) {
      return '<span class="text-[13px] text-ink-muted">—</span>';
    }
    const lower = pred.nama.trim().toLowerCase();
    let styleClasses = 'bg-info-bg text-info';
    if (lower === 'signature') {
      styleClasses = 'bg-accent text-white';
    } else if (lower === 'best seller') {
      styleClasses = 'bg-warning-bg text-warning';
    }
    return `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold leading-none whitespace-nowrap ${styleClasses}">${escapeHtml(pred.nama)}</span>`;
  }

  function showToast(message) {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toastRoot.innerHTML = `
      <div
        role="status"
        aria-live="polite"
        class="toast-enter pointer-events-auto flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-[12px] bg-success-bg border border-success text-success shadow-lg text-[14px] font-semibold whitespace-nowrap"
      >
        <i data-lucide="check-circle-2" class="w-5 h-5 shrink-0" stroke-width="1.5"></i>
        <span>${escapeHtml(message)}</span>
      </div>
    `;
    toastRoot.classList.remove('hidden');
    refreshIcons();

    toastTimer = setTimeout(() => {
      toastRoot.classList.add('hidden');
      toastRoot.innerHTML = '';
      toastTimer = null;
    }, 3000);
  }

  function showToastError(message) {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toastRoot.innerHTML = `
      <div
        role="alert"
        aria-live="assertive"
        class="toast-enter pointer-events-auto flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-[12px] bg-danger-bg border border-danger text-danger shadow-lg text-[14px] font-semibold whitespace-nowrap"
      >
        <i data-lucide="alert-circle" class="w-5 h-5 shrink-0" stroke-width="1.5"></i>
        <span>${escapeHtml(message)}</span>
      </div>
    `;
    toastRoot.classList.remove('hidden');
    refreshIcons();

    toastTimer = setTimeout(() => {
      toastRoot.classList.add('hidden');
      toastRoot.innerHTML = '';
      toastTimer = null;
    }, 3500);
  }

  function setFieldError(fieldEl, errorEl, message) {
    if (fieldEl) {
      fieldEl.classList.remove('border-line', 'focus:border-primary', 'focus:ring-primary/20');
      fieldEl.classList.add('border-danger', 'focus:border-danger', 'focus:ring-danger/20');
      fieldEl.setAttribute('aria-invalid', 'true');
    }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  function clearFieldError(fieldEl, errorEl) {
    if (fieldEl) {
      fieldEl.classList.remove('border-danger', 'focus:border-danger', 'focus:ring-danger/20');
      fieldEl.classList.add('border-line', 'focus:border-primary', 'focus:ring-primary/20');
      fieldEl.removeAttribute('aria-invalid');
    }
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  // --------------------------------------------------------------------------
  // 4. TOP BAR & SUB-TAB NAVIGATION
  // --------------------------------------------------------------------------
  function updateTopNav() {
    maintabButtons.forEach((btn) => {
      const isActive = btn.dataset.maintab === state.mainTab;
      btn.classList.toggle('bg-primary', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('text-ink-muted', !isActive);
      btn.classList.toggle('hover:text-ink', !isActive);
      btn.classList.toggle('hover:bg-cream', !isActive);
      btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  function updateSubtabBar() {
    updateTopNav();
    const tabs =
      state.mainTab === 'laporan'
        ? [
            { id: 'keuntungan', label: 'Keuntungan' },
            { id: 'tren', label: 'Tren Menu' },
          ]
        : [
            { id: 'menu', label: 'Menu' },
            { id: 'kategori', label: 'Kategori & Predikat' },
            { id: 'pajak', label: 'Pajak' },
          ];
    const activeId = state.mainTab === 'laporan' ? state.reportSubtab : state.subtab;
    subtabNavEl.setAttribute(
      'aria-label',
      state.mainTab === 'laporan' ? 'Sub navigasi Laporan' : 'Sub navigasi Manajemen Menu'
    );
    subtabNavEl.innerHTML = tabs
      .map((tab) => {
        const isActive = tab.id === activeId;
        return `
          <button
            type="button"
            data-subtab="${tab.id}"
            aria-current="${isActive ? 'page' : 'false'}"
            class="subtab-btn min-h-[44px] px-4 text-[14px] font-semibold border-b-2 transition-colors flex items-center whitespace-nowrap ${
              isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-ink-muted hover:text-ink'
            }"
          >
            ${escapeHtml(tab.label)}
          </button>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // 5. LAYAR 1 & 2 — DAFTAR MENU
  // --------------------------------------------------------------------------
  function getFilteredMenus() {
    const query = state.menuSearch.trim().toLowerCase();
    return db.menu.filter((item) => {
      if (item.jenis !== state.menuJenis) return false;
      if (state.menuKategoriId !== 'semua' && item.kategoriId !== state.menuKategoriId) return false;
      if (
        state.menuKategoriId !== 'semua' &&
        state.menuSubKategoriId !== 'semua' &&
        item.subKategoriId !== state.menuSubKategoriId
      ) {
        return false;
      }
      if (query) {
        const kat = getKategoriById(item.kategoriId);
        const sub = item.subKategoriId ? getSubKategoriById(item.subKategoriId) : null;
        const pred = item.predikatId ? getPredikatById(item.predikatId) : null;
        const haystack = [item.nama, kat?.nama, sub?.nama, pred?.nama, item.deskripsi]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderMenuTableHtml() {
    const rows = getFilteredMenus();

    if (rows.length === 0) {
      return `
        <div class="bg-white border border-line rounded-[12px] py-16 px-6 flex flex-col items-center justify-center text-center">
          <div class="w-14 h-14 rounded-full bg-cream border border-line flex items-center justify-center text-ink-muted mb-4">
            <i data-lucide="search-x" class="w-7 h-7" stroke-width="1.5"></i>
          </div>
          <p class="text-[16px] font-semibold text-ink">Menu tidak ditemukan</p>
          <p class="text-[13px] text-ink-muted mt-1">
            ${
              state.menuSearch.trim()
                ? 'Coba ubah kata kunci pencarian atau pilih kategori lain.'
                : 'Belum ada menu pada kategori ini. Klik "+ Tambah Menu" untuk menambahkan.'
            }
          </p>
        </div>
      `;
    }

    const rowHtml = rows
      .map((item) => {
        const kat = getKategoriById(item.kategoriId);
        const sub = item.subKategoriId ? getSubKategoriById(item.subKategoriId) : null;
        const katSubtitle = [kat?.nama, sub?.nama].filter(Boolean).join(' · ');

        const thumbHtml = item.foto
          ? `<img src="${escapeHtml(item.foto)}" alt="${escapeHtml(item.nama)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" class="w-12 h-12 rounded-[8px] object-cover border border-line bg-cream mx-auto" /><div style="display:none" class="w-12 h-12 rounded-[8px] border border-line bg-cream flex-col items-center justify-center text-ink-muted mx-auto"><i data-lucide="image" class="w-4 h-4" stroke-width="1.5"></i><span class="text-[9px] font-medium uppercase tracking-wide mt-0.5">Foto</span></div>`
          : `<div class="w-12 h-12 rounded-[8px] border border-line bg-cream flex flex-col items-center justify-center text-ink-muted mx-auto">
               <i data-lucide="image" class="w-4 h-4" stroke-width="1.5"></i>
               <span class="text-[9px] font-medium uppercase tracking-wide mt-0.5">Foto</span>
             </div>`;

        return `
          <tr class="border-t border-line hover:bg-cream/50 transition-colors">
            <td class="py-3 px-2.5 align-middle text-center">
              ${thumbHtml}
            </td>
            <td class="py-3 px-2.5 align-middle">
              <div class="text-[14px] font-semibold text-ink leading-snug">${escapeHtml(item.nama)}</div>
              ${
                katSubtitle
                  ? `<div class="text-[12px] text-ink-muted mt-0.5 truncate">${escapeHtml(katSubtitle)}</div>`
                  : ''
              }
            </td>
            <td class="py-3 px-2.5 align-middle text-[14px] font-semibold text-ink whitespace-nowrap tabular-nums">
              ${formatRupiah(item.harga)}
            </td>
            <td class="py-3 px-2.5 align-middle">
              ${renderPredikatBadge(item.predikatId)}
            </td>
            <td class="py-3 px-2.5 align-middle">
              <div class="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  data-action="detail-menu"
                  data-id="${escapeHtml(item.id)}"
                  class="min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-ink hover:border-primary hover:text-primary text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
                >
                  Detail
                </button>
                <button
                  type="button"
                  data-action="edit-menu"
                  data-id="${escapeHtml(item.id)}"
                  class="min-h-[44px] px-3 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
                >
                  Ubah
                </button>
                <button
                  type="button"
                  data-action="delete-menu"
                  data-id="${escapeHtml(item.id)}"
                  class="min-h-[44px] px-3 rounded-[8px] border border-danger bg-white text-danger hover:bg-danger-bg text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
                >
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="bg-white border border-line rounded-[12px] overflow-hidden">
        <table class="w-full border-collapse table-fixed">
          <thead>
            <tr class="bg-cream border-b border-line text-left">
              <th class="py-3 px-2.5 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-center w-[11%]">Foto</th>
              <th class="py-3 px-2.5 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[27%]">Nama Menu</th>
              <th class="py-3 px-2.5 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[14%]">Harga</th>
              <th class="py-3 px-2.5 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[15%]">Predikat</th>
              <th class="py-3 px-2.5 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-right w-[33%]">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${rowHtml}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderDaftarMenu() {
    const categories = db.kategori.filter((k) => k.jenis === state.menuJenis);
    const activeKatValid =
      state.menuKategoriId === 'semua' || categories.some((c) => c.id === state.menuKategoriId);
    if (!activeKatValid) {
      state.menuKategoriId = 'semua';
      state.menuSubKategoriId = 'semua';
    }

    const subCategories =
      state.menuKategoriId !== 'semua' ? getSubKategorisByKategori(state.menuKategoriId) : [];
    const activeSubValid =
      state.menuSubKategoriId === 'semua' ||
      subCategories.some((s) => s.id === state.menuSubKategoriId);
    if (!activeSubValid) {
      state.menuSubKategoriId = 'semua';
    }

    const chipBtn = (label, active, dataAttr) => `
      <button
        type="button"
        ${dataAttr}
        class="min-h-[44px] px-4 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-colors ${
          active
            ? 'bg-primary border-primary text-white'
            : 'bg-white border-line text-ink hover:border-primary/50 hover:text-primary'
        }"
      >
        ${escapeHtml(label)}
      </button>
    `;

    mainEl.innerHTML = `
      <section class="space-y-4">
        <!-- Header Card: Title + Search + Add Button -->
        <div class="bg-white border border-line rounded-[12px] p-4 flex items-center justify-between gap-3">
          <h1 class="text-[24px] font-bold text-ink tracking-tight whitespace-nowrap shrink-0">Daftar Menu</h1>

          <div class="flex items-center gap-2 flex-1 justify-end min-w-0">
            <div class="relative flex-1 max-w-[290px]">
              <i data-lucide="search" class="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" stroke-width="1.5"></i>
              <input
                id="menu-search-input"
                type="search"
                value="${escapeHtml(state.menuSearch)}"
                placeholder="Cari menu..."
                aria-label="Cari menu"
                class="w-full min-h-[44px] pl-9 pr-3 rounded-[8px] border border-line bg-cream/60 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 text-[14px] text-ink placeholder:text-ink-muted"
              />
            </div>

            <button
              type="button"
              id="btn-add-menu"
              class="min-h-[44px] px-4 rounded-[8px] bg-primary hover:bg-primary-hover active:bg-primary-hover text-white text-[14px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <i data-lucide="plus" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Tambah Menu</span>
            </button>
          </div>
        </div>

        <!-- Segmented Tabs: Prasmanan / Non Prasmanan -->
        <div class="inline-flex p-1 bg-white border border-line rounded-[8px] gap-1" role="tablist" aria-label="Jenis menu">
          ${['Prasmanan', 'Non Prasmanan']
            .map((jenis) => {
              const active = state.menuJenis === jenis;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${active}"
                  data-menu-jenis="${jenis}"
                  class="min-h-[44px] px-5 rounded-[6px] text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    active ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
                  }"
                >
                  ${jenis}
                </button>
              `;
            })
            .join('')}
        </div>

        <!-- Category Filter Chips -->
        <div class="space-y-2">
          <div class="flex items-center gap-2 flex-wrap" role="group" aria-label="Filter kategori">
            ${chipBtn('Semua', state.menuKategoriId === 'semua', 'data-menu-kategori="semua"')}
            ${categories
              .map((kat) =>
                chipBtn(
                  kat.nama,
                  state.menuKategoriId === kat.id,
                  `data-menu-kategori="${escapeHtml(kat.id)}"`
                )
              )
              .join('')}
          </div>

          ${
            subCategories.length > 0
              ? `
                <div class="flex items-center gap-2 flex-wrap pt-1" role="group" aria-label="Filter sub kategori">
                  ${chipBtn('Semua', state.menuSubKategoriId === 'semua', 'data-menu-subkategori="semua"')}
                  ${subCategories
                    .map((sub) =>
                      chipBtn(
                        sub.nama,
                        state.menuSubKategoriId === sub.id,
                        `data-menu-subkategori="${escapeHtml(sub.id)}"`
                      )
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </div>

        <!-- Table Container (updated independently on search to keep focus) -->
        <div id="menu-table-container">
          ${renderMenuTableHtml()}
        </div>
      </section>
    `;

    // Bind live search without re-rendering input
    const searchInput = document.getElementById('menu-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.menuSearch = e.target.value;
        const container = document.getElementById('menu-table-container');
        if (container) {
          container.innerHTML = renderMenuTableHtml();
          refreshIcons();
        }
      });
    }

    refreshIcons();
  }

  // --------------------------------------------------------------------------
  // 6. LAYAR 3 & 5 — FORM TAMBAH / UBAH MENU (FULL PAGE, SESUAI WIREFRAME)
  // --------------------------------------------------------------------------
  function openMenuForm(editId = null) {
    state.subtab = 'menu';
    state.view = 'menu-form';
    state.editId = editId;

    if (editId) {
      const existing = db.menu.find((m) => m.id === editId);
      if (existing) {
        state.menuForm = {
          nama: existing.nama,
          jenis: existing.jenis,
          kategoriId: existing.kategoriId,
          subKategoriId: existing.subKategoriId || '',
          harga: String(existing.harga),
          deskripsi: existing.deskripsi || '',
          predikatId: existing.predikatId || '',
          foto: existing.foto || '',
          fotoNama: existing.fotoNama || '',
          fotoError: '',
        };
      }
    } else {
      state.menuForm = {
        nama: '',
        jenis: '',
        kategoriId: '',
        subKategoriId: '',
        harga: '',
        deskripsi: '',
        predikatId: '',
        foto: '',
        fotoNama: '',
        fotoError: '',
      };
    }

    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderMenuForm() {
    const isEdit = Boolean(state.editId);
    const f = state.menuForm;
    const availableKats = f.jenis ? db.kategori.filter((k) => k.jenis === f.jenis) : [];
    const availableSubs = f.kategoriId ? getSubKategorisByKategori(f.kategoriId) : [];
    const showSubKategori = availableSubs.length > 0;

    const fotoPreviewHtml = f.foto
      ? `<img id="mf-foto-preview-img" src="${escapeHtml(f.foto)}" alt="Pratinjau foto menu" class="w-full h-full object-cover" />`
      : `<div class="flex flex-col items-center justify-center text-ink-muted p-2 text-center">
           <i data-lucide="image" class="w-6 h-6 mb-1" stroke-width="1.5"></i>
           <span class="text-[11px] font-semibold uppercase tracking-wide">Foto Menu</span>
         </div>`;

    mainEl.innerHTML = `
      <section class="space-y-4">
        <!-- Back Button -->
        <div>
          <button
            type="button"
            id="btn-back-menu"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[13px] font-semibold uppercase tracking-wide text-primary hover:bg-primary/5 inline-flex items-center gap-1.5 transition-colors"
          >
            <i data-lucide="arrow-left" class="w-4 h-4" stroke-width="1.5"></i>
            <span>Kembali ke Daftar Menu</span>
          </button>
        </div>

        <!-- Title & Subtitle -->
        <div>
          <h1 class="text-[24px] font-bold text-ink tracking-tight">${isEdit ? 'Ubah Menu' : 'Tambah Menu'}</h1>
          <p class="text-[14px] text-ink-muted mt-1">
            ${isEdit ? 'Perbarui data menu pada katalog Kopi Desa.' : 'Tambah menu baru ke katalog Kopi Desa.'}
          </p>
        </div>

        <!-- Full-page Form Card (Layout matching wireframe) -->
        <form id="menu-form" novalidate class="bg-white border border-line rounded-[12px] p-6 space-y-6">
          <!-- Baris 1: Nama Menu + Harga Satuan (IDR) -->
          <div class="grid grid-cols-1 sm:grid-cols-[1fr_220px] gap-4 items-start">
            <div>
              <label for="mf-nama" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                Nama Menu <span class="text-danger">*</span>
              </label>
              <input
                id="mf-nama"
                type="text"
                value="${escapeHtml(f.nama)}"
                placeholder="Masukkan nama menu"
                class="w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <p id="err-mf-nama" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
            </div>

            <div>
              <label for="mf-harga" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                Harga Satuan (IDR) <span class="text-danger">*</span>
              </label>
              <div class="relative flex items-center">
                <span class="absolute left-3 text-[14px] font-semibold text-ink-muted select-none">Rp</span>
                <input
                  id="mf-harga"
                  type="text"
                  inputmode="numeric"
                  value="${escapeHtml(f.harga)}"
                  placeholder="0"
                  class="w-full min-h-[44px] pl-10 pr-3 rounded-[8px] border border-line bg-white text-[14px] text-ink tabular-nums placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <p id="err-mf-harga" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
            </div>
          </div>

          <!-- Baris 2: Deskripsi Menu -->
          <div>
            <label for="mf-deskripsi" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
              Deskripsi Menu
            </label>
            <textarea
              id="mf-deskripsi"
              rows="4"
              placeholder="Tuliskan deskripsi menu..."
              class="w-full px-3 py-2.5 rounded-[8px] border border-line bg-white text-[14px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y"
            >${escapeHtml(f.deskripsi)}</textarea>
          </div>

          <!-- Baris 3: Foto Menu -->
          <div>
            <span class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
              Foto Menu
            </span>
            <div class="flex items-center gap-4">
              <div
                id="mf-foto-box"
                class="w-[128px] h-[128px] rounded-[12px] border border-line bg-cream flex items-center justify-center overflow-hidden shrink-0"
              >
                ${fotoPreviewHtml}
              </div>

              <div class="space-y-2 min-w-0">
                <div class="text-[14px] font-semibold text-ink truncate" id="mf-foto-name">
                  ${f.fotoNama ? escapeHtml(f.fotoNama) : 'Belum ada file dipilih'}
                </div>
                <p class="text-[12px] text-ink-muted">
                  Format: JPG, PNG. Maks: 2MB (1080 x 1080 px)
                </p>

                <input
                  id="mf-foto-input"
                  type="file"
                  accept="image/jpeg,image/png"
                  class="hidden"
                />

                <div class="flex items-center gap-2 flex-wrap pt-1">
                  <button
                    type="button"
                    id="btn-upload-foto"
                    class="min-h-[44px] px-4 rounded-[8px] border border-line bg-cream hover:border-primary hover:text-primary text-[13px] font-semibold text-ink inline-flex items-center gap-2 transition-colors"
                  >
                    <i data-lucide="upload" class="w-4 h-4" stroke-width="1.5"></i>
                    <span>Unggah Foto</span>
                  </button>
                  ${
                    f.foto
                      ? `
                        <button
                          type="button"
                          id="btn-remove-foto"
                          class="min-h-[44px] px-3 rounded-[8px] border border-danger bg-white text-danger hover:bg-danger-bg text-[13px] font-semibold transition-colors"
                        >
                          Hapus foto
                        </button>
                      `
                      : ''
                  }
                </div>

                <p id="err-mf-foto" class="${
                  f.fotoError ? '' : 'hidden'
                } text-[12px] text-danger font-medium">${escapeHtml(f.fotoError)}</p>
              </div>
            </div>
          </div>

          <!-- Baris 4: Kategori Utama + Kategori -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <div>
              <label for="mf-jenis" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                Kategori Utama <span class="text-danger">*</span>
              </label>
              <select
                id="mf-jenis"
                class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Pilih Kategori Utama --</option>
                <option value="Prasmanan" ${f.jenis === 'Prasmanan' ? 'selected' : ''}>Prasmanan</option>
                <option value="Non Prasmanan" ${f.jenis === 'Non Prasmanan' ? 'selected' : ''}>Non Prasmanan</option>
              </select>
              <p id="err-mf-jenis" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
            </div>

            <div>
              <label for="mf-kategori" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                Kategori <span class="text-danger">*</span>
              </label>
              <select
                id="mf-kategori"
                ${!f.jenis ? 'disabled' : ''}
                class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line text-[14px] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  !f.jenis ? 'bg-cream text-ink-disabled cursor-not-allowed' : 'bg-white text-ink'
                }"
              >
                <option value="">-- Pilih Kategori --</option>
                ${availableKats
                  .map(
                    (kat) => `
                      <option value="${escapeHtml(kat.id)}" ${f.kategoriId === kat.id ? 'selected' : ''}>
                        ${escapeHtml(kat.nama)}
                      </option>
                    `
                  )
                  .join('')}
              </select>
              <p id="err-mf-kategori" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
            </div>
          </div>

          <!-- Baris 5: Sub Kategori (hanya muncul jika kategori memiliki sub kategori) + Predikat -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            ${
              showSubKategori
                ? `
                  <div>
                    <label for="mf-subkategori" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                      Sub Kategori <span class="text-[11px] font-normal normal-case tracking-normal text-ink-muted">(hanya muncul jika memiliki sub kategori)</span>
                    </label>
                    <select
                      id="mf-subkategori"
                      class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">-- Pilih Sub Kategori --</option>
                      ${availableSubs
                        .map(
                          (sub) => `
                            <option value="${escapeHtml(sub.id)}" ${f.subKategoriId === sub.id ? 'selected' : ''}>
                              ${escapeHtml(sub.nama)}
                            </option>
                          `
                        )
                        .join('')}
                    </select>
                  </div>
                `
                : ''
            }

            <div>
              <label for="mf-predikat" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-2">
                Predikat <span class="text-[11px] font-normal normal-case tracking-normal text-ink-muted">(boleh dikosongkan)</span>
              </label>
              <select
                id="mf-predikat"
                class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Tanpa Predikat --</option>
                ${db.predikat
                  .map(
                    (pred) => `
                      <option value="${escapeHtml(pred.id)}" ${f.predikatId === pred.id ? 'selected' : ''}>
                        ${escapeHtml(pred.nama)}
                      </option>
                    `
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <!-- Divider & Actions -->
          <div class="pt-6 border-t border-line flex items-center justify-end gap-3">
            <button
              type="button"
              id="btn-cancel-menu"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover active:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
            >
              ${isEdit ? 'Simpan Perubahan' : 'Simpan Menu'}
            </button>
          </div>
        </form>
      </section>
    `;

    // Bind fields & keep draft synced
    const namaEl = document.getElementById('mf-nama');
    const jenisEl = document.getElementById('mf-jenis');
    const katEl = document.getElementById('mf-kategori');
    const subEl = document.getElementById('mf-subkategori');
    const hargaEl = document.getElementById('mf-harga');
    const deskEl = document.getElementById('mf-deskripsi');
    const predEl = document.getElementById('mf-predikat');
    const fotoInput = document.getElementById('mf-foto-input');
    const uploadBtn = document.getElementById('btn-upload-foto');
    const removeFotoBtn = document.getElementById('btn-remove-foto');

    namaEl.addEventListener('input', (e) => {
      state.menuForm.nama = e.target.value;
      clearFieldError(namaEl, document.getElementById('err-mf-nama'));
    });

    hargaEl.addEventListener('input', (e) => {
      state.menuForm.harga = e.target.value;
      clearFieldError(hargaEl, document.getElementById('err-mf-harga'));
    });

    deskEl.addEventListener('input', (e) => {
      state.menuForm.deskripsi = e.target.value;
    });

    jenisEl.addEventListener('change', (e) => {
      state.menuForm.jenis = e.target.value;
      state.menuForm.kategoriId = '';
      state.menuForm.subKategoriId = '';
      renderMenuForm();
    });

    katEl.addEventListener('change', (e) => {
      state.menuForm.kategoriId = e.target.value;
      state.menuForm.subKategoriId = '';
      renderMenuForm();
    });

    if (subEl) {
      subEl.addEventListener('change', (e) => {
        state.menuForm.subKategoriId = e.target.value;
      });
    }

    predEl.addEventListener('change', (e) => {
      state.menuForm.predikatId = e.target.value;
    });

    uploadBtn.addEventListener('click', () => {
      fotoInput.click();
    });

    fotoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const allowedTypes = ['image/jpeg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        state.menuForm.fotoError = 'Format foto harus JPG atau PNG';
        const errFoto = document.getElementById('err-mf-foto');
        if (errFoto) {
          errFoto.textContent = state.menuForm.fotoError;
          errFoto.classList.remove('hidden');
        }
        fotoInput.value = '';
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        state.menuForm.fotoError = 'Ukuran foto maksimal 2MB';
        const errFoto = document.getElementById('err-mf-foto');
        if (errFoto) {
          errFoto.textContent = state.menuForm.fotoError;
          errFoto.classList.remove('hidden');
        }
        fotoInput.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        state.menuForm.foto = String(reader.result || '');
        state.menuForm.fotoNama = file.name;
        state.menuForm.fotoError = '';
        renderMenuForm();
      };
      reader.readAsDataURL(file);
    });

    if (removeFotoBtn) {
      removeFotoBtn.addEventListener('click', () => {
        state.menuForm.foto = '';
        state.menuForm.fotoNama = '';
        state.menuForm.fotoError = '';
        renderMenuForm();
      });
    }

    const goBack = () => {
      state.view = 'list';
      state.editId = null;
      state.menuForm = null;
      render();
    };
    document.getElementById('btn-back-menu').addEventListener('click', goBack);
    document.getElementById('btn-cancel-menu').addEventListener('click', goBack);

    document.getElementById('menu-form').addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveMenu();
    });

    refreshIcons();
  }

  function handleSaveMenu() {
    const namaEl = document.getElementById('mf-nama');
    const jenisEl = document.getElementById('mf-jenis');
    const katEl = document.getElementById('mf-kategori');
    const hargaEl = document.getElementById('mf-harga');

    const errNama = document.getElementById('err-mf-nama');
    const errJenis = document.getElementById('err-mf-jenis');
    const errKat = document.getElementById('err-mf-kategori');
    const errHarga = document.getElementById('err-mf-harga');

    clearFieldError(namaEl, errNama);
    clearFieldError(jenisEl, errJenis);
    clearFieldError(katEl, errKat);
    clearFieldError(hargaEl, errHarga);

    const nama = state.menuForm.nama.trim();
    const jenis = state.menuForm.jenis;
    const kategoriId = state.menuForm.kategoriId;
    const validSubs = kategoriId ? getSubKategorisByKategori(kategoriId) : [];
    const subKategoriId =
      validSubs.some((s) => s.id === state.menuForm.subKategoriId)
        ? state.menuForm.subKategoriId
        : null;
    const hargaParsed = parsePriceInput(state.menuForm.harga);
    const deskripsi = state.menuForm.deskripsi.trim();
    const predikatId = state.menuForm.predikatId || null;
    const foto = state.menuForm.foto || '';
    const fotoNama = state.menuForm.fotoNama || '';

    let hasError = false;

    if (!nama) {
      setFieldError(namaEl, errNama, 'Nama menu wajib diisi');
      hasError = true;
    } else {
      const duplicate = db.menu.some(
        (m) => m.id !== state.editId && m.nama.trim().toLowerCase() === nama.toLowerCase()
      );
      if (duplicate) {
        setFieldError(namaEl, errNama, 'Nama menu sudah ada');
        hasError = true;
      }
    }

    if (!jenis) {
      setFieldError(jenisEl, errJenis, 'Kategori utama wajib dipilih');
      hasError = true;
    }

    if (!kategoriId) {
      setFieldError(katEl, errKat, 'Kategori wajib dipilih');
      hasError = true;
    }

    if (hargaParsed.empty) {
      setFieldError(hargaEl, errHarga, 'Harga wajib diisi');
      hasError = true;
    } else if (!hargaParsed.valid || hargaParsed.value <= 0) {
      setFieldError(hargaEl, errHarga, 'Harga harus berupa angka lebih dari 0');
      hasError = true;
    }

    if (hasError) return;

    const isEdit = Boolean(state.editId);
    const backupMenu = JSON.parse(JSON.stringify(db.menu));

    if (isEdit) {
      const idx = db.menu.findIndex((m) => m.id === state.editId);
      if (idx !== -1) {
        db.menu[idx] = {
          ...db.menu[idx],
          nama,
          jenis,
          kategoriId,
          subKategoriId,
          harga: hargaParsed.value,
          deskripsi,
          predikatId,
          foto,
          fotoNama,
        };
      }
    } else {
      db.menu.push({
        id: genId('menu'),
        nama,
        jenis,
        kategoriId,
        subKategoriId,
        harga: hargaParsed.value,
        deskripsi,
        predikatId,
        foto,
        fotoNama,
      });
    }

    if (!saveKey(STORAGE_KEYS.menu, db.menu)) {
      db.menu = backupMenu;
      return;
    }

    // Return to Daftar Menu showing the saved menu's Jenis tab
    state.menuJenis = jenis;
    state.menuKategoriId = 'semua';
    state.menuSubKategoriId = 'semua';
    state.menuSearch = '';
    state.view = 'list';
    state.editId = null;
    state.menuForm = null;

    render();
    showToast(isEdit ? 'Perubahan berhasil disimpan' : 'Menu berhasil disimpan');
  }

  // --------------------------------------------------------------------------
  // 7. LAYAR 7, 8, 9 — KATEGORI & PREDIKAT
  // --------------------------------------------------------------------------
  function renderKpActionButtons(entity, id) {
    return `
      <div class="flex items-center justify-end gap-1.5">
        <button
          type="button"
          data-action="detail-entity"
          data-entity="${entity}"
          data-id="${escapeHtml(id)}"
          class="min-h-[44px] px-2.5 rounded-[8px] border border-line bg-white text-ink hover:border-primary hover:text-primary text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
        >
          Lihat detail
        </button>
        <button
          type="button"
          data-action="edit-entity"
          data-entity="${entity}"
          data-id="${escapeHtml(id)}"
          class="min-h-[44px] px-3 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
        >
          Ubah
        </button>
        <button
          type="button"
          data-action="delete-entity"
          data-entity="${entity}"
          data-id="${escapeHtml(id)}"
          class="min-h-[44px] px-3 rounded-[8px] border border-danger bg-white text-danger hover:bg-danger-bg text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
        >
          Hapus
        </button>
      </div>
    `;
  }

  function renderKategoriTable() {
    if (db.kategori.length === 0) {
      return `
        <div class="bg-white border border-line rounded-[12px] py-14 px-6 text-center">
          <p class="text-[15px] font-semibold text-ink">Belum ada kategori</p>
          <p class="text-[13px] text-ink-muted mt-1">Klik "+ Kategori" untuk menambahkan kategori baru.</p>
        </div>
      `;
    }

    const rows = db.kategori
      .map((kat) => {
        const subCount = getSubKategorisByKategori(kat.id).length;
        const menuCount = getMenusByKategori(kat.id).length;
        return `
          <tr class="border-t border-line hover:bg-cream/50 transition-colors">
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink">${escapeHtml(kat.nama)}</td>
            <td class="py-3 px-3 align-middle text-[13px] font-medium text-ink-muted">${escapeHtml(kat.jenis)}</td>
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink text-center tabular-nums">${subCount}</td>
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink text-center tabular-nums">${menuCount}</td>
            <td class="py-3 px-3 align-middle">${renderKpActionButtons('kategori', kat.id)}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="bg-white border border-line rounded-[12px] overflow-hidden">
        <table class="w-full border-collapse table-fixed">
          <thead>
            <tr class="bg-cream border-b border-line text-left">
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[20%]">Nama</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[18%]">Jenis</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-center w-[12%]">Sub kategori</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-center w-[12%]">Menu terkait</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-right w-[38%]">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderSubKategoriTable() {
    if (db.subkategori.length === 0) {
      return `
        <div class="bg-white border border-line rounded-[12px] py-14 px-6 text-center">
          <p class="text-[15px] font-semibold text-ink">Belum ada sub kategori</p>
          <p class="text-[13px] text-ink-muted mt-1">Klik "+ Sub kategori" untuk menambahkan sub kategori baru.</p>
        </div>
      `;
    }

    const rows = db.subkategori
      .map((sub) => {
        const parent = getKategoriById(sub.kategoriId);
        const menuCount = getMenusBySubKategori(sub.id).length;
        return `
          <tr class="border-t border-line hover:bg-cream/50 transition-colors">
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink">${escapeHtml(sub.nama)}</td>
            <td class="py-3 px-3 align-middle text-[13px] font-medium text-ink">${parent ? escapeHtml(parent.nama) : '—'}</td>
            <td class="py-3 px-3 align-middle text-[13px] font-medium text-ink-muted">${parent ? escapeHtml(parent.jenis) : '—'}</td>
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink text-center tabular-nums">${menuCount}</td>
            <td class="py-3 px-3 align-middle">${renderKpActionButtons('subkategori', sub.id)}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="bg-white border border-line rounded-[12px] overflow-hidden">
        <table class="w-full border-collapse table-fixed">
          <thead>
            <tr class="bg-cream border-b border-line text-left">
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[18%]">Nama</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[15%]">Kategori induk</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[17%]">Jenis</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-center w-[12%]">Menu terkait</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-right w-[38%]">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderPredikatTable() {
    if (db.predikat.length === 0) {
      return `
        <div class="bg-white border border-line rounded-[12px] py-14 px-6 text-center">
          <p class="text-[15px] font-semibold text-ink">Belum ada predikat</p>
          <p class="text-[13px] text-ink-muted mt-1">Klik "+ Predikat" untuk menambahkan predikat baru.</p>
        </div>
      `;
    }

    const rows = db.predikat
      .map((pred) => {
        const menuCount = getMenusByPredikat(pred.id).length;
        return `
          <tr class="border-t border-line hover:bg-cream/50 transition-colors">
            <td class="py-3 px-3 align-middle">
              ${renderPredikatBadge(pred.id)}
            </td>
            <td class="py-3 px-3 align-middle text-[14px] font-semibold text-ink text-center tabular-nums">${menuCount}</td>
            <td class="py-3 px-3 align-middle">${renderKpActionButtons('predikat', pred.id)}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="bg-white border border-line rounded-[12px] overflow-hidden">
        <table class="w-full border-collapse table-fixed">
          <thead>
            <tr class="bg-cream border-b border-line text-left">
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted w-[40%]">Nama Predikat</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-center w-[20%]">Menu terkait</th>
              <th class="py-3 px-3 text-[12px] font-normal uppercase tracking-wider text-ink-muted text-right w-[40%]">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderKategoriPredikat() {
    let tableHtml = '';
    if (state.kpTab === 'kategori') tableHtml = renderKategoriTable();
    else if (state.kpTab === 'subkategori') tableHtml = renderSubKategoriTable();
    else tableHtml = renderPredikatTable();

    mainEl.innerHTML = `
      <section class="space-y-4">
        <!-- Header Card: Title + 3 Separate Primary Buttons -->
        <div class="bg-white border border-line rounded-[12px] p-4 flex items-center justify-between gap-3 flex-wrap">
          <h1 class="text-[24px] font-bold text-ink tracking-tight whitespace-nowrap">Kategori &amp; Predikat</h1>

          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="btn-add-kategori"
              class="min-h-[44px] px-3.5 rounded-[8px] bg-primary hover:bg-primary-hover active:bg-primary-hover text-white text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <i data-lucide="plus" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Kategori</span>
            </button>
            <button
              type="button"
              id="btn-add-subkategori"
              class="min-h-[44px] px-3.5 rounded-[8px] bg-primary hover:bg-primary-hover active:bg-primary-hover text-white text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <i data-lucide="plus" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Sub kategori</span>
            </button>
            <button
              type="button"
              id="btn-add-predikat"
              class="min-h-[44px] px-3.5 rounded-[8px] bg-primary hover:bg-primary-hover active:bg-primary-hover text-white text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <i data-lucide="plus" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Predikat</span>
            </button>
          </div>
        </div>

        <!-- Segmented Tabs: Kategori / Sub kategori / Predikat (no filter chips) -->
        <div class="inline-flex p-1 bg-white border border-line rounded-[8px] gap-1" role="tablist" aria-label="Jenis data">
          ${[
            { key: 'kategori', label: 'Kategori' },
            { key: 'subkategori', label: 'Sub kategori' },
            { key: 'predikat', label: 'Predikat' },
          ]
            .map((tab) => {
              const active = state.kpTab === tab.key;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${active}"
                  data-kp-tab="${tab.key}"
                  class="min-h-[44px] px-5 rounded-[6px] text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    active ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
                  }"
                >
                  ${tab.label}
                </button>
              `;
            })
            .join('')}
        </div>

        <!-- Flat Table -->
        ${tableHtml}
      </section>
    `;

    refreshIcons();
  }

  // --- Full-page Forms for Kategori, Sub kategori, Predikat ---
  function renderKategoriForm() {
    const isEdit = Boolean(state.editId);
    const existing = isEdit ? getKategoriById(state.editId) : null;
    const lockJenis =
      existing &&
      (getSubKategorisByKategori(existing.id).length > 0 ||
        getMenusByKategori(existing.id).length > 0);
    let selectedJenis = existing ? existing.jenis : 'Prasmanan';

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div>
          <button
            type="button"
            id="btn-back-kp"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[14px] font-semibold text-primary hover:bg-primary/5 inline-flex items-center gap-1 transition-colors"
          >
            <i data-lucide="chevron-left" class="w-5 h-5" stroke-width="1.5"></i>
            <span>Kategori &amp; Predikat</span>
          </button>
        </div>

        <div>
          <h1 class="text-[24px] font-bold text-ink tracking-tight">${isEdit ? 'Ubah Kategori' : 'Tambah Kategori'}</h1>
          <p class="text-[14px] text-ink-muted mt-1">
            ${isEdit ? 'Perbarui nama atau pengaturan kategori menu.' : 'Buat kategori baru untuk mengelompokkan menu.'}
          </p>
        </div>

        <form id="kategori-form" novalidate class="bg-white border border-line rounded-[12px] p-6 space-y-6">
          <div>
            <span class="block text-[14px] font-semibold text-ink mb-2">
              Jenis <span class="text-danger">*</span>
            </span>
            <div class="grid grid-cols-2 gap-2 p-1 bg-cream border border-line rounded-[8px]" id="kf-jenis-group">
              ${['Prasmanan', 'Non Prasmanan']
                .map((j) => {
                  const active = selectedJenis === j;
                  return `
                    <button
                      type="button"
                      data-kf-jenis="${j}"
                      ${lockJenis ? 'disabled' : ''}
                      aria-pressed="${active}"
                      class="min-h-[44px] rounded-[6px] text-[14px] font-semibold transition-colors ${
                        active
                          ? lockJenis
                            ? 'bg-primary/70 text-white cursor-not-allowed'
                            : 'bg-primary text-white'
                          : lockJenis
                            ? 'text-ink-disabled cursor-not-allowed'
                            : 'text-ink-muted hover:text-ink'
                      }"
                    >
                      ${j}
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${
              lockJenis
                ? '<p class="text-[12px] text-ink-muted mt-1.5">Jenis tidak bisa diubah karena kategori sudah memiliki sub kategori atau menu terkait.</p>'
                : ''
            }
          </div>

          <div>
            <label for="kf-nama" class="block text-[14px] font-semibold text-ink mb-2">
              Nama Kategori <span class="text-danger">*</span>
            </label>
            <input
              id="kf-nama"
              type="text"
              value="${existing ? escapeHtml(existing.nama) : ''}"
              placeholder="Contoh: Paket Hemat"
              class="w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <p id="err-kf-nama" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
          </div>

          <div class="pt-4 border-t border-line flex items-center justify-end gap-3">
            <button
              type="button"
              id="btn-cancel-kp"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>
    `;

    const namaEl = document.getElementById('kf-nama');
    const errNama = document.getElementById('err-kf-nama');

    if (!lockJenis) {
      document.querySelectorAll('[data-kf-jenis]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedJenis = btn.dataset.kfJenis;
          document.querySelectorAll('[data-kf-jenis]').forEach((b) => {
            const act = b.dataset.kfJenis === selectedJenis;
            b.setAttribute('aria-pressed', String(act));
            b.className = `min-h-[44px] rounded-[6px] text-[14px] font-semibold transition-colors ${
              act ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
            }`;
          });
        });
      });
    }

    namaEl.addEventListener('input', () => clearFieldError(namaEl, errNama));

    const goBack = () => {
      state.view = 'list';
      state.editId = null;
      render();
    };
    document.getElementById('btn-back-kp').addEventListener('click', goBack);
    document.getElementById('btn-cancel-kp').addEventListener('click', goBack);

    document.getElementById('kategori-form').addEventListener('submit', (e) => {
      e.preventDefault();
      clearFieldError(namaEl, errNama);
      const nama = namaEl.value.trim();

      if (!nama) {
        setFieldError(namaEl, errNama, 'Nama kategori wajib diisi');
        return;
      }

      const duplicate = db.kategori.some(
        (k) =>
          k.id !== state.editId &&
          k.jenis === selectedJenis &&
          k.nama.trim().toLowerCase() === nama.toLowerCase()
      );
      if (duplicate) {
        setFieldError(namaEl, errNama, 'Nama kategori sudah ada');
        return;
      }

      if (isEdit && existing) {
        existing.nama = nama;
        existing.jenis = selectedJenis;
      } else {
        db.kategori.push({ id: genId('kat'), nama, jenis: selectedJenis });
      }
      saveKey(STORAGE_KEYS.kategori, db.kategori);

      state.kpTab = 'kategori';
      state.view = 'list';
      state.editId = null;
      render();
      showToast(isEdit ? 'Perubahan berhasil disimpan' : 'Kategori berhasil disimpan');
    });

    refreshIcons();
  }

  function renderSubKategoriForm() {
    const isEdit = Boolean(state.editId);
    const existing = isEdit ? getSubKategoriById(state.editId) : null;
    const lockParent = existing && getMenusBySubKategori(existing.id).length > 0;

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div>
          <button
            type="button"
            id="btn-back-kp"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[14px] font-semibold text-primary hover:bg-primary/5 inline-flex items-center gap-1 transition-colors"
          >
            <i data-lucide="chevron-left" class="w-5 h-5" stroke-width="1.5"></i>
            <span>Kategori &amp; Predikat</span>
          </button>
        </div>

        <div>
          <h1 class="text-[24px] font-bold text-ink tracking-tight">${isEdit ? 'Ubah Sub kategori' : 'Tambah Sub kategori'}</h1>
          <p class="text-[14px] text-ink-muted mt-1">
            ${isEdit ? 'Perbarui data sub kategori.' : 'Pilih kategori induk untuk menempatkan sub kategori baru.'}
          </p>
        </div>

        <form id="subkategori-form" novalidate class="bg-white border border-line rounded-[12px] p-6 space-y-6">
          <div>
            <label for="skf-parent" class="block text-[14px] font-semibold text-ink mb-2">
              Kategori induk <span class="text-danger">*</span>
            </label>
            <select
              id="skf-parent"
              ${lockParent ? 'disabled' : ''}
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line text-[14px] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                lockParent ? 'bg-cream text-ink-muted cursor-not-allowed' : 'bg-white text-ink'
              }"
            >
              <option value="">-- Pilih kategori induk --</option>
              ${db.kategori
                .map(
                  (kat) => `
                    <option value="${escapeHtml(kat.id)}" ${
                      existing && existing.kategoriId === kat.id ? 'selected' : ''
                    }>
                      ${escapeHtml(kat.nama)} (${escapeHtml(kat.jenis)})
                    </option>
                  `
                )
                .join('')}
            </select>
            ${
              lockParent
                ? '<p class="text-[12px] text-ink-muted mt-1.5">Kategori induk tidak bisa diubah karena sudah dipakai menu.</p>'
                : ''
            }
            <p id="err-skf-parent" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
          </div>

          <div>
            <label for="skf-nama" class="block text-[14px] font-semibold text-ink mb-2">
              Nama Sub kategori <span class="text-danger">*</span>
            </label>
            <input
              id="skf-nama"
              type="text"
              value="${existing ? escapeHtml(existing.nama) : ''}"
              placeholder="Contoh: Non Coffee"
              class="w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <p id="err-skf-nama" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
          </div>

          <div class="pt-4 border-t border-line flex items-center justify-end gap-3">
            <button
              type="button"
              id="btn-cancel-kp"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>
    `;

    const parentEl = document.getElementById('skf-parent');
    const namaEl = document.getElementById('skf-nama');
    const errParent = document.getElementById('err-skf-parent');
    const errNama = document.getElementById('err-skf-nama');

    parentEl.addEventListener('change', () => clearFieldError(parentEl, errParent));
    namaEl.addEventListener('input', () => clearFieldError(namaEl, errNama));

    const goBack = () => {
      state.view = 'list';
      state.editId = null;
      render();
    };
    document.getElementById('btn-back-kp').addEventListener('click', goBack);
    document.getElementById('btn-cancel-kp').addEventListener('click', goBack);

    document.getElementById('subkategori-form').addEventListener('submit', (e) => {
      e.preventDefault();
      clearFieldError(parentEl, errParent);
      clearFieldError(namaEl, errNama);

      const kategoriId = existing && lockParent ? existing.kategoriId : parentEl.value;
      const nama = namaEl.value.trim();
      let hasError = false;

      if (!kategoriId) {
        setFieldError(parentEl, errParent, 'Kategori induk wajib dipilih');
        hasError = true;
      }

      if (!nama) {
        setFieldError(namaEl, errNama, 'Nama sub kategori wajib diisi');
        hasError = true;
      } else if (kategoriId) {
        const duplicate = db.subkategori.some(
          (s) =>
            s.id !== state.editId &&
            s.kategoriId === kategoriId &&
            s.nama.trim().toLowerCase() === nama.toLowerCase()
        );
        if (duplicate) {
          setFieldError(namaEl, errNama, 'Nama sub kategori sudah ada pada kategori tersebut');
          hasError = true;
        }
      }

      if (hasError) return;

      if (isEdit && existing) {
        existing.kategoriId = kategoriId;
        existing.nama = nama;
      } else {
        db.subkategori.push({ id: genId('sub'), nama, kategoriId });
      }
      saveKey(STORAGE_KEYS.subkategori, db.subkategori);

      state.kpTab = 'subkategori';
      state.view = 'list';
      state.editId = null;
      render();
      showToast(isEdit ? 'Perubahan berhasil disimpan' : 'Sub kategori berhasil disimpan');
    });

    refreshIcons();
  }

  function renderPredikatForm() {
    const isEdit = Boolean(state.editId);
    const existing = isEdit ? getPredikatById(state.editId) : null;

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div>
          <button
            type="button"
            id="btn-back-kp"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[14px] font-semibold text-primary hover:bg-primary/5 inline-flex items-center gap-1 transition-colors"
          >
            <i data-lucide="chevron-left" class="w-5 h-5" stroke-width="1.5"></i>
            <span>Kategori &amp; Predikat</span>
          </button>
        </div>

        <div>
          <h1 class="text-[24px] font-bold text-ink tracking-tight">${isEdit ? 'Ubah Predikat' : 'Tambah Predikat'}</h1>
          <p class="text-[14px] text-ink-muted mt-1">
            ${isEdit ? 'Perbarui nama predikat menu.' : 'Tambahkan label predikat baru untuk menyoroti menu unggulan.'}
          </p>
        </div>

        <form id="predikat-form" novalidate class="bg-white border border-line rounded-[12px] p-6 space-y-6">
          <div>
            <label for="pf-nama" class="block text-[14px] font-semibold text-ink mb-2">
              Nama Predikat <span class="text-danger">*</span>
            </label>
            <input
              id="pf-nama"
              type="text"
              value="${existing ? escapeHtml(existing.nama) : ''}"
              placeholder="Contoh: Menu Baru"
              class="w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <p id="err-pf-nama" class="hidden text-[12px] text-danger font-medium mt-1.5"></p>
          </div>

          <div class="pt-4 border-t border-line flex items-center justify-end gap-3">
            <button
              type="button"
              id="btn-cancel-kp"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>
    `;

    const namaEl = document.getElementById('pf-nama');
    const errNama = document.getElementById('err-pf-nama');
    namaEl.addEventListener('input', () => clearFieldError(namaEl, errNama));

    const goBack = () => {
      state.view = 'list';
      state.editId = null;
      render();
    };
    document.getElementById('btn-back-kp').addEventListener('click', goBack);
    document.getElementById('btn-cancel-kp').addEventListener('click', goBack);

    document.getElementById('predikat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      clearFieldError(namaEl, errNama);
      const nama = namaEl.value.trim();

      if (!nama) {
        setFieldError(namaEl, errNama, 'Nama predikat wajib diisi');
        return;
      }

      const duplicate = db.predikat.some(
        (p) => p.id !== state.editId && p.nama.trim().toLowerCase() === nama.toLowerCase()
      );
      if (duplicate) {
        setFieldError(namaEl, errNama, 'Nama predikat sudah ada');
        return;
      }

      if (isEdit && existing) {
        existing.nama = nama;
      } else {
        db.predikat.push({ id: genId('pred'), nama });
      }
      saveKey(STORAGE_KEYS.predikat, db.predikat);

      state.kpTab = 'predikat';
      state.view = 'list';
      state.editId = null;
      render();
      showToast(isEdit ? 'Perubahan berhasil disimpan' : 'Predikat berhasil disimpan');
    });

    refreshIcons();
  }

  // --------------------------------------------------------------------------
  // 8. LAYAR 10 — PAJAK
  // --------------------------------------------------------------------------
  function getSimulationValues(rawValue) {
    const subtotal = 100000;
    const parsed = parseNumericInput(rawValue);
    if (!parsed.valid || parsed.value < 0 || parsed.value > 100) {
      return {
        valid: false,
        rateLabel: '—',
        taxText: '—',
        totalText: '—',
      };
    }
    const pajakNominal = Math.round((subtotal * parsed.value) / 100);
    return {
      valid: true,
      rateLabel: `${formatPercentDisplay(parsed.value)}%`,
      taxText: formatRupiah(pajakNominal),
      totalText: formatRupiah(subtotal + pajakNominal),
    };
  }

  function updateTaxSimulationDom(rawValue) {
    const sim = getSimulationValues(rawValue);
    const rateEl = document.getElementById('sim-rate');
    const taxEl = document.getElementById('sim-pajak');
    const totalEl = document.getElementById('sim-total');
    if (rateEl) rateEl.textContent = sim.rateLabel;
    if (taxEl) taxEl.textContent = sim.taxText;
    if (totalEl) totalEl.textContent = sim.totalText;
  }

  function renderPajak() {
    const activeRateRaw = state.taxEditing ? state.taxInput : String(db.pajak);
    const sim = getSimulationValues(activeRateRaw);

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div class="bg-white border border-line rounded-[12px] p-4">
          <h1 class="text-[24px] font-bold text-ink tracking-tight">Pajak</h1>
          <p class="text-[14px] text-ink-muted mt-1">Atur persentase pajak (PPN) yang digunakan pada perhitungan kasir.</p>
        </div>

        <!-- Current Tax Card -->
        <div class="bg-white border border-line rounded-[12px] p-8">
          <div class="flex flex-col items-center text-center">
            <span class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted">Pajak saat ini</span>
            <div class="mt-2 text-[36px] font-bold text-ink tracking-tight tabular-nums">
              Pajak (PPN) ${formatPercentDisplay(db.pajak)}%
            </div>

            ${
              !state.taxEditing
                ? `
                  <button
                    type="button"
                    id="btn-edit-pajak"
                    class="mt-6 min-h-[44px] px-8 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
                  >
                    Ubah
                  </button>
                `
                : ''
            }
          </div>

          ${
            state.taxEditing
              ? `
                <form id="pajak-form" novalidate class="mt-8 pt-6 border-t border-line max-w-[440px] mx-auto space-y-4">
                  <div>
                    <label for="pajak-input" class="block text-[14px] font-semibold text-ink mb-2">
                      Persentase pajak <span class="text-danger">*</span>
                    </label>
                    <div class="relative flex items-center">
                      <input
                        id="pajak-input"
                        type="text"
                        inputmode="decimal"
                        value="${escapeHtml(state.taxInput)}"
                        placeholder="0 - 100"
                        class="w-full min-h-[44px] pl-3 pr-10 rounded-[8px] border ${
                          state.taxError
                            ? 'border-danger focus:border-danger focus:ring-danger/20'
                            : 'border-line focus:border-primary focus:ring-primary/20'
                        } bg-white text-[14px] text-ink font-semibold tabular-nums focus:outline-none focus:ring-2"
                      />
                      <span class="absolute right-3 text-[14px] font-semibold text-ink-muted select-none">%</span>
                    </div>
                    <p id="err-pajak" class="${
                      state.taxError ? '' : 'hidden'
                    } text-[12px] text-danger font-medium mt-1.5">${escapeHtml(state.taxError)}</p>
                  </div>

                  <div class="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      id="btn-cancel-pajak"
                      class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              `
              : ''
          }
        </div>

        <!-- Simulation Card (always updates live as percentage is typed) -->
        <div class="bg-white border border-line rounded-[12px] p-6">
          <div class="flex items-center gap-2 mb-4">
            <i data-lucide="calculator" class="w-5 h-5 text-primary" stroke-width="1.5"></i>
            <h2 class="text-[18px] font-semibold text-ink">Simulasi Perhitungan</h2>
          </div>

          <div class="bg-cream border border-line rounded-[8px] p-4 space-y-3">
            <div class="flex items-center justify-between text-[14px]">
              <span class="text-ink-muted font-medium">Subtotal</span>
              <span class="text-ink font-semibold tabular-nums">Rp100.000</span>
            </div>
            <div class="flex items-center justify-between text-[14px]">
              <span class="text-ink-muted font-medium">Pajak (<span id="sim-rate">${sim.rateLabel}</span>)</span>
              <span id="sim-pajak" class="text-ink font-semibold tabular-nums">${sim.taxText}</span>
            </div>
            <div class="pt-3 border-t border-line flex items-center justify-between">
              <span class="text-[14px] font-semibold text-ink">Total</span>
              <span id="sim-total" class="text-[18px] font-bold text-primary tabular-nums">${sim.totalText}</span>
            </div>
          </div>
        </div>
      </section>
    `;

    const editBtn = document.getElementById('btn-edit-pajak');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        state.taxEditing = true;
        state.taxInput = String(db.pajak);
        state.taxError = '';
        renderPajak();
        const inp = document.getElementById('pajak-input');
        if (inp) {
          inp.focus();
          inp.select();
        }
      });
    }

    const cancelBtn = document.getElementById('btn-cancel-pajak');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        state.taxEditing = false;
        state.taxInput = '';
        state.taxError = '';
        renderPajak();
      });
    }

    const pajakInput = document.getElementById('pajak-input');
    if (pajakInput) {
      pajakInput.addEventListener('input', (e) => {
        state.taxInput = e.target.value;
        state.taxError = '';
        clearFieldError(pajakInput, document.getElementById('err-pajak'));
        updateTaxSimulationDom(state.taxInput);
      });
    }

    const pajakForm = document.getElementById('pajak-form');
    if (pajakForm) {
      pajakForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const parsed = parseNumericInput(state.taxInput);
        const inp = document.getElementById('pajak-input');
        const err = document.getElementById('err-pajak');

        if (parsed.empty) {
          state.taxError = 'Persentase pajak wajib diisi';
          setFieldError(inp, err, state.taxError);
          return;
        }
        if (!parsed.valid) {
          state.taxError = 'Masukkan angka antara 0 sampai 100';
          setFieldError(inp, err, state.taxError);
          return;
        }
        if (parsed.value < 0) {
          state.taxError = 'Pajak tidak boleh kurang dari 0%';
          setFieldError(inp, err, state.taxError);
          return;
        }
        if (parsed.value > 100) {
          state.taxError = 'Pajak tidak boleh lebih dari 100%';
          setFieldError(inp, err, state.taxError);
          return;
        }

        db.pajak = parsed.value;
        saveKey(STORAGE_KEYS.pajak, db.pajak);
        state.taxEditing = false;
        state.taxInput = '';
        state.taxError = '';
        renderPajak();
        showToast('Pajak berhasil diubah');
      });
    }

    refreshIcons();
  }

  // --------------------------------------------------------------------------
  // 9. SINGLE MODALS (DELETE CONFIRMATION & DETAIL) — NEVER STACKED
  // --------------------------------------------------------------------------
  function openModal(modalConfig) {
    state.modal = modalConfig;
    renderModal();
  }

  function closeModal() {
    state.modal = null;
    modalRoot.dataset.openType = '';
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
    document.body.style.overflow = '';
  }

  function renderDeleteModal(entity, id) {
    let title = '';
    let description = '';
    let blockedReason = '';

    if (entity === 'menu') {
      const item = db.menu.find((m) => m.id === id);
      if (!item) return closeModal();
      title = 'Hapus menu ini?';
      description = `Menu "${item.nama}" akan dihapus permanen dan tidak bisa dikembalikan.`;
    } else if (entity === 'kategori') {
      const kat = getKategoriById(id);
      if (!kat) return closeModal();
      const menuCount = getMenusByKategori(kat.id).length;
      const subCount = getSubKategorisByKategori(kat.id).length;
      title = 'Hapus kategori ini?';
      description = `Kategori "${kat.nama}" akan dihapus permanen dan tidak bisa dikembalikan.`;
      if (menuCount > 0) {
        blockedReason = `Tidak bisa dihapus karena masih dipakai ${menuCount} menu`;
      } else if (subCount > 0) {
        blockedReason = `Tidak bisa dihapus karena masih memiliki ${subCount} sub kategori`;
      }
    } else if (entity === 'subkategori') {
      const sub = getSubKategoriById(id);
      if (!sub) return closeModal();
      const menuCount = getMenusBySubKategori(sub.id).length;
      title = 'Hapus sub kategori ini?';
      description = `Sub kategori "${sub.nama}" akan dihapus permanen dan tidak bisa dikembalikan.`;
      if (menuCount > 0) {
        blockedReason = `Tidak bisa dihapus karena masih dipakai ${menuCount} menu`;
      }
    } else if (entity === 'predikat') {
      const pred = getPredikatById(id);
      if (!pred) return closeModal();
      const menuCount = getMenusByPredikat(pred.id).length;
      title = 'Hapus predikat ini?';
      description = `Predikat "${pred.nama}" akan dihapus permanen dan tidak bisa dikembalikan.`;
      if (menuCount > 0) {
        blockedReason = `Tidak bisa dihapus karena masih dipakai ${menuCount} menu`;
      }
    }

    const isBlocked = Boolean(blockedReason);

    modalRoot.innerHTML = `
      <div class="fixed inset-0 bg-ink/50 flex items-center justify-center p-4" data-modal-backdrop="true">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          class="modal-enter bg-white border border-line rounded-[12px] w-full max-w-[440px] p-6 shadow-xl"
        >
          <h2 id="modal-title" class="text-[18px] font-semibold text-ink">${escapeHtml(title)}</h2>
          <p class="text-[14px] text-ink-muted mt-2 leading-relaxed">${escapeHtml(description)}</p>

          ${
            isBlocked
              ? `
                <div class="mt-4 p-3 rounded-[8px] bg-danger-bg border border-danger/30 text-danger text-[13px] font-semibold flex items-start gap-2">
                  <i data-lucide="alert-circle" class="w-4 h-4 shrink-0 mt-0.5" stroke-width="1.5"></i>
                  <span>${escapeHtml(blockedReason)}</span>
                </div>
              `
              : ''
          }

          <div class="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              data-modal-close="true"
              class="min-h-[44px] px-5 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              id="btn-confirm-delete"
              ${isBlocked ? 'disabled' : ''}
              class="min-h-[44px] px-5 rounded-[8px] text-[14px] font-semibold transition-colors ${
                isBlocked
                  ? 'bg-line text-ink-disabled cursor-not-allowed'
                  : 'bg-danger hover:bg-red-700 text-white'
              }"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    `;

    modalRoot.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const confirmBtn = document.getElementById('btn-confirm-delete');
    if (confirmBtn && !isBlocked) {
      confirmBtn.addEventListener('click', () => {
        executeDelete(entity, id);
      });
    }

    refreshIcons();
  }

  function executeDelete(entity, id) {
    let toastMsg = '';
    if (entity === 'menu') {
      db.menu = db.menu.filter((m) => m.id !== id);
      saveKey(STORAGE_KEYS.menu, db.menu);
      toastMsg = 'Menu berhasil dihapus';
    } else if (entity === 'kategori') {
      db.kategori = db.kategori.filter((k) => k.id !== id);
      saveKey(STORAGE_KEYS.kategori, db.kategori);
      toastMsg = 'Kategori berhasil dihapus';
    } else if (entity === 'subkategori') {
      db.subkategori = db.subkategori.filter((s) => s.id !== id);
      saveKey(STORAGE_KEYS.subkategori, db.subkategori);
      toastMsg = 'Sub kategori berhasil dihapus';
    } else if (entity === 'predikat') {
      db.predikat = db.predikat.filter((p) => p.id !== id);
      saveKey(STORAGE_KEYS.predikat, db.predikat);
      toastMsg = 'Predikat berhasil dihapus';
    }

    closeModal();
    render();
    if (toastMsg) showToast(toastMsg);
  }

  function renderDetailModal(entity, id) {
    let typeLabel = '';
    let title = '';
    let metaRows = [];
    let linkedMenus = [];

    if (entity === 'kategori') {
      const kat = getKategoriById(id);
      if (!kat) return closeModal();
      const subs = getSubKategorisByKategori(kat.id);
      linkedMenus = getMenusByKategori(kat.id);
      typeLabel = 'Detail Kategori';
      title = kat.nama;
      metaRows = [
        { label: 'Jenis', value: kat.jenis },
        { label: 'Jumlah Sub kategori', value: String(subs.length) },
        { label: 'Menu terkait', value: `${linkedMenus.length} menu` },
      ];
    } else if (entity === 'subkategori') {
      const sub = getSubKategoriById(id);
      if (!sub) return closeModal();
      const parent = getKategoriById(sub.kategoriId);
      linkedMenus = getMenusBySubKategori(sub.id);
      typeLabel = 'Detail Sub kategori';
      title = sub.nama;
      metaRows = [
        { label: 'Kategori induk', value: parent ? parent.nama : '—' },
        { label: 'Jenis', value: parent ? parent.jenis : '—' },
        { label: 'Menu terkait', value: `${linkedMenus.length} menu` },
      ];
    } else if (entity === 'predikat') {
      const pred = getPredikatById(id);
      if (!pred) return closeModal();
      linkedMenus = getMenusByPredikat(pred.id);
      typeLabel = 'Detail Predikat';
      title = pred.nama;
      metaRows = [{ label: 'Menu terkait', value: `${linkedMenus.length} menu` }];
    }

    modalRoot.innerHTML = `
      <div class="fixed inset-0 bg-ink/50 flex items-center justify-center p-4" data-modal-backdrop="true">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          class="modal-enter bg-white border border-line rounded-[12px] w-full max-w-[440px] p-6 shadow-xl"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted">${escapeHtml(typeLabel)}</div>
              <h2 id="modal-title" class="text-[18px] font-semibold text-ink mt-0.5">${escapeHtml(title)}</h2>
            </div>
            <button
              type="button"
              data-modal-close="true"
              aria-label="Tutup modal"
              class="min-w-[44px] min-h-[44px] -mt-2 -mr-2 rounded-[8px] text-ink-muted hover:text-ink hover:bg-cream flex items-center justify-center transition-colors"
            >
              <i data-lucide="x" class="w-5 h-5" stroke-width="1.5"></i>
            </button>
          </div>

          <div class="mt-4 grid grid-cols-1 gap-2 bg-cream border border-line rounded-[8px] p-4">
            ${metaRows
              .map(
                (r) => `
                  <div class="flex items-center justify-between text-[14px]">
                    <span class="text-ink-muted font-medium">${escapeHtml(r.label)}</span>
                    <span class="text-ink font-semibold">${escapeHtml(r.value)}</span>
                  </div>
                `
              )
              .join('')}
          </div>

          <div class="mt-6 flex items-center justify-end">
            <button
              type="button"
              data-modal-close="true"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    `;

    modalRoot.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    refreshIcons();
  }

  function renderMenuDetailModal(id) {
    const item = db.menu.find((m) => m.id === id);
    if (!item) return closeModal();

    const kat = getKategoriById(item.kategoriId);
    const sub = item.subKategoriId ? getSubKategoriById(item.subKategoriId) : null;
    const katPath = [item.jenis, kat?.nama, sub?.nama].filter(Boolean).join(' > ');

    const photoHtml = item.foto
      ? `<img src="${escapeHtml(item.foto)}" alt="${escapeHtml(item.nama)}" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" class="w-full h-full object-cover" /><div style="display:none" class="flex-col items-center justify-center text-ink-muted"><i data-lucide="image" class="w-8 h-8 mb-1.5" stroke-width="1.5"></i><span class="text-[12px] font-semibold uppercase tracking-wider">Foto Menu</span></div>`
      : `<div class="flex flex-col items-center justify-center text-ink-muted">
           <i data-lucide="image" class="w-8 h-8 mb-1.5" stroke-width="1.5"></i>
           <span class="text-[12px] font-semibold uppercase tracking-wider">Foto Menu</span>
         </div>`;

    modalRoot.innerHTML = `
      <div class="fixed inset-0 bg-ink/50 flex items-center justify-center p-4" data-modal-backdrop="true">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          class="modal-enter bg-white border border-line rounded-[12px] w-full max-w-[480px] p-6 shadow-xl"
        >
          <!-- Modal Header -->
          <div class="flex items-center justify-between gap-3 pb-4 border-b border-line">
            <h2 id="modal-title" class="text-[18px] font-semibold text-ink">Detail Menu</h2>
            <button
              type="button"
              data-modal-close="true"
              aria-label="Tutup modal"
              class="min-w-[44px] min-h-[44px] -mr-2 rounded-[8px] text-ink-muted hover:text-ink hover:bg-cream flex items-center justify-center transition-colors"
            >
              <i data-lucide="x" class="w-5 h-5" stroke-width="1.5"></i>
            </button>
          </div>

          <!-- Large Photo Area -->
          <div class="mt-4 h-[220px] rounded-[12px] border border-line bg-cream flex items-center justify-center overflow-hidden">
            ${photoHtml}
          </div>

          <!-- Name + Predicate Badge & Price -->
          <div class="mt-5">
            <div class="flex items-start justify-between gap-3">
              <h3 class="text-[20px] font-bold text-ink leading-snug">${escapeHtml(item.nama)}</h3>
              ${item.predikatId ? `<div class="shrink-0 mt-0.5">${renderPredikatBadge(item.predikatId)}</div>` : ''}
            </div>
            <div class="mt-1.5 text-[24px] font-bold text-primary tabular-nums">
              ${formatRupiah(item.harga)}
            </div>
          </div>

          <!-- Kategori -->
          <div class="mt-4 pt-4 border-t border-line">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted">Kategori</div>
            <div class="mt-1 text-[14px] font-medium text-ink">${escapeHtml(katPath)}</div>
          </div>

          <!-- Deskripsi -->
          <div class="mt-4 pt-4 border-t border-line">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted">Deskripsi</div>
            <div class="mt-1 text-[14px] text-ink leading-relaxed">
              ${
                item.deskripsi
                  ? escapeHtml(item.deskripsi)
                  : '<span class="text-ink-muted italic">Belum ada deskripsi.</span>'
              }
            </div>
          </div>

          <!-- Actions: Ubah & Hapus (replaces modal, never stacked) -->
          <div class="mt-6 pt-4 border-t border-line flex items-center justify-end gap-3">
            <button
              type="button"
              id="btn-detail-edit-menu"
              class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Ubah
            </button>
            <button
              type="button"
              id="btn-detail-delete-menu"
              class="min-h-[44px] px-6 rounded-[8px] bg-danger hover:bg-red-700 text-white text-[14px] font-semibold transition-colors"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    `;

    modalRoot.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    document.getElementById('btn-detail-edit-menu').addEventListener('click', () => {
      closeModal();
      openMenuForm(item.id);
    });

    document.getElementById('btn-detail-delete-menu').addEventListener('click', () => {
      openModal({ type: 'delete', entity: 'menu', id: item.id });
    });

    refreshIcons();
  }

  function renderModal() {
    if (!state.modal) {
      closeModal();
      return;
    }
    if (state.modal.type === 'delete') {
      renderDeleteModal(state.modal.entity, state.modal.id);
    } else if (state.modal.type === 'detail') {
      if (state.modal.entity === 'menu') {
        renderMenuDetailModal(state.modal.id);
      } else {
        renderDetailModal(state.modal.entity, state.modal.id);
      }
    } else if (state.modal.type === 'ow02-compare' || state.modal.type === 'ow03-compare') {
      renderCompareModal(state.modal.type);
    }
  }

  // --------------------------------------------------------------------------
  // 10. MASTER RENDER
  // --------------------------------------------------------------------------
  function isCompareResultActive() {
    return (
      state.mainTab === 'laporan' &&
      ((state.reportSubtab === 'keuntungan' && state.ow02.view === 'compare-result') ||
        (state.reportSubtab === 'tren' && state.ow03.view === 'compare-result'))
    );
  }

  function render() {
    if (headerEl) {
      headerEl.classList.toggle('hidden', isCompareResultActive());
    }
    updateSubtabBar();

    if (state.mainTab === 'laporan') {
      if (state.reportSubtab === 'keuntungan') {
        renderOW02();
      } else {
        renderOW03();
      }
      return;
    }

    if (state.subtab === 'menu') {
      if (state.view === 'menu-form') renderMenuForm();
      else renderDaftarMenu();
    } else if (state.subtab === 'kategori') {
      if (state.view === 'kategori-form') renderKategoriForm();
      else if (state.view === 'subkategori-form') renderSubKategoriForm();
      else if (state.view === 'predikat-form') renderPredikatForm();
      else renderKategoriPredikat();
    } else if (state.subtab === 'pajak') {
      renderPajak();
    }
  }

  // --------------------------------------------------------------------------
  // 11. EVENT DELEGATION
  // --------------------------------------------------------------------------
  maintabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.maintab;
      if (!target) return;
      state.popover = null;
      state.mainTab = target;
      if (target === 'laporan') {
        state.ow02.view = 'main';
        state.ow03.view = 'main';
      } else {
        state.view = 'list';
        state.editId = null;
        state.menuForm = null;
        state.taxEditing = false;
        state.taxError = '';
      }
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  });

  subtabNavEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.subtab-btn');
    if (!btn) return;
    const target = btn.dataset.subtab;
    state.popover = null;
    if (state.mainTab === 'laporan') {
      state.reportSubtab = target;
      state.ow02.view = 'main';
      state.ow03.view = 'main';
    } else {
      state.subtab = target;
      state.view = 'list';
      state.editId = null;
      state.menuForm = null;
      if (target !== 'pajak') {
        state.taxEditing = false;
        state.taxError = '';
      }
    }
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  mainEl.addEventListener('click', (e) => {
    // Handle OW02 & OW03 clicks when in Laporan tab
    if (state.mainTab === 'laporan') {
      handleReportClick(e);
      return;
    }

    // Daftar Menu: Add button
    if (e.target.closest('#btn-add-menu')) {
      openMenuForm(null);
      return;
    }

    // Daftar Menu: Jenis segmented tabs
    const jenisBtn = e.target.closest('[data-menu-jenis]');
    if (jenisBtn) {
      state.menuJenis = jenisBtn.dataset.menuJenis;
      state.menuKategoriId = 'semua';
      state.menuSubKategoriId = 'semua';
      renderDaftarMenu();
      return;
    }

    // Daftar Menu: Kategori filter chips
    const katChip = e.target.closest('[data-menu-kategori]');
    if (katChip) {
      state.menuKategoriId = katChip.dataset.menuKategori;
      state.menuSubKategoriId = 'semua';
      renderDaftarMenu();
      return;
    }

    // Daftar Menu: Subkategori filter chips
    const subChip = e.target.closest('[data-menu-subkategori]');
    if (subChip) {
      state.menuSubKategoriId = subChip.dataset.menuSubkategori;
      renderDaftarMenu();
      return;
    }

    // Daftar Menu row actions
    const detailMenuBtn = e.target.closest('[data-action="detail-menu"]');
    if (detailMenuBtn) {
      openModal({ type: 'detail', entity: 'menu', id: detailMenuBtn.dataset.id });
      return;
    }
    const editMenuBtn = e.target.closest('[data-action="edit-menu"]');
    if (editMenuBtn) {
      openMenuForm(editMenuBtn.dataset.id);
      return;
    }
    const delMenuBtn = e.target.closest('[data-action="delete-menu"]');
    if (delMenuBtn) {
      openModal({ type: 'delete', entity: 'menu', id: delMenuBtn.dataset.id });
      return;
    }

    // Kategori & Predikat: Add buttons
    if (e.target.closest('#btn-add-kategori')) {
      state.view = 'kategori-form';
      state.editId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (e.target.closest('#btn-add-subkategori')) {
      state.view = 'subkategori-form';
      state.editId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (e.target.closest('#btn-add-predikat')) {
      state.view = 'predikat-form';
      state.editId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // Kategori & Predikat: Segmented tabs
    const kpTabBtn = e.target.closest('[data-kp-tab]');
    if (kpTabBtn) {
      state.kpTab = kpTabBtn.dataset.kpTab;
      renderKategoriPredikat();
      return;
    }

    // Kategori & Predikat row actions
    const detailBtn = e.target.closest('[data-action="detail-entity"]');
    if (detailBtn) {
      openModal({ type: 'detail', entity: detailBtn.dataset.entity, id: detailBtn.dataset.id });
      return;
    }
    const editEntityBtn = e.target.closest('[data-action="edit-entity"]');
    if (editEntityBtn) {
      const entity = editEntityBtn.dataset.entity;
      state.editId = editEntityBtn.dataset.id;
      state.view = `${entity}-form`;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const delEntityBtn = e.target.closest('[data-action="delete-entity"]');
    if (delEntityBtn) {
      openModal({ type: 'delete', entity: delEntityBtn.dataset.entity, id: delEntityBtn.dataset.id });
      return;
    }
  });

  // Change events for dropdowns inside OW03
  mainEl.addEventListener('change', (e) => {
    if (state.mainTab !== 'laporan') return;
    handleReportChange(e);
  });

  // Click outside closes open period popover (handles both main page and inside modal)
  document.addEventListener('click', (e) => {
    if (!state.popover) return;
    if (e.target.closest('[data-popover-container]') || e.target.closest('[data-picker-trigger]')) {
      return;
    }
    const wasInModal = state.popover.slot && state.popover.slot.startsWith('modal-');
    state.popover = null;
    if (wasInModal && state.modal) {
      renderModal();
    } else {
      render();
    }
  });

  // Modal backdrop, close buttons, and compare modal interactions
  modalRoot.addEventListener('click', (e) => {
    if (state.modal && (state.modal.type === 'ow02-compare' || state.modal.type === 'ow03-compare')) {
      if (handleModalReportClick(e)) return;
    }
    if (e.target.closest('[data-modal-close="true"]') || e.target.dataset.modalBackdrop === 'true') {
      state.popover = null;
      closeModal();
    }
  });

  modalRoot.addEventListener('change', (e) => {
    if (state.modal && (state.modal.type === 'ow02-compare' || state.modal.type === 'ow03-compare')) {
      handleModalReportChange(e);
    }
  });

  // Keyboard Escape closes popover first, then modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.popover) {
        const wasInModal = state.popover.slot && state.popover.slot.startsWith('modal-');
        state.popover = null;
        if (wasInModal && state.modal) renderModal();
        else render();
      } else if (state.modal) {
        closeModal();
      }
    }
  });

  // ==========================================================================
  // 13. DATA TRANSAKSI DUMMY (SEEDED) & UTILITAS TANGGAL LOKAL
  // ==========================================================================
  const BULAN_FULL = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const BULAN_SHORT = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];
  const HARI_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const HARI_FULL = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const HARI_CAL_HEADER = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  const PROFIT_MARGIN = 0.4; // Keuntungan = 40% dari total penjualan (asumsi dummy)
  const DATA_START_YEAR = 2025;

  function getToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toISODate(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function parseISODate(str) {
    if (!str || typeof str !== 'string') return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }

  function diffDaysInclusive(start, end) {
    const msPerDay = 86400000;
    const a = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    const b = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
    return Math.round((b - a) / msPerDay) + 1;
  }

  function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  // Monday = start of week, Sunday = end of week
  function getWeekStart(d) {
    const day = d.getDay(); // 0=Min, 1=Sen, ...
    const diff = day === 0 ? -6 : 1 - day;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + diff);
  }

  function getWeekEnd(weekStart) {
    return addDays(weekStart, 6);
  }

  function compareDate(a, b) {
    const ta = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
    const tb = new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
    return ta === tb ? 0 : ta < tb ? -1 : 1;
  }

  function formatRupiahSpaced(amount) {
    const num = Math.round(Number(amount) || 0);
    const sign = num < 0 ? '-' : '';
    return `${sign}Rp ${Math.abs(num).toLocaleString('id-ID')}`;
  }

  function formatShortRupiah(amount, withPrefix = false) {
    const val = Math.max(0, Number(amount) || 0);
    const prefix = withPrefix ? 'Rp ' : '';
    if (val === 0) return withPrefix ? 'Rp 0' : '0';
    if (val >= 1_000_000) {
      const jt = val / 1_000_000;
      const formatted = jt >= 100 ? Math.round(jt).toString() : jt.toFixed(1).replace(/\.0$/, '').replace('.', ',');
      return `${prefix}${formatted} jt`;
    }
    if (val >= 1_000) {
      const rb = val / 1_000;
      const formatted = rb >= 100 ? Math.round(rb).toString() : rb.toFixed(1).replace(/\.0$/, '').replace('.', ',');
      return `${prefix}${formatted} rb`;
    }
    return `${prefix}${Math.round(val).toLocaleString('id-ID')}`;
  }

  function formatDecimalID(val, digits = 1) {
    const num = Number(val) || 0;
    return num.toFixed(digits).replace(/\.0+$/, '').replace('.', ',');
  }

  function formatRangeShort(start, end) {
    const sDay = start.getDate();
    const eDay = end.getDate();
    const sMon = BULAN_SHORT[start.getMonth()];
    const eMon = BULAN_SHORT[end.getMonth()];
    const sYr = start.getFullYear();
    const eYr = end.getFullYear();
    if (sYr === eYr && start.getMonth() === end.getMonth()) {
      return `${sDay} ${sMon} – ${eDay} ${eMon} ${eYr}`;
    }
    if (sYr === eYr) {
      return `${sDay} ${sMon} – ${eDay} ${eMon} ${eYr}`;
    }
    return `${sDay} ${sMon} ${sYr} – ${eDay} ${eMon} ${eYr}`;
  }

  function formatRangeWithDayNames(start, end) {
    const sName = HARI_FULL[start.getDay()];
    const eName = HARI_FULL[end.getDay()];
    const sStr = `${start.getDate()} ${BULAN_SHORT[start.getMonth()]}`;
    const eStr = `${end.getDate()} ${BULAN_SHORT[end.getMonth()]} ${end.getFullYear()}`;
    if (start.getFullYear() !== end.getFullYear()) {
      return `${sName}, ${sStr} ${start.getFullYear()} – ${eName}, ${eStr}`;
    }
    return `${sName}, ${sStr} – ${eName}, ${eStr}`;
  }

  function formatDayMonthSlash(d) {
    return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`;
  }

  function formatDateDMY(isoOrDate) {
    const d = typeof isoOrDate === 'string' ? parseISODate(isoOrDate) : isoOrDate;
    if (!d) return '';
    return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  function getActiveMenus() {
    if (Array.isArray(db.menu) && db.menu.length > 0) return db.menu;
    return SEED_MENU;
  }

  // Deterministic seeded PRNG (Mulberry32)
  function hashSeed(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  function getMenuBaseVolume(menu, idx) {
    const name = (menu.nama || '').toLowerCase();
    const rng = hashSeed(menu.id || `m-${idx}`);
    if (menu.predikatId === 'pred-signature' || name.includes('es kopi desa')) {
      return 22;
    }
    if (menu.predikatId === 'pred-bestseller') {
      return 11 + Math.round(rng() * 5);
    }
    return 2 + Math.round(rng() * 6);
  }

  function generateSeedTransactions(menus) {
    const today = getToday();
    const start = new Date(DATA_START_YEAR, 0, 1);
    const list = [];
    const dowFactor = [1.28, 0.84, 0.88, 0.96, 1.02, 1.2, 1.38]; // Min..Sab
    const monthFactor = [0.92, 0.96, 1.08, 1.02, 1.12, 1.04, 0.98, 1.14, 1.01, 1.06, 1.16, 1.22];

    for (let d = new Date(start); compareDate(d, today) <= 0; d = addDays(d, 1)) {
      const iso = toISODate(d);
      const yrFactor = d.getFullYear() === 2025 ? 0.93 : 1.04 + (d.getMonth() / 12) * 0.08;
      const mFactor = monthFactor[d.getMonth()];
      const wFactor = dowFactor[d.getDay()];
      // Gentle mid-month peak wave so weekly breakdown inside a month is clearly shaped
      const domWave = 0.88 + Math.sin(((d.getDate() - 1) / 30) * Math.PI) * 0.28;

      menus.forEach((menu, idx) => {
        const rng = hashSeed(`kd-${iso}-${menu.id}`);
        const base = getMenuBaseVolume(menu, idx);
        const jitter = 0.78 + rng() * 0.44;
        const qty = Math.max(1, Math.round(base * yrFactor * mFactor * wFactor * domWave * jitter));
        const harga = Number(menu.harga) || 18000;
        list.push({
          tanggal: iso,
          menuId: menu.id,
          qty,
          total: qty * harga,
        });
      });
    }
    return list;
  }

  function loadTransaksi() {
    const menus = getActiveMenus();
    if (!didUpgradeSeed) {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.transaksi);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const normalized = parsed.map((t) => ({
              tanggal: t.tanggal,
              menuId: t.menuId || t.idMenu || t.id_menu,
              qty: Number(t.qty) || 0,
              total: Number(t.total) || 0,
            }));
            const seenMenuIds = new Set(normalized.map((t) => t.menuId));
            const hasAllMenus = menus.every((m) => seenMenuIds.has(m.id));
            if (hasAllMenus) {
              return normalized;
            }
          }
        }
      } catch {
        // fall through to seed
      }
    }
    const generated = generateSeedTransactions(menus);
    try {
      localStorage.setItem(STORAGE_KEYS.transaksi, JSON.stringify(generated));
    } catch {
      // Ignore quota errors on restricted environments
    }
    return generated;
  }

  // Initialize transaction store & fast lookup indexes
  db.transaksi = loadTransaksi();
  const txByDate = new Map(); // iso -> { total, profit, qty }
  const txByDateMenu = new Map(); // `${iso}|${menuId}` -> { total, qty }
  const txByMenu = new Map(); // menuId -> total qty across all time

  (function buildTxIndex() {
    txByDate.clear();
    txByDateMenu.clear();
    txByMenu.clear();
    for (let i = 0; i < db.transaksi.length; i++) {
      const t = db.transaksi[i];
      if (!t.tanggal) continue;
      const curD = txByDate.get(t.tanggal) || { total: 0, profit: 0, qty: 0 };
      const profit = Math.round(t.total * PROFIT_MARGIN);
      curD.total += t.total;
      curD.profit += profit;
      curD.qty += t.qty;
      txByDate.set(t.tanggal, curD);

      const dmKey = `${t.tanggal}|${t.menuId}`;
      const curDM = txByDateMenu.get(dmKey) || { total: 0, qty: 0 };
      curDM.total += t.total;
      curDM.qty += t.qty;
      txByDateMenu.set(dmKey, curDM);

      txByMenu.set(t.menuId, (txByMenu.get(t.menuId) || 0) + t.qty);
    }
  })();

  function getAvailableYears() {
    const today = getToday();
    const years = new Set();
    for (let y = DATA_START_YEAR; y <= today.getFullYear(); y++) {
      years.add(y);
    }
    txByDate.forEach((_, iso) => {
      const y = Number(iso.slice(0, 4));
      if (y >= 2000 && y <= today.getFullYear()) years.add(y);
    });
    return Array.from(years).sort((a, b) => a - b);
  }

  function sumProfitRange(start, end) {
    const today = getToday();
    const effectiveEnd = compareDate(end, today) > 0 ? today : end;
    if (compareDate(start, effectiveEnd) > 0) return { profit: 0, total: 0, days: 0 };
    let profit = 0;
    let total = 0;
    let days = 0;
    for (let d = new Date(start); compareDate(d, effectiveEnd) <= 0; d = addDays(d, 1)) {
      const rec = txByDate.get(toISODate(d));
      if (rec) {
        profit += rec.profit;
        total += rec.total;
      }
      days += 1;
    }
    return { profit, total, days };
  }

  function sumMenuRange(menuId, start, end) {
    const today = getToday();
    const effectiveEnd = compareDate(end, today) > 0 ? today : end;
    if (compareDate(start, effectiveEnd) > 0) return { qty: 0, total: 0, days: 0 };
    let qty = 0;
    let total = 0;
    let days = 0;
    for (let d = new Date(start); compareDate(d, effectiveEnd) <= 0; d = addDays(d, 1)) {
      const rec = txByDateMenu.get(`${toISODate(d)}|${menuId}`);
      if (rec) {
        qty += rec.qty;
        total += rec.total;
      }
      days += 1;
    }
    return { qty, total, days };
  }

  // Default periods helper
  function getDefaultPeriod(type) {
    const today = getToday();
    if (type === 'mingguan') {
      const ws = getWeekStart(today);
      const we = getWeekEnd(ws);
      return { type: 'mingguan', start: toISODate(ws), end: toISODate(we) };
    }
    if (type === 'bulanan') {
      return { type: 'bulanan', year: today.getFullYear(), month: today.getMonth() };
    }
    if (type === 'tahunan') {
      return { type: 'tahunan', year: today.getFullYear() };
    }
    if (type === 'kustom') {
      const start = addDays(today, -6);
      return { type: 'kustom', start: toISODate(start), end: toISODate(today) };
    }
    return null;
  }

  function getPreviousPeriod(period) {
    if (!period) return getDefaultPeriod('mingguan');
    if (period.type === 'mingguan') {
      const s = parseISODate(period.start);
      if (!s) return getDefaultPeriod('mingguan');
      const ps = addDays(s, -7);
      const pe = addDays(ps, 6);
      return { type: 'mingguan', start: toISODate(ps), end: toISODate(pe) };
    }
    if (period.type === 'bulanan') {
      let y = period.year;
      let m = period.month - 1;
      if (m < 0) {
        m = 11;
        y -= 1;
      }
      if (y < DATA_START_YEAR) {
        return { type: 'bulanan', year: period.year, month: period.month };
      }
      return { type: 'bulanan', year: y, month: m };
    }
    if (period.type === 'tahunan') {
      const py = Math.max(DATA_START_YEAR, period.year - 1);
      return { type: 'tahunan', year: py };
    }
    if (period.type === 'kustom') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      if (!s || !e) return getDefaultPeriod('kustom');
      const len = Math.max(1, diffDaysInclusive(s, e));
      const pe = addDays(s, -1);
      const ps = addDays(pe, -(len - 1));
      const minDate = new Date(DATA_START_YEAR, 0, 1);
      if (compareDate(ps, minDate) < 0) {
        return { type: 'kustom', start: toISODate(s), end: toISODate(e) };
      }
      return { type: 'kustom', start: toISODate(ps), end: toISODate(pe) };
    }
    return getDefaultPeriod(period.type);
  }

  function clonePeriod(p) {
    return p ? JSON.parse(JSON.stringify(p)) : null;
  }

  function isCurrentRunningMonth(period) {
    if (!period || period.type !== 'bulanan') return false;
    const today = getToday();
    return period.year === today.getFullYear() && period.month === today.getMonth();
  }

  function isCurrentRunningWeek(period) {
    if (!period || period.type !== 'mingguan') return false;
    const today = getToday();
    const s = parseISODate(period.start);
    const e = parseISODate(period.end);
    return s && e && compareDate(today, s) >= 0 && compareDate(today, e) <= 0;
  }

  function getPeriodRunningNote(period) {
    const today = getToday();
    if (!period) return '';
    if (isCurrentRunningMonth(period)) {
      return `${BULAN_FULL[period.month]} baru berjalan ${today.getDate()} hari.`;
    }
    if (isCurrentRunningWeek(period)) {
      const s = parseISODate(period.start);
      const elapsed = diffDaysInclusive(s, today);
      return `Minggu ini baru berjalan ${elapsed} hari.`;
    }
    return '';
  }

  function formatPeriodLabel(period) {
    if (!period) return '';
    if (period.type === 'mingguan') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      return s && e ? formatRangeShort(s, e) : '';
    }
    if (period.type === 'bulanan') {
      return `${BULAN_FULL[period.month]} ${period.year}`;
    }
    if (period.type === 'tahunan') {
      return String(period.year);
    }
    if (period.type === 'kustom') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      return s && e ? formatRangeShort(s, e) : '';
    }
    return '';
  }

  function formatPeriodShortTag(period) {
    if (!period) return '';
    if (period.type === 'bulanan') return BULAN_SHORT[period.month];
    if (period.type === 'tahunan') return String(period.year);
    if (period.type === 'mingguan') {
      const s = parseISODate(period.start);
      return s ? `${s.getDate()} ${BULAN_SHORT[s.getMonth()]}` : 'P';
    }
    if (period.type === 'kustom') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      return s && e ? `${s.getDate()}/${s.getMonth() + 1}–${e.getDate()}/${e.getMonth() + 1}` : 'P';
    }
    return '';
  }

  function getPeriodDateBounds(period) {
    if (!period) return null;
    if (period.type === 'mingguan' || period.type === 'kustom') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      if (!s || !e) return null;
      return { start: s, end: e };
    }
    if (period.type === 'bulanan') {
      const s = new Date(period.year, period.month, 1);
      const e = new Date(period.year, period.month, getDaysInMonth(period.year, period.month));
      return { start: s, end: e };
    }
    if (period.type === 'tahunan') {
      return { start: new Date(period.year, 0, 1), end: new Date(period.year, 11, 31) };
    }
    return null;
  }

  // Monthly week buckets (Minggu 1..4, plus Minggu 5 only when month has >= 29 days)
  function getMonthWeekBuckets(year, month) {
    const lastDay = getDaysInMonth(year, month);
    const monShort = BULAN_SHORT[month];
    const buckets = [
      { key: 'w1', labelTop: 'Minggu 1', labelSub: `1–7 ${monShort}`, startDay: 1, endDay: 7 },
      { key: 'w2', labelTop: 'Minggu 2', labelSub: `8–14 ${monShort}`, startDay: 8, endDay: 14 },
      { key: 'w3', labelTop: 'Minggu 3', labelSub: `15–21 ${monShort}`, startDay: 15, endDay: 21 },
      { key: 'w4', labelTop: 'Minggu 4', labelSub: `22–28 ${monShort}`, startDay: 22, endDay: 28 },
    ];
    if (lastDay >= 29) {
      buckets.push({
        key: 'w5',
        labelTop: 'Minggu 5',
        labelSub: `29–${lastDay} ${monShort}`,
        startDay: 29,
        endDay: lastDay,
      });
    }
    return buckets.map((b) => ({
      ...b,
      start: new Date(year, month, b.startDay),
      end: new Date(year, month, b.endDay),
    }));
  }

  // Build single-period series (metric: 'profit' | 'qty')
  function buildSeries(period, metric, menuId = null) {
    const today = getToday();
    const isProfit = metric === 'profit';
    const sumFn = (s, e) => (isProfit ? sumProfitRange(s, e) : sumMenuRange(menuId, s, e));

    const points = [];
    let totalValue = 0;
    let totalSalesRp = 0;
    let totalDays = 0;

    if (period.type === 'mingguan') {
      const ws = parseISODate(period.start);
      for (let i = 0; i < 7; i++) {
        const d = addDays(ws, i);
        const isFuture = compareDate(d, today) > 0;
        const agg = isFuture ? null : sumFn(d, d);
        const val = isFuture ? null : isProfit ? agg.profit : agg.qty;
        if (!isFuture) {
          totalValue += val;
          totalSalesRp += agg.total;
          totalDays += 1;
        }
        points.push({
          labelTop: HARI_SHORT[d.getDay()],
          labelSub: formatDayMonthSlash(d),
          value: val,
          missingNote: isFuture ? 'belum ada' : '',
        });
      }
    } else if (period.type === 'bulanan') {
      const buckets = getMonthWeekBuckets(period.year, period.month);
      buckets.forEach((b) => {
        const isFuture = compareDate(b.start, today) > 0;
        const agg = isFuture ? null : sumFn(b.start, b.end);
        const val = isFuture ? null : isProfit ? agg.profit : agg.qty;
        if (!isFuture) {
          totalValue += val;
          totalSalesRp += agg.total;
          totalDays += agg.days;
        }
        points.push({
          labelTop: b.labelTop,
          labelSub: b.labelSub,
          value: val,
          missingNote: isFuture ? 'belum ada' : '',
        });
      });
    } else if (period.type === 'tahunan') {
      for (let m = 0; m < 12; m++) {
        const s = new Date(period.year, m, 1);
        const e = new Date(period.year, m, getDaysInMonth(period.year, m));
        const isFuture = compareDate(s, today) > 0;
        const agg = isFuture ? null : sumFn(s, e);
        const val = isFuture ? null : isProfit ? agg.profit : agg.qty;
        if (!isFuture) {
          totalValue += val;
          totalSalesRp += agg.total;
          totalDays += agg.days;
        }
        points.push({
          labelTop: BULAN_SHORT[m],
          labelSub: String(period.year),
          value: val,
          missingNote: isFuture ? 'belum ada' : '',
        });
      }
    } else if (period.type === 'kustom') {
      const s = parseISODate(period.start);
      const e = parseISODate(period.end);
      const len = diffDaysInclusive(s, e);
      if (len > 14) {
        let idx = 1;
        for (let cur = new Date(s); compareDate(cur, e) <= 0; cur = addDays(cur, 7)) {
          const endW = compareDate(addDays(cur, 6), e) > 0 ? e : addDays(cur, 6);
          const agg = sumFn(cur, endW);
          const val = isProfit ? agg.profit : agg.qty;
          totalValue += val;
          totalSalesRp += agg.total;
          totalDays += agg.days;
          points.push({
            labelTop: `Minggu ${idx}`,
            labelSub: `${cur.getDate()}–${endW.getDate()} ${BULAN_SHORT[endW.getMonth()]}`,
            value: val,
            missingNote: '',
          });
          idx += 1;
        }
      } else {
        for (let d = new Date(s); compareDate(d, e) <= 0; d = addDays(d, 1)) {
          const agg = sumFn(d, d);
          const val = isProfit ? agg.profit : agg.qty;
          totalValue += val;
          totalSalesRp += agg.total;
          totalDays += 1;
          points.push({
            labelTop: HARI_SHORT[d.getDay()],
            labelSub: formatDayMonthSlash(d),
            value: val,
            missingNote: '',
          });
        }
      }
    }

    // Find peak index among non-null values
    let peakIdx = -1;
    let peakVal = -Infinity;
    points.forEach((p, idx) => {
      if (p.value !== null && p.value > peakVal) {
        peakVal = p.value;
        peakIdx = idx;
      }
    });
    if (peakVal <= 0) peakIdx = -1;

    return {
      points,
      peakIdx,
      totalValue,
      totalSalesRp,
      totalDays,
      avgPerDay: totalDays > 0 ? totalValue / totalDays : 0,
      avgSalesRpPerDay: totalDays > 0 ? totalSalesRp / totalDays : 0,
    };
  }

  // Generic aligned dual comparison series (supports profit or menu qty, same or different periods)
  function buildDualComparison(metric, p1, p2, menu1Id = null, menu2Id = null) {
    const today = getToday();
    const isProfit = metric === 'profit';
    const s1 = buildSeries(p1, metric, menu1Id);
    const s2 = buildSeries(p2, metric, menu2Id);
    const tag1 = formatPeriodShortTag(p1);
    const tag2 = formatPeriodShortTag(p2);
    const sameDates =
      p1.type === p2.type &&
      p1.start === p2.start &&
      p1.end === p2.end &&
      p1.year === p2.year &&
      p1.month === p2.month;

    const sum1 = (s, e) => (isProfit ? sumProfitRange(s, e) : sumMenuRange(menu1Id, s, e));
    const sum2 = (s, e) => (isProfit ? sumProfitRange(s, e) : sumMenuRange(menu2Id, s, e));

    const rows = [];
    if (p1.type === 'mingguan' && p2.type === 'mingguan') {
      for (let i = 0; i < 7; i++) {
        const d1 = addDays(parseISODate(p1.start), i);
        const d2 = addDays(parseISODate(p2.start), i);
        rows.push({
          labelTop: HARI_SHORT[d1.getDay()],
          labelSub: sameDates
            ? formatDayMonthSlash(d1)
            : `${formatDayMonthSlash(d1)} | ${formatDayMonthSlash(d2)}`,
          v1: s1.points[i]?.value ?? null,
          v2: s2.points[i]?.value ?? null,
          miss1: s1.points[i]?.value === null ? `${tag1}: belum` : '',
          miss2: s2.points[i]?.value === null ? (sameDates ? '' : `${tag2}: belum`) : '',
        });
      }
    } else if (p1.type === 'bulanan' && p2.type === 'bulanan') {
      const hasW5 =
        getDaysInMonth(p1.year, p1.month) >= 29 || getDaysInMonth(p2.year, p2.month) >= 29;
      const count = hasW5 ? 5 : 4;
      const ranges = ['Tgl 1–7', 'Tgl 8–14', 'Tgl 15–21', 'Tgl 22–28', 'Tgl 29–akhir'];
      for (let i = 0; i < count; i++) {
        const p1Pt = s1.points[i];
        const p2Pt = s2.points[i];
        const isW5 = i === 4;
        let miss1 = '';
        let miss2 = '';
        if (!p1Pt && isW5) miss1 = `${tag1}: tidak ada`;
        else if (p1Pt && p1Pt.value === null) miss1 = `${tag1}: belum ada`;
        if (!p2Pt && isW5) miss2 = `${tag2}: tidak ada`;
        else if (p2Pt && p2Pt.value === null) miss2 = sameDates ? '' : `${tag2}: belum ada`;
        rows.push({
          labelTop: `Minggu ${i + 1}`,
          labelSub: sameDates && p1Pt ? p1Pt.labelSub : ranges[i],
          v1: p1Pt ? p1Pt.value : null,
          v2: p2Pt ? p2Pt.value : null,
          miss1,
          miss2,
        });
      }
    } else if (p1.type === 'tahunan' && p2.type === 'tahunan') {
      for (let m = 0; m < 12; m++) {
        const v1 = s1.points[m]?.value ?? null;
        const v2 = s2.points[m]?.value ?? null;
        rows.push({
          labelTop: BULAN_SHORT[m],
          labelSub: '',
          v1,
          v2,
          miss1: v1 === null ? `${p1.year}: belum` : '',
          miss2: v2 === null ? (sameDates ? '' : `${p2.year}: belum`) : '',
        });
      }
    } else {
      const b1 = getPeriodDateBounds(p1);
      const b2 = getPeriodDateBounds(p2);
      const len1 = diffDaysInclusive(b1.start, b1.end);
      const len2 = diffDaysInclusive(b2.start, b2.end);
      const groupByWeek = Math.max(len1, len2) > 14;

      const buildKustomBuckets = (bounds, sumFn) => {
        const out = [];
        if (groupByWeek) {
          let idx = 1;
          for (let cur = new Date(bounds.start); compareDate(cur, bounds.end) <= 0; cur = addDays(cur, 7)) {
            const endW = compareDate(addDays(cur, 6), bounds.end) > 0 ? bounds.end : addDays(cur, 6);
            const agg = compareDate(cur, today) > 0 ? null : sumFn(cur, endW);
            out.push({
              labelTop: `Minggu ${idx}`,
              labelSub: `${cur.getDate()}–${endW.getDate()} ${BULAN_SHORT[endW.getMonth()]}`,
              value: agg ? (isProfit ? agg.profit : agg.qty) : null,
            });
            idx += 1;
          }
        } else {
          let idx = 1;
          for (let d = new Date(bounds.start); compareDate(d, bounds.end) <= 0; d = addDays(d, 1)) {
            const agg = compareDate(d, today) > 0 ? null : sumFn(d, d);
            out.push({
              labelTop: sameDates ? HARI_SHORT[d.getDay()] : `Hari ${idx}`,
              labelSub: sameDates ? formatDayMonthSlash(d) : '',
              value: agg ? (isProfit ? agg.profit : agg.qty) : null,
            });
            idx += 1;
          }
        }
        return out;
      };

      const kb1 = buildKustomBuckets(b1, sum1);
      const kb2 = buildKustomBuckets(b2, sum2);
      const maxLen = Math.max(kb1.length, kb2.length);
      for (let i = 0; i < maxLen; i++) {
        const pt1 = kb1[i];
        const pt2 = kb2[i];
        rows.push({
          labelTop: pt1 ? pt1.labelTop : pt2.labelTop,
          labelSub: sameDates && pt1 ? pt1.labelSub : groupByWeek ? `Ke-${i + 1}` : '',
          v1: pt1 ? pt1.value : null,
          v2: pt2 ? pt2.value : null,
          miss1: !pt1 ? 'P1: tidak ada' : '',
          miss2: !pt2 ? 'P2: tidak ada' : '',
        });
      }
    }

    let peakIdx = -1;
    let peakVal = -Infinity;
    rows.forEach((r, idx) => {
      const m = Math.max(r.v1 ?? -Infinity, r.v2 ?? -Infinity);
      if (m > peakVal) {
        peakVal = m;
        peakIdx = idx;
      }
    });
    if (peakVal <= 0) peakIdx = -1;

    return { rows, peakIdx, s1, s2 };
  }

  function buildDualPeriodComparison(p1, p2) {
    return buildDualComparison('profit', p1, p2);
  }

  // ==========================================================================
  // 14. KOMPONEN POPOVER PEMILIH PERIODE
  // ==========================================================================
  function openPopover(slot, type, currentPeriod, align = 'left') {
    if (
      state.popover &&
      state.popover.slot === slot &&
      state.popover.type === type
    ) {
      state.popover = null;
      render();
      return;
    }

    const today = getToday();
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let draftStart = null;
    let draftEnd = null;
    let draftYear = today.getFullYear();
    let draftMonth = today.getMonth();

    if (currentPeriod) {
      if (currentPeriod.type === 'mingguan' && currentPeriod.start) {
        const s = parseISODate(currentPeriod.start);
        if (s) {
          viewYear = s.getFullYear();
          viewMonth = s.getMonth();
          draftStart = currentPeriod.start;
          draftEnd = currentPeriod.end;
        }
      } else if (currentPeriod.type === 'bulanan') {
        viewYear = currentPeriod.year;
        draftYear = currentPeriod.year;
        draftMonth = currentPeriod.month;
      } else if (currentPeriod.type === 'tahunan') {
        draftYear = currentPeriod.year;
      } else if (currentPeriod.type === 'kustom' && currentPeriod.start) {
        const s = parseISODate(currentPeriod.start);
        if (s) {
          viewYear = s.getFullYear();
          viewMonth = s.getMonth();
        }
        draftStart = currentPeriod.start;
        draftEnd = currentPeriod.end || null;
      }
    }

    state.popover = {
      slot,
      type,
      align,
      viewYear,
      viewMonth,
      draftStart,
      draftEnd,
      draftYear,
      draftMonth,
      error: '',
      justOpened: true,
    };
    render();
  }

  function renderCalendarGridWeeks(viewYear, viewMonth, selectedStartIso, selectedEndIso, mode) {
    const today = getToday();
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const gridStart = getWeekStart(firstOfMonth);
    // Always render 6 fixed week rows so calendar height never jumps between months
    const gridEnd = addDays(gridStart, 41);

    const selStart = selectedStartIso ? parseISODate(selectedStartIso) : null;
    const selEnd = selectedEndIso ? parseISODate(selectedEndIso) : null;
    const hasValidRange = selStart && selEnd && compareDate(selStart, selEnd) <= 0;

    const weeks = [];
    for (let w = new Date(gridStart); compareDate(w, gridEnd) <= 0; w = addDays(w, 7)) {
      const wEnd = getWeekEnd(w);
      const isWeekSelected =
        mode === 'mingguan' &&
        selStart &&
        compareDate(w, selStart) === 0;
      const isWeekFuture = mode === 'mingguan' && compareDate(w, today) > 0;

      const dayCells = [];
      for (let i = 0; i < 7; i++) {
        const d = addDays(w, i);
        const iso = toISODate(d);
        const inMonth = d.getMonth() === viewMonth;
        const isToday = compareDate(d, today) === 0;
        const isFutureDay = compareDate(d, today) > 0;

        if (mode === 'mingguan') {
          dayCells.push(`
            <button
              type="button"
              ${isWeekFuture ? 'disabled' : `data-cal-week="${iso}"`}
              class="h-10 w-full flex items-center justify-center text-[13px] font-medium transition-colors ${
                isWeekSelected
                  ? 'text-white font-semibold'
                  : isWeekFuture
                    ? 'text-ink-disabled cursor-not-allowed'
                    : inMonth
                      ? 'text-ink hover:bg-primary/10'
                      : 'text-ink-disabled hover:bg-primary/10'
              } ${i === 0 ? 'rounded-l-full' : ''} ${i === 6 ? 'rounded-r-full' : ''}"
            >
              <span class="${isToday && !isWeekSelected ? 'underline decoration-primary decoration-2 underline-offset-2 font-bold' : ''}">${d.getDate()}</span>
            </button>
          `);
        } else {
          // Kustom date range mode (allows selecting dates freely to test validation)
          const isStart = selStart && compareDate(d, selStart) === 0;
          const isEnd = selEnd && compareDate(d, selEnd) === 0;
          const inBetween =
            hasValidRange && compareDate(d, selStart) > 0 && compareDate(d, selEnd) < 0;
          const isInvalidEndpoint = (isStart && isFutureDay) || (isEnd && isFutureDay);

          let cellBg = '';
          if (isStart && isEnd) cellBg = 'bg-primary text-white rounded-full font-semibold';
          else if (isStart && hasValidRange) cellBg = 'bg-primary text-white rounded-l-full font-semibold';
          else if (isEnd && hasValidRange) cellBg = 'bg-primary text-white rounded-r-full font-semibold';
          else if (isStart || isEnd) cellBg = `${isInvalidEndpoint ? 'bg-danger' : 'bg-primary'} text-white rounded-full font-semibold`;
          else if (inBetween) cellBg = 'bg-[#E8F5EE] text-primary font-semibold';
          else if (isFutureDay) cellBg = 'text-ink-disabled hover:bg-cream';
          else if (inMonth) cellBg = 'text-ink hover:bg-cream rounded-full';
          else cellBg = 'text-ink-disabled hover:bg-cream rounded-full';

          dayCells.push(`
            <button
              type="button"
              data-cal-day="${iso}"
              class="h-10 w-full flex items-center justify-center text-[13px] transition-colors ${cellBg}"
            >
              <span class="${isToday && !isStart && !isEnd ? 'underline decoration-primary decoration-2 underline-offset-2 font-bold' : ''}">${d.getDate()}</span>
            </button>
          `);
        }
      }

      if (mode === 'mingguan') {
        weeks.push(`
          <div class="grid grid-cols-7 rounded-full transition-colors ${
            isWeekSelected
              ? 'bg-primary text-white'
              : isWeekFuture
                ? 'opacity-60'
                : 'hover:bg-primary/5'
          }" data-week-row="${toISODate(w)}">
            ${dayCells.join('')}
          </div>
        `);
      } else {
        weeks.push(`<div class="grid grid-cols-7">${dayCells.join('')}</div>`);
      }
    }

    return weeks.join('');
  }

  function renderPopoverHtml(slot) {
    const p = state.popover;
    if (!p || p.slot !== slot) return '';

    const today = getToday();
    const posClass = p.align === 'right' ? 'right-0' : 'left-0';
    const animClass = p.justOpened ? 'popover-enter' : '';
    p.justOpened = false;

    if (p.type === 'mingguan') {
      const selStart = p.draftStart ? parseISODate(p.draftStart) : null;
      const selEnd = p.draftEnd ? parseISODate(p.draftEnd) : null;
      const canNext =
        p.viewYear < today.getFullYear() ||
        (p.viewYear === today.getFullYear() && p.viewMonth < today.getMonth());
      const canPrev = p.viewYear > DATA_START_YEAR || p.viewMonth > 0;

      const footerText =
        selStart && selEnd
          ? `Terpilih: ${formatRangeWithDayNames(selStart, selEnd)}`
          : 'Pilih salah satu tanggal pada minggu yang diinginkan.';

      return `
        <div
          data-popover-container="true"
          class="${animClass} absolute ${posClass} top-[calc(100%+8px)] z-40 w-[336px] max-w-[92vw] bg-white border border-line rounded-[12px] shadow-xl p-4"
        >
          <div class="flex items-center justify-between mb-3">
            <button
              type="button"
              data-cal-nav="prev"
              ${canPrev ? '' : 'disabled'}
              aria-label="Bulan sebelumnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canPrev ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-left" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
            <div class="text-[14px] font-semibold text-ink">
              ${BULAN_FULL[p.viewMonth]} ${p.viewYear}
            </div>
            <button
              type="button"
              data-cal-nav="next"
              ${canNext ? '' : 'disabled'}
              aria-label="Bulan berikutnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canNext ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-right" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
          </div>

          <div class="grid grid-cols-7 mb-1.5">
            ${HARI_CAL_HEADER.map(
              (h) => `<div class="text-center text-[12px] font-semibold text-ink-muted py-1">${h}</div>`
            ).join('')}
          </div>

          <div class="space-y-1">
            ${renderCalendarGridWeeks(p.viewYear, p.viewMonth, p.draftStart, p.draftEnd, 'mingguan')}
          </div>

          <div class="mt-3 pt-3 border-t border-line space-y-3">
            <div class="text-[12px] font-medium text-ink-muted leading-snug">${escapeHtml(footerText)}</div>
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                data-popover-cancel="true"
                class="min-h-[44px] px-4 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                data-popover-apply="true"
                ${selStart && selEnd ? '' : 'disabled'}
                class="min-h-[44px] px-4 rounded-[8px] text-[14px] font-semibold transition-colors ${
                  selStart && selEnd
                    ? 'bg-primary hover:bg-primary-hover text-white'
                    : 'bg-line text-ink-disabled cursor-not-allowed'
                }"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (p.type === 'bulanan') {
      const years = getAvailableYears();
      const minY = years[0];
      const maxY = years[years.length - 1];
      const canPrev = p.viewYear > minY;
      const canNext = p.viewYear < maxY;
      const showCurrentMonthNote =
        p.draftYear === today.getFullYear() && p.draftMonth === today.getMonth();

      return `
        <div
          data-popover-container="true"
          class="${animClass} absolute ${posClass} top-[calc(100%+8px)] z-40 w-[320px] max-w-[92vw] bg-white border border-line rounded-[12px] shadow-xl p-4"
        >
          <div class="flex items-center justify-between mb-3">
            <button
              type="button"
              data-month-year-nav="prev"
              ${canPrev ? '' : 'disabled'}
              aria-label="Tahun sebelumnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canPrev ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-left" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
            <div class="text-[15px] font-semibold text-ink tabular-nums">${p.viewYear}</div>
            <button
              type="button"
              data-month-year-nav="next"
              ${canNext ? '' : 'disabled'}
              aria-label="Tahun berikutnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canNext ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-right" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2">
            ${BULAN_SHORT.map((name, mIdx) => {
              const isFuture =
                p.viewYear > today.getFullYear() ||
                (p.viewYear === today.getFullYear() && mIdx > today.getMonth());
              const isSelected = p.draftYear === p.viewYear && p.draftMonth === mIdx;
              const isCur = p.viewYear === today.getFullYear() && mIdx === today.getMonth();
              return `
                <button
                  type="button"
                  data-pick-month="${mIdx}"
                  data-pick-month-future="${isFuture ? '1' : '0'}"
                  class="min-h-[44px] px-2 rounded-[8px] text-[13px] font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-primary border-primary text-white'
                      : isFuture
                        ? 'bg-cream/60 border-line/60 text-ink-disabled cursor-not-allowed'
                        : isCur
                          ? 'bg-white border-primary/50 text-primary hover:bg-primary/5'
                          : 'bg-white border-line text-ink hover:border-primary hover:text-primary'
                  }"
                >
                  ${name}
                </button>
              `;
            }).join('')}
          </div>

          ${
            p.error
              ? `<p class="mt-3 text-[12px] text-danger font-medium">${escapeHtml(p.error)}</p>`
              : showCurrentMonthNote
                ? `<p class="mt-3 text-[12px] text-info bg-info-bg rounded-[8px] px-3 py-2 font-medium">Baru berjalan ${today.getDate()} hari</p>`
                : ''
          }

          <div class="mt-3 pt-3 border-t border-line flex items-center justify-end gap-2">
            <button
              type="button"
              data-popover-cancel="true"
              class="min-h-[44px] px-4 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              data-popover-apply="true"
              class="min-h-[44px] px-4 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
            >
              Terapkan
            </button>
          </div>
        </div>
      `;
    }

    if (p.type === 'tahunan') {
      const years = getAvailableYears();
      return `
        <div
          data-popover-container="true"
          class="${animClass} absolute ${posClass} top-[calc(100%+8px)] z-40 w-[220px] bg-white border border-line rounded-[12px] shadow-xl p-3"
        >
          <div class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted px-2 pb-2">
            Pilih Tahun
          </div>
          <div class="space-y-1">
            ${years
              .slice()
              .reverse()
              .map((yr) => {
                const active = p.draftYear === yr;
                return `
                  <button
                    type="button"
                    data-pick-year="${yr}"
                    class="w-full min-h-[44px] px-3 rounded-[8px] text-[14px] font-semibold flex items-center justify-between transition-colors ${
                      active
                        ? 'bg-primary text-white'
                        : 'text-ink hover:bg-cream'
                    }"
                  >
                    <span class="tabular-nums">${yr}</span>
                    ${active ? '<i data-lucide="check" class="w-4 h-4" stroke-width="2"></i>' : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    if (p.type === 'kustom') {
      const selStart = p.draftStart ? parseISODate(p.draftStart) : null;
      const selEnd = p.draftEnd ? parseISODate(p.draftEnd) : null;
      const canNext =
        p.viewYear < today.getFullYear() ||
        (p.viewYear === today.getFullYear() && p.viewMonth < today.getMonth());
      const canPrev = p.viewYear > DATA_START_YEAR || p.viewMonth > 0;

      let statusText = 'Klik tanggal mulai, lalu tanggal akhir.';
      if (selStart && !selEnd) {
        statusText = `Mulai: ${selStart.getDate()} ${BULAN_SHORT[selStart.getMonth()]} ${selStart.getFullYear()} · Pilih tanggal akhir`;
      } else if (selStart && selEnd) {
        statusText = `Terpilih: ${formatRangeShort(selStart, selEnd)}`;
      }

      return `
        <div
          data-popover-container="true"
          class="${animClass} absolute ${posClass} top-[calc(100%+8px)] z-40 w-[336px] max-w-[92vw] bg-white border border-line rounded-[12px] shadow-xl p-4"
        >
          <div class="flex items-center justify-between mb-3">
            <button
              type="button"
              data-cal-nav="prev"
              ${canPrev ? '' : 'disabled'}
              aria-label="Bulan sebelumnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canPrev ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-left" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
            <div class="text-[14px] font-semibold text-ink">
              ${BULAN_FULL[p.viewMonth]} ${p.viewYear}
            </div>
            <button
              type="button"
              data-cal-nav="next"
              ${canNext ? '' : 'disabled'}
              aria-label="Bulan berikutnya"
              class="min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center border border-line transition-colors ${
                canNext ? 'text-ink hover:bg-cream' : 'text-ink-disabled opacity-50 cursor-not-allowed'
              }"
            >
              <i data-lucide="chevron-right" class="w-4 h-4" stroke-width="1.5"></i>
            </button>
          </div>

          <div class="grid grid-cols-7 mb-1.5">
            ${HARI_CAL_HEADER.map(
              (h) => `<div class="text-center text-[12px] font-semibold text-ink-muted py-1">${h}</div>`
            ).join('')}
          </div>

          <div class="space-y-0.5">
            ${renderCalendarGridWeeks(p.viewYear, p.viewMonth, p.draftStart, p.draftEnd, 'kustom')}
          </div>

          <div class="mt-3 pt-3 border-t border-line space-y-3">
            <div class="text-[12px] font-medium ${p.error ? 'text-danger' : 'text-ink-muted'} leading-snug">
              ${escapeHtml(p.error || statusText)}
            </div>
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                data-popover-cancel="true"
                class="min-h-[44px] px-4 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                data-popover-apply="true"
                class="min-h-[44px] px-4 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold transition-colors"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderPeriodField(slot, type, period, placeholder, hasError = false, errorMsg = '', align = 'left') {
    const label = period ? formatPeriodLabel(period) : placeholder;
    const isOpen = state.popover && state.popover.slot === slot;
    const borderClass = hasError
      ? 'border-danger ring-2 ring-danger/15'
      : isOpen
        ? 'border-primary ring-2 ring-primary/15'
        : 'border-line hover:border-primary/60';
    const textClass = period ? 'text-ink font-medium' : 'text-ink-muted';
    const iconName = type === 'tahunan' ? 'calendar-range' : 'calendar';

    return `
      <div class="relative">
        <button
          type="button"
          data-picker-trigger="${slot}"
          data-picker-type="${type}"
          data-picker-align="${align}"
          class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center justify-between gap-2 text-[14px] transition-colors ${borderClass}"
        >
          <span class="flex items-center gap-2 min-w-0">
            <i data-lucide="${iconName}" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
            <span class="truncate ${textClass}">${escapeHtml(label)}</span>
          </span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-ink-muted shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}" stroke-width="1.5"></i>
        </button>
        ${hasError && errorMsg ? `<p class="text-[12px] text-danger font-medium mt-1.5">${escapeHtml(errorMsg)}</p>` : ''}
        ${renderPopoverHtml(slot)}
      </div>
    `;
  }

  function commitPeriodToSlot(slot, period, errorMsg = '') {
    if (slot === 'ow02-main') {
      state.ow02.period = period;
    } else if (slot === 'ow03-main') {
      state.ow03.period = period;
    } else if (slot === 'modal-p1' || slot === 'modal-p2') {
      const draft = getActiveCompareDraft();
      if (!draft) return;
      if (slot === 'modal-p1') {
        draft.p1 = period;
        draft.p1Error = errorMsg;
      } else {
        draft.p2 = period;
        draft.p2Error = errorMsg;
      }
      if (!errorMsg) draft.formError = '';
    }
  }

  function getActiveCompareDraft() {
    if (!state.modal) return null;
    if (state.modal.type === 'ow02-compare') return state.ow02.compareDraft;
    if (state.modal.type === 'ow03-compare') return state.ow03.compareDraft;
    return null;
  }

  // ==========================================================================
  // 15. KOMPONEN GRAFIK SVG (TANPA LIBRARY)
  // ==========================================================================
  function computeNiceYScale(maxValue, isCurrency) {
    const rawMax = Math.max(Number(maxValue) || 0, isCurrency ? 1_000_000 : 10);
    const padded = rawMax * 1.18;
    const steps = 4;
    const roughStep = padded / steps;

    let step;
    if (isCurrency) {
      const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
      const norm = roughStep / mag;
      if (norm <= 1) step = 1 * mag;
      else if (norm <= 2) step = 2 * mag;
      else if (norm <= 2.5) step = 2.5 * mag;
      else if (norm <= 5) step = 5 * mag;
      else step = 10 * mag;
    } else {
      if (roughStep <= 2) step = 2;
      else if (roughStep <= 5) step = 5;
      else if (roughStep <= 10) step = 10;
      else {
        const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
        const norm = roughStep / mag;
        if (norm <= 1) step = 1 * mag;
        else if (norm <= 2) step = 2 * mag;
        else if (norm <= 5) step = 5 * mag;
        else step = 10 * mag;
      }
    }

    const niceMax = step * steps;
    const ticks = [];
    for (let i = 0; i <= steps; i++) ticks.push(i * step);
    return { max: niceMax, ticks };
  }

  function renderSingleLineSvg(series, options = {}) {
    const { isCurrency = true, unitLabel = '' } = options;
    const points = series.points || [];
    const n = points.length;
    if (n === 0) return '<div class="py-12 text-center text-[14px] text-ink-muted">Belum ada data.</div>';

    const W = 696;
    const H = 298;
    const padL = isCurrency ? 72 : 52;
    const padR = 26;
    const padT = 30;
    const padB = 68;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    const maxVal = points.reduce((acc, p) => (p.value !== null && p.value > acc ? p.value : acc), 0);
    const { max: yMax, ticks } = computeNiceYScale(maxVal, isCurrency);

    const xAt = (i) => (n === 1 ? padL + chartW / 2 : padL + (i / (n - 1)) * chartW);
    const yAt = (v) => padT + chartH - (v / yMax) * chartH;

    // Grid lines & Y labels
    const gridSvg = ticks
      .map((t) => {
        const y = yAt(t);
        const yLabel = isCurrency ? formatShortRupiah(t, true) : `${Math.round(t)}`;
        const isZero = t === 0;
        return `
          <line
            x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
            stroke="${isZero ? '#6B726E' : '#E2E0D8'}"
            stroke-width="${isZero ? 1.2 : 1}"
            ${isZero ? '' : 'stroke-dasharray="4 4"'}
          />
          <text
            x="${padL - 10}" y="${y + 4}"
            text-anchor="end"
            font-size="11"
            fill="#6B726E"
          >${escapeHtml(yLabel)}</text>
        `;
      })
      .join('');

    // Build contiguous line segments (stop when value is null)
    const segs = [];
    let current = [];
    points.forEach((p, i) => {
      if (p.value !== null) {
        current.push(`${xAt(i).toFixed(1)},${yAt(p.value).toFixed(1)}`);
      } else if (current.length > 0) {
        segs.push(current);
        current = [];
      }
    });
    if (current.length > 0) segs.push(current);

    const linesSvg = segs
      .filter((s) => s.length >= 2)
      .map(
        (s) =>
          `<polyline points="${s.join(' ')}" fill="none" stroke="#2D4739" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />`
      )
      .join('');

    // Dots & value labels
    const dotsSvg = points
      .map((p, i) => {
        const x = xAt(i);
        if (p.value === null) {
          return p.missingNote
            ? `<text x="${x}" y="${padT + chartH - 12}" text-anchor="middle" font-size="10" font-style="italic" fill="#6B726E">${escapeHtml(p.missingNote)}</text>`
            : '';
        }
        const y = yAt(p.value);
        const isPeak = i === series.peakIdx;
        const valText = isCurrency ? formatShortRupiah(p.value, false) : `${Math.round(p.value)}`;
        return `
          <circle cx="${x}" cy="${y}" r="${isPeak ? 5.5 : 4.5}" fill="#2D4739" stroke="#FFFFFF" stroke-width="1.5" />
          <text
            x="${x}" y="${y - 11}"
            text-anchor="middle"
            font-size="${isPeak ? 12 : 11}"
            font-weight="${isPeak ? 700 : 600}"
            fill="${isPeak ? '#2D4739' : '#1F2421'}"
          >${escapeHtml(valText)}</text>
        `;
      })
      .join('');

    // X-axis labels (two-line, plus dedicated "(puncak)" caption so labels never overlap)
    const xFontTop = n >= 12 ? 10 : 11;
    const xLabelsSvg = points
      .map((p, i) => {
        const x = xAt(i);
        const isPeak = i === series.peakIdx;
        return `
          <text
            x="${x}" y="${padT + chartH + 20}"
            text-anchor="middle"
            font-size="${xFontTop}"
            font-weight="${isPeak ? 700 : 600}"
            fill="${isPeak ? '#2D4739' : '#1F2421'}"
          >${escapeHtml(p.labelTop)}</text>
          ${
            p.labelSub
              ? `<text
                  x="${x}" y="${padT + chartH + 35}"
                  text-anchor="middle"
                  font-size="${n >= 10 ? 9 : 10}"
                  font-weight="${isPeak ? 600 : 400}"
                  fill="${isPeak ? '#2D4739' : '#6B726E'}"
                >${escapeHtml(p.labelSub)}</text>`
              : ''
          }
          ${
            isPeak
              ? `<text
                  x="${x}" y="${padT + chartH + (p.labelSub ? 49 : 35)}"
                  text-anchor="middle"
                  font-size="9.5"
                  font-weight="700"
                  fill="#2D4739"
                >(puncak)</text>`
              : ''
          }
        `;
      })
      .join('');

    const unitCaption = unitLabel
      ? `<text x="${padL - 10}" y="${padT - 14}" text-anchor="end" font-size="10" fill="#6B726E">${escapeHtml(unitLabel)}</text>`
      : '';

    return `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg w-full h-auto block" role="img" aria-label="Grafik tren garis">
        ${unitCaption}
        ${gridSvg}
        ${linesSvg}
        ${dotsSvg}
        ${xLabelsSvg}
      </svg>
    `;
  }

  function renderDualLineSvg(rows, peakIdx, options = {}) {
    const { isCurrency = true, unitLabel = '' } = options;
    const n = rows.length;
    if (n === 0) return '<div class="py-12 text-center text-[14px] text-ink-muted">Belum ada data.</div>';

    const W = 696;
    const H = 316;
    const padL = isCurrency ? 72 : 52;
    const padR = 26;
    const padT = 32;
    const padB = 72;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    let maxVal = 0;
    rows.forEach((r) => {
      if (r.v1 !== null && r.v1 > maxVal) maxVal = r.v1;
      if (r.v2 !== null && r.v2 > maxVal) maxVal = r.v2;
    });
    const { max: yMax, ticks } = computeNiceYScale(maxVal, isCurrency);

    const xAt = (i) => (n === 1 ? padL + chartW / 2 : padL + (i / (n - 1)) * chartW);
    const yAt = (v) => padT + chartH - (v / yMax) * chartH;

    const gridSvg = ticks
      .map((t) => {
        const y = yAt(t);
        const yLabel = isCurrency ? formatShortRupiah(t, true) : `${Math.round(t)}`;
        const isZero = t === 0;
        return `
          <line
            x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
            stroke="${isZero ? '#6B726E' : '#E2E0D8'}"
            stroke-width="${isZero ? 1.2 : 1}"
            ${isZero ? '' : 'stroke-dasharray="4 4"'}
          />
          <text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6B726E">${escapeHtml(yLabel)}</text>
        `;
      })
      .join('');

    const buildSegs = (key) => {
      const segs = [];
      let cur = [];
      rows.forEach((r, i) => {
        if (r[key] !== null && r[key] !== undefined) {
          cur.push(`${xAt(i).toFixed(1)},${yAt(r[key]).toFixed(1)}`);
        } else if (cur.length > 0) {
          segs.push(cur);
          cur = [];
        }
      });
      if (cur.length > 0) segs.push(cur);
      return segs;
    };

    const p1Lines = buildSegs('v1')
      .filter((s) => s.length >= 2)
      .map(
        (s) =>
          `<polyline points="${s.join(' ')}" fill="none" stroke="#2D4739" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />`
      )
      .join('');

    const p2Lines = buildSegs('v2')
      .filter((s) => s.length >= 2)
      .map(
        (s) =>
          `<polyline points="${s.join(' ')}" fill="none" stroke="#C87D32" stroke-width="2.2" stroke-dasharray="6 4" stroke-linejoin="round" stroke-linecap="round" />`
      )
      .join('');

    // Dots & value labels: P1/M1 above, P2/M2 below (#6B726E)
    const dotsSvg = rows
      .map((r, i) => {
        const x = xAt(i);
        const parts = [];
        const isPeak = i === peakIdx;

        if (r.v1 !== null && r.v1 !== undefined) {
          const y1 = yAt(r.v1);
          const lbl1 = isCurrency ? formatShortRupiah(r.v1, false) : `${Math.round(r.v1)}`;
          parts.push(`<circle cx="${x}" cy="${y1}" r="${isPeak && (r.v2 === null || r.v1 >= r.v2) ? 5.5 : 4.5}" fill="#2D4739" stroke="#FFFFFF" stroke-width="1.5" />`);
          parts.push(`<text x="${x}" y="${y1 - 11}" text-anchor="middle" font-size="${n >= 10 ? 10 : 11}" font-weight="600" fill="#1F2421">${escapeHtml(lbl1)}</text>`);
        }

        if (r.v2 !== null && r.v2 !== undefined) {
          const y2 = yAt(r.v2);
          const lbl2 = isCurrency ? formatShortRupiah(r.v2, false) : `${Math.round(r.v2)}`;
          const safeY2Text = Math.min(y2 + 18, padT + chartH - 4);
          parts.push(`<circle cx="${x}" cy="${y2}" r="4.5" fill="#FFFFFF" stroke="#C87D32" stroke-width="2" />`);
          parts.push(`<text x="${x}" y="${safeY2Text}" text-anchor="middle" font-size="${n >= 10 ? 10 : 11}" font-weight="500" fill="#6B726E">${escapeHtml(lbl2)}</text>`);
        }

        // Missing notes (never plotted as Rp 0!)
        const missingList = [r.miss1, r.miss2].filter(Boolean);
        missingList.forEach((msg, mIdx) => {
          const my = padT + chartH - 12 - mIdx * 13;
          parts.push(`<text x="${x}" y="${my}" text-anchor="middle" font-size="10" font-style="italic" fill="#6B726E">${escapeHtml(msg)}</text>`);
        });

        return parts.join('');
      })
      .join('');

    const xLabelsSvg = rows
      .map((r, i) => {
        const x = xAt(i);
        const isPeak = i === peakIdx;
        return `
          <text
            x="${x}" y="${padT + chartH + 20}"
            text-anchor="middle"
            font-size="${n >= 12 ? 10 : 11}"
            font-weight="${isPeak ? 700 : 600}"
            fill="${isPeak ? '#2D4739' : '#1F2421'}"
          >${escapeHtml(r.labelTop)}</text>
          ${
            r.labelSub
              ? `<text
                  x="${x}" y="${padT + chartH + 36}"
                  text-anchor="middle"
                  font-size="${n >= 10 ? 8.5 : 9.5}"
                  font-weight="${isPeak ? 600 : 400}"
                  fill="${isPeak ? '#2D4739' : '#6B726E'}"
                >${escapeHtml(r.labelSub)}</text>`
              : ''
          }
          ${
            isPeak
              ? `<text
                  x="${x}" y="${padT + chartH + (r.labelSub ? 51 : 36)}"
                  text-anchor="middle"
                  font-size="9.5"
                  font-weight="700"
                  fill="#2D4739"
                >(puncak)</text>`
              : ''
          }
        `;
      })
      .join('');

    const unitCaption = unitLabel
      ? `<text x="${padL - 10}" y="${padT - 14}" text-anchor="end" font-size="10" fill="#6B726E">${escapeHtml(unitLabel)}</text>`
      : '';

    return `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg w-full h-auto block" role="img" aria-label="Grafik perbandingan dua garis">
        ${unitCaption}
        ${gridSvg}
        ${p2Lines}
        ${p1Lines}
        ${dotsSvg}
        ${xLabelsSvg}
      </svg>
    `;
  }

  // ==========================================================================
  // 16. HELPER KONTROL TIMELINE & MODUL OW02 — LAPORAN KEUNTUNGAN
  // ==========================================================================
  function renderMainTimelinePeriodControls(scope, timeline, period) {
    const today = getToday();
    const years = getAvailableYears();
    const slot = scope === 'ow02' ? 'ow02-main' : 'ow03-main';
    const runningNote = getPeriodRunningNote(period);

    if (timeline === 'mingguan') {
      return `
        <div class="flex items-start gap-3 flex-wrap">
          <div class="w-full sm:w-[300px]">
            <label class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Pilih Minggu
            </label>
            ${renderPeriodField(slot, 'mingguan', period, 'Pilih minggu', false, '', 'left')}
          </div>
          ${
            runningNote
              ? `<div class="sm:mt-6 px-3 py-2 min-h-[44px] rounded-[8px] bg-info-bg text-info text-[12px] font-medium flex items-center gap-2">
                   <i data-lucide="info" class="w-4 h-4 shrink-0" stroke-width="1.5"></i>
                   <span>${escapeHtml(runningNote)}</span>
                 </div>`
              : ''
          }
        </div>
      `;
    }

    if (timeline === 'bulanan') {
      const mod = state[scope];
      const selYear =
        period && period.type === 'bulanan'
          ? period.year
          : mod && mod.draftYear !== ''
            ? mod.draftYear
            : '';
      const selMonth =
        period && period.type === 'bulanan'
          ? period.month
          : mod && mod.draftMonth !== ''
            ? mod.draftMonth
            : '';
      return `
        <div class="flex items-start gap-3 flex-wrap">
          <div class="w-[190px]">
            <label for="${scope}-month-select" class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Bulan
            </label>
            <select
              id="${scope}-month-select"
              data-main-month="${scope}"
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] font-medium ${
                selMonth === '' ? 'text-ink-muted' : 'text-ink'
              } focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            >
              <option value="" ${selMonth === '' ? 'selected' : ''}>-- Pilih bulan --</option>
              ${BULAN_FULL.map((name, idx) => {
                const isFuture =
                  selYear !== '' &&
                  (selYear > today.getFullYear() ||
                    (selYear === today.getFullYear() && idx > today.getMonth()));
                return `<option value="${idx}" ${selMonth !== '' && idx === selMonth ? 'selected' : ''} ${
                  isFuture ? 'disabled' : ''
                }>${name}</option>`;
              }).join('')}
            </select>
          </div>

          <div class="w-[160px]">
            <label for="${scope}-year-select" class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tahun
            </label>
            <select
              id="${scope}-year-select"
              data-main-year="${scope}"
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] font-medium ${
                selYear === '' ? 'text-ink-muted' : 'text-ink'
              } tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            >
              <option value="" ${selYear === '' ? 'selected' : ''}>-- Pilih tahun --</option>
              ${years
                .slice()
                .reverse()
                .map((y) => `<option value="${y}" ${selYear !== '' && y === selYear ? 'selected' : ''}>${y}</option>`)
                .join('')}
            </select>
          </div>

          ${
            runningNote
              ? `<div class="sm:mt-6 px-3 py-2 min-h-[44px] rounded-[8px] bg-info-bg text-info text-[12px] font-medium flex items-center gap-2">
                   <i data-lucide="info" class="w-4 h-4 shrink-0" stroke-width="1.5"></i>
                   <span>${escapeHtml(runningNote)}</span>
                 </div>`
              : ''
          }
        </div>
      `;
    }

    if (timeline === 'tahunan') {
      const selYear = period && period.type === 'tahunan' ? period.year : '';
      return `
        <div class="flex items-start gap-3 flex-wrap">
          <div class="w-[170px]">
            <label for="${scope}-year-only-select" class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tahun
            </label>
            <select
              id="${scope}-year-only-select"
              data-main-year="${scope}"
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] font-medium ${
                selYear === '' ? 'text-ink-muted' : 'text-ink'
              } tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            >
              <option value="" ${selYear === '' ? 'selected' : ''}>-- Pilih tahun --</option>
              ${years
                .slice()
                .reverse()
                .map((y) => `<option value="${y}" ${selYear !== '' && y === selYear ? 'selected' : ''}>${y}</option>`)
                .join('')}
            </select>
          </div>
        </div>
      `;
    }

    // Kustom (exact wireframe layout: Tanggal Mulai + Tanggal Selesai buttons)
    const startStr = period && period.start ? formatDateDMY(period.start) : '';
    const endStr = period && period.end ? formatDateDMY(period.end) : '';
    const isOpen = state.popover && state.popover.slot === slot;
    const activeBorder = isOpen ? 'border-primary ring-2 ring-primary/15' : 'border-line hover:border-primary/60';

    return `
      <div class="relative inline-block w-full sm:w-auto">
        <div class="flex items-end gap-3 flex-wrap">
          <div class="w-full sm:w-[210px]">
            <label class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tanggal Mulai
            </label>
            <button
              type="button"
              data-picker-trigger="${slot}"
              data-picker-type="kustom"
              data-picker-align="left"
              class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center gap-2 text-[14px] tabular-nums transition-colors ${activeBorder}"
            >
              <i data-lucide="calendar" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
              <span class="${startStr ? 'text-ink font-medium' : 'text-ink-muted'}">${escapeHtml(startStr || 'dd/mm/yyyy')}</span>
            </button>
          </div>

          <div class="w-full sm:w-[210px]">
            <label class="block text-[12px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tanggal Selesai
            </label>
            <button
              type="button"
              data-picker-trigger="${slot}"
              data-picker-type="kustom"
              data-picker-align="left"
              class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center gap-2 text-[14px] tabular-nums transition-colors ${activeBorder}"
            >
              <i data-lucide="calendar" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
              <span class="${endStr ? 'text-ink font-medium' : 'text-ink-muted'}">${escapeHtml(endStr || 'dd/mm/yyyy')}</span>
            </button>
          </div>
        </div>
        ${renderPopoverHtml(slot)}
      </div>
    `;
  }

  function renderOW02() {
    if (state.ow02.view === 'compare-result') {
      renderOW02CompareResult();
    } else {
      renderOW02Main();
    }
  }

  function renderOW02Main() {
    const o = state.ow02;
    const hasTimeline = Boolean(o.timeline);
    const hasPeriod = Boolean(o.timeline && o.period);
    const series = hasPeriod ? buildSeries(o.period, 'profit') : null;
    const chartTitle =
      o.timeline === 'kustom'
        ? 'Grafik Keuntungan (Rentang Dipilih)'
        : 'Grafik Keuntungan';

    const periodSectionHtml = hasTimeline
      ? `
          <div class="pt-3 border-t border-line">
            ${renderMainTimelinePeriodControls('ow02', o.timeline, o.period)}
          </div>`
      : '';

    const chartCardHtml = hasPeriod
      ? `
        <!-- Chart Card -->
        <div class="bg-white border border-line rounded-[12px] p-4">
          <div class="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-line flex-wrap">
            <div>
              <h2 class="text-[18px] font-semibold text-ink">${escapeHtml(chartTitle)}</h2>
              <p class="text-[12px] text-ink-muted mt-0.5">${escapeHtml(formatPeriodLabel(o.period))} · Asumsi margin 40% dari total penjualan</p>
            </div>
            <div class="flex items-center gap-2 text-[12px] font-medium text-ink-muted">
              <span class="inline-flex items-center">
                <span class="w-5 h-[2.5px] bg-primary inline-block rounded-full"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-primary -ml-3.5 border border-white"></span>
              </span>
              <span>Keuntungan Bersih (Rp)</span>
            </div>
          </div>

          <div class="overflow-x-auto">
            ${renderSingleLineSvg(series, { isCurrency: true })}
          </div>
        </div>`
      : '';

    mainEl.innerHTML = `
      <section class="space-y-4">
        <!-- Page Title -->
        <div class="flex items-center justify-between gap-3">
          <h1 class="text-[24px] font-bold text-ink tracking-tight">Laporan Keuntungan</h1>
        </div>

        <!-- Timeline & Period Control Card (matching WireFrame_ow02&3) -->
        <div class="bg-white border border-line rounded-[12px] p-4 space-y-4">
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <div class="flex items-center gap-3 flex-wrap">
              <span class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted leading-tight">
                Timeline<br />Keuntungan
              </span>
              <div class="inline-flex flex-wrap p-1 bg-cream border border-line rounded-[8px] gap-1" role="tablist" aria-label="Timeline laporan keuntungan">
                ${[
                  { id: 'mingguan', label: 'Mingguan' },
                  { id: 'bulanan', label: 'Bulanan' },
                  { id: 'tahunan', label: 'Tahunan' },
                  { id: 'kustom', label: 'Kustom' },
                ]
                  .map((t) => {
                    const active = o.timeline === t.id;
                    return `
                      <button
                        type="button"
                        role="tab"
                        aria-selected="${active}"
                        data-ow02-timeline="${t.id}"
                        class="min-h-[44px] px-3.5 rounded-[6px] text-[13px] font-semibold whitespace-nowrap transition-colors ${
                          active ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
                        }"
                      >
                        ${t.label}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <button
              type="button"
              id="btn-ow02-open-compare"
              class="min-h-[44px] px-4 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <i data-lucide="git-compare-arrows" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Bandingkan</span>
            </button>
          </div>
          ${periodSectionHtml}
        </div>
        ${chartCardHtml}
      </section>
    `;

    refreshIcons();
  }

  function renderOW02CompareResult() {
    const o = state.ow02;
    const p1 = o.compareP1;
    const p2 = o.compareP2;
    if (!p1 || !p2) {
      o.view = 'main';
      renderOW02Main();
      return;
    }

    const { rows, peakIdx, s1, s2 } = buildDualComparison('profit', p1, p2);
    const lbl1 = formatPeriodLabel(p1);
    const lbl2 = formatPeriodLabel(p2);

    const isDiffDays = s1.totalDays !== s2.totalDays;
    let shortNote = '';
    if (isDiffDays) {
      const shorterLbl = s1.totalDays < s2.totalDays ? lbl1 : lbl2;
      const shorterDays = Math.min(s1.totalDays, s2.totalDays);
      shortNote = `${shorterLbl} hanya ${shorterDays} hari. Perbandingan memakai rata-rata per hari.`;
    }
    const r1 = getPeriodRunningNote(p1);
    const r2 = getPeriodRunningNote(p2);
    const runningNotes = [];
    if (r1) runningNotes.push(r1);
    if (r2 && r2 !== r1) runningNotes.push(r2);

    const diffTotal = Math.abs(s1.totalValue - s2.totalValue);
    const diffDays = Math.abs(s1.totalDays - s2.totalDays);
    const diffAvg = Math.abs(s1.avgPerDay - s2.avgPerDay);
    const p1HigherTotal = s1.totalValue > s2.totalValue;
    const p2HigherTotal = s2.totalValue > s1.totalValue;
    const p1HigherAvg = s1.avgPerDay > s2.avgPerDay;
    const p2HigherAvg = s2.avgPerDay > s1.avgPerDay;

    let summarySentence = 'Tidak ada selisih';
    if (diffTotal > 0) {
      summarySentence = `Selisih: ${formatRupiahSpaced(diffTotal)} lebih tinggi di ${
        p1HigherTotal ? 'Periode 1' : 'Periode 2'
      }`;
    }

    const upArrow = `<i data-lucide="arrow-up" class="w-4 h-4 text-ink inline-block mr-1 align-text-bottom shrink-0" stroke-width="2"></i>`;

    const summaryTableHtml = isDiffDays
      ? `
        <div class="bg-white border border-line rounded-[12px] overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-white border-b border-line">
                <th class="py-4 px-4 text-left text-[12px] font-semibold uppercase tracking-wider text-ink-muted w-[26%]"></th>
                <th class="py-4 px-4 text-center text-[13px] font-bold uppercase tracking-wide text-ink w-[25%]">${escapeHtml(lbl1)}</th>
                <th class="py-4 px-4 text-center text-[13px] font-bold uppercase tracking-wide text-ink w-[25%]">${escapeHtml(lbl2)}</th>
                <th class="py-4 px-4 text-center text-[13px] font-bold uppercase tracking-wide text-ink w-[24%]">Selisih</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-line">
                <td class="py-5 px-4 text-[12px] font-semibold uppercase tracking-wider text-ink-muted text-center">Total</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${p1HigherTotal ? upArrow : ''}${formatRupiahSpaced(s1.totalValue)}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${p2HigherTotal ? upArrow : ''}${formatRupiahSpaced(s2.totalValue)}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${diffTotal === 0 ? 'Rp 0' : formatRupiahSpaced(diffTotal)}</td>
              </tr>
              <tr class="border-b border-line">
                <td class="py-5 px-4 text-[12px] font-semibold uppercase tracking-wider text-ink-muted text-center">Jumlah Hari</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${s1.totalDays}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${s2.totalDays}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${diffDays}</td>
              </tr>
              <tr class="bg-success-bg">
                <td class="py-5 px-4 text-[12px] font-bold uppercase tracking-wider text-ink text-center">Rata-rata per Hari</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${p1HigherAvg ? upArrow : ''}${formatRupiahSpaced(s1.avgPerDay)}</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${p2HigherAvg ? upArrow : ''}${formatRupiahSpaced(s2.avgPerDay)}</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${diffAvg === 0 ? 'Rp 0' : formatRupiahSpaced(diffAvg)}</td>
              </tr>
            </tbody>
          </table>
        </div>`
      : '';

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div class="flex items-center justify-between gap-3">
          <button
            type="button"
            id="btn-ow02-back-main"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[13px] font-bold uppercase tracking-wide text-ink-muted hover:text-ink hover:bg-white inline-flex items-center gap-1.5 transition-colors"
          >
            <i data-lucide="arrow-left" class="w-4 h-4" stroke-width="1.75"></i>
            <span>Kembali ke Laporan</span>
          </button>
        </div>

        <div class="bg-white border border-line rounded-[12px] px-5 py-4">
          <h1 class="text-[22px] font-bold uppercase tracking-wide text-ink">Hasil Perbandingan</h1>
        </div>

        <!-- Two Header Cards Sejajar (both strictly #1F2421) -->
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white border border-line rounded-[12px] p-4 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-6 h-[2.5px] bg-primary rounded-full inline-block shrink-0"></span>
              <div class="min-w-0">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Periode 1</div>
                <div class="text-[16px] font-bold uppercase text-ink leading-snug truncate">${escapeHtml(lbl1)}</div>
              </div>
            </div>
            <span class="text-[11px] font-medium uppercase tracking-wide text-ink-muted whitespace-nowrap shrink-0">Garis solid</span>
          </div>

          <div class="bg-white border border-line rounded-[12px] p-4 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-6 border-t-[2.5px] border-dashed border-accent inline-block shrink-0"></span>
              <div class="min-w-0">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Periode 2</div>
                <div class="text-[16px] font-bold uppercase text-ink leading-snug truncate">${escapeHtml(lbl2)}</div>
              </div>
            </div>
            <span class="text-[11px] font-medium uppercase tracking-wide text-ink-muted whitespace-nowrap shrink-0">Garis putus-putus</span>
          </div>
        </div>

        <div class="bg-white border border-line rounded-[12px] p-4 space-y-3">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-line flex-wrap">
            <h2 class="text-[16px] font-bold uppercase tracking-wide text-ink">Grafik 2 Keuntungan</h2>
            <div class="flex items-center gap-4 text-[12px] font-medium text-ink-muted flex-wrap">
              <span class="inline-flex items-center gap-2">
                <span class="w-6 h-[2.5px] bg-primary inline-block rounded-full"></span>
                <span>Periode 1 (${escapeHtml(lbl1)})</span>
              </span>
              <span class="inline-flex items-center gap-2">
                <span class="w-6 border-t-[2.5px] border-dashed border-accent inline-block"></span>
                <span>Periode 2 (${escapeHtml(lbl2)})</span>
              </span>
            </div>
          </div>

          <div class="overflow-x-auto">
            ${renderDualLineSvg(rows, peakIdx, { isCurrency: true })}
          </div>

          <div class="pt-3 border-t border-line text-[14px] font-semibold text-ink">
            ${escapeHtml(isDiffDays ? shortNote : summarySentence)}
          </div>
        </div>

        ${
          runningNotes.length > 0
            ? `<div class="bg-info-bg border border-line rounded-[12px] px-4 py-3 space-y-1.5">
                 ${runningNotes
                   .map(
                     (note) => `
                       <div class="flex items-start gap-2 text-[13px] text-info font-medium">
                         <i data-lucide="info" class="w-4 h-4 shrink-0 mt-0.5" stroke-width="1.5"></i>
                         <span>${escapeHtml(note)}</span>
                       </div>
                     `
                   )
                   .join('')}
               </div>`
            : ''
        }

        ${summaryTableHtml}
      </section>
    `;

    refreshIcons();
  }

  // ==========================================================================
  // 17. MODUL OW03 — LAPORAN TREN MENU & PERBANDINGAN 2 MENU
  // ==========================================================================
  function renderOW03() {
    if (state.ow03.view === 'compare-result') {
      renderOW03CompareResult();
    } else {
      renderOW03Main();
    }
  }

  function renderOW03Main() {
    const o = state.ow03;
    const hasTimeline = Boolean(o.timeline);
    const hasPeriod = Boolean(o.timeline && o.period);
    const menus = getActiveMenus();
    const selectedMenu = hasPeriod ? menus.find((m) => m.id === o.selectedMenuId) || null : null;
    if (o.selectedMenuId && !menus.some((m) => m.id === o.selectedMenuId)) {
      o.selectedMenuId = '';
    }

    const periodSectionHtml = hasTimeline
      ? `
          <div class="pt-3 border-t border-line">
            ${renderMainTimelinePeriodControls('ow03', o.timeline, o.period)}
          </div>`
      : '';
    let contentHtml = '';

    if (hasPeriod) {

      const bounds = getPeriodDateBounds(o.period);
      const rankings = menus.map((m) => {
        const agg = bounds ? sumMenuRange(m.id, bounds.start, bounds.end) : { qty: 0, total: 0 };
        return { menu: m, qty: agg.qty, total: agg.total };
      });
      const bestSellers = rankings.slice().sort((a, b) => b.qty - a.qty).slice(0, 5);
      const slowMovers = rankings.slice().sort((a, b) => a.qty - b.qty).slice(0, 5);

      let detailSectionHtml = '';
      if (!selectedMenu) {
        detailSectionHtml = `
          <div class="bg-white border border-line rounded-[12px] py-12 px-6 flex flex-col items-center justify-center text-center">
            <div class="w-14 h-14 rounded-full bg-cream border border-line flex items-center justify-center text-ink-muted mb-3">
              <i data-lucide="line-chart" class="w-7 h-7" stroke-width="1.5"></i>
            </div>
            <p class="text-[16px] font-semibold text-ink">Pilih menu untuk melihat tren penjualan</p>
            <p class="text-[13px] text-ink-muted mt-1">Ketuk salah satu menu pada daftar peringkat di atas untuk melihat grafik penjualan.</p>
          </div>
        `;
      } else {
        const series = buildSeries(o.period, 'qty', selectedMenu.id);
        detailSectionHtml = `
          <div class="bg-white border border-line rounded-[12px] p-4">
            <div class="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-line flex-wrap">
              <div>
                <h2 class="text-[18px] font-semibold text-ink">Grafik Penjualan ${escapeHtml(selectedMenu.nama)}</h2>
                <p class="text-[12px] text-ink-muted mt-0.5">${escapeHtml(formatPeriodLabel(o.period))}</p>
              </div>
              <div class="flex items-center gap-2 text-[12px] font-medium text-ink-muted">
                <span class="inline-flex items-center">
                  <span class="w-5 h-[2.5px] bg-primary inline-block rounded-full"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-primary -ml-3.5 border border-white"></span>
                </span>
                <span>Jumlah Terjual (porsi)</span>
              </div>
            </div>
            <div class="overflow-x-auto">
              ${renderSingleLineSvg(series, { isCurrency: false, unitLabel: 'porsi' })}
            </div>
          </div>
        `;
      }

      contentHtml = `
        <!-- Ranking Cards Side-by-Side (from WireFrame_ow02&3) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-white border border-line rounded-[12px] p-4">
            <h3 class="text-[14px] font-bold uppercase tracking-wider text-ink pb-2.5 mb-2 border-b border-line">
              Menu Paling Laris
            </h3>
            <div class="space-y-1">
              ${bestSellers
                .map((row, idx) => {
                  const active = o.selectedMenuId === row.menu.id;
                  return `
                    <button
                      type="button"
                      data-ow03-pick-menu="${escapeHtml(row.menu.id)}"
                      class="w-full min-h-[44px] px-3 rounded-[8px] flex items-center justify-between gap-2 text-left text-[14px] transition-colors ${
                        active ? 'bg-primary text-white font-semibold' : 'hover:bg-cream text-ink'
                      }"
                    >
                      <span class="truncate">${idx + 1}. ${escapeHtml(row.menu.nama)}</span>
                      <span class="whitespace-nowrap tabular-nums text-[13px] ${active ? 'text-white font-semibold' : 'text-ink-muted'}">
                        ${row.qty.toLocaleString('id-ID')} terjual
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="bg-white border border-line rounded-[12px] p-4">
            <h3 class="text-[14px] font-bold uppercase tracking-wider text-ink pb-2.5 mb-2 border-b border-line">
              Menu Kurang Laris
            </h3>
            <div class="space-y-1">
              ${slowMovers
                .map((row, idx) => {
                  const active = o.selectedMenuId === row.menu.id;
                  return `
                    <button
                      type="button"
                      data-ow03-pick-menu="${escapeHtml(row.menu.id)}"
                      class="w-full min-h-[44px] px-3 rounded-[8px] flex items-center justify-between gap-2 text-left text-[14px] transition-colors ${
                        active ? 'bg-primary text-white font-semibold' : 'hover:bg-cream text-ink'
                      }"
                    >
                      <span class="truncate">${idx + 1}. ${escapeHtml(row.menu.nama)}</span>
                      <span class="whitespace-nowrap tabular-nums text-[13px] ${active ? 'text-white font-semibold' : 'text-ink-muted'}">
                        ${row.qty.toLocaleString('id-ID')} terjual
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>

        ${detailSectionHtml}
      `;
    }

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div class="flex items-center justify-between gap-3">
          <h1 class="text-[24px] font-bold text-ink tracking-tight">Tren Menu</h1>
        </div>

        <!-- Timeline & Period Control Card (matching WireFrame_ow02&3) -->
        <div class="bg-white border border-line rounded-[12px] p-4 space-y-4">
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <div class="flex items-center gap-3 flex-wrap">
              <span class="text-[12px] font-semibold uppercase tracking-wider text-ink-muted">Timeline</span>
              <div class="inline-flex flex-wrap p-1 bg-cream border border-line rounded-[8px] gap-1" role="tablist" aria-label="Timeline tren menu">
                ${[
                  { id: 'mingguan', label: 'Mingguan' },
                  { id: 'bulanan', label: 'Bulanan' },
                  { id: 'tahunan', label: 'Tahunan' },
                  { id: 'kustom', label: 'Kustom' },
                ]
                  .map((t) => {
                    const active = o.timeline === t.id;
                    return `
                      <button
                        type="button"
                        role="tab"
                        aria-selected="${active}"
                        data-ow03-timeline="${t.id}"
                        class="min-h-[44px] px-3.5 rounded-[6px] text-[13px] font-semibold whitespace-nowrap transition-colors ${
                          active ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
                        }"
                      >
                        ${t.label}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <button
              type="button"
              id="btn-ow03-open-compare"
              class="min-h-[44px] px-4 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <i data-lucide="git-compare-arrows" class="w-4 h-4" stroke-width="1.5"></i>
              <span>Bandingkan</span>
            </button>
          </div>
          ${periodSectionHtml}
        </div>
        ${contentHtml}
      </section>
    `;

    refreshIcons();
  }

  function renderOW03CompareResult() {
    const o = state.ow03;
    const menus = getActiveMenus();
    const m1 = menus.find((m) => m.id === o.compareMenu1);
    const m2 = menus.find((m) => m.id === o.compareMenu2);
    const p1 = o.compareP1;
    const p2 = o.compareP2;
    if (!m1 || !m2 || !p1 || !p2) {
      o.view = 'main';
      renderOW03Main();
      return;
    }

    const { rows, peakIdx, s1, s2 } = buildDualComparison('qty', p1, p2, m1.id, m2.id);
    const lbl1 = formatPeriodLabel(p1);
    const lbl2 = formatPeriodLabel(p2);

    const isDiffDays = s1.totalDays !== s2.totalDays;
    let shortNote = '';
    if (isDiffDays) {
      const shorterLbl = s1.totalDays < s2.totalDays ? lbl1 : lbl2;
      const shorterDays = Math.min(s1.totalDays, s2.totalDays);
      shortNote = `${shorterLbl} hanya ${shorterDays} hari. Perbandingan memakai rata-rata per hari.`;
    }
    const r1 = getPeriodRunningNote(p1);
    const r2 = getPeriodRunningNote(p2);
    const runningNotes = [];
    if (r1) runningNotes.push(r1);
    if (r2 && r2 !== r1) runningNotes.push(r2);

    const diffQty = Math.abs(s1.totalValue - s2.totalValue);
    const diffDays = Math.abs(s1.totalDays - s2.totalDays);
    const diffAvg = Math.abs(s1.avgPerDay - s2.avgPerDay);
    const m1Higher = s1.totalValue > s2.totalValue;
    const m2Higher = s2.totalValue > s1.totalValue;
    const m1HigherAvg = s1.avgPerDay > s2.avgPerDay;
    const m2HigherAvg = s2.avgPerDay > s1.avgPerDay;
    const isSameMenu = m1.id === m2.id;
    const legend1 = isSameMenu ? `${m1.nama} (${lbl1})` : m1.nama;
    const legend2 = isSameMenu ? `${m2.nama} (${lbl2})` : m2.nama;

    let sentence = 'Tidak ada selisih';
    if (diffQty > 0) {
      sentence = isSameMenu
        ? `Selisih: ${diffQty.toLocaleString('id-ID')} porsi lebih banyak terjual pada ${
            m1Higher ? `Periode 1 (${lbl1})` : `Periode 2 (${lbl2})`
          }`
        : `Selisih: ${diffQty.toLocaleString('id-ID')} porsi lebih banyak terjual pada ${
            m1Higher ? m1.nama : m2.nama
          }`;
    }

    const upArrow = `<i data-lucide="arrow-up" class="w-4 h-4 text-ink inline-block mr-1 align-text-bottom shrink-0" stroke-width="2"></i>`;

    const summaryTableHtml = isDiffDays
      ? `
        <div class="bg-white border border-line rounded-[12px] overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-white border-b border-line">
                <th class="py-4 px-4 text-left text-[12px] font-semibold uppercase tracking-wider text-ink-muted w-[26%]"></th>
                <th class="py-4 px-4 text-center text-[12px] font-bold uppercase tracking-wide text-ink w-[25%]">
                  <div>${escapeHtml(m1.nama)}</div>
                  <div class="text-[11px] font-medium text-ink-muted normal-case mt-0.5">${escapeHtml(lbl1)}</div>
                </th>
                <th class="py-4 px-4 text-center text-[12px] font-bold uppercase tracking-wide text-ink w-[25%]">
                  <div>${escapeHtml(m2.nama)}</div>
                  <div class="text-[11px] font-medium text-ink-muted normal-case mt-0.5">${escapeHtml(lbl2)}</div>
                </th>
                <th class="py-4 px-4 text-center text-[13px] font-bold uppercase tracking-wide text-ink w-[24%]">Selisih</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-line">
                <td class="py-5 px-4 text-[12px] font-semibold uppercase tracking-wider text-ink-muted text-center">Total Terjual</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${m1Higher ? upArrow : ''}${s1.totalValue.toLocaleString('id-ID')} porsi</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${m2Higher ? upArrow : ''}${s2.totalValue.toLocaleString('id-ID')} porsi</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums whitespace-nowrap">${diffQty.toLocaleString('id-ID')} porsi</td>
              </tr>
              <tr class="border-b border-line">
                <td class="py-5 px-4 text-[12px] font-semibold uppercase tracking-wider text-ink-muted text-center">Jumlah Hari</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${s1.totalDays}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${s2.totalDays}</td>
                <td class="py-5 px-4 text-[15px] font-medium text-ink text-center tabular-nums">${diffDays}</td>
              </tr>
              <tr class="bg-success-bg">
                <td class="py-5 px-4 text-[12px] font-bold uppercase tracking-wider text-ink text-center">Rata-rata per Hari</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${m1HigherAvg ? upArrow : ''}${formatDecimalID(s1.avgPerDay, 1)} porsi</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${m2HigherAvg ? upArrow : ''}${formatDecimalID(s2.avgPerDay, 1)} porsi</td>
                <td class="py-5 px-4 text-[15px] font-bold text-ink text-center tabular-nums whitespace-nowrap">${formatDecimalID(diffAvg, 1)} porsi</td>
              </tr>
            </tbody>
          </table>
        </div>`
      : '';

    mainEl.innerHTML = `
      <section class="space-y-4">
        <div class="flex items-center justify-between gap-3">
          <button
            type="button"
            id="btn-ow03-back-main"
            class="min-h-[44px] px-2 -ml-2 rounded-[8px] text-[13px] font-bold uppercase tracking-wide text-ink-muted hover:text-ink hover:bg-white inline-flex items-center gap-1.5 transition-colors"
          >
            <i data-lucide="arrow-left" class="w-4 h-4" stroke-width="1.75"></i>
            <span>Kembali ke Laporan</span>
          </button>
        </div>

        <div class="bg-white border border-line rounded-[12px] px-5 py-4">
          <h1 class="text-[22px] font-bold uppercase tracking-wide text-ink">Hasil Perbandingan</h1>
        </div>

        <!-- Two Header Cards Sejajar (menu name & period strictly #1F2421 on both) -->
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white border border-line rounded-[12px] p-4 space-y-2">
            <div class="flex items-center justify-between pb-2 border-b border-line gap-2">
              <span class="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-ink-muted">
                <span class="w-5 h-[2.5px] bg-primary rounded-full inline-block shrink-0"></span>
                Menu 1 (Solid)
              </span>
            </div>
            <div class="flex items-center justify-between gap-2 text-[13px]">
              <span class="text-ink-muted">Nama Menu:</span>
              <span class="font-semibold text-ink text-right truncate">${escapeHtml(m1.nama)}</span>
            </div>
            <div class="flex items-center justify-between gap-2 text-[13px]">
              <span class="text-ink-muted">Periode:</span>
              <span class="font-semibold text-ink text-right">${escapeHtml(lbl1)}</span>
            </div>
          </div>

          <div class="bg-white border border-line rounded-[12px] p-4 space-y-2">
            <div class="flex items-center justify-between pb-2 border-b border-line gap-2">
              <span class="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-ink-muted">
                <span class="w-5 border-t-[2.5px] border-dashed border-accent inline-block shrink-0"></span>
                Menu 2 (Putus-putus)
              </span>
            </div>
            <div class="flex items-center justify-between gap-2 text-[13px]">
              <span class="text-ink-muted">Nama Menu:</span>
              <span class="font-semibold text-ink text-right truncate">${escapeHtml(m2.nama)}</span>
            </div>
            <div class="flex items-center justify-between gap-2 text-[13px]">
              <span class="text-ink-muted">Periode:</span>
              <span class="font-semibold text-ink text-right">${escapeHtml(lbl2)}</span>
            </div>
          </div>
        </div>

        <div class="bg-white border border-line rounded-[12px] p-4 space-y-3">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-line flex-wrap">
            <h2 class="text-[16px] font-bold uppercase tracking-wide text-ink">Grafik 2 Menu</h2>
            <div class="flex items-center gap-4 text-[12px] font-medium text-ink-muted flex-wrap">
              <span class="inline-flex items-center gap-2">
                <span class="w-6 h-[2.5px] bg-primary inline-block rounded-full"></span>
                <span>${escapeHtml(legend1)}</span>
              </span>
              <span class="inline-flex items-center gap-2">
                <span class="w-6 border-t-[2.5px] border-dashed border-accent inline-block"></span>
                <span>${escapeHtml(legend2)}</span>
              </span>
            </div>
          </div>

          <div class="overflow-x-auto">
            ${renderDualLineSvg(rows, peakIdx, { isCurrency: false, unitLabel: 'porsi' })}
          </div>

          <div class="pt-3 border-t border-line text-[14px] font-semibold text-ink">
            ${escapeHtml(isDiffDays ? shortNote : sentence)}
          </div>
        </div>

        ${
          runningNotes.length > 0
            ? `<div class="bg-info-bg border border-line rounded-[12px] px-4 py-3 space-y-1.5">
                 ${runningNotes
                   .map(
                     (note) => `
                       <div class="flex items-start gap-2 text-[13px] text-info font-medium">
                         <i data-lucide="info" class="w-4 h-4 shrink-0 mt-0.5" stroke-width="1.5"></i>
                         <span>${escapeHtml(note)}</span>
                       </div>
                     `
                   )
                   .join('')}
               </div>`
            : ''
        }

        ${summaryTableHtml}
      </section>
    `;

    refreshIcons();
  }

  // ==========================================================================
  // 18. MODAL BANDINGKAN 2 PERIODE (OW02) & 2 MENU (OW03) — SESUAI WIREFRAME
  // ==========================================================================
  function openCompareModal(kind, reuseExisting = false) {
    state.popover = null;
    if (kind === 'ow02-compare') {
      const baseP1 =
        reuseExisting && state.ow02.compareP1
          ? clonePeriod(state.ow02.compareP1)
          : clonePeriod(state.ow02.period || getDefaultPeriod(state.ow02.timeline || 'mingguan'));
      const baseP2 =
        reuseExisting && state.ow02.compareP2
          ? clonePeriod(state.ow02.compareP2)
          : getPreviousPeriod(baseP1);
      state.ow02.compareDraft = {
        type1: baseP1.type,
        type2: baseP2.type,
        p1: baseP1,
        p2: baseP2,
        p1Error: '',
        p2Error: '',
        formError: '',
      };
      openModal({ type: 'ow02-compare' });
    } else {
      const baseP1 =
        reuseExisting && state.ow03.compareP1
          ? clonePeriod(state.ow03.compareP1)
          : clonePeriod(state.ow03.period || getDefaultPeriod(state.ow03.timeline || 'mingguan'));
      const baseP2 =
        reuseExisting && state.ow03.compareP2
          ? clonePeriod(state.ow03.compareP2)
          : getPreviousPeriod(baseP1);
      state.ow03.compareDraft = {
        menu1: reuseExisting ? state.ow03.compareMenu1 : state.ow03.selectedMenuId || '',
        menu2: reuseExisting ? state.ow03.compareMenu2 : '',
        menu1Error: '',
        menu2Error: '',
        type1: baseP1.type,
        type2: baseP2.type,
        p1: baseP1,
        p2: baseP2,
        p1Error: '',
        p2Error: '',
        formError: '',
      };
      openModal({ type: 'ow03-compare' });
    }
  }

  function renderModalPeriodCard(cardNum, type, period, hasError, errorMsg, align) {
    const today = getToday();
    const years = getAvailableYears();
    const slot = cardNum === 1 ? 'modal-p1' : 'modal-p2';
    const isOpen = state.popover && state.popover.slot === slot;
    const isP1 = cardNum === 1;
    const lineIndicator = isP1
      ? '<span class="w-4 h-[2.5px] bg-primary rounded-full inline-block shrink-0"></span>'
      : '<span class="w-4 border-t-[2.5px] border-dashed border-accent inline-block shrink-0"></span>';

    let fieldsHtml = '';
    if (type === 'mingguan') {
      const label = period && period.type === 'mingguan' ? formatPeriodLabel(period) : 'Pilih tanggal';
      const borderCls = hasError
        ? 'border-danger ring-2 ring-danger/15'
        : isOpen
          ? 'border-primary ring-2 ring-primary/15'
          : 'border-line hover:border-primary/60';
      fieldsHtml = `
        <div class="relative">
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Pilih Tanggal
          </label>
          <button
            type="button"
            data-picker-trigger="${slot}"
            data-picker-type="mingguan"
            data-picker-align="${align}"
            class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center gap-2 text-[13px] transition-colors ${borderCls}"
          >
            <i data-lucide="calendar" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
            <span class="truncate ${period && period.type === 'mingguan' ? 'text-ink font-medium' : 'text-ink-muted'}">${escapeHtml(label)}</span>
          </button>
          ${renderPopoverHtml(slot)}
        </div>
      `;
    } else if (type === 'bulanan') {
      const selYear = period && period.type === 'bulanan' ? period.year : today.getFullYear();
      const selMonth = period && period.type === 'bulanan' ? period.month : today.getMonth();
      const borderCls = hasError ? 'border-danger' : 'border-line focus:border-primary';
      fieldsHtml = `
        <div>
          <label for="${slot}-month" class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Bulan
          </label>
          <select
            id="${slot}-month"
            data-modal-month="${cardNum}"
            class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border bg-white text-[14px] text-ink focus:outline-none ${borderCls}"
          >
            ${BULAN_FULL.map((name, idx) => {
              const isFuture =
                selYear > today.getFullYear() ||
                (selYear === today.getFullYear() && idx > today.getMonth());
              return `<option value="${idx}" ${idx === selMonth ? 'selected' : ''} ${
                isFuture ? 'disabled' : ''
              }>${name}</option>`;
            }).join('')}
          </select>
        </div>
        <div>
          <label for="${slot}-year" class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Tahun
          </label>
          <select
            id="${slot}-year"
            data-modal-year="${cardNum}"
            class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border bg-white text-[14px] text-ink tabular-nums focus:outline-none ${borderCls}"
          >
            ${years
              .slice()
              .reverse()
              .map((y) => `<option value="${y}" ${y === selYear ? 'selected' : ''}>${y}</option>`)
              .join('')}
          </select>
        </div>
      `;
    } else if (type === 'tahunan') {
      const selYear = period && period.type === 'tahunan' ? period.year : today.getFullYear();
      fieldsHtml = `
        <div>
          <label for="${slot}-year-only" class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Tahun
          </label>
          <select
            id="${slot}-year-only"
            data-modal-year="${cardNum}"
            class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border ${hasError ? 'border-danger' : 'border-line focus:border-primary'} bg-white text-[14px] text-ink tabular-nums focus:outline-none"
          >
            ${years
              .slice()
              .reverse()
              .map((y) => `<option value="${y}" ${y === selYear ? 'selected' : ''}>${y}</option>`)
              .join('')}
          </select>
        </div>
      `;
    } else if (type === 'kustom') {
      const startStr = period && period.start ? formatDateDMY(period.start) : '';
      const endStr = period && period.end ? formatDateDMY(period.end) : '';
      const borderCls = hasError
        ? 'border-danger ring-2 ring-danger/15'
        : isOpen
          ? 'border-primary ring-2 ring-primary/15'
          : 'border-line hover:border-primary/60';
      fieldsHtml = `
        <div class="relative space-y-3">
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tanggal Mulai
            </label>
            <button
              type="button"
              data-picker-trigger="${slot}"
              data-picker-type="kustom"
              data-picker-align="${align}"
              class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center gap-2 text-[14px] tabular-nums transition-colors ${borderCls}"
            >
              <i data-lucide="calendar" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
              <span class="${startStr ? 'text-ink font-medium' : 'text-ink-muted'}">${escapeHtml(startStr || 'dd/mm/yyyy')}</span>
            </button>
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
              Tanggal Selesai
            </label>
            <button
              type="button"
              data-picker-trigger="${slot}"
              data-picker-type="kustom"
              data-picker-align="${align}"
              class="w-full min-h-[44px] px-3 rounded-[8px] border bg-white flex items-center gap-2 text-[14px] tabular-nums transition-colors ${borderCls}"
            >
              <i data-lucide="calendar" class="w-4 h-4 text-ink-muted shrink-0" stroke-width="1.5"></i>
              <span class="${endStr ? 'text-ink font-medium' : 'text-ink-muted'}">${escapeHtml(endStr || 'dd/mm/yyyy')}</span>
            </button>
          </div>
          ${renderPopoverHtml(slot)}
        </div>
      `;
    }

    return `
      <div class="bg-white border border-line rounded-[12px] p-4 flex flex-col gap-3 min-h-[286px] overflow-visible">
        <div class="flex items-center justify-between pb-2 border-b border-line">
          <div class="flex items-center gap-2">
            ${lineIndicator}
            <h3 class="text-[13px] font-bold uppercase tracking-wider text-ink">Periode ${cardNum}</h3>
          </div>
          <span class="text-[11px] text-ink-muted">${isP1 ? 'Garis solid' : 'Putus-putus'}</span>
        </div>

        <div>
          <label for="${slot}-type" class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Jenis Periode
          </label>
          <select
            id="${slot}-type"
            data-modal-type="${cardNum}"
            class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border border-line bg-white text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            <option value="mingguan" ${type === 'mingguan' ? 'selected' : ''}>Mingguan</option>
            <option value="bulanan" ${type === 'bulanan' ? 'selected' : ''}>Bulanan</option>
            <option value="tahunan" ${type === 'tahunan' ? 'selected' : ''}>Tahunan</option>
            <option value="kustom" ${type === 'kustom' ? 'selected' : ''}>Kustom</option>
          </select>
        </div>

        <div class="space-y-3 overflow-visible">
          ${fieldsHtml}
        </div>

        <p class="mt-auto min-h-[18px] text-[12px] leading-snug text-danger font-medium">${errorMsg ? escapeHtml(errorMsg) : ''}</p>
      </div>
    `;
  }

  function renderCompareModal(kind) {
    const isMenuMode = kind === 'ow03-compare';
    const draft = isMenuMode ? state.ow03.compareDraft : state.ow02.compareDraft;
    if (!draft) {
      closeModal();
      return;
    }

    const menus = getActiveMenus();
    const title = isMenuMode ? 'Bandingkan 2 Menu' : 'Bandingkan 2 Periode';

    const menuPickersHtml = isMenuMode
      ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="modal-menu1" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-1.5">
              Menu 1 <span class="text-danger">*</span>
            </label>
            <select
              id="modal-menu1"
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border bg-white text-[14px] text-ink focus:outline-none focus:ring-2 ${
                draft.menu1Error
                  ? 'border-danger focus:border-danger focus:ring-danger/15'
                  : 'border-line focus:border-primary focus:ring-primary/15'
              }"
            >
              <option value="">-- Pilih menu --</option>
              ${menus
                .map(
                  (m) =>
                    `<option value="${escapeHtml(m.id)}" ${draft.menu1 === m.id ? 'selected' : ''}>${escapeHtml(m.nama)}</option>`
                )
                .join('')}
            </select>
            <p class="min-h-[18px] text-[12px] leading-snug text-danger font-medium mt-1">${draft.menu1Error ? escapeHtml(draft.menu1Error) : ''}</p>
          </div>

          <div>
            <label for="modal-menu2" class="block text-[12px] font-semibold uppercase tracking-wider text-ink mb-1.5">
              Menu 2 <span class="text-danger">*</span>
            </label>
            <select
              id="modal-menu2"
              class="kd-select w-full min-h-[44px] px-3 rounded-[8px] border bg-white text-[14px] text-ink focus:outline-none focus:ring-2 ${
                draft.menu2Error
                  ? 'border-danger focus:border-danger focus:ring-danger/15'
                  : 'border-line focus:border-primary focus:ring-primary/15'
              }"
            >
              <option value="">-- Pilih menu --</option>
              ${menus
                .map(
                  (m) =>
                    `<option value="${escapeHtml(m.id)}" ${draft.menu2 === m.id ? 'selected' : ''}>${escapeHtml(m.nama)}</option>`
                )
                .join('')}
            </select>
            <p class="min-h-[18px] text-[12px] leading-snug text-danger font-medium mt-1">${draft.menu2Error ? escapeHtml(draft.menu2Error) : ''}</p>
          </div>
        </div>
      `
      : '';

    const alertHtml = draft.formError
      ? `
        <div role="alert" class="min-h-[44px] rounded-[8px] border border-danger bg-danger-bg px-3.5 py-2.5 flex items-center gap-2 text-[13px] font-medium text-danger">
          <i data-lucide="alert-circle" class="w-4 h-4 shrink-0" stroke-width="1.75"></i>
          <span>${escapeHtml(draft.formError)}</span>
        </div>
      `
      : `
        <div class="min-h-[44px] rounded-[8px] border border-line bg-info-bg px-3.5 py-2.5 flex items-center gap-2 text-[12px] font-medium text-info">
          <i data-lucide="info" class="w-4 h-4 shrink-0" stroke-width="1.5"></i>
          <span>Kedua periode harus berjenis sama. Rentang Kustom harus sama panjang.</span>
        </div>
      `;

    const dialogInnerHtml = `
      <!-- Header -->
      <div class="flex items-center justify-between gap-3 pb-4 border-b border-line">
        <div class="flex items-center gap-2.5">
          <i data-lucide="git-compare-arrows" class="w-5 h-5 text-primary shrink-0" stroke-width="1.75"></i>
          <h2 id="modal-compare-title" class="text-[18px] font-bold uppercase tracking-wide text-ink">${escapeHtml(title)}</h2>
        </div>
        <button
          type="button"
          data-modal-close="true"
          aria-label="Tutup modal"
          class="min-w-[44px] min-h-[44px] -mr-2 rounded-[8px] border border-line text-ink-muted hover:text-ink hover:bg-cream flex items-center justify-center transition-colors"
        >
          <i data-lucide="x" class="w-5 h-5" stroke-width="1.5"></i>
        </button>
      </div>

      <!-- Body -->
      <div class="mt-5 space-y-4 overflow-visible">
        ${menuPickersHtml}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-visible">
          ${renderModalPeriodCard(1, draft.type1, draft.p1, Boolean(draft.p1Error), draft.p1Error, 'left')}
          ${renderModalPeriodCard(2, draft.type2, draft.p2, Boolean(draft.p2Error), draft.p2Error, 'right')}
        </div>

        ${alertHtml}
      </div>

      <!-- Footer -->
      <div class="mt-5 pt-4 border-t border-line flex items-center justify-end gap-3">
        <button
          type="button"
          data-modal-close="true"
          class="min-h-[44px] px-6 rounded-[8px] border border-primary bg-white text-primary hover:bg-primary/5 text-[14px] font-semibold uppercase tracking-wide transition-colors"
        >
          Batal
        </button>
        <button
          type="button"
          id="btn-modal-submit-compare"
          class="min-h-[44px] px-6 rounded-[8px] bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold uppercase tracking-wide inline-flex items-center gap-2 transition-colors"
        >
          <i data-lucide="git-compare-arrows" class="w-4 h-4" stroke-width="1.75"></i>
          <span>Bandingkan</span>
        </button>
      </div>
    `;

    const existingDialog = modalRoot.querySelector
      ? modalRoot.querySelector('[data-compare-dialog="true"]')
      : null;
    if (existingDialog && modalRoot.dataset.openType === kind) {
      // Update dialog in place without re-creating backdrop or re-running modal-enter animation
      existingDialog.innerHTML = dialogInnerHtml;
      refreshIcons();
      return;
    }

    modalRoot.dataset.openType = kind;
    modalRoot.innerHTML = `
      <div
        data-modal-backdrop="true"
        class="fixed inset-0 z-50 bg-ink/45 flex items-start justify-center p-4 pt-10 sm:pt-14 overflow-y-auto"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-compare-title"
          data-compare-dialog="true"
          class="modal-enter relative bg-white border border-line rounded-[12px] w-full max-w-[680px] p-6 shadow-2xl overflow-visible mb-20"
        >
          ${dialogInnerHtml}
        </div>
      </div>
    `;

    modalRoot.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    refreshIcons();
  }

  function validateCompareDraft(kind) {
    const isMenuMode = kind === 'ow03-compare';
    const draft = isMenuMode ? state.ow03.compareDraft : state.ow02.compareDraft;
    const today = getToday();

    draft.p1Error = '';
    draft.p2Error = '';
    draft.formError = '';
    if (isMenuMode) {
      draft.menu1Error = '';
      draft.menu2Error = '';
    }

    let ok = true;

    if (isMenuMode) {
      if (!draft.menu1) {
        draft.menu1Error = 'Pilih menu terlebih dahulu';
        ok = false;
      }
      if (!draft.menu2) {
        draft.menu2Error = 'Pilih menu terlebih dahulu';
        ok = false;
      }
      if (!ok && !draft.formError) {
        draft.formError = 'Pilih menu terlebih dahulu.';
      }
    }

    const checkSinglePeriod = (p, type, errKey) => {
      if (!p) {
        draft[errKey] = 'Pilih periode terlebih dahulu';
        return false;
      }
      if (type === 'bulanan') {
        if (p.year > today.getFullYear() || (p.year === today.getFullYear() && p.month > today.getMonth())) {
          draft[errKey] = 'Bulan belum tersedia';
          return false;
        }
      }
      if (type === 'kustom') {
        const s = parseISODate(p.start);
        const e = parseISODate(p.end);
        if (!s || !e || compareDate(e, s) < 0 || compareDate(s, today) > 0 || compareDate(e, today) > 0) {
          draft[errKey] = 'Rentang tanggal tidak valid';
          return false;
        }
      }
      return true;
    };

    const p1Ok = checkSinglePeriod(draft.p1, draft.type1, 'p1Error');
    const p2Ok = checkSinglePeriod(draft.p2, draft.type2, 'p2Error');
    if (!p1Ok || !p2Ok) {
      if (!draft.formError) {
        draft.formError = draft.p1Error || draft.p2Error || 'Pilih periode terlebih dahulu.';
      }
      return false;
    }

    if (draft.type1 !== draft.type2) {
      draft.p1Error = 'Jenis periode harus sama';
      draft.p2Error = 'Jenis periode harus sama';
      draft.formError = 'Periode tidak sesuai. Jenis periode harus sama.';
      return false;
    }

    if (draft.type1 === 'kustom') {
      const len1 = diffDaysInclusive(parseISODate(draft.p1.start), parseISODate(draft.p1.end));
      const len2 = diffDaysInclusive(parseISODate(draft.p2.start), parseISODate(draft.p2.end));
      if (len1 !== len2) {
        draft.formError = 'Periode tidak sesuai. Panjang rentang kedua periode harus sama.';
        return false;
      }
    }

    return ok;
  }

  // ==========================================================================
  // 18B. EVENT HANDLERS FOR OW02, OW03, POPOVERS & COMPARE MODALS
  // ==========================================================================
  function handlePopoverInternalClick(e, rerenderFn) {
    if (!state.popover) return false;
    const p = state.popover;

    if (e.target.closest('[data-popover-cancel="true"]')) {
      state.popover = null;
      rerenderFn();
      return true;
    }

    const calNav = e.target.closest('[data-cal-nav]');
    if (calNav && !calNav.disabled) {
      if (calNav.dataset.calNav === 'prev') {
        if (p.viewMonth === 0) {
          p.viewMonth = 11;
          p.viewYear -= 1;
        } else {
          p.viewMonth -= 1;
        }
      } else {
        if (p.viewMonth === 11) {
          p.viewMonth = 0;
          p.viewYear += 1;
        } else {
          p.viewMonth += 1;
        }
      }
      rerenderFn();
      return true;
    }

    const calWeekBtn = e.target.closest('[data-cal-week]');
    if (calWeekBtn && !calWeekBtn.disabled) {
      const clicked = parseISODate(calWeekBtn.dataset.calWeek);
      const ws = getWeekStart(clicked);
      const we = getWeekEnd(ws);
      p.draftStart = toISODate(ws);
      p.draftEnd = toISODate(we);
      p.error = '';
      rerenderFn();
      return true;
    }

    const calDayBtn = e.target.closest('[data-cal-day]');
    if (calDayBtn) {
      const iso = calDayBtn.dataset.calDay;
      if (!p.draftStart || (p.draftStart && p.draftEnd)) {
        p.draftStart = iso;
        p.draftEnd = null;
        p.error = '';
      } else {
        p.draftEnd = iso;
        const s = parseISODate(p.draftStart);
        const en = parseISODate(p.draftEnd);
        const today = getToday();
        if (compareDate(en, s) < 0 || compareDate(s, today) > 0 || compareDate(en, today) > 0) {
          p.error = 'Rentang tanggal tidak valid';
        } else {
          p.error = '';
        }
      }
      rerenderFn();
      return true;
    }

    const myNav = e.target.closest('[data-month-year-nav]');
    if (myNav && !myNav.disabled) {
      p.viewYear += myNav.dataset.monthYearNav === 'prev' ? -1 : 1;
      p.error = '';
      rerenderFn();
      return true;
    }

    const pickMonthBtn = e.target.closest('[data-pick-month]');
    if (pickMonthBtn) {
      if (pickMonthBtn.dataset.pickMonthFuture === '1') {
        p.error = 'Bulan belum tersedia';
        rerenderFn();
        return true;
      }
      p.draftYear = p.viewYear;
      p.draftMonth = Number(pickMonthBtn.dataset.pickMonth);
      p.error = '';
      rerenderFn();
      return true;
    }

    const pickYearBtn = e.target.closest('[data-pick-year]');
    if (pickYearBtn) {
      const yr = Number(pickYearBtn.dataset.pickYear);
      commitPeriodToSlot(p.slot, { type: 'tahunan', year: yr }, '');
      state.popover = null;
      rerenderFn();
      return true;
    }

    if (e.target.closest('[data-popover-apply="true"]')) {
      if (p.type === 'mingguan') {
        if (p.draftStart && p.draftEnd) {
          commitPeriodToSlot(p.slot, { type: 'mingguan', start: p.draftStart, end: p.draftEnd }, '');
          state.popover = null;
        }
      } else if (p.type === 'bulanan') {
        const today = getToday();
        if (
          p.draftYear > today.getFullYear() ||
          (p.draftYear === today.getFullYear() && p.draftMonth > today.getMonth())
        ) {
          p.error = 'Bulan belum tersedia';
        } else {
          commitPeriodToSlot(p.slot, { type: 'bulanan', year: p.draftYear, month: p.draftMonth }, '');
          state.popover = null;
        }
      } else if (p.type === 'kustom') {
        const s = p.draftStart ? parseISODate(p.draftStart) : null;
        const en = p.draftEnd ? parseISODate(p.draftEnd) : null;
        const today = getToday();
        const invalid =
          !s ||
          !en ||
          compareDate(en, s) < 0 ||
          compareDate(s, today) > 0 ||
          compareDate(en, today) > 0;
        if (invalid) {
          if (p.slot.startsWith('modal-')) {
            commitPeriodToSlot(
              p.slot,
              p.draftStart ? { type: 'kustom', start: p.draftStart, end: p.draftEnd || '' } : null,
              'Rentang tanggal tidak valid'
            );
            state.popover = null;
          } else {
            p.error = 'Rentang tanggal tidak valid';
          }
        } else {
          commitPeriodToSlot(p.slot, { type: 'kustom', start: p.draftStart, end: p.draftEnd }, '');
          state.popover = null;
        }
      }
      rerenderFn();
      return true;
    }

    return false;
  }

  function handleReportClick(e) {
    const trigger = e.target.closest('[data-picker-trigger]');
    if (trigger) {
      const slot = trigger.dataset.pickerTrigger;
      const type = trigger.dataset.pickerType;
      const align = trigger.dataset.pickerAlign || 'left';
      const current = slot === 'ow02-main' ? state.ow02.period : state.ow03.period;
      openPopover(slot, type, current, align);
      return;
    }

    if (handlePopoverInternalClick(e, render)) return;

    // OW02 Timeline & Actions
    const ow02TimelineBtn = e.target.closest('[data-ow02-timeline]');
    if (ow02TimelineBtn) {
      const next = ow02TimelineBtn.dataset.ow02Timeline;
      state.popover = null;
      state.ow02.timeline = next;
      state.ow02.period = null;
      state.ow02.draftMonth = '';
      state.ow02.draftYear = '';
      render();
      return;
    }

    if (e.target.closest('#btn-ow02-open-compare')) {
      openCompareModal('ow02-compare', false);
      return;
    }

    if (e.target.closest('#btn-ow02-edit-compare')) {
      openCompareModal('ow02-compare', true);
      return;
    }

    if (e.target.closest('#btn-ow02-back-main')) {
      state.popover = null;
      state.ow02.view = 'main';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // OW03 Timeline & Actions
    const ow03TimelineBtn = e.target.closest('[data-ow03-timeline]');
    if (ow03TimelineBtn) {
      const next = ow03TimelineBtn.dataset.ow03Timeline;
      state.popover = null;
      state.ow03.timeline = next;
      state.ow03.period = null;
      state.ow03.draftMonth = '';
      state.ow03.draftYear = '';
      state.ow03.selectedMenuId = '';
      render();
      return;
    }

    const ow03PickMenu = e.target.closest('[data-ow03-pick-menu]');
    if (ow03PickMenu) {
      state.ow03.selectedMenuId = ow03PickMenu.dataset.ow03PickMenu;
      render();
      return;
    }

    if (e.target.closest('#btn-ow03-open-compare')) {
      openCompareModal('ow03-compare', false);
      return;
    }

    if (e.target.closest('#btn-ow03-edit-compare')) {
      openCompareModal('ow03-compare', true);
      return;
    }

    if (e.target.closest('#btn-ow03-back-main')) {
      state.popover = null;
      state.ow03.view = 'main';
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
  }

  function handleReportChange(e) {
    const mainMonthScope = e.target.dataset && e.target.dataset.mainMonth;
    if (mainMonthScope) {
      const mod = state[mainMonthScope];
      const raw = e.target.value;
      mod.draftMonth = raw === '' ? '' : Number(raw);
      if (mod.draftMonth !== '' && mod.draftYear !== '') {
        mod.period = { type: 'bulanan', year: mod.draftYear, month: mod.draftMonth };
      } else {
        mod.period = null;
      }
      render();
      return;
    }

    const mainYearScope = e.target.dataset && e.target.dataset.mainYear;
    if (mainYearScope) {
      const mod = state[mainYearScope];
      const raw = e.target.value;
      const newYr = raw === '' ? '' : Number(raw);
      const today = getToday();
      mod.draftYear = newYr;
      if (mod.timeline === 'bulanan') {
        if (newYr !== '' && newYr === today.getFullYear() && mod.draftMonth !== '' && mod.draftMonth > today.getMonth()) {
          mod.draftMonth = '';
        }
        if (mod.draftMonth !== '' && mod.draftYear !== '') {
          mod.period = { type: 'bulanan', year: mod.draftYear, month: mod.draftMonth };
        } else {
          mod.period = null;
        }
      } else {
        mod.period = newYr !== '' ? { type: 'tahunan', year: newYr } : null;
      }
      render();
      return;
    }
  }

  function handleModalReportClick(e) {
    const kind = state.modal.type;
    const draft = getActiveCompareDraft();
    if (!draft) return false;

    const trigger = e.target.closest('[data-picker-trigger]');
    if (trigger) {
      const slot = trigger.dataset.pickerTrigger;
      const type = trigger.dataset.pickerType;
      const align = trigger.dataset.pickerAlign || 'left';
      const current = slot === 'modal-p1' ? draft.p1 : draft.p2;
      if (state.popover && state.popover.slot === slot && state.popover.type === type) {
        state.popover = null;
      } else {
        const today = getToday();
        let viewYear = today.getFullYear();
        let viewMonth = today.getMonth();
        let draftStart = null;
        let draftEnd = null;
        if (current && current.start) {
          const s = parseISODate(current.start);
          if (s) {
            viewYear = s.getFullYear();
            viewMonth = s.getMonth();
          }
          draftStart = current.start;
          draftEnd = current.end || null;
        }
        state.popover = {
          slot,
          type,
          align,
          viewYear,
          viewMonth,
          draftStart,
          draftEnd,
          draftYear: today.getFullYear(),
          draftMonth: today.getMonth(),
          error: '',
          justOpened: true,
        };
      }
      renderModal();
      return true;
    }

    if (handlePopoverInternalClick(e, renderModal)) return true;

    // Clicking inside modal dialog but outside popover closes only the popover
    if (
      state.popover &&
      !e.target.closest('[data-popover-container]') &&
      !e.target.closest('[data-modal-close="true"]') &&
      !e.target.closest('#btn-modal-submit-compare')
    ) {
      state.popover = null;
      renderModal();
      return true;
    }

    if (e.target.closest('#btn-modal-submit-compare')) {
      state.popover = null;
      const valid = validateCompareDraft(kind);
      if (!valid) {
        renderModal();
        return true;
      }
      if (kind === 'ow02-compare') {
        state.ow02.compareP1 = clonePeriod(draft.p1);
        state.ow02.compareP2 = clonePeriod(draft.p2);
        state.ow02.view = 'compare-result';
      } else {
        state.ow03.compareMenu1 = draft.menu1;
        state.ow03.compareMenu2 = draft.menu2;
        state.ow03.compareP1 = clonePeriod(draft.p1);
        state.ow03.compareP2 = clonePeriod(draft.p2);
        state.ow03.view = 'compare-result';
      }
      closeModal();
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }

    return false;
  }

  function handleModalReportChange(e) {
    const draft = getActiveCompareDraft();
    if (!draft) return;

    if (e.target.id === 'modal-menu1') {
      draft.menu1 = e.target.value;
      draft.menu1Error = '';
      draft.formError = '';
      renderModal();
      return;
    }
    if (e.target.id === 'modal-menu2') {
      draft.menu2 = e.target.value;
      draft.menu2Error = '';
      draft.formError = '';
      renderModal();
      return;
    }

    const typeCard = e.target.dataset && e.target.dataset.modalType;
    if (typeCard) {
      const nextType = e.target.value;
      state.popover = null;
      if (typeCard === '1') {
        draft.type1 = nextType;
        draft.p1 = getDefaultPeriod(nextType);
        draft.p1Error = '';
      } else {
        draft.type2 = nextType;
        draft.p2 = getPreviousPeriod(getDefaultPeriod(nextType));
        draft.p2Error = '';
      }
      draft.formError = '';
      renderModal();
      return;
    }

    const monthCard = e.target.dataset && e.target.dataset.modalMonth;
    if (monthCard) {
      const key = monthCard === '1' ? 'p1' : 'p2';
      const errKey = monthCard === '1' ? 'p1Error' : 'p2Error';
      const yr = draft[key] ? draft[key].year : getToday().getFullYear();
      draft[key] = { type: 'bulanan', year: yr, month: Number(e.target.value) };
      draft[errKey] = '';
      draft.formError = '';
      renderModal();
      return;
    }

    const yearCard = e.target.dataset && e.target.dataset.modalYear;
    if (yearCard) {
      const key = yearCard === '1' ? 'p1' : 'p2';
      const typeKey = yearCard === '1' ? 'type1' : 'type2';
      const errKey = yearCard === '1' ? 'p1Error' : 'p2Error';
      const newYr = Number(e.target.value);
      const today = getToday();
      if (draft[typeKey] === 'bulanan') {
        let m = draft[key] ? draft[key].month : today.getMonth();
        if (newYr === today.getFullYear() && m > today.getMonth()) {
          m = today.getMonth();
        }
        draft[key] = { type: 'bulanan', year: newYr, month: m };
      } else {
        draft[key] = { type: 'tahunan', year: newYr };
      }
      draft[errKey] = '';
      draft.formError = '';
      renderModal();
      return;
    }
  }

  // --------------------------------------------------------------------------
  // 19. INITIAL BOOTSTRAP
  // --------------------------------------------------------------------------
  render();
})();
