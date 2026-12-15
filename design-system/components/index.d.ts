import type * as React from 'react';

/** Actions */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = coral, the one thing this view is for; dark = ink (Pause, Match); soft = sand (default); link = coral underlined text */
  variant?: 'primary' | 'dark' | 'soft' | 'link';
  /** md 10/14px padding; roomy 11/15px (item actions); lg 12/18px at 15px (dialog close); bar 44px tall, weight 800 (setup, forms) */
  size?: 'md' | 'roomy' | 'lg' | 'bar';
  /** Renders an <a> instead of a <button>. */
  href?: string;
  target?: string;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface FloatButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** A single glyph such as ?, ⛶ or ◎. Give aria-label too. */
  children?: React.ReactNode;
  /** With badge, renders the wide passport button: a coral badge glyph (✉) and a count. */
  badge?: React.ReactNode;
  count?: React.ReactNode;
}
export declare function FloatButton(props: FloatButtonProps): React.ReactElement;

export interface RidePillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The label, such as "Ride my career". */
  children: React.ReactNode;
  /** Quiet span after the label, such as "2012 to now". */
  span?: React.ReactNode;
}
export declare function RidePill(props: RidePillProps): React.ReactElement;

export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** sm 30px (sheets), md 34px (panels), lg 40px (ride card). 44px on touch. */
  size?: 'sm' | 'md' | 'lg';
}
export declare function CloseButton(props: CloseButtonProps): React.ReactElement;

/** Navigation */
export interface NavItem { label: React.ReactNode; onClick?: () => void; href?: string; target?: string; /** Glyph-only item (☾, ⚙): give ariaLabel. */ icon?: boolean; ariaLabel?: string }
export interface NavBarProps { items: NavItem[]; label?: string; className?: string }
export declare function NavBar(props: NavBarProps): React.ReactElement;

export interface SegmentedOption { value: string; label?: React.ReactNode; /** Chosen state in coral instead of ink (Ride). */ tone?: 'coral' }
export interface SegmentedProps {
  options: Array<string | SegmentedOption>;
  value: string;
  onChange?: (value: string) => void;
  /** Inset form on a sand track (Time of day in Settings). Default is the floating mode bar. */
  inset?: boolean;
  label?: string;
}
export declare function Segmented(props: SegmentedProps): React.ReactElement;

/** Labels */
export interface ChipProps extends React.HTMLAttributes<HTMLElement> {
  /** sand (default) on paper; paper on a sand card; ask (roomier, suggestions); outline (industries); gain (sky, prefixed "+ "); choice (44px setup option) */
  tone?: 'sand' | 'paper' | 'ask' | 'outline' | 'gain' | 'choice';
  /** For tone choice: the picked option, drawn in ink. */
  selected?: boolean;
  /** With onClick renders a <button>, with href an <a>, else a <span>. */
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
}
export declare function Chip(props: ChipProps): React.ReactElement;

export interface StampProps { children: React.ReactNode; className?: string }
/** "Stamped · Bengaluru · 2016": tilted outline label. */
export declare function Stamp(props: StampProps): React.ReactElement;
/** Round postmark on the back of a postcard: city and year. */
export declare function Postmark(props: StampProps): React.ReactElement;
/** Dashed postage stamp: the place name in its own script. */
export declare function Postage(props: StampProps): React.ReactElement;

/** Surfaces */
export interface PanelProps { kicker: React.ReactNode; title?: React.ReactNode; lede?: React.ReactNode; onClose?: () => void; children?: React.ReactNode; className?: string; style?: React.CSSProperties }
export declare function Panel(props: PanelProps): React.ReactElement;
export interface SheetProps { title: React.ReactNode; onClose?: () => void; children?: React.ReactNode; className?: string }
/** The 300px Settings sheet. */
export declare function Sheet(props: SheetProps): React.ReactElement;

export interface CardProps { num?: React.ReactNode; title?: React.ReactNode; meta?: React.ReactNode; text?: React.ReactNode; /** 17px title (principles) instead of 19px (stops). */ small?: boolean; children?: React.ReactNode; className?: string }
export declare function Card(props: CardProps): React.ReactElement;

export interface StatProps { value: React.ReactNode; label: React.ReactNode }
export declare function Stat(props: StatProps): React.ReactElement;
export interface StatGridProps { stats: StatProps[] }
/** Four stats in a row. */
export declare function StatGrid(props: StatGridProps): React.ReactElement;

export interface DialogProps { title?: React.ReactNode; open?: boolean; onClose?: () => void; /** 560px setup dialog over the stronger scrim. */ wide?: boolean; strong?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
export declare function Dialog(props: DialogProps): React.ReactElement | null;

/** Story */
export interface Chapter { when: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; gain?: React.ReactNode; chips?: Array<string | { label: string; onClick?: () => void }> }
export interface TimelineProps { chapters: Chapter[] }
export declare function Timeline(props: TimelineProps): React.ReactElement;

export interface AccordionItem { name: React.ReactNode; desc?: React.ReactNode; num?: React.ReactNode }
export interface AccordionProps { items: AccordionItem[] }
/** Numbered project list; rows with desc open and close. */
export declare function Accordion(props: AccordionProps): React.ReactElement;

export interface GalleryTileProps { src: string; alt?: string; title: React.ReactNode; sub?: React.ReactNode; href?: string; onClick?: () => void; className?: string }
export declare function GalleryTile(props: GalleryTileProps): React.ReactElement;
export interface ScreenshotProps { src: string; caption?: string }
/** 190×206 screenshot with caption, in a horizontal scroller (.w-shots). */
export declare function Screenshot(props: ScreenshotProps): React.ReactElement;

export interface AboutHeaderProps { photo?: string; name?: string; greeting: React.ReactNode; role: React.ReactNode }
export declare function AboutHeader(props: AboutHeaderProps): React.ReactElement;

/** Inputs */
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  as?: 'input' | 'textarea' | 'select';
  options?: Array<string | { value: string; label: string }>;
}
export declare function Field(props: FieldProps): React.ReactElement;

export interface ToggleProps { label: React.ReactNode; sub?: React.ReactNode; on: boolean; onChange?: (on: boolean) => void }
export declare function Toggle(props: ToggleProps): React.ReactElement;

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; value: number; /** Default "%". */ suffix?: string }
export declare function Slider(props: SliderProps): React.ReactElement;

export interface SwatchProps { color: string; selected?: boolean; onClick?: () => void; 'aria-label'?: string }
export declare function Swatch(props: SwatchProps): React.ReactElement;

export interface AskMessage { text: string; me?: boolean }
export interface AskBoxProps { messages: AskMessage[]; suggestions?: string[]; busy?: boolean; onSend?: (question: string) => void; placeholder?: string }
export declare function AskBox(props: AskBoxProps): React.ReactElement;

/** World */
export interface NameTagProps { name: React.ReactNode; city: React.ReactNode; /** Coral-deep bits after the city: weather, local time. */ highlights?: React.ReactNode[] }
export declare function NameTag(props: NameTagProps): React.ReactElement;

export interface MapPinProps {
  /** pin (a job, numbered) or postcard (a place). */
  kind?: 'pin' | 'postcard';
  glyph?: React.ReactNode;
  stamped?: boolean;
  /** Hover label above the pin, with an optional coral hint (✓ or ?). */
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** lg = the 40px pin heading an opened work item (no button). */
  size?: 'md' | 'lg';
  onClick?: () => void;
  'aria-label'?: string;
}
export declare function MapPin(props: MapPinProps): React.ReactElement;

export interface SpeechBubbleProps { children: React.ReactNode }
export declare function SpeechBubble(props: SpeechBubbleProps): React.ReactElement;

export interface PostcardProps {
  side?: 'front' | 'back';
  city?: React.ReactNode; photo?: string; alt?: string;
  story?: string; postmark?: React.ReactNode; glyph?: React.ReactNode; to?: React.ReactNode; from?: React.ReactNode;
}
export declare function Postcard(props: PostcardProps): React.ReactElement;

export interface PassportCellProps { code: React.ReactNode; city: React.ReactNode; stamped?: boolean; title?: React.ReactNode; sub?: React.ReactNode; onClick?: () => void }
export declare function PassportCell(props: PassportCellProps): React.ReactElement;

export interface MeterProps { total: number; done: number; /** dots = the thin ride/setup progress; default = the passport meter. */ variant?: 'bar' | 'dots'; /** dots only: show the next dot as current. */ current?: boolean }
export declare function Meter(props: MeterProps): React.ReactElement;

export interface RideCardProps { year: React.ReactNode; title: React.ReactNode; sub?: React.ReactNode; lede?: React.ReactNode; total: number; done: number; onClose?: () => void; /** Action buttons. */ children?: React.ReactNode }
export declare function RideCard(props: RideCardProps): React.ReactElement;

export interface LoadingChipProps { children?: React.ReactNode; progress?: React.ReactNode }
export declare function LoadingChip(props: LoadingChipProps): React.ReactElement;

declare global {
  interface Window {
    World: {
      Button: typeof Button; FloatButton: typeof FloatButton; RidePill: typeof RidePill; CloseButton: typeof CloseButton;
      NavBar: typeof NavBar; Segmented: typeof Segmented; Chip: typeof Chip; Stamp: typeof Stamp; Postmark: typeof Postmark; Postage: typeof Postage;
      Panel: typeof Panel; Sheet: typeof Sheet; Card: typeof Card; Stat: typeof Stat; StatGrid: typeof StatGrid; Dialog: typeof Dialog;
      Timeline: typeof Timeline; Accordion: typeof Accordion; GalleryTile: typeof GalleryTile; Screenshot: typeof Screenshot; AboutHeader: typeof AboutHeader;
      Field: typeof Field; Toggle: typeof Toggle; Slider: typeof Slider; Swatch: typeof Swatch; AskBox: typeof AskBox;
      NameTag: typeof NameTag; MapPin: typeof MapPin; SpeechBubble: typeof SpeechBubble; Postcard: typeof Postcard; PassportCell: typeof PassportCell;
      Meter: typeof Meter; RideCard: typeof RideCard; LoadingChip: typeof LoadingChip;
    };
  }
}
