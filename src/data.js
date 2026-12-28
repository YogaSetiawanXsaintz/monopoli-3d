// ===== ISI GAME: nama, harga, kartu, teks. Semua teks: [Indonesia, English] =====
export const GAME=['Raja','Kota'];
export const NEED=3;            // berapa negara sewarna supaya boleh membangun (dari 4)
export const START_CASH=1500,PAY=200;
// kelompok warna: [warna, biaya bangun]
export const GROUPS={A:['#ff5a4d',50],B:['#ff9f1c',60],C:['#e84fa0',80],D:['#7b52e0',100],E:['#1e9bf0',120],F:['#17a673',150],G:['#3448b5',180]};
const N=[['id','Indonesia','Indonesia',1,'Borobudur'],['my','Malaysia','Malaysia',3,'Kuala Lumpur'],['th','Thailand','Thailand',5,'Wat Arun'],['sg','Singapura','Singapore','sg','Marina Bay'],
['cn','China','China',11,'Great Wall'],['kr','Korea Selatan','South Korea',10,'Seoul'],['jp','Jepang','Japan',9,'Fuji'],['ph','Filipina','Philippines','ph','Banaue'],
['vn','Vietnam','Vietnam',7,'Ha Long'],['nz','Selandia Baru','New Zealand','nz','Aoraki'],['ae','UAE','UAE',14,'Dubai'],['mx','Meksiko','Mexico',20,'Chichén Itzá'],
['ca','Kanada','Canada','ca','Toronto'],['in','India','India',13,'Taj Mahal'],['tr','Turki','Türkiye',15,'Cappadocia'],['sa','Arab Saudi','Saudi Arabia','sa','Riyadh'],
['eg','Mesir','Egypt',17,'Giza'],['br','Brasil','Brazil',19,'Sugarloaf'],['ru','Rusia','Russia','ru','Moscow'],['ch','Swiss','Switzerland',25,'Matterhorn'],
['nl','Belanda','Netherlands',22,'Kinderdijk'],['es','Spanyol','Spain','es','Barcelona'],['it','Italia','Italy',23,'Pisa'],['de','Jerman','Germany','de','Berlin'],
['fr','Prancis','France',27,'Paris'],['gb','Inggris','England',28,'London'],['us','USA','USA',31,'New York'],['au','Australia','Australia',30,'Sydney']];
const SP={0:['start','Start','Start'],9:['penjara','Penjara','Jail','jail'],18:['festival','Festival','Festival','fest'],27:['masuk-penjara','Masuk Penjara','Go to Jail','gojail'],4:['dana-umum','Dana Umum','Community Fund','fund'],22:['dana-umum','Dana Umum','Community Fund','fund'],13:['kesempatan','Kesempatan','Chance','chance'],31:['kesempatan','Kesempatan','Chance','chance']};
export const slug=s=>s.toLowerCase().trim().replace(/[\s_]+/g,'-');
export const TILES=[];{let j=0;for(let i=0;i<36;i++){if(SP[i]){const[s,a,b,k]=SP[i];TILES.push({k:k||s,n:[a,b],m:k||s,slot:'petak/'+s})}else{const c=N[j],q=j>>2;TILES.push({k:'land',n:[c[1],c[2]],flag:j,m:c[3],mark:c[4],g:'ABCDEFG'[q],price:[60,100,140,180,220,270,330][q]+j%4*10,slot:'negara/'+slug(c[1])});j++}}}
export const JAIL=TILES.findIndex(t=>t.k=='jail'),GOJAIL=TILES.findIndex(t=>t.k=='gojail');
export const cost=i=>GROUPS[TILES[i].g][1];
const r5=x=>Math.round(x/5)*5;
export const rents=i=>{const p=TILES[i].price;return[r5(p*.1),r5(p*.45),r5(p*1.2),r5(p*2.2),r5(p*3.2)]};
export const COLORS=['#ff4f45','#1e7ff0','#17a673','#8a4fd0'];
// karakter bawaan; karakter lain bertambah sendiri dari folder models/karakter
export const CHARS=[{id:'raka',name:'Raka'},{id:'nala',name:'Nala'},{id:'togi',name:'Togi'},{id:'mika',name:'Mika'}];
const jp=TILES.findIndex(t=>t.n[0]=='Jepang');
export const FUND=[
 {t:['Arisan kampung jatuh ke tanganmu!','You won the neighbourhood savings pool!'],pay:120,m:'cheer'},
 {t:['Bayar biaya rumah sakit.','Pay your hospital bill.'],pay:-100,m:'sad'},
 {t:['Koperasi nelayan membagi untung.','The fishing co-op shares its profit.'],pay:80,m:'cheer'},
 {t:['Atap balai kota bocor. Ikut patungan.','The town hall roof leaks. Chip in.'],pay:-50,m:'sad'},
 {t:['Kartu Bebas Penjara! Simpan sampai dibutuhkan.','Jail Pass! Keep it until you need it.'],free:1,m:'cheer'},
 {t:['Kamu ulang tahun! Tiap pemain memberi $25.','Your birthday! Each player gives you $25.'],each:25,m:'cheer'},
 {t:['Beasiswa anak kota cair.','A city scholarship comes through.'],pay:100,m:'happy'},
 {t:['Ketahuan membuang sampah ke kanal. Masuk penjara!','Caught dumping rubbish in the canal. Go to jail!'],jail:1,m:'shock'}];
export const CHANCE=[
 {t:['Angin kencang! Maju 3 petak.','Strong tailwind! Move ahead 3 spaces.'],move:3,m:'happy'},
 {t:['Salah naik perahu. Mundur 2 petak.','Wrong boat. Go back 2 spaces.'],move:-2,m:'shock'},
 {t:['Pulang ke Start dan ambil gajimu.','Return to Start and collect your pay.'],to:0,m:'cheer'},
 {t:['Kamu masuk area terlarang. Masuk penjara!','You entered a restricted area. Go to jail!'],jail:1,m:'shock'},
 {t:['Kartu Bebas Penjara! Simpan sampai dibutuhkan.','Jail Pass! Keep it until you need it.'],free:1,m:'cheer'},
 {t:['Video liburanmu viral!','Your holiday video goes viral!'],pay:150,m:'cheer'},
 {t:['Badai! Bayar $30 untuk tiap bangunanmu.','Storm! Pay $30 for each of your buildings.'],fix:30,m:'sad'},
 {t:['Undangan terbang ke Jepang.','You are invited to fly to Japan.'],to:jp,m:'happy'},
 {t:['Traktir semua pemain, $20 per orang.','Treat everyone, $20 per player.'],each:-20,m:'sad'}];
export const T={
 tag:['Keliling dunia, beli negara, jadi raja kota.','Tour the world, buy countries, rule the city.'],
 bots:['Lawan komputer','Play vs computer'],pass:['Main bergantian','Pass and play'],cont:['Lanjutkan permainan','Continue game'],
 rules:['Cara bermain','How to play'],gal:['Lihat semua kartu','See all cards'],
 setup:['Pilih karaktermu','Choose your character'],nplay:['Jumlah pemain','Players'],nround:['Batas putaran','Round limit'],nolim:['Bebas','None'],
 go:['Mulai main','Start game'],back:['Kembali','Back'],name:['Nama','Name'],player:['Pemain','Player'],
 roll:['Lempar dadu','Roll dice'],manage:['Kelola','Manage'],trade:['Tukar','Trade'],end:['Selesai','End turn'],
 turn:['Giliran','Turn'],round:['Putaran','Round'],buy:['Beli','Buy'],skip:['Lewati','Skip'],price:['Harga','Price'],
 rent:['Sewa','Rent'],rset:['Punya 3 sewarna','Own 3 of a colour'],h:['rumah','house(s)'],resort:['Resor','Resort'],
 build:['Bangun','Build'],sell:['Jual rumah','Sell house'],mort:['Gadai','Mortgage'],redeem:['Tebus','Redeem'],
 bcost:['Biaya bangun','Build cost'],owner:['Pemilik','Owner'],none:['Belum ada','None yet'],mortd:['Digadaikan','Mortgaged'],
 one:['Punya 1','Own 1'],two:['Punya keduanya','Own both'],close:['Tutup','Close'],ok:['Lanjut','Continue'],
 pay:['Bayar','Pay'],take:['Ambil','Collect'],keep:['Simpan kartu','Keep card'],gojail:['Masuk penjara','Go to jail'],usefree:['Pakai Kartu Bebas','Use Jail Pass'],
 injail:['Kamu di penjara','You are in jail'],jailhow:['Lempar dadu kembar, bayar $50, atau pakai Kartu Bebas. Percobaan ketiga yang gagal wajib bayar.','Roll a double, pay $50, or use a Jail Pass. After a third failed try you must pay.'],
 tryd:['Coba dadu kembar','Try for a double'],noprop:['Belum punya negara. Beli dulu saat mendarat.','No countries yet. Buy one when you land on it.'],
 debt:['Uangmu kurang','You are short of cash'],need:['Harus bayar','You owe'],bank:['Nyatakan bangkrut','Declare bankruptcy'],
 offer:['Tawarkan','Send offer'],youget:['Kamu dapat','You get'],yougive:['Kamu beri','You give'],nothing:['Tidak ada','Nothing'],cash:['Uang tambahan darimu','Extra cash from you'],
 withp:['Tukar dengan','Trade with'],acc:['Terima','Accept'],rej:['Tolak','Decline'],offq:['menawarkan pertukaran','offers a trade'],
 deal:['Sepakat! Negara berpindah tangan.','Deal! Countries change hands.'],nodeal:['Tawaran ditolak.','Offer declined.'],
 win:['Menang!','You win!'],lose:['Kalah','You lose'],wealth:['Kekayaan','Net worth'],again:['Main lagi','Play again'],menu:['Menu utama','Main menu'],
 room:['Main bareng (mabar)','Play with friends'],rmake:['Buat room','Create room'],rjoin:['Masuk','Join'],rcode:['Kode room','Room code'],rhave:['Punya kode dari teman?','Have a code from a friend?'],rshare:['Kirim kode ini ke temanmu','Send this code to your friends'],
 rcopy:['Salin kode','Copy code'],rlink:['Salin link','Copy link'],rcopied:['Tersalin','Copied'],rbots:['Isi kursi kosong dengan komputer','Fill empty seats with computers'],rstart:['Mulai','Start'],rwaith:['Menunggu host memulai…','Waiting for the host to start…'],rempty:['Menunggu teman…','Waiting for a friend…'],rhost:['Host','Host'],ryou:['Kamu','You'],
 rcon:['Menyambungkan…','Connecting…'],rnf:['Room tidak ditemukan. Cek lagi kodenya, pastikan pembuat room masih membuka game, dan semua memakai versi terbaru.','Room not found. Check the code, make sure the host still has the game open, and that everyone has the latest version.'],rfull:['Room sudah penuh (4 pemain).','The room is full (4 players).'],rstarted:['Permainan di room itu sudah dimulai.','That room has already started.'],roff:['Main bareng belum aktif di sini.','Play with friends is not active here yet.'],rnet:['Gagal tersambung. Cek internetmu lalu coba lagi.','Could not connect. Check your internet and try again.'],rgone:['Host menutup room.','The host closed the room.'],
 sur:['menyerah','gave up'],surb:['Menyerah','Give up'],surq:['Yakin menyerah?','Give up?'],sur2:['Semua negaramu dilepas dan kamu dihitung kalah. Lawanmu langsung menang.','You lose all your countries and take a loss. Your opponent wins right away.'],sur3:['Semua negaramu dilepas dan kamu dihitung kalah. Pemain lain tetap lanjut.','You lose all your countries and take a loss. The others keep playing.'],
 surme:['Kamu menyerah','You gave up'],surme2:['Hitungannya kalah. Pemain lain masih main, kamu boleh menonton sampai selesai.','It counts as a loss. The others are still playing, and you can watch until the end.'],watch:['Tonton','Watch'],raway:['terputus. Kalau tidak kembali dalam 60 detik, dianggap menyerah.','is offline. If they are not back in 60 seconds, they give up.'],rself:['Koneksimu terputus. Menyambung lagi…','You are offline. Reconnecting…'],rover:['Permainan itu sudah selesai. Kamu keluar lebih dari 1 menit, jadi dihitung kalah.','That game is over. You were away for more than a minute, so it counts as a loss.'],rek:['Rekor mabar kamu','Your multiplayer record'],mng:['menang','won'],kal:['kalah','lost'],
 gfx:['Gambar','Graphics'],gauto:['Otomatis','Auto'],g0:['Ringan','Light'],g1:['Sedang','Medium'],g2:['Bagus','High'],
 rwait:['Menunggu','Waiting for'],rlost:['terputus','offline'],rback:['Kembali ke room','Back to room'],rupd:['Versi baru tersedia','New version available'],later:['Nanti','Later'],updo:['Update','Update'],uready:['Siap dipasang','Ready to install'],uallow:['Izinkan Raja Kota memasang aplikasi, lalu kembali ke sini','Allow Raja Kota to install apps, then come back here'],uerr:['Gagal mengunduh. Coba lagi nanti.','Download failed. Try again later.'],
 rquit:['Kalau keluar, kamu punya 60 detik untuk kembali lewat menu utama. Lebih dari itu dianggap menyerah.','If you leave, you have 60 seconds to come back from the main menu. After that you give up.'],
 upd:['Versi baru tersedia','New version available'],later:['Nanti','Later'],updo:['Update','Update'],uready:['Siap dipasang','Ready to install'],uallow:['Izinkan Raja Kota memasang aplikasi, lalu kembali ke sini','Allow Raja Kota to install apps, then come back here'],uerr:['Gagal mengunduh. Coba lagi nanti.','Download failed. Try again later.'],
 quit:['Keluar ke menu? Permainan tersimpan di giliran terakhir.','Leave to menu? The game is saved at the last turn.'],stay:['Tetap main','Keep playing'],
 mfee:['menerima gaji $200','collects $200 pay'],toJ:['masuk penjara','goes to jail'],outJ:['bebas dari penjara','is out of jail'],
 bought:['membeli','buys'],paidto:['membayar sewa ke','pays rent to'],pot:['Kas festival','Festival pot'],gotpot:['memenangkan kas festival','wins the festival pot'],
 bust:['bangkrut','is bankrupt'],built:['membangun di','builds on'],dbl:['Dadu kembar! Main lagi.','Double! Go again.'],dbl3:['Tiga kali kembar, kebut-kebutan!','Three doubles in a row, speeding!'],
 bot:['Komputer','Computer'],out:['Bangkrut','Out'],load:['Menyiapkan kota…','Preparing the city…'],err:['3D tidak bisa berjalan di browser ini. Coba Chrome terbaru.','3D cannot run in this browser. Try the latest Chrome.']};
export const RULES=[
 ['Tiap pemain mulai dengan $1.500. Lewat Start dapat $200.','Everyone starts with $1,500. Passing Start earns $200.'],
 ['Mendarat di negara kosong: boleh beli. Di negara orang lain: bayar sewa.','Land on a free country: you may buy it. On someone else’s: pay rent.'],
 ['Punya 3 dari 4 negara sewarna: sewa dasar jadi dua kali, dan kamu boleh membangun sampai 3 rumah lalu resor.','Own 3 of the 4 countries in a colour: base rent doubles and you may build up to 3 houses, then a resort.'],
 ['Dana Umum dan Kesempatan: ambil kartu dan ikuti isinya.','Community Fund and Chance: draw a card and follow it.'],
 ['Pembayaran kartu ke bank terkumpul di kas Festival. Mendarat di sana, kasnya milikmu.','Card payments to the bank fill the Festival pot. Land there to win it.'],
 ['Mendarat di Masuk Penjara, dapat kartunya, atau tiga kali dadu kembar: langsung ke penjara tanpa gaji.','Land on Go to Jail, draw its card, or roll three doubles: straight to jail, no pay.'],
 ['Uang habis? Jual rumah atau gadaikan negara. Kalau tetap kurang, kamu bangkrut.','Out of cash? Sell houses or mortgage countries. Still short, and you are bankrupt.'],
 ['Menang: jadi yang terakhir bertahan, atau paling kaya saat putaran habis.','Win: be the last one standing, or the richest when rounds run out.']];
