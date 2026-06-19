document.addEventListener('DOMContentLoaded', () => {
    const uploadCard = document.getElementById('upload-card');
    const fileInput = document.getElementById('file-input');
    const uploadForm = document.getElementById('upload-form');
    const statusText = document.getElementById('status-text');

    if (uploadCard && fileInput) {
        uploadCard.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                statusText.innerHTML = `<strong>Selected File:</strong> ${fileName}`;
                statusText.style.color = 'var(--accent)';
            }
        });

        // Drag and drop support
        uploadCard.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadCard.style.borderColor = 'var(--accent)';
            uploadCard.style.background = '#f0f7ff';
        });

        uploadCard.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadCard.style.borderColor = 'var(--border)';
            uploadCard.style.background = 'var(--bg-main)';
        });

        uploadCard.addEventListener('drop', (e) => {
            e.preventDefault();
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                const fileName = files[0].name;
                statusText.innerHTML = `<strong>Selected File:</strong> ${fileName}`;
                statusText.style.color = 'var(--accent)';
            }
        });

        // Prevent button click from opening file picker
        const predictBtn = uploadForm.querySelector('button');
        if (predictBtn) {
            predictBtn.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    }

    // Smooth Scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Prediction Status Animation
    const predictionBadge = document.querySelector('.prediction-badge');
    if (predictionBadge) {
        predictionBadge.style.opacity = '0';
        predictionBadge.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            predictionBadge.style.transition = 'all 0.5s ease';
            predictionBadge.style.opacity = '1';
            predictionBadge.style.transform = 'translateY(0)';
        }, 300);
    }
});
