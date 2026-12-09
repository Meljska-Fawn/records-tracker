// Adds matchers such as toBeInTheDocument() and toBeDisabled().
import '@testing-library/jest-dom'
// jsdom has no fetch, Request, or Response. This adds them so Redux Toolkit Query can run.
import 'whatwg-fetch'
