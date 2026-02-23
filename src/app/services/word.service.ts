import { Injectable } from '@angular/core';

export interface Category {
    id: string;
    name: string;
    icon: string;
    words: string[];
}

@Injectable({
    providedIn: 'root'
})
export class WordService {

    private categories: Category[] = [
        {
            id: 'characters',
            name: 'Bible Characters',
            icon: '👥',
            words: ['David', 'Goliath', 'Moses', 'Noah', 'Abraham', 'Sarah', 'Esther', 'Ruth', 'Daniel', 'Jonah', 'Samson', 'Solomon', 'Job', 'Lazarus', 'Mary', 'Joseph', 'Paul', 'Peter', 'Judas', 'Thomas']
        },
        {
            id: 'books',
            name: 'Books of the Bible',
            icon: '📖',
            words: ['Genesis', 'Exodus', 'Psalms', 'Proverbs', 'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', 'Revelation', 'Isaiah', 'Jeremiah', 'Ezekiel', 'Daniel']
        },
        {
            id: 'places',
            name: 'Places',
            icon: '🌍',
            words: ['Jerusalem', 'Bethlehem', 'Nazareth', 'Galilee', 'Jordan River', 'Egypt', 'Babylon', 'Eden', 'Jericho', 'Sodom', 'Gomorrah', 'Mount Sinai', 'Golgotha', 'Gethsemane']
        },
        {
            id: 'prophets',
            name: 'Prophets',
            icon: '🗣️',
            words: ['Isaiah', 'Jeremiah', 'Ezekiel', 'Daniel', 'Elijah', 'Elisha', 'Jonah', 'Hosea', 'Joel', 'Amos', 'Micah', 'Samuel', 'Nathan']
        },
        {
            id: 'disciples',
            name: 'Disciples',
            icon: '👣',
            words: ['Peter', 'Andrew', 'James', 'John', 'Philip', 'Bartholomew', 'Thomas', 'Matthew', 'James (Alphaeus)', 'Thaddaeus', 'Simon', 'Judas Iscariot', 'Matthias']
        },
        {
            id: 'women',
            name: 'Women of the Bible',
            icon: '👩',
            words: ['Eve', 'Sarah', 'Rebekah', 'Leah', 'Rachel', 'Miriam', 'Rahab', 'Deborah', 'Ruth', 'Hannah', 'Esther', 'Mary (Mother of Jesus)', 'Mary Magdalene', 'Martha', 'Elizabeth']
        }
    ];

    getCategories(): Category[] {
        return this.categories;
    }

    getCategory(id: string): Category | undefined {
        return this.categories.find(c => c.id === id);
    }

    getRandomWord(categoryId: string): string {
        const category = this.getCategory(categoryId);
        if (!category || category.words.length === 0) return 'Bible';
        const randomIndex = Math.floor(Math.random() * category.words.length);
        return category.words[randomIndex];
    }

    getRandomWordFromCategories(categoryIds: string[]): string {
        const allWords: string[] = [];
        categoryIds.forEach(id => {
            const category = this.getCategory(id);
            if (category) {
                allWords.push(...category.words);
            }
        });

        if (allWords.length === 0) return 'Bible';
        const randomIndex = Math.floor(Math.random() * allWords.length);
        return allWords[randomIndex];
    }
}
