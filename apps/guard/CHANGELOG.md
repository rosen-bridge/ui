# @rosen-bridge/guard-app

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
  - @rosen-bridge/icons@4.0.0
  - @rosen-bridge/ui-kit@6.0.0

## 4.4.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.9.0

## 4.4.1

### Patch Changes

- Fix value display issue in the manual transaction submission form
- Update dependencies
  - @rosen-bridge/icons@3.7.0
  - @rosen-bridge/ui-kit@5.8.0
  - @rosen-ui/constants@1.1.0
  - @rosen-ui/utils@1.0.4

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

- Fix incorrect decimal precision display in the Revenues page and Dashboard Revenue Chart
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

## 3.3.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.1.0
  - @rosen-bridge/icons@3.3.0

## 3.3.1

### Patch Changes

- Update dependency @rosen-bridge/ui-kit@5.0.1

## 3.3.0

### Minor Changes

- Enforce a 5-item display limit per card in the dashboard `Tokens` section

### Patch Changes

- Update dependencies
  - @rosen-bridge/ui-kit@5.0.0
  - @rosen-bridge/icons@3.2.0

## 3.2.0

### Minor Changes

- Fix showing the correct UI version

### Patch Changes

- Update dependency @rosen-bridge/ui-kit@4.1.0

## 3.1.0

### Minor Changes

- Redesigns Information app section with new updates and improvements
- Upgrade React and React DOM to 18.3.1
- Replace Grid with Stack in `RequestToSignForm` component

### Patch Changes

- Remove unnecessary `@rosen-ui/swr-mock` package from the app
- Update dependencies
  - @rosen-bridge/ui-kit@4.0.0
  - @rosen-bridge/icons@3.1.0
  - @rosen-ui/utils@1.0.1

## 3.0.1

### Patch Changes

- Fix network data fetching in the dashboard by fetching per network, aggregating results, and showing proper error states
- Update dependency @rosen-bridge/ui-kit@3.0.1

## 3.0.0

### Major Changes

- Update to reflect latest API changes by removing reliance on the `balances` property from `/info` and fetching balances from the new dedicated `/balance` route instead

### Minor Changes

- Update tokens section to match the latest design and add external links for each token
- Fix network display for `bitcoin-runes`
- Implement a new `Token Carousel` section in the dashboard to display token-related information dynamically
- Implement the layout for `networks` and `health` section in dashboard
- Fix dark theme
- Update Supported NodeJS version to 22.18.0
- Improve and unify style implementation

### Patch Changes

- Update helper usage to handle null values and leverage the improved compatibility of `utils` functions
- Update Assets page to use new `/balance` API endpoint instead of `/assets`
- Fixed console errors and warnings, improving stability and developer experience
- Add root-level ESLint configuration and resolved existing linting issues
- Update dependencies
  - @rosen-bridge/ui-kit@3.0.0
  - @rosen-bridge/icons@3.0.0
  - @rosen-ui/utils@1.0.0
  - @rosen-ui/constants@1.0.0

## 2.1.0

### Minor Changes

- Add loading skeleton for the Status component
- Add new `NetworkCard` component for Networks section in dashboard page
- Add loading skeleton for the `NetworkCard` component

### Patch Changes

- Replaced all `Card` components with custom `Card2`
- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-bridge/ui-kit@2.4.0
  - @rosen-bridge/icons@2.3.1
  - @rosen-ui/swr-helpers@0.2.2
  - @rosen-ui/constants@0.4.1
  - @rosen-ui/utils@0.6.1

## 2.0.0

### Major Changes

- Delete the Tokens section from the dashboard

### Minor Changes

- Add new `HealthStatus` component for Networks section in dashboard page

### Patch Changes

- Update the usage of the `NavigationBar` component to align with the latest changes in the `ui-kit` package
- Fix the info color
- Disable data refresh on window focus in `SWR` and limit error retry attempts to 3
- Update dependencies
  - @rosen-bridge/icons@2.1.0
  - @rosen-bridge/ui-kit@2.0.0

## 1.12.4

### Patch Changes

- Fix the heading of pages
- Correct the logic causing incorrect dates to be displayed on the revenue chart in the dashboard
- Removed the tokensMap version from VersionConfig
- Update dependencies
  - @rosen-bridge/ui-kit@1.12.0
  - @rosen-bridge/icons@2.0.0
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/utils@0.6.0

## 1.12.3

### Patch Changes

- Utilize the Amount component to ensure clear presentation of financial data.
- Fix the display of the Emission value on mobile devices.
- Fix ui-kit theme options and connects guard theme to it
- Updated dependencies
  - @rosen-bridge/ui-kit@1.11.0
  - @rosen-bridge/icons@1.4.0

## 1.12.2

### Patch Changes

- Updated dependencies
  - @rosen-ui/constants@0.3.0
  - @rosen-ui/utils@0.5.0
  - @rosen-bridge/ui-kit@1.10.1

## 1.12.1

### Patch Changes

- Ensure that icons are consistent in terms of name, color, size, and other attributes
- Implement a Version component to display detailed version information for the application.
- Updated dependencies
  - @rosen-bridge/ui-kit@1.9.2
  - @rosen-bridge/icons@1.2.0

## 1.12.0

### Minor Changes

- Integrate support for the 'Request An Order' form into the app

### Patch Changes

- Update the usage of network constants to enhance maintainability
- Enhance token display in the dashboard with a carousel component
- Updated dependencies
  - @rosen-bridge/icons@1.1.0
  - @rosen-ui/swr-helpers@0.2.1
  - @rosen-ui/constants@0.2.0
  - @rosen-ui/utils@0.4.5
  - @rosen-bridge/ui-kit@1.9.0

## 1.11.0

### Minor Changes

- Add the Binance Tokens card to the dashboard

### Patch Changes

- Updated @rosen-bridge/ui-kit@1.8.1 dependency

## 1.10.1

### Patch Changes

- Uninstall `@rosen-ui/common-hooks` to reduce dependencies
- Updated dependencies
  - @rosen-bridge/ui-kit@1.8.0
  - @rosen-ui/constants@0.1.0
  - @rosen-ui/utils@0.4.4

## 1.10.0

### Minor Changes

- Add Chain and Addresses columns to the table on the Events and History pages

### Patch Changes

- Enhance the React components by using the `PropsWithChildren` type instead of creating a custom type definition for scenarios that only require children props
- Update the Lodash version to the latest release to enhance consistency
- Updated dependencies
  - @rosen-bridge/ui-kit@1.7.2
  - @rosen-ui/utils@0.4.3

## 1.9.2

### Patch Changes

- Install a reliable and consistent version of the @types/node npm package
- Update the usage of the ID component
- Updated dependency @rosen-bridge/ui-kit@1.7.1

## 1.9.1

### Patch Changes

- Integrated the Version component in the SideBar to display version information optimized for both desktop and mobile views.
- Updated dependencies
  - @rosen-bridge/icons@1.0.0
  - @rosen-bridge/ui-kit@1.7.0

## 1.9.0

### Minor Changes

- Update the root layout to incorporate the latest changes from the UI kit, enhancing its responsiveness

### Patch Changes

- Fix missing dependencies and remove unused packages
- Updated dependencies
  - @rosen-bridge/ui-kit@1.6.0
  - @rosen-ui/utils@0.4.2

## 1.8.0

### Minor Changes

- Add a meta tag title to ensure an appropriate title is displayed in browsers
- Add a favicon to enhance browser visibility

### Patch Changes

- Restructure modules to use named exports, enhancing clarity and consistency
- Cleaned up duplicate ApiKeyModal files, moved to the design system, and updated the related imports
- Updated the @rosen-bridge/ui-kit@1.5.3 dependency

## 1.7.0

### Minor Changes

- Improve the sidebar component with less and cleaner code, receive version data from API

## 1.6.0

### Minor Changes

- Remove the eRSN title from the network and bridge fee columns on the revenues page
- Integrate support for the eRSN token on the Revenue page

## 1.5.0

### Minor Changes

- Revise the theme provider code to incorporate the latest updates from the design system
- Update the ApiInfoResponse interface to incorporate the latest API enhancements.
- Enhance the app to incorporate the latest updates in API functionality and design
- Integrate a token list for the Ethereum network into the dashboard.

### Patch Changes

- Strengthen type safety and enforce robust typing for Chain and Network types
- Address the issue related to retrieving the app version property from the API
- The .env files are included in the .gitignore file for all UI applications to ensure sensitive information remains secure
- Fix the bug that prevents the Clear button from working correctly in the text field of the API key modal. Ensure that submitting the form does not trigger the parent forms, which would subsequently open a dialog that relies on them.

## 1.4.1

### Patch Changes

- Fix URL issue for Bitcoin transactions
- Updated dependencies
  - @rosen-ui/utils@0.2.0
  - @rosen-bridge/ui-kit@1.1.1

## 1.4.0

### Minor Changes

- Add a button to trigger ApiKeyModal when it does not set and display a warning
- Add bitcoin to the list of chains for send for signing action
- The display of IDs was improved

### Patch Changes

- Updated dependencies
  - @rosen-bridge/ui-kit@1.1.0
  - @rosen-ui/constants@0.0.2
  - @rosen-ui/utils@0.1.2

## 1.3.0

### Minor Changes

- Add page size of 100 to tables
- Link app logo to the root page

### Patch Changes

- Swap the position of action buttons in api key modal
- Updated dependencies
  - @rosen-bridge/icons@0.4.0
  - @rosen-bridge/ui-kit@1.0.0
  - @rosen-ui/utils@0.1.1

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
