import {
  initializeFaro,
  getWebInstrumentations,
  type Faro,
} from '@grafana/faro-web-sdk';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';

let faro: Faro | null = null;

export function initFaro(): Faro {
  if (faro) {
    return faro;
  }

  faro = initializeFaro({
    url: 'https://faro-collector-prod-us-east-2.grafana.net/collect/ec5267d8035475647a5f1e8beb6471bf',
    app: {
      name: 'mfe-test-shell',
      version: '1.0.0',
      environment: 'development',
    },
    instrumentations: [
      // Load default web instrumentations (console, errors, web vitals, sessions)
      ...getWebInstrumentations({
        captureConsole: true,
        captureConsoleDisabledLevels: [], // Capture all levels
      }),
      // Add tracing instrumentation
      new TracingInstrumentation(),
    ],

    // Enable debug logging to see what Faro is doing (disable in production)
    // isolate: true,
  });

  // Log that Faro has been initialized
  // console.log('[Faro] Initialized for micro-frontend-shell');

  return faro;
}

export function getFaro(): Faro | null {
  return faro;
}

