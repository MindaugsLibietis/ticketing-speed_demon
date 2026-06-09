import { test, expect, chromium } from '@playwright/test';
import { FrameworkInput } from '../framework.config';

test.setTimeout(0); // Suspends global timeouts for manual takeover allocation

test('Dynamic Repertoire Traversal and Ticket Platform Handoff', async () => {
  let context;
  let page;
  
  const { useRealSession, chromeProfilePath, chromeFlags } = FrameworkInput.authConfig;
  const { width, height } = FrameworkInput.screenDimensions;

  // Initialize browser instance based on configured execution environment
  if (useRealSession) {
    console.log('[INIT] Launching persistent user context profile configuration...');
    context = await chromium.launchPersistentContext(chromeProfilePath, {
      headless: false,
      channel: 'chrome',
      args: chromeFlags
    });
    page = context.pages()[0] || await context.newPage();
  } else {
    console.log('[INIT] Launching clean sandbox browser context...');
    const browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();
  }

  await page.setViewportSize({ width, height });

  // Step 1: Base URL Initialization
  console.log('[NAVIGATE] Directing context to primary domain...');
  await page.goto('https://www.jrt.lv/');

  // Step 2: Main Navigation Menu Interception
  console.log('[MENU] Transitioning to repertoire catalog layout view...');
  const repertuarsLink = page.getByRole('link', { name: 'repertuārs', exact: true });
  await repertuarsLink.click();
  await expect(page).toHaveURL(/.*\/repertuars/);

  // Step 3: Target Extraction and Identification
  const CURRENT_RUN_TARGET = FrameworkInput.targetPerformance;
  console.log(`[TARGET] Locating performance mapping for: "${CURRENT_RUN_TARGET}"`);
  const performanceLink = page.getByRole('link', { name: CURRENT_RUN_TARGET }).first();
  await performanceLink.click();
  await expect(page).not.toHaveURL(/.*\/repertuars/);

  // Step 4: Responsive Buy Button Verification & Click Selection
  const desktopSpanButton = page.getByText('PIRKT BIĻETI', { exact: true }).first();
  const responsiveLinkButton = page.getByRole('link', { name: 'PIRKT', exact: true }).first();

  // Establish event listener for the external tab redirection vector
  const popupPromise = page.waitForEvent('popup');

  if (await desktopSpanButton.isVisible()) {
    console.log('[ROUTING] Desktop element template identified. Initiating dispatch...');
    await desktopSpanButton.click();
  } else {
    console.log('[ROUTING] Responsive element template identified. Initiating dispatch...');
    await responsiveLinkButton.click();
  }

  // Step 5: Capture External Tab and Normalize Display Layout
  console.log('[POPUP] Intercepting transactional platform window callback...');
  const ticketPage = await popupPromise;
  
  console.log(`[DISPLAY] Standardizing child tab viewport resolution to: ${width}x${height}`);
  await ticketPage.setViewportSize({ width, height });
  await ticketPage.waitForLoadState();
  console.log(`[REDIRECT] Handshake verified. Target URL secured: ${ticketPage.url()}`);

  // Step 6: Target Schedule Layout Grid Mapping
  console.log('[SCHEDULE] Isolating actionable transaction target selection on ticketing platform...');
  const pirktTicketButton = ticketPage.locator(':text-is("PIRKT")').first();
  
  await pirktTicketButton.waitFor({ state: 'visible', timeout: 10000 });
  console.log('[SELECTION] Execution link active. Simulating secure transaction click...');
  await pirktTicketButton.click({ force: true });

  // Operational Freeze Loop for Human Takeover Validation
  if (FrameworkInput.humanTakeoverMode) {
    console.log('\n==================================================================');
    console.log('[STANDBY] PIPELINE SUSPENDED: System in Human Takeover Mode.');
    console.log('--> Session state retention active. Complete seat mapping manually.');
    console.log('==================================================================\n');
    
    await ticketPage.waitForEvent('close', { timeout: 0 });
  }

  await context.close();
});