import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/inquiries.json');

function getInquiries() {
    if (!fs.existsSync(DB_PATH)) {
        if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2));
        return [];
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

function saveInquiries(inquiries) {
    fs.writeFileSync(DB_PATH, JSON.stringify(inquiries, null, 2));
}

export async function GET() {
    return NextResponse.json(getInquiries());
}

export async function POST(request) {
    try {
        const body = await request.json();
        const inquiries = getInquiries();
        
        const newInquiry = {
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            status: 'new',
            ...body
        };
        
        inquiries.unshift(newInquiry); // Newest first
        saveInquiries(inquiries);
        
        return NextResponse.json({ success: true, message: "Message sent!" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to send message" }, { status: 500 });
    }
}

export async function PATCH(request) {
    try {
        const { id, status } = await request.json();
        let inquiries = getInquiries();
        inquiries = inquiries.map(q => q.id === id ? { ...q, status } : q);
        saveInquiries(inquiries);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
