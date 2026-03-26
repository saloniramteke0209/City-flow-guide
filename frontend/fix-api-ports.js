import fs from 'fs';
import path from 'path';

const srcDir = './src';

// Function to replace port in file
function replacePortInFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const originalContent = content;
        
        // Replace localhost:3000 with localhost:5000
        const updatedContent = content.replace(/localhost:3000/g, 'localhost:5000');
        
        if (originalContent !== updatedContent) {
            fs.writeFileSync(filePath, updatedContent, 'utf8');
            console.log(`✅ Fixed: ${filePath}`);
            return true;
        }
        return false;
    } catch (error) {
        console.error(`❌ Error processing ${filePath}:`, error.message);
        return false;
    }
}

// Function to recursively find and fix files
function findAndFixFiles(dir) {
    const files = fs.readdirSync(dir);
    let fixedCount = 0;
    
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            fixedCount += findAndFixFiles(filePath);
        } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
            if (replacePortInFile(filePath)) {
                fixedCount++;
            }
        }
    }
    
    return fixedCount;
}

console.log('🔧 Fixing API ports from 3000 to 5000...\n');

try {
    const fixedCount = findAndFixFiles(srcDir);
    console.log(`\n🎉 Fixed ${fixedCount} files!`);
    console.log('🚀 All API calls now point to localhost:5000');
    console.log('\n📝 Restart your frontend server:');
    console.log('   cd "Demo-Traffic--main\\frontend"');
    console.log('   npm.cmd run dev');
} catch (error) {
    console.error('❌ Error:', error.message);
}
