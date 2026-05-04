import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/users.json');

function getUsers() {
    if (!fs.existsSync(DB_PATH)) return [];
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    // 1. Check if user exists
    if (!user) {
      return NextResponse.json({ 
        ok: false, 
        error: "We couldn't find an account with that email. Please sign up first!" 
      }, { status: 404 });
    }

    // 2. Validate password
    if (user.password !== password) {
      return NextResponse.json({ 
        ok: false, 
        error: "Incorrect password. Please try again." 
      }, { status: 401 });
    }

    // Success
    return NextResponse.json({ 
      ok: true, 
      user: { id: user.id, name: user.name, email: user.email } 
    });

  } catch (error) {
    return NextResponse.json({ ok: false, error: "Authentication failed" }, { status: 500 });
  }
}
