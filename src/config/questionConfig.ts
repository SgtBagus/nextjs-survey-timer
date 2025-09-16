export interface QuestionType {
  id: number
  text: string
  options: string[]
}

export const QUESTION_LiSTS: QuestionType[] = [
  {
    id: 1,
    text: 'Apa hobi yang paling sering kamu lakukan?',
    options: ['Membaca', 'Olahraga', 'Menonton Film']
  },
  {
    id: 2,
    text: 'Genre musik apa yang paling kamu sukai?',
    options: ['Pop', 'Rock', 'Jazz']
  },
  {
    id: 3,
    text: 'Minuman apa yang paling sering kamu pilih?',
    options: ['Kopi', 'Teh', 'Jus']
  },
  {
    id: 4,
    text: 'Transportasi apa yang paling sering kamu gunakan?',
    options: ['Motor', 'Mobil', 'Transportasi Umum']
  },
  {
    id: 5,
    text: 'Platform media sosial apa yang paling sering kamu gunakan?',
    options: ['Instagram', 'TikTok', 'Twitter']
  },
  {
    id: 6,
    text: 'Destinasi liburan favorit mu?',
    options: ['Pantai', 'Gunung', 'Kota Besar']
  },
  {
    id: 7,
    text: 'Bahasa asing apa yang ingin kamu kuasai?',
    options: ['Inggris', 'Jepang', 'Korea']
  },
  {
    id: 8,
    text: 'Olahraga apa yang paling kamu suka?',
    options: ['Sepak Bola', 'Basket', 'Bulu Tangkis']
  },
  {
    id: 9,
    text: 'Jenis buku apa yang paling kamu suka?',
    options: ['Fiksi', 'Non-fiksi', 'Komik']
  },
  {
    id: 10,
    text: 'Makanan ringan favorit mu?',
    options: ['Keripik', 'Cokelat', 'Kue']
  }
]

export const SURVEY_DURATION: number = 60 // dalam detik
export const DISABlE_TIMER: boolean = false
