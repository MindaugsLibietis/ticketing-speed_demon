export const FrameworkInput = {
  // Target play selection parameters
  targetPerformance: 'Lai Dievs stāv tev klāt, tu, nabaga cietēj!',
  
  // Execution runtime settings
  humanTakeoverMode: true,
  screenDimensions: {
    width: 1600,
    height: 900
  },

  // Environment and state profile rules
  authConfig: {
    useRealSession: true,
    chromeProfilePath: './automation_profile',
    chromeFlags: [
      '--disable-blink-features=AutomationControlled',
      '--start-maximized',
      '--no-first-run'
    ]
  }
};