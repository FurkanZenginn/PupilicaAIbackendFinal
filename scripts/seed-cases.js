#!/usr/bin/env node

/**
 * Case Seeder CLI Script
 * 
 * Usage:
 * npm run seed:cases                    - Seed sample cases (skip duplicates)
 * npm run seed:cases -- --clear         - Clear existing and seed sample cases
 * npm run seed:cases -- --random 20     - Generate 20 random test cases
 * npm run seed:cases -- --stats         - Show database statistics
 * npm run seed:cases -- --validate      - Validate all cases
 * npm run seed:cases -- --help          - Show help
 */

require('dotenv').config();
const CaseSeeder = require('../seeders/caseSeeder');

class CaseSeedCLI {
  constructor() {
    this.seeder = new CaseSeeder();
    this.args = process.argv.slice(2);
  }

  /**
   * Parse command line arguments
   */
  parseArgs() {
    const options = {
      clear: false,
      random: null,
      stats: false,
      validate: false,
      help: false
    };

    for (let i = 0; i < this.args.length; i++) {
      const arg = this.args[i];
      
      switch (arg) {
        case '--clear':
          options.clear = true;
          break;
        case '--random':
          const count = parseInt(this.args[i + 1]);
          options.random = isNaN(count) ? 10 : count;
          i++; // Skip next argument
          break;
        case '--stats':
          options.stats = true;
          break;
        case '--validate':
          options.validate = true;
          break;
        case '--help':
        case '-h':
          options.help = true;
          break;
      }
    }

    return options;
  }

  /**
   * Show help information
   */
  showHelp() {
    console.log(`
🏥 Medical Case Seeder CLI
========================

Usage: npm run seed:cases [options]

Options:
  --clear              Clear existing cases and seed sample cases
  --random [count]     Generate random test cases (default: 10)
  --stats              Show database statistics
  --validate           Validate all cases in database
  --help, -h           Show this help message

Examples:
  npm run seed:cases                    # Seed sample cases (skip duplicates)
  npm run seed:cases -- --clear         # Clear existing and seed sample cases
  npm run seed:cases -- --random 20     # Generate 20 random test cases
  npm run seed:cases -- --stats         # Show database statistics
  npm run seed:cases -- --validate      # Validate all cases

Environment Variables:
  MONGODB_URI          MongoDB connection string (required)

Departments Supported:
  - cardiology         (Kardiyoloji)
  - neurology          (Nöroloji)
  - endocrinology      (Endokrinoloji)
  - pulmonology        (Göğüs Hastalıkları)
  - emergency          (Acil Tıp)
  - gastroenterology   (Gastroenteroloji)
  - psychiatry         (Psikiyatri)
  - dermatology        (Dermatoloji)

Difficulty Levels:
  - Beginner           (Başlangıç)
  - Intermediate       (Orta)
  - Advanced           (İleri)
`);
  }

  /**
   * Run the CLI
   */
  async run() {
    const options = this.parseArgs();

    try {
      // Show help
      if (options.help) {
        this.showHelp();
        return;
      }

      // Connect to database
      console.log('🔌 Connecting to database...');
      await this.seeder.connect();

      // Show statistics only
      if (options.stats) {
        await this.seeder.getStatistics();
        return;
      }

      // Validate cases only
      if (options.validate) {
        await this.seeder.validateCases();
        return;
      }

      // Generate random cases only
      if (options.random !== null) {
        await this.seeder.generateRandomCases(options.random);
        await this.seeder.getStatistics();
        return;
      }

      // Default: Seed sample cases
      console.log('\n🌱 Starting case seeding process...');
      console.log(`📅 ${new Date().toISOString()}`);
      console.log(`🔧 Clear existing: ${options.clear ? 'Yes' : 'No'}`);

      const startTime = Date.now();
      const result = await this.seeder.seedCases(options.clear);
      const endTime = Date.now();

      console.log(`\n⏱️  Seeding completed in ${((endTime - startTime) / 1000).toFixed(2)} seconds`);

      // Show final statistics
      await this.seeder.getStatistics();

      // Show detailed results if there were failures
      if (result.results.failed.length > 0) {
        console.log('\n❌ FAILED CASES:');
        result.results.failed.forEach(failure => {
          console.log(`  • ${failure.title} (${failure.department}): ${failure.error}`);
        });
      }

      if (result.results.duplicates.length > 0) {
        console.log('\n⚠️  DUPLICATE CASES SKIPPED:');
        result.results.duplicates.forEach(duplicate => {
          console.log(`  • ${duplicate.title} (${duplicate.department})`);
        });
      }

    } catch (error) {
      console.error('\n💥 SEEDING FAILED:');
      console.error(`❌ ${error.message}`);
      
      if (process.env.NODE_ENV === 'development') {
        console.error('\n🔍 Stack trace:');
        console.error(error.stack);
      }
      
      process.exit(1);
    } finally {
      // Always disconnect from database
      await this.seeder.disconnect();
    }
  }
}

// Handle unhandled rejections
process.on('unhandledRejection', (error) => {
  console.error('\n💥 Unhandled Promise Rejection:');
  console.error(error);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('\n💥 Uncaught Exception:');
  console.error(error);
  process.exit(1);
});

// Run the CLI
if (require.main === module) {
  const cli = new CaseSeedCLI();
  cli.run();
}

module.exports = CaseSeedCLI;