import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertCmsContentSchema, insertCmsMediaSchema, type CmsContent, type CmsMedia } from "@shared/schema";
import { Resend } from "resend";
import { setupAuth } from "./auth";
import multer from "multer";
import FormData from "form-data";
import fs from "fs";
import path from "path";
import { z } from "zod";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Configure multer for file uploads (in-memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max file size
  },
  fileFilter: (_req, file, cb) => {
    // Only accept audio files
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Samo audio fajlovi (MP3, WAV, etc.) su dozvoljeni'));
    }
  },
});

// Configure multer for CMS media uploads (disk storage for images)
const multerUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      const uploadDir = path.join(process.cwd(), 'attached_assets', 'temp');
      fs.mkdirSync(uploadDir, { recursive: true });
      cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  }),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max for images
  },
  fileFilter: (_req, file, cb) => {
    // Only accept image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Samo slike su dozvoljene'));
    }
  },
});

// HTML escape funkcija za bezbednost
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Upload file to Ufile.io (30-day auto-deletion for guest uploads)
async function uploadToUfileIO(fileBuffer: Buffer, originalFilename: string): Promise<string> {
  const formData = new FormData();
  
  // Create a readable stream from buffer
  formData.append('file', fileBuffer, {
    filename: originalFilename,
    contentType: 'audio/mpeg',
  });
  
  try {
    const response = await fetch('https://ufile.io/v1/upload', {
      method: 'POST',
      body: formData as any,
      headers: formData.getHeaders(),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ufile.io upload failed: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json() as {
      url?: string;
      destination?: string;
      error?: string;
    };
    
    if (data.error) {
      throw new Error(`Ufile.io error: ${data.error}`);
    }
    
    // Return the public URL
    return data.url || data.destination || '';
  } catch (error: any) {
    console.error('Ufile.io upload error:', error);
    throw new Error(`Upload failed: ${error.message}`);
  }
}

// Middleware to check if user is admin
function requireAdmin(req: any, res: any, next: any) {
  if (!req.isAuthenticated()) {
    return res.sendStatus(401);
  }
  
  if (req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Samo administratori mogu pristupiti ovoj funkcionalnosti" });
  }
  
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes: /api/register, /api/login, /api/logout, /api/user
  setupAuth(app);

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // Šalji email notifikaciju
      if (resend) {
        try {
          await resend.emails.send({
            from: 'Studio LeFlow <onboarding@resend.dev>',
            to: 'leflowbusiness@gmail.com',
            subject: `Novi upit - ${escapeHtml(validatedData.service)}`,
            html: `
              <h2>Novi upit sa Studio LeFlow sajta</h2>
              <p><strong>Usluga:</strong> ${escapeHtml(validatedData.service)}</p>
              <p><strong>Ime:</strong> ${escapeHtml(validatedData.name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(validatedData.email)}</p>
              <p><strong>Telefon:</strong> ${escapeHtml(validatedData.phone)}</p>
              ${validatedData.preferredDate ? `<p><strong>Željeni termin:</strong> ${escapeHtml(validatedData.preferredDate)}</p>` : ''}
              <p><strong>Poruka:</strong></p>
              <p>${escapeHtml(validatedData.message).replace(/\n/g, '<br>')}</p>
              <hr>
              <p style="color: #666; font-size: 12px;">Poslato automatski sa Studio LeFlow sajta</p>
            `
          });
        } catch (emailError) {
          console.error("Greška pri slanju email-a:", emailError);
          // Nastavi sa odgovorom čak i ako email ne uspe
        }
      } else {
        console.warn("RESEND_API_KEY nije konfigurisan - email neće biti poslat");
      }
      
      res.json(submission);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Validacija nije uspela", details: error.errors });
      } else {
        res.status(500).json({ error: "Greška na serveru" });
      }
    }
  });

  app.get("/api/contact", async (_req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // ==================== GIVEAWAY API ROUTES ====================
  
  // Accept terms of service
  app.post("/api/user/accept-terms", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.acceptTerms(req.user!.id);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Get giveaway settings
  app.get("/api/giveaway/settings", async (_req, res) => {
    try {
      const settings = await storage.getGiveawaySettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Get all projects
  app.get("/api/giveaway/projects", async (_req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Upload a project with MP3 file (Ufile.io integration with 30-day auto-deletion)
  app.post("/api/giveaway/projects", upload.single('mp3File'), async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    // SECURITY: Enforce terms acceptance on server side
    if (!req.user!.termsAccepted) {
      return res.status(403).json({ error: "Morate prihvatiti pravila pre učešća u giveaway-u" });
    }
    
    try {
      // Check if file was uploaded
      if (!req.file) {
        return res.status(400).json({ error: "MP3 fajl je obavezan" });
      }
      
      // Check if user has already uploaded this month
      const currentMonth = new Date().toISOString().substring(0, 7); // "2025-01"
      const userProjects = await storage.getUserProjectsForMonth(req.user!.id, currentMonth);
      
      if (userProjects.length > 0) {
        return res.status(400).json({ error: "Već ste uploadovali projekat ovog meseca. Možete uploadovati samo 1 projekat mesečno." });
      }
      
      // Upload file to Ufile.io (30-day auto-deletion)
      const mp3Url = await uploadToUfileIO(req.file.buffer, req.file.originalname);
      
      if (!mp3Url) {
        return res.status(500).json({ error: "Upload na Ufile.io nije uspeo" });
      }
      
      // Parse and validate project data from request body
      const { insertProjectSchema } = await import("@shared/schema");
      const validatedData = insertProjectSchema.parse({
        title: req.body.title,
        description: req.body.description || '',
        genre: req.body.genre,
        mp3Url, // Use the URL returned from Ufile.io
      });
      
      const project = await storage.createProject({
        ...validatedData,
        userId: req.user!.id,
        currentMonth,
      });
      
      res.status(201).json(project);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Validacija nije uspela", details: error.errors });
      } else {
        console.error("Project upload error:", error);
        res.status(500).json({ error: error.message || "Greška na serveru" });
      }
    }
  });

  // Vote on a project
  app.post("/api/giveaway/vote", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    // SECURITY: Enforce terms acceptance on server side
    if (!req.user!.termsAccepted) {
      return res.status(403).json({ error: "Morate prihvatiti pravila pre glasanja" });
    }
    
    try {
      const { projectId } = req.body;
      
      if (!projectId || typeof projectId !== "number") {
        return res.status(400).json({ error: "ID projekta je obavezan" });
      }
      
      // SECURITY: Get IP address, but don't trust x-forwarded-for blindly in production
      // In Replit environment, use the actual socket address as primary source
      const ipAddress = req.socket.remoteAddress || 'unknown';
      
      // PREFLIGHT CHECK: Prevent duplicate votes at application level
      const userAlreadyVoted = await storage.hasUserVoted(req.user!.id, projectId);
      if (userAlreadyVoted) {
        return res.status(400).json({ error: "Već ste glasali za ovaj projekat" });
      }
      
      const ipAlreadyVoted = await storage.hasIpVoted(ipAddress, projectId);
      if (ipAlreadyVoted) {
        return res.status(400).json({ error: "Sa ove IP adrese je već glasano za ovaj projekat" });
      }
      
      await storage.createVote({
        userId: req.user!.id,
        projectId,
        ipAddress,
      });
      
      res.sendStatus(200);
    } catch (error: any) {
      // Check for unique constraint violation (duplicate vote) - backup protection
      if (error.code === '23505') {
        return res.status(400).json({ error: "Već ste glasali za ovaj projekat" });
      }
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Get comments for a project
  app.get("/api/giveaway/projects/:id/comments", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ error: "Nevažeći ID projekta" });
      }
      
      const comments = await storage.getProjectComments(projectId);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Add a comment to a project
  app.post("/api/giveaway/comments", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    // SECURITY: Enforce terms acceptance on server side
    if (!req.user!.termsAccepted) {
      return res.status(403).json({ error: "Morate prihvatiti pravila pre komentarisanja" });
    }
    
    try {
      const { insertCommentSchema } = await import("@shared/schema");
      const validatedData = insertCommentSchema.parse(req.body);
      
      const comment = await storage.createComment({
        ...validatedData,
        userId: req.user!.id,
      });
      
      res.status(201).json(comment);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Validacija nije uspela", details: error.errors });
      } else {
        res.status(500).json({ error: "Greška na serveru" });
      }
    }
  });

  // ==================== ADMIN API ROUTES ====================
  
  // Get dashboard statistics
  app.get("/api/admin/stats", requireAdmin, async (_req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Get all users
  app.get("/api/admin/users", requireAdmin, async (_req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Ban a user
  app.post("/api/admin/users/:id/ban", requireAdmin, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      if (isNaN(userId)) {
        return res.status(400).json({ error: "Nevažeći ID korisnika" });
      }
      
      await storage.banUser(userId);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Unban a user
  app.post("/api/admin/users/:id/unban", requireAdmin, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      if (isNaN(userId)) {
        return res.status(400).json({ error: "Nevažeći ID korisnika" });
      }
      
      await storage.unbanUser(userId);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Toggle admin role
  app.post("/api/admin/users/:id/toggle-admin", requireAdmin, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      if (isNaN(userId)) {
        return res.status(400).json({ error: "Nevažeći ID korisnika" });
      }
      
      // Don't allow removing your own admin role
      if (userId === req.user!.id) {
        return res.status(400).json({ error: "Ne možete ukloniti sebi admin privilegije" });
      }
      
      await storage.toggleAdminRole(userId);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Delete a project
  app.delete("/api/admin/projects/:id", requireAdmin, async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ error: "Nevažeći ID projekta" });
      }
      
      await storage.deleteProject(projectId);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Get all comments
  app.get("/api/admin/comments", requireAdmin, async (_req, res) => {
    try {
      const comments = await storage.getAllComments();
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Delete a comment
  app.delete("/api/admin/comments/:id", requireAdmin, async (req, res) => {
    try {
      const commentId = parseInt(req.params.id);
      if (isNaN(commentId)) {
        return res.status(400).json({ error: "Nevažeći ID komentara" });
      }
      
      await storage.deleteComment(commentId);
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // Toggle giveaway active status
  app.post("/api/admin/giveaway/toggle", requireAdmin, async (req, res) => {
    try {
      const { isActive } = req.body;
      
      if (typeof isActive !== 'boolean') {
        return res.status(400).json({ error: "isActive mora biti boolean" });
      }
      
      await storage.setSetting('giveaway_active', isActive.toString());
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // ==================== CMS API ROUTES ====================

  // GET /api/cms/content?page=home - PUBLIC (for Home/Team pages to read content)
  app.get("/api/cms/content", async (req, res) => {
    try {
      const page = req.query.page as string | undefined;
      const content = await storage.listCmsContent(page);
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // POST /api/cms/content - batch upsert multiple content entries
  app.post("/api/cms/content", requireAdmin, async (req, res) => {
    try {
      const schema = z.array(insertCmsContentSchema);
      const validated = schema.parse(req.body);
      
      const results = [];
      for (const item of validated) {
        const result = await storage.upsertCmsContent(item);
        results.push(result);
      }
      res.json(results);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Validacija nije uspela", details: error.errors });
      } else {
        res.status(500).json({ error: "Greška na serveru" });
      }
    }
  });

  // GET /api/cms/media?page=home - PUBLIC (for frontend to read media paths)
  app.get("/api/cms/media", async (req, res) => {
    try {
      const page = req.query.page as string | undefined;
      const media = await storage.listCmsMedia(page);
      res.json(media);
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  // POST /api/cms/media - upload image and save to database
  app.post("/api/cms/media", requireAdmin, multerUpload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      // Validacija metadata iz req.body
      const metadata = insertCmsMediaSchema.omit({ filePath: true }).parse({
        page: req.body.page,
        section: req.body.section,
        assetKey: req.body.assetKey,
      });

      // Create CMS directory if doesn't exist
      const cmsDir = path.join(process.cwd(), "attached_assets", "cms", metadata.page);
      await fs.promises.mkdir(cmsDir, { recursive: true });

      // Generate filename: page-section-assetKey-timestamp.ext
      const ext = path.extname(req.file.originalname);
      const filename = `${metadata.page}-${metadata.section}-${metadata.assetKey}-${Date.now()}${ext}`;
      const filePath = `attached_assets/cms/${metadata.page}/${filename}`;
      const fullPath = path.join(process.cwd(), filePath);

      // Move uploaded file to CMS directory
      await fs.promises.rename(req.file.path, fullPath);

      // Save to database
      const mediaEntry = await storage.upsertCmsMedia({
        ...metadata,
        filePath,
      });

      res.json(mediaEntry);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Validacija nije uspela", details: error.errors });
      } else {
        res.status(500).json({ error: "Greška na serveru" });
      }
    }
  });

  // DELETE /api/cms/media/:id
  app.delete("/api/cms/media/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Nevažeći ID" });
      }
      await storage.deleteCmsMedia(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Greška na serveru" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
