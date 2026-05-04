import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/reviews.json');

function getReviews() {
    if (!fs.existsSync(DB_PATH)) return [];
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

function saveReviews(reviews) {
    fs.writeFileSync(DB_PATH, JSON.stringify(reviews, null, 2));
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');
  
  const reviews = getReviews();
  const filtered = productId ? reviews.filter(r => r.productId === productId) : reviews;
  
  return NextResponse.json(filtered);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { productId, userName, rating, comment } = body;

    if (!productId || !userName || !rating || !comment) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    const reviews = getReviews();
    const newReview = {
      id: Date.now().toString(),
      productId,
      userName,
      rating,
      comment,
      createdAt: new Date().toISOString()
    };

    reviews.push(newReview);
    saveReviews(reviews);

    return NextResponse.json({ success: true, review: newReview }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to post review" }, { status: 500 });
  }
}
