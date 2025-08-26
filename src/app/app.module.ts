import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductBlobComponent } from './components/product-blob/product-blob.component';
import { provideHttpClient } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { CartComponent } from './routes/cart/cart.component';
import { MainPageComponent } from './routes/main-page/main-page.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { SectionTitleComponent } from './components/section-title/section-title.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { LoginPageComponent } from './routes/login-page/login-page.component';
import { ProductRowComponent } from './components/product-row/product-row.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    MainPageComponent,
    CartComponent,    
    BrowserAnimationsModule,
    AppRoutingModule,
    TopBarComponent,
    SectionTitleComponent,
    ProductBlobComponent,    
    LoginPageComponent,
    ProductRowComponent,
    SearchBarComponent
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule {
}
