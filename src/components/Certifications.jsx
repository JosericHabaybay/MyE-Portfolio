import React, { useEffect, useMemo, useRef, useState } from 'react';

const Certifications = () => {
  // Function to convert PDF link to displayable image URL
  const getPdfImageUrl = (pdfUrl) => {
    if (!pdfUrl || pdfUrl === '#') return '';
    
    // If it's already an image URL, return as is
    if (pdfUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      return pdfUrl;
    }
    
    // If it's a Google Drive PDF link, convert to viewer format
    if (pdfUrl.includes('drive.google.com')) {
      const fileIdMatch = pdfUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch) {
        const fileId = fileIdMatch[1];
        // Use Google Drive viewer to display as image (thumbnail)
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
      }
    }
    
    // For other PDFs, use Mozilla's PDF.js viewer or convert to image
    // Using a service to convert PDF first page to image
    if (pdfUrl.includes('.pdf') || pdfUrl.startsWith('file://')) {
      // For local files or direct PDFs, we'll use an iframe approach
      return pdfUrl;
    }
    
    return pdfUrl;
  };

  // Function to get download URL for Google Drive PDFs
  const getDownloadUrl = (pdfUrl) => {
    if (!pdfUrl || pdfUrl === '#') return '#';
    
    if (pdfUrl.includes('drive.google.com')) {
      const fileIdMatch = pdfUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch) {
        const fileId = fileIdMatch[1];
        return `https://drive.google.com/uc?export=download&id=${fileId}`;
      }
    }
    
    return pdfUrl;
  };

  const certs = useMemo(
    () => [
      { 
        name: 'Java Basic Certificate', 
        pdf: 'https://drive.google.com/file/d/1Oxh2X9zzDYjcqOfjMYNq2ejTPvn5LkWZ/view?usp=drive_link'
      },
      { 
        name: 'JavaScript Basic Certificate', 
        pdf: 'https://drive.google.com/file/d/1jWDrZXcZyyb8DvDko99Lnj-RESXCLLjV/view?usp=sharing'
      },
      { 
        name: 'React Basic Certificate', 
        pdf: 'https://drive.google.com/file/d/1Hu6T8BCV2PduzGnUvOwS7W1iPJFfT3qz/view?usp=sharing'
      },
      { 
        name: 'SQL Basic Certificate', 
        pdf: 'https://drive.google.com/file/d/1YNoCcIZ7g7dWvAZzijSg9be5k-lgTTyc/view?usp=sharing'
      },
      { 
        name: 'CSS Certificate', 
        pdf: 'https://drive.google.com/file/d/14Mzj_u9ebTAvJJgaTBPHi5w9wm1G_9xi/view?usp=sharing'
      },
      { 
        name: 'C# Certificate', 
        pdf: 'https://drive.google.com/file/d/1utjUEyi8xPIvMoSnnzPp6WqcygiEdBHV/view?usp=sharing'
      },
      {
        name: 'OJT Certificate of Completion',
        pdf: 'https://drive.google.com/file/d/1iUTamUhM076bwFjnBkeodYXTfSxA7H0M/view?usp=sharing'
      }
    ],
    []
  );

  const railRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToIdx = (idx) => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll('.cert-card'));
    const card = cards[idx];
    if (!card) return;
    rail.scrollTo({
      left: card.offsetLeft - 16,
      behavior: 'smooth'
    });
    setActiveIdx(idx);
  };

  const onPrev = () => scrollToIdx((activeIdx - 1 + certs.length) % certs.length);
  const onNext = () => scrollToIdx((activeIdx + 1) % certs.length);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const onScroll = () => {
      const cards = Array.from(rail.querySelectorAll('.cert-card'));
      if (!cards.length) return;
      const center = rail.scrollLeft + rail.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      setActiveIdx(best);
    };

    rail.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => rail.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Certifications & Trainings</h2>
        <div className="certifications-content">
          <div className="cert-carousel">
            <button className="cert-nav cert-nav-left" type="button" onClick={onPrev} aria-label="Previous certificate">
              <i className="fas fa-chevron-left"></i>
            </button>

            <div className="cert-rail" ref={railRef}>
              {certs.map((c, idx) => (
                <article
                  key={`${c.name}-${idx}`}
                  className={`cert-card ${idx === activeIdx ? 'is-active' : ''}`}
                >
                  <div className="cert-card-bg"></div>
                  <div className="cert-card-body">
                    <h3 className="cert-name">{c.name}</h3>
                    <div className="cert-image-wrapper">
                      {c.pdf && c.pdf.startsWith('file://') ? (
                        <div className="cert-pdf-placeholder">
                          <i className="fas fa-file-pdf"></i>
                          <p>Upload PDF to Google Drive and update link</p>
                          <small>Local files cannot be displayed in browser</small>
                        </div>
                      ) : c.pdf && c.pdf.includes('drive.google.com') ? (
                        <img 
                          src={getPdfImageUrl(c.pdf)} 
                          alt={c.name}
                          className="cert-image"
                          onError={(e) => {
                            // Fallback to iframe if image fails
                            e.target.style.display = 'none';
                            const iframe = document.createElement('iframe');
                            iframe.src = c.pdf.replace('/view', '/preview');
                            iframe.className = 'cert-pdf-iframe';
                            e.target.parentElement.appendChild(iframe);
                          }}
                        />
                      ) : c.pdf ? (
                        <iframe
                          src={`${c.pdf}#toolbar=0&navpanes=0&scrollbar=0`}
                          className="cert-pdf-iframe"
                          title={c.name}
                        />
                      ) : (
                        <div className="cert-pdf-placeholder">
                          <i className="fas fa-file-pdf"></i>
                          <p>No certificate file</p>
                        </div>
                      )}
                    </div>
                    <div className="cert-actions">
                      <a 
                        href={c.pdf && c.pdf.includes('drive.google.com') ? c.pdf.replace('/view', '/preview') : c.pdf} 
                        className="cert-btn cert-btn-view"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (c.pdf && c.pdf.startsWith('file://')) {
                            e.preventDefault();
                            alert('Please upload PDF to Google Drive and update the link');
                          }
                        }}
                      >
                        <i className="fas fa-eye"></i>
                        View PDF
                      </a>
                      <a 
                        href={getDownloadUrl(c.pdf)} 
                        className="cert-btn cert-btn-download"
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (c.pdf && c.pdf.startsWith('file://')) {
                            e.preventDefault();
                            alert('Please upload PDF to Google Drive and update the link');
                          }
                        }}
                      >
                        <i className="fas fa-download"></i>
                        Download PDF
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <button className="cert-nav cert-nav-right" type="button" onClick={onNext} aria-label="Next certificate">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          <div className="cert-dots" role="tablist" aria-label="Certificate selector">
            {certs.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`cert-dot ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => scrollToIdx(idx)}
                aria-label={`Go to certificate ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
