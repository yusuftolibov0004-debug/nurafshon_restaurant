export type MenuItem = {
  name: string
  desc: string
  price: string
}

export type MenuCategory = {
  id: string
  label: string
  items: MenuItem[]
}

export const menuData: MenuCategory[] = [
  {
    id: 'shashlik',
    label: 'Shashlik turlari',
    items: [
      { name: "Qo'y go'shti shashlik", desc: 'Dimlangan ziravorlarda, ko\'mirda pishirilgan', price: '35 000 so\'m' },
      { name: "Mol go'shti shashlik", desc: 'Yumshoq filey qismidan tayyorlangan', price: '38 000 so\'m' },
      { name: 'Jigar shashlik', desc: 'Yog\' bilan o\'ralgan, an\'anaviy uslubda', price: '28 000 so\'m' },
      { name: 'Qiyma (lula) kabob', desc: 'Maxsus ziravorli qiyma go\'shtdan', price: '26 000 so\'m' },
      { name: 'Tovuq shashlik', desc: 'Marinadlangan, yumshoq va sersuv', price: '24 000 so\'m' },
      { name: 'Sabzavotli shashlik', desc: 'Baqlajon, qalampir va pomidordan', price: '18 000 so\'m' },
    ],
  },
  {
    id: 'issiq',
    label: 'Issiq taomlar',
    items: [
      { name: "O'zbek osh (palov)", desc: "Qo'y go'shti va sabzi bilan", price: '30 000 so\'m' },
      { name: 'Norin', desc: "Qo'lda tortilgan xamir va go'sht", price: '32 000 so\'m' },
      { name: "Lag'mon", desc: "Qo'lda tortilgan, sabzavotli sho'rva bilan", price: '28 000 so\'m' },
      { name: 'Manti', desc: "Bug'da pishirilgan, qovurilgan piyoz bilan", price: '24 000 so\'m' },
      { name: 'Shurva', desc: "Qaynatilgan go'sht va sabzavotlar bilan", price: '22 000 so\'m' },
      { name: 'Somsa', desc: 'Tandirda pishirilgan, qatlamali xamirdan', price: '12 000 so\'m' },
    ],
  },
  {
    id: 'salat',
    label: 'Salatlar',
    items: [
      { name: 'Achchiq-chuchuk', desc: "Pomidor, piyoz va ko'katlardan", price: '15 000 so\'m' },
      { name: "Ko'k salat", desc: "Mavsumiy yashil ko'katlar", price: '12 000 so\'m' },
      { name: 'Tashkent salati', desc: 'Bodring, pomidor, qatiq sousi bilan', price: '16 000 so\'m' },
      { name: 'Achchiq turshilar', desc: 'Uy sharoitida tuzlangan turshilar', price: '14 000 so\'m' },
    ],
  },
  {
    id: 'ichimlik',
    label: 'Ichimliklar',
    items: [
      { name: "Ko'k choy / Qora choy", desc: 'Choynak hisobida', price: '8 000 so\'m' },
      { name: 'Ayron', desc: "Sovutilgan, uy qatig'idan", price: '10 000 so\'m' },
      { name: 'Tabiiy sharbatlar', desc: 'Mavsumiy mevalardan', price: '15 000 so\'m' },
      { name: 'Gazlangan ichimliklar', desc: 'Turli xil brendlar', price: '10 000 so\'m' },
    ],
  },
]