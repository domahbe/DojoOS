import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { OrgsModule } from './orgs/orgs.module';
import { LocationsModule } from './locations/locations.module';
import { CatalogModule } from './catalog/catalog.module';
import { MembersModule } from './members/members.module';
import { ClassesModule } from './classes/classes.module';
import { SessionMiddleware } from './common/middleware/session.middleware';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    OrgsModule,
    LocationsModule,
    CatalogModule,
    MembersModule,
    ClassesModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SessionMiddleware).forRoutes('*');
  }
}

