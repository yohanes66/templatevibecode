export type SubjectId='math'|'language'|'science'
type Choice={type:'choice';prompt:string;options:string[];answer:number;explanation:string;visual?:SubjectId;count?:number;groups?:number[]}
type Order={type:'order';prompt:string;words:string[];answer:string[];explanation:string}
type Match={type:'match';prompt:string;pairs:[string,string][];explanation:string}
export type Question=Choice|Order|Match
export type Lesson={id:string;subject:SubjectId;number:number;title:string;description:string;minutes:number;intro:string;questions:Question[]}
const q=(prompt:string,options:string[],answer:number,explanation:string,visual?:SubjectId,count?:number,groups?:number[]):Choice=>({type:'choice',prompt,options,answer,explanation,visual,count,groups})
const o=(prompt:string,words:string[],answer:string[],explanation:string):Order=>({type:'order',prompt,words,answer,explanation})
const m=(prompt:string,pairs:[string,string][],explanation:string):Match=>({type:'match',prompt,pairs,explanation})
export const subjects=[
 {id:'math' as const,name:'Matematika',world:'Lembah Angka',subtitle:'Hitung, ukur, dan temukan pola.',color:'#dd9039',tone:'math',chapter:'Bilangan dan pola',asset:'math'},
 {id:'language' as const,name:'Bahasa Indonesia',world:'Hutan Cerita',subtitle:'Bertualang dengan kata dan cerita.',color:'#6b7dbd',tone:'language',chapter:'Kata dan kalimat',asset:'language'},
 {id:'science' as const,name:'IPAS',world:'Pulau Penemuan',subtitle:'Kenali alam di sekitarmu.',color:'#34937b',tone:'science',chapter:'Alam dan kehidupan',asset:'science'}
]
export const lessons:Lesson[]=[
 {id:'math-1',subject:'math',number:1,title:'Teman bilangan',description:'Kenali bilangan dan jumlah benda.',minutes:4,intro:'Bilangan membantu kita menghitung benda di sekitar. Yuk hitung perlahan bersama Piko!',questions:[
  q('Berapa banyak kotak di bawah ini?',['4','5','6','7'],2,'Ada 6 kotak. Kita bisa menghitung satu per satu.','math',6),
  q('Bilangan setelah 19 adalah…',['18','20','21','29'],1,'20 datang tepat setelah 19.','math'),
  m('Pasangkan bilangan dengan namanya.',[['12','Dua belas'],['15','Lima belas'],['20','Dua puluh']],'Kamu sudah menghubungkan lambang bilangan dengan cara membacanya.')
 ]},
 {id:'math-2',subject:'math',number:2,title:'Jago penjumlahan',description:'Tambah bilangan dengan cara seru.',minutes:5,intro:'Penjumlahan adalah menggabungkan dua kelompok. Jika Piko punya 4 apel dan mendapat 3 lagi, jumlahnya menjadi 7!',questions:[
  q('Piko punya 4 kelereng. Dia mendapat 3 lagi. Berapa jumlahnya?',['6','7','8','9'],1,'4 + 3 = 7. Gabungkan kedua kelompok.','math',undefined,[4,3]),
  q('Berapakah 18 + 12?',['20','28','30','32'],2,'18 + 10 = 28, lalu tambahkan 2. Hasilnya 30.','math'),
  m('Pasangkan soal dengan hasilnya.',[['8 + 5','13'],['10 + 7','17'],['6 + 3','9']],'Hebat! Penjumlahan bisa diselesaikan dengan menghitung maju.'),
  q('Di kebun ada 14 mangga dan 6 jambu. Berapa total buahnya?',['18','19','20','21'],2,'14 + 6 = 20 buah.','math',undefined,[14,6])
 ]},
 {id:'math-3',subject:'math',number:3,title:'Pola dan perkalian',description:'Kenali kelompok yang sama banyak.',minutes:6,intro:'Perkalian adalah penjumlahan berulang. Tiga kelompok berisi 2 benda sama dengan 2 + 2 + 2.',questions:[
  q('Ada 3 keranjang, masing-masing berisi 2 apel. Berapa apel?',['5','6','8','9'],1,'3 × 2 = 6. Ada tiga kelompok berisi dua.','math',undefined,[2,2,2]),
  q('Lanjutkan pola: 5, 10, 15, …',['16','18','20','25'],2,'Setiap bilangan bertambah 5.','math'),
  m('Temukan pasangan yang tepat.',[['2 × 4','8'],['3 × 5','15'],['4 × 3','12']],'Perkalian dapat dibayangkan sebagai kelompok yang sama banyak.'),
  q('4 + 4 + 4 sama dengan…',['2 × 4','3 × 4','4 × 4','3 + 4'],1,'Ada tiga angka 4, jadi 3 × 4.','math',undefined,[4,4,4])
 ]},
 {id:'language-1',subject:'language',number:1,title:'Kata-kata ajaib',description:'Kenali makna dan pasangan kata.',minutes:4,intro:'Setiap kata punya arti. Kita bisa menggunakan kata berbeda untuk mengungkapkan makna yang mirip.',questions:[
  q('Kata yang mirip artinya dengan “gembira” adalah…',['Sedih','Senang','Marah','Lelah'],1,'Gembira dan senang memiliki arti yang mirip.','language'),
  m('Pasangkan kata dengan lawan katanya.',[['Besar','Kecil'],['Panas','Dingin'],['Cepat','Lambat']],'Kata yang berlawanan disebut antonim.'),
  q('Mana kata yang menunjukkan benda?',['Berlari','Buku','Indah','Pelan'],1,'Buku adalah nama benda yang bisa kita pegang.','language')
 ]},
 {id:'language-2',subject:'language',number:2,title:'Susun ceritamu',description:'Buat kalimat yang mudah dipahami.',minutes:5,intro:'Kalimat yang baik punya urutan yang jelas. Mulailah dengan siapa yang melakukan kegiatan.',questions:[
  o('Susun kata menjadi kalimat yang benar.',['buku','membaca','Nara','.'],['Nara','membaca','buku','.'],'Nara membaca buku. Kalimat ini memiliki subjek, kata kerja, dan objek.'),
  q('Kalimat tanya diakhiri tanda…',['Titik (.)','Koma (,)','Tanda tanya (?)','Tanda seru (!)'],2,'Tanda tanya dipakai ketika kita bertanya.','language'),
  o('Susun kalimat tentang Piko.',['menyiram','Piko','tanaman','.'],['Piko','menyiram','tanaman','.'],'Urutan yang jelas: Piko menyiram tanaman.'),
  q('Pilih kalimat sapaan yang sopan.',['Hei, pergi!','Selamat pagi, Bu Guru.','Aku tidak peduli.','Berikan itu!'],1,'Sapaan selamat pagi menunjukkan sikap santun.','language')
 ]},
 {id:'language-3',subject:'language',number:3,title:'Detektif cerita',description:'Cari informasi dari bacaan pendek.',minutes:6,intro:'Bacaan: Pagi hari, Rani pergi ke taman bersama Piko. Mereka melihat kupu-kupu dan memungut sampah agar taman tetap bersih.',questions:[
  q('Ke mana Rani dan Piko pergi?',['Pasar','Sekolah','Taman','Pantai'],2,'Cerita menyebutkan bahwa Rani pergi ke taman.','language'),
  q('Kapan mereka pergi?',['Pagi hari','Siang hari','Sore hari','Malam hari'],0,'Peristiwa terjadi pada pagi hari.','language'),
  q('Mengapa mereka memungut sampah?',['Agar taman bersih','Agar cepat pulang','Untuk bermain','Agar hujan turun'],0,'Mereka membantu menjaga kebersihan taman.','language'),
  q('Sikap Rani dan Piko dalam cerita adalah…',['Malas','Peduli lingkungan','Tidak sabar','Ceroboh'],1,'Memungut sampah menunjukkan kepedulian pada lingkungan.','language')
 ]},
 {id:'science-1',subject:'science',number:1,title:'Kenalan dengan tanaman',description:'Temukan bagian dan fungsi tumbuhan.',minutes:5,intro:'Tumbuhan punya akar, batang, dan daun. Setiap bagian membantu tumbuhan tumbuh dan hidup.',questions:[
  q('Bagian tanaman yang menyerap air dari tanah adalah…',['Bunga','Daun','Akar','Buah'],2,'Akar menyerap air dan mineral dari tanah.','science'),
  m('Pasangkan bagian tanaman dengan tugasnya.',[['Akar','Menyerap air'],['Batang','Menopang tanaman'],['Daun','Membuat makanan']],'Setiap bagian memiliki fungsi yang berbeda.'),
  q('Tanaman membutuhkan cahaya matahari untuk…',['Membuat makanan','Menjadi batu','Berjalan','Mengeluarkan suara'],0,'Tumbuhan menggunakan cahaya matahari untuk membuat makanan.','science'),
  q('Cara merawat tanaman yang baik adalah…',['Tidak pernah menyiram','Menyiram secukupnya','Mencabut akarnya','Menutup semua daunnya'],1,'Air secukupnya membantu tanaman tumbuh sehat.','science')
 ]},
 {id:'science-2',subject:'science',number:2,title:'Perjalanan air',description:'Jelajahi perubahan wujud benda.',minutes:5,intro:'Air bisa berubah menjadi es atau uap. Perubahan suhu membuat wujud benda berubah.',questions:[
  q('Es yang dibiarkan di tempat hangat akan…',['Mencair','Membeku','Menghilang seketika','Menjadi kayu'],0,'Es menerima panas dan berubah menjadi air cair.','science'),
  m('Pasangkan perubahan wujud dengan contohnya.',[['Membeku','Air menjadi es'],['Mencair','Es menjadi air'],['Menguap','Air menjadi uap']],'Suhu memengaruhi perubahan wujud benda.'),
  q('Ketika air dipanaskan, sebagian air akan…',['Menjadi tanah','Menguap','Menjadi pasir','Mengeras'],1,'Air yang menerima panas dapat berubah menjadi uap.','science'),
  q('Mana yang termasuk benda cair?',['Batu','Pensil','Air','Buku'],2,'Air mengikuti bentuk wadahnya dan dapat mengalir.','science')
 ]},
 {id:'science-3',subject:'science',number:3,title:'Bumi rumah kita',description:'Jaga lingkungan bersama Piko.',minutes:6,intro:'Bumi adalah rumah bersama bagi manusia, hewan, dan tumbuhan. Tindakan kecil bisa membantu menjaganya.',questions:[
  q('Sampah plastik sebaiknya…',['Dibuang ke sungai','Dipilah dan didaur ulang','Dibakar di halaman','Ditinggalkan di jalan'],1,'Memilah dan mendaur ulang sampah membantu mengurangi pencemaran.','science'),
  q('Saat selesai mencuci tangan, kita sebaiknya…',['Membiarkan keran terbuka','Menutup keran','Membuka semua keran','Menuang air ke lantai'],1,'Menutup keran menghemat air bersih.','science'),
  m('Pasangkan tindakan dengan manfaatnya.',[['Menanam pohon','Udara lebih segar'],['Memilah sampah','Lingkungan lebih bersih'],['Mematikan lampu','Menghemat energi']],'Kebiasaan kecil membantu menjaga lingkungan.'),
  q('Bagaimana cara membantu hewan di sekitar?',['Merusak sarangnya','Mengejarnya','Menjaga habitatnya','Membuang sampah ke habitatnya'],2,'Menjaga habitat membantu hewan tetap aman.','science')
 ]}
]
export const subjectById=(id:SubjectId)=>subjects.find(s=>s.id===id)!
export const lessonById=(id:string)=>lessons.find(l=>l.id===id)
export const lessonGroup=(s:SubjectId)=>lessons.filter(l=>l.subject===s)
export const shuffledRight=(pairs:[string,string][])=>pairs.map(p=>p[1]).reverse()
