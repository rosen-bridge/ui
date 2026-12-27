# @rosen-bridge/ui-kit

## 6.3.3

### Patch Changes

- Add alias configuration to Vitest to fix path resolution in tests
- Fix Payment Tx and Reward Tx display for custom statuses
- Fix duplicate navigation in `NavigationButton`

## 6.3.2

### Patch Changes

- Fix Token component fallback not displaying when the icon fails to load

## 6.3.1

### Patch Changes

- Update dependencies
  - @rosen-ui/utils@1.3.0

## 6.3.0

### Minor Changes

- Render `Chip` as a button when it has `onClick`
- Refactor `Skeleton` to apply its loading styles directly to the wrapped child instead of rendering a separate placeholder, keeping the child's structure and dimensions
- Implement `Container` component

### Patch Changes

- Prevent `Card` and `Dialog` bodies from scrolling horizontally when their content overflows
- Truncate long unbreakable words with an ellipsis in `Truncate` and in the unit of `Amount`
- Update dependencies
  - @rosen-bridge/icons@4.2.0
  - @rosen-ui/utils@1.2.0

## 6.2.0

### Minor Changes

- Implement `Accordion`, `AccordionItem`, `AccordionHeader` and `AccordionPanel` components
- Add motion tokens for transition durations and easings, use them across all transitions, and honor the user's reduced-motion preference
- Implement new Text component
- Refine `Amount` component logic to emphasize integer or fractional part based on numeric value
- Implement `Pagination` component
- Add `React Compiler`
- Update React contexts to use the new Provider syntax
- Add refresh icon
- Implement `Transition` component that keeps a leaving child in the DOM until its exit animation ends; it adds no styles, so the component that uses it defines the animation in its own CSS
- Add support for all event statuses
- Add Rail component for rendering a chevron-style, gradient progress timeline
- Make the Rail component labels clickable
- Add NotFoundResult illustration

### Patch Changes

- Animate icon changes of `ThemeToggleButton`, `CopyButton` and `DisclosureButton` using `Transition`
- Write the animations of `MenuBody`, `PopoverBody`, `Tooltip`, `Dialog`, toasts and `Collapsible` with the motion tokens and individual transform properties
- Replace the `decimal` prop of the `Amount` component with a raw `{ amount, decimals }` form of its `value`
- Merge `slots` per slot in `useConfig`, so props from the global config, presets and inline usage are combined instead of replacing each other
- Make EventProcesses component responsive
- Fix sidebar width on tablet and larger screens
- Fix carousel indicator behavior when changing slides
- Update dependencies
  - @rosen-bridge/icons@4.1.0

## 6.1.0

### Minor Changes

- Implement Popover component
- Replace the `Token` component's static `tokens` registry prop with an async `resolver` prop that resolves token metadata on demand and shows a loading state while it is pending
- Refactor `NavigationButton` and `Navigation` components

### Patch Changes

- Fix `Dialog` backdrop z-index conflict with `Navigation Bar`
- Fix `NOT` filter request loop in useCollection
- Fix SmartSearch dropdown items not being clickable by setting an explicit z-index on the picker popup.
- Remove the 1000 limit on the offset in assets and events apis
- Refactor EventProcesses component to align with the new design
- Update dependencies
  - @rosen-ui/utils@1.1.0

## 6.0.0

### Major Changes

- Improve `Dialog` and `Card` styling, APIs, responsive behavior, and animations

### Minor Changes

- Add date tooltip to time field in Events page Parts details
- Fix Smart Search History item overflow inside popup
- Implement InvalidValue component
- Add expandable functionality to the `Truncate` component
- Update `EventStatus` component to support custom statuses
- Add `preset` support for reusable component prop configurations

### Patch Changes

- Fix `Identifier` text selection and copying so truncated values can be selected and copied correctly without partial selection or stray newlines
- Keep `EventProcesses` height stable during step changes to prevent layout jumps
- Fix EventProcesses loading styles
- Update dependencies
  - @rosen-bridge/icons@4.0.0

## 5.9.0

### Minor Changes

- Fix scroll lock in `Menu` component
- Add `CopyButton` error state
- Move illustration components from legacy to the main illustrations directory
- Refactor `EmptyState` component

## 5.8.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.7.1

## 5.8.1

### Patch Changes

- Remove the unused `server.ts` file from the `SmartSearch` component

## 5.8.0

### Minor Changes

- Implement `Menu` component
- Move MUI-dependent components to the legacy folder
- Implement the `EventProcesses` component
- Implement `useConfirm` hook, `ApiKeyDialogProtectedAction` component, and add `TableGrid` variant property
- Add useMemo to `useCollection` to stabilize output and reduce unnecessary re-renders
- Remove unused `QrCodeModal` component

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.7.0
  - @rosen-ui/utils@1.0.4

## 5.7.0

### Minor Changes

- Add NotFound illustrations
- Expose `NoSsr` component
- Add Under Development illustration

## 5.6.0

### Minor Changes

- Replace relative component imports with aliases
- Update application layout-related components and their dependent components based on the new structure
- Export the `QRCodeCanvas` component from the package
- Migrate selected components to the new UI Kit architecture
- Remove application-level providers from the App component and keep it focused on layout responsibilities
- Implement new UI kit foundation layer
- Add CubeNet Background component

### Patch Changes

- Refactor existing components while preserving legacy components to maintain backward compatibility and prevent breaking changes

## 5.5.0

### Minor Changes

- Refactor `AppInfo` to control data fetching based on user interaction, prevent unnecessary requests, and improve loading and error state handling

## 5.4.0

### Minor Changes

- Implement `Duration` Component
- Upgrade React to v19
- Extract DateTime logic into a utility function and add unit tests
- Separated `calculateRelativeTime` logic from `RelativeTime` component and Add unit tests
- Maintain consistent height for the `AppInfo` section in the sidebar during loading

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.6.0
  - @rosen-ui/utils@1.0.3

## 5.3.0

### Minor Changes

- Add `Clear Filters` action to `SmartSearch` component
- Add under development illustration SVG

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.5.0

## 5.2.1

### Patch Changes

- Fix infinite revalidation in `useCollection` by normalizing query comparison before calling `router.push()`

## 5.2.0

### Minor Changes

- Update the `Token` component and related components to support the `ergoSideTokenId` property
- Add `price`, `decimal`, and `loading` props to the `EventDetails` component
- Improve readability of the `pagination` text for items per page
- Add price prop to display the dollar value in the `Amount` component
- Update the `SmartSearch` component and `useCollection` hook to synchronize query filters, sorting, and pagination state with the browser URL
- Add `view` and `fragment` support to the collection hook to persist active view and section across page reloads
- Add a `variant` prop to the `Token` component to support `both`, `logo`, and `title` values
- Fix `LoadingButton` deprecation warning
- Implement self-contained `AppLogo` component with no external asset dependencies to improve consistency and ease of use
- Fix hydration warnings
- Add support for a `tertiary` color in the theme type definition

### Patch Changes

- Update the `Amount`, `Identifier`, `Network`, `DateTime`, `RelativeTime`, and `Text` components to use a consistent skeleton style
- Update the `EventCard` component to use the `Token` component instead of `Avatar`
- Update `AlertCard`, `ApiKeyModalWarning`, and `SubmitButton` components to improve responsiveness and usability
- Improve `Smart Search` UX with enhanced keyboard navigation support
- Introduce a framework provider to inject framework-specific utilities
- Remove navigation context usage from `NavigationBar` and update `NavigationButton` to consume the new `useFramework` hook
- Update the `Token` component to use the framework-provided Image abstraction
- Add automatic reset behavior to `useCollection` instead of implementing reset logic in individual pages
- Remove `flows` prop from the `EventCard` component
- Update dependencies
  - @rosen-ui/utils@1.0.2
  - @rosen-bridge/icons@3.4.0

## 5.1.0

### Minor Changes

- Upgrade `Mui` version to `^7.3.5`
- Fix issue where the warning icon tooltip breaks the `HealthParamCard`
- Fix misaligned elements in `TokensList` by updating CSS grid configuration
- Remove `FullCard` Component

### Patch Changes

- Update dependency @rosen-bridge/icons@3.3.0

## 5.0.1

### Patch Changes

- Fix incorrect localization of the `Amount` component

## 5.0.0

### Major Changes

- Improve the Amount component by adding decimal calculation support via the `decimal` prop and refining value handling logic

### Minor Changes

- Improve `Avatar` component by stabilizing color behavior and enforcing consistent styling
- Refactor `Token` component to unify loading behavior
- Add hot and cold variants to `Amount` component
- Update Amount component to display large and small numbers in a readable format
- Remove unused `InfoWidgetCardBase` component
- Add `Copy Details` button to the `AlertCard` component
- Add `disabled` prop to `CopyButton` component
- Add `href` support to `TokensCard` component to enable the built-in `See All` action
- Refined `Identifier` behavior to properly toggle fallback visibility and action states based on empty values
- Support children prop in `Chip` component
- Add support for neutral color in ensureColor function
- Fix `Picker` component to auto-scroll on keyboard navigation

### Patch Changes

- Add a `Multiple Flows` status to `EventStatus` and update `Chip` to stop forcing label capitalization
- Fix `Amount` component to handle invalid numbers, remove decimal parentheses, and enforce at least one decimal character
- Update dependency @rosen-bridge/icons@3.2.0

## 4.1.0

### Minor Changes

- Improve the `TokensList` component to align with the new design

## 4.0.0

### Major Changes

- Rename `Version` to `AppInfo`, update and improve component structure

### Minor Changes

- Add conditional hide for missing fields in `EventDetails` component
- Standardizing and unifying MUI module declarations according to official guidelines
- Refactor ApiKeyModalWarning from `Grid` to `Stack`
- Update `EventCard` to include event flows and reposition the timestamp in a new layout
- Extend `Chip` component props to support standard HTML div attributes
- Fix cross-browser text truncation issues in `Identifier` component
- Fix missing ref forwarding in `Connector` component
- Fix forwardRef signature in `EventStatus` component
- Upgrade React and React DOM to 18.3.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.1.0
  - @rosen-ui/utils@1.0.1

## 3.0.1

### Patch Changes

- Fix label issues in `EventDetails` and resolve truncation behavior in the Identifier component

## 3.0.0

### Major Changes

- Add a new `Stack` wrapper with restricted props for consistent usage
- The old card design has been replaced with a new, improved version throughout the package. `Card` and its subcomponents have been removed, and `Card2` has been renamed to `Card`
- Refactor the `Button` component to remove unnecessary props and simplify its API for a cleaner codebase
- Refine and standardize Divider component with extended props support
- Add `SvgIcon` component as replacement for MUI svgIcon
- Remove the `WithExternalLink` component as it is no longer needed
- Removed the `Amount` component and renamed `Amount2` to `Amount`

### Minor Changes

- Update `TokensList` and `TokensCard` components to align with the latest design and support external links for each token
- Add `BreakpointQuery` type to `useBreakpoint` hook for improved type safety
- Replace all MUI Divider components with the custom `Divider`
- Add new `section` variant support to `Card` component
- Add toggle view slot to `DataLayout` for consistent layout integration
- Replaced MUI `SvgIcon` with a custom SVG component.
- Rename `NewPagination` component to `Pagination`
- Add the `defaultView` prop to the `ViewToggle` component
- Extend `Identifier` component props to include HTMLAttributes and add support for style prop
- Make some props optional in `Chip` and add loading skeleton
- Add `Text` component for rendering text with loading state and skeleton
- Allow `CopyButton` to accept standard HTML attributes
- Added borderRadius to MuiSkeleton text variant in `themeOptions`
- Enhanced the `RelativeTime` component to support loading state and handle invalid or missing timestamps
- Fix icon size and improve the loading state, make props optional in `Network` component
- Add loading state and improve code structure in `Token` component
- Remove unused MUI components
- Added support for overriding `Box` component props using `InjectOverrides`
- Updated the `Identifier` component to simplify its structure and text truncation, and added QR code modal support
- Refactored the `Label` component for cleaner structure and improved inset handling
- Implement `LabelGroup` component
- Improve style handling in `Identifier` component
- Add support for external link in the `Token` component
- Implement `DateTime` component
- Add fontSize support and HTMLAttributes typing to `Connector` component
- Fix singular entry count display in Pagination component
- Added `background` and `color` props to the `Avatar` component
- Fix dark theme
- Add support for optional external link `href` prop in the `Amount` component
- Added `InjectOverrides` HOC for responsive prop overrides
- Added `ProcessTracker` component for tracking and displaying process flow
- Add ability to optionally hide fields `spendTxId` and `paymentTxId` in `EventDetails`
- Add a responsive `TableGrid` component to enable adaptive table layouts across breakpoints
- Add reusable Event components (Status, Card, Details) for cross-app usage
- Allow `Columns` component to work without requiring the width prop
- Add text color variants to `Colors` type

### Patch Changes

- Fix word breaking issue in `HealthParamCard` component
- Add `Knip` and update lint-staged configuration to integrate it for dependency checks
- Fix Events page sidebar to display `0` when no reports are available instead of `N/C`
- Fix Network component to correctly display the `Bitcoin Runes` icon instead of falling back to Unsupported
- Fixed pagination not resetting after applying filters or search on the event list page
- Fix color of the carousel indicator
- To ensure a better appearance, prevent the history menu in the `smartSearch` component from expanding too much when it
  has a large amount of content
- Fixed CSS selector issues causing styling problems in the `SmartSearch` component
- Improve filtering logic to display matching results in events page search
- Update dependencies
  - @rosen-bridge/icons@3.0.0
  - @rosen-ui/utils@1.0.0
  - @rosen-ui/constants@1.0.0

## 2.4.0

### Minor Changes

- Add `count` prop to `Columns` component to allow direct control over the number of displayed columns
- Added `useDisclosure` hook and `DisclosureButton` component

### Patch Changes

- Fix minor style adjustment in `Card2Body` component
- Set the `license` field in package.json to `MIT`
- Fixed an issue in the `SortFilter` component where changing the sort key would reset the current sort state
- Update dependencies
  - @rosen-bridge/icons@2.3.1
  - @rosen-ui/swr-helpers@0.2.2
  - @rosen-ui/constants@0.4.1
  - @rosen-ui/utils@0.6.1

## 2.3.0

### Minor Changes

- Refactor `EmptyState` component to allow custom props and remove fixed height for better flexibility
- Implement `Truncate` component
- Implement `Card2`, `Card2Header`, `Card2Body`, and `Card2Title` components

### Patch Changes

- Fix missing close button in EnhancedDialogTitle component for tablet and mobile screen sizes
- Fixed `SortField` label background color and dropdown icon on mobile dark mode to match Figma design
- Fix background color of avatar in `Token` component
- Fix icon alignment in page size button of `NewPagination` component on tablet and smaller screens
- Fix background color of SortField label in dark mode

## 2.2.0

### Minor Changes

- Implement `NotFound`, `ServerError`, and `UnderDevelop` pages
- Refine the `size` prop in `CarouselItem` for improved responsive layout behavior
- Changed arrow icon color in `Connector` component to `text.secondary`
- Implement `Center` component
- Update `useSnackbar` hook to support ReactNode messages for customizable snackbar content
- Add a new color variant in `Chip` component
- Implement `RelativeTime` component
- Remove `title` prop from `Identifier` component
- Implement `GridContainer` component
- Add copy status icon to `CopyButton` and remove `Snackbar` message
- Add support for opening external links in a new tab in the `Identifier` component
- Add separator prop to `CardHeader` component
- Add a `preview` configuration to the operators settings that displays a concise symbol instead of a lengthy sentence or word within the `SmartSearch` component
- Enhance the overflow handling of the chips container in the `SmartSearch` component by implementing a virtual scroll feature, allowing users to drag and scroll with the mouse for a smoother user experience on both desktop and mobile devices
- Enhance the default operators by displaying a symbol in front of each item using the `post` setting in the `SmartSearch` component
- Enhance the styling of picker menu items for multiple-choice inputs within the `SmartSearch` component
- Enhance the user experience and interaction design of the `SmartSearch` component
- Add the ability to remove selected filters using the close button on the badges in the `SmartSearch` component
- Implement `Columns` component

### Patch Changes

- Resolved token component style bugs and improved code structure
- Fix `NewPagination` page size menu to open on label click too
- Fix display issue in `connector` component
- Fix default page setting issue in `NewPagination` component
- Fix static label in `SortField` component
- Fix styling handling in `Center` component
- Fix label font size issue in `SortField` component
- Fix font weight override issue in CardHeader title component
- Fix history component to correctly load and manage search history items
- Fix pluralization of time units in `RelativeTime` component logic
- Fix title alignment in `EnhancedDialogTitle` component
- Fix unsupported tokens fallback in Network component
- Fix gap between items in Pagination component
- Update dependency @rosen-bridge/icons@2.3.0

## 2.1.0

### Minor Changes

- Implement useCurrentBreakpoint hook
- Implement ViewToggle component

### Patch Changes

- Update dependency @rosen-bridge/icons@2.2.0

## 2.0.0

### Major Changes

- Refine the `NewPagination` component’s interface to adhere to standard design conventions
- Extracted the `Sort` component from `SmartSearch` to improve maintainability by making it a standalone, reusable component
- Update `NavigationBar` logic to streamline and simplify its usage
- Refine the `EnhancedDialog` component to ensure it aligns with the design specifications
- Add the variant prop with `standard` and `filled` values to the Connector component
- Add `subtitle1` fontSize to the theme options.
- Implement Token Component
- Develop a layout component named `DataLayout` to standardize the presentation of data items across applications. include slots such as filtering, sorting, a sidebar, pagination, and content display
- Create a reusable component and hook to enable sticky positioning for a sidebar box
- Implement a custom hook called `useBreakpoint` to detect and respond to size changes in JavaScript logic
- Create a custom hook called `useCollection` to seamlessly integrate `useSWR` with list components
- Implement `EmptyState` component

### Patch Changes

- Fix the color of toolbar buttons
- Fix the info color
- Add identifier and copy button components
- Prevent line compression and breaking in the Label component
- Change tooltip color
- Fix label display issue in Network component
- Correct typing and rendering issues in Chip component
- Fix the overflow style and scroll effect of app component
- Update dependency @rosen-bridge/icons@2.1.0

## 1.12.0

### Minor Changes

- Add the reusable `NewPagination` component to ensure consistent pagination behavior across packages
- Added `InfoWidgetCardBase` as a new styled component to be reused across packages
- Implement Network component

### Patch Changes

- Fix the text color of app component
- Fix the toolbar component
- Add Label and Amount components
- Fix some colors in ui-kit and apply it to watcher
- Fix the color of the version button
- Fixes page heading
- Update dependencies
  - @rosen-bridge/icons@2.0.0
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/utils@0.6.0

## 1.11.0

### Minor Changes

- Develop the SmartSearch component with a history feature and implement the Sort component

### Patch Changes

- A new copy button has been integrated into toast alerts for errors. When an issue occurs, users can now easily copy additional error details for troubleshooting and sharing.
- Fix main component border radius
- Fixes ui-kit theme options and connects guard theme to it
- Improve readability by adding visual contrast between numbers and decimals.
- Fixes scrolled appbar in mobile view
- Updated dependency @rosen-bridge/icons@1.4.0

## 1.10.1

### Patch Changes

- Reducing font size for 'Pending...' in the Amount component ensures smoother rendering and a cleaner UI.
- Updated dependencies
  - @rosen-ui/constants@0.3.0
  - @rosen-ui/utils@0.5.0

## 1.10.0

### Minor Changes

- Add a 'More' button to display additional details in the snackbar context

### Patch Changes

- Improve the styling and adjust font sizes in the Amount component for a better appearance.
- Updated @rosen-bridge/icons@1.3.0 dependency

## 1.9.2

### Patch Changes

- Update the UI of the version section to properly display all information and ensure it is fully responsive
- Fixes the height of inputs
- Ensure that icons are consistent in terms of name, color, size, and other attributes
- Updated @rosen-bridge/icons@1.2.0 dependency

## 1.9.1

### Patch Changes

- Resolve the issue with the page title in dark theme mode

## 1.9.0

### Minor Changes

- Add a component named ApiKeyModalWarning to handle reusable API key modal warning errors across all applications where it is used.
- Implement a lightweight carousel using the `embla-carousel-react` library

### Patch Changes

- Updated dependencies
  - @rosen-bridge/icons@1.1.0
  - @rosen-ui/swr-helpers@0.2.1
  - @rosen-ui/constants@0.2.0
  - @rosen-ui/utils@0.4.5

## 1.8.1

### Patch Changes

- Fixes dark palette and background color of brdige transaction card

## 1.8.0

### Minor Changes

- Refine the definition of the ApiKey's hook and provider to eliminate reliance on external package

### Patch Changes

- Uninstall `@rosen-ui/common-hooks` to reduce dependencies
- Move common theme options into ui kit
- Ensure words do not break inconsistently across different screen sizes in Health tab.
- Updated dependencies
  - @rosen-ui/constants@0.1.0
  - @rosen-ui/utils@0.4.4

## 1.7.2

### Patch Changes

- Update the rows per page options to remove the number 5 from the display
- Update the theme key in local storage to resolve the initialization loading bug
- Updated dependency @rosen-ui/utils@0.4.3

## 1.7.1

### Patch Changes

- Used useState directly instead of useModelManger hook
- Develop a Reusable Connector Component to Display Two Texts with an Arrow (→) in Between
- Enhance the ID component by adding a tooltip, a link with an icon, and improve its overall functionality
- Remove the useLocalStorage and interact directly with window.localStorage instead

## 1.7.0

### Minor Changes

- Revise the default layout to incorporate toolbar buttons into the sidebar for mobile devices
- Create an improved dialogue that aligns with our Figma design and ensures responsiveness

### Patch Changes

- Review theme colors in Figma and ensure consistency by identifying and fixing any mismatches
- Implement Version component to display versions
- Updated dependencies
- Updated the @rosen-bridge/icons@1.0.0 dependency

## 1.6.0

### Minor Changes

- Implement an App component that integrates common Context providers and supports a default layout
- Enhance the AppBar and AppLogo components to ensure it is fully responsive
- Introduce a new component called NavigationBar to manage its styles wherever it is utilized
- Revise the NavigationButton components to reflect the latest design changes

### Patch Changes

- Fix missing dependencies and remove unused packages
- Updated dependencies
  - @rosen-ui/common-hooks@0.1.1
  - @rosen-ui/utils@0.4.2

## 1.5.4

### Patch Changes

- Update the source code to address the issues identified by the new ESLint rules configuration
- Identify and rectify the issues that caused console warnings and errors
- Updated the @rosen-bridge/icons@0.7.0 dependency

## 1.5.3

### Patch Changes

- Relocated the ApiKeyModal component for better organization

## 1.5.2

### Patch Changes

- Unified loading spinners across app versions, UI and contract displays
- Updated the @rosen-ui/constants@0.0.5 dependency

## 1.5.1

### Patch Changes

- Address the issue concerning the display of values in the Amount component

## 1.5.0

### Minor Changes

- Add the EnhancedDialogTitle component and update the AppBar, AppSnackbar, NavigationButton, and Toolbar components to support the new design while maintaining compatibility with the legacy theme
- Develop a component that displays a amount value along with its title and unit

### Patch Changes

- Address the warning regarding the absence of a unique key in the map function for array versions within the AppBar component

## 1.4.0

### Minor Changes

- Update the default page size in the design system from 10 to 25
- Integrate a component called 'WithExternalLink' to concatenate an element with an external link

## 1.3.0

### Minor Changes

- Improve the sidebar component to accept child elements as specific props, enhancing maintainability and enabling future implementation of responsive design
- Enhance the HealthParamCard component to accommodate emerging requirements
- Enhance the design system by adding the ToolbarThemeTogglerAction component, introducing a useThemeToggler hook, and updating the ThemeProvider to support overarching logic

### Patch Changes

- Revise the font-size of the hot and cold amounts in the TokenListItem component.

## 1.2.0

### Minor Changes

- Update the HealthParam context to incorporate the latest API enhancements.
- Implement the drawer UI component.

### Patch Changes

- Updated dependencies
  - @rosen-ui/utils@0.4.0

## 1.1.2

### Patch Changes

- Updated dependencies
  - @rosen-ui/utils@0.3.0
  - @rosen-ui/constants@0.0.3

## 1.1.1

### Patch Changes

- Updated dependencies
  - @rosen-ui/utils@0.2.0

## 1.1.0

### Minor Changes

- The display of IDs was improved

### Patch Changes

- Updated dependencies
  - @rosen-ui/constants@0.0.2
  - @rosen-ui/utils@0.1.2

## 1.0.0

### Major Changes

- Add default rowsPerPageOptions to EnhancedTable

### Patch Changes

- Updated dependencies
  - @rosen-bridge/icons@0.4.0
  - @rosen-ui/utils@0.1.1

## 0.2.1

### Patch Changes

- Updated dependencies
  - @rosen-bridge/icons@0.3.0

## 0.3.0

### Minor Changes

- Set a maximum page size of 100 for events api
- Use the shared hooks package instaed of utils package to prenvet server component problems

### Patch Changes

- Fix app crash when a token fetched from database is not found
- Update dependencies
  - @rosen-ui/common-hooks@0.1.0
  - @rosen-ui/utils@0.1.0
  - @rosen-ui/eternl-wallet@0.0.2
  - @rosen-ui/flint-wallet@0.0.2
  - @rosen-ui/lace-wallet@0.0.2
  - @rosen-ui/nami-wallet@0.0.2
  - @rosen-ui/nautilus-wallet@0.0.2
  - @rosen-ui/vespr-wallet@0.0.2
  - @rosen-ui/wallet-api@0.0.2

## 0.2.1

### Patch Changes

- Fix issue with wallet index when having multiple wallets

## 0.2.0

### Minor Changes

- Add multi-wallet support ([@Mercurial](https://github.com/Mercurial))
- Add Eternl, Flint and Lace wallets for Cardano chain ([@Mercurial](https://github.com/Mercurial))
