export {
  ADSENSE_AD_LABEL,
  ADSENSE_PUBLISHER_ID,
  ADSENSE_SLOT_IDS,
  ADSENSE_SLOT_MAX_WIDTH,
  ADSENSE_SLOT_RESERVED_HEIGHT,
  hasAdUnit,
  type AdSlotType,
} from './ads-config';

export interface AdSlotProps {
  slotType: import('./ads-config').AdSlotType;
  clientAdId?: string;
  className?: string;
  showLabel?: boolean;
}
