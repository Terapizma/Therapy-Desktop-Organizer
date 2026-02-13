const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

const homeDir = os.homedir();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Settings
const categories = {
    'Images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'],
    'Videos': ['.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv'],
    'Documents': ['.pdf', '.doc', '.docx', '.txt', '.xlsx', '.ppt', '.pptx', '.csv'],
    'Music': ['.mp3', '.wav', '.flac', '.aac'],
    'Installers': ['.exe', '.msi', '.apk', '.dmg', '.iso'],
    'Archives': ['.zip', '.rar', '.7z', '.tar', '.gz'],
    'Code': ['.js', '.html', '.css', '.py', '.java', '.json', '.sql']
};

console.clear();
console.log('==============================================');
console.log('🧹 THERAPY DESKTOP ORGANIZER V2.0');
console.log('==============================================');
console.log('Where should we clean today?');
console.log('----------------------------------------------');
console.log('[1] Desktop');
console.log('[2] Downloads Folder');
console.log('[3] Documents Folder');
console.log('[4] Current Folder (Where this script is)');
console.log('[5] Custom Path');
console.log('[0] Exit');
console.log('----------------------------------------------');

rl.question('Select an option (0-5): ', (choice) => {
    
    let targetPath = '';

    switch(choice.trim()) {
        case '1': targetPath = path.join(homeDir, 'Desktop'); break;
        case '2': targetPath = path.join(homeDir, 'Downloads'); break;
        case '3': targetPath = path.join(homeDir, 'Documents'); break;
        case '4': targetPath = __dirname; break;
        case '5':
            rl.question('Paste the folder path here: ', (inputPath) => {
                startCleaning(inputPath);
            });
            return; 
        case '0': 
            console.log('See you later.');
            process.exit(0);
        default:
            console.log('Invalid choice.');
            process.exit(1);
    }

    if (choice !== '5') {
        startCleaning(targetPath);
    }
});

function startCleaning(folderPath) {
    folderPath = folderPath.replace(/"/g, '');

    console.log(`\n📂 Target: ${folderPath}`);
    
    if (!fs.existsSync(folderPath)) {
        console.log('❌ ERROR: Folder not found!');
        rl.close();
        return;
    }

    console.log('🚀 Starting operation...');

    fs.readdir(folderPath, (err, files) => {
        if (err) {
            console.error('Read Error:', err);
            rl.close();
            return;
        }

        let movedCount = 0;

        files.forEach(file => {
            if (file === 'organizer.js' || file.endsWith('.bat') || file.startsWith('.')) return;

            const oldPath = path.join(folderPath, file);
            
            try {
                if (fs.lstatSync(oldPath).isDirectory()) return;
            } catch (e) { return; }

            const ext = path.extname(file).toLowerCase();
            let categoryFolder = 'Others';
            
            for (const [category, extensions] of Object.entries(categories)) {
                if (extensions.includes(ext)) {
                    categoryFolder = category;
                    break;
                }
            }

            const targetCategoryPath = path.join(folderPath, categoryFolder);
            if (!fs.existsSync(targetCategoryPath)) {
                fs.mkdirSync(targetCategoryPath);
            }

            const newPath = path.join(targetCategoryPath, file);

            try {
                fs.renameSync(oldPath, newPath);
                console.log(`✅ ${file} -> [${categoryFolder}]`);
                movedCount++;
            } catch (err) {
                console.error(`❌ Failed to move ${file}.`);
            }
        });

        console.log('\n==============================================');
        if (movedCount === 0) {
            console.log("✨ Already clean! No files to organize.");
        } else {
            console.log(`🎉 DONE! Organized ${movedCount} files.`);
        }
        console.log('==============================================');
        
        rl.question('Press Enter to exit...', () => {
            rl.close();
        });
    });
}