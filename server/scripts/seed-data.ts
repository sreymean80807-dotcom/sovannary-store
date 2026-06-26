import sequelize from '../app';
import Product from '../models/Product';
import Category from '../models/Category';
import Inventory from '../models/Inventory';

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });

    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Food', displayOrder: 1 },
      { name: 'Drinks', displayOrder: 2 },
      { name: 'Snacks', displayOrder: 3 },
    ]);

    // Create products
    const products = await Product.bulkCreate([
      {
        name: 'Burger',
        description: 'Juicy beef burger with cheese',
        price: 5.99,
        imageUrl: 'https://example.com/burger.jpg',
        category: categories[0].id,
        isAvailable: true,
      },
      {
        name: 'Pizza',
        description: 'Large pepperoni pizza',
        price: 12.99,
        imageUrl: 'https://example.com/pizza.jpg',
        category: categories[0].id,
        isAvailable: true,
      },
      {
        name: 'Cola',
        description: '330ml can of cola',
        price: 1.50,
        imageUrl: 'https://example.com/cola.jpg',
        category: categories[1].id,
        isAvailable: true,
      },
    ]);

    // Create inventory
    await Inventory.bulkCreate([
      { productId: products[0].id, quantity: 20, lowStockThreshold: 5 },
      { productId: products[1].id, quantity: 15, lowStockThreshold: 5 },
      { productId: products[2].id, quantity: 50, lowStockThreshold: 10 },
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
