# 🚀 Dominos Web Clone - NestJS Full Stack Development Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Implementation Order (Max Dev Speed)](#implementation-order)
4. [Step-by-Step Setup & Commands](#step-by-step-setup--commands)

---

## Project Overview

**Tech Stack:**
- Backend: NestJS 11 + TypeScript
- Database: PostgreSQL with Prisma ORM
- Authentication: Passport JWT
- Caching: Redis (IORedis)
- Job Queue: BullMQ
- File Upload: Express Multer
- API Documentation: Swagger/OpenAPI
- Testing: Jest
- Input Validation: Class Validator
- Logging: Winston/Pino

---

## Folder Structure

```
src/
├── auth/
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── auth.controller.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   ├── roles.guard.ts
│   │   └── local-auth.guard.ts
│   ├── decorators/
│   │   ├── current-user.decorator.ts
│   │   └── roles.decorator.ts
│   └── dto/
│       ├── login.dto.ts
│       ├── register.dto.ts
│       └── jwt-payload.dto.ts
│
├── modules/
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   ├── users.controller.ts
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   ├── update-user.dto.ts
│   │   │   └── user-response.dto.ts
│   │   ├── entities/
│   │   └── __tests__/
│   │       ├── users.service.spec.ts
│   │       └── users.controller.spec.ts
│   │
│   ├── products/
│   │   ├── products.module.ts
│   │   ├── products.service.ts
│   │   ├── products.controller.ts
│   │   ├── dto/
│   │   │   ├── create-product.dto.ts
│   │   │   ├── update-product.dto.ts
│   │   │   └── product-response.dto.ts
│   │   ├── entities/
│   │   └── __tests__/
│   │
│   ├── categories/
│   │   ├── categories.module.ts
│   │   ├── categories.service.ts
│   │   ├── categories.controller.ts
│   │   ├── dto/
│   │   └── __tests__/
│   │
│   ├── orders/
│   │   ├── orders.module.ts
│   │   ├── orders.service.ts
│   │   ├── orders.controller.ts
│   │   ├── dto/
│   │   │   ├── create-order.dto.ts
│   │   │   └── order-response.dto.ts
│   │   ├── entities/
│   │   └── __tests__/
│   │
│   ├── cart/
│   │   ├── cart.module.ts
│   │   ├── cart.service.ts
│   │   ├── cart.controller.ts
│   │   ├── dto/
│   │   └── __tests__/
│   │
│   ├── payments/
│   │   ├── payments.module.ts
│   │   ├── payments.service.ts
│   │   ├── payments.controller.ts
│   │   ├── dto/
│   │   └── __tests__/
│   │
│   ├── reviews/
│   │   ├── reviews.module.ts
│   │   ├── reviews.service.ts
│   │   ├── reviews.controller.ts
│   │   ├── dto/
│   │   └── __tests__/
│   │
│   ├── file-upload/
│   │   ├── file-upload.module.ts
│   │   ├── file-upload.service.ts
│   │   ├── file-upload.controller.ts
│   │   └── config/
│   │       └── multer.config.ts
│   │
│   └── addresses/
│       ├── addresses.module.ts
│       ├── addresses.service.ts
│       ├── addresses.controller.ts
│       ├── dto/
│       └── __tests__/
│
├── queue/
│   ├── queue.module.ts
│   ├── consumers/
│   │   ├── order-processing.consumer.ts
│   │   ├── email-notification.consumer.ts
│   │   └── image-optimization.consumer.ts
│   └── producers/
│       └── queue.producer.ts
│
├── cache/
│   ├── cache.module.ts
│   ├── cache.service.ts
│   └── interceptors/
│       └── cache.interceptor.ts
│
├── common/
│   ├── decorators/
│   │   ├── current-user.decorator.ts
│   │   └── roles.decorator.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   ├── roles.guard.ts
│   │   └── rate-limit.guard.ts
│   ├── interceptors/
│   │   ├── logging.interceptor.ts
│   │   ├── response.interceptor.ts
│   │   └── error.interceptor.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── logging.middleware.ts
│   │   └── validation.middleware.ts
│   ├── pipes/
│   │   ├── validation.pipe.ts
│   │   └── parse-int.pipe.ts
│   ├── filters/
│   │   ├── http-exception.filter.ts
│   │   └── all-exceptions.filter.ts
│   ├── utils/
│   │   ├── password.utils.ts
│   │   ├── jwt.utils.ts
│   │   ├── crypto.utils.ts
│   │   └── pagination.utils.ts
│   └── constants/
│       ├── app.constants.ts
│       ├── error.constants.ts
│       └── messages.constants.ts
│
├── config/
│   ├── app.config.ts
│   ├── database.config.ts
│   ├── jwt.config.ts
│   ├── redis.config.ts
│   ├── multer.config.ts
│   └── swagger.config.ts
│
├── prisma/
│   ├── prisma.module.ts
│   ├── prisma.service.ts
│   └── migrations/
│       └── (auto-generated)
│
├── logger/
│   ├── logger.module.ts
│   ├── logger.service.ts
│   └── winstonLogger.config.ts
│
├── metrics/
│   ├── metrics.module.ts
│   ├── metrics.service.ts
│   ├── prometheus.config.ts
│   └── metrics.interceptor.ts
│
├── shared/
│   ├── types/
│   │   ├── user.types.ts
│   │   ├── order.types.ts
│   │   └── api.types.ts
│   ├── interfaces/
│   │   ├── jwt-payload.interface.ts
│   │   └── paginated.interface.ts
│   └── enums/
│       ├── roles.enum.ts
│       ├── order-status.enum.ts
│       └── payment-status.enum.ts
│
├── app.module.ts
└── main.ts

prisma/
├── schema.prisma
├── migrations/
│   ├── migration_lock.toml
│   └── [timestamp]_init/
│       └── migration.sql

.env.example
.env.local
.env.test
```

---

## Implementation Order (Max Dev Speed)

### **Phase 1: Database & Core Setup** (Day 1)
1. ✅ Prisma Migrations & Indexes
2. ✅ Database Seeding

### **Phase 2: Authentication & Authorization** (Day 1-2)
3. ✅ JWT Authentication Setup
4. ✅ Role-Based Authorization
5. ✅ Password Hashing

### **Phase 3: API Foundation** (Day 2)
6. ✅ Input Validation (Class Validator)
7. ✅ Global Exception Handling
8. ✅ Logging Infrastructure

### **Phase 4: Core Modules** (Day 2-3)
9. ✅ Users Module
10. ✅ Products Module
11. ✅ Categories Module
12. ✅ Cart Module
13. ✅ Orders Module

### **Phase 5: Advanced Features** (Day 3-4)
14. ✅ Redis Caching
15. ✅ BullMQ Job Queue
16. ✅ File Upload Service

### **Phase 6: Monitoring & Documentation** (Day 4)
17. ✅ Swagger Documentation
18. ✅ Prometheus Metrics
19. ✅ Structured Logging

### **Phase 7: Testing** (Day 4-5)
20. ✅ Unit Tests
21. ✅ E2E Tests

---

## Step-by-Step Setup & Commands

### **PHASE 1: Database & Core Setup**

#### Step 1.1: Update Prisma Schema with Indexes
```bash
# Your Prisma schema already exists. Update it with indexes and constraints.
```

**File: `prisma/schema.prisma`**
Add indexes to improve query performance:
```prisma
// Add these indexes to your models

model Users {
  id           Int           @id @default(autoincrement())
  name         String
  email        String        @unique
  password     String
  role         Role          @default(CUSTOMER)
  phone        String?       @unique
  profileImage String?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  cart         Cart?
  orders       Order[]
  reviews      ProductReview[]
  favourites   Favourite[]
  addresses    Address[]

  @@index([email])
  @@index([role])
  @@index([createdAt])
}

model Product {
  id           Int          @id @default(autoincrement())
  name         String
  description  String
  price        Float
  category     Category     @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  categoryId   Int
  imageUrl     String?
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt

  cartItems    CartItem[]
  reviews      ProductReview[]
  favourites   Favourite[]
  addons       Addon[]
  orderItems   OrderItem[]

  @@index([categoryId])
  @@index([name])
  @@index([price])
  @@fulltext([name, description])
}

model Order {
  id           Int       @id @default(autoincrement())
  user         Users     @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId       Int
  totalAmount  Float
  status       OrderStatus @default(PENDING)
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt

  orderItems   OrderItem[]
  payment      Payment?
  shipping     ShippingInfo?

  @@index([userId])
  @@index([status])
  @@index([createdAt])
}

model Cart {
  id        Int     @id @default(autoincrement())
  user      Users   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId    Int     @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  cartItems CartItem[]

  @@index([userId])
}

model ProductReview {
  id        Int   @id @default(autoincrement())
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  productId Int
  user      Users   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId    Int
  rating    Int
  comment   String
  createdAt DateTime @default(now())

  @@index([productId])
  @@index([userId])
  @@index([rating])
  @@unique([productId, userId])
}

model Favourite {
  id        Int     @id @default(autoincrement())
  user      Users   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId    Int
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  productId Int
  createdAt DateTime @default(now())

  @@unique([userId, productId])
  @@index([userId])
}
```

#### Step 1.2: Create Migration
```bash
npx prisma migrate dev --name "add_indexes_and_constraints"
```

#### Step 1.3: Create Prisma Service
**File: `src/prisma/prisma.service.ts`**
```typescript
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```

**File: `src/prisma/prisma.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
```

#### Step 1.4: Install Additional Dependencies
```bash
npm install bcryptjs jsonwebtoken helmet express-rate-limit cors
npm install winston pino-http prom-client
npm install @nestjs/jwt @nestjs/config @nestjs/cache-manager
npm install --save-dev @types/bcryptjs @types/jsonwebtoken
```

---

### **PHASE 2: Authentication & Authorization**

#### Step 2.1: Create Config Module
**File: `src/config/app.config.ts`**
```typescript
export const appConfig = () => ({
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  bcrypt: {
    rounds: parseInt(process.env.BCRYPT_ROUNDS) || 10,
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT) || 6379,
    password: process.env.REDIS_PASSWORD,
  },
});
```

**File: `src/config/database.config.ts`**
```typescript
export const databaseConfig = () => ({
  url: process.env.DATABASE_URL,
});
```

#### Step 2.2: Create Auth Module
**File: `src/auth/dto/register.dto.ts`**
```typescript
import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
```

**File: `src/auth/dto/login.dto.ts`**
```typescript
import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}
```

**File: `src/auth/dto/jwt-payload.dto.ts`**
```typescript
import { Role } from '@prisma/client';

export class JwtPayloadDto {
  sub: number;
  email: string;
  role: Role;
  iat?: number;
  exp?: number;
}
```

**File: `src/auth/strategies/jwt.strategy.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
    });
  }

  async validate(payload: JwtPayloadDto) {
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
```

**File: `src/auth/guards/jwt-auth.guard.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

**File: `src/auth/guards/roles.guard.ts`**
```typescript
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    return requiredRoles.some((role) => user.role === role);
  }
}
```

**File: `src/auth/decorators/roles.decorator.ts`**
```typescript
import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
```

**File: `src/auth/decorators/current-user.decorator.ts`**
```typescript
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);
```

**File: `src/auth/auth.service.ts`**
```typescript
import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.users.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.users.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
        phone: dto.phone,
      },
    });

    const { password, ...result } = user;
    return result;
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.users.findUnique({
      where: { email: dto.email },
    });

    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async validateUser(userId: number) {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
}
```

**File: `src/auth/auth.controller.ts`**
```typescript
import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
```

**File: `src/auth/auth.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
```

---

### **PHASE 3: Input Validation & Error Handling**

#### Step 3.1: Create Global Validation Pipe
**File: `src/common/pipes/validation.pipe.ts`**
```typescript
import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
  ValidationError,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ValidationPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata) {
    if (!metadata.type || metadata.type !== 'body') {
      return value;
    }

    const object = plainToInstance(metadata.metatype, value);
    const errors = await validate(object);

    if (errors.length > 0) {
      const formattedErrors = errors.reduce((acc, error) => {
        acc[error.property] = Object.values(error.constraints || {});
        return acc;
      }, {});

      throw new BadRequestException({
        message: 'Validation failed',
        errors: formattedErrors,
      });
    }

    return value;
  }
}
```

#### Step 3.2: Create Global Exception Filter
**File: `src/common/filters/http-exception.filter.ts`**
```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const message = typeof exceptionResponse === 'object' 
      ? (exceptionResponse as any).message 
      : exceptionResponse;

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
```

**File: `src/common/filters/all-exceptions.filter.ts`**
```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof Error) {
      message = exception.message;
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
```

---

### **PHASE 4: Logging Infrastructure**

#### Step 4.1: Install Logging Package
```bash
npm install winston winston-daily-rotate-file
```

#### Step 4.2: Create Logger Service
**File: `src/logger/logger.service.ts`**
```typescript
import { Injectable, LoggerService } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class AppLoggerService implements LoggerService {
  private logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.printf(
              ({ level, message, timestamp }) =>
                `${timestamp} [${level}]: ${message}`,
            ),
          ),
        }),
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
          maxsize: 5242880,
          maxFiles: 5,
        }),
        new winston.transports.File({
          filename: 'logs/combined.log',
          maxsize: 5242880,
          maxFiles: 5,
        }),
      ],
    });
  }

  log(message: string) {
    this.logger.info(message);
  }

  error(message: string, trace?: string) {
    this.logger.error(message, { trace });
  }

  warn(message: string) {
    this.logger.warn(message);
  }

  debug(message: string) {
    this.logger.debug(message);
  }

  verbose(message: string) {
    this.logger.info(message);
  }
}
```

**File: `src/logger/logger.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { AppLoggerService } from './logger.service';

@Module({
  providers: [AppLoggerService],
  exports: [AppLoggerService],
})
export class LoggerModule {}
```

---

### **PHASE 5: Redis Caching**

#### Step 5.1: Install Redis Packages
```bash
npm install redis ioredis @nestjs/cache-manager
```

#### Step 5.2: Create Cache Service
**File: `src/cache/cache.service.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { createClient } from 'redis';

@Injectable()
export class CacheService {
  private client = createClient({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT) || 6379,
  });

  async onModuleInit() {
    await this.client.connect();
  }

  async get(key: string) {
    return await this.client.get(key);
  }

  async set(key: string, value: string, ttl?: number) {
    if (ttl) {
      await this.client.setEx(key, ttl, value);
    } else {
      await this.client.set(key, value);
    }
  }

  async delete(key: string) {
    await this.client.del(key);
  }

  async clear() {
    await this.client.flushDb();
  }
}
```

**File: `src/cache/cache.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { CacheService } from './cache.service';

@Module({
  providers: [CacheService],
  exports: [CacheService],
})
export class CacheModule {}
```

**File: `src/cache/cache.interceptor.ts`**
```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CacheService } from './cache.service';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  constructor(private cacheService: CacheService) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const cacheKey = `${request.method}-${request.url}`;

    // Check cache for GET requests
    if (request.method === 'GET') {
      const cachedData = await this.cacheService.get(cacheKey);
      if (cachedData) {
        return cachedData;
      }
    }

    return next.handle().pipe(
      tap(async (data) => {
        if (request.method === 'GET') {
          await this.cacheService.set(cacheKey, JSON.stringify(data), 300); // 5 min TTL
        }
      }),
    );
  }
}
```

---

### **PHASE 6: BullMQ Job Queue**

#### Step 6.1: Create Queue Module
**File: `src/queue/queue.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { OrderProcessingConsumer } from './consumers/order-processing.consumer';
import { QueueProducer } from './producers/queue.producer';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT) || 6379,
      },
    }),
    BullModule.registerQueue(
      { name: 'order-processing' },
      { name: 'email-notification' },
      { name: 'image-optimization' },
    ),
  ],
  providers: [OrderProcessingConsumer, QueueProducer],
  exports: [QueueProducer],
})
export class QueueModule {}
```

**File: `src/queue/producers/queue.producer.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class QueueProducer {
  constructor(
    @InjectQueue('order-processing') private orderQueue: Queue,
    @InjectQueue('email-notification') private emailQueue: Queue,
  ) {}

  async addOrderProcessingJob(data: any) {
    await this.orderQueue.add('process-order', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
    });
  }

  async addEmailNotificationJob(data: any) {
    await this.emailQueue.add('send-email', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
    });
  }
}
```

**File: `src/queue/consumers/order-processing.consumer.ts`**
```typescript
import { Processor, Process } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
@Processor('order-processing')
export class OrderProcessingConsumer {
  constructor(private prisma: PrismaService) {}

  @Process('process-order')
  async handleOrderProcessing(job: Job) {
    console.log('Processing order:', job.data);

    // Update order status
    await this.prisma.order.update({
      where: { id: job.data.orderId },
      data: { status: 'PROCESSING' },
    });

    return { success: true };
  }
}
```

---

### **PHASE 7: File Upload Service**

#### Step 7.1: Install Multer
```bash
npm install @nestjs/platform-express multer
npm install --save-dev @types/multer
```

#### Step 7.2: Create File Upload Module
**File: `src/modules/file-upload/config/multer.config.ts`**
```typescript
import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';

export const multerConfig = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedMimes.includes(file.mimetype)) {
      cb(new BadRequestException('Invalid file type'));
    } else {
      cb(null, true);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
};
```

**File: `src/modules/file-upload/file-upload.service.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { join } from 'path';
import * as fs from 'fs';

@Injectable()
export class FileUploadService {
  uploadFile(file: Express.Multer.File) {
    return {
      filename: file.filename,
      path: `/uploads/${file.filename}`,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  deleteFile(filename: string) {
    const filepath = join(process.cwd(), 'uploads', filename);
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }
  }
}
```

**File: `src/modules/file-upload/file-upload.controller.ts`**
```typescript
import { Controller, Post, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { multerConfig } from './config/multer.config';
import { FileUploadService } from './file-upload.service';

@ApiTags('File Upload')
@Controller('upload')
export class FileUploadController {
  constructor(private fileUploadService: FileUploadService) {}

  @Post('image')
  @UseInterceptors(FileInterceptor('file', multerConfig))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File not provided');
    }
    return this.fileUploadService.uploadFile(file);
  }
}
```

**File: `src/modules/file-upload/file-upload.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileUploadController } from './file-upload.controller';

@Module({
  controllers: [FileUploadController],
  providers: [FileUploadService],
  exports: [FileUploadService],
})
export class FileUploadModule {}
```

---

### **PHASE 8: Swagger Documentation**

#### Step 8.1: Configure Swagger
**File: `src/config/swagger.config.ts`**
```typescript
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Dominos Web Clone API')
    .setDescription('NestJS Backend API for Dominos Web Clone')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'bearer',
    )
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Users', 'User management endpoints')
    .addTag('Products', 'Product endpoints')
    .addTag('Orders', 'Order management endpoints')
    .addTag('Cart', 'Shopping cart endpoints')
    .addTag('File Upload', 'File upload endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
```

#### Step 8.2: Update main.ts
**File: `src/main.ts`**
```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { setupSwagger } from './config/swagger.config';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  });

  // Global Pipes
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Global Filters
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new HttpExceptionFilter(),
  );

  // Swagger Documentation
  setupSwagger(app);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger docs: http://localhost:${port}/api/docs`);
}
bootstrap();
```

---

### **PHASE 9: Metrics with Prometheus**

#### Step 9.1: Install Prometheus Client
```bash
npm install prom-client
```

#### Step 9.2: Create Metrics Service
**File: `src/metrics/metrics.service.ts`**
```typescript
import { Injectable } from '@nestjs/common';
import { register, Counter, Histogram, Gauge } from 'prom-client';

@Injectable()
export class MetricsService {
  private httpRequestDuration = new Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
  });

  private httpRequestTotal = new Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code'],
  });

  private activeConnections = new Gauge({
    name: 'active_connections',
    help: 'Number of active connections',
  });

  trackHttpRequest(method: string, route: string, statusCode: number, duration: number) {
    this.httpRequestDuration.observe({ method, route, status_code: statusCode }, duration);
    this.httpRequestTotal.inc({ method, route, status_code: statusCode });
  }

  getMetrics() {
    return register.metrics();
  }

  incrementConnections() {
    this.activeConnections.inc();
  }

  decrementConnections() {
    this.activeConnections.dec();
  }
}
```

**File: `src/metrics/metrics.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { MetricsService } from './metrics.service';
import { MetricsController } from './metrics.controller';

@Module({
  controllers: [MetricsController],
  providers: [MetricsService],
  exports: [MetricsService],
})
export class MetricsModule {}
```

**File: `src/metrics/metrics.controller.ts`**
```typescript
import { Controller, Get } from '@nestjs/common';
import { MetricsService } from './metrics.service';

@Controller('metrics')
export class MetricsController {
  constructor(private metricsService: MetricsService) {}

  @Get('prometheus')
  getMetrics() {
    return this.metricsService.getMetrics();
  }
}
```

---

### **PHASE 10: Unit & E2E Tests**

#### Step 10.1: Create Test Files
**File: `src/modules/users/__tests__/users.service.spec.ts`**
```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from '../users.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: {
            users: {
              create: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createUser', () => {
    it('should create a user', async () => {
      const userData = { name: 'John', email: 'john@example.com', password: 'hashed' };
      jest.spyOn(prisma.users, 'create').mockResolvedValue(userData as any);

      const result = await service.create(userData);
      expect(result).toEqual(userData);
    });
  });
});
```

#### Step 10.2: Run Tests
```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e

# Watch mode
npm run test:watch
```

---

### **PHASE 11: Environment Setup**

#### Step 11.1: Create .env.example
**File: `.env.example`**
```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dominos_db"

# JWT
JWT_SECRET="your-secret-key-change-this-in-production"
JWT_EXPIRES_IN="24h"

# Redis
REDIS_HOST="localhost"
REDIS_PORT=6379
REDIS_PASSWORD=""

# Server
PORT=3000
NODE_ENV="development"
CORS_ORIGIN="*"

# Logging
LOG_LEVEL="debug"

# File Upload
UPLOAD_PATH="./uploads"
MAX_FILE_SIZE="5242880"

# Bcrypt
BCRYPT_ROUNDS=10
```

#### Step 11.2: Copy to .env.local
```bash
cp .env.example .env.local
# Then update values accordingly
```

---

### **PHASE 12: Core Modules Setup**

#### Step 12.1: Create Users Module
**File: `src/modules/users/dto/create-user.dto.ts`**
```typescript
import { IsString, IsEmail, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}
```

**File: `src/modules/users/users.service.ts`**
```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: number) {
    const user = await this.prisma.users.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    const { password, ...result } = user;
    return result;
  }

  async findByEmail(email: string) {
    return this.prisma.users.findUnique({ where: { email } });
  }

  async update(id: number, data: any) {
    return this.prisma.users.update({
      where: { id },
      data,
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
  }
}
```

**File: `src/modules/users/users.controller.ts`**
```typescript
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('bearer')
  async getProfile(@CurrentUser() user: any) {
    return this.usersService.findById(user.userId);
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.usersService.findById(parseInt(id));
  }
}
```

**File: `src/modules/users/users.module.ts`**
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

### **PHASE 13: Update App Module**

**File: `src/app.module.ts`**
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CacheModule } from './cache/cache.module';
import { QueueModule } from './queue/queue.module';
import { FileUploadModule } from './modules/file-upload/file-upload.module';
import { LoggerModule } from './logger/logger.module';
import { MetricsModule } from './metrics/metrics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env.local',
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    CacheModule,
    QueueModule,
    FileUploadModule,
    LoggerModule,
    MetricsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

---

## Quick Start Commands

### Installation
```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Run migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed database (optional)
npx prisma db seed
```

### Development
```bash
# Watch mode
npm run start:dev

# Debug mode
npm run start:debug

# View database GUI
npx prisma studio
```

### Testing
```bash
npm run test
npm run test:cov
npm run test:e2e
npm run test:watch
```

### Build & Production
```bash
# Build
npm run build

# Production
npm run start:prod
```

### Linting & Formatting
```bash
npm run lint
npm run format
```

---

## Architecture Overview

### Request Flow
```
Client Request
    ↓
Middleware (Logging, CORS)
    ↓
Guards (JWT, Roles)
    ↓
Controller (Validation, Swagger)
    ↓
Service (Business Logic)
    ↓
Prisma (Database)
    ↓
Response (Interceptor → Cache → JSON)
```

### Security Layer
- JWT Authentication
- Role-Based Access Control (RBAC)
- Input Validation with class-validator
- Password Hashing with bcryptjs
- CORS Protection
- SQL Injection Prevention (via Prisma)

### Performance Layer
- Redis Caching (5min TTL)
- BullMQ Job Queue
- Database Indexes
- Query Optimization
- Gzip Compression

---

## Recommended Development Order

1. **Day 1 Morning**: Migrations, Indexes, Auth Setup
2. **Day 1 Afternoon**: Validation, Error Handling, Logging
3. **Day 2 Morning**: Cache & Queue Setup
4. **Day 2 Afternoon**: File Upload & Metrics
5. **Day 3 Morning**: Core Modules (Users, Products)
6. **Day 3 Afternoon**: Cart & Orders Modules
7. **Day 4 Morning**: Swagger Docs & Additional Modules
8. **Day 4 Afternoon**: Unit Tests
9. **Day 5 Morning**: E2E Tests & Production Build
10. **Day 5 Afternoon**: Deployment & Monitoring

---

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Passport.js Documentation](http://www.passportjs.org)
- [BullMQ Documentation](https://docs.bullmq.io)
- [Redis Documentation](https://redis.io/documentation)

---

## Notes

- Always use `.env.local` for local development
- Never commit `.env` files
- Use migrations for schema changes
- Keep business logic in services
- Use DTOs for API contracts
- Add tests for critical paths
- Monitor metrics in production

---

**Happy Coding! 🚀**
