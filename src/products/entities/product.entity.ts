import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  name: string;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ length: 100 })
  category: string;

  @Column({ type: 'int' })
  price: number;

@Column({ type: 'varchar', length: 100, nullable: true })
brand: string | null;

//searchText
  @Column({ type: 'text', default: '' })
  searchText: string;

  @Column({ default: true })
  inStock: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
