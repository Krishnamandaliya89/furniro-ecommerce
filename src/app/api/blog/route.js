import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/blogs.json');

function getBlogs() {
    if (!fs.existsSync(DB_PATH)) {
        const initialBlogs = [
            {
                id: '1',
                title: 'Going all-in with millennial design',
                excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                content: 'Full content goes here...',
                image: '/b1.png',
                author: 'Admin',
                date: '14 Oct 2022',
                category: 'Design'
            },
            {
                id: '2',
                title: 'Exploring new ways of decorating',
                excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                content: 'Full content goes here...',
                image: '/b2.png',
                author: 'Admin',
                date: '14 Oct 2022',
                category: 'Handmade'
            }
        ];
        if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify(initialBlogs, null, 2));
        return initialBlogs;
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

function saveBlogs(blogs) {
    fs.writeFileSync(DB_PATH, JSON.stringify(blogs, null, 2));
}

export async function GET() {
    return NextResponse.json(getBlogs());
}

export async function POST(request) {
    try {
        const body = await request.json();
        const blogs = getBlogs();
        
        const newPost = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            ...body
        };
        
        blogs.unshift(newPost);
        saveBlogs(blogs);
        
        return NextResponse.json({ success: true, post: newPost }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to create post" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        let blogs = getBlogs();
        blogs = blogs.filter(b => b.id !== id);
        saveBlogs(blogs);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
