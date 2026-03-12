#!/usr/bin/env node

import { Command } from 'commander';
import axios from 'axios';

const program = new Command();
const API_URL = "http://localhost:3000"

program
  .name('books-cli')
  .description('CLI for managing books')
  .version('1.0.0');

program
    .command('list')
    .description('List all books')
    .action(async () => {
        try {
            const response = await axios.get(`${API_URL}/books`);
            response.data.book.forEach(book => {
                console.log(`${book.id}: ${book.bookName}`)
            });
        } catch(error) {
            console.error('Error: ', error.response?.status, error.response?.data || error.message);
        }
    })

program.parse(process.argv);