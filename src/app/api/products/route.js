import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/products.json');

// Helper to handle the products JSON file
function getProducts() {
    if (!fs.existsSync(DB_PATH)) {
        // Initial mock data if file doesn't exist
        const initialData = [
            { id: '1', name: 'Syltherine', description: 'Stylish cafe chair', price: '2.500.000', originalPrice: '3.500.000', image: '/p1.png', tag: '-30%', category: 'Chairs' },
            { id: '2', name: 'Leviosa', description: 'Comfortable Sofa', price: '2.500.000', image: '/p2.png', category: 'Sofas' },
            { id: '3', name: 'Lolito', description: 'Luxury Big sofa', price: '7.000.000', originalPrice: '14.000.000', image: '/p3.jpg', tag: '-50%', category: 'Sofas' },
            { id: '4', name: 'Respira', description: 'Cool Lamp Table', price: '500.000', image: '/p4.png', tag: 'New', category: 'Tables' },
            { id: '5', name: 'Grifo', description: 'Soft Sofa', price: '1.500.000', image: '/p5.png', category: 'Sofas' },
            { id: '6', name: 'Muggo', description: 'Comfort Sofa', price: '150.000', image: '/p6.jpg', tag: 'New', category: 'Sofas' },
            { id: '7', name: 'Pingky', description: 'Cube Bed Set', price: '7.000.000', originalPrice: '14.000.000', image: '/p7.jpg', tag: '-50%', category: 'Beds' },
            { id: '8', name: 'Potty', description: 'Minimalist Chairs', price: '500.000', image: '/p8.jpg', tag: 'New', category: 'Chairs' },
        ];
        if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
        return initialData;
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data || '[]');
}

function saveProducts(products) {
    fs.writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const limit = searchParams.get('limit');

  let filteredProducts = getProducts();

  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (limit) {
    filteredProducts = filteredProducts.slice(0, parseInt(limit));
  }

  return NextResponse.json(filteredProducts);
}

export async function POST(request) {
    try {
        const body = await request.json();
        const products = getProducts();
        
        const newProduct = {
            id: Date.now().toString(),
            ...body
        };
        
        products.push(newProduct);
        saveProducts(products);
        
        return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to add product" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        let products = getProducts();
        products = products.filter(p => p.id !== id);
        saveProducts(products);
        
        return NextResponse.json({ success: true, message: "Product deleted" });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to delete product" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, ...updates } = body;
        
        let products = getProducts();
        const index = products.findIndex(p => p.id === id);
        
        if (index === -1) {
            return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
        }
        
        products[index] = { ...products[index], ...updates };
        saveProducts(products);
        
        return NextResponse.json({ success: true, product: products[index] });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to update product" }, { status: 500 });
    }
}
