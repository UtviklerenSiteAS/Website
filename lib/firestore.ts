import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebase';
import type {
  Service,
  Project,
  Testimonial,
  Stats,
  WhyChooseUs,
} from './types';

// Services
export const getServices = async (): Promise<Service[]> => {
  const q = query(collection(db, 'services'), orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Service));
};

export const addService = async (service: Omit<Service, 'id'>) => {
  return await addDoc(collection(db, 'services'), service);
};

export const updateService = async (id: string, service: Partial<Service>) => {
  const serviceRef = doc(db, 'services', id);
  return await updateDoc(serviceRef, service);
};

export const deleteService = async (id: string) => {
  const serviceRef = doc(db, 'services', id);
  return await deleteDoc(serviceRef);
};

// Projects
export const getProjects = async (): Promise<Project[]> => {
  const q = query(collection(db, 'projects'), orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Project));
};

export const addProject = async (project: Omit<Project, 'id'>) => {
  return await addDoc(collection(db, 'projects'), project);
};

export const updateProject = async (id: string, project: Partial<Project>) => {
  const projectRef = doc(db, 'projects', id);
  return await updateDoc(projectRef, project);
};

export const deleteProject = async (id: string) => {
  const projectRef = doc(db, 'projects', id);
  return await deleteDoc(projectRef);
};

// Testimonials
export const getTestimonials = async (): Promise<Testimonial[]> => {
  const q = query(collection(db, 'testimonials'), orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Testimonial));
};

export const addTestimonial = async (testimonial: Omit<Testimonial, 'id'>) => {
  return await addDoc(collection(db, 'testimonials'), testimonial);
};

export const updateTestimonial = async (id: string, testimonial: Partial<Testimonial>) => {
  const testimonialRef = doc(db, 'testimonials', id);
  return await updateDoc(testimonialRef, testimonial);
};

export const deleteTestimonial = async (id: string) => {
  const testimonialRef = doc(db, 'testimonials', id);
  return await deleteDoc(testimonialRef);
};

// Stats
export const getStats = async (): Promise<Stats[]> => {
  const q = query(collection(db, 'stats'), orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Stats));
};

export const updateStats = async (id: string, stats: Partial<Stats>) => {
  const statsRef = doc(db, 'stats', id);
  return await updateDoc(statsRef, stats);
};

// Why Choose Us
export const getWhyChooseUs = async (): Promise<WhyChooseUs[]> => {
  const q = query(collection(db, 'whyChooseUs'), orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as WhyChooseUs));
};

export const updateWhyChooseUs = async (id: string, item: Partial<WhyChooseUs>) => {
  const itemRef = doc(db, 'whyChooseUs', id);
  return await updateDoc(itemRef, item);
};

