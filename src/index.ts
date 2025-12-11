/**
 * Basic Akasha setup with LadybugDB
 * 
 * This example demonstrates a basic Akasha knowledge graph setup using:
 * - LadybugDB (embedded database)
 * - OpenAI for embeddings (OPENAI_API_KEY)
 * - DeepSeek for LLM (DEEPSEEK_API_KEY)
 */

import { akasha } from '@glossick/akasha';
import dotenv from 'dotenv';
dotenv.config();

// Ensure we have required environment variables
if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY environment variable is required');
}

if (!process.env.DEEPSEEK_API_KEY) {
  throw new Error('DEEPSEEK_API_KEY environment variable is required');
}

// Configure Akasha with LadybugDB
const kg = akasha({
  database: {
    type: 'ladybug',
    config: {
      databasePath: './data/akasha-db',
    },
  },
  providers: {
    embedding: {
      type: 'openai',
      config: {
        apiKey: process.env.OPENAI_API_KEY,
        model: 'text-embedding-3-small',
      },
    },
    llm: {
      type: 'deepseek',
      config: {
        apiKey: process.env.DEEPSEEK_API_KEY,
        model: 'deepseek-chat',
      },
    },
  },
  scope: {
    id: 'agent-experiment',
    type: 'project',
    name: 'Agent Experiment',
  },
});

async function main() {
  try {
    console.log('🚀 Initializing Akasha with LadybugDB...');
    await kg.initialize();
    console.log('✅ Akasha initialized successfully!\n');

    // Health check
    console.log('🏥 Health check:');
    const health = await kg.healthCheck();
    console.log(`  Database: ${health.database.connected ? '✅ Connected' : '❌ Disconnected'}`);
    console.log(`  OpenAI: ${health.openai.available ? '✅ Available' : '❌ Unavailable'}`);
    console.log(`  Overall: ${health.status}\n`);

    // Learn some knowledge
    console.log('📚 Learning knowledge from text...');
    const learnResult = await kg.learn(
      'Alice works at Acme Corp as a software engineer. Bob is the CEO of Acme Corp. Alice reports to Bob. Charlie is a designer at TechCorp. Alice and Charlie are friends.',
      {
        contextName: 'Team Introduction',
      }
    );
    
    console.log(`✅ Document: ${learnResult.document.id}`);
    console.log(`   Created ${learnResult.created.entities} entities`);
    console.log(`   Created ${learnResult.created.relationships} relationships\n`);

    // Query the knowledge graph
    console.log('🔍 Querying the knowledge graph...');
    const query = 'Who does Alice work for?';
    console.log(`Query: "${query}"`);
    const queryResult = await kg.ask(query);
    console.log('📝 Answer:', queryResult.answer);
    if (queryResult.context) {
      console.log(`\n📊 Found ${queryResult.context.entities.length} entities and ${queryResult.context.relationships.length} relationships`);
    }

    // Cleanup
    console.log('\n🧹 Cleaning up...');
    await kg.cleanup();
    console.log('✅ Cleanup complete!');
    console.log('\n✨ Example completed successfully!');
  } catch (error) {
    console.error('❌ Error:', error);
    
    if (error instanceof Error) {
      console.error('\nError details:', error.message);
      if (error.stack) {
        console.error('\nStack trace:', error.stack);
      }
    }
    
    process.exit(1);
  }
}

// Run the example
main();
