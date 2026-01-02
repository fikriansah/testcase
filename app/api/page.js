import { promises as fs } from 'fs';
import path from 'path';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed. Only GET requests are accepted.'
    });
  }

  try {
    const jsonDirectory = path.join(process.cwd(), 'data');
    const filePath = path.join(jsonDirectory, 'products.json');

    const fileContents = await fs.readFile(filePath, 'utf8');
    let products = JSON.parse(fileContents);

    const response = {
      success: true,
      data: filteredProducts.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        formattedPrice: `Rp ${product.price.toLocaleString('id-ID')}`,
        category: product.category,
        brand: product.brand,
        stock: product.stock,
        stockStatus: product.stock > 10 ? 'Available' : product.stock > 0 ? 'Limited' : 'Out of Stock',
        rating: product.rating,
        image: product.image,
        features: product.features
      }))
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=120');

    return res.status(200).json(response);

  } catch (error) {
    console.error('Error in products API:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}