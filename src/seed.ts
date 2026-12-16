import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ProductsService } from './products/products.service.js';

const products = [
  { name: 'iPhone 15 أسود', category: 'هواتف', price: 90000 },
  { name: 'Samsung Galaxy A55', category: 'هواتف', price: 45000 },
  { name: 'كفر حماية لهاتف iPhone', category: 'إكسسوارات هواتف', price: 500 },
  { name: 'شاحن سريع USB-C', category: 'إكسسوارات هواتف', price: 900 },
  { name: 'سماعة بلوتوث لاسلكية', category: 'سماعات', price: 3000 },
  { name: 'Wireless Headphones', category: 'سماعات', price: 7000 },
  { name: 'قلاية هوائية 4 لتر', category: 'مطبخ', price: 12000 },
  { name: 'خلاط كهربائي', category: 'مطبخ', price: 6000 },
  { name: 'جزمة رجالية جلد', category: 'أحذية', price: 5000 },
  { name: 'حذاء رياضي نسائي', category: 'أحذية', price: 4000 },
  { name: 'كرة ملونة للأطفال', category: 'ألعاب', price: 100 },
  { name: 'مكعبات تركيب خشبية', category: 'ألعاب', price: 800 },
];

const app = await NestFactory.createApplicationContext(AppModule);
const service = app.get(ProductsService);

if ((await service.findAll()).length === 0) {
  for (const product of products) {
    await service.create(product);
  }
  console.log(`تمت إضافة ${products.length} منتجاً`);
} else {
  console.log('توجد منتجات مسبقاً، لم أضف شيئاً');
}
await app.close();