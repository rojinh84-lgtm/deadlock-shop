# Changelog

## Unreleased

### Added
- Added a buyer checkout form, cart quantity controls, and a demo countdown.
- Connected search, keyboard suggestions, price sorting, and home banners to the shop.

### Changed
- Product cards use a cart action selector and memoization.
- Cart and checkout totals use the same discounted prices as product cards.

## [1.0.2] - 2026-11-28

### Fixed
- Restored Persian digits for product and cart prices after the temporary 1.0.1 rollback exercise.

## [1.0.1] - 2026-11-28

### Changed
- Temporarily formatted product and cart prices with Latin digits for the rollback exercise.

## [1.0.0] - 2026-11-25

### Added
- Persian RTL grocery shop with product categories, offer rows, product details, and sorting.
- Cart state that is saved between page visits, plus stock and offer information from the API.
- Docker setup, CI checks, and Vercel deployment configuration.

### Changed
- Added shared light and dark themes and improved the mobile layout.
- Added client-side routes for product lists and product details.

### Fixed
- Improved the product loading retry message and discounted-price layout.
