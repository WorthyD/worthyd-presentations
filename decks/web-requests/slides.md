---
theme: ../../theme
title: Web Requests in our Product
info: How we make, organize and generate web requests.
themeConfig:
  variant: jbh
---

## Web Requests in our Product

---

<AboutMe />

---

## What we are going to cover

<v-clicks>

- Previous Strategy
- New Strategy
- Automation and Documentation

</v-clicks>

---

## Current Method Making Web Requests

<div v-click>

```ts
import { HttpClient } from '@angular/common/http';
import { AppConfigEndpointsService } from '@match/shared/app-config';

@Injectable({
    providedIn: 'root'
})
export class AutoCompleteService{
    endpointCollection: any;
    constructor(
        private readonly http: HttpClient,
        private readonly appConfigEndpointService: AppConfigEndpointsService
    ) {
        endpointCollection = this.appConfigEndpointService.getApi('autoCompleteEndpoints');
    }

    $users = this.http.get(this.endpoint.getUserAutocomplete)
            .pipe(map((response) => response.users));

    // strict mode
    $usersv2 = this.http.get(this.endpoint['getUserAutocomplete'])
            .pipe(map((response) => response.users));

}
```

</div>

---

## What's happening behind the scenes to get the URL?

<div v-click>

```ts
@Injectable({
    providedIn: 'root'
})
export class AppConfigEndpointsService {
    private readonly endpoints: EndpointsCategories;

    constructor(@Inject(ENDPOINTS_CONFIG) private readonly appConfig: EndpointsModel) {
        this.endpoints = this.appConfig.api;
    }

    public getApi(moduleName: string): EndpointCollection {
        return moduleName ? this.endpoints[moduleName] : { '': '' };
    }
}
//In app startup
export const APP_ENV_CONFIG_PATH = './assets/config/app.config.json';
providers: [{provide: ENDPOINTS_CONFIG, useValue: APP_ENV_CONFIG_PATH}]
```

</div>

---
class: wrap-code
---

## What does that JSON look like?

```json
{
 "api": {
    "confidence-admin": {
      "getRuleSummaries": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/ruleListSummary",
      "getRuleDetails": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/ruleDetails/RULE_ID",
      "createRule": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/rules",
      ...
      "activateRule": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/ruleDetails/RULE_ID/activate",
      "deactivateRule": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/ruleDetails/RULE_ID/deactivate",
      "getZipcodes": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/zip-codes/COUNTRY_CODE?searchQuery=",
      "bulkDeactivateRules": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/v1/ruleDetails/deactivateRules",
      "bulkActivateRules": "api/ws_loadplanning_match_automation_confidence_admin/confidence-admin/v1/ruleDetails/activateRules"
    },
    "carrier": {
      "isCarrierTrackedByProvider": "api/ws_operationsexecution_carrierTrackingPreferences/tracking-profile/enabled",
      "getCarrierOverview": "api/match-masterdata/v1/carrier/LOOKUP_VALUE/LOOKUP_TYPE/overview",
      ....
      "getDefaultTenderMethodByCarrier": "api/enterprise-tender/tender/control/auto-tender/CARRIER_CODE",
      "getDefaultTenderMethodByCarrierAndUser": "api/enterprise-tender/tender/control/group-rules/CARRIER_CODE/ACTION_PARAMETER_CRITERIA_CODE/ACTION_PARAMETER_CRITERIA_VALUE"
    },

}
```

<!--
- URLs could exist in multiple 'modules'
-->

---

## Problems with this approach?

<v-clicks>

- Not type safe
- Not easily discoverable
- Hard to maintain
- Duplicate Strings
- Duplicate files
- No longer hosted on physical servers

</v-clicks>

<!--
- Not type safe - we can easily make a typo and not know until runtime
- Not easily discoverable - we have to know to look in the JSON file to find endpoints
- Hard to maintain - if we need to update an endpoint, we have to find it in the JSON file and update it there. If we need to add a new endpoint, we have to add it to the JSON file and then add a new method to the service that uses it.
- Duplicate Strings - we have to repeat the endpoint strings in the JSON file and in the service methods
- Duplicate files - we have to duplicate URLs across multiple deployable
- We don't have physical servers - the endpoints are just strings and don't correspond to actual servers
-->

---

## Current Strategy

---

## See something fix something

<div v-click>

```ts
import { HttpClient } from '@angular/common/http';
import { AppConfigEndpointsService } from '@match/shared/app-config';

@Injectable({
    providedIn: 'root'
})
export class AutoCompleteService{
    endpointCollection: any;
    constructor(
        private readonly http: HttpClient,
        private readonly appConfigEndpointService: AppConfigEndpointsService
    ) {
        endpointCollection = this.appConfigEndpointService.getApi('autoCompleteEndpoints');
    }

    $users = this.http.get(this.endpoint.getUserAutocomplete)
            .pipe(map((response) => response.users));
}
```

</div>

---

## See something fix something

<div v-click>

```ts
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class AutoCompleteService{
    GET_USER_AUTOCOMPLETE_ENDPOINT = 'api/autocomplete/users';

    http = inject(HttpClient);

    $users = this.http.get(this.GET_USER_AUTOCOMPLETE_ENDPOINT)
            .pipe(map((response) => response.users));
}
```

</div>

---

## New Strategy Based on App

### `api/match-masterdata/v1/users`

<v-clicks>

- 1 UI Library per WS App
- match-masterdata, match-load-search
- 1 Angular Service per app controller
- Users, Accounts, Carriers, etc

</v-clicks>

<!--
- https://match-api-dev.nonprod.jbhunt.com/match-masterdata/swagger-ui/index.html#/Users
-->

---

## Why are we doing this?

<v-clicks>

- Help UI Devs better understand where data is coming from
- Encourages developers to use Swagger to better understand API endpoints
- 1 to 1 relationship for all endpoints and fewer duplicate services

</v-clicks>

---
zoom: 0.92
---

## Example

<div v-click>

```ts
import { HttpClient } from '@angular/common/http';

/**
 * Swagger Required
 * https://match-api-dev.nonprod.jbhunt.com/match-masterdata/swagger-ui/index.html#/Users
 * libs/shared/data-access/match-masterdata/src/lib/users.service.ts
 */
@Injectable({
    providedIn: 'root'
})
export class AutoCompleteService{
    http = inject(HttpClient);

    GET_USERS = 'api/match-masterdata/v1/users';
    GET_USERS_DETAILS = 'api/match-masterdata/v1/users/details';
    GET_USER_DETAILS = 'api/match-masterdata/v1/user/{user-uid}/details';
    GET_USER_PROJECT_CODE_DETAILS = 'api/match-masterdata/v1/user/project-code/{user-board-code}/detail';

    getUsers(query: string, limit = 1000) {
      return this.http.get<UserSearchResult[]>(this.GET_USERS, {
        params: { query, limit }
      });
    }

    getUsersDetails(userIds: string[]) {
      return this.http.get<UserSearchResult[]>(this.GET_USERS_DETAILS, {
        params: { userIds }
      });
    }

}
```

</div>

---

## How do we use these?

<v-clicks>

- Single use? Feature Data Access
- libs/match/feature/data-access
- Used a lot use? App Data Access
- libs/match/shared/data-access

</v-clicks>

---

## Visual

```mermaid
sequenceDiagram
participant A as Match/Feature/Data-Access/Users
participant B as Match/Shared/Data-Access/Users
participant C as Root/Shared/Data-Access/Users
A->>+B: Base Request
B-->>-A: Cached Response(?)
B->>+C: Make Request
C->>B: Response
B->>A: Decorated Response
```

<!--
- `Match/Feature/Data-Access/Users` - Service that lives closet to end feature and handle feature specific functionality/transformations.
- `Match/Shared/Data-Access/Users` - Service at the root level of the Match application. This service is responsible for surfacing any errors with toast notifications and modifying response objects to be more usable See Figure a.
- `Root/Shared/Data-Access/Users` - Root repo level service. Should contain minimal level of code
-->

---

## Distributed visualiation

```mermaid {scale: 0.9}
flowchart BT
subgraph Match App
subgraph Feat Tender To Resource
direction BT
D[data-access-tender-to-resource]
end
subgraph Feat Operational Activities
direction BT
F[data-access-check-calls]
end
subgraph "Match Shared (Caching?, Error Handling?, etc)"
    direction BT
    A[location-autocomplete-service]
    A --> D
    A --> F
 end
end
subgraph Lane History App
    direction BT
    I[data-access-lane-history]
 end
subgraph Global Shared
direction BT
    C[match-masterdata / location-search]
    end
    C --> A
    C --> I
```

---

## Automation &amp; Documentation

---

## Unwritten Rule for All Root Data Access Services ReadMe Files

<v-click>

#### Include a Swagger URL!

</v-click>

<div v-click>

[Swagger UI](https://loadplanning.jbhunt.com/ws_loadplanning_match_planning_action_api/swagger-ui/index.html#/)

</div>

---

## Can we use AI to auto generate our web requests &amp; models?

<v-click>

### Just because you can, doesn't make it a good idea.

</v-click>

<!--
- AI is inconsistent and may not always produce accurate results.
- Lots of git changes that aren't actually changes
-->

---

## [https://openapi-generator.tech/](https://openapi-generator.tech/) to the rescue!

<v-click>

#### We can automate the generation of web requests and models with a simple console command!

</v-click>

<div v-click>

```ts
npx openapi-generator-cli generate -g typescript-angular
  -o {output path} -i {swagger url} --skip-validate-spec
```

</div>

---
class: wrap-code
zoom: 0.85
---

## What does the output look like?

<div v-click class="small-code">

```ts
/**
     * @param user
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getUserAutoSuggestDetails(user: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: '*/*', context?: HttpContext, transferCache?: boolean}): Observable<ResponseObject>;
    public getUserAutoSuggestDetails(user: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: '*/*', context?: HttpContext, transferCache?: boolean}): Observable<HttpResponse<ResponseObject>>;
    public getUserAutoSuggestDetails(user: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: '*/*', context?: HttpContext, transferCache?: boolean}): Observable<HttpEvent<ResponseObject>>;
    public getUserAutoSuggestDetails(user: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: '*/*', context?: HttpContext, transferCache?: boolean}): Observable<any> {
        if (user === null || user === undefined) {
            throw new Error('Required parameter user was null or undefined when calling getUserAutoSuggestDetails.');
        }

        let localVarHeaders = this.defaultHeaders;

        const localVarHttpHeaderAcceptSelected: string | undefined = options?.httpHeaderAccept ?? this.configuration.selectHeaderAccept([
            '*/*'
        ]);
        if (localVarHttpHeaderAcceptSelected !== undefined) {
            localVarHeaders = localVarHeaders.set('Accept', localVarHttpHeaderAcceptSelected);
        }

        const localVarHttpContext: HttpContext = options?.context ?? new HttpContext();

        const localVarTransferCache: boolean = options?.transferCache ?? true;


        let responseType_: 'text' | 'json' | 'blob' = 'json';
        if (localVarHttpHeaderAcceptSelected) {
            if (localVarHttpHeaderAcceptSelected.startsWith('text')) {
                responseType_ = 'text';
            } else if (this.configuration.isJsonMime(localVarHttpHeaderAcceptSelected)) {
                responseType_ = 'json';
            } else {
                responseType_ = 'blob';
            }
        }

        let localVarPath = '/autosuggest/user/{this.configuration.encodeParam({name: "user", value: user, in: "path", style: "simple", explode: false, dataType: "string", dataFormat: undefined})}';
        const { basePath, withCredentials } = this.configuration;
        return this.httpClient.request<ResponseObject>('get', '{basePath}{localVarPath}',
            {
                context: localVarHttpContext,
                responseType: <any>responseType_,
                ...(withCredentials ? { withCredentials } : {}),
                headers: localVarHeaders,
                observe: observe,
                transferCache: localVarTransferCache,
                reportProgress: reportProgress
            }
        );
    }
```

</div>

---

## That is trash! We want this!

```ts
@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly USERS_ENDPOINT = 'api/match-masterdata/v1/users';

  getUsers(query: string, limit = 1000) {
    return this.http.get<UserSearchResult[]>(this.USERS_ENDPOINT, {
      params: { query, limit }
    });
  }
}
```

---

## What about model only generation?

#### TS Models are hard to break!

<div v-click>

```ts
npx openapi-generator-cli generate -g typescript-angular
  -o {output path} -i {swagger url} --skip-validate-spec --global-property models
```

</div>

---

## That's a lot of commands to remember!

<v-click>

#### Fear not! In my undiagnosed ADHD, I made an NX generator!

</v-click>

<div v-click>

```ts
npx nx g match-ws-model-generator --runLib=all
// or
npx nx g match-ws-model-generator --runLib=match-masterdata-models
// or to be prompted
npx nx g match-ws-model-generator
```

</div>

---

## We got models, now what?

<v-clicks>

- Treat them as the root source of truth for objects
- Extend off of them for forms/grids/etc
- They are going to be more accurate to what the BE is expecting/providing
- TECH DEBT -&gt; `x as unknown as UserObject`

</v-clicks>

---

## Call to Action for BE devs

#### Keep Swagger up to date and accurate please!

---

## Model Flow

```mermaid {scale: 0.7}
flowchart BT
subgraph Tender To Resource
direction BT
D[models-tender-to-resource]
D --> E[data-access-tender-to-resource]
E ---> F[feature-tender-to-resource]
E ---> G[feature-multi-tender-to-resource]
D --> I[ui-tender-to-resource]
D --> F
D --> G
I --> F
I --> G
end
subgraph Match Shared
direction BT
A[models-planning-action-api]
B[match-global-models]
 end
subgraph Global Shared
direction BT

    C[shared-global-models]
    end
    A --> D
    B --> D
    C --> D
```

---

## Review

<v-clicks>

- Do web request things

</v-clicks>

---

## Questions?

---

## Book Recommendation

### Mindset: The New Psychology of Success

<img src="/mindset.jpg">

<!--
- 122 pages / 3 hour audio book
- Refactor has evolved
- Tidying is small
- Immediate vs. Delayed Benefit
-->

---

Go Away.
