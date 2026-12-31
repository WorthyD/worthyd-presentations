---
theme: ../../theme
title: Custom UI Libraries
info: When to avoid, when to build and when to extend.
themeConfig:
  variant: revunit
---

## Custom UI Libraries

When to avoid, when to build and when to extend.

---

## Why

<v-clicks>

- Want their brand feel
- Believe it's simple
- Pet project

</v-clicks>

---
transition: slide-up
---

## Existing Libraries

Established open sourced libraries

---
transition: slide-up
---

## MUI - Material UI

[https://mui.com/](https://mui.com/)

- 85.4K Stars
- 2723 contributors
- 2.5 million weekly downloads
- 400 Releases
- 40+ components

---
transition: slide-up
---

## Angular Material

[https://material.angular.io/](https://material.angular.io/)

- 23.4K stars
- 666 contributors
- 1.3 million weekly downloads
- 360 releases
- 36 components
- Includes CDK Framework

---

## Veutify

[https://vuetifyjs.com/en/](https://vuetifyjs.com/en/)

- 36.8K Stars
- 795 contributors
- 500K weekly downloads
- 465 Releases
- 40+ components

---
transition: slide-up
---

## Perks

Why chose an existing library over another?

---
transition: slide-up
---

## They are free

Except KendoUI

---
transition: slide-up
---

## Built to be Extended

- [MUI](https://mui.com/material-ui/customization/theming/)
- [Angular Material](https://material.angular.io/cdk/categories)
- Veutify - About the same

---
transition: slide-up
---

## Aria / A11y

Most libraries are already built with usability in mind.

```jsx
//Input
<TextField id="outlined-basic" label="Outlined"
    variant="outlined" />

// Output
<div class="">
    <label class="" data-shrink="false"
        for="outlined-basic" id="outlined-basic-label">
        Outlined
    </label>
    <div class="">
        <input type="text" aria-invalid="false"
            id="outlined-basic" class="" value="">

        <fieldset aria-hidden="true" class="">
            <legend class=""><span>Outlined</span></legend>
        </fieldset>
    </div>
</div>
```

---
transition: slide-up
---

## Bug Fixes

MUI's bug fixes don't live for very long (4 to 5 days)

---
transition: slide-up
---

## Rich Interactions

<iframe
  src="https://codesandbox.io/embed/sleepy-worker-mznpg7?autoresize=1&amp;fontsize=14&amp;hidenavigation=1&amp;theme=dark&amp;view=preview"
  style="width:500px;height:200px;border:0;border-radius:4px;overflow:hidden"
  title="sleepy-worker-mznpg7"
  allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
  sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
></iframe>

---

## Fully Documented

Don't really need a demo of it, just look

---
transition: slide-up
---

## Downsides

What sucks when you integrate

---
transition: slide-up
---

## Shoehorn functionally

<v-clicks>

- Muti-Select chip Auto Completions
- Toast Notifications
- DataTables/Grids
- Etc.

</v-clicks>

---
transition: slide-up
---

## No 1 to 1 feature parity

<v-clicks>

- Date Picker
- Time Picker
- Expansion Panels

</v-clicks>

---
transition: slide-up
---

## Data Tables

---

## Communication and Compromise

Requires a lot of communication with UI and customer for any changes in behavior and functionality.

---
transition: slide-up
---

## Planning

You've lost the battle. What questions need to be answered before moving forward.

---
transition: slide-up
---

## Distribution

How will it be distributed?

<v-clicks>

- in project
- public npm registry
- private npm registry?

</v-clicks>

<!--
- Keeping in project will discourage reusability
- Do they actually want it public?
- Do they know how much it costs to setup a private registry?
-->

---
transition: slide-up
---

## Versioning &amp; Releases

How are you going to handle versioning and releases?

<!--
Maintaining the project while working on production can be challenging. Kikko wanted to trash and alert box, but had no idea where it was being used. Fix, PR, Merge, Deploy, Update npm , install
-->

---
transition: slide-up
---

## Maintenance

Who own's the long term maintenance after initial release.

---
transition: slide-up
---

## Documentation

<v-clicks>

- Storybook
- JSDoc/Gen
- Custom

</v-clicks>

---

## Implementation Strategy

Abstract as an escape strategy

```jsx
import Button, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
export interface ButtonProps extends MuiButtonProps {
    // Custom Props
}

export function ProjectButton(props: ButtonProps) {
    return (
        <Button
            variant="contained"
            color='primary'
            {...props}
        >
            {props.children}
        </Button>
    );
}
```

<!--
Abstract away so that you do not have to make changes to 400 files, but only 1 root file
-->

---

## Wrap up

<v-clicks>

- Try to avoid 100% custom libs
- Extend over create
- Plan like crazy

</v-clicks>

---

## Questions?
