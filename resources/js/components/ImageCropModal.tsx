import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '@/lib/cropImage';

interface ImageCropModalProps {
    imageSrc: string;
    onCropCompleteAction: (croppedFile: File) => void;
    onClose: () => void;
    aspectRatio?: number;
}

export default function ImageCropModal({
    imageSrc,
    onCropCompleteAction,
    onClose,
    aspectRatio = 16 / 9, // default to banner aspect ratio
}: ImageCropModalProps) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleSave = async () => {
        if (!croppedAreaPixels) return;

        setIsProcessing(true);
        try {
            const croppedImageFile = await getCroppedImg(imageSrc, croppedAreaPixels);
            if (croppedImageFile) {
                onCropCompleteAction(croppedImageFile);
            }
        } catch (e) {
            console.error('Error cropping image:', e);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
            
            <div className="relative z-10 w-full max-w-2xl bg-base-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[80vh] max-h-[800px]">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-base-100">
                    <h2 className="text-base-content font-semibold text-lg">Crop Image</h2>
                    <button
                        onClick={onClose}
                        className="text-base-content/60 hover:text-base-content transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Cropper Container */}
                <div className="relative flex-1 bg-black overflow-hidden">
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={aspectRatio}
                        onCropChange={setCrop}
                        onCropComplete={onCropComplete}
                        onZoomChange={setZoom}
                        classes={{
                            containerClassName: 'h-full w-full',
                        }}
                    />
                </div>

                {/* Footer Controls */}
                <div className="p-6 bg-base-200 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-base-100">
                    <div className="flex items-center w-full sm:w-1/2 gap-4">
                        <svg className="w-5 h-5 text-base-content/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        <input
                            type="range"
                            min={1}
                            max={3}
                            step={0.1}
                            value={zoom}
                            onChange={(e) => setZoom(Number(e.target.value))}
                            className="range range-xs range-primary flex-1"
                        />
                    </div>
                    <div className="flex justify-end gap-3 w-full sm:w-auto">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn btn-ghost"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={isProcessing}
                            className="btn btn-primary"
                        >
                            {isProcessing ? 'Processing...' : 'Apply Crop'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
