import { SetMetadata } from '@nestjs/common';

export const MONITOR_KEY = 'monitor';
export const Monitor = () => SetMetadata(MONITOR_KEY, true);