# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.1] - 2025-12-05

### Added

- **Toast Notification System**
  - Added `ToastProvider` component for providing toast context
  - Added `useAppToast` hook with convenient methods (success, error, info, warning, custom)
  - Added `useToast` hook for direct access to `addToast` function
  - Support for multiple toast types: success, error, info, warning, and custom
  - Configurable toast positions: top-right, top-left, top-center, bottom-right, bottom-left, bottom-center
  - Customizable duration for auto-dismiss
  - Custom styling support with className and inline styles
  - Smooth show/hide animations
  - Manual dismiss with close button
  - Support for JSX content in toast messages
  - Icons for predefined toast types (using Lucide icons)

### Changed

- Updated TypeScript definitions to include toast types and interfaces
- Enhanced CSS with toast notification styles

## [1.1.1] - 2025-12-05

### Fixed

- CSS Styling Issues

## [1.1.0] - 2025-12-04

### Added

- **Editable Title Feature**
  - Added `titleEdit` prop to enable inline title editing
  - Added `onTitleUpdate` callback for title change events
  - Users can double-click the title or click the edit icon to modify it
  - Includes helpful tooltip: "Double Click to Edit Title"

## [1.0.0] - Initial Release

### Added

- SelfButton component with multiple button types (primary, secondary, danger, dashed)
- ModalForm component with smooth animations
- Multi-page modal support with `ModalForm.Page` component
- Custom footer support for modals
- TypeScript support with full type definitions
- Fade-in/fade-out and pop-in/pop-out animations
- CSS styling included in package
