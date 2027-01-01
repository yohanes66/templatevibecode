export type SubjectId = 'math' | 'language' | 'science'
type Base = {prompt: string; explanation: string}
export type Choice = Base & {type: 'choice'; options: string[]; answer: number; count?: number; groups?: number[]}
export type Order = Base & {type: 'order'; words: string[]; answer: string[]}
export type Match = Base & {type: 'match'; pairs: [string, string][]}
export type Slide = Base & {type: 'slide'; min: number; max: number; answer: number}
export type Sort = Base & {type: 'sort'; items: {id: string; label: string; image?: string}[]; answer: string[]}
export type Swipe = Base & {type: 'swipe'; cards: {image: string; text: string; right: boolean}[]}
export type Question = Choice | Order | Match | Slide | Sort | Swipe
/** `story` has one sentence per picture: story-1.webp, story-2.webp and so on. */
export type Lesson = {id: string; subject: SubjectId; number: number; title: string; description: string; minutes: number; intro: string; story?: string[]; questions: Question[]}

const q = (prompt: string, options: string[], answer: number, explanation: string, scene?: {count?: number; groups?: number[]}): Choice => ({type: 'choice', prompt, options, answer, explanation, ...scene})
const o = (prompt: string, words: string[], answer: string[], explanation: string): Order => ({type: 'order', prompt, words, answer, explanation})
const m = (prompt: string, pairs: [string, string][], explanation: string): Match => ({type: 'match', prompt, pairs, explanation})
const slide = (prompt: string, min: number, max: number, answer: number, explanation: string): Slide => ({type: 'slide', prompt, min, max, answer, explanation})
const sort = (prompt: string, items: [id: string, label: string, image?: string][], answer: string[], explanation: string): Sort => ({type: 'sort', prompt, items: items.map(([id, label, image]) => ({id, label, image})), answer, explanation})
const swipe = (cards: [image: string, text: string, right: boolean][], explanation: string): Swipe => ({type: 'swipe', prompt: 'Benar atau salah? Geser kartunya.', cards: cards.map(([image, text, right]) => ({image, text, right})), explanation})

/** Three worlds, three lessons each. `helper` and `prop` stand next to the path, `prize` is in the chest at the end. */
export const subjects = [
  {id: 'math' as const, name: 'Matematika', world: 'Lembah Angka', helper: 'piko-build', prop: 'prop-math', prize: 'abacus'},
  {id: 'language' as const, name: 'Bahasa Indonesia', world: 'Hutan Cerita', helper: 'piko-story', prop: 'prop-language', prize: 'pen'},
  {id: 'science' as const, name: 'IPAS', world: 'Pulau Penemuan', helper: 'piko-explore', prop: 'prop-science', prize: 'globe'},
]

/** Everything Piko can carry. With `stars` it is on the reward track, the others are in the chests. */
export const treasures = [
  {id: 'compass', name: 'Kompas', note: 'Selalu tahu arah', image: 'compass', color: '#4b9c8f', stars: 6},
  {id: 'hat', name: 'Topi', note: 'Untuk penjelajah', image: 'prize-hat', color: '#d9a441', stars: 12},
  {id: 'medal', name: 'Medali', note: 'Rajin belajar', image: 'medal', color: '#5b7be0', stars: 18},
  {id: 'telescope', name: 'Teropong', note: 'Melihat jauh', image: 'prize-telescope', color: '#4b9c8f', stars: 27},
  {id: 'abacus', name: 'Sempoa emas', note: 'Dari Lembah Angka', image: 'prize-abacus', color: '#f0b23a', stars: 0},
  {id: 'pen', name: 'Pena ajaib', note: 'Dari Hutan Cerita', image: 'prize-pen', color: '#e4826c', stars: 0},
  {id: 'globe', name: 'Bola dunia', note: 'Dari Pulau Penemuan', image: 'prize-globe', color: '#4b9c8f', stars: 0},
]

export const lessons: Lesson[] = [
  {id:'math-1',subject:'math',number:1,title:'Teman bilangan',description:'Kenali bilangan dan jumlah benda.',minutes:4,intro:'Bilangan membantu kita menghitung benda di sekitar. Yuk hitung perlahan bersama Piko!',questions:[
  q('Berapa banyak kotak di bawah ini?',['4','5','6','7'],2,'Ada 6 kotak. Kita bisa menghitung satu per satu.',{count:6}),
  slide('Geser ke bilangan yang datang tepat setelah 19.',10,30,20,'20 datang tepat setelah 19.'),
  m('Pasangkan bilangan dengan namanya.',[['12','Dua belas'],['15','Lima belas'],['20','Dua puluh']],'Kamu sudah menghubungkan lambang bilangan dengan cara membacanya.'),
  sort('Urutkan dari yang paling kecil.',[['21','21'],['9','9'],['30','30'],['14','14']],['9','14','21','30'],'9 paling kecil, lalu 14, 21, dan 30.')
  ]},
  {id:'math-2',subject:'math',number:2,title:'Jago penjumlahan',description:'Tambah bilangan dengan cara seru.',minutes:5,intro:'Penjumlahan adalah menggabungkan dua kelompok. Jika Piko punya 4 apel dan mendapat 3 lagi, jumlahnya menjadi 7!',questions:[
  q('Piko punya 4 kelereng. Dia mendapat 3 lagi. Berapa jumlahnya?',['6','7','8','9'],1,'4 + 3 = 7. Gabungkan kedua kelompok.',{groups:[4,3]}),
  slide('Berapakah 18 + 12?',20,40,30,'18 + 10 = 28, lalu tambahkan 2. Hasilnya 30.'),
  m('Pasangkan soal dengan hasilnya.',[['8 + 5','13'],['10 + 7','17'],['6 + 3','9']],'Hebat! Penjumlahan bisa diselesaikan dengan menghitung maju.'),
  q('Di kebun ada 14 mangga dan 6 jambu. Berapa total buahnya?',['18','19','20','21'],2,'14 + 6 = 20 buah.',{groups:[14,6]})
  ]},
  {id:'math-3',subject:'math',number:3,title:'Pola dan perkalian',description:'Kenali kelompok yang sama banyak.',minutes:6,intro:'Perkalian adalah penjumlahan berulang. Tiga kelompok berisi 2 benda sama dengan 2 + 2 + 2.',questions:[
  q('Ada 3 keranjang, masing-masing berisi 2 apel. Berapa apel?',['5','6','8','9'],1,'3 × 2 = 6. Ada tiga kelompok berisi dua.',{groups:[2,2,2]}),
  slide('Lanjutkan pola: 5, 10, 15, …',10,30,20,'Setiap bilangan bertambah 5, jadi 15 + 5 = 20.'),
  m('Temukan pasangan yang tepat.',[['2 × 4','8'],['3 × 5','15'],['4 × 3','12']],'Perkalian dapat dibayangkan sebagai kelompok yang sama banyak.'),
  q('4 + 4 + 4 sama dengan…',['2 × 4','3 × 4','4 × 4','3 + 4'],1,'Ada tiga angka 4, jadi 3 × 4.',{groups:[4,4,4]})
  ]},
  {id:'language-1',subject:'language',number:1,title:'Kata-kata ajaib',description:'Kenali makna dan pasangan kata.',minutes:4,intro:'Setiap kata punya arti. Kita bisa menggunakan kata berbeda untuk mengungkapkan makna yang mirip.',questions:[
  q('Kata yang mirip artinya dengan “gembira” adalah…',['Sedih','Senang','Marah','Lelah'],1,'Gembira dan senang memiliki arti yang mirip.'),
  m('Pasangkan kata dengan lawan katanya.',[['Besar','Kecil'],['Panas','Dingin'],['Cepat','Lambat']],'Kata yang berlawanan disebut antonim.'),
  q('Mana kata yang menunjukkan benda?',['Berlari','Buku','Indah','Pelan'],1,'Buku adalah nama benda yang bisa kita pegang.')
  ]},
  {id:'language-2',subject:'language',number:2,title:'Susun ceritamu',description:'Buat kalimat yang mudah dipahami.',minutes:5,intro:'Kalimat yang baik punya urutan yang jelas. Mulailah dengan siapa yang melakukan kegiatan.',questions:[
  o('Susun kata menjadi kalimat yang benar.',['buku','membaca','Nara'],['Nara','membaca','buku'],'Nara membaca buku. Kalimat ini memiliki subjek, kata kerja, dan objek.'),
  q('Kalimat tanya diakhiri tanda…',['Titik (.)','Koma (,)','Tanda tanya (?)','Tanda seru (!)'],2,'Tanda tanya dipakai ketika kita bertanya.'),
  o('Susun kalimat tentang Piko.',['menyiram','Piko','tanaman'],['Piko','menyiram','tanaman'],'Urutan yang jelas: Piko menyiram tanaman.'),
  q('Pilih kalimat sapaan yang sopan.',['Hei, pergi!','Selamat pagi, Bu Guru.','Aku tidak peduli.','Berikan itu!'],1,'Sapaan selamat pagi menunjukkan sikap santun.')
  ]},
  {id:'language-3',subject:'language',number:3,title:'Detektif cerita',description:'Cari informasi dari bacaan pendek.',minutes:6,intro:'Baca ceritanya pelan-pelan. Kamu boleh melihatnya lagi kapan saja.',story:['Pagi hari, Rani pergi ke taman bersama Piko.','Mereka melihat kupu-kupu di atas bunga.','Lalu mereka memungut sampah supaya taman tetap bersih.','Setelah itu, mereka duduk dan beristirahat.'],questions:[
  q('Ke mana Rani dan Piko pergi?',['Pasar','Sekolah','Taman','Pantai'],2,'Cerita menyebutkan bahwa Rani pergi ke taman.'),
  q('Kapan mereka pergi?',['Pagi hari','Siang hari','Sore hari','Malam hari'],0,'Peristiwa terjadi pada pagi hari.'),
  q('Mengapa mereka memungut sampah?',['Agar taman bersih','Agar cepat pulang','Untuk bermain','Agar hujan turun'],0,'Mereka membantu menjaga kebersihan taman.'),
  sort('Urutkan ceritanya dari awal.',[['3','Memungut sampah','story-3'],['1','Masuk ke taman','story-1'],['4','Duduk beristirahat','story-4'],['2','Melihat kupu-kupu','story-2']],['1','2','3','4'],'Mereka datang, melihat kupu-kupu, memungut sampah, lalu beristirahat.'),
  q('Sikap Rani dan Piko dalam cerita adalah…',['Malas','Peduli lingkungan','Tidak sabar','Ceroboh'],1,'Memungut sampah menunjukkan kepedulian pada lingkungan.')
  ]},
  {id:'science-1',subject:'science',number:1,title:'Kenalan dengan tanaman',description:'Temukan bagian dan fungsi tumbuhan.',minutes:5,intro:'Tumbuhan punya akar, batang, dan daun. Setiap bagian membantu tumbuhan tumbuh dan hidup.',questions:[
  q('Bagian tanaman yang menyerap air dari tanah adalah…',['Bunga','Daun','Akar','Buah'],2,'Akar menyerap air dan mineral dari tanah.'),
  m('Pasangkan bagian tanaman dengan tugasnya.',[['Akar','Menyerap air'],['Batang','Menopang tanaman'],['Daun','Membuat makanan']],'Setiap bagian memiliki fungsi yang berbeda.'),
  swipe([['card-cactus','Kaktus bisa menyimpan air di batangnya.',true],['card-flowers','Semua bunga berwarna merah.',false],['card-wilted','Tanaman tetap subur tanpa disiram.',false]],'Kaktus menyimpan air, warna bunga bermacam-macam, dan tanaman perlu air.'),
  q('Cara merawat tanaman yang baik adalah…',['Tidak pernah menyiram','Menyiram secukupnya','Mencabut akarnya','Menutup semua daunnya'],1,'Air secukupnya membantu tanaman tumbuh sehat.')
  ]},
  {id:'science-2',subject:'science',number:2,title:'Perjalanan air',description:'Jelajahi perubahan wujud benda.',minutes:5,intro:'Air bisa berubah menjadi es atau uap. Perubahan suhu membuat wujud benda berubah.',questions:[
  q('Es yang dibiarkan di tempat hangat akan…',['Mencair','Membeku','Menghilang seketika','Menjadi kayu'],0,'Es menerima panas dan berubah menjadi air cair.'),
  m('Pasangkan perubahan wujud dengan contohnya.',[['Membeku','Air menjadi es'],['Mencair','Es menjadi air'],['Menguap','Air menjadi uap']],'Suhu memengaruhi perubahan wujud benda.'),
  swipe([['card-ice','Es terbuat dari air.',true],['card-kettle','Air yang dipanaskan berubah menjadi es.',false],['card-rain','Hujan turun dari awan.',true]],'Es adalah air yang membeku, air panas menjadi uap, dan hujan turun dari awan.'),
  q('Mana yang termasuk benda cair?',['Batu','Pensil','Air','Buku'],2,'Air mengikuti bentuk wadahnya dan dapat mengalir.')
  ]},
  {id:'science-3',subject:'science',number:3,title:'Bumi rumah kita',description:'Jaga lingkungan bersama Piko.',minutes:6,intro:'Bumi adalah rumah bersama bagi manusia, hewan, dan tumbuhan. Tindakan kecil bisa membantu menjaganya.',questions:[
  swipe([['card-bottle','Botol plastik bisa didaur ulang.',true],['card-river','Sampah boleh dibuang ke sungai.',false],['card-lamp','Lampu sebaiknya menyala terus di siang hari.',false]],'Plastik bisa didaur ulang, sungai harus bersih, dan lampu yang mati menghemat energi.'),
  q('Saat selesai mencuci tangan, kita sebaiknya…',['Membiarkan keran terbuka','Menutup keran','Membuka semua keran','Menuang air ke lantai'],1,'Menutup keran menghemat air bersih.'),
  m('Pasangkan tindakan dengan manfaatnya.',[['Menanam pohon','Udara lebih segar'],['Memilah sampah','Lingkungan lebih bersih'],['Mematikan lampu','Menghemat energi']],'Kebiasaan kecil membantu menjaga lingkungan.'),
  q('Bagaimana cara membantu hewan di sekitar?',['Merusak sarangnya','Mengejarnya','Menjaga habitatnya','Membuang sampah ke habitatnya'],2,'Menjaga habitat membantu hewan tetap aman.')
  ]},
]

export const subjectById = (id: SubjectId) => subjects.find((s) => s.id === id)!
export const lessonById = (id: string) => lessons.find((l) => l.id === id)
export const lessonsOf = (id: SubjectId) => lessons.filter((l) => l.subject === id)
