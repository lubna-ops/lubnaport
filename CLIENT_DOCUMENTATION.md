# Portfolio Management System - Client Documentation

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Admin Panel Overview](#admin-panel-overview)
4. [Managing Your Profile](#managing-your-profile)
5. [Managing Skills](#managing-skills)
6. [Managing Experience](#managing-experience)
7. [Managing Projects](#managing-projects)
8. [Managing Education](#managing-education)
9. [Managing Contact Information](#managing-contact-information)
10. [Best Practices & Tips](#best-practices--tips)

---

## Introduction

### What is This Project?

This is a **professional portfolio management system** designed specifically for BIM/Structural Engineering professionals. It provides:

- **A stunning public-facing portfolio website** showcasing your professional work, experience, and skills
- **A powerful admin panel** allowing you to manage all content without any coding knowledge
- **Responsive design** that works perfectly on desktop, tablet, and mobile devices
- **High-performance optimizations** ensuring fast loading times for your visitors

### Key Features

- ✅ **Visual Content Management**: Upload and crop images for your profile and projects
- ✅ **Document Management**: Upload PDF specifications and technical documents
- ✅ **Drag-and-Drop Project Ordering**: Organize projects by priority
- ✅ **Secure Authentication**: Admin access protected by secure login
- ✅ **Real-time Updates**: Changes appear immediately after saving
- ✅ **Automatic Image Optimization**: All images are processed for optimal web performance

---

## Getting Started

### Accessing the Admin Panel

1. Navigate to your portfolio website
2. Add `/admin` to the URL (e.g., `yourwebsite.com/admin`)
3. Enter your email and password
4. Click **"AUTHORIZE_ACCESS"**

### Important Login Notes

- Keep your login credentials secure
- Use a strong, unique password
- If you forget your password, contact your technical administrator

---

## Admin Panel Overview

The admin panel is divided into **6 main sections**, accessed via the sidebar navigation:

| Section | Purpose |
|---------|---------|
| **Profile** | Manage your personal information, bio, profile picture, and resume |
| **Skills** | Add/remove technical skills and competencies |
| **Experience** | Document your professional work history |
| **Projects** | Showcase your engineering projects with images and specifications |
| **Education** | List your academic credentials |
| **Contact** | Update your contact information and professional links |

### Navigation

- **Desktop**: Click any section in the left sidebar
- **Mobile**: Tap the menu icon (☰) in the top-left corner to access sections
- **Saving Changes**: Always click **"SAVE_CHANGES"** button (top-right) after making edits

---

## Managing Your Profile

### What You Can Update

1. **Name**: Your full professional name
2. **Title**: Your professional title (e.g., "BIM Specialist | Structural Engineer")
3. **Bio**: A brief professional summary (2-3 sentences recommended)
4. **Profile Picture**: Your professional headshot
5. **Resume**: Your up-to-date CV/Resume (PDF format)

### Step-by-Step: Updating Profile Picture

1. Navigate to the **Profile** section
2. Locate the **"Profile_Snapshot"** field
3. Click the **"UPLOAD"** button
4. Select an image from your computer (JPG, PNG supported)
5. **Crop the image**:
   - Drag the corners of the crop box to adjust the frame
   - Move the crop box to reposition
   - Click **"APPLY_CROP"** when satisfied
6. The cropped image will appear in the preview
7. Click **"SAVE_CHANGES"** at the top to finalize

### Step-by-Step: Uploading Resume

1. Navigate to the **Profile** section
2. Scroll to the **"Accredited_Resume_Document"** field
3. Click the **"PDF"** button
4. Select your resume PDF file
5. Wait for the upload to complete (you'll see the filename appear)
6. Click **"SAVE_CHANGES"** to finalize

### Deleting Profile Picture or Resume

- Look for the **"PURGE"** button next to the current file
- Click it to remove the existing file
- Upload a new file or leave it empty
- Click **"SAVE_CHANGES"**

---

## Managing Skills

### What This Section Does

This section displays your technical competencies as a grid of skill cards on your public portfolio.

### Adding a New Skill

1. Navigate to the **Skills** section
2. Click the **"ADD_SKILL"** button (top-right)
3. A new skill entry will appear
4. Type the skill name in the input field
5. Click **"SAVE_CHANGES"**

### Removing a Skill

1. Find the skill you want to remove
2. Click the red **trash icon** (🗑️) on that skill card
3. The skill will be removed immediately
4. Click **"SAVE_CHANGES"**

### Reordering Skills

- Skills are displayed in the order they appear in the admin panel
- To change the order, you'll need to delete and re-add skills in your desired sequence

---

## Managing Experience

### What This Section Does

Documents your professional work history in a timeline format on your portfolio.

### Adding Work Experience

1. Navigate to the **Experience** section
2. Click **"LOG_POSITION"** button
3. Fill in the following fields:
   - **Strategic_Role_Title**: Your job title
   - **Organization_Entity**: Company/organization name
   - **Mission_Description**: Your responsibilities and achievements (2-4 sentences)
   - **Hire_Period_Start**: Start date (e.g., "JAN 2020")
   - **Mission_Complete_Date**: End date or "PRESENT" if current

### Editing Experience

1. Click on any field to edit its content
2. Type your changes
3. Click **"SAVE_CHANGES"**

### Removing Work Experience

1. Click the red **trash icon** (🗑️) on the experience card
2. Click **"SAVE_CHANGES"**

---

## Managing Projects

This is the most comprehensive section, allowing you to showcase your engineering work with rich media.

### Understanding Project Components

Each project can include:
- **Project Name**: The official project title
- **Project Code**: A unique identifier (e.g., "CIV-LUB-001")
- **Primary Image**: Main project blueprint/photo
- **Role**: Your specific role in the project
- **LOD Level**: Level of Development/Detail
- **Description**: Technical analysis and project overview
- **Image Gallery**: Multiple additional project images (each with custom names)
- **PDF Documents**: Technical specifications and documentation

### Adding a New Project

1. Navigate to the **Projects** section
2. Click **"CATALOG_NEW_ITEM"** button
3. A new blank project card will appear

### Uploading Project Images

#### Primary Blueprint Capture

1. Locate **"Primary_Blueprint_Capture"** field
2. Click **"UPLOAD"** button
3. Select an image file
4. **Crop the image**:
   - Adjust the crop frame to your desired view
   - Click **"APPLY_CROP"**
5. (Optional) Add a custom name in the **"Metadata_Label"** field
6. Click **"SAVE_CHANGES"**

#### Extended Visual Gallery

1. Scroll to **"Extended_Visual_Gallery"** section
2. Click **"ADD_ASSET"** button
3. Select an image file
4. Crop and apply as above
5. Add a descriptive name for each image (e.g., "North Elevation View")
6. Repeat for additional gallery images
7. Click **"SAVE_CHANGES"**

#### Deleting Images

- Click the **"PURGE"** button below any image preview
- The image will be queued for deletion
- Click **"SAVE_CHANGES"** to permanently remove

### Uploading Technical Documents (PDFs)

1. Scroll to **"Technical_Specifications (PDF)"** section
2. Click **"UPLOAD_SPEC"** button
3. Select a PDF file from your computer
4. The filename will appear automatically
5. (Optional) Add a custom document name in the **"Metadata_Label"** field
   - If you don't add a custom name, the filename will be displayed
6. Click **"SAVE_CHANGES"**

### Reordering Projects

Projects can be reordered using **drag-and-drop**:

1. Hover over the **vertical grip icon** (≡) at the top-left of any project card
2. Click and **hold** the grip handle
3. **Drag** the project card up or down to your desired position
4. **Release** to drop it in place
5. The new order will be reflected on your public portfolio
6. Click **"SAVE_CHANGES"** to finalize

**Important**: Only drag from the grip handle (≡) icon. Clicking elsewhere on the card will not activate drag mode.

### Removing a Project

1. Click the red **trash icon** (🗑️) at the top-right of the project card
2. Confirm you want to delete (the card will disappear)
3. Click **"SAVE_CHANGES"**

---

## Managing Education

### What This Section Does

Lists your academic qualifications and certifications.

### Adding Education

1. Navigate to the **Education** section
2. Click **"LOG_ACCREDITATION"** button
3. Fill in the fields:
   - **Auth_Credential_Degree**: Your degree/certification
   - **Certified_Institution**: University/institution name
   - **Conferral_Calendar_Year**: Graduation year

### Editing/Removing Education

- Click any field to edit
- Click the red **trash icon** (🗑️) to remove an entry
- Click **"SAVE_CHANGES"**

---

## Managing Contact Information

### What This Section Does

Updates your public contact details displayed on the portfolio.

### Editable Fields

1. **Identity_Auth_Email**: Your professional email address
2. **Voice_Link_Protocol**: Your phone number
3. **Geographic_Base_Site**: Your location/city
4. **Digital_Relay_LinkedIn**: Your LinkedIn profile URL

### Updating Contact Info

1. Navigate to the **Contact** section
2. Click any field and type your new information
3. Click **"SAVE_CHANGES"**

---

## Best Practices & Tips

### Image Guidelines

✅ **DO:**
- Use high-quality, professional images (minimum 1200px wide)
- Ensure good lighting and clarity
- Use landscape orientation for project images
- Crop images to remove unnecessary elements

❌ **DON'T:**
- Upload extremely large files (keep under 5MB for faster loading)
- Use blurry or low-resolution images
- Include sensitive project information without permission

### PDF Document Guidelines

✅ **DO:**
- Keep PDF files under 10MB for faster loading
- Use descriptive custom names (e.g., "Foundation Plan Analysis")
- Ensure PDFs are not password-protected
- Compress large PDFs before uploading

❌ **DON'T:**
- Upload confidential documents without authorization
- Use excessively long filenames

### Content Writing Tips

**For Descriptions:**
- Keep project descriptions between 100-200 words
- Focus on your role and technical contributions
- Use professional engineering terminology
- Highlight measurable outcomes when possible

**For Titles/Names:**
- Use clear, professional language
- Avoid excessive acronyms without context
- Be consistent with capitalization style

### Saving Your Work

⚠️ **CRITICAL REMINDER:**
- Always click **"SAVE_CHANGES"** after making edits
- Changes are NOT automatically saved
- If you navigate away without saving, your changes will be lost
- Wait for the success notification before closing the browser

### Performance Optimization

The system automatically optimizes:
- Image file sizes for web delivery
- API response caching for faster loading
- Lazy loading of off-screen content

**You don't need to do anything special** - just upload your content and the system handles optimization!

### Security Recommendations

🔒 **Protect Your Admin Access:**
- Never share your admin login credentials
- Log out when using shared computers
- Use a strong, unique password
- Change your password periodically

### Getting Help

If you encounter any issues:
1. Try logging out and logging back in
2. Clear your browser cache
3. Try a different browser (Chrome, Firefox, Safari recommended)
4. Contact your technical administrator for support

---

## Quick Reference: Common Tasks

| Task | Steps |
|------|-------|
| **Update profile picture** | Profile → Upload → Crop → Save |
| **Add a skill** | Skills → Add Skill → Type name → Save |
| **Upload project image** | Projects → Upload → Crop → Add name → Save |
| **Upload PDF document** | Projects → Upload Spec → Choose file → Add name → Save |
| **Reorder projects** | Projects → Drag grip handle → Drop → Save |
| **Change contact email** | Contact → Click field → Type new email → Save |
| **Update resume** | Profile → Upload PDF → Select file → Save |

---

## System Requirements

**Recommended Browsers:**
- Google Chrome (latest version)
- Mozilla Firefox (latest version)
- Safari (latest version)
- Microsoft Edge (latest version)

**Internet Connection:**
- Stable broadband connection recommended for uploading media
- Minimum 2 Mbps upload speed for optimal performance

**File Format Support:**
- **Images**: JPG, PNG, WEBP
- **Documents**: PDF only

---

## Conclusion

This portfolio management system is designed to give you complete control over your professional online presence without requiring any technical knowledge. By following this guide, you can effectively showcase your engineering expertise, keep your portfolio up-to-date, and maintain a professional digital presence.

Remember: **Always save your changes** after editing!

For technical support or feature requests, contact your system administrator.

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**System:** Engineering Portfolio Management Platform
