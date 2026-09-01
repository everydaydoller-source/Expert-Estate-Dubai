import fs from 'fs';
import path from 'path';
import { Property, Community, Developer, BlogPost, Lead, SiteSettings, User } from '../src/types';
import { initialProperties, initialCommunities, initialDevelopers, initialBlogPosts, initialLeads, initialSiteSettings, initialUsers } from './seedData';
import bcrypt from 'bcryptjs';

interface DatabaseSchema {
  properties: Property[];
  communities: Community[];
  developers: Developer[];
  blog: BlogPost[];
  leads: Lead[];
  settings: SiteSettings;
  users: Array<User & { passwordHash: string }>;
}

const DB_FILE_PATH = path.join(process.cwd(), 'data-store.json');

class DatabaseStore {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const raw = fs.readFileSync(DB_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
          properties: parsed.properties || initialProperties,
          communities: parsed.communities || initialCommunities,
          developers: parsed.developers || initialDevelopers,
          blog: parsed.blog || initialBlogPosts,
          leads: parsed.leads || initialLeads,
          settings: parsed.settings || initialSiteSettings,
          users: parsed.users || this.getDefaultUsers()
        };
      }
    } catch (err) {
      console.warn('Could not load data-store.json, using seed data.', err);
    }

    const defaultData: DatabaseSchema = {
      properties: [...initialProperties],
      communities: [...initialCommunities],
      developers: [...initialDevelopers],
      blog: [...initialBlogPosts],
      leads: [...initialLeads],
      settings: { ...initialSiteSettings },
      users: this.getDefaultUsers()
    };

    this.persist(defaultData);
    return defaultData;
  }

  private getDefaultUsers(): Array<User & { passwordHash: string }> {
    const salt = bcrypt.genSaltSync(10);
    return [
      {
        id: 'user-1',
        name: 'Chief Administrator',
        email: 'admin@propzilla.ae',
        role: 'admin',
        passwordHash: bcrypt.hashSync('admin123', salt)
      },
      {
        id: 'user-2',
        name: 'Content Editor',
        email: 'editor@propzilla.ae',
        role: 'editor',
        passwordHash: bcrypt.hashSync('editor123', salt)
      }
    ];
  }

  private persist(dataToSave = this.data) {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(dataToSave, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database to disk:', err);
    }
  }

  // Properties
  getProperties(filter?: { community?: string; developer?: string; type?: string; status?: string; minPrice?: number; maxPrice?: number; featured?: boolean; search?: string }) {
    let result = [...this.data.properties];

    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q) ||
        p.community.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (filter?.community) {
      result = result.filter(p => p.communitySlug === filter.community || p.community.toLowerCase() === filter.community?.toLowerCase());
    }

    if (filter?.developer) {
      result = result.filter(p => p.developerSlug === filter.developer || p.developer.toLowerCase() === filter.developer?.toLowerCase());
    }

    if (filter?.type && filter.type !== 'All') {
      result = result.filter(p => p.type.toLowerCase() === filter.type?.toLowerCase());
    }

    if (filter?.status && filter.status !== 'All') {
      result = result.filter(p => p.status.toLowerCase() === filter.status?.toLowerCase());
    }

    if (filter?.minPrice) {
      result = result.filter(p => p.price >= (filter.minPrice || 0));
    }

    if (filter?.maxPrice) {
      result = result.filter(p => p.price <= (filter.maxPrice || Infinity));
    }

    if (filter?.featured) {
      result = result.filter(p => p.isFeatured);
    }

    return result;
  }

  getPropertyBySlug(slug: string) {
    return this.data.properties.find(p => p.slug === slug);
  }

  getPropertyById(id: string) {
    return this.data.properties.find(p => p.id === id);
  }

  createProperty(prop: Omit<Property, 'id' | 'createdAt'>): Property {
    const newProp: Property = {
      ...prop,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.properties.unshift(newProp);
    this.persist();
    return newProp;
  }

  updateProperty(id: string, updates: Partial<Property>): Property | null {
    const index = this.data.properties.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.data.properties[index] = { ...this.data.properties[index], ...updates };
    this.persist();
    return this.data.properties[index];
  }

  deleteProperty(id: string): boolean {
    const prevLen = this.data.properties.length;
    this.data.properties = this.data.properties.filter(p => p.id !== id);
    const deleted = this.data.properties.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  // Communities
  getCommunities() {
    return [...this.data.communities];
  }

  getCommunityBySlug(slug: string) {
    return this.data.communities.find(c => c.slug === slug);
  }

  createCommunity(comm: Omit<Community, 'id'>): Community {
    const newComm: Community = {
      ...comm,
      id: `com-${Date.now()}`
    };
    this.data.communities.unshift(newComm);
    this.persist();
    return newComm;
  }

  updateCommunity(id: string, updates: Partial<Community>): Community | null {
    const index = this.data.communities.findIndex(c => c.id === id);
    if (index === -1) return null;
    this.data.communities[index] = { ...this.data.communities[index], ...updates };
    this.persist();
    return this.data.communities[index];
  }

  deleteCommunity(id: string): boolean {
    const prevLen = this.data.communities.length;
    this.data.communities = this.data.communities.filter(c => c.id !== id);
    const deleted = this.data.communities.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  // Developers
  getDevelopers() {
    return [...this.data.developers];
  }

  getDeveloperBySlug(slug: string) {
    return this.data.developers.find(d => d.slug === slug);
  }

  createDeveloper(dev: Omit<Developer, 'id'>): Developer {
    const newDev: Developer = {
      ...dev,
      id: `dev-${Date.now()}`
    };
    this.data.developers.unshift(newDev);
    this.persist();
    return newDev;
  }

  updateDeveloper(id: string, updates: Partial<Developer>): Developer | null {
    const index = this.data.developers.findIndex(d => d.id === id);
    if (index === -1) return null;
    this.data.developers[index] = { ...this.data.developers[index], ...updates };
    this.persist();
    return this.data.developers[index];
  }

  deleteDeveloper(id: string): boolean {
    const prevLen = this.data.developers.length;
    this.data.developers = this.data.developers.filter(d => d.id !== id);
    const deleted = this.data.developers.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  // Blog
  getBlogPosts(category?: string, status?: string) {
    let posts = [...this.data.blog];
    if (status) {
      posts = posts.filter(p => p.status === status);
    }
    if (category && category !== 'All') {
      posts = posts.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    return posts;
  }

  getBlogPostBySlug(slug: string) {
    return this.data.blog.find(p => p.slug === slug);
  }

  createBlogPost(post: Omit<BlogPost, 'id'>): BlogPost {
    const newPost: BlogPost = {
      ...post,
      id: `blog-${Date.now()}`
    };
    this.data.blog.unshift(newPost);
    this.persist();
    return newPost;
  }

  updateBlogPost(id: string, updates: Partial<BlogPost>): BlogPost | null {
    const index = this.data.blog.findIndex(b => b.id === id);
    if (index === -1) return null;
    this.data.blog[index] = { ...this.data.blog[index], ...updates };
    this.persist();
    return this.data.blog[index];
  }

  deleteBlogPost(id: string): boolean {
    const prevLen = this.data.blog.length;
    this.data.blog = this.data.blog.filter(b => b.id !== id);
    const deleted = this.data.blog.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  // Leads
  getLeads(filter?: { status?: string; source?: string; search?: string }) {
    let leads = [...this.data.leads];
    if (filter?.status && filter.status !== 'All') {
      leads = leads.filter(l => l.status === filter.status);
    }
    if (filter?.source && filter.source !== 'All') {
      leads = leads.filter(l => l.source === filter.source);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      leads = leads.filter(l => 
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        (l.propertyTitle && l.propertyTitle.toLowerCase().includes(q))
      );
    }
    return leads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createLead(leadData: Omit<Lead, 'id' | 'createdAt' | 'notes' | 'status'> & { status?: 'New' | 'Contacted' | 'Qualified' | 'Lost' }): Lead {
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: leadData.name,
      email: leadData.email,
      countryCode: leadData.countryCode || '+971',
      phone: leadData.phone,
      interestedIn: leadData.interestedIn || 'Off-Plan',
      budget: leadData.budget || 'AED 2M - 5M',
      message: leadData.message || '',
      source: leadData.source || 'General Enquire',
      status: leadData.status || 'New',
      propertySlug: leadData.propertySlug,
      propertyTitle: leadData.propertyTitle,
      notes: [],
      createdAt: new Date().toISOString()
    };
    this.data.leads.unshift(newLead);
    this.persist();
    return newLead;
  }

  updateLeadStatus(id: string, status: 'New' | 'Contacted' | 'Qualified' | 'Lost'): Lead | null {
    const lead = this.data.leads.find(l => l.id === id);
    if (!lead) return null;
    lead.status = status;
    this.persist();
    return lead;
  }

  addLeadNote(id: string, noteText: string, author = 'Admin'): Lead | null {
    const lead = this.data.leads.find(l => l.id === id);
    if (!lead) return null;
    lead.notes.unshift({
      id: `note-${Date.now()}`,
      text: noteText,
      addedAt: new Date().toISOString(),
      author
    });
    this.persist();
    return lead;
  }

  deleteLead(id: string): boolean {
    const prevLen = this.data.leads.length;
    this.data.leads = this.data.leads.filter(l => l.id !== id);
    const deleted = this.data.leads.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  // Site Settings
  getSettings(): SiteSettings {
    return { ...this.data.settings };
  }

  updateSettings(updates: Partial<SiteSettings>): SiteSettings {
    this.data.settings = { ...this.data.settings, ...updates };
    this.persist();
    return this.data.settings;
  }

  // Users & Auth
  getUsers(): User[] {
    return this.data.users.map(({ passwordHash, ...u }) => u);
  }

  findUserByEmail(email: string) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(name: string, email: string, role: 'admin' | 'editor', passwordPlain: string): User {
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(passwordPlain, salt);
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      passwordHash
    };
    this.data.users.push(newUser);
    this.persist();
    const { passwordHash: _, ...userSafe } = newUser;
    return userSafe;
  }

  deleteUser(id: string): boolean {
    if (this.data.users.length <= 1) return false;
    const prevLen = this.data.users.length;
    this.data.users = this.data.users.filter(u => u.id !== id);
    const deleted = this.data.users.length !== prevLen;
    if (deleted) this.persist();
    return deleted;
  }

  resetUserPassword(id: string, newPass: string): boolean {
    const user = this.data.users.find(u => u.id === id);
    if (!user) return false;
    const salt = bcrypt.genSaltSync(10);
    user.passwordHash = bcrypt.hashSync(newPass, salt);
    this.persist();
    return true;
  }
}

export const db = new DatabaseStore();
