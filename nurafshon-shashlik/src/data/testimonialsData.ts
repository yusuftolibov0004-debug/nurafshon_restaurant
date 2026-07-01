export type Testimonial = {
  name: string
  role: string
  stars: string
  text: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Aziz Karimov',
    role: 'Doimiy mijoz',
    stars: '★★★★★',
    text: "Shu hududdagi eng mazali shashlik shu yerda. Go'sht juda yumshoq va xushbo'y, xizmat ham tez.",
  },
  {
    name: 'Dilnoza Yusupova',
    role: 'Tadbir mijozi',
    stars: '★★★★★',
    text: "Oilaviy tadbirimizni shu yerda o'tkazdik — zal juda qulay, xizmat ko'rsatish ham a'lo darajada bo'ldi.",
  },
  {
    name: 'Sherzod Toshev',
    role: 'Yangi mijoz',
    stars: '★★★★☆',
    text: 'Narxlar mos, ovqat mazali. Palov va shashlikni alohida tavsiya qilaman.',
  },
  {
    name: 'Nodira Rashidova',
    role: 'Doimiy mijoz',
    stars: '★★★★★',
    text: "Tez-tez tashrif buyuraman, har safar bir xil yuqori sifat va issiq munosabat.",
  },
]