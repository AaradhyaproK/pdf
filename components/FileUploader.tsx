'use client';

import Image from 'next/image';
import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, Trash2, ArrowUp, ArrowDown, FolderPlus } from 'lucide-react';

export interface FileItem {
  id: string;
  file: File;
  previewUrl?: string;
}

export interface FileUploaderProps {
  accept: string;
  multiple?: boolean;
  onFilesSelected: (files: FileItem[]) => void;
  files: FileItem[];
  onRemoveFile?: (id: string) => void;
  onReorderFiles?: (reordered: FileItem[]) => void;
  isProcessing?: boolean;
  progressPercent?: number;
  progressStatus?: string;
  title?: string;
  subtitle?: string;
}

export function FileUploader({
  accept,
  multiple = true,
  onFilesSelected,
  files,
  onRemoveFile,
  onReorderFiles,
  isProcessing = false,
  progressPercent = 0,
  progressStatus = '',
  title = 'Drag & Drop files here',
  subtitle = 'or tap to browse files from your device',
}: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (newFiles: File[]) => {
    const fileItems: FileItem[] = newFiles.map((file) => {
      const id = `${file.name}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      let previewUrl: string | undefined = undefined;

      if (file.type.startsWith('image/')) {
        previewUrl = URL.createObjectURL(file);
      }

      return { id, file, previewUrl };
    });

    onFilesSelected(multiple ? [...files, ...fileItems] : fileItems);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (!onReorderFiles) return;
    const newArr = [...files];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newArr.length) return;

    const temp = newArr[index];
    newArr[index] = newArr[targetIdx];
    newArr[targetIdx] = temp;
    onReorderFiles(newArr);
  };

  return (
    <div className="w-full space-y-4">
      {/* Dropzone Container */}
      <div
        role="button"
        tabIndex={0}
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative w-full border-2 border-dashed rounded-[16px] px-4 py-8 sm:py-12 text-center cursor-pointer transition-colors duration-150 flex flex-col items-center justify-center ${
          isDragOver
            ? 'border-blue-600 bg-blue-100'
            : 'border-blue-200 bg-blue-50/50 hover:border-blue-500 hover:bg-blue-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          aria-label={title}
          accept={accept ? `${accept},image/*,.pdf,.png,.jpg,.jpeg,.webp,.heic,.heif,.bmp,.tiff,*` : '*/*'}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="w-14 h-14 rounded-[16px] bg-white shadow-sm flex items-center justify-center mb-4 border border-blue-100">
          <UploadCloud className="w-7 h-7 text-blue-600" aria-hidden="true" />
        </div>

        <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#142440] mb-1 px-2 leading-snug">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-[#4b5563] mb-4 max-w-md px-2 leading-relaxed">
          {subtitle}
        </p>

        <div className="fz-btn-primary w-full sm:w-auto">
          <FolderPlus className="w-4 h-4" aria-hidden="true" />
          <span>{multiple ? 'Choose files' : 'Choose file'}</span>
        </div>
      </div>

      {/* Processing Progress Bar */}
      {isProcessing && (
        <div
          role="status"
          aria-live="polite"
          className="w-full bg-[#eff4fb] rounded-[12px] p-4 border border-[#dfe6f1] space-y-2 transition-all duration-200"
        >
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-[#142440] truncate pr-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#205ded] animate-ping" aria-hidden="true" />
              <span>{progressStatus || 'Processing files locally...'}</span>
            </span>
            <span className="text-[#142440] shrink-0">{progressPercent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="File processing progress"
            className="w-full bg-[#dfe6f1] h-2 rounded-full overflow-hidden"
          >
            <div
              className="bg-blue-600 h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Selected File List / Previews */}
      {files.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5563] flex items-center gap-1.5">
              <span>Selected Files</span>
              <span className="px-2 py-0.5 rounded-full bg-[#eff4fb] text-[#142440] text-[11px] font-semibold border border-[#dfe6f1]">
                {files.length}
              </span>
            </span>
            {multiple && (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="text-xs font-semibold text-[#142440] hover:bg-[#eff4fb] flex items-center gap-1 bg-white px-3 py-1.5 rounded-[8px] border border-[#dfe6f1] transition-colors cursor-pointer"
              >
                <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add More</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 max-h-80 overflow-y-auto pr-0.5">
            {files.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 bg-white border border-[#dfe6f1] rounded-[12px] hover:border-[#142440] transition-colors gap-3"
              >
                  <div className="flex items-center gap-3 min-w-0 pr-1">
                    {/* Sequence Order Number Badge */}
                    <span className="w-6 h-6 rounded-[6px] bg-[#eff4fb] text-[#142440] text-[11px] font-mono font-semibold flex items-center justify-center shrink-0 border border-[#dfe6f1]">
                      #{index + 1}
                    </span>

                    {item.previewUrl ? (
                      <Image unoptimized width={40} height={40}
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="w-10 h-10 rounded-[8px] object-cover bg-[#eff4fb] border border-[#dfe6f1] shrink-0"
                      />
                    ) : item.file.type.includes('pdf') ? (
                      <div className="w-10 h-10 rounded-[8px] bg-[#fdf2f2] text-[#be3a34] flex items-center justify-center shrink-0 border border-[#f5d0ce]">
                        <FileText className="w-5 h-5" aria-hidden="true" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-[8px] bg-[#eff4fb] text-[#142440] flex items-center justify-center shrink-0 border border-[#dfe6f1]">
                        <ImageIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#142440] truncate">
                        {item.file.name}
                      </p>
                      <p className="text-[11px] font-mono text-[#566780]">
                        {(item.file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {onReorderFiles && multiple && files.length > 1 && (
                      <div className="flex items-center gap-1 bg-[#f7f9fd] p-1 rounded-[8px] border border-[#dfe6f1]">
                        <button
                          type="button"
                          onClick={() => moveItem(index, 'up')}
                          disabled={index === 0}
                          className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#566780] hover:text-[#142440] hover:bg-white disabled:opacity-25 transition-all cursor-pointer"
                          title="Move Up"
                          aria-label={`Move ${item.file.name} up`}
                        >
                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(index, 'down')}
                          disabled={index === files.length - 1}
                          className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#566780] hover:text-[#142440] hover:bg-white disabled:opacity-25 transition-all cursor-pointer"
                          title="Move Down"
                          aria-label={`Move ${item.file.name} down`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    {onRemoveFile && (
                      <button
                        type="button"
                        onClick={() => onRemoveFile(item.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-[8px] text-[#566780] hover:text-[#be3a34] hover:bg-[#fdf2f2] border border-transparent hover:border-[#f5d0ce] transition-all cursor-pointer"
                        title="Remove file"
                        aria-label={`Remove ${item.file.name}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
