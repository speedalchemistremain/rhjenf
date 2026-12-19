// free signals: https://194-242-56-10.sslip.io/m/gh
import type { BotStatus } from '../types/bots';

const STATUS_COLOR_MAP: Record<BotStatus, string> = {
  RUNNING: 'green',
  AWAITING_SIGNAL: 'gold',
  TERMINATED: 'default',
  AWAITING_TERMINATION: 'orange',
  FAILED: 'red',
};

export const resolveBotStatusColor = (status: BotStatus): string => STATUS_COLOR_MAP[status] ?? 'default';
