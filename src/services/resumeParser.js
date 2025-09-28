import * as pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

class ResumeParser {
  async parseFile(file) {
    try {
      let text = '';
      
      if (file.type === 'application/pdf') {
        text = await this.parsePDF(file);
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        text = await this.parseDOCX(file);
      } else {
        throw new Error('Unsupported file type. Please upload PDF or DOCX files only.');
      }
      
      const extractedInfo = this.extractContactInfo(text);
      return {
        text,
        ...extractedInfo
      };
    } catch (error) {
      console.error('Error parsing resume:', error);
      throw new Error('Failed to parse resume. Please ensure the file is not corrupted.');
    }
  }

  async parsePDF(file) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const data = await pdfParse(arrayBuffer);
      return data.text;
    } catch (error) {
      console.error('PDF parsing error:', error);
      throw new Error('Failed to parse PDF file');
    }
  }

  async parseDOCX(file) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    } catch (error) {
      console.error('DOCX parsing error:', error);
      throw new Error('Failed to parse DOCX file');
    }
  }

  extractContactInfo(text) {
    const info = {
      name: '',
      email: '',
      phone: ''
    };

    // Extract email
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const emailMatches = text.match(emailRegex);
    if (emailMatches && emailMatches.length > 0) {
      info.email = emailMatches[0];
    }

    // Extract phone number (various formats)
    const phoneRegex = /(?:\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})|(\+\d{1,3}[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9})/g;
    const phoneMatches = text.match(phoneRegex);
    if (phoneMatches && phoneMatches.length > 0) {
      // Clean up phone number
      info.phone = phoneMatches[0].replace(/[^\d+]/g, '');
      if (info.phone.length > 10 && !info.phone.startsWith('+')) {
        info.phone = '+1' + info.phone;
      }
    }

    // Extract name (heuristic approach)
    info.name = this.extractName(text);

    return info;
  }

  extractName(text) {
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // Common patterns for names
    const namePatterns = [
      // First few lines often contain name
      /^[A-Z][a-z]+ [A-Z][a-z]+$/,
      /^[A-Z][a-z]+ [A-Z]\. [A-Z][a-z]+$/,
      /^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+$/
    ];

    // Check first 5 lines for name patterns
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      
      // Skip lines that are obviously not names
      if (line.includes('@') || line.includes('http') || line.includes('www') || 
          line.includes('Resume') || line.includes('CV') || 
          /^\d/.test(line) || line.length > 50) {
        continue;
      }

      for (const pattern of namePatterns) {
        if (pattern.test(line)) {
          return line;
        }
      }
      
      // If no pattern matches, check if it looks like a name (2-3 words, proper case)
      const words = line.split(' ').filter(word => word.length > 1);
      if (words.length >= 2 && words.length <= 3 && 
          words.every(word => /^[A-Z][a-z]+$/.test(word))) {
        return line;
      }
    }

    // Fallback: return first line that looks like it could be a name
    for (const line of lines.slice(0, 3)) {
      if (line.length > 5 && line.length < 40 && 
          /^[A-Za-z\s]+$/.test(line) && 
          !line.toLowerCase().includes('resume') &&
          !line.toLowerCase().includes('cv')) {
        return line;
      }
    }

    return '';
  }

  validateExtractedInfo(info) {
    const missing = [];
    
    if (!info.name || info.name.trim().length === 0) {
      missing.push('name');
    }
    
    if (!info.email || !this.isValidEmail(info.email)) {
      missing.push('email');
    }
    
    if (!info.phone || info.phone.length < 10) {
      missing.push('phone');
    }

    return {
      isValid: missing.length === 0,
      missing,
      info
    };
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    // Remove all non-digit characters except +
    const cleaned = phone.replace(/[^\d+]/g, '');
    return cleaned.length >= 10;
  }

  formatPhone(phone) {
    // Remove all non-digit characters except +
    const cleaned = phone.replace(/[^\d+]/g, '');
    
    if (cleaned.length === 10) {
      return `+1${cleaned}`;
    } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+${cleaned}`;
    } else if (cleaned.startsWith('+')) {
      return cleaned;
    }
    
    return phone;
  }
}

export default new ResumeParser();
