#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const festivalsDir = path.join(__dirname, '../src/festivals');
const workflowPath = path.join(__dirname, '../.github/workflows/deploy.yml');

interface Festival {
    name: string;
    displayName: string;
}

function getFestivalFolders(): string[] {
    try {
        const items = fs.readdirSync(festivalsDir, { withFileTypes: true });
        return items
            .filter(item => item.isDirectory() && item.name !== 'template')
            .map(item => item.name);
    } catch (error) {
        console.error('❌ Error reading festivals directory:', (error as Error).message);
        process.exit(1);
    }
}

function updateWorkflowDropdown(): void {
    const festivalFolders = getFestivalFolders();
    const festivals: Festival[] = festivalFolders.map(name => ({
        name,
        displayName: name.charAt(0).toUpperCase() + name.slice(1)
    }));

    let workflowContent = fs.readFileSync(workflowPath, 'utf8');

    // Find the options block under workflow_dispatch
    const optionsRegex = /(options:\n)([\s\S]*?)(\n\s*default:)/m;
    const dropdownOptions = [
        '          - "all" # All festivals',
        ...festivals.map(festival =>
            `          - ${festival.name} # ${festival.displayName}`
        )
    ].join('\n');

    if (optionsRegex.test(workflowContent)) {
        workflowContent = workflowContent.replace(optionsRegex, `$1${dropdownOptions}$3`);
        fs.writeFileSync(workflowPath, workflowContent);
        console.log('✅ Updated workflow dropdown with festivals:');
        festivals.forEach(festival => {
            console.log(`   - ${festival.name} (${festival.displayName})`);
        });
    } else {
        console.error('❌ Could not find options section to replace');
        process.exit(1);
    }
}

console.log('🔄 Updating workflow dropdown...');
updateWorkflowDropdown();
console.log('\n✅ Done!'); 
