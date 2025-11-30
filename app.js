const { PDFDocument } = PDFLib;

// State
let pdfFile = null;
let pdfDoc = null;
let totalPages = 0;
let originalFileName = '';

// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const pageCount = document.getElementById('pageCount');
const removeBtn = document.getElementById('removeBtn');
const inputSection = document.getElementById('inputSection');
const pageRange = document.getElementById('pageRange');
const rangeError = document.getElementById('rangeError');
const extractBtn = document.getElementById('extractBtn');
const processing = document.getElementById('processing');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const resetBtn = document.getElementById('resetBtn');
const toast = document.getElementById('toast');

// Event Listeners
uploadBox.addEventListener('click', () => fileInput.click());
uploadBox.addEventListener('dragover', handleDragOver);
uploadBox.addEventListener('drop', handleDrop);
fileInput.addEventListener('change', handleFileSelect);
removeBtn.addEventListener('click', resetApp);
pageRange.addEventListener('input', validatePageRange);
extractBtn.addEventListener('click', extractPages);
resetBtn.addEventListener('click', resetApp);

function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

async function handleFile(file) {
    // Validate file type
    if (file.type !== 'application/pdf') {
        showToast('Please upload a PDF file', 'error');
        return;
    }
    
    // Validate file size (30MB)
    const maxSize = 30 * 1024 * 1024;
    if (file.size > maxSize) {
        showToast('File size exceeds 30MB limit', 'error');
        return;
    }
    
    try {
        pdfFile = file;
        originalFileName = file.name.replace('.pdf', '');
        
        // Load PDF
        const arrayBuffer = await file.arrayBuffer();
        pdfDoc = await PDFDocument.load(arrayBuffer);
        totalPages = pdfDoc.getPageCount();
        
        // Update UI
        uploadBox.style.display = 'none';
        fileInfo.style.display = 'flex';
        fileName.textContent = file.name;
        pageCount.textContent = `${totalPages} page${totalPages !== 1 ? 's' : ''}`;
        inputSection.style.display = 'block';
        
        // Reset input
        pageRange.value = '';
        rangeError.textContent = '';
        extractBtn.disabled = true;
        
    } catch (error) {
        showToast('Failed to load PDF. Please try another file.', 'error');
        console.error(error);
    }
}

function validatePageRange() {
    const input = pageRange.value.trim();
    
    // Clear previous error
    rangeError.textContent = '';
    pageRange.classList.remove('error');
    
    if (!input) {
        extractBtn.disabled = true;
        return;
    }
    
    try {
        const pages = parsePageRange(input);
        
        if (pages.length === 0) {
            throw new Error('No valid pages specified');
        }
        
        // Check for negative numbers
        if (pages.some(p => p < 1)) {
            throw new Error('Page numbers must be positive');
        }
        
        // Check for pages above total count
        if (pages.some(p => p > totalPages)) {
            throw new Error(`Page numbers cannot exceed ${totalPages}`);
        }
        
        extractBtn.disabled = false;
        
    } catch (error) {
        rangeError.textContent = error.message;
        pageRange.classList.add('error');
        extractBtn.disabled = true;
    }
}

function parsePageRange(input) {
    // Remove all spaces
    input = input.replace(/\s+/g, '');
    
    const pages = new Set();
    const parts = input.split(',');
    
    for (const part of parts) {
        if (part.includes('-')) {
            // Range
            const [start, end] = part.split('-').map(n => parseInt(n, 10));
            
            if (isNaN(start) || isNaN(end)) {
                throw new Error('Invalid range format');
            }
            
            if (start > end) {
                throw new Error('Invalid range: start must be less than or equal to end');
            }
            
            for (let i = start; i <= end; i++) {
                pages.add(i);
            }
        } else {
            // Single page
            const page = parseInt(part, 10);
            
            if (isNaN(page)) {
                throw new Error('Invalid page number');
            }
            
            pages.add(page);
        }
    }
    
    // Convert to sorted array
    return Array.from(pages).sort((a, b) => a - b);
}

async function extractPages() {
    const input = pageRange.value.trim();
    
    try {
        const pages = parsePageRange(input);
        
        // Show processing UI
        extractBtn.style.display = 'none';
        processing.style.display = 'block';
        
        // Show progress bar if needed
        let progressTimeout = setTimeout(() => {
            progressBar.style.display = 'block';
        }, 2000);
        
        // Simulate progress
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            if (progress <= 90) {
                progressFill.style.width = progress + '%';
            }
        }, 200);
        
        // Create new PDF with selected pages
        const newPdf = await PDFDocument.create();
        
        for (const pageNum of pages) {
            const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageNum - 1]);
            newPdf.addPage(copiedPage);
        }
        
        // Generate PDF bytes
        const pdfBytes = await newPdf.save();
        
        // Clear timeouts
        clearTimeout(progressTimeout);
        clearInterval(progressInterval);
        progressFill.style.width = '100%';
        
        // Download PDF
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${originalFileName}_pages${pages.join('-')}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Show success
        showToast('PDF extracted successfully!', 'success');
        
        // Show reset button
        processing.style.display = 'none';
        resetBtn.style.display = 'block';
        
    } catch (error) {
        showToast('Failed to extract pages. Please try again.', 'error');
        console.error(error);
        
        // Reset UI
        processing.style.display = 'none';
        extractBtn.style.display = 'block';
    }
}

function resetApp() {
    // Reset state
    pdfFile = null;
    pdfDoc = null;
    totalPages = 0;
    originalFileName = '';
    
    // Reset UI
    fileInput.value = '';
    uploadBox.style.display = 'block';
    fileInfo.style.display = 'none';
    inputSection.style.display = 'none';
    extractBtn.style.display = 'block';
    extractBtn.disabled = true;
    processing.style.display = 'none';
    progressBar.style.display = 'none';
    progressFill.style.width = '0%';
    resetBtn.style.display = 'none';
    pageRange.value = '';
    rangeError.textContent = '';
    pageRange.classList.remove('error');
}

function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
