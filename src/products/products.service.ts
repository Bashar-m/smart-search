import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './entities/product.entity.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  create(dto: CreateProductDto) {
    return this.products.save(dto);
  }

  findAll(category?: string) {
  return this.products.find({
    where: category ? { category } : {},
    order: { createdAt: 'ASC' },
  });
}

  async findOne(id: string) {
    const product = await this.products.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('المنتج غير موجود');
    }
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    return this.products.save({ ...product, ...dto });
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    await this.products.delete(id);
    return product;
  }
}