# @rosen-bridge/watcher-app

## 4.5.7

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@6.3.3

## 4.5.6

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@6.3.2

## 4.5.5

### Patch Changes

- Upgrade Next.js to 16.4.6 to address security vulnerabilities
- Update dependencies
  - @rosen-bridge/ui-kit@6.3.1
  - @rosen-ui/utils@1.3.0

## 4.5.4

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@4.2.0
  - @rosen-bridge/ui-kit@6.3.0
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/utils@1.2.0

## 4.5.3

### Patch Changes

- Update Next.js to 16.4.4 and patch vulnerable dependencies to address the security vulnerabilities
- Add strongly-typed, validated environment variables using `zod/v4-mini` and `@t3-oss/env-nextjs`
- Update the usage of the `Amount` component to pass raw amounts along with their decimals as a single `{ amount, decimals }` value
- Fix start script for static export builds
- Make `API_BASE_URL` env variable optional
- Remove Tauri desktop app support and its dependencies
- Fix Nginx configuration to support the new Nextjs build structure
- Update dependencies
  - @rosen-bridge/ui-kit@6.2.0
  - @rosen-bridge/icons@4.1.0

## 4.5.2

### Patch Changes

- Update Next.js to 16.3.6 to address the vulnerability

## 4.5.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@6.1.0
  - @rosen-ui/utils@1.1.0

## 4.5.0

### Minor Changes

- Upgrade `Next.js` from `15` to `16` to improve build performance and development scripts

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@6.0.0
  - @rosen-bridge/icons@4.0.0

## 4.4.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.9.0

## 4.4.1

### Patch Changes

- Replace `ConfirmationModal` with `useConfirm` hook and `ApiKeyDialogProtectedAction` wrapper in lock/unlock/withdraw forms

## 4.4.0

### Minor Changes

- Fix NoSsr import issue during pre-rendering from `ui-kit`

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.7.0

## 4.3.0

### Minor Changes

- Move App-related provider configuration to the application layer to enable more flexible setup and composition
- Update application layouts across the app based on the new UI Kit layout structure
- Align applications with updated UI Kit components and related fixes
- Add new UI kit foundation layer

### Patch Changes

- Update the Revenue, Lock, Unlock, and Withdraw pages to align with the latest design, improving visual consistency and user experience
- Update dependencies
  - @rosen-bridge/ui-kit@5.6.0

## 4.2.1

### Patch Changes

- Update nginx base image in Docker files to fix CVE-2026-42945

## 4.2.0

### Minor Changes

- Refactor `AppInfo` to control data fetching based on user interaction, prevent unnecessary requests, and improve loading and error state handling

### Patch Changes

- Upgrade Next.js to 15.5.18 and fix security vulnerabilities
- Update dependencies
  - @rosen-bridge/ui-kit@5.5.0

## 4.1.0

### Minor Changes

- Upgrade React to v19

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.4.0
  - @rosen-bridge/icons@3.6.0
  - @rosen-ui/utils@1.0.3

## 4.0.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.5.0
  - @rosen-bridge/ui-kit@5.3.0

## 4.0.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.2.1

## 4.0.0

### Major Changes

- Upgrade Next.js to v15.5.12

### Minor Changes

- Fix hydration warnings

### Patch Changes

- Refactor folder structure for better maintainability
- Update sidebar to be compatible with the new `NavigationBar` implementation
- Improve form code maintainability, remove unnecessary React imports, update the chart skeleton, and refactor form layouts to align with the latest UI Kit changes for `AlertCard`, `ApiKeyModalWarning`, and `SubmitButton` components.
- Update dependencies
  - @rosen-bridge/ui-kit@5.2.0
  - @rosen-ui/utils@1.0.2
  - @rosen-bridge/icons@3.4.0

## 3.9.0

### Minor Changes

- Fix decimal wording in amount input error message on `Withdraw` page
- Replace `FullCard` component with `Card` component

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.1.0
  - @rosen-bridge/icons@3.3.0

## 3.8.1

### Patch Changes

- Update dependency @rosen-bridge/ui-kit@5.0.1

## 3.8.0

### Minor Changes

- Apply latest design updates and bug fixes to `home` page layout and components

### Patch Changes

- Enhance the Lock, Unlock and Withdraw forms in the app with real time duration validation, error copy functionality, and submit button disable behavior
- Update dependencies
  - @rosen-bridge/ui-kit@5.0.0
  - @rosen-bridge/icons@3.2.0

## 3.7.0

### Minor Changes

- Fix showing the correct UI version

### Patch Changes

- Update dependency @rosen-bridge/ui-kit@4.1.0

## 3.6.0

### Minor Changes

- Redesigns Information app section with new updates and improvements
- Upgrade React and React DOM to 18.3.1

### Patch Changes

- Remove unnecessary `@rosen-ui/swr-mock` package from the app
- Update dependencies
  - @rosen-bridge/ui-kit@4.0.0
  - @rosen-bridge/icons@3.1.0
  - @rosen-ui/utils@1.0.1

## 3.5.0

### Minor Changes

- Fix build break caused by server-side address validation
- Show linkable transaction after successful unlock
- Add address validation and minimum amount check to ensure valid transactions in the `withdraw` page
- Fix dark theme
- Update Supported NodeJS version to 22.18.0
- Improve and unify style implementation
- Show linkable transaction after successful withdraw
- Display backend error messages instead of generic 400 errors when attempting to lock RSN before the previous transaction is confirmed

### Patch Changes

- Redesigned the Address section using the new Identifier component from the UI kit, replacing the old buttons and card for a cleaner, more consistent, and responsive experience across all devices
- Update helper usage to handle null values and leverage the improved compatibility of `utils` functions
- Fix amount field validation so erg-specific rules apply only when erg is selected
- Add root-level ESLint configuration and resolved existing linting issues
- Update dependencies
  - @rosen-bridge/ui-kit@3.0.0
  - @rosen-bridge/icons@3.0.0
  - @rosen-ui/utils@1.0.0
  - @rosen-ui/constants@1.0.0

## 3.4.2

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-bridge/ui-kit@2.4.0
  - @rosen-bridge/icons@2.3.1
  - @rosen-ui/swr-helpers@0.2.2
  - @rosen-ui/constants@0.4.1
  - @rosen-ui/swr-mock@0.1.1
  - @rosen-ui/utils@0.6.1

## 3.4.1

### Patch Changes

- Update the usage of the `NavigationBar` component to align with the latest changes in the `ui-kit` package
- Update dependencies
  - @rosen-bridge/icons@2.1.0
  - @rosen-bridge/ui-kit@2.0.0
  - @rosen-ui/swr-mock@0.1.0

## 3.4.0

### Minor Changes

- Fix some colors in ui-kit and apply it to watcher

### Patch Changes

- Fix the heading of pages
- Utilize the Amount component to improve readability and consistency for financial data
- Used `InfoWidgetCardBase` from `@rosen-bridge/ui-kit` as a shared styled component to reusability across the app
- Removed the tokensMap version from VersionConfig
- Update dependencies
  - @rosen-bridge/ui-kit@1.12.0
  - @rosen-bridge/icons@2.0.0
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/utils@0.6.0

## 3.3.1

### Patch Changes

- Updated dependencies
  - @rosen-ui/constants@0.3.0
  - @rosen-ui/utils@0.5.0
  - @rosen-bridge/ui-kit@1.10.1

## 3.3.0

### Minor Changes

- Implement a themeable favicon, and automatically load the chain icon from the dedicated icon package

### Patch Changes

- Update the content of the Caution section on the Withdraw page
- Ensure that icons are consistent in terms of name, color, size, and other attributes
- Implement a Version component to display detailed version information for the application.
- Updated dependencies
  - @rosen-bridge/ui-kit@1.9.2
  - @rosen-bridge/icons@1.2.0

## 3.2.1

### Patch Changes

- Update the usage of network constants to enhance maintainability
- Updated dependencies
  - @rosen-bridge/icons@1.1.0
  - @rosen-ui/swr-helpers@0.2.1
  - @rosen-ui/constants@0.2.0
  - @rosen-ui/swr-mock@0.0.4
  - @rosen-ui/utils@0.4.5
  - @rosen-bridge/ui-kit@1.9.0

## 3.2.0

### Minor Changes

- Add the Binance icon

### Patch Changes

- Correct the display of zero RSN tokens in the dashboard

## 3.1.4

### Patch Changes

- Update the RSN box in main page to fix how RSN and eRSN are displayed
- Uninstall `@rosen-ui/common-hooks` to reduce dependencies
- Updated dependencies
  - @rosen-bridge/ui-kit@1.8.0
  - @rosen-ui/constants@0.1.0
  - @rosen-ui/utils@0.4.4

## 3.1.3

### Patch Changes

- Enhance the React components by using the `PropsWithChildren` type instead of creating a custom type definition for scenarios that only require children props
- Update the Lodash version to the latest release to enhance consistency
- Updated dependencies
  - @rosen-bridge/ui-kit@1.7.2
  - @rosen-ui/utils@0.4.3

## 3.1.2

### Patch Changes

- Install a reliable and consistent version of the @types/node npm package
- Update the usage of the ID component
- Updated dependency @rosen-bridge/ui-kit@1.7.1

## 3.1.1

### Patch Changes

- Resolve the dynamic title glitch that occurs when navigating between pages
- Integrated the Version component in the SideBar to display version information optimized for both desktop and mobile views.
- Updated dependencies
  - @rosen-bridge/icons@1.0.0
  - @rosen-bridge/ui-kit@1.7.0

## 3.1.0

### Minor Changes

- Update the root layout to incorporate the latest changes from the UI kit, enhancing its responsiveness

### Patch Changes

- Fix missing dependencies and remove unused packages
- Updated dependencies
  - @rosen-ui/common-hooks@0.1.1
  - @rosen-bridge/ui-kit@1.6.0
  - @rosen-ui/utils@0.4.2

## 3.0.0

### Major Changes

- Split layout.tsx into layout.tsx and App.tsx files, Implemented a dynamic title feature to display the network

### Minor Changes

- Implemented a dynamic title system that automatically displays the network's name
- Add a meta tag title to ensure an appropriate title is displayed in browsers
- Add a favicon to enhance browser visibility

### Patch Changes

- Update the modules to utilize named exports, enhancing maintainability and aligning with our policy to ensure greater consistency
- Cleaned up duplicate ApiKeyModal files, moved to the design system, and updated the related imports
- Updated dependencies
  - @rosen-ui/swr-mock@0.0.2
  - @rosen-bridge/ui-kit@1.5.3

## 2.6.0

### Minor Changes

- Improve the sidebar component with less and cleaner code, receive version data from API

## 2.5.0

### Minor Changes

- Connect the transaction Id to the explorer following the permit in the lock action

## 2.4.1

### Patch Changes

- Add Ethereum icon svg file

## 2.4.0

### Minor Changes

- Revise the theme provider code to incorporate the latest updates from the design system
- Enhance the app to incorporate the latest updates in API functionality and design

### Patch Changes

- Strengthen type safety and enforce robust typing for Chain and Network types
- Address the issue related to retrieving the app version property from the API
- The .env files are included in the .gitignore file for all UI applications to ensure sensitive information remains secure

## 2.3.0

### Minor Changes

- Update the HealthParam context to incorporate the latest API enhancements.
- Implement ERSN token integration for dashboard and revenue pages

### Patch Changes

- Update README
- Fix the bug that prevents the Clear button from working correctly in the text field of the API key modal. Ensure that submitting the form does not trigger the parent forms, which would subsequently open a dialog that relies on them.
- Updated dependencies
  - @rosen-bridge/ui-kit@1.2.0
  - @rosen-ui/utils@0.4.0

## 2.2.1

### Patch Changes

- Fix URL issue for Bitcoin transactions
- Updated dependencies
  - @rosen-ui/utils@0.2.0
  - @rosen-bridge/ui-kit@1.1.1

## 2.2.0

### Minor Changes

- Add a button to trigger ApiKeyModal when it does not set and display a warning
- The display of IDs was improved

### Patch Changes

- Updated dependencies
  - @rosen-bridge/ui-kit@1.1.0
  - @rosen-ui/utils@0.1.2

## 2.1.0

### Minor Changes

- Add page size of 100 to tables
- Link app logo to the root page

### Patch Changes

- Swap the position of action buttons in api key modal
- Updated dependencies
  - @rosen-bridge/icons@0.4.0
  - @rosen-bridge/ui-kit@1.0.0
  - @rosen-ui/utils@0.1.1

## 2.0.1

### Patch Changes

- Reflect unlock api changes in frontend

## 2.0.0

### Major Changes

- Reflect api upgrades in frontend

## 1.2.0

### Minor Changes

- Display service and ui versions in the sidebar

### Patch Changes

- Upgrade nextjs version
- Updated dependencies
  - @rosen-bridge/icons@0.3.0
  - @rosen-bridge/ui-kit@0.2.1

## 1.1.1

### Patch Changes

- Change `api_key` header to `Api-Key` to adhere to the standards

## 1.1.0

### Minor Changes

- Add api-key authentication for server mutations

### Patch Changes

- Fix the chart label problems in first load
- Update dependencies
  - @rosen-bridge/icons@0.2.0
  - @rosen-bridge/shared-contexts@0.0.1
  - @rosen-bridge/ui-kit@0.2.0
  - @rosen-ui/utils@0.1.0
  - @rosen-ui/swr-helpers@0.1.0
