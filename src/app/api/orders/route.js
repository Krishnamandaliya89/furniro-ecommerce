import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/orders.json');

function getOrders() {
    if (!fs.existsSync(DB_PATH)) {
        if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2));
        return [];
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

function saveOrders(orders) {
    fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2));
}

export async function POST(request) {
  try {
    const body = await request.json();
    const orders = getOrders();
    
    const newOrder = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      ...body
    };

    orders.unshift(newOrder);
    saveOrders(orders);

    return NextResponse.json({ 
      success: true, 
      message: 'Order placed successfully!',
      orderId: newOrder.id 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to process order' 
    }, { status: 500 });
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');
  const orders = getOrders();

  if (email) {
    const userOrders = orders.filter(o => o.email === email);
    return NextResponse.json(userOrders);
  }

  return NextResponse.json(orders);
}
