#!/usr/bin/env node

/**
 * Script zur Anwendung eines Multiplikators auf alle Rezept-Rohstoffe
 * Verwendung: node applyMultiplierToRecipes.js <multiplier> [version]
 * 
 * Beispiele:
 * node applyMultiplierToRecipes.js 1.25          // Multiplikator 1.25x auf aktuelle Version
 * node applyMultiplierToRecipes.js 2.0 1.0       // Multiplikator 2.0x auf Version 1.0
 */

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);

if (args.length === 0) {
    console.log('Fehler: Multiplikator erforderlich');
    console.log('Verwendung: node applyMultiplierToRecipes.js <multiplier> [version]');
    console.log('\nBeispiele:');
    console.log('  node applyMultiplierToRecipes.js 1.25');
    console.log('  node applyMultiplierToRecipes.js 2.0 1.0');
    process.exit(1);
}

const multiplier = parseFloat(args[0]);
const version = args[1] || '';

if (isNaN(multiplier) || multiplier <= 0) {
    console.error('Fehler: Multiplikator muss eine positive Zahl sein');
    process.exit(1);
}

// Bestimme die Quelldatei
let sourceFilename;
if (version === '') {
    sourceFilename = 'data.json';
} else if (version === '1.0') {
    sourceFilename = 'data1.0.json';
} else if (version === '1.0-ficsmas') {
    sourceFilename = 'data1.0-ficsmas.json';
} else {
    console.error(`Fehler: Unbekannte Version "${version}"`);
    console.error('Verfügbare Versionen: "" (current), "1.0", "1.0-ficsmas"');
    process.exit(1);
}

// Erstelle Ziel-Dateiname mit Multiplikator
const multiplierStr = multiplier.toString().replace('.', '_');
const targetFilename = version === '' 
    ? `data${multiplierStr}x.json`
    : `data${version.replace('.', '_')}-${multiplierStr}x.json`;

const sourcePath = path.join(__dirname, 'data', sourceFilename);
const targetPath = path.join(__dirname, 'data', targetFilename);

console.log(`📖 Lese Quelldatei: ${sourcePath}`);
console.log(`🔄 Wende Multiplikator ${multiplier}x an...`);
console.log(`💾 Speichere als: ${targetPath}\n`);

try {
    // Lese JSON
    const data = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
    
    if (!data.recipes) {
        console.error('Fehler: Keine Rezepte in der Datei gefunden');
        process.exit(1);
    }

    let recipesChanged = 0;
    let ingredientsChanged = 0;

    // Durchlaufe alle Rezepte
    for (const recipeKey in data.recipes) {
        const recipe = data.recipes[recipeKey];
        
        if (recipe.ingredients && Array.isArray(recipe.ingredients)) {
            let hasChanges = false;
            
            // Multipliziere alle Rohstoffe (ingredients)
            for (const ingredient of recipe.ingredients) {
                const originalAmount = ingredient.amount;
                ingredient.amount = parseFloat((ingredient.amount * multiplier).toFixed(10));
                
                if (originalAmount !== ingredient.amount) {
                    ingredientsChanged++;
                    hasChanges = true;
                }
            }

            if (hasChanges) {
                recipesChanged++;
                console.log(`✓ ${recipe.name || recipeKey}`);
                recipe.ingredients.forEach(ing => {
                    const itemName = data.items[ing.item]?.name || ing.item;
                    console.log(`  └─ ${itemName}: ${(ing.amount / multiplier).toFixed(1)} → ${ing.amount.toFixed(1)}`);
                });
            }
        }
    }

    // Speichere die Datei
    fs.writeFileSync(targetPath, JSON.stringify(data, null, 4), 'utf8');

    console.log(`\n✅ Erfolg!`);
    console.log(`📊 Statistik:`);
    console.log(`   - Rezepte geändert: ${recipesChanged}`);
    console.log(`   - Rohstoffe angepasst: ${ingredientsChanged}`);
    console.log(`   - Quelldatei: ${sourcePath}`);
    console.log(`   - Zieldatei: ${targetPath}`);
    console.log(`\n⚠️  WICHTIG: Neubau erforderlich!`);
    console.log(`   Führe "npm run build" aus, um die Änderungen zu übernehmen.`);

} catch (error) {
    console.error('❌ Fehler beim Verarbeiten:', error.message);
    process.exit(1);
}
