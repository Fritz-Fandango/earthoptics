#!/bin/bash

# EarthOptics Unit Tests Execution Guide

## Quick Start

### Run all tests (non-interactive)
npm test -- --run

### Run tests in watch mode (for development)
npm test

### Run specific test file
npm test -- --run App.test

### Run with coverage report
npm test -- --run --coverage

---

## Test Files Breakdown

### Component-Level Tests (Individual Components)

# Title Component Tests
npm test -- --run Title.test

# Header Component Tests  
npm test -- --run Header.test

# Chart Component Tests
npm test -- --run Chart.test

# DataKPI Component Tests
npm test -- --run DataKPI.test

# DataTable Component Tests
npm test -- --run DataTable.test

# Map Component Tests (with react-map-gl mocking)
npm test -- --run Map.test

# LeftNav Component Tests
npm test -- --run LeftNav.test

# FooterDashboard Component Tests
npm test -- --run FooterDashboard.test

# Copyright Component Tests
npm test -- --run Copyright.test

# NavigationList Component Tests
npm test -- --run NavigationList.test

# ReportsList Component Tests
npm test -- --run ReportsList.test

---

### Integration Tests

# App Component Tests
npm test -- --run App.test

# Dashboard Component Tests (all sub-components)
npm test -- --run Dashboard.test

---

## Environment Variables for Testing

# Ensure these are set before running tests (optional)
export REACT_APP_SATELLITE_DATA_TOKEN="test-token"

---

## Expected Test Results

All tests should pass with output similar to:
```
PASS  src/App.test.jsx (X.XXXs)
  App Component
    ✓ renders without crashing
    ✓ renders dashboard title in header
    ✓ applies theme provider
    ✓ renders main Dashboard component

PASS  src/components/Title/Title.test.jsx (X.XXXs)
  Title Component
    ✓ renders children text correctly
    ✓ renders as h2 with h6 variant
    ✓ has primary color applied
    ✓ handles empty children gracefully
    ✓ renders with custom children components

Test Suites: 13 passed, 13 total
Tests:       80+ passed, 80+ total
Snapshots:   0 total
Time:        XX.XXXs
```

---

## Debugging Tests

### Run single test
npm test -- --run -t "renders without crashing"

### Run with verbose output
npm test -- --run --reporter=verbose

### Run with specific environment
npm test -- --run

---

## Coverage Report

Generate and view coverage report:
```bash
npm test -- --run --coverage
# Opens coverage report in ./coverage/index.html
```

Coverage areas include:
- Statements coverage
- Branch coverage
- Function coverage
- Line coverage

---

## Notes

1. Tests use React Testing Library best practices
2. Focus on user behavior, not implementation details
3. Use semantic queries for better test resilience
4. External libraries (react-map-gl) are mocked
5. Tests are independent and can run in any order
6. All tests use Material-UI theme provider
7. Mock data uses existing mockGeo.json

---

## Troubleshooting

### Issue: Tests fail with transform errors
Solution: 
```bash
rm -rf node_modules package-lock.json
npm install
npm test -- --run
```

### Issue: vitest not found
Solution:
```bash
npm install
npm test -- --run
```

### Issue: Module not found errors
Solution:
```bash
npm install
# Clear Vitest cache
npx vitest --clearCache
npm test -- --run
```

---

## Continuous Integration

For CI/CD pipelines (GitHub Actions, Jenkins, etc.):
```bash
npm test -- --run --coverage --reporter=verbose
```

This will:
- Run all tests
- Generate coverage reports
- Show verbose output for debugging
- Exit with proper status code
