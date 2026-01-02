import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

// Setup paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const targetDir = path.join(__dirname, 'public', 'posters');

// Ensure directory exists
if (!fs.existsSync(targetDir)){
    fs.mkdirSync(targetDir, { recursive: true });
}

// 50 High-quality Unsplash Image IDs (Cinema/Dark/Moody style)
const imageIds = [
  "1536440136628-849c177e76a1", "1626814026160-2237a95fc5a0", "1506452819137-0422416856f8", "1478720568477-152d9b164e63", "1572293693249-1d2274439169",
  "1518676590629-3dcbd9c5a5c9", "1605806616949-1e87b487bc2a", "1485846234645-a62644f84728", "1535016120720-40c6874c3b1c", "1489599849927-2ee91cede3ba",
  "1512113569165-3344653fa77e", "1500462918059-b1a0cb512f1d", "1440404653325-ab127d49abc1", "1533929756472-a1b8686a225d", "1519681393797-a1e643e87375",
  "1626814026160-2237a95fc5a0", "1536440136628-849c177e76a1", "1559583904-793d51e5e87b", "1468276311530-50d28c398717", "1509347528160-9a9e33742cd4",
  "1596727147705-42a11ac36b20", "1550100136-e074fa9b653e", "1444703686981-a3abbc4d4fe3", "1534447677768-be436bb09401", "1518176258769-f227c798150e",
  "1451187580459-43490279c0fa", "1542204165-65bf26472b9b", "1516331138072-a8c7e11f0c3d", "1616530940355-351fabd9524b", "1460723237483-7a6dc9d0b212",
  "1500057618963-22dc9ecb2d23", "1456948590656-91e860953a78", "1536697246787-1d5db74164b3", "1531608139281-12759e359287", "1483832163935-84e1b8b7625c",
  "1522964943916-2a62883d6a2f", "1470725514032-411a7f0521e4", "1524383675043-4dc9b8c049d5", "1533613220913-5b8c078e4cb4", "1500916434205-0c77095b4122",
  "1541804797-2804b4d7f502", "1482160549825-59d1b6140933", "1492684223066-81342ee5ff30", "1532453288672-3a27e9be9efd", "1508435144889-132d73fc051f",
  "1470116892389-0de5d9770b2c", "1504198458649-3128b932f49e", "1446776811953-b23d57bd21aa", "1515549832467-8783363e19b6", "1505775561242-727b7fba20f0"
];

const downloadImage = (url, filename) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filename);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filename, () => {}); // Delete the file async. (But we don't check the result)
      reject(err);
    });
  });
};

console.log("🎬 MoodFlix Image Installer Starting...");
console.log(`📂 Downloading 50 posters to: ${targetDir}`);

(async () => {
    for (let i = 0; i < imageIds.length; i++) {
        const id = imageIds[i];
        const fileName = `movie-${i + 1}.jpg`;
        const url = `https://images.unsplash.com/photo-${id}?q=80&w=400&auto=format&fit=crop`;
        
        try {
            await downloadImage(url, path.join(targetDir, fileName));
            process.stdout.write(`\r✅ Downloaded ${i + 1}/50`);
        } catch (error) {
            console.error(`\n❌ Error downloading ${fileName}:`, error.message);
        }
    }
    console.log("\n✨ All posters installed successfully! You can now run the app.");
})();