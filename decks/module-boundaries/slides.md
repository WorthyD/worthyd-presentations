---
theme: ../../theme
title: Module Boundaries
info: Rules for structuring your code.
themeConfig:
  variant: skillup
---

<SkillUpLogo :width="300" />

## Module Boundaries

<p class="small-text">Rules for structuring your code</p>

<img src="/qr-modules.png" width="150">

---

<AboutMe />

---

## What we are going to cover

<v-clicks>

- Define Module Boundaries
- High Level Benefits
- Boundary Types
- Tooling

</v-clicks>

---

## Have you ever wondered where a new piece of functionality should live or where functionality currently resides?

<!--
- We're going to talk about some patterns and practices that can potentially help alleviate that.
- Understanding module boundaries can help answer these questions.
- It can also aid in the organization and maintainability of your codebase.
-->

---

## What are Module Boundaries?

<v-clicks>

- Rules for structuring your code
- Define how different parts of your application interact
- Enforced by ESLint or by npm script

</v-clicks>

<!--
- Module boundaries help define the structure of your application.
- Add guard rails on what can be imported where
- Native to NX, discuss vanilla angular
- Can be enforced without tools, but only with a lot of discipline
-->

---

## Why are Module Boundaries Important?

<v-clicks>

- Enhance code readability and maintainability
- Facilitate easier testing and debugging
- Promote reusability of code components

</v-clicks>

<!--
- Clear module boundaries can make your codebase easier to navigate.
- They can also help in isolating issues during testing and debugging.
-->

---

## Applying Module Boundaries

```json
// project.json for a library in NX
{
  "name": "my-app-admin",
  "$schema": "../../../../node_modules/nx/schemas/project-schema.json",
  "projectType": "library",
  "sourceRoot": "libs/my-app/feature-admin/src",
  "prefix": "my-app",
  "tags": ["type:feature", "scope:my-app", "platform:web"], // <-- Tags for boundaries
  "targets": {
    "test": {
      "executor": "@nx/jest:jest",
      "outputs": ["{workspaceRoot}/coverage/libs/my-app/feature-admin"],
      "options": {
        "jestConfig": "libs/my-app/feature-admin/jest.config.ts"
      }
    },
    "lint": {
      "executor": "@nx/eslint:lint"
    }
  }
}
```

<!--
This is an NX project.json for a library.

We use the 'tags' property and the sytax is 'key:value'
-->

---

## Boundary Types <small>as defined by NX</small>

<div class="two-col col-top">

<div>

<dl>
  <dt v-click>app</dt>
  <dd v-click class="small-text">Servable application, e.g. a web app, mobile app, etc.</dd>
  <dt v-click>feature</dt>
  <dd v-click class="small-text">Business logic, container/smart components</dd>
  <dt v-click>data-access</dt>
  <dd v-click class="small-text">API access &amp; state management</dd>
</dl>

</div>

<div class="col-top">

<dl>
  <dt v-click>ui</dt>
  <dd v-click class="small-text">Presentation components</dd>
  <dt v-click>utils</dt>
  <dd v-click class="small-text">Pure code functions, formatters, DTO converters</dd>
</dl>

</div>

</div>

<!--
- App - main thing you compile and run
- Feature - Usually something you can navigate to or complex component
- DA - Web requests
- UI - Presentational components. Storybook and Component testing
- Utils - Pure functions, e.g. formatters, DTO converters, etc.
-->

---

## What can use what?

<div class="two-col col-top">

<div>

<dl>
  <dt v-click>app</dt>
  <dd v-click class="small-text">can import all the things</dd>
  <dt v-click>feature</dt>
  <dd v-click class="small-text">feature, data-access, ui, utils</dd>
  <dt v-click>data-access</dt>
  <dd v-click class="small-text">data-access, utils</dd>
</dl>

</div>

<div class="col-top">

<dl>
  <dt v-click>ui</dt>
  <dd v-click class="small-text">ui, utils</dd>
  <dt v-click>utils</dt>
  <dd v-click class="small-text">utils</dd>
</dl>

</div>

</div>

---

## What can use what?

```mermaid
stateDiagram-v2
    utils_admin --> ui_admin
    utils_admin --> feature_admin
    utils_admin --> data_access_admin
    data_access_admin --> feature_admin
    ui_admin --> feature_admin
    feature_admin --> Application
```

<div class="small-text">

Replace \_ with -. Hyphens don't work well in Mermaid Charts

</div>

---

## Basic Structure

```mermaid
stateDiagram-v2
    utils_admin --> ui_admin
    utils_admin --> feature_admin
    utils_admin --> data_access_admin
    data_access_admin --> feature_admin
    ui_admin --> feature_admin
    utils_roster --> ui_roster
    utils_roster --> feature_roster
    utils_roster --> data_access_roster
    data_access_roster --> feature_roster
    ui_roster --> feature_roster
    feature_admin --> Application
    feature_roster --> Application
```

---

## Custom Types <small>as defined by you</small>

<div class="two-col col-top">

<div>

<dl>
  <dt v-click>models</dt>
  <dd v-click class="small-text">interfaces, types and enums</dd>
  <dt v-click>e2e-utils</dt>
  <dd v-click class="small-text">reusable cypress commands for end-to-end and component testing</dd>
</dl>

</div>

<div class="col-top">

<dl>
  <dt v-click>assets</dt>
  <dd v-click class="small-text">Static assets, e.g. images, fonts, etc.</dd>
  <dt v-click>store</dt>
  <dd v-click class="small-text">NGRX state management</dd>
</dl>

</div>

</div>

<!--
- Models - Instance where we wanted models to be available everywhere.
- e2e-utils - old login method, select by data-cy attr, .
- assets - shared scss files, images
- store
-->

---

## How do we organize this mess?

<div class="two-col col-top">

<div v-click>

### Grouping Folders

```md
app/
  application
libs/
  admin/ <-- Grouping Folder
    data-access-admin
    feature-admin
    ui-admin
    utils-admin
  roster/ <-- Grouping Folder
    data-access-admin
    feature-roster
    ui-roster
    utils-roster
```

</div>

<div v-click>

### Nesting Folders

```md
app/
  application
libs/
  admin/
    data-access/ <-- Heavy Nesting
      admin
    feature/
      details
      profile
      shell
    ui/
      admin
    utils/
      admin
```

</div>

</div>

<!--
Method 1. Attach type to folder name.

Method 2. Next libs in folder with name of type

Grouping folder are the preferred way to organize the code by nx

decide as a team
-->

---

## Finding Balance

<div class="two-col col-top">

<div v-click>

### Heavy Libraries

```md
libs/
  admin/
    data-access-admin  <--Library
    feature-admin  <--Library
      profile
      user-import
      user-list
    ui-admin   <--Library
      avatar
      list-item
    utils-admin  <--Library
      helpers
```

</div>

<div v-click>

### Library Heavy

```md
libs/
  admin/
    data-access <-- Everything is a library
    feature-profile
    feature-shell
    feature-user-import
    feature-user-list
    ui-avatar
    ui-list-item
    utils-helpers
```

</div>

</div>

<!--
- This both impacts folder structure and potentially length of time the pipeline runs
- Libararies have spin up time. Load jest config, find test files, etc
- what is better 10 libraries with 100 tests each or 100 libraries with 10 tests each?
-->

---

## Quick Benefit

### How types help build pipeline

```mermaid
stateDiagram-v2
    utils_helpers --> ui_avatar
    utils_helpers --> ui_list_item
    ui_avatar --> feature_profile
    ui_avatar --> feature_user_list
    ui_list_item --> feature_user_list
    data_access_admin --> feature_profile
    data_access_admin --> feature_user_list
    data_access_admin --> feature_user_import
    feature_user_import --> feature_admin_shell
    feature_user_list --> feature_admin_shell
    feature_profile --> feature_admin_shell
    feature_admin_shell --> Application
```

<!--
- Types establish a hierarchical structure to code
- Affected graph
- Show effected and how it speeds up/slows down pipelines
-->

---

## Going deeper with Scopes

---

### Everyone Stays In Their Lane With Scopes

```mermaid
stateDiagram-v2
    classDef admin fill:white
    classDef app fill:#4bfa66

    SCOPE_admin --> utils_admin
    utils_admin --> ui_admin
    utils_admin --> feature_admin
    utils_admin --> data_access_admin
    data_access_admin --> feature_admin
    ui_admin --> feature_admin
    SCOPE_roster --> utils_roster
    utils_roster --> ui_roster
    utils_roster --> feature_roster
    utils_roster --> data_access_roster
    data_access_roster --> feature_roster
    ui_roster --> feature_roster
    feature_admin --> Application
    feature_roster --> Application

    class SCOPE_admin admin
    class utils_admin admin
    class feature_admin admin
    class ui_admin admin
    class data_access_admin admin
    class Application app
```

---

## Let's Add Some Shared Stuff

```mermaid
stateDiagram-v2
   classDef admin fill:white
    classDef app fill:#4bfa66
    classDef shared fill:#f56969

    SCOPE_admin --> utils_admin
    utils_admin --> ui_admin
    utils_admin --> feature_admin
    utils_admin --> data_access_admin
    data_access_admin --> feature_admin
    ui_admin --> feature_admin

    SCOPE_shared --> shared_ui_avatar
    SCOPE_shared --> shared_ui_list_item
    shared_ui_avatar --> feature_admin
    shared_ui_list_item --> feature_admin
    shared_ui_avatar --> feature_roster
    shared_ui_list_item --> feature_roster


    SCOPE_roster --> utils_roster
    utils_roster --> ui_roster
    utils_roster --> feature_roster
    utils_roster --> data_access_roster
    data_access_roster --> feature_roster
    ui_roster --> feature_roster
    feature_admin --> Application
    feature_roster --> Application
      class SCOPE_admin admin
    class utils_admin admin
    class feature_admin admin
    class ui_admin admin
    class data_access_admin admin
    class Application app

    class SCOPE_shared shared
    class shared_ui_avatar shared
    class shared_ui_list_item shared
```

---

## Scopes Specificity

<div class="three-col col-top">

<div v-click>

### Small Apps

- scope:admin
- scope:roster
- scope:shared

</div>

<div v-click>

### Monorepo

- scope:application1
- scope:application2

</div>

<div v-click>

### Specific

- scope:application1:feature1
- scope:application2:feature2

</div>

</div>

<div v-click>

#### You can write code to automatically manage this.

</div>

---

## Other Types of Boundaries

<v-clicks>

- platform:mobile|web|desktop
- framework:angular|react|typescript
- component:core|bespoke
- version:modern|legacy
- developer:daniel|jacob

</v-clicks>

---

## Quick Tip

Use NX Generators to automatically add module boundaries to new libraries.

---

## Example

```ts
// npx nx g app-lib-generator admin/ui-user-details
// npx nx g app-lib-generator admin/ui-user-details --libType=ui --scopeTarget=app1

const projectName = options.name.replace(///g, '-');
const rootComponentName = options.name.slice(options.name.lastIndexOf('/') + 1);
const componentName = names(rootComponentName);

const removeUnitTests = options.libType === 'model';

const projectRoot = `libs/${options.scopeTarget}/${options.name}`;
const importPath = `@app/${options.scopeTarget}/${options.name}`;

const ngOptions = {
  prefix: 'app',
  name: `${options.scopeTarget}-${projectName}`,
  directory: projectRoot,
  importPath,
  tags: `type:${options.libType}, scope:${options.scopeTarget}`,
  skipModule: true,
  unitTestRunner: removeUnitTests ? UnitTestRunner.None : UnitTestRunner.Jest,
  standalone: true,
  strict: true,
  flat: true
};

await angularLibraryGenerator(tree, ngOptions);

// Remove unnecessary files
```

<!--
Going in and remembering to add MB can be challening.

You can also write an executor to find all your libs without MBs
-->

---

## Enforce Module Boundaries

```ts
"rules": {
    "@nrwl/nx/enforce-module-boundaries": [
    "error",
        {
            enforceBuildableLibs: true,
            depConstraints: [
                {
                    sourceTag: "type:ui",
                    onlyDependOnLibsWithTags: ["type:ui", "type:utils"]
                },
                {
                    sourceTag: "type:feature",
                    onlyDependOnLibsWithTags: ["type:feature", "type:ui", "type:data-access", "type:utils"]
                },
                {
                    sourceTag: "type:data-access",
                    onlyDependOnLibsWithTags: ["type:data-access",  "type:utils"]
                }
            ]
        }
    ]
}
```

---

## Enforce Module Boundaries

```ts
{
  "rules": {
    "@nrwl/nx/enforce-module-boundaries": [
      "error",
      {
        enforceBuildableLibs: true,
        depConstraints: [
          {
            sourceTag: "scope:application1",
            onlyDependOnLibsWithTags: ["scope:application1", "scope:shared"]
          },
          {
            sourceTag: "scope:application2",
            onlyDependOnLibsWithTags: ["scope:application2", "scope:shared"]
          },
           {
            sourceTag: "scope:shared",
            onlyDependOnLibsWithTags: ["scope:shared"]
          },

       ]
      }
    ]
  }
}
```

<!--
ESLint config is just javascript. You can write functionality to dynamically generate the rules.

You can also use a Node or Nuscript script to generate the rules based on your project structure.
-->

---

## Additional Settings

```ts
{
  "rules": {
    "@nrwl/nx/enforce-module-boundaries": [
      "error",
      {
        enforceBuildableLibs: true,
        allow: ['@shared/**', '@features/**', '@store/**', '@services/**'], // Migration strategy
        depConstraints: [
          {
            sourceTag: "scope:shared",
            notDependOnLibsWithTags: ["scope:application1", "scope:application2"]
          },
          {
            allSourceTags: ["scope:admin", "type:ui"],
            onlyDependOnLibsWithTags: ["type:util"],
            allowedExternalImports: ["@angular/core", "@angular/common"] // Allow Angular imports
            bannedExternalImports: ["*router*", "@angular/common/http"] // Rejects Angular Router & http imports
          }
       ]
      }
    ]
  }
}
```

<!--
- sourceTag or allSourceTags - must have one
- enforceBuildableLibs- Enforces that libraries are buildable
- imports- Exclusive list of external (npm) packages
-->

---

## Migrating to Module Boundaries

<v-clicks>

- Identify a pattern you want to follow with your team
- Setup ignore for old folders/paths as you migrate
- Write a generator/executor to find libs without tags
- Leave code better than you found it

</v-clicks>

<!--
- Setup a pattern you want to initially follow, write an ADR on it
- Leverage the "allow" setting, tag items as feature until you can refactor to smaller bits
- If you already have libs, you can write a generator to find the libs without tags
- Find UI libs without storybook or component testing, build out the command to generate them
-->

---

## Migration Step 1

<div class="two-col col-top">

<div v-click>

```md
apps/
  admin/
    components/
    services/
    store/
    admin.component
  roster/
```

</div>

<div v-click>

```md
apps/
  roster/
libs/
  admin/
    feature-admin/ <-- Feature Lib
      components/
      services/
      store/
      admin.component
```

</div>

</div>

---
zoom: 0.9
---

## Migration Step 2

<div class="two-col col-top">

<div v-click>

```md
apps/
  roster/
libs/
  admin/
    feature-admin/
      components
      services
      store
      admin.component
```

</div>

<div v-click>

```md
apps/
  roster/
libs/
  admin/
    data-access-admin/ <-- previously services and store
    feature-admin/
      admin.component
    ui-admin/ <-- Previously components
```

</div>

</div>

---

## Vanilla Angular Module Boundaries

### They don't exist, but we can use a tool to enforce them

<v-click>

#### [Sheriff](https://sheriff.softarc.io/)

</v-click>

---

## Example Sheriff Config

```ts
import {noDependencies, sameTag, SheriffConfig } from '@softarc/sheriff-core';

export const sheriffConfig: SheriffConfig = {
    modules: {
        // Manual configuration of modules
        'src/app/admin/feature': ['scope:admin', 'type:feature'],
        'src/app/admin/data': ['scope:admin', 'type:data'],
        'src/app/roster/feature': ['scope:roster', 'type:feature'],
        'src/app/roster/data': ['scope:roster', 'type:data'],

        'src/app/<scope>/<type>': ['scope:<scope>', 'type:<type>']
    },
    depRules: {
        root: ['*'],

        'scope:*': [sameTag, 'scope:shared'],

        'type:feature': ['type:ui', 'type:data', 'type:util'],
        'type:ui': ['type:data', 'type:util'],
        'type:data': ['type:util'],
        'type:util': noDependencies,
    },
};
```

---

## Sheriff ESLint Config

```ts
 const sheriff = require('@softarc/eslint-plugin-sheriff');
 module.exports = tseslint.config(
  // ... previous rules
  {
    files: ['**/*.ts'],
    extends: [sheriff.configs.all],
  },
);
```

---

## Sheriff CLI

```md
npx sheriff init  // Creates your sheriff.config.ts

npx sheriff verify main.ts // Verifies your module boundaries
```

---

## Review

<v-clicks>

- Module boundaries help us get and stay organized
- Help developers find what they are looking for
- Should be defined and modified by the team

</v-clicks>

<!--
- help us stay organized by tagging code with a specific purpose
- By tagging, it should provide an easy way to navigate code
-->

---

<img src="/guidelines.gif">

<!--
- Try to be flexible while integrating. It's not a turn key solution.
-->

---

## Questions?

---

## Further Reading

### Enterprise Monorepo Angular Patterns

#### by the Nx Core Team

[https://go.nx.dev/angular-patterns-ebook](https://go.nx.dev/angular-patterns-ebook)

---

## Book Recommendation

### Tidy First

<img src="/tidy2.jpg">

<!--
- 122 pages / 3 hour audio book
- Refactor has evolved
- Tidying is small
- Immediate vs. Delayed Benefit
-->

---

### Contact

<img src="https://gravatar.com/avatar/0a4529b934a763d95f57b3c56284d6ef?size=125" class="rounded-full" alt="Daniel Worthy">

#### [Find me on Teams](https://teams.microsoft.com/l/chat/0/0?users=daniel.j.worthy@jbhunt.com)

### Links

#### Presentation Framework - [Slidev](https://sli.dev/)

#### [Presentation Source](https://github.com/WorthyD/worthyd-presentations/)

#### [Mastering Project Boundaries in Nx](https://nx.dev/blog/mastering-the-project-boundaries-in-nx)

#### [Enforce module boundaries rule](https://nx.dev/technologies/eslint/eslint-plugin/recipes/enforce-module-boundaries)

#### [Enterprise Monorepo Angular Patterns](https://go.nx.dev/angular-patterns-ebook)

---

Thank you.
