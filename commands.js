#!/usr/bin/env node

import { program } from 'commander';

import {} from './index.js';

program
    .version('1.0.0')
    .description('MONGODB CLI Tool')
    .option('-n, --name <type>', 'Add your name')
    .action((option) => {
        console.log(`Hey, ${option.name}!`);
    });

program
    .command('add <title> <description> <start_price> <reserve_price>')
    .description('Add a new listing')
    .action((title) => {
        console.log(`Adding listing: ${title}`);
    });

program
    .command('find <title>')
    .description('Find a listing')
    .action((title) => {
        console.log(`Finding listing: ${title}`);
    });

program
    .command('update <title>')
    .description('Update an existing listing')
    .action((title) => {
        console.log(`Updating listing: ${title}`);
    });

program
    .command('list <title>')
    .description('List all listings')
    .action((title) => {
        console.log(`Listing listings: ${title}`);
    });

program
    .command('remove <title>')
    .description('Remove a listing')
    .action((title) => {
        console.log(`Removing listing: ${title}`);
    });

program.parse(process.argv);