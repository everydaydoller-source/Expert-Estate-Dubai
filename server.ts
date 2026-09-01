import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { db } from './server/db';
import { authMiddleware, requireAdmin, generateToken, AuthenticatedRequest } from './server/auth';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 1. AUTH ROUTES
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = bcrypt.compareSync(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const { passwordHash: _, ...safeUser } = user;
    const token = generateToken(safeUser);
    res.json({ token, user: safeUser });
  });

  app.get('/api/auth/me', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: req.user });
  });

  app.get('/api/auth/users', authMiddleware, requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const users = db.getUsers();
    res.json(users);
  });

  app.post('/api/auth/users', authMiddleware, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const { name, email, role, password } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Missing required user fields' });
    }
    const existing = db.findUserByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    const user = db.createUser(name, email, role, password);
    res.status(201).json(user);
  });

  app.delete('/api/auth/users/:id', authMiddleware, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const success = db.deleteUser(req.params.id);
    if (!success) {
      return res.status(400).json({ error: 'Cannot delete the last remaining user' });
    }
    res.json({ success: true, message: 'User removed' });
  });

  app.post('/api/auth/users/:id/reset-password', authMiddleware, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    const success = db.resetUserPassword(req.params.id, newPassword);
    if (!success) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, message: 'Password reset successfully' });
  });

  // 2. PROPERTIES ROUTES
  app.get('/api/properties', (req: Request, res: Response) => {
    const { community, developer, type, status, minPrice, maxPrice, featured, search } = req.query;
    const properties = db.getProperties({
      community: community as string,
      developer: developer as string,
      type: type as string,
      status: status as string,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      featured: featured === 'true' ? true : undefined,
      search: search as string
    });
    res.json(properties);
  });

  app.get('/api/properties/:slug', (req: Request, res: Response) => {
    const property = db.getPropertyBySlug(req.params.slug) || db.getPropertyById(req.params.slug);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    res.json(property);
  });

  app.post('/api/properties', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    try {
      const propData = req.body;
      if (!propData.title || !propData.price || !propData.community || !propData.developer) {
        return res.status(400).json({ error: 'Title, price, community, and developer are required' });
      }
      if (!propData.slug) {
        propData.slug = propData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      const created = db.createProperty(propData);
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: 'Failed to create property' });
    }
  });

  app.put('/api/properties/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.updateProperty(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Property not found' });
    }
    res.json(updated);
  });

  app.delete('/api/properties/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const deleted = db.deleteProperty(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Property not found' });
    }
    res.json({ success: true, message: 'Property deleted' });
  });

  // 3. COMMUNITIES ROUTES
  app.get('/api/communities', (_req: Request, res: Response) => {
    const communities = db.getCommunities();
    res.json(communities);
  });

  app.get('/api/communities/:slug', (req: Request, res: Response) => {
    const community = db.getCommunityBySlug(req.params.slug);
    if (!community) {
      return res.status(404).json({ error: 'Community not found' });
    }
    const properties = db.getProperties({ community: community.slug });
    res.json({ ...community, properties });
  });

  app.post('/api/communities', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const commData = req.body;
    if (!commData.name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!commData.slug) {
      commData.slug = commData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    const created = db.createCommunity(commData);
    res.status(201).json(created);
  });

  app.put('/api/communities/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.updateCommunity(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Community not found' });
    }
    res.json(updated);
  });

  app.delete('/api/communities/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const deleted = db.deleteCommunity(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Community not found' });
    }
    res.json({ success: true, message: 'Community deleted' });
  });

  // 4. DEVELOPERS ROUTES
  app.get('/api/developers', (_req: Request, res: Response) => {
    const developers = db.getDevelopers();
    res.json(developers);
  });

  app.get('/api/developers/:slug', (req: Request, res: Response) => {
    const developer = db.getDeveloperBySlug(req.params.slug);
    if (!developer) {
      return res.status(404).json({ error: 'Developer not found' });
    }
    const properties = db.getProperties({ developer: developer.slug });
    res.json({ ...developer, properties });
  });

  app.post('/api/developers', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const devData = req.body;
    if (!devData.name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!devData.slug) {
      devData.slug = devData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    const created = db.createDeveloper(devData);
    res.status(201).json(created);
  });

  app.put('/api/developers/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.updateDeveloper(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Developer not found' });
    }
    res.json(updated);
  });

  app.delete('/api/developers/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const deleted = db.deleteDeveloper(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Developer not found' });
    }
    res.json({ success: true, message: 'Developer deleted' });
  });

  // 5. BLOG ROUTES
  app.get('/api/blog', (req: Request, res: Response) => {
    const { category, status } = req.query;
    const posts = db.getBlogPosts(category as string, status as string || 'Published');
    res.json(posts);
  });

  app.get('/api/blog/admin/all', authMiddleware, (_req: AuthenticatedRequest, res: Response) => {
    const posts = db.getBlogPosts();
    res.json(posts);
  });

  app.get('/api/blog/:slug', (req: Request, res: Response) => {
    const post = db.getBlogPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json(post);
  });

  app.post('/api/blog', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const postData = req.body;
    if (!postData.title || !postData.content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    if (!postData.slug) {
      postData.slug = postData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    const created = db.createBlogPost(postData);
    res.status(201).json(created);
  });

  app.put('/api/blog/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.updateBlogPost(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json(updated);
  });

  app.delete('/api/blog/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const deleted = db.deleteBlogPost(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json({ success: true, message: 'Blog post deleted' });
  });

  // 6. LEADS ENGINE ROUTES
  app.get('/api/leads', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const { status, source, search } = req.query;
    const leads = db.getLeads({
      status: status as string,
      source: source as string,
      search: search as string
    });
    res.json(leads);
  });

  app.post('/api/leads', (req: Request, res: Response) => {
    const { name, email, phone, countryCode, interestedIn, budget, message, source, propertySlug, propertyTitle } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone number are required' });
    }

    const lead = db.createLead({
      name,
      email,
      countryCode: countryCode || '+971',
      phone,
      interestedIn: interestedIn || 'Off-Plan',
      budget: budget || 'AED 2M - 5M',
      message: message || '',
      source: source || 'Website Public Form',
      propertySlug,
      propertyTitle
    });

    // Generate WhatsApp pre-filled direct redirect URL
    const settings = db.getSettings();
    const cleanWhatsapp = (settings.whatsapp || '+971508927722').replace(/[^0-9]/g, '');
    const greeting = encodeURIComponent(
      `Hello Luxury Dubai Estate Team, I just submitted an inquiry for ${propertyTitle ? propertyTitle : 'Dubai Real Estate'}. My name is ${name}. Please share brochures and payment plans.`
    );
    const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${greeting}`;

    console.log(`[NEW LEAD CAPTURED]: ${lead.name} | ${lead.countryCode} ${lead.phone} | ${lead.email} | Source: ${lead.source}`);

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. A senior Dubai luxury property advisor will contact you within 15 minutes.',
      leadId: lead.id,
      whatsappUrl
    });
  });

  app.patch('/api/leads/:id/status', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const { status } = req.body;
    if (!status || !['New', 'Contacted', 'Qualified', 'Lost'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = db.updateLeadStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(updated);
  });

  app.post('/api/leads/:id/notes', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const { note } = req.body;
    if (!note || !note.trim()) {
      return res.status(400).json({ error: 'Note text required' });
    }
    const updated = db.addLeadNote(req.params.id, note.trim(), req.user?.name || 'Admin');
    if (!updated) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(updated);
  });

  app.delete('/api/leads/:id', authMiddleware, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const deleted = db.deleteLead(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json({ success: true, message: 'Lead deleted' });
  });

  app.get('/api/leads/export/csv', authMiddleware, requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const leads = db.getLeads();
    let csv = 'ID,Name,Email,Country Code,Phone,Interested In,Budget,Source,Property,Status,Date,Notes Count\n';
    
    leads.forEach(l => {
      const cleanMsg = (l.message || '').replace(/"/g, '""');
      const prop = (l.propertyTitle || '').replace(/"/g, '""');
      const cleanSource = (l.source || '').replace(/"/g, '""');
      csv += `"${l.id}","${l.name}","${l.email}","${l.countryCode}","${l.phone}","${l.interestedIn}","${l.budget}","${cleanSource}","${prop}","${l.status}","${l.createdAt}","${l.notes.length}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="propzilla-leads-${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csv);
  });

  // 7. DASHBOARD STATS ROUTE
  app.get('/api/stats', authMiddleware, (_req: AuthenticatedRequest, res: Response) => {
    const leads = db.getLeads();
    const properties = db.getProperties();
    const blogPosts = db.getBlogPosts();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfWeek = startOfToday - 7 * 24 * 60 * 60 * 1000;
    const startOfMonth = startOfToday - 30 * 24 * 60 * 60 * 1000;

    const leadsToday = leads.filter(l => new Date(l.createdAt).getTime() >= startOfToday).length;
    const leadsThisWeek = leads.filter(l => new Date(l.createdAt).getTime() >= startOfWeek).length;
    const leadsThisMonth = leads.filter(l => new Date(l.createdAt).getTime() >= startOfMonth).length;

    // Leads by source aggregation
    const sourceMap: Record<string, number> = {};
    leads.forEach(l => {
      const src = l.source || 'Direct Website';
      sourceMap[src] = (sourceMap[src] || 0) + 1;
    });

    // Leads by status aggregation
    const statusMap: Record<string, number> = { New: 0, Contacted: 0, Qualified: 0, Lost: 0 };
    leads.forEach(l => {
      statusMap[l.status] = (statusMap[l.status] || 0) + 1;
    });

    res.json({
      totalLeads: leads.length,
      leadsToday,
      leadsThisWeek,
      leadsThisMonth,
      totalProperties: properties.length,
      totalBlogPosts: blogPosts.length,
      sourceBreakdown: sourceMap,
      statusBreakdown: statusMap,
      recentLeads: leads.slice(0, 5)
    });
  });

  // 8. SITE SETTINGS ROUTE
  app.get('/api/settings', (_req: Request, res: Response) => {
    res.json(db.getSettings());
  });

  app.put('/api/settings', authMiddleware, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.updateSettings(req.body);
    res.json(updated);
  });

  // 9. DYNAMIC SITEMAP.XML
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const properties = db.getProperties();
    const communities = db.getCommunities();
    const developers = db.getDevelopers();
    const blogPosts = db.getBlogPosts();

    const baseUrl = process.env.APP_URL || 'https://luxurydubaiestate.com';

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/properties</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/communities</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/developers</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;

    properties.forEach(p => {
      xml += `  <url>
    <loc>${baseUrl}/property/${p.slug}</loc>
    <lastmod>${p.createdAt.split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>\n`;
    });

    communities.forEach(c => {
      xml += `  <url>
    <loc>${baseUrl}/communities/${c.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
    });

    developers.forEach(d => {
      xml += `  <url>
    <loc>${baseUrl}/developers/${d.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
    });

    blogPosts.forEach(b => {
      xml += `  <url>
    <loc>${baseUrl}/blog/${b.slug}</loc>
    <lastmod>${b.publishedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>\n`;
    });

    xml += `</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    res.send(xml);
  });

  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ PropZilla Dubai Real Estate Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
