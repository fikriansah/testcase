import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const jsonDirectory = path.join(process.cwd(), 'data');
    const filePath = path.join(jsonDirectory, 'products.json');
  
    const fileContents = await fs.readFile(filePath, 'utf8');
    let products = JSON.parse(fileContents);
   
    const totalCount = products.length;
    
    // Format response data
    const formattedProducts = products.map(product => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      formattedPrice: new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(product.price),
      category: product.category,
      brand: product.brand,
      stock: product.stock,
      stockStatus: product.stock > 10 
        ? 'In Stock' 
        : product.stock > 0 
        ? 'Low Stock' 
        : 'Out of Stock',
      rating: product.rating,
      ratingStars: '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating)),
      image: product.image,
      features: product.features,
      createdAt: product.createdAt,
      discount: product.price > 20000000 ? '10%' : product.price > 10000000 ? '5%' : null,
      isFeatured: product.rating >= 4.5
    }));
    
    const response = {
      success: true,
      message: 'Products retrieved successfully',
      timestamp: new Date().toISOString(),
      metadata: {
        total: totalCount,
        returned: products.length,
      },
      data: formattedProducts
    };
    
    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS'
      }
    });
    
  } catch (error) {
    console.error('Error in products API:', error);
    
    // Error response
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to retrieve products',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
        timestamp: new Date().toISOString()
      },
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    }
  );
}