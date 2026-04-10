import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, CheckCircle, RefreshCw, Zap } from 'lucide-react';

const CameraStream = ({ onCapture, onClear }) => {
  const [stream, setStream] = useState(null);
  const [preview, setPreview] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Please allow camera access to use this feature.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      const imageData = canvasRef.current.toDataURL('image/jpeg');
      setPreview(imageData);
      onCapture(imageData);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const clearPhoto = () => {
    setPreview(null);
    onClear();
  };

  useEffect(() => {
    return () => stopCamera();
  }, [stream]);

  return (
    <div style={styles.container} className="animate-fade">
      {!preview ? (
        <div style={styles.viewfinder}>
          {!stream ? (
            <div style={styles.placeholder} onClick={startCamera}>
              <div style={styles.iconCircle}>
                <Camera size={24} color="#10B981" />
              </div>
              <p style={styles.text}>Open Live Camera</p>
              <p style={styles.subtext}>Snap a photo for instant material detection</p>
            </div>
          ) : (
            <>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                style={styles.video} 
              />
              <div style={styles.controls}>
                <button onClick={stopCamera} style={styles.controlBtn}>
                  <X size={20} />
                </button>
                <div style={styles.shutterContainer} onClick={capturePhoto}>
                  <div style={styles.shutterInner} />
                </div>
                <div style={{width: '40px'}} /> {/* Spacer */}
              </div>
            </>
          )}
        </div>
      ) : (
        <div style={styles.previewContainer}>
          <img src={preview} alt="Captured Waste" style={styles.preview} />
          <button onClick={clearPhoto} style={styles.closeBtn}>
            <X size={16} />
          </button>
          <div style={styles.statusBadge}>
            <Zap size={14} /> Material Identified
          </div>
        </div>
      )}
      <canvas ref={canvasRef} style={{display: 'none'}} />
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    marginBottom: '1.5rem',
  },
  viewfinder: {
    width: '100%',
    height: '350px',
    background: '#111',
    borderRadius: '24px',
    overflow: 'hidden',
    position: 'relative',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  placeholder: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  iconCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '100%',
    background: 'rgba(16, 185, 129, 0.1)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '1px solid rgba(16, 185, 129, 0.2)',
  },
  text: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#fff',
  },
  subtext: {
    fontSize: '0.85rem',
    color: '#6B7280',
    maxWidth: '220px',
    textAlign: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  controls: {
    position: 'absolute',
    bottom: '24px',
    left: '0',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 32px',
  },
  controlBtn: {
    width: '40px',
    height: '40px',
    borderRadius: '100%',
    background: 'rgba(0, 0, 0, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterContainer: {
    width: '64px',
    height: '64px',
    borderRadius: '100%',
    border: '3px solid #fff',
    padding: '4px',
    cursor: 'pointer',
  },
  shutterInner: {
    width: '100%',
    height: '100%',
    background: '#fff',
    borderRadius: '100%',
  },
  previewContainer: {
    position: 'relative',
    width: '100%',
    height: '350px',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  preview: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  closeBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '32px',
    height: '32px',
    borderRadius: '100%',
    background: 'rgba(5, 5, 5, 0.6)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    padding: '6px 12px',
    background: 'rgba(16, 185, 129, 0.9)',
    color: '#000',
    borderRadius: '100px',
    fontSize: '0.75rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  }
};

export default CameraStream;
