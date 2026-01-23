const axios = require('axios');
const { JSDOM } = require('jsdom');
const iconv = require('iconv-lite');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.orthodoxy.ge/tserili/akhali_agtqma/';

const BOOKS_CONFIG = [
    { id: 'mate', title: 'მათეს სახარება', category: 'gospels', chapters: 28 },
    { id: 'markozi', title: 'მარკოზის სახარება', category: 'gospels', chapters: 16 },
    { id: 'luka', title: 'ლუკას სახარება', category: 'gospels', chapters: 24 },
    { id: 'ioane', title: 'იოანეს სახარება', category: 'gospels', chapters: 21 },
    { id: 'saqme', title: 'მოციქულთა საქმენი', category: 'acts', chapters: 28 },
    { id: 'iakobi', title: 'იაკობის ეპისტოლე', category: 'catholic_epistles', chapters: 5 },
    { id: 'petre1', urlId: '1petre', title: 'პირველი პეტრესი', category: 'catholic_epistles', chapters: 5 },
    { id: 'petre2', urlId: '2petre', title: 'მეორე პეტრესი', category: 'catholic_epistles', chapters: 3 },
    { id: 'ioane1', urlId: '1ioane', title: 'პირველი იოანესი', category: 'catholic_epistles', chapters: 5 },
    { id: '2ioane', title: 'მეორე იოანესი', category: 'catholic_epistles', chapters: 1, file: '2ioane.htm' },
    { id: '3ioane', title: 'მესამე იოანესი', category: 'catholic_epistles', chapters: 1, file: '3ioane.htm' },
    { id: 'iuda', title: 'იუდას ეპისტოლე', category: 'catholic_epistles', chapters: 1, file: 'iuda.htm' },
    { id: 'romaelta', title: 'რომაელთა მიმართ', category: 'paul_epistles', chapters: 16 },
    { id: '1korintelta', title: 'პირველი კორინთელთა მიმართ', category: 'paul_epistles', chapters: 16 },
    { id: '2korintelta', title: 'მეორე კორინთელთა მიმართ', category: 'paul_epistles', chapters: 13 },
    { id: 'galatelta', title: 'გალატელთა მიმართ', category: 'paul_epistles', chapters: 6 },
    { id: 'efeselta', title: 'ეფესელთა მიმართ', category: 'paul_epistles', chapters: 6 },
    { id: 'filipelta', title: 'ფილიპელთა მიმართ', category: 'paul_epistles', chapters: 4 },
    { id: 'kolaselta', title: 'კოლოსელთა მიმართ', category: 'paul_epistles', chapters: 4 },
    { id: '1tesalonikelta', title: 'პირველი თესალონიკელთა მიმართ', category: 'paul_epistles', chapters: 5 },
    { id: '2tesalonikelta', title: 'მეორე თესალონიკელთა მიმართ', category: 'paul_epistles', chapters: 3 },
    { id: '1timote', title: 'პირველი ტიმოთეს მიმართ', category: 'paul_epistles', chapters: 6 },
    { id: '2timote', title: 'მეორე ტიმოთეს მიმართ', category: 'paul_epistles', chapters: 4 },
    { id: 'tite', title: 'ტიტეს მიმართ', category: 'paul_epistles', chapters: 3 },
    { id: 'filemoni', title: 'ფილიმონის მიმართ', category: 'paul_epistles', chapters: 1, file: 'filemoni.htm' },
    { id: 'ebraelta', title: 'ებრაელთა მიმართ', category: 'paul_epistles', chapters: 13 },
    { id: 'apokalips', title: 'იოანეს გამოცხადება', category: 'revelation', chapters: 22 }
];

async function fetchPage(url) {
    try {
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        const html = iconv.decode(response.data, 'utf-8');
        return html;
    } catch (error) {
        console.error(`Error fetching ${url}: ${error.message}`);
        return null;
    }
}

async function parseChapter(html, bookId, chapterNum) {
    const dom = new JSDOM(html);
    const document = dom.window.document;
    const bodyText = document.body.textContent;
    const normalizedText = bodyText.replace(/\s+/g, ' ');

    const verses = [];
    const parts = normalizedText.split(/(\d+[\s\.]+\s*)/).filter(p => p.trim().length > 0);

    let startIndex = -1;
    for (let i = 0; i < parts.length; i++) {
        if (/^\s*1[\s\.]+\s*$/.test(parts[i])) {
            startIndex = i;
            break;
        }
    }

    if (startIndex !== -1) {
        for (let i = startIndex; i < parts.length; i += 2) {
            const numPart = parts[i];
            const textPart = parts[i + 1];
            if (numPart && textPart) {
                const number = parseInt(numPart.trim());
                if (!isNaN(number)) {
                    const expectedNumber = verses.length + 1;
                    if (number === expectedNumber) {
                        verses.push({
                            number: number,
                            text: textPart.trim()
                        });
                    } else if (number > 200) {
                        break;
                    }
                }
            }
        }
    }

    return verses;
}

async function main() {
    process.stdout.write('Starting final exhaustive scrape (Take 6) for all 260 chapters...\n');
    console.log('Starting final exhaustive scrape (Take 6) for all 260 chapters...');
    const books = [];
    let totalChaptersScraped = 0;

    for (const config of BOOKS_CONFIG) {
        console.log(`Processing ${config.title}...`);
        const book = {
            id: config.id,
            title: config.title,
            category: config.category,
            chapters: []
        };

        for (let i = 1; i <= config.chapters; i++) {
            let url;
            if (config.file) {
                url = `${BASE_URL}${config.file}`;
            } else {
                const urlId = config.urlId || config.id;
                url = `${BASE_URL}${urlId}-${i}.htm`;
            }

            const chapterHtml = await fetchPage(url);
            if (chapterHtml) {
                const verses = await parseChapter(chapterHtml, config.id, i);
                if (verses.length > 0) {
                    book.chapters.push({
                        number: i,
                        verses: verses
                    });
                    totalChaptersScraped++;
                } else {
                    console.warn(`    ⚠️ No verses found for ${config.id} ${i} at ${url}`);
                }
            } else {
                console.error(`    ❌ Failed to fetch ${url}`);
            }
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        books.push(book);
    }

    const data = { books };
    const output = `const BIBLE_DATA = ${JSON.stringify(data, null, 2)};\n\nif (typeof module !== 'undefined') module.exports = BIBLE_DATA;`;
    fs.writeFileSync(path.join(__dirname, 'data.js'), output);
    console.log('\nScraping complete! Data saved to data.js');

    console.log(`Total chapters scraped: ${totalChaptersScraped}`);
    if (totalChaptersScraped === 260) {
        console.log('✅ Success: All 260 chapters scraped.');
    } else {
        console.log(`⚠️ Warning: Expected 260 chapters, but found ${totalChaptersScraped}.`);
    }
}

main();
