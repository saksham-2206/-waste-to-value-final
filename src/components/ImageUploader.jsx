import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle, Image as ImageIcon } from 'lucide-react';

const ImageUploader = ({ onUpload, onClear }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      onUpload(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setPreview(null);
    onClear();
  };

  return (
    <div style={styles.container} className="animate-fade">
      {!preview ? (
        <div 
          style={{...styles.dropZone, ...(dragActive ? styles.dropZoneActive : {})}}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <input 
            ref={inputRef}
            type="file" 
            accept="image/*" 
            onChange={handleChange}
            style={{display: 'none'}}
          />
          <div style={styles.iconCircle}>
            <Upload size={24} color={dragActive ? "#10B981" : "#9CA3AF"} />
          </div>
          <p style={styles.text}>Drag & drop waste photo or <span>Browse files</span></p>
          <p style={styles.subtext}>JPG, PNG up to 10MB</p>
        </div>
      ) : (
        <div style={styles.previewContainer}>
          <img src={preview} alt="Waste Preview" style={styles.preview} />
          <button onClick={clearImage} style={styles.closeBtn}>
            <X size={16} />
          </button>
          <div style={styles.statusBadge}>
            <CheckCircle size={14} /> Ready for Scanning
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    marginBottom: '1.5rem',
  },
  dropZone: {
    border: '2px dashed rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    padding: '3rem 2rem',
    textAlign: 'center',
    cursor: 'pointer',
    background: 'rgba(255, 255, 255, 0.02)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  dropZoneActive: {
    borderColor: 'var(--primary)',
    background: 'rgba(16, 185, 129, 0.05)',
  },
  iconCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '100%',
    background: 'rgba(255, 255, 255, 0.05)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '8px',
  },
  text: {
    fontSize: '1rem',
    color: '#9CA3AF',
    '& span': {
      color: 'var(--primary)',
      fontWeight: '600',
    }
  },
  subtext: {
    fontSize: '0.8rem',
    color: '#4B5563',
  },
  previewContainer: {
    position: 'relative',
    width: '100%',
    height: '240px',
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
    transition: 'var(--transition)',
    '&:hover': {
      background: '#EF4444',
    }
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

export default ImageUploader;
