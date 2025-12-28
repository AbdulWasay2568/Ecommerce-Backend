# 🔥 NestJS CRUD API Generation & Examples Guide

## Quick Resource Generation Commands

### Auto-Generate Complete CRUD Modules
```bash
# Generate Users Module (with CRUD)
nest g resource modules/users

# Generate Products Module
nest g resource modules/products

# Generate Categories Module
nest g resource modules/categories

# Generate Cart Module
nest g resource modules/cart

# Generate Orders Module
nest g resource modules/orders

# Generate Orders Items Module
nest g resource modules/order-items

# Generate Reviews Module
nest g resource modules/reviews

# Generate Addresses Module
nest g resource modules/addresses

# Generate Payments Module
nest g resource modules/payments

# Generate Favourites Module
nest g resource modules/favourites

# Generate Addons Module
nest g resource modules/addons

# Generate Addon Options Module
nest g resource modules/addon-options
```

**Select "REST API" when prompted**

---

## 📦 Complete API Examples

### **1. Users Module - CRUD & Authentication**

#### File: `src/modules/users/dto/create-user.dto.ts`
```typescript
import { IsString, IsEmail, MinLength, IsOptional, IsPhoneNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'User full name' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'john@example.com', description: 'User email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'SecurePass123', description: 'User password (min 8 chars)' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  @ApiPropertyOptional({ example: '+923001234567', description: 'User phone number' })
  @IsOptional()
  @IsString()
  phone?: string;
}
```

#### File: `src/modules/users/dto/update-user.dto.ts`
```typescript
import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

#### File: `src/modules/users/dto/user-response.dto.ts`
```typescript
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  email: string;

  @ApiProperty({ example: 'CUSTOMER', enum: ['ADMIN', 'CUSTOMER', 'VENDOR'] })
  role: Role;

  @ApiProperty({ example: '+923001234567' })
  phone: string | null;

  @ApiProperty({ example: 'https://example.com/profile.jpg' })
  profileImage: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
```

#### File: `src/modules/users/users.service.ts`
```typescript
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // CREATE - Register new user
  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.users.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.prisma.users.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  // READ - Get all users (paginated)
  async findAll(skip = 0, take = 10) {
    const [users, total] = await Promise.all([
      this.prisma.users.findMany({
        skip,
        take,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          phone: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.users.count(),
    ]);

    return {
      data: users,
      total,
      page: Math.floor(skip / take) + 1,
      limit: take,
    };
  }

  // READ - Get user by ID
  async findOne(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  // UPDATE - Update user profile
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingEmail = await this.prisma.users.findUnique({
        where: { email: updateUserDto.email },
      });

      if (existingEmail) {
        throw new ConflictException('Email already in use');
      }
    }

    const data: any = { ...updateUserDto };
    if (updateUserDto.password) {
      data.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const updatedUser = await this.prisma.users.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updatedUser;
  }

  // DELETE - Delete user
  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.users.delete({
      where: { id },
    });

    return { message: 'User deleted successfully', id };
  }

  // Get user by email
  async findByEmail(email: string) {
    return this.prisma.users.findUnique({
      where: { email },
    });
  }

  // Check if email exists
  async emailExists(email: string): Promise<boolean> {
    const user = await this.prisma.users.findUnique({
      where: { email },
    });
    return !!user;
  }
}
```

#### File: `src/modules/users/users.controller.ts`
```typescript
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  @ApiQuery({ name: 'skip', required: false, type: Number, example: 0 })
  @ApiQuery({ name: 'take', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'List of users',
    schema: {
      example: {
        data: [
          {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            role: 'CUSTOMER',
            phone: '+923001234567',
            createdAt: '2025-12-28T10:00:00Z',
          },
        ],
        total: 1,
        page: 1,
        limit: 10,
      },
    },
  })
  findAll(
    @Query('skip', new ParseIntPipe({ optional: true })) skip = 0,
    @Query('take', new ParseIntPipe({ optional: true })) take = 10,
  ) {
    return this.usersService.findAll(skip, take);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({
    status: 200,
    description: 'Current user profile',
    type: UserResponseDto,
  })
  getProfile(@CurrentUser() user: any) {
    return this.usersService.findOne(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({
    status: 200,
    description: 'User found',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({
    status: 200,
    description: 'User updated successfully',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: any,
  ) {
    // User can only update their own profile, admin can update anyone
    if (user.role !== Role.ADMIN && user.userId !== id) {
      throw new Error('Unauthorized');
    }
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth('bearer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete user (Admin only)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
```

#### File: `src/modules/users/users.module.ts`
```typescript
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

---

### **2. Products Module - Full CRUD**

#### File: `src/modules/products/dto/create-product.dto.ts`
```typescript
import { IsString, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({ example: 'Margherita Pizza', description: 'Product name' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Delicious cheese pizza with fresh basil', description: 'Product description' })
  @IsString()
  description: string;

  @ApiProperty({ example: 450, description: 'Product price' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  @Min(0)
  price: number;

  @ApiProperty({ example: 1, description: 'Category ID' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  categoryId: number;

  @ApiPropertyOptional({ example: 'https://example.com/pizza.jpg', description: 'Product image URL' })
  @IsOptional()
  @IsString()
  imageUrl?: string;
}
```

#### File: `src/modules/products/dto/update-product.dto.ts`
```typescript
import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
```

#### File: `src/modules/products/products.service.ts`
```typescript
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CacheService } from '../../cache/cache.service';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private cacheService: CacheService,
  ) {}

  // CREATE
  async create(createProductDto: CreateProductDto) {
    // Verify category exists
    const category = await this.prisma.category.findUnique({
      where: { id: createProductDto.categoryId },
    });

    if (!category) {
      throw new BadRequestException('Category not found');
    }

    const product = await this.prisma.product.create({
      data: createProductDto,
      include: { category: true },
    });

    // Invalidate cache
    await this.cacheService.delete('all-products');

    return product;
  }

  // READ - All products with filters
  async findAll(
    skip = 0,
    take = 10,
    categoryId?: number,
    minPrice?: number,
    maxPrice?: number,
  ) {
    const where: any = {};

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take,
        include: { category: true, reviews: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data: products,
      total,
      page: Math.floor(skip / take) + 1,
      limit: take,
    };
  }

  // READ - Get by ID
  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        reviews: { include: { user: { select: { id: true, name: true, email: true } } } },
        addons: { include: { options: true } },
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  // UPDATE
  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.findOne(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: updateProductDto,
      include: { category: true },
    });

    // Invalidate cache
    await this.cacheService.delete('all-products');
    await this.cacheService.delete(`product-${id}`);

    return product;
  }

  // DELETE
  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.product.delete({
      where: { id },
    });

    // Invalidate cache
    await this.cacheService.delete('all-products');
    await this.cacheService.delete(`product-${id}`);

    return { message: 'Product deleted successfully', id };
  }

  // Search products
  async search(query: string, skip = 0, take = 10) {
    const products = await this.prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      skip,
      take,
      include: { category: true },
    });

    return products;
  }

  // Get average rating
  async getAverageRating(productId: number): Promise<number> {
    const result = await this.prisma.productReview.aggregate({
      where: { productId },
      _avg: { rating: true },
    });

    return result._avg.rating || 0;
  }
}
```

#### File: `src/modules/products/products.controller.ts`
```typescript
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.VENDOR)
  @ApiBearerAuth('bearer')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new product (Admin/Vendor only)' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all products (with filters & pagination)' })
  @ApiQuery({ name: 'skip', required: false, type: Number, example: 0 })
  @ApiQuery({ name: 'take', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'categoryId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'minPrice', required: false, type: Number, example: 100 })
  @ApiQuery({ name: 'maxPrice', required: false, type: Number, example: 1000 })
  @ApiResponse({
    status: 200,
    description: 'List of products',
    schema: {
      example: {
        data: [
          {
            id: 1,
            name: 'Margherita Pizza',
            price: 450,
            categoryId: 1,
            createdAt: '2025-12-28T10:00:00Z',
          },
        ],
        total: 100,
        page: 1,
        limit: 10,
      },
    },
  })
  findAll(
    @Query('skip', new ParseIntPipe({ optional: true })) skip = 0,
    @Query('take', new ParseIntPipe({ optional: true })) take = 10,
    @Query('categoryId', new ParseIntPipe({ optional: true })) categoryId?: number,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
  ) {
    return this.productsService.findAll(skip, take, categoryId, minPrice, maxPrice);
  }

  @Get('search/:query')
  @ApiOperation({ summary: 'Search products by name or description' })
  @ApiParam({ name: 'query', type: String, example: 'pizza' })
  @ApiQuery({ name: 'skip', required: false, type: Number })
  @ApiQuery({ name: 'take', required: false, type: Number })
  search(
    @Param('query') query: string,
    @Query('skip', new ParseIntPipe({ optional: true })) skip = 0,
    @Query('take', new ParseIntPipe({ optional: true })) take = 10,
  ) {
    return this.productsService.search(query, skip, take);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Product found' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.VENDOR)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Update product (Admin/Vendor only)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.VENDOR)
  @ApiBearerAuth('bearer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete product (Admin/Vendor only)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }
}
```

---

### **3. Cart Module - CRUD**

#### File: `src/modules/cart/dto/add-to-cart.dto.ts`
```typescript
import { IsNumber, IsPositive, IsArray, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class AddToCartDto {
  @ApiProperty({ example: 1, description: 'Product ID' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  quantity: number;

  @ApiPropertyOptional({ example: [1, 2, 3], description: 'Addon Option IDs' })
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  addonOptionIds?: number[];
}
```

#### File: `src/modules/cart/cart.service.ts`
```typescript
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  // Get or create cart
  async getOrCreateCart(userId: number) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        cartItems: {
          include: {
            product: true,
            addonOptions: true,
          },
        },
      },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: {
          cartItems: {
            include: {
              product: true,
              addonOptions: true,
            },
          },
        },
      });
    }

    return cart;
  }

  // ADD TO CART
  async addToCart(userId: number, addToCartDto: AddToCartDto) {
    const cart = await this.getOrCreateCart(userId);

    // Verify product exists
    const product = await this.prisma.product.findUnique({
      where: { id: addToCartDto.productId },
    });

    if (!product) {
      throw new BadRequestException('Product not found');
    }

    // Check if item already in cart
    const existingItem = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: addToCartDto.productId,
      },
    });

    if (existingItem) {
      // Update quantity
      const updatedItem = await this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + addToCartDto.quantity },
        include: { product: true, addonOptions: true },
      });
      return updatedItem;
    }

    // Create new cart item
    const cartItem = await this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: addToCartDto.productId,
        quantity: addToCartDto.quantity,
        ...(addToCartDto.addonOptionIds && {
          addonOptions: {
            connect: addToCartDto.addonOptionIds.map((id) => ({ id })),
          },
        }),
      },
      include: { product: true, addonOptions: true },
    });

    return cartItem;
  }

  // GET CART
  async getCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);

    // Calculate total
    let totalPrice = 0;
    cart.cartItems.forEach((item) => {
      totalPrice += item.product.price * item.quantity;
      item.addonOptions.forEach((addon) => {
        totalPrice += addon.additionalPrice * item.quantity;
      });
    });

    return {
      ...cart,
      totalItems: cart.cartItems.length,
      totalPrice,
    };
  }

  // UPDATE CART ITEM
  async updateCartItem(userId: number, itemId: number, quantity: number) {
    const cart = await this.getOrCreateCart(userId);

    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: itemId },
      include: { product: true },
    });

    if (!cartItem || cartItem.cartId !== cart.id) {
      throw new NotFoundException('Cart item not found');
    }

    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    return this.prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      include: { product: true, addonOptions: true },
    });
  }

  // REMOVE FROM CART
  async removeFromCart(userId: number, itemId: number) {
    const cart = await this.getOrCreateCart(userId);

    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: itemId },
    });

    if (!cartItem || cartItem.cartId !== cart.id) {
      throw new NotFoundException('Cart item not found');
    }

    await this.prisma.cartItem.delete({
      where: { id: itemId },
    });

    return { message: 'Item removed from cart', itemId };
  }

  // CLEAR CART
  async clearCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return { message: 'Cart cleared', userId };
  }
}
```

#### File: `src/modules/cart/cart.controller.ts`
```typescript
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';

@ApiTags('Cart')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('bearer')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Get current user cart' })
  getCart(@CurrentUser() user: any) {
    return this.cartService.getCart(user.userId);
  }

  @Post('add')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add item to cart' })
  addToCart(@CurrentUser() user: any, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(user.userId, addToCartDto);
  }

  @Patch('item/:itemId')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiParam({ name: 'itemId', type: Number })
  updateCartItem(
    @CurrentUser() user: any,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body('quantity', ParseIntPipe) quantity: number,
  ) {
    return this.cartService.updateCartItem(user.userId, itemId, quantity);
  }

  @Delete('item/:itemId')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiParam({ name: 'itemId', type: Number })
  removeFromCart(
    @CurrentUser() user: any,
    @Param('itemId', ParseIntPipe) itemId: number,
  ) {
    return this.cartService.removeFromCart(user.userId, itemId);
  }

  @Delete('clear')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Clear entire cart' })
  clearCart(@CurrentUser() user: any) {
    return this.cartService.clearCart(user.userId);
  }
}
```

---

### **4. Orders Module - Complete CRUD with Workflow**

#### File: `src/modules/orders/dto/create-order.dto.ts`
```typescript
import { IsNumber, IsOptional, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @ApiPropertyOptional({ example: 1, description: 'Shipping address ID' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  shippingAddressId?: number;

  @ApiPropertyOptional({
    example: [
      { productId: 1, quantity: 2, addonOptionIds: [1, 2] },
      { productId: 2, quantity: 1 },
    ],
    description: 'Order items (if not using cart)',
  })
  @IsOptional()
  @IsArray()
  items?: Array<{
    productId: number;
    quantity: number;
    addonOptionIds?: number[];
  }>;
}
```

#### File: `src/modules/orders/orders.service.ts`
```typescript
import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { QueueProducer } from '../../queue/producers/queue.producer';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private queueProducer: QueueProducer,
  ) {}

  // CREATE ORDER
  async create(userId: number, createOrderDto: CreateOrderDto) {
    // Get cart items if no items provided
    let items = createOrderDto.items;

    if (!items || items.length === 0) {
      const cart = await this.prisma.cart.findUnique({
        where: { userId },
        include: { cartItems: true },
      });

      if (!cart || cart.cartItems.length === 0) {
        throw new BadRequestException('Cart is empty');
      }

      items = cart.cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new BadRequestException(`Product ${item.productId} not found`);
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        ...(item.addonOptionIds && {
          addonOptions: {
            connect: item.addonOptionIds.map((id) => ({ id })),
          },
        }),
      });
    }

    // Create order
    const order = await this.prisma.order.create({
      data: {
        userId,
        totalAmount,
        status: OrderStatus.PENDING,
        orderItems: {
          create: orderItemsData,
        },
        ...(createOrderDto.shippingAddressId && {
          shipping: {
            create: {
              addressId: createOrderDto.shippingAddressId,
            },
          },
        }),
      },
      include: {
        orderItems: { include: { product: true } },
        payment: true,
        shipping: true,
      },
    });

    // Add to queue for processing
    await this.queueProducer.addOrderProcessingJob({
      orderId: order.id,
      userId,
      totalAmount,
    });

    // Clear cart
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });
    if (cart) {
      await this.prisma.cartItem.deleteMany({
        where: { cartId: cart.id },
      });
    }

    return order;
  }

  // READ - Get all orders (Admin)
  async findAll(skip = 0, take = 10) {
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        skip,
        take,
        include: {
          user: { select: { id: true, name: true, email: true } },
          orderItems: { include: { product: true } },
          payment: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.order.count(),
    ]);

    return { data: orders, total, page: Math.floor(skip / take) + 1, limit: take };
  }

  // READ - Get user orders
  async findUserOrders(userId: number, skip = 0, take = 10) {
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        skip,
        take,
        include: {
          orderItems: { include: { product: true } },
          payment: true,
          shipping: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.order.count({ where: { userId } }),
    ]);

    return { data: orders, total, page: Math.floor(skip / take) + 1, limit: take };
  }

  // READ - Get order by ID
  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true, addonOptions: true } },
        payment: true,
        shipping: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    return order;
  }

  // UPDATE - Cancel order
  async cancelOrder(id: number) {
    const order = await this.findOne(id);

    if (order.status === OrderStatus.DELIVERED) {
      throw new BadRequestException('Cannot cancel delivered order');
    }

    return this.prisma.order.update({
      where: { id },
      data: { status: OrderStatus.CANCELLED },
      include: { orderItems: true, payment: true },
    });
  }

  // UPDATE - Update order status (Admin)
  async updateStatus(id: number, status: OrderStatus) {
    const order = await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data: { status },
      include: { orderItems: true },
    });
  }

  // Get order statistics
  async getStatistics() {
    const totalOrders = await this.prisma.order.count();
    const totalRevenue = await this.prisma.order.aggregate({
      _sum: { totalAmount: true },
    });

    const ordersByStatus = await this.prisma.order.groupBy({
      by: ['status'],
      _count: true,
    });

    return {
      totalOrders,
      totalRevenue: totalRevenue._sum.totalAmount || 0,
      ordersByStatus,
    };
  }
}
```

#### File: `src/modules/orders/orders.controller.ts`
```typescript
import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Role, OrderStatus } from '@prisma/client';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('bearer')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new order' })
  create(@CurrentUser() user: any, @Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(user.userId, createOrderDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get my orders' })
  @Query('skip', new ParseIntPipe({ optional: true })) skip = 0,
  @Query('take', new ParseIntPipe({ optional: true })) take = 10,
  getMyOrders(@CurrentUser() user: any) {
    return this.ordersService.findUserOrders(user.userId, skip, take);
  }

  @Get('admin/all')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Get all orders (Admin only)' })
  @Query('skip', new ParseIntPipe({ optional: true })) skip = 0,
  @Query('take', new ParseIntPipe({ optional: true })) take = 10,
  getAllOrders() {
    return this.ordersService.findAll(skip, take);
  }

  @Get('admin/statistics')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Get order statistics (Admin only)' })
  getStatistics() {
    return this.ordersService.getStatistics();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiParam({ name: 'id', type: Number })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel order' })
  @ApiParam({ name: 'id', type: Number })
  cancelOrder(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.cancelOrder(id);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update order status (Admin only)' })
  @ApiParam({ name: 'id', type: Number })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: OrderStatus,
  ) {
    return this.ordersService.updateStatus(id, status);
  }
}
```

---

## 🧪 API Testing Examples

### **CURL Commands**

#### Register User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "phone": "+923001234567"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

#### Get All Products
```bash
curl -X GET 'http://localhost:3000/products?skip=0&take=10&categoryId=1&minPrice=100&maxPrice=1000' \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create Product (Admin/Vendor)
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Margherita Pizza",
    "description": "Delicious cheese pizza with fresh basil",
    "price": 450,
    "categoryId": 1,
    "imageUrl": "https://example.com/pizza.jpg"
  }'
```

#### Add to Cart
```bash
curl -X POST http://localhost:3000/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": 1,
    "quantity": 2,
    "addonOptionIds": [1, 2]
  }'
```

#### Get Cart
```bash
curl -X GET http://localhost:3000/cart \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create Order
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "shippingAddressId": 1
  }'
```

#### Get User Orders
```bash
curl -X GET 'http://localhost:3000/orders?skip=0&take=10' \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Search Products
```bash
curl -X GET 'http://localhost:3000/products/search/pizza?skip=0&take=10' \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### **Postman Collection** (JSON)
```json
{
  "info": {
    "name": "Dominos Web Clone API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": ["{ \"key\": \"Content-Type\", \"value\": \"application/json\" }"],
            "body": {
              "mode": "raw",
              "raw": "{\"name\":\"John\",\"email\":\"john@example.com\",\"password\":\"SecurePass123\"}"
            },
            "url": "{{ base_url }}/auth/register"
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": ["{ \"key\": \"Content-Type\", \"value\": \"application/json\" }"],
            "body": {
              "mode": "raw",
              "raw": "{\"email\":\"john@example.com\",\"password\":\"SecurePass123\"}"
            },
            "url": "{{ base_url }}/auth/login"
          }
        }
      ]
    }
  ]
}
```

---

## 📋 Summary - Key API Endpoints

| Module | Method | Endpoint | Auth | Role |
|--------|--------|----------|------|------|
| **Auth** | POST | `/auth/register` | No | - |
| | POST | `/auth/login` | No | - |
| **Users** | GET | `/users` | Yes | ADMIN |
| | GET | `/users/me` | Yes | - |
| | GET | `/users/:id` | No | - |
| | PATCH | `/users/:id` | Yes | Own/ADMIN |
| | DELETE | `/users/:id` | Yes | ADMIN |
| **Products** | POST | `/products` | Yes | ADMIN/VENDOR |
| | GET | `/products` | No | - |
| | GET | `/products/:id` | No | - |
| | GET | `/products/search/:query` | No | - |
| | PATCH | `/products/:id` | Yes | ADMIN/VENDOR |
| | DELETE | `/products/:id` | Yes | ADMIN/VENDOR |
| **Cart** | GET | `/cart` | Yes | - |
| | POST | `/cart/add` | Yes | - |
| | PATCH | `/cart/item/:id` | Yes | - |
| | DELETE | `/cart/item/:id` | Yes | - |
| | DELETE | `/cart/clear` | Yes | - |
| **Orders** | POST | `/orders` | Yes | - |
| | GET | `/orders` | Yes | - |
| | GET | `/orders/:id` | Yes | - |
| | PATCH | `/orders/:id/cancel` | Yes | - |
| | PATCH | `/orders/:id/status` | Yes | ADMIN |
| | GET | `/orders/admin/all` | Yes | ADMIN |
| | GET | `/orders/admin/statistics` | Yes | ADMIN |

---

This guide now includes everything needed for **fast API development**! 🚀
