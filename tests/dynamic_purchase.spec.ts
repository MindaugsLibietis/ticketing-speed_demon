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

  // // Step 4: Responsive Buy Button Verification & Click Selection
  // const desktopSpanButton = page.getByText('PIRKT BIĻETI', { exact: true }).first();
  // const responsiveLinkButton = page.getByRole('link', { name: 'PIRKT', exact: true }).first();
  // const ticketLinkButton = page.locator('.row-wrapper a.pirkt-btn').first();

  // // Establish event listener for the external tab redirection vector
  // const popupPromise = page.waitForEvent('popup');

  // if (await desktopSpanButton.isVisible()) {
  //   console.log('[ROUTING] Desktop element template identified. Initiating dispatch...');
  //   await desktopSpanButton.click();
  // } else {
  //   console.log('[ROUTING] Responsive element template identified. Initiating dispatch...');
  //   await responsiveLinkButton.click();
  // }

  // Step 4: Locate the first chronological performance row that isn't sold out
  console.log('[ROUTING] Filtering performance matrix for active date containers...');
  
  // 1. Target the 'pirkt' interactive block inside the first row that is NOT sold out
  const targetPurchaseBlock = page.locator('.row-wrapper')
    .filter({ hasNotText: 'IZPĀRDOTS' })
    .locator('.pirkt')
    .first();

  // Establish event listener for the external tab redirection vector
  const popupPromise = page.waitForEvent('popup');

  // 2. Explicitly hover to trigger the "PIRKT BIĻETI" CSS/JS layout shift
  console.log('[ROUTING] Hovering over purchase container to activate button template...');
  await targetPurchaseBlock.hover();

  // 3. Execute the click sequence directly on the activated button link
  console.log('[ROUTING] Executing handoff sequence on first active chronological target...');
  await targetPurchaseBlock.locator('a.pirkt-btn').click();

  // Step 5: Capture External Tab and Normalize Display Layout
  console.log('[POPUP] Intercepting transactional platform window callback...');
  const ticketPage = await popupPromise;
  
  console.log(`[DISPLAY] Standardizing child tab viewport resolution to: ${width}x${height}`);
  await ticketPage.setViewportSize({ width, height });
  await ticketPage.waitForLoadState();
  console.log(`[REDIRECT] Handshake verified. Target URL secured: ${ticketPage.url()}`);

  // Step 6: Target Schedule Layout Grid Mapping
  console.log('[SCHEDULE] Isolating actionable transaction target selection on ticketing platform...');
  const pirktTicketButton = ticketPage.locator(':text-is("Pirkt biļetes")').first();
  
  await pirktTicketButton.waitFor({ state: 'visible', timeout: 0 });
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