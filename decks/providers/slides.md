---
theme: ../../theme
title: I can provide that!
info: Angular dependency injection and providers.
themeConfig:
  variant: skillup
---

<SkillUpLogo :width="400" />

## I can provide that!

<img src="/qr-providers.png" width="150">

---

<AboutMe />

---

## What we are going to look at?

<v-click>

### Dependency Injection!

</v-click>

<v-clicks>

- Scope of Providers
- Dependency Providers
- Bootstrapping an App

</v-clicks>

---

## Why are we going going to look at this?

<v-clicks>

- It's important!
- Back to basics
- Standalone Components/Apps
- Angular Updates (17+)

</v-clicks>

<!--
DI provides us the ability to make our code portable and abstract complex functionality.

Lots of value in going back and looking at basic functionality.

Things a little bit different in standalone world

Some APIs are changing in newer versions of angular
-->

---

## Let's Use A Service

```ts
// my-test-component.component.ts
@Component({
  selector: 'app-my-test-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-test-component.component.html',
  styleUrl: './my-test-component.component.css',
})
export class MyTestComponentComponent {
  constructor(private myTestDataService: MyTestDataService) {}
}

// my-test-data.service.ts
@Injectable()
export class MyTestDataService {
  counter = 0;
  increment() {
    this.counter++;
  }
}
```

---

## The Error

<img src="/no-provider.png">

<!--
Saw this a lot in early angular
-->

---

## What's causing this and how can we fix it?

### The compiler knows where the code lives.

<v-click>

### Angular needs to know how to serve up the service.

</v-click>

<!--
The service needs to be setup to be injected into so that Angular knows to serve it up

Angular needs to know what scope this belongs to.
-->

---

## Ways to Provide a Block of Code

<v-clicks>

- Provide in Root
- Provide in Component
- Provide in Module
- Provide in Application Config (Standalone)
- Provide in Route

</v-clicks>

---

## Provide In Root

<div class="two-col small-text">

<div>

```ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MyTestDataService {
  counter = 0;
  increment() {
    this.counter++;
  }
}
```

</div>

<div>

<v-clicks>

- Introduced in Angular 6
- Out of the box w/ CLI
- Tree Shakeable
- Can be referenced everywhere it is imported
- Globally scoped

</v-clicks>

</div>

</div>

---

## Provide In Root

```mermaid
stateDiagram-v2
         Application -->  Root_Scope
          Root_Scope: Root Scope
         state Root_Scope {

             [*] --> Component_1
             [*] --> Component_2
             [*] --> Component_3

             Component_1: Component 1
             Component_2: Component 2
             Component_3: Component 3
         }
```

---

## Provide In Component

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyTestDataService } from '../my-test-data.service';

@Component({
  selector: 'app-my-test-component',
  standalone: true,
  imports: [CommonModule],
  providers: [MyTestDataService],
  templateUrl: './my-test-component.component.html',
  styleUrl: './my-test-component.component.css',
})
export class MyTestComponentComponent {
  constructor(private myTestDataService: MyTestDataService) {}
  get count() {
    return this.myTestDataService.counter;
  }
  addToCounter() {
    this.myTestDataService.increment();
  }
}
```

---

## Provide In Module

```ts
import { MyTestDataService } from './my-test-data.service';

@NgModule({
  providers: [MyTestDataService],
})
export class AppModule {}
```

---

## Provide In Component/Module

```mermaid {scale: 0.95}
stateDiagram-v2
         state Application {
             Component_1: Provide Component
             Module: Provide Module

             state Component_1 {
                 [*] --> Child1

                 Child1: Child Components
             }

             state Module {
                 [*] --> Child2
                 [*] --> Child3
                 Child2: Child Component
                 Child3: Child Module

                 state Child3 {
                     [*] --> Child4
                     [*] --> Child5

                     Child4: Child Component
                     Child5: Child Component
                 }
             }
         }
```

---

## Provide in Route

<div class="two-col small-text">

<div>

```ts
const routes: Routes = [
  {
    path: 'user',
    component: UserComponent,
    providers: [UserService]
  },
];
```

</div>

<div>

<v-clicks>

- Introduced in Angular 14
- Serves as a group module replacement
- Learned about during the Speed Run

</v-clicks>

</div>

</div>

---

```mermaid {scale: 0.65}
flowchart BT

   subgraph Environment Injectors
    direction BT
    D[Router Injector]
    D --> E[Root Injector]
    E ---> F[Platform Injectors]
    end
    subgraph Element Providers
    direction BT
    A[Grandchild component]
    A --> B[Parent Component]
    B ---> C[App Root]
    C -.-> A
    end
    A --> D
```

---

## Bonus Reading: Resolution Modifiers

- [@Optional()](https://angular.dev/guide/di/hierarchical-dependency-injection#optional)
- [@Self()](https://angular.dev/guide/di/hierarchical-dependency-injection#self)
- [@SkipSelf()](https://angular.dev/guide/di/hierarchical-dependency-injection#skipself)
- [@Host()](https://angular.dev/guide/di/hierarchical-dependency-injection#host)

---

## Bonus Reading Examples

```ts
@Component({
  selector: 'app-self-no-data',
  templateUrl: './self-no-data.component.html',
  styleUrls: ['./self-no-data.component.css']
})
export class SelfNoDataComponent {
  constructor(@Self() @Optional() public leaf?: LeafService) { }
}
```

---

## [Demo](https://github.com/WorthyD/worthyd-sandbox/tree/main/apps/worthyd-module)

---

## Dependency Injection Providers

<v-clicks>

- [useValue](https://angular.dev/guide/di/dependency-injection-providers#using-an-injectiontoken-object)
- [useClass](https://angular.dev/guide/di/dependency-injection-providers#class-providers-useclass)
- [useExisting](https://angular.dev/guide/di/dependency-injection-providers#alias-providers-useexisting)
- [useFactory](https://angular.dev/guide/di/dependency-injection-providers#factory-providers-usefactory)

</v-clicks>

<!--
Ways to modify default provider behavior or provide code outside of angular's syntax
-->

---

## Simple Service

```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay } from 'rxjs';
import { User } from '../models/my-test-data-model';

@Injectable()
export class MyTestDataService {
    constructor(private httpClient: HttpClient) {}

    getData():Observable<User[]> {
        return this.httpClient
        .get<User[]>('https://jsonplaceholder.typicode.com/users')
        .pipe(delay(1000));
    }
}
```

<!--
Refactor to change the base URL
-->

---

```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay } from 'rxjs';
import { User } from '../models/my-test-data-model';

@Injectable()
export class MyTestDataService {
    constructor(private httpClient: HttpClient, private baseUrl:string) {}

    getData():Observable<User[]> {
        return this.httpClient
        .get<User[]>(this.baseUrl + '/users')
        .pipe(delay(1000));
    }
}
```

<!--
This is the desired result, but not possible
-->

---

## useValue

```ts
import { InjectionToken, ValueProvider } from '@angular/core';

export const BASE_URL_TOKEN = new InjectionToken<string>('baseUrl');

@NgModule({
    providers: [
        {
            provide: BASE_URL_TOKEN,
            useValue: 'https://jsonplaceholder.typicode.com/'
        }
    ],
})
export class AppModule {}
```

<!--
Token for non-class dependencies Must be static value

Can't be an interface

Kind of like a key value pair,
-->

---

```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay } from 'rxjs';
import { User } from '../models/my-test-data-model';
import { BASE_URL_TOKEN } from './wherever.ts';

@Injectable()
export class MyTestDataService {
    constructor(
        private httpClient: HttpClient,
        @Inject(BASE_URL_TOKEN) private baseUrl: string
    ) {}

    getData():Observable<User[]> {
        return this.httpClient
        .get<User[]>(this.baseUrl + '/users')
        .pipe(delay(1000));
    }
}
```

---

```ts
TestBed.configureTestingModule({
 declarations: [AppComponent],
 providers: [
   {
     provide: MyTestDataService,
     useValue: {
       getData: jest.fn().mockReturnValue('abc123'),
       getSomeOtherValue: jest.fn().mockReturnValue({}),
     },
   },
 ],
 });
```

<!--
See this a lot in unit tests, replacing a class with an object with essential functions
-->

---

## useClass

```ts
@NgModule({
    providers: [
        {
            provide: MyTestDataService,
            useClass: MyTestDataMockService
        }
    ],
})
export class AppModule {}
```

<!--
Must be a class, can't be an interface

Will use standard DI for dependencies
-->

---

## useExisting

```ts
@NgModule({
    providers: [
      Security2Point0Service,
      {
          provide: SecurityService,
          useExisting: Security2Point0Service
      }
    ],
})
export class AppModule {}
```

<!--
Use for hiding implementation

abstract class vs 1K line file
-->

---

## Back to old code

```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay } from 'rxjs';
import { User } from '../models/my-test-data-model';

// @Injectable() <-- must remove for this example
export class MyTestDataService {
    constructor(private httpClient: HttpClient, private baseUrl:string) {}

    getData():Observable<User[]> {
        return this.httpClient
        .get<User[]>(this.baseUrl + '/users')
        .pipe(delay(1000));
    }
}
```

<!--
Treat like a vanilla JS class
-->

---

## useFactory

```ts
@NgModule({
    imports: [HttpClientModule]
    providers: [
        {
            provide: MyTestDataService,
            useFactory:
              (HttpClient, baseUrl) => new  MyTestDataService(HttpClient, baseUrl),
            deps:[HttpClient, environment.baseUrl]
        }
    ],
})
export class AppModule {}
```

---

## useFactory

```ts
@NgModule({
    imports: [ConfigurationService]
    providers: [
      {
        provide: SecurityService,
        useFactory: (configurationService: ConfigurationService) => new SecurityService(
          {
            basePath: environment.apiUrl,
            orgId: configurationService.getOrgId()
          }
        ),
        deps: [ConfigurationService]
      },
    ],
})
export class AppModule {}
```

<!--
Dependant on the result of other apis
-->

---

## What about multi?

```ts
{
  provide: APP_INITIALIZER,
  useClass: configInitializer,
  multi: true,
},
{
  provide: HTTP_INTERCEPTORS,
  useClass: apiKeyInterceptor,
  multi: true
}
```

<!--
Occasionally see this

We see for interceptors and initializers. Can also be used for validators
-->

---

## Multi In code

```ts
constructor(@Inject(DataStoreClasses) public storages: DataStoreClasses[]) {
  console.log('DATA_STORES_CLASSES', storages.length);
}
```

---

[Demo](https://github.com/WorthyD/worthyd-sandbox/tree/main/apps/worthyd-standalone/src/app)

---

## Bootstrapping

---

## Module Providing

```ts
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot(appRoutes),
    HttpClientModule,
  ],
  providers: [MyOwnService],
  bootstrap: [AppComponent],
})
export class AppModule {}

//main.ts
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));
```

---

## Standalone App Providing

```ts
//apps/standalone-app/src/app/app.config.ts
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes),

    // Providing HTTP Client
    provideHttpClient(),

    // HttpClientModule deprecated in NG18
    importProvidersFrom(HttpClientModule),
  ],
};


/// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);
```

---

## HttpClientModule w/ Interceptors

```ts
@NgModule({
  declarations: [AppComponent],
  imports: [
    HttpClientModule, // Marked as deprecated in Angular 18
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiKeyInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

---

## HttpClientModule w/ Interceptors

```ts
//apps/standalone-app/src/app/app.config.ts
import { withInterceptors, withInterceptorsFromDi, provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
  providers: [

    provideHttpClient(
      withInterceptors([ApiKeyInterceptor])
    )
    // or
    // noted may be phased out.
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiKeyInterceptorClass, // Class based interceptor
      multi: true
    },
    provideHttpClient(withInterceptorsFromDi())
  ],
};
```

---

## Provide a Provider

```ts
import { Provider } from '@angular/core';
import { HeaderService } from './header.service';
import { Header } from './header.class'; // Abstract Class

export const provideHeader: () => Provider[] = () => [
    HeaderService,
    { provide: Header, useExisting: HeaderService }
]
```

---

## Questions?

---

## Book Recommendation

<img src="/beuseful.jpg">

### Be Useful: Seven Tools for Life

<!--
stages of life: Body builder, actor, public servant, author

talks about learning a role and how to best work with others

Do not attach your value of a human being by how useful you are
-->

---

### Contact

<img src="https://gravatar.com/avatar/0a4529b934a763d95f57b3c56284d6ef?size=125" class="rounded-full" alt="Daniel Worthy">

#### [Find me on Teams](https://teams.microsoft.com/l/chat/0/0?users=daniel.j.worthy@jbhunt.com)

### Links

#### Presentation Framework - [Slidev](https://sli.dev/)

#### [Presentation Source](https://github.com/WorthyD/worthyd-presentations/)

#### [Understanding dependency injection](https://angular.dev/guide/di/dependency-injection)

---

Thank you.
