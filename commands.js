#!/usr/bin/env node

import { program } from 'commander';
import inquirer from 'inquirer';
import { addListing, findListing, updateListing, listListings, removeListing } from './index.js';

const questions = [
    {
        type: 'input',
        name: 'title',
        message: 'Enter the title of the listing:',
    },
    {
        type: 'input',
        name: 'description',
        message: 'Enter the description of the listing:',
    },
    {
        type: 'input',
        name: 'start_price',
        message: 'Enter the starting price of the listing:',
    },
    {
        type: 'input',
        name: 'reserve_price',
        message: 'Enter the reserve price of the listing:',
    },
];

program
    .version('1.0.0')
    .description('MONGODB CLI Tool')
    .option('-n, --name <type>', 'Add your name')
    .action((option) => {
        console.log(`Hey, ${option.name}!`);
    });

program
    .command('add')
    .alias('a')
    .description('Add a new listing')
    .action(async () => {
        const answers = await inquirer.prompt(questions);
        await addListing(answers);
    });

program
    .command('find <title>')
    .alias('f')
    .description('Find a listing')
    .action(async (title) => {
        await findListing(title);
    });

program
    .command('update <title>')
    .alias('u')
    .description('Update an existing listing')
    .action(async (title) => {
        const answers = await inquirer.prompt(questions);
        await updateListing(title, answers);
    });

program
    .command('list')
    .alias('l')
    .description('List all listings')
    .action(async () => {
        await listListings();
    });

program
    .command('remove <title>')
    .alias('r')
    .description('Remove a listing')
    .action(async (title) => {
        await removeListing(title);
    });

program.parse(process.argv);