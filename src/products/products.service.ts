import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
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

  search(
    query?: string,
    maxPrice?: number,
    minPrice?: number,
    category?: string,
    brand?: string,
  ) {
    const normalizedQuery = normalizeArabic(query ?? '');
    if (!normalizedQuery) {
      return [];
    }
    const words = normalizedQuery.split(' ') ?? [];
    const groupedWords = words.map((word) => expandQuery(word));
    const builder = this.products.createQueryBuilder('product');
    const namePrefix = `${(query ?? '').trim()}%`;
    builder.addSelect(
      `CASE WHEN product.name ILIKE :namePrefix THEN 1 ELSE 0 END`,
      'name_prefix_score',
    );
    builder.setParameter('namePrefix', namePrefix);
    builder.where(
      new Brackets((qb) => {
        groupedWords.forEach((synonyms, wordIndex) => {
          qb.andWhere(
            new Brackets((subQb) => {
              synonyms.forEach((word, synonymIndex) => {
                const paramName = `word_${wordIndex}_${synonymIndex}`;
                subQb.orWhere(`product.searchText LIKE :${paramName}`, {
                  [paramName]: `%${word}%`,
                });
              });
            }),
          );
        });
      }),
    );

    if (maxPrice !== undefined) {
      builder.andWhere('product.price <= :maxPrice', { maxPrice });
    }
    if (minPrice !== undefined) {
      builder.andWhere('product.price >= :minPrice', { minPrice });
    }
    if (category !== undefined) {
      builder.andWhere('product.category = :category', { category });
    }
    if (brand !== undefined) {
      builder.andWhere('product.brand = :brand', { brand });
    }

    return builder
      .orderBy('name_prefix_score', 'DESC')
      .addOrderBy('product.createdAt', 'ASC')
      .getMany();
  }
}
