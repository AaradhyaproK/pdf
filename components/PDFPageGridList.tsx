'use client';

import { useState } from 'react';
import {
  LayoutGrid,
  List,
  CheckCircle2,
  Square,
  RotateCw,
  Maximize2,
  ArrowLeft,
  ArrowRight,
  Trash2,
  Eye,
  Scissors,
} from 'lucide-react';
import { FullPageViewerModal, PageItem } from './FullPageViewerModal';

export interface PDFPageGridListProps {
  pages: PageItem[];
  selectedPages?: number[];
  onToggleSelectPage?: (pageNumber: number) => void;
  onSelectAll?: () => void;
  onSelectOdd?: () => void;
  onSelectEven?: () => void;
  onClearSelection?: () => void;
  onRotatePage?: (index: number) => void;
  onMovePage?: (index: number, direction: 'left' | 'right') => void;
  onDeletePage?: (index: number) => void;
  rangeStr?: string;
  onRangeStrChange?: (val: string) => void;
  selectable?: boolean;
  reorderable?: boolean;
  deletable?: boolean;
  showPreviewModal?: boolean;
  title?: string;
}

export function PDFPageGridList({
  pages,
  selectedPages = [],
  onToggleSelectPage,
  onSelectAll,
  onSelectOdd,
  onSelectEven,
  onClearSelection,
  onRotatePage,
  onMovePage,
  onDeletePage,
  rangeStr,
  onRangeStrChange,
  selectable = true,
  reorderable = false,
  deletable = false,
  showPreviewModal = true,
  title = 'Document Pages',
}: PDFPageGridListProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [viewerModalIndex, setViewerModalIndex] = useState<number | null>(null);

  if (pages.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Quick Filters & View Switcher */}
      <div className="p-4 sm:p-5 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-sm sm:text-base font-medium text-[#242322] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c93b35]" />
              <span>{title} ({pages.length} Pages)</span>
            </h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Click thumbnail zoom button for full page preview. Adjust rotation and page order seamlessly.
            </p>
          </div>

          {/* Right Toolbar Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Range String Input (if enabled) */}
            {onRangeStrChange && rangeStr !== undefined && (
              <div className="flex items-center gap-1.5 flex-1 md:flex-initial">
                <input
                  type="text"
                  value={rangeStr}
                  onChange={(e) => onRangeStrChange(e.target.value)}
                  placeholder="e.g. 1, 3-5"
                  className="px-3 py-1.5 rounded-[8px] bg-[#faf9f7] border border-[#e6e3dd] text-xs font-mono font-medium text-[#242322] focus:bg-white focus:border-[#242322] outline-none w-28 sm:w-36 transition-all"
                />
              </div>
            )}

            {/* View Mode Toggle */}
            <div className="flex items-center p-1 bg-[#f5f4f1] rounded-[10px] border border-[#e6e3dd]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-[6px] text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#242322] border border-[#e6e3dd]'
                    : 'text-[#5c5955] hover:text-[#242322]'
                }`}
                title="Grid Card View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-[6px] text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-[#242322] border border-[#e6e3dd]'
                    : 'text-[#5c5955] hover:text-[#242322]'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Selection Quick Pills */}
        {selectable && (onSelectAll || onSelectOdd || onSelectEven || onClearSelection) && (
          <div className="pt-2.5 border-t border-[#e6e3dd] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {onSelectAll && (
                <button
                  type="button"
                  onClick={onSelectAll}
                  className="px-2.5 py-1 rounded-[6px] bg-[#242322] hover:bg-[#141413] text-white text-[11px] font-medium transition-colors cursor-pointer"
                >
                  Select All ({pages.length})
                </button>
              )}
              {onSelectOdd && (
                <button
                  type="button"
                  onClick={onSelectOdd}
                  className="px-2.5 py-1 rounded-[6px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] text-[11px] font-medium border border-[#e6e3dd] transition-colors cursor-pointer"
                >
                  Odd Pages
                </button>
              )}
              {onSelectEven && (
                <button
                  type="button"
                  onClick={onSelectEven}
                  className="px-2.5 py-1 rounded-[6px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] text-[11px] font-medium border border-[#e6e3dd] transition-colors cursor-pointer"
                >
                  Even Pages
                </button>
              )}
              {onClearSelection && (
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="px-2.5 py-1 rounded-[6px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#474542] text-[11px] font-medium border border-[#e6e3dd] transition-colors cursor-pointer"
                >
                  Clear Selection
                </button>
              )}
            </div>

            <span className="text-[11px] font-mono font-medium text-[#b8322c] bg-[#fdf2f2] px-2.5 py-1 rounded-[6px] border border-[#f5d0ce] shrink-0">
              {selectedPages.length} of {pages.length} Selected
            </span>
          </div>
        )}
      </div>

      {/* Main Pages Rendering Container */}
      {viewMode === 'grid' ? (
        /* GRID VIEW (2 cols mobile, 3-4 cols desktop) */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-h-[640px] overflow-y-auto p-1 scrollbar-thin">
          {pages.map((p, idx) => {
            const isSelected = selectedPages.includes(p.pageNumber);
            const rot = p.rotation || 0;
            const isRotated90or270 = rot === 90 || rot === 270;

            return (
              <div
                key={idx}
                className={`relative group rounded-[12px] p-2.5 flex flex-col items-center justify-between border transition-all duration-150 select-none ${
                  isSelected
                    ? 'border-2 border-[#242322] bg-[#f5f4f1]'
                    : 'border border-[#e6e3dd] bg-white hover:border-[#242322]'
                }`}
              >
                {/* Header Row: Page Number Badge & Selection Checkbox */}
                <div className="w-full flex items-center justify-between px-1 mb-1">
                  <span
                    className={`px-2 py-0.5 rounded-[5px] text-[10px] font-mono font-semibold border ${
                      isSelected
                        ? 'bg-[#c93b35] text-white border-[#c93b35]'
                        : 'bg-[#242322] text-white border-[#242322]'
                    }`}
                  >
                    #{p.pageNumber}
                  </span>

                  {selectable && onToggleSelectPage && (
                    <button
                      type="button"
                      onClick={() => onToggleSelectPage(p.pageNumber)}
                      className="cursor-pointer"
                      title={isSelected ? 'Deselect Page' : 'Select Page'}
                    >
                      {isSelected ? (
                        <CheckCircle2 className="w-5 h-5 text-[#242322] fill-[#f5f4f1]" />
                      ) : (
                        <Square className="w-5 h-5 text-[#b6b1a9] hover:text-[#242322]" />
                      )}
                    </button>
                  )}
                </div>

                {/* Page Thumbnail Image Viewport Container */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Preview page ${p.pageNumber}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setViewerModalIndex(idx);
                    }
                  }}
                  onClick={() => setViewerModalIndex(idx)}
                  className="relative w-full h-44 sm:h-56 flex items-center justify-center overflow-hidden rounded-[8px] bg-[#faf9f7] p-1.5 border border-[#e6e3dd] cursor-pointer group-hover:border-[#242322] transition-colors my-1"
                >
                  <img
                    src={p.dataUrl}
                    alt={`Page ${p.pageNumber}`}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    style={{
                      transform: `rotate(${rot}deg)`,
                      maxHeight: isRotated90or270 ? '80%' : '100%',
                      maxWidth: isRotated90or270 ? '80%' : '100%',
                    }}
                  />

                  {/* Zoom Preview Button overlay on hover */}
                  <div className="absolute inset-0 bg-[#242322]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 rounded-[8px] bg-white text-[#242322] font-medium text-xs shadow-lg flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#b8322c]" />
                      <span>Full View</span>
                    </span>
                  </div>
                </div>

                {/* Footer Action Buttons Bar */}
                <div className="flex items-center justify-between w-full pt-2 border-t border-[#e6e3dd] gap-1 text-[10px]">
                  {reorderable && onMovePage && (
                    <button
                      type="button"
                      onClick={() => onMovePage(idx, 'left')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-[6px] text-[#474542] hover:bg-[#f5f4f1] disabled:opacity-20 transition-all cursor-pointer"
                      title="Move Left"
                      aria-label={`Move page ${p.pageNumber} left`}
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {onRotatePage && (
                    <button
                      type="button"
                      onClick={() => onRotatePage(idx)}
                      className="px-2 py-1 rounded-[6px] text-[#242322] hover:bg-[#f5f4f1] font-mono font-medium flex items-center gap-1 transition-all cursor-pointer"
                      title="Rotate 90° Clockwise"
                      aria-label={`Rotate page ${p.pageNumber} 90 degrees clockwise`}
                    >
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      <span>{rot}°</span>
                    </button>
                  )}
                  {showPreviewModal && (
                    <button
                      type="button"
                      onClick={() => setViewerModalIndex(idx)}
                      className="p-1.5 rounded-[6px] text-[#474542] hover:bg-[#f5f4f1] transition-all cursor-pointer"
                      title="Zoom Full Page"
                      aria-label={`Zoom full page ${p.pageNumber}`}
                    >
                      <Eye className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
                    </button>
                  )}

                  {deletable && onDeletePage && (
                    <button
                      type="button"
                      onClick={() => onDeletePage(idx)}
                      className="p-1.5 rounded-[6px] text-[#b8322c] hover:bg-[#fdf2f2] transition-all cursor-pointer"
                      title="Delete Page"
                      aria-label={`Delete page ${p.pageNumber}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {reorderable && onMovePage && (
                    <button
                      type="button"
                      onClick={() => onMovePage(idx, 'right')}
                      disabled={idx === pages.length - 1}
                      className="p-1.5 rounded-[6px] text-[#474542] hover:bg-[#f5f4f1] disabled:opacity-20 transition-all cursor-pointer"
                      title="Move Right"
                      aria-label={`Move page ${p.pageNumber} right`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* LIST VIEW (Detailed Row list) */
        <div className="space-y-2 max-h-[640px] overflow-y-auto pr-0.5 scrollbar-thin">
          {pages.map((p, idx) => {
            const isSelected = selectedPages.includes(p.pageNumber);
            const rot = p.rotation || 0;

            return (
              <div
                key={idx}
                className={`p-3 rounded-[12px] bg-white border flex items-center justify-between gap-4 transition-all ${
                  isSelected ? 'border-2 border-[#242322] bg-[#f5f4f1]' : 'border-[#e6e3dd]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {selectable && onToggleSelectPage && (
                    <button
                      type="button"
                      aria-label={`Select page ${p.pageNumber}`}
                      aria-pressed={isSelected}
                      onClick={() => onToggleSelectPage(p.pageNumber)}
                      className="cursor-pointer shrink-0"
                    >
                      {isSelected ? (
                        <CheckCircle2 className="w-5 h-5 text-[#242322] fill-[#f5f4f1]" aria-hidden="true" />
                      ) : (
                        <Square className="w-5 h-5 text-[#b6b1a9] hover:text-[#242322]" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  {/* Row Thumbnail */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Preview page ${p.pageNumber}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setViewerModalIndex(idx);
                      }
                    }}
                    onClick={() => setViewerModalIndex(idx)}
                    className="w-12 h-16 rounded-[8px] bg-[#faf9f7] border border-[#e6e3dd] overflow-hidden flex items-center justify-center p-0.5 cursor-pointer shrink-0 hover:border-[#242322]"
                  >
                    <img
                      src={p.dataUrl}
                      alt={`Page ${p.pageNumber}`}
                      className="max-h-full max-w-full object-contain"
                      style={{ transform: `rotate(${rot}deg)` }}
                    />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-xs font-medium text-[#242322] flex items-center gap-2">
                      <span>Page {p.pageNumber}</span>
                      {rot > 0 && (
                        <span className="text-[10px] font-mono text-[#b8322c] bg-[#fdf2f2] px-1.5 py-0.5 rounded-[5px] border border-[#f5d0ce]">
                          {rot}° Rotated
                        </span>
                      )}
                    </h4>
                    <p className="text-[10px] text-[#5c5955] font-mono truncate">
                      Document Page #{p.pageNumber}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {showPreviewModal && (
                    <button
                      type="button"
                      onClick={() => setViewerModalIndex(idx)}
                      className="px-2.5 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] text-xs font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#b8322c]" />
                      <span className="hidden sm:inline">Zoom</span>
                    </button>
                  )}

                  {onRotatePage && (
                    <button
                      type="button"
                      onClick={() => onRotatePage(idx)}
                      className="p-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] transition-colors cursor-pointer"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-4 h-4 text-[#242322]" />
                    </button>
                  )}

                  {deletable && onDeletePage && (
                    <button
                      type="button"
                      onClick={() => onDeletePage(idx)}
                      className="p-1.5 rounded-[8px] bg-[#fdf2f2] hover:bg-[#fbe5e4] text-[#b8322c] transition-colors cursor-pointer"
                      title="Delete Page"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Page Viewer Modal */}
      {viewerModalIndex !== null && (
        <FullPageViewerModal
          isOpen={viewerModalIndex !== null}
          onClose={() => setViewerModalIndex(null)}
          pages={pages}
          initialPageIndex={viewerModalIndex}
          selectedPages={selectedPages}
          onToggleSelectPage={onToggleSelectPage}
          onRotatePage={onRotatePage}
          title={title}
        />
      )}
    </div>
  );
}
