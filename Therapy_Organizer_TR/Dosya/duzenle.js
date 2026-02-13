const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

// Kullan?c? Klasorunu Bul (C:\Users\KullaniciAdi)
const anaDizin = os.homedir();

// Arayuz Olu?tur (Soru sormak icin)
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Kategori Ayarlar?
const kategoriler = {
    'Resimler': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'],
    'Videolar': ['.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv'],
    'Belgeler': ['.pdf', '.doc', '.docx', '.txt', '.xlsx', '.ppt', '.pptx', '.csv'],
    'Muzikler': ['.mp3', '.wav', '.flac', '.aac'],
    'Kurulumlar': ['.exe', '.msi', '.apk', '.dmg', '.iso'],
    'Arsivler': ['.zip', '.rar', '.7z', '.tar', '.gz'],
    'Kodlama': ['.js', '.html', '.css', '.py', '.java', '.json', '.sql']
};

console.clear();
console.log('==============================================');
console.log('?? THERAPY MASAUSTU DUZENLEYICI V2.0');
console.log('==============================================');
console.log('Nereyi Duzenleyelim');
console.log('----------------------------------------------');
console.log('[1] Masaustu (Desktop)');
console.log('[2] indirilenler (Downloads)');
console.log('[3] Belgelerim (Documents)');
console.log('[4] Bu Klasor (Scriptin oldu?u yer)');
console.log('[5] Ozel Bir Yol Girece?im');
console.log('[0] Cikis yap');
console.log('----------------------------------------------');

rl.question('Secimin nedir (0-5): ', (secim) => {
    
    let hedefYol = '';

    switch(secim.trim()) {
        case '1': hedefYol = path.join(anaDizin, 'Desktop'); break;
        case '2': hedefYol = path.join(anaDizin, 'Downloads'); break;
        case '3': hedefYol = path.join(anaDizin, 'Documents'); break;
        case '4': hedefYol = __dirname; break;
        case '5':
            rl.question('Klasor yolunu yapistir: ', (girilenYol) => {
                baslatTemizlik(girilenYol);
            });
            return; 
        case '0': 
            console.log('Gorusuruz.');
            process.exit(0);
        default:
            console.log('Hatali secim yaptin.');
            process.exit(1);
    }

    if (secim !== '5') {
        baslatTemizlik(hedefYol);
    }
});

function baslatTemizlik(klasorYolu) {
    klasorYolu = klasorYolu.replace(/"/g, '');

    console.log(`\n?? Hedef: ${klasorYolu}`);
    
    if (!fs.existsSync(klasorYolu)) {
        console.log('? HATA: Boyle bir klasor bulamadim!');
        rl.close();
        return;
    }

    console.log('?? Operasyon basliyor...');

    fs.readdir(klasorYolu, (err, dosyalar) => {
        if (err) {
            console.error('Okuma hatasi:', err);
            rl.close();
            return;
        }

        let tasinanSayisi = 0;

        dosyalar.forEach(dosya => {
            if (dosya === 'duzenle.js' || dosya.endsWith('.bat') || dosya.startsWith('.')) return;

            const eskiYol = path.join(klasorYolu, dosya);
            
            try {
                if (fs.lstatSync(eskiYol).isDirectory()) return;
            } catch (e) { return; }

            const uzanti = path.extname(dosya).toLowerCase();
            let kategoriKlasoru = 'Digerleri';
            let bulundu = false;

            for (const [kategori, uzantilar] of Object.entries(kategoriler)) {
                if (uzantilar.includes(uzanti)) {
                    kategoriKlasoru = kategori;
                    bulundu = true;
                    break;
                }
            }
            const hedefKlasorYolu = path.join(klasorYolu, kategoriKlasoru);
            if (!fs.existsSync(hedefKlasorYolu)) {
                fs.mkdirSync(hedefKlasorYolu);
            }

            const yeniYol = path.join(hedefKlasorYolu, dosya);

            try {
                fs.renameSync(eskiYol, yeniYol);
                console.log(`? ${dosya} -> [${kategoriKlasoru}]`);
                tasinanSayisi++;
            } catch (hata) {
                console.error(`? ${dosya} tasinamadi. (Belki dosya aciktir)`);
            }
        });

        console.log('\n==============================================');
        if (tasinanSayisi === 0) {
            console.log("? Zaten tertemiz! Duzenlenecek dosya yok.");
        } else {
            console.log(`?? BITTI! Toplam ${tasinanSayisi} dosya duzenlendi.`);
        }
        console.log('==============================================');
        
        rl.question('Cikmak icin Enter\'a bas...', () => {
            rl.close();
        });
    });
}