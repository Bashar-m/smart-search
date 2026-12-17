import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './entities/product.entity.js';
import { normalizeArabic } from '../search/normalize-arabic.js';
import { expandQuery } from '../search/synonyms.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  private normalizeSearchText(product: Product): string {
    const fieldsToNormalize = [
      product.name,
      product.description || '',
      product.category,
      product.brand || '',
    ];

    const normalizedFields = fieldsToNormalize.map((field) =>
      normalizeArabic(field),
    );

    return normalizedFields.join(' ');
  }

  create(dto: CreateProductDto) {
    const product = this.products.create(dto);
    product.searchText = this.normalizeSearchText(product);
    return this.products.save(product);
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
    const updatedProduct = { ...product, ...dto };
    updatedProduct.searchText = this.normalizeSearchText(updatedProduct);
    return this.products.save(updatedProduct);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    await this.products.delete(id);
    return product;
  }

  search(query?: string) {
    const normalizedQuery = normalizeArabic(query ?? '');
    if (!normalizedQuery) {
      return [];
    }
    const expandedQueries = expandQuery(normalizedQuery);

    return this.products.find({
      where: expandedQueries.map((word) => ({
        searchText: ILike(`%${word}%`),
      })),
      order: { createdAt: 'ASC' },
    });
  }
}
