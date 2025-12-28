import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './module/users/users.module';
import { UsersModule } from './modules/-users/-users.module';
import { AddressModule } from './modules/-address/-address.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProductsModule } from './modules/products/products.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { CartModule } from './modules/cart/cart.module';
import { OrdersModule } from './modules/orders/orders.module';
import { OrderItemsModule } from './modules/order-items/order-items.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { AddressesModule } from './modules/addresses/addresses.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { FavouritesModule } from './modules/favourites/favourites.module';
import { AddonsModule } from './modules/addons/addons.module';
import { AddonOptionsModule } from './modules/addon-options/addon-options.module';
import { CartItemsModule } from './modules/cart-items/cart-items.module';

@Module({
  imports: [PrismaModule, UsersModule, AddressModule, AuthModule, ProductsModule, CategoriesModule, CartModule, OrdersModule, OrderItemsModule, ReviewsModule, AddressesModule, PaymentsModule, FavouritesModule, AddonsModule, AddonOptionsModule, CartItemsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
