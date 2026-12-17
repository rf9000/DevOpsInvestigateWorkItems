/**
 * Opens the footer of every report the agent posts. The watcher looks for it
 * in a work item's comments to tell that the item already has a report, so
 * changing the wording makes older reports invisible to that check.
 */
export const REPORT_FOOTER_PHRASE = 'If you want the agent to investigate again';
