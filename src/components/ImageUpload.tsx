import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Camera, Upload, X, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ImageUploadProps {
  onImageSelected: (file: File | null) => void;
}

export const ImageUpload = ({ onImageSelected }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string>("");
  const [isCompressing, setIsCompressing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  // Cleanup camera stream when component unmounts or camera closes
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);


  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file",
        description: "Please select an image file.",
        variant: "destructive",
      });
      return;
    }


    setIsCompressing(true);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
      setIsCompressing(false);
    };
    reader.readAsDataURL(file);

    onImageSelected(file);

    toast({
      title: "Image selected!",
      description: "Your image is ready to analyze.",
    });
  };

  const handleRemoveImage = () => {
    setPreview("");
    onImageSelected(null);
  };

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      setIsCameraOpen(true);
      
      // Wait for video element to be available
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      }, 100);
    } catch (error) {
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to take photos.",
        variant: "destructive",
      });
    }
  };

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context?.drawImage(video, 0, 0);

      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });
          const reader = new FileReader();
          reader.onloadend = () => {
            setPreview(reader.result as string);
            onImageSelected(file);
            closeCamera();
            toast({
              title: "Photo captured!",
              description: "Your photo is ready to analyze.",
            });
          };
          reader.readAsDataURL(file);
        }
      }, 'image/jpeg', 0.95);
    }
  };

  const handleCameraClick = () => {
    // Check if device supports camera
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      openCamera();
    } else {
      // Fallback to file input with camera capture for mobile
      document.getElementById('camera-upload')?.click();
    }
  };

  return (
    <div className="space-y-2 sm:space-y-3">
      {!preview ? (
        <div className="space-y-3">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-24 sm:h-28 flex-col gap-2 hover:bg-accent/50 transition-all"
              onClick={() => document.getElementById('file-upload')?.click()}
              disabled={isCompressing}
            >
              <Upload className="h-6 w-6 sm:h-8 sm:w-8" />
              <span className="text-xs sm:text-sm font-medium">Upload Photo</span>
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-24 sm:h-28 flex-col gap-2 hover:bg-accent/50 transition-all"
              onClick={handleCameraClick}
              disabled={isCompressing}
            >
              <Camera className="h-6 w-6 sm:h-8 sm:w-8" />
              <span className="text-xs sm:text-sm font-medium">Take Photo</span>
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative group rounded-xl overflow-hidden border-2 shadow-lg hover:shadow-xl transition-all">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <img 
              src={preview} 
              alt="Food preview" 
              className="w-full h-56 sm:h-64 object-cover"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-3 right-3 shadow-lg hover:scale-110 transition-transform"
              onClick={handleRemoveImage}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="absolute bottom-3 left-3 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium">
              Ready to analyze
            </div>
          </div>
        </div>
      )}

      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
      />
      <input
        id="camera-upload"
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileSelect}
      />

      <Dialog open={isCameraOpen} onOpenChange={(open) => !open && closeCamera()}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Take a Photo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                onClick={closeCamera}
              >
                Cancel
              </Button>
              <Button
                onClick={capturePhoto}
                className="gap-2"
              >
                <Camera className="h-4 w-4" />
                Capture Photo
              </Button>
            </div>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </DialogContent>
      </Dialog>
    </div>
  );
};
